// 골프가 좋아 on the web: the intro, Google sign-in (Firebase Auth), 친구 방 (Firebase Realtime Database), and the
// game itself (Unity WebGL), which talks to this page through GolfWeb.jslib (game → page: window.golfWeb.fromGame)
// and SendMessage("GolfGame", "FromPage", json) (page → game). The game is loaded only after sign-in.
//
// A room: rooms/{CODE} = { host, created, status: lobby|playing, settings: {course, holes, unit, concede} (the host's
//   choice, shown to the others while the room waits), start: {course, holes, unit, concede, seed},
//   seats: {uid: "s0".."s3"} (the host seats people as they come),
//   players: {uid: {name, female, here, game (the game is open: ready to start; false while a newcomer's tutorial is
//   on), seen (server time, every 15 s), app: web|app, tee: {on, st, n, m, pr, ok, sh, sn, cm, cn, ct} (on the first tee
//   before the round — GolfGame.FirstTee: there or not, the tutorial's step (0: none), the last practice swing's word, a
//   practice-swing counter and whether it was good, the last shot's launch and its counter, the last 한마디: its line
//   (-1: typed), its counter, the typed words — GolfGame.TeeWatch; th · tx · tz: in a newcomer's lesson, its hole
//   (-2 the putting green, -1 none) and their ball — GolfGame.RoomLesson)}},
//   scores/{seed}/{seat}/{hole}: {s, p}, ai/{seed}/{hole}: {s: [4], p: [4]} (the empty seats, rolled by the host),
//   progress/{seat}: {h, st, x, z, in, sd, rv} (where that ball lies after each shot; in = holed; sd = the round's seed;
//     rv = shots sent so far), and between a shot and its ball's next place {sh, sn} (the launch, for the others to
//     watch it fly; sn = hole * 100 + stroke) }.

const FB = 'https://www.gstatic.com/firebasejs/12.6.0/';
const $ = (id) => document.getElementById(id);
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
// Testing on this computer only: ?emu=이름 uses the Firebase emulators (auth 9099, database 9000) and signs in as 이름.
const emuName = local ? new URLSearchParams(location.search).get('emu') : null;

let auth = null, db = null, fb = {};
let user = null;            // { uid, name }
let room = null;            // { code, host, unsub, data }
let unity = null, gameReady = false, gameOpen = false;
let myTut = 0;              // the newcomer's tutorial step in the game (GolfGame.FirstTee): not ready to start while on
const toGameQueue = [];
const sent = new Set();     // what the game has been told already (scores, ai, start)
let lastRoomMsg = '';
const HEARTBEAT = 15000, GONE_AFTER = 50000;
const seenAt = {};          // uid → [seen, when this page saw it change]
let beat = null;

// ───────────── music ─────────────
const theme = $('theme');
let musicOn = false;
function setMusic(on) {
  musicOn = on;
  if (on) theme.play().catch(() => { musicOn = false; paintMusic(); });
  else theme.pause();
  paintMusic();
}
function paintMusic() { $('musicBtn').textContent = musicOn ? '♪ 음악 끄기' : '♪ 음악 켜기'; }
$('musicBtn').onclick = () => setMusic(!musicOn);
// The first touch anywhere starts the title music (browsers allow sound only after one).
let firstTouch = true;
document.addEventListener('pointerdown', (e) => {
  if (!firstTouch || gameOpen) return;
  firstTouch = false;
  // (not when the touch is for a song: that one plays instead)
  if (e.target !== $('musicBtn') && !e.target.closest('.song, #allLessons, #playAllBtn, #player, #channelLink')) setMusic(true);
}, { capture: true });
function fadeMusic() {
  const step = () => { theme.volume = Math.max(0, theme.volume - 0.08); if (theme.volume > 0.01) setTimeout(step, 60); else theme.pause(); };
  step();
}

// ───────────── 골프가 좋아 노래 ─────────────
// The songs of the YouTube channel 「골프가 좋아」 (@golfgajoa), played over the page one after another. The YouTube
// player API moves to the next song at the end; if it cannot load, a plain embed with the rest queued behind it.
const playlist = id => [...$(id).querySelectorAll('.song')].map((b) => ({ id: b.dataset.id, title: b.querySelector('b').textContent, el: b }));
const musicList = playlist('songList'), lessons = playlist('lessonList');
let songs = musicList;
$('lessonJump').onclick = () => $('lessons').scrollIntoView({block:'start'});
$('songJump').onclick = () => $('songs').scrollIntoView({block:'start'});
let songAt = 0, yt = null, ytMaking = null, ytLoaded = '', ytApi = null, plainPlayer = false;
function loadYtApi() {
  if (!ytApi) ytApi = new Promise((res, rej) => {
    if (window.YT && window.YT.Player) { res(window.YT); return; }
    const before = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (before) before(); res(window.YT); };
    const sc = document.createElement('script');
    sc.src = 'https://www.youtube.com/iframe_api';
    sc.onerror = () => rej(new Error('YouTube API'));
    document.head.appendChild(sc);
    setTimeout(() => rej(new Error('YouTube API timeout')), 9000);
  });
  return ytApi;
}
function makeYt(id) {
  return loadYtApi().then((YT) => new Promise((res) => {
    const p = new YT.Player('ytFrame', {
      videoId: id, host: 'https://www.youtube-nocookie.com',
      playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
      events: {
        onReady: () => res(p),
        onStateChange: (e) => { if (e.data === 0 && !$('player').hidden) playSong(songAt + 1); },   // ended: the next one
      },
    });
  }));
}
function plainFrame(i) {
  const rest = songs.slice(i + 1).concat(songs.slice(0, i)).map((x) => x.id).join(',');
  document.querySelector('.pframe').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${songs[i].id}?autoplay=1&playsinline=1&rel=0&playlist=${rest}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="골프가 좋아 영상"></iframe>`;
  plainPlayer = true;
}
async function playSong(i) {
  songAt = (i + songs.length) % songs.length;
  const s = songs[songAt];
  setMusic(false);   // the title music stops for the song
  $('player').hidden = false;
  $('playerTitle').textContent = `${songs === lessons ? '레슨 ' + (songAt + 1) + ' ·' : '♪'} ${s.title}`;
  $('ytLink').href = `https://www.youtube.com/watch?v=${s.id}`;
  songs.forEach((x, k) => x.el.classList.toggle('on', k === songAt));
  if (plainPlayer) { plainFrame(songAt); return; }
  try {
    if (!ytMaking) { ytLoaded = s.id; ytMaking = makeYt(s.id); }
    yt = await ytMaking;
    if ($('player').hidden) return;
    const want = songs[songAt].id;
    if (ytLoaded !== want) { ytLoaded = want; yt.loadVideoById(want); } else yt.playVideo();
  } catch (e) {
    console.warn('song player:', e);
    plainFrame(songAt);
  }
}
function closePlayer() {
  if ($('player').hidden) return;
  $('player').hidden = true;
  songs.forEach((x) => x.el.classList.remove('on'));
  if (plainPlayer) document.querySelector('.pframe').innerHTML = '<div id="ytFrame"></div>';   // (stops it)
  else if (yt) try { yt.pauseVideo(); } catch (e) { /* not ready */ }
}
for (const list of [musicList, lessons]) {
  list.forEach((x, k) => { x.el.onclick = () => { songs = list; playSong(k); }; });
}
$('allLessons').onclick = () => lessons[0].el.click();
$('playAllBtn').onclick = () => musicList[0].el.click();
$('nextSong').onclick = () => playSong(songAt + 1);
$('prevSong').onclick = () => playSong(songAt - 1);
$('closePlayer').onclick = closePlayer;
$('player').addEventListener('click', (e) => { if (e.target === $('player')) closePlayer(); });   // the dark around it
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePlayer(); });

// ───────────── sign-in ─────────────
function privacyNotice() {
  const text = $('privacyText');
  text.replaceChildren(...Array.from(document.querySelectorAll('.consent p'), p => p.cloneNode(true)));
  $('privacyDialog').showModal();
}
document.querySelectorAll('.privacyLink').forEach(btn => btn.onclick = privacyNotice);
async function startFirebase() {
  const cfg = emuName ? { apiKey: 'demo-key', authDomain: 'demo-golf.firebaseapp.com', projectId: 'demo-golf',
    databaseURL: 'http://127.0.0.1:9000/?ns=demo-golf-default-rtdb', appId: 'demo' } : window.GOLF_FIREBASE;
  if (!cfg) throw new Error('로그인 설정을 확인해 주세요');
  const [{ initializeApp }, A, D] = await Promise.all([
    import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-database.js')]);
  const app = initializeApp(cfg);
  auth = A.getAuth(app);
  db = D.getDatabase(app);
  fb = { ...A, ...D };
  // The invitation's 「바로 참가」 (user 2026-12-07: "친구는 설치없이 가볍게 웹페이지에서 참여 … url 이 던져지면 해당
  // 세션으로 바로 들어오면"): no Google account — an anonymous one (as the app's), with the name typed here. Sign-in
  // then takes the friend into the room and opens the game (signedIn). Google sign-in cannot work inside 카카오톡's
  // own browser anyway (Google refuses web views), where an invitation is usually opened.
  const guest = async () => {
    if (!invited || user) return;
    store('golfGuestName', ($('guestName').value || '').trim().slice(0, 8) || '친구');
    $('guestBtn').disabled = true;
    try { await A.signInAnonymously(auth); countWeb('guest'); }
    catch (e) { $('guestBtn').disabled = false; showAuthError(e); }
  };
  $('guestBtn').onclick = guest;
  $('guestName').addEventListener('keydown', (e) => { if (e.key === 'Enter') guest(); });
  if (emuName) {
    A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    D.connectDatabaseEmulator(db, '127.0.0.1', 9000);
  }
  const login = $('loginBtn');
  $('agree').onchange = () => { login.disabled = !$('agree').checked; };
  login.disabled = !$('agree').checked;
  A.onAuthStateChanged(auth, u => {
    if (user && u?.uid !== user.uid) { location.reload(); return; }
    if (!u) return signedOut();
    if (u.isAnonymous) {
      if (!invited && (!store('golfRoom') || store('golfRoomUser') !== u.uid)) return A.signOut(auth);
      return signedIn(u);
    }
    if (!WEB_FULL || !u.providerData.some(p => p.providerId === 'google.com')) return A.signOut(auth);
    if (pendingConsent || store(consentKey(u.uid))) {
      if (pendingConsent) store(consentKey(u.uid), pendingConsent);
      pendingConsent = '';
      signedIn(u);
    } else {
      // A session predating the notice cannot unlock the game.
      A.signOut(auth);
    }
  });
  login.onclick = async () => {
    if (!$('agree').checked || !WEB_FULL || user) return;
    pendingConsent = new Date().toISOString();
    login.disabled = true;
    $('authNote').textContent = '';
    try {
      let result;
      if (emuName) result = await A.signInWithCredential(auth, A.GoogleAuthProvider.credential(
        JSON.stringify({ sub: 'emu-' + emuName, email: emuName + '@example.com', email_verified: true, name: emuName })));
      else result = await A.signInWithPopup(auth, new A.GoogleAuthProvider());
      countWeb('login');
      if (A.getAdditionalUserInfo(result)?.isNewUser) countWeb('sign_up');
    } catch (e) {
      pendingConsent = '';
      showAuthError(e);
    } finally { login.disabled = !$('agree').checked; }
  };
  $('logoutBtn').onclick = async () => {
    if (user) store(consentKey(user.uid), null);
    leaveRoom();
    await Promise.race([leaving, new Promise(r => setTimeout(r, 1500))]);
    await A.signOut(auth);
  };
}
let pendingConsent = '';
const consentKey = uid => 'golfConsent:20261215-ads:' + uid;
const member = () => !!(WEB_FULL && user?.member && auth?.currentUser?.uid === user.uid);
function showAuthError(e) {
  if (!e || e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
  if (['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].includes(e.code)) {
    $('authNote').textContent = 'Chrome이나 Safari에서 열고 팝업을 허용한 뒤 다시 시도해 주세요.';
    return;
  }
  $('authNote').textContent = '로그인하지 못했어요 (' + (e.code || e.message) + ')';
}

// 친구 방 off (config.js GOLF_ROOMS): its buttons, the code box and the feature line are hidden; no invitation joins.
const ROOMS = window.GOLF_ROOMS !== false;
if (!ROOMS) document.querySelectorAll('.rooms-only').forEach(e => { e.hidden = true; e.style.display = 'none'; });
// The web for invitations only (config.js GOLF_WEB_FULL, user 2026-12-08: "웹은 앱 설치를 유도하는 용도일뿐"): no Google
// sign-in, 혼자 라운드, 친구 방 만들기, joining by code or inviting others — the app's stores instead. (All of it is
// still here for GOLF_WEB_FULL = true.)
const WEB_FULL = window.GOLF_WEB_FULL === true;
if (!WEB_FULL) document.querySelectorAll('.web-full').forEach(e => { e.hidden = true; e.style.display = 'none'; });
// The app's stores.
const STORES = window.GOLF_STORES || {};
if (STORES.play) $('playLink').href = STORES.play; else $('playLink').classList.add('off');
if (STORES.ios) { $('iosLink').href = STORES.ios; $('iosLink').target = '_blank'; $('iosLink').classList.remove('off'); $('iosLink').textContent = ' App Store에서 받기'; }
// The room's code (user 2026-12-13: "룸번호는 못맞추도록"): ten letters of 32 (2^50) from the browser's secure random,
// a new one for every room (as RoomLink.cs; the rules take only these). Shown in two halves: FK3KK-7QX2M.
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_OK = /^[A-HJ-NP-Z2-9]{10}$/;
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => CODE_CHARS[b & 31]).join('');
// What was typed or pasted (the whole invitation link, the dash, small letters) → the code.
const cleanCode = (t) => {
  t = String(t || '');
  const m = t.match(/room=([^&#\s]+)/i);
  if (m) t = m[1];
  return t.toUpperCase().replace(/[^A-Z0-9]/g, '');
};
const showCode = (c) => (c.length === 10 ? c.slice(0, 5) + '-' + c.slice(5) : c);
// The invitation link's room (?room=CODE) and who sent it (&from=이름: user 2026-12-08 "초대시 누가 초대했는지 이름이
// 나와야"), read before sign-in takes them out of the address.
const params = new URLSearchParams(location.search);
const invited = (() => {
  const c = cleanCode(params.get('room'));
  return ROOMS && CODE_OK.test(c) ? c : '';
})();
// Only fixed categories leave the browser. Never send the URL, room, nickname or account ID.
function channel() {
  if (invited) return 'invite';
  const tag = params.get('utm_source')?.toLowerCase();
  if (['band','youtube','blogger','instagram','naver','threads','kakao','facebook'].includes(tag)) return tag;
  if (!document.referrer) return 'direct';
  try {
    const host = new URL(document.referrer).hostname;
    const sites = {'band.us':'band','band.com':'band','youtube.com':'youtube','youtu.be':'youtube',
      'blogspot.com':'blogger','instagram.com':'instagram','naver.com':'naver','threads.net':'threads',
      'threads.com':'threads','kakao.com':'kakao','facebook.com':'facebook'};
    for (const [domain, name] of Object.entries(sites))
      if (host === domain || host.endsWith('.' + domain)) return name;
  } catch {}
  return 'other';
}
const traffic = channel();
function countWeb(event) {
  try {
    const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    fb.set(fb.ref(db, 'webStats/' + day + '/' + traffic + '/' + event), fb.increment(1))
      .catch(() => console.warn('Web counter unavailable'));
  } catch { /* Never interrupt play. */ }
}
const counted = new Set();
function countMatch(d, seats) {
  if (d.host !== user.uid || !d.created) return;
  const people = seats.filter(s => s.human);
  if (people.length < 2) return;
  function once(event, seed = '') {
    const key = 'golfMetric:' + d.created + ':' + seed + ':' + event;
    if (counted.has(key)) return;
    counted.add(key);
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {}
    countWeb(event);
  }
  if (people.filter(s => s.here).length >= 2) once('paired');
  if (d.status !== 'playing' || !d.start) return;
  const seed = d.start.seed;
  once('round_start', seed);
  const scores = d.scores?.[seed];
  if (people.filter(s => scores?.['s' + s.seat]?.h0?.s > 0).length >= 2) once('first_hole', seed);
}

const inviter = invited ? (params.get('from') || '').trim().slice(0, 12) : '';
if (inviter) { $('inviteFrom').textContent = `${inviter}님이 초대했어요`; $('inviteFrom').hidden = false; }
// Nothing to join (no invitation, no room this browser was in): only the app's stores — no sign-in at all.
const joinOnlyIdle = !WEB_FULL && !invited && !(() => { try { return localStorage.getItem('golfRoom'); } catch { return ''; } })();
if (joinOnlyIdle) $('authCard').hidden = true;

function signedIn(u) {
  // (a guest from an invitation: the name typed there)
  const name = u.isAnonymous ? store('golfGuestName') || '친구' : (u.displayName || '골퍼').split(' ')[0];
  user = { uid: u.uid, name, member: !u.isAnonymous };
  $('memberActions').hidden = !member();
  document.querySelector('#roomCard .invite').hidden = !member();
  $('logoutBtn').textContent = member() ? '로그아웃' : '게스트 나가기';
  $('userName').textContent = name;
  $('signedOut').hidden = true;
  $('signedIn').hidden = false;
  // An invitation link (?room=CODE) — then the address goes back to the page's own; or the room this browser was in.
  const linked = new URLSearchParams(location.search).get('room');
  if (linked) {
    const q = new URLSearchParams(location.search);
    q.delete('room');
    q.delete('from');
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }
  const want = invited || (store('golfRoomUser') === user.uid ? store('golfRoom') : '');
  if (!ROOMS) { if (want) store('golfRoom', null); return; }
  // From an invitation: into the room, then straight into the game (where the room waits for its maker's start).
  if (want && !room) joinRoom(want, !linked).then((ok) => { if (ok && linked) openGame(); }).catch(() => note('방에 참가하지 못했어요. 초대 링크를 확인해 주세요.'));
}
// The address stays the page's own (user 2026-12-04: "웹주소가 자꾸 왜 바뀌나? 유지되어야"): the room is kept here.
function store(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k) || '';
    if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
  } catch { /* private mode */ }
  return '';
}
function signedOut() {
  user = null;
  // An invitation: 「바로 참가」 first, Google below it.
  $('inviteJoin').hidden = !invited;
  $('loginLead').textContent = invited ? '구글 계정으로 참가할 수도 있어요' : '구글로 로그인하고 바로 시작하거나 친구를 초대하세요';
  if (invited) {
    $('inviteCode').textContent = showCode(invited);
    if (!$('guestName').value) $('guestName').value = store('golfGuestName');
    $('guestBtn').disabled = false;
  }
  $('signedOut').hidden = false;
  $('signedIn').hidden = true;
  $('roomCard').hidden = true;
}

// ───────────── rooms ─────────────
const rref = (path) => fb.ref(db, `rooms/${room.code}${path ? '/' + path : ''}`);

// Default new web rooms to a duel. Keep explicit group sizes and legacy rooms intact.
async function makeRoom(players) {
  const size = [2, 3, 4].includes(players) ? players : 2;
  if (!ROOMS || !member() || room || making) return;
  making = true;
  try { await createRoom(size); } finally { making = false; }
}
let making = false;
async function createRoom(size) {
  if (!db) return note('친구 방은 로그인 설정이 끝나면 열려요');
  // A new code every time (the same room again, 2026-12-04, came of a misunderstanding — and a code that never changes
  // never stops working for whoever once saw it).
  store('golfMyRoom', null);
  for (let tries = 0; tries < 4; tries++) {
    const code = newCode();
    try {
      await fb.update(fb.ref(db, `rooms/${code}`), {
        host: user.uid, created: fb.serverTimestamp(), status: 'lobby',
        [`seats/${user.uid}`]: 's0', 'settings/players': size,
        [`players/${user.uid}`]: { name: user.name, female: false, here: true, game: gameReady && !(myTut > 0), seen: fb.serverTimestamp(), app: 'web' },
      });
      countWeb('room_created');
      $('newRoomSize').value = '2';
      return enterRoom(code);
    } catch (e) { if (tries === 3) note('방을 만들지 못했어요 (' + (e.code || e.message) + ')'); }
  }
}

// quiet: back into the room this browser was in (a reload) — if that cannot be, nothing is said.
async function joinRoom(code, quiet) {
  if (!ROOMS || !user || room || making || (!member() && code !== (invited || store('golfRoom')))) return;
  if (!db) return note('친구 방은 로그인 설정이 끝나면 열려요');
  code = cleanCode(code);
  const no = (t) => { if (quiet) store('golfRoom', null); else note(t); };
  if (!CODE_OK.test(code)) return no(code.length === 5 ? '예전 다섯 글자 코드는 이제 쓸 수 없어요. 새 초대를 받아 주세요' : '방 코드는 10글자예요');
  const snap = await fb.get(fb.ref(db, `rooms/${code}`)).catch(() => null);
  if (!snap || !snap.exists()) return no('그런 방이 없어요. 코드를 확인해 주세요');
  const r = snap.val();
  const seated = r.seats && r.seats[user.uid];
  if (r.status !== 'lobby' && !seated) return no('이미 라운드를 시작한 방이에요');
  const size = roomSize(r);
  if (!seated && Object.keys(r.seats || {}).length >= size) return no(`방이 꽉 찼어요 (${size}명)`);
  await fb.update(fb.ref(db, `rooms/${code}/players/${user.uid}`), { name: user.name, here: true, game: gameReady && !(myTut > 0), seen: fb.serverTimestamp(), app: 'web' });
  enterRoom(code);
  return true;
}

function enterRoom(code) {
  room = { code, data: null, entered: Date.now() };
  store('golfRoomUser', user.uid);
  store('golfRoom', code);
  const me = fb.ref(db, `rooms/${code}/players/${user.uid}`);
  fb.onDisconnect(me).update({ here: false, game: false });
  fb.update(me, { here: true, game: gameReady && !(myTut > 0), seen: fb.serverTimestamp(), app: 'web' });
  clearInterval(beat);
  // Still here (for the app, which cannot see a page close), and a look at who has gone quiet.
  beat = setInterval(() => {
    if (!room) return;
    fb.update(rref(`players/${user.uid}`), { seen: fb.serverTimestamp(), here: true });
    if (room.data) roomChanged();
  }, HEARTBEAT);
  room.unsub = fb.onValue(fb.ref(db, `rooms/${code}`), (snap) => { room.data = snap.val() || {}; roomChanged(); });
  $('roomCode').textContent = showCode(code);
  $('kakaoBtn').textContent = '💬 카카오톡으로 초대';
  $('shareBtn').textContent = '🔗 링크 복사';
  $('inviteNote').textContent = '';
  $('memberActions').hidden = true;
  $('roomCard').hidden = false;
  note('');
}

let leaving = Promise.resolve();
function leaveRoom() {
  if (!room) return;
  leaving = fb.update(rref(`players/${user.uid}`), { here: false, game: false }).catch(() => {});
  clearInterval(beat);
  room.unsub && room.unsub();
  room = null;
  store('golfRoomUser', null);
  $('memberActions').hidden = !member();
  store('golfRoom', null);
  $('roomCard').hidden = true;
}

const PERSONA = ['', '김부장', '박사장', '최프로'];

/// Gone: left the room, or quiet for too long (a page that closed without a word, an app put away).
function gone(d, uid) {
  const p = (d.players || {})[uid];
  if (!p || p.here === false) return true;
  if (uid === user.uid || p.seen === undefined) return false;
  const now = Date.now(), s = seenAt[uid];
  if (!s || s[0] !== p.seen) { seenAt[uid] = [p.seen, now]; return false; }
  return now - s[1] > GONE_AFTER && now - room.entered > GONE_AFTER;
}
/// Ready to start: here, with the game open.
const ready = (d, uid) => !gone(d, uid) && (uid === user.uid ? gameReady && !(myTut > 0)
  : (d.players[uid].game !== undefined ? !!d.players[uid].game : true) && !((d.players[uid].tee || {}).st > 0));
/// On the first tee before the round (GolfGame.FirstTee), for the game: flat, beside the seat.
const teeOf = (p) => { const t = p.tee || {}; return { ton: !!t.on, tst: t.st || 0, tn: t.n || 0, tm: t.m || '', tpr: t.pr || 0, tok: !!t.ok, tsh: t.sh || '', tsn: t.sn || 0,
                                                         tcm: t.cm || 0, tcn: t.cn || 0, tct: t.ct || '', th: t.th ?? -1, tx: t.tx || 0, tz: t.tz || 0 }; };

/// The room, as the game sees it: four seats, a friend or an empty one (the game's 김부장 · 박사장 · 최프로).
function seatsOf(d) {
  const bySeat = {};
  for (const [uid, s] of Object.entries(d.seats || {})) bySeat[s] = uid;
  return [0, 1, 2, 3].map((n) => {
    const uid = bySeat['s' + n];
    const p = uid && (d.players || {})[uid];
    return p ? { seat: n, name: p.name || '친구', female: !!p.female, human: true, here: !gone(d, uid), ready: ready(d, uid), app: p.app === 'app', ...teeOf(p) }
             : { seat: n, name: PERSONA[n], female: n === 3, human: false, here: true, ready: true };
  });
}

/// 인원: the host's 2인 · 3인 · 4인 (4 until chosen).
const roomSize = (d) => { const n = ((d && d.settings) || {}).players; return n >= 2 && n <= 4 ? n : 4; };
/// The seats in play: every friend's, then the empty seats in order until the room has its 인원 (as the game picks them).
function inPlay(seats, size) {
  let have = seats.filter((s) => s.human).length;
  const want = Math.max(size, have);
  return seats.map((s) => s.human || (have < want && ++have > 0));
}

const COURSES = ['좋아 CC', '산악 코스', '솔숲 CC', '바다 CC'];
const won = (u) => u >= 10000 ? `${u / 10000}만원` : `${u / 1000}천원`;

function roomChanged() {
  const d = room.data;
  const isHost = d.host === user.uid;
  // The host seats newcomers in the free chairs while the room is waiting, and frees the chairs of those who have gone.
  if (isHost && d.status === 'lobby') {
    const taken = new Set(Object.values(d.seats || {}));
    const add = {};
    for (const [uid, sn] of Object.entries(d.seats || {}))
      if (uid !== user.uid && gone(d, uid)) { add[uid] = null; taken.delete(sn); }
    let seated = taken.size;
    for (const uid of Object.keys(d.players || {})) {
      if ((d.seats || {})[uid] || gone(d, uid)) continue;
      if (seated >= roomSize(d)) break;   // 2인 · 3인: full
      seated++;
      const free = ['s1', 's2', 's3'].find((s) => !taken.has(s));
      if (!free) break;
      taken.add(free); add[uid] = free;
    }
    // The write comes straight back as a change (maybe even inside this call): that one draws the list. Going on
    // here would draw this older snapshot over it.
    if (Object.keys(add).length) { fb.update(rref('seats'), add); return; }
  }
  const seats = seatsOf(d);
  countMatch(d, seats);
  const mine = (d.seats || {})[user.uid];
  // The list (2인 · 3인: only the seats in play).
  const duel = roomSize(d) === 2;
  $('roomKind').textContent = duel ? '1:1 대결 방' : roomSize(d) + '인 친구 방';
  $('roomTip').textContent = duel ? '친구 한 명과 둘이서 대결해요.' : '빈자리는 컴퓨터가 채워요. 친구에게 초대 링크를 보내세요.';
  const list = $('seatList');
  list.innerHTML = '';
  const playing = inPlay(seats, roomSize(d));
  seats.forEach((s) => {
    if (!playing[s.seat]) return;
    const li = document.createElement('li');
    li.className = (s.human ? '' : 'ai') + (s.here ? '' : ' away');
    const state = !s.here ? ' · 나감' : s.ready ? ' · 준비됨' : s.tst > 0 ? ` · ${(s.tn || 4) === 5 ? '레슨' : '튜토리얼'} ${s.tst}/${s.tn || 4}` : ' · 게임 여는 중';
    const tag = !s.human ? '빈자리' : (s.seat === 0 ? '방장' : '') + ('s' + s.seat === mine ? ' (나)' : '') + (s.app ? ' · 앱' : '') + state;
    li.innerHTML = `<span class="n">${s.seat + 1}</span><span class="who"></span><span class="tag"></span>`;
    li.querySelector('.who').textContent = duel && !s.human ? '친구 기다리는 중' : s.name;
    li.querySelector('.tag').textContent = tag.trim();
    list.appendChild(li);
  });
  const set = d.settings;
  $('roomSettings').textContent = set && set.holes
    ? `${roomSize(d)}인 · ${COURSES[set.course] || COURSES[3]} · ${set.holes}홀 · 타당 ${won(set.unit || 1000)} · 컨시드 ${set.concede > 0 ? set.concede + 'm' : '없음'}`
    : (isHost ? '게임을 열고 골프장·타당을 고르세요' : '방장이 골프장을 고르는 중…');
  const waiting = seats.filter((s) => s.human && !s.ready).map((s) => s.name);
  $('roomHelp').textContent = !mine ? (d.status === 'lobby' ? '자리를 잡는 중이에요…' : '이 방은 이미 시작했어요')
    : d.status === 'playing' ? '라운드 중이에요 · 게임을 열면 같이 쳐요'
    : seats.filter((s) => s.human).length < 2 ? '친구가 들어오면 방장이 시작할 수 있어요'
    : waiting.length ? `모두 게임을 열면 시작할 수 있어요 (기다리는 중: ${waiting.join(', ')})`
    : isHost ? (duel ? '친구가 들어왔어요! 게임에서 대결 시작을 누르세요' : '모두 들어왔어요! 게임에서 다같이 시작을 누르세요') : '모두 들어왔어요! 방장이 시작하면 같이 출발해요';
  // The game, if it is open.
  tellGameRoom();
}

function tellGameRoom() {
  if (!room || !room.data || !gameReady) return;
  const d = room.data, mine = (d.seats || {})[user.uid];
  if (!mine) return;
  const msg = { t: 'room', code: room.code, me: +mine.slice(1), host: d.host === user.uid, seats: seatsOf(d), name: user.name, ...(d.settings || {}) };
  const json = JSON.stringify(msg);
  if (json !== lastRoomMsg) { lastRoomMsg = json; toGame(msg); }
  const st = d.start;
  if (d.status === 'playing' && st && !sent.has('start' + st.seed)) { sent.add('start' + st.seed); toGame({ t: 'start', ...st }); }
  if (!st) return;
  const round = String(st.seed);
  for (const [seat, holes] of Object.entries((d.scores || {})[round] || {}))
    for (const [h, v] of Object.entries(holes || {})) {
      const key = `sc${round}/${seat}/${h}/${JSON.stringify(v)}`;   // (with the value: a hole played again)
      if (sent.has(key)) continue;
      sent.add(key);
      toGame({ t: 'score', seat: +seat.slice(1), hole: +h.slice(1), strokes: v.s, pen: v.p || 0, fines: v.f ?? -1 });
    }
  for (const [h, v] of Object.entries((d.ai || {})[round] || {})) {
    const key = `ai${round}/${h}/${JSON.stringify(v)}`;
    if (sent.has(key)) continue;
    sent.add(key);
    toGame({ t: 'ai', hole: +h.slice(1), ai: v.s, aiPen: v.p });
  }
  for (const [seat, v] of Object.entries(d.progress || {})) {
    if (v.sd && v.sd !== st.seed) continue;   // last round's
    const key = `pg/${seat}/${JSON.stringify(v)}`;
    if (sent.has(key)) continue;
    sent.add(key);
    toGame({ t: 'progress', seat: +seat.slice(1), hole: v.h ?? -1, stroke: v.st || 0, x: v.x || 0, z: v.z || 0, holed: !!v.in, seed: v.sd || 0, ev: v.ev || '', en: v.en || 0, sh: v.sh || '', sn: v.sn || 0,
             cm: v.cm || 0, cn: v.cn || 0, ct: v.ct || '', ok: v.ok || 0, okh: v.okh || 0, oks: v.oks || 0, okn: v.okn || 0, pr: v.pr || 0, pa: v.pa || 0,
             rjh: v.rjh || 0, rjn: v.rjn || 0, rjm: v.rjm || '' });
  }
}

// ───────────── the game ─────────────
function toGame(msg) {
  if (emuName) (window.golfSent ||= []).push(msg);   // (the emulator test reads what went to the game)
  if (!unity || !gameReady) { toGameQueue.push(msg); return; }
  unity.SendMessage('GolfGame', 'FromPage', JSON.stringify(msg));
}

window.golfWeb = {
  member,
  fromGame(json) {
    let m; try { m = JSON.parse(json); } catch { return; }
    if (m.t === 'sponsor') return showSponsor(m);
    if (m.t === 'privacy') return privacyNotice();
    if (m.t === 'hello') {
      if (!gameReady) countWeb('game_ready');
      gameReady = true;
      myTut = m.tst || 0;   // (a newcomer: the tutorial first — not ready to start until it is done)
      while (toGameQueue.length) unity.SendMessage('GolfGame', 'FromPage', JSON.stringify(toGameQueue.shift()));
      lastRoomMsg = '';
      // (the game's default name gives way to the Google one: the game takes that up from the room message)
      const nm = !m.name || m.name === '김골프' || m.name === '이골프' ? user.name : m.name;
      if (room && db) fb.update(rref(`players/${user.uid}`), { name: nm, female: !!m.female, game: !(myTut > 0) });
      tellGameRoom();
      return;
    }
    // The game's title screen (user 2026-12-08: 「1:1 대결」 · 「3·4인 방」 · 「코드로 참가」 · 「방 나가기」 · 「링크 복사」):
    // the page does the room, the game hears it as from the page's own buttons.
    if (m.t === 'make') { if (!room && member()) makeRoom(m.players); return; }
    if (m.t === 'join') { if (!room && member()) joinRoom(m.code); return; }
    // Out of the room: the web for invitations only goes back to its first page (the app's stores); else the game
    // stays open. The game's 나가기 (quit): back to the first page either way.
    if (m.t === 'leave') { leaveRoom(); if (member()) toGame({ t: 'left' }); else backToIntro(); return; }
    if (m.t === 'quit') { leaveRoom(); backToIntro(); return; }
    if (!room || !db) return;
    if (m.t === 'invite') { sendInvite(); return; }
    // On the first tee before the round (GolfGame.FirstTee): beside my player, for the others; while the newcomer's
    // tutorial is on, not ready to start.
    if (m.t === 'tee') {
      myTut = m.tst || 0;
      fb.update(rref(`players/${user.uid}`), {
        game: !(myTut > 0),
        tee: { on: !!m.ton, st: myTut, n: m.tn || 0, m: (m.tm || '').slice(0, 120), pr: m.tpr || 0, ok: !!m.tok, sh: m.tsh || '', sn: m.tsn || 0,
               cm: m.cm || 0, cn: m.cn || 0, ct: (m.ct || '').slice(0, 40), th: m.th ?? -1, tx: m.tx || 0, tz: m.tz || 0 },
      });
      return;
    }
    if (m.t === 'copy') { copyInvite($('shareBtn'), '✓ 링크 복사됨', true); return; }
    const mine = (room.data.seats || {})[user.uid];
    if (m.t === 'player') fb.update(rref(`players/${user.uid}`), { name: m.name, female: !!m.female });
    else if (m.t === 'settings' && room.data.host === user.uid && room.data.status === 'lobby')
      fb.set(rref('settings'), { course: m.course, holes: m.holes, unit: m.unit, concede: m.concede || 0, players: m.players || 4, game: m.game || 0 });
    else if (m.t === 'start' && room.data.host === user.uid)
      fb.update(rref(''), { status: 'playing', start: { course: m.course, holes: m.holes, unit: m.unit, concede: m.concede || 0, players: m.players || 4, seed: m.seed, game: m.game || 0 } });
    else if (m.t === 'score' && mine && room.data.start) fb.set(rref(`scores/${room.data.start.seed}/${mine}/h${m.hole}`), { s: m.strokes, p: m.pen || 0, f: m.fines || 0 });
    else if (m.t === 'ai' && room.data.host === user.uid && room.data.start) fb.set(rref(`ai/${room.data.start.seed}/h${m.hole}`), { s: m.ai, p: m.aiPen });
    // (the game's own seed for the round: its first messages can come before the room's start is back here)
    else if (m.t === 'progress' && mine && (m.seed || room.data.start))
      fb.set(rref(`progress/${mine}`), { h: m.hole, st: m.stroke, x: Math.round(m.x * 100) / 100, z: Math.round(m.z * 100) / 100, in: !!m.holed, sd: m.seed || room.data.start.seed, rv: m.rv || 0 });
    // A shot, at impact (turns: the others watch it fly): beside the ball's place, which the next progress replaces.
    else if (m.t === 'shot' && mine && (m.seed || room.data.start))
      fb.update(rref(`progress/${mine}`), { sh: m.sh || '', sn: m.sn || 0, sd: m.seed || room.data.start.seed });
    // A bad shot (OB, water …), at once: beside the ball's place, which the next progress replaces.
    else if (m.t === 'oops' && mine && (m.seed || room.data.start))
      fb.update(rref(`progress/${mine}`), { ev: m.ev || '', en: m.en || 0, sd: m.seed || room.data.start.seed });
    // 한마디, 오케이, a practice swing or the aim, the maker's word on a return: beside the ball's place.
    else if (['chat', 'okgive', 'act', 'rejoin'].includes(m.t) && mine && (m.seed || room.data.start)) {
      const keys = { chat: ['cm', 'cn', 'ct'], okgive: ['ok', 'okh', 'oks', 'okn'], act: ['pr', 'pa'], rejoin: ['rjh', 'rjn', 'rjm'] }[m.t];
      const ch = { sd: m.seed || room.data.start.seed };
      for (const k of keys) ch[k] = k === 'ct' ? (m.ct || '').slice(0, 40) : (m[k] ?? 0);
      fb.update(rref(`progress/${mine}`), ch);
    }
    // 「돌아가기」: my scores from that hole on are gone (the maker: the empty seats' too) — the holes are played again.
    else if (m.t === 'unscore' && mine && room.data.start) {
      const round = String(room.data.start.seed), gone = {}, ai = {};
      for (let h = m.hole; h < 18; h++) { gone[`${mine}/h${h}`] = null; ai[`h${h}`] = null; }
      fb.update(rref(`scores/${round}`), gone);
      if (room.data.host === user.uid) fb.update(rref(`ai/${round}`), ai);
    }
    else if (m.t === 'end' && room.data.host === user.uid) fb.update(rref(''), { status: 'lobby' });
  },
};

/// The page's first screen again, without the game (and without the invitation in the address): after the room's
/// "left" is written (or a moment, at most).
async function backToIntro() {
  await Promise.race([leaving, new Promise((r) => setTimeout(r, 1500))]);
  location.replace(location.pathname);
}

function openGame() {
  if (!user || making || gameOpen || (!member() && !room)) return;
  gameOpen = true;
  fadeMusic();
  closePlayer();   // no song over the game
  $('intro').hidden = true;
  $('game').hidden = false;
  const canvas = $('unity-canvas');
  const U = window.GOLF_UNITY;
  // Sharp on a phone, but not more pixels than a phone's worth on a big screen (a 4K monitor would crawl).
  const area = Math.max(1, innerWidth * innerHeight);
  const dpr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.5e6 / area)));
  const cfg = { ...U.config, devicePixelRatio: dpr };
  const s = document.createElement('script');
  s.src = U.loaderUrl;
  s.onload = () => {
    createUnityInstance(canvas, cfg, (p) => { $('barFill').style.width = Math.round(p * 100) + '%'; })
      .then((inst) => { unity = inst; $('loading').hidden = true; canvas.focus(); })
      .catch((e) => { $('loadNote').textContent = '게임을 열지 못했어요: ' + e; });
  };
  s.onerror = () => { $('loadNote').textContent = '게임 파일을 받지 못했어요. 새로고침해 주세요'; };
  document.body.appendChild(s);
}

// (with the game open, the game shows it: the page is behind it)
function note(t) { $('roomNote').textContent = t; if (t && gameOpen) toGame({ t: 'note', name: t }); }

// The app (Android, Mac: RoomLink.cs) plays in the same rooms over Firebase's REST API. It cannot leave an "on
// disconnect" note, so everyone writes `seen` every 15 s, and one whose `seen` has stood still for 50 s has gone.

// The emulator test (this computer only): golfTest(holes) lets this phone play its own ball as the caddie shows.
// golfTut(): the newcomer's tutorial on the first tee goes through by itself (GolfGame.FirstTee).
if (emuName) window.golfTut = () => toGame({ t: 'test', name: 'tut' });
if (emuName) window.golfTest = (holes, shots) => toGame({ t: 'test', name: 'on', holes: holes || 1, stroke: shots || 0 });

$('soloBtn').onclick = () => { if (member() && !room) openGame(); };
$('makeRoomBtn').onclick = () => makeRoom(Number($('newRoomSize').value));
$('joinBtn').onclick = () => joinRoom($('joinCode').value);
$('joinCode').addEventListener('keydown', (e) => { if (e.key === 'Enter') joinRoom($('joinCode').value); });
$('openGameBtn').onclick = () => openGame();
$('leaveBtn').onclick = () => leaveRoom();
// The invitation (user 2026-12-04: "멀티게임 친구 초대 카카오로 할 수 있게"): on a phone the share sheet, where
// 카카오톡 is; on a computer the link is copied, to paste into a 카카오톡 chat. The page's og: tags make the card there.
const inviteUrl = () => location.origin + location.pathname + '?room=' + room.code + '&from=' + encodeURIComponent(user.name);
const inviteText = () => `${user.name}님이 「골프가 좋아」 ${roomSize(room.data) === 2 ? '1:1 대결' : '친구 방'}에 초대했어요!\n링크를 누르면 설치 없이 바로 같이 쳐요 · 방 코드 ${showCode(room.code)}`;
const touch = () => matchMedia('(pointer: coarse)').matches;
// linkOnly: 「링크 복사」 — the link alone (카카오톡 makes its card from it); else the invitation with the link.
async function copyInvite(btn, done, linkOnly) {
  if (!room || !member()) return;
  try {
    await navigator.clipboard.writeText(linkOnly ? inviteUrl() : inviteText() + '\n' + inviteUrl());
    countWeb('invite_shared');
    if (btn) btn.textContent = done;
    $('inviteNote').textContent = '복사했어요. 카카오톡 대화방에 붙여 넣어 보내세요';
    if (gameOpen) toGame({ t: 'note', name: (linkOnly ? '링크를' : '초대 링크를') + ' 복사했어요. 카카오톡 대화방에 붙여 넣어 보내세요' });
  }
  catch { prompt('이 링크를 카카오톡으로 보내세요', inviteUrl()); }
}
// The invitation: from the page's button, or the game's 「카톡 초대」 (in a room, where the page is behind the game).
async function sendInvite() {
  if (!room || !member()) return;
  if (navigator.share && touch()) {
    try { await navigator.share({ title: '골프가 좋아 친구 방', text: inviteText(), url: inviteUrl() }); countWeb('invite_shared'); } catch (e) { if (e.name !== 'AbortError') return copyInvite($('kakaoBtn'), '✓ 초대 글 복사됨'); }
    return;
  }
  copyInvite($('kakaoBtn'), '✓ 초대 글 복사됨');
}
$('kakaoBtn').onclick = sendInvite;
$('shareBtn').onclick = () => copyInvite($('shareBtn'), '✓ 링크 복사됨', true);

if (!joinOnlyIdle) startFirebase().catch(showAuthError);

// Keep the room's heartbeat running while the local Unity round waits for playback.
const spots = [
  ['Process GPT Lite', 'process-gpt-lite', 'processgptlite.html#episodes', 55002],
  ['Ontological Studio', 'ontological-studio', 'ontologystudio.html#shorts', 54833],
];
const dialog = $('sponsor'), video = $('spotVideo'), play = $('spotPlay'), statusLine = $('spotStatus');
let pendingSpot = null, impression = null;
const dayMs = 86400000, kstOffset = 9 * 3600000;
const sponsorDay = ms => Math.floor((ms + kstOffset) / dayMs);
let completedSpot = '';
function rememberSpot(uid, day) {
  completedSpot = uid + ':' + day;
  store('golfAdDay:' + uid, String(day));
}

async function watchedToday(uid) {
  const day = sponsorDay(Date.now());
  if (completedSpot === uid + ':' + day || store('golfAdDay:' + uid) === String(day)) return true;
  if (!db || !uid || auth.currentUser?.uid !== uid) return false;
  // Use the existing index. Include yesterday for playback that crossed midnight.
  let timeout;
  try {
    const recent = fb.query(fb.ref(db, 'adViews/' + uid), fb.orderByChild('shownAt'),
      fb.startAt((day - 1) * dayMs - kstOffset));
    const snapshot = await Promise.race([fb.get(recent),
      new Promise(resolve => { timeout = setTimeout(resolve, 3000); })]);
    const today = sponsorDay(Date.now());
    if (snapshot && Object.values(snapshot.val() || {}).some(v =>
      v.state === 'completed' && sponsorDay(v.updatedAt) === today)) {
      rememberSpot(uid, today);
      return true;
    }
    return store('golfAdDay:' + uid) === String(today);
  } catch (e) {
    console.warn('광고 완료 기록 확인 실패', e.code);
    return false;
  } finally { clearTimeout(timeout); }
}

// One push key per presentation, even on the same hole in a later round.
// Firebase queues writes in order. A connectivity problem must not hold the player at the tee.
function recordSpot(state, elapsed = watched()) {
  if (!impression) return;
  const v = impression;
  const watchedMs = state === 'completed' ? v.durationMs :
    Math.min(v.durationMs, Math.max(v.watchedMs, Math.floor(elapsed * 1000)));
  if (state === v.state && (state !== 'playing' || watchedMs - v.watchedMs < 5000)) return;
  v.state = state;
  v.watchedMs = watchedMs;
  const change = {state, watchedMs, updatedAt: fb.serverTimestamp()};
  const op = state === 'shown'
    ? fb.set(v.ref, {...change, ad: v.ad, hole: v.hole, durationMs: v.durationMs, shownAt: fb.serverTimestamp()})
    : fb.update(v.ref, change);
  op.catch(e => console.warn('광고 시청 기록 저장 실패', e.code));
}
window.addEventListener('pagehide', () => recordSpot('paused'));
dialog.oncancel = e => e.preventDefault();
let checkingSpot = false;
async function showSponsor({hole, seed}) {
  if (checkingSpot || pendingSpot || hole <= 0 || hole % 3) return;
  const uid = user?.uid || '';
  checkingSpot = true;
  const skip = await watchedToday(uid);
  checkingSpot = false;
  const done = { t: 'sponsorDone', hole, seed };
  if (skip) return toGame(done);
  pendingSpot = done;
  const [name, file, page, durationMs] = spots[(hole / 3 - 1) % spots.length];
  if (db && user && auth.currentUser?.uid === user.uid) {
    impression = {ref: fb.push(fb.ref(db, 'adViews/' + user.uid)), ad: file, hole, durationMs, watchedMs: 0};
    recordSpot('shown', 0);
  }
  $('spotHole').textContent = hole + '홀 완료';
  $('spotTitle').textContent = name;
  $('spotLink').href = 'https://www.uengine.org/contents/' + page;
  $('spotProgress').value = 0;
  statusLine.textContent = '광고를 끝까지 보면 다음 홀로 이동해요.';
  play.textContent = '광고 재생';
  video.src = 'media/' + file + '.mp4';
  dialog.showModal();
  window.speechSynthesis?.cancel();
  startSpot();
}
function startSpot() {
  if (document.hidden || !pendingSpot) return;
  if (video.error) video.load();
  video.play().catch(() => {
    if (pendingSpot && video.paused && !video.error) play.textContent = '광고 재생 ▶';
  });
}
play.onclick = () => video.paused ? startSpot() : video.pause();
video.onplay = () => {
  if (document.hidden) { video.pause(); return; }
  play.textContent = '일시정지';
  statusLine.textContent = '광고를 끝까지 보면 다음 홀로 이동해요.';
};
video.onplaying = () => recordSpot('playing');
video.onpause = () => {
  if (!video.error && !video.ended) { play.textContent = '이어 보기 ▶'; recordSpot('paused'); }
};
document.addEventListener('visibilitychange', () => {
  if (pendingSpot && document.hidden) {
    video.pause();
    if (!video.error && !video.ended) recordSpot('paused');
  }
});
video.onerror = () => {
  if (!pendingSpot) return;
  recordSpot('error');
  statusLine.textContent = '영상을 불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.';
  play.textContent = '다시 시도';
};
// Only contiguous, actually played media counts. A seek, stalled network or a timer cannot finish a break.
function watched() {
  const ranges = video.played;
  let end = 0;
  for (let i = 0; i < ranges.length && ranges.start(i) <= end + 0.12; i++) end = ranges.end(i);
  return end;
}
video.onratechange = () => { if (video.playbackRate !== 1) video.playbackRate = 1; };
video.onseeking = () => {
  const end = watched();
  if (video.currentTime > end + 0.2) video.currentTime = end;
};
video.ontimeupdate = () => {
  if (!pendingSpot || !video.duration) return;
  const elapsed = watched();
  if (!video.paused && elapsed > 0) recordSpot('playing', elapsed);
  $('spotProgress').value = elapsed / video.duration;
  if (!video.paused) play.textContent = '일시정지 · ' + Math.ceil(video.duration - elapsed) + '초';
};
video.onended = () => {
  if (!pendingSpot) return;
  const end = watched();
  if (!video.duration || end + 0.25 < video.duration) {
    video.currentTime = end;
    startSpot();
    return;
  }
  recordSpot('completed', end);
  rememberSpot(user?.uid || '', sponsorDay(Date.now()));
  impression = null;
  const done = pendingSpot;
  pendingSpot = null;
  dialog.close();
  video.removeAttribute('src');
  video.load();
  $('unity-canvas').focus();
  toGame(done);
};

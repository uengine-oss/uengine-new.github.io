/* 새 요청 창(new-request-simple) — 나머지 선택은 접어 두고, 첨부와 녹음은 넣는 즉시 드라이브에 올린다. 보내지 않고 닫으면 10초 뒤 이 창에서 올린 것만 휴지통으로 보낸다.
   끊겨도 이어 올리고 새로 고쳐도 되살리는 길은 sheets.js 의 것을 그대로 쓴다. 여기서는 언제 시작하고 언제 지우는지만 정한다.
   「새 요청」에만 듣는다. 덧붙이기 · 연구 · 조사 요청 · 유지보수 접수의 첨부는 보낼 때 올리고, 닫아도 지우지 않는다.
   첨부 하나의 표시: now = 즉시 올리는 첨부(이 창이 지울 수 있음) · kept = 「보내기」를 눌렀음(지우지 않음) · upKey = 올리기 기록의 열쇠 · need = 사람이 눌러야 권한 창을 열 수 있음. */
window.CB_NEWREQ = function (h) {
  'use strict'
  const { NR, $, el, add, clear, SRC } = h
  const GRACE = Number(window.CB_CLOSE_MS) || 10000
  const on = () => !!(SRC && SRC.discardUpload)
  const live = () => NR.open && !NR.append && !NR.research && !NR.mc // 지금 보이는 것이 「새 요청」
  const all = (host) => (host.voice ? [host.voice] : []).concat(host.files)
  const ours = (host) => all(host).filter((f) => !f.kept && (f.now || (f.file && !f.restored))) // (뒤의 것 = 닫으면서 멈춘 녹음 · 너무 큰 파일)
  const keysOf = (list) => list.map((f) => f.upKey).filter(Boolean)

  /* ── 접힌 선택 ── */
  const box = () => document.querySelector('.nr-drawer .nr')
  function more(open) { box().classList.toggle('nr-open', open); $('nrMore').setAttribute('aria-expanded', String(open)) }
  function picked() {
    const kind = $('nrKind').value, links = h.parseLinks($('nrLinks').value), n = links.links.length + links.bad.length
    const list = [$('nrRepo').value && $('nrRepo').value !== h.AUTO ? $('nrRepo').value : '', { question: '질문', task: '작업' }[kind] || '', $('nrReview').checked ? '스펙 · 설계 먼저' : '', h.effort() || '', n ? '링크 ' + n : ''].filter(Boolean)
    const sig = list.join('\n'), row = $('nrPicked')
    if (row.dataset.sig === sig) return // (누르는 중에 다시 그리면 그 누름이 사라진다)
    row.dataset.sig = sig
    add(clear(row), list.length ? list.map((t) => el('span', { class: 'pill', text: t })) : '안 골라도 작업자가 내용을 보고 정해요')
  }
  $('nrMore').addEventListener('click', () => more(!box().classList.contains('nr-open')))
  box().addEventListener('change', picked)
  $('nrLinks').addEventListener('input', picked)

  /* ── 고르는 즉시 올리기 ── */
  let chain = Promise.resolve(), asking = null, refused = '', seq = 0
  const WHY = { consent: '드라이브 사용은 허락하지 않았어요.', auth: '로그인 시간이 끝나 올리지 못했어요. 다시 로그인해 주세요.', signedout: '다른 탭에서 로그아웃해 올리기가 멈췄어요. 다시 로그인해 주세요.' }
  const why = (e, f) => (e.code === 'stalled' ? '자꾸 끊겨 멈췄어요. ' + h.pctOf(f) + '%부터 이어 올려요.' : WHY[e.code] || (e && e.message) || String(e))
  function paint() { h.renderNrFiles(); h.renderVoice(); h.fillNewFoot() }
  function fail(f, text, need) { f.state = 'bad'; f.err = text; f.need = !!need; if (live()) NR.failed = true }
  // tap = 사람이 방금 넣었거나 눌렀다(권한 창을 열 수 있다). 되살리거나 다시 열 때는 묻지 않고 단추를 보인다
  function start(tap) {
    if (!on() || !live() || NR.sending) return
    all(NR).forEach((f) => { if (f.file && !f.restored && !f.now) { f.now = true; f.to = ''; f.kept = !!NR.pressed } })
    const go = all(NR).filter((f) => f.now && f.state === 'ready' && f.file)
    go.forEach((f) => { f.upKey = f.upKey || SRC.uploadKey(f.file, ++seq) }) // 첨부마다 열쇠가 다르다 — 같은 파일을 두 번 넣어도 드라이브 파일을 함께 쓰지 않는다
    if (!go.length || asking) return paint()
    const can = SRC.canUpload()
    if (can === 'yes') { refused = ''; go.forEach(queue) } else if (can === 'popup' && tap && !refused) ask()
    else go.forEach((f) => fail(f, refused || '구글의 드라이브 사용 허락이 필요해요.', true))
    paint()
  }
  function queue(f) {
    const key = f.upKey
    chain = chain.then(() => (f.state === 'ready' && key && f.upKey === key && !NR.mc && !at && all(h.homeOf(null)).includes(f) // (차례가 오기 전에 빼거나 닫았으면 건너뜀)
      ? h.upOne(f, !!f.blob).then(() => { if (f.state === 'bad' && live()) NR.failed = true; h.fillNewFoot() }) : null))
  }
  function settle(text) {
    asking = null
    refused = text
    if (NR.mc) return // (허락 창이 떠 있는 동안 유지보수를 켰다 — 현장 자료일 수 있으니 올리지 않는다. 끄면 opened 가 다시 시작한다)
    all(h.homeOf(null)).filter((f) => f.now && f.state === 'ready').forEach((f) => (text ? fail(f, text, true) : queue(f)))
    paint()
  }
  function ask() {
    asking = SRC.grant({ drive: true })
    asking.then((r) => settle(r.drive ? '' : WHY.consent), () => settle('허락 창이 막혔거나 닫혔어요.'))
  }
  function again(f) {
    if (NR.sending) return
    const redirect = SRC.canUpload() === 'redirect'
    refused = ''
    NR.files.concat(NR.voice || []).filter((x) => x.now && x.state === 'bad' && !x.big && (x === f || x.need)).forEach((x) => { x.state = 'ready'; x.err = ''; x.need = false })
    if (!h.nrFailed().length) NR.failed = false
    if (!redirect) return start(true)
    asking = Promise.all( // Google 에 다녀온다 — 첨부를 이 기기에 두고 떠난다. 돌아오면 되살려 저절로 올린다
      ours(NR).filter((x) => x.state === 'ready' && x.file).map((x) => SRC.stageUpload(x.file, h.upOpt(x, x === NR.voice)))).then(() => SRC.grant({ drive: true }))
    asking.then((r) => settle(r.drive ? '' : WHY.consent), () => settle('허락 창이 막혔거나 닫혔어요.'))
    paint()
  }
  const againBtn = (f) => (f.now && f.state === 'bad' && !f.big ? el('button', { type: 'button', class: 'btn sm nr-again', disabled: NR.sending, onclick: () => again(f) }, f.need ? '허락하고 올리기' : '다시 올리기') : null)
  const waitText = (f) => (!f.now ? '' : asking ? '구글 창에서 허락해 주세요' : '올리기 기다림')

  /* ── 닫으면 10초 뒤 지우기 ── 닫기 단추 · Esc · 바깥 누르기 · 뒤로 가기만 여기에 온다. 새로 고침 · 다른 앱 · 화면 잠금은 닫은 것이 아니다 */
  let at = 0, timer = null, field = false // field = 이 창에서 유지보수로 바꿔 첨부를 거뒀다
  function arm(when) { at = when; clearTimeout(timer); timer = setTimeout(expire, Math.max(0, when - Date.now())) }
  function expire() {
    clearTimeout(timer)
    at = 0
    const host = h.homeOf(null), gone = ours(host)
    gone.filter((f) => f !== host.voice).forEach(h.forgetUp)
    host.files = host.files.filter((f) => !gone.includes(f))
    if (host.voice && gone.includes(host.voice)) h.dropVoice(host)
    if (host === NR) { NR.failed = false; h.voiceMsg('') }
    paint()
  }
  function closed(recording) {
    if (!on()) return
    if (field) { field = false; expire(); return } // 유지보수를 켠 채 닫았거나 접수를 마쳤다 — 다음에 열 때 일반 첨부로 올라가지 않게 목록에서 뺀다
    if (NR.sending || NR.pressed || at) return
    const list = ours(h.homeOf(null)), n = list.length + (recording ? 1 : 0)
    if (!n) return
    arm(Date.now() + GRACE)
    SRC.discardUploadsAt(keysOf(list), at)
    h.flash('첨부 ' + n + '개는 10초 뒤 드라이브 휴지통으로 가요. 글은 이 기기에 남아요.', () => h.openNew($('newReqBtn')), '다시 열기')
  }
  // 새로 고친 뒤 되살린 기록에 지울 때가 적혀 있다. 그 사이 사람이 새 요청을 이미 열었으면 다시 연 것이다 — 지우지 않는다
  const due = (when) => (live() ? SRC.discardUploadsAt(keysOf(ours(NR)), 0) : arm(when))
  function opened() {
    more(false)
    document.querySelector('.nr-tip .nr-only-new').hidden = !on() // 드라이브에 올리지 않는 판에서는 그 안내를 보이지 않는다
    picked()
    if (NR.mc) return
    field = false
    if (at && Date.now() >= at) expire() // (휴대폰이 잠겨 시계가 멈춰 있던 때 — 10초가 지났으면 지운 것으로)
    else if (at) { clearTimeout(timer); at = 0; SRC.discardUploadsAt(keysOf(ours(NR)), 0) }
    if (!h.nrHasContent()) NR.pressed = false
    start(false)
  }
  // 「보내기」를 눌렀다 — 붙어 있는 첨부는 이제 지우지 않는다. 기기에 적힌 뒤에 보낸다
  function pressed() {
    if (!on()) return Promise.resolve()
    NR.pressed = true
    const list = ours(NR)
    list.forEach((f) => { f.kept = true })
    return SRC.keepUploads(keysOf(list))
  }
  // 회사 사람이 읽을 권한은 보낼 때 준다 — 보내기 전에는 올린 사람만 연다
  const share = () => (!on() ? Promise.resolve() : Promise.all(all(NR).filter((f) => f.now && f.fileId && !f.shared).map((f) =>
    SRC.shareUpload(f.fileId).then(() => { f.shared = true; f.shareError = '' }, (e) => { f.shareError = (e && e.message) || String(e) }))))

  /* ── 유지보수로 바꾸기 ── 현장 자료가 일반 첨부 폴더에 남지 않게, 올린 것은 곧바로 거두고 파일은 이 기기에만 둔다 */
  function toMaintenance() {
    if (!on() || !NR.mc) return
    field = true
    const list = ours(NR), left = all(NR).filter((f) => f.now && f.kept && f.fileId).length // 「보내기」를 눌렀던 것은 지우지 않는다 — 남아 있다고 알린다
    const note = left ? '첨부 ' + left + '개는 내 드라이브 「change 보드 첨부」에 남아 있어요. 고객 현장 자료라면 직접 지워 주세요.' : ''
    if (!list.length) { if (note) h.nrMsg(note); return }
    keysOf(list).forEach((k) => SRC.discardUpload(k))
    list.forEach((f) => { f.state = f.big ? 'bad' : 'ready'; f.sent = 0; f.sending = 0; f.upKey = ''; f.fileId = ''; f.url = f.blob ? f.url : ''; f.driveUrl = ''; f.need = false })
    NR.files = NR.files.filter((f) => f.file || f.kept || !f.now)
    if (NR.voice && NR.voice.now && !NR.voice.file) NR.voice = null
    NR.failed = false
    h.nrMsg('앞에서 올린 첨부는 드라이브 휴지통으로 옮겼어요. 필요한 현장 파일은 「유지보수」에서 다시 골라 주세요.' + (note && ' ' + note))
  }

  return { on, asked: () => asking, more, picked, start, againBtn, waitText, why, due, closed, opened, pressed, share, toMaintenance }
}

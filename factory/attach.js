/* (v1.65 attach-record-everywhere) 첨부와 녹음 — 의견과 채팅을 적는 모든 칸이 함께 쓰는 부품.
   CORE: 붙여 넣은 파일의 이름, 녹음기, 첨부 한 줄의 꼴. 새 요청 창도 이것을 쓴다.
   BOX : 글 칸 하나에 붙는 첨부 칸. 붙인 것은 칸의 이름(key)마다 따로 들고 있어서 화면을 다시 그려도 남고, 올리기 전의 파일과 글은 이 기기에 적어 두어 새로 고쳐도 남는다.
   파일은 「보내기」를 누를 때 내 드라이브에 올린다(sheets.js 의 이어 올리기 그대로). 커서가 있는 칸이나 놓은 칸에만 붙는다. */
window.CB_ATTACH_CORE = (function () {
  'use strict'
  const p2 = (n) => String(n).padStart(2, '0')
  const kst = (ms) => new Date(ms + 9 * 3600000)
  const cleanName = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim()
  const isImage = (type) => /^image\//i.test(String(type || ''))
  const PASTE_EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'image/avif': 'avif', 'image/bmp': 'bmp', 'image/tiff': 'tiff', 'image/heic': 'heic', 'image/heif': 'heif', 'image/svg+xml': 'svg' }

  /* ── 붙여 넣기 ── 브라우저는 화면 캡처를 대개 「image.png」로 준다 → 「붙여 넣은 그림 21-05-09.png」(한국 시각). 이름이 있는 파일은 그대로 */
  function pasteName(f, ms) {
    const name = cleanName(f.name), type = String(f.type || '').toLowerCase()
    if (name && !/^image\.[a-z0-9]+$/i.test(name)) return name
    const ext = ((/\.([a-z0-9]+)$/i.exec(name) || [])[1] || PASTE_EXT[type] || (type.split('/')[1] || '').replace(/[^a-z0-9]/g, '') || 'png').toLowerCase()
    const k = kst(ms)
    return (isImage(type) || !type ? '붙여 넣은 그림 ' : '붙여 넣은 파일 ') + p2(k.getUTCHours()) + '-' + p2(k.getUTCMinutes()) + '-' + p2(k.getUTCSeconds()) + '.' + ext
  }
  // 이미 있는 이름이면 「(2)」를 붙인다
  function uniqueName(name, files) {
    const taken = (n) => files.some((x) => x.name === n)
    if (!taken(name)) return name
    const m = /^(.*?)(\.[^.\s]{1,8})?$/.exec(name)
    for (let i = 2; ; i++) { const n = m[1] + ' (' + i + ')' + (m[2] || ''); if (!taken(n)) return n }
  }
  // 드라이브에 올라가는 이름도 같게 — 이름이 바뀌면 같은 바이트로 새 File 을 만든다
  function pastedFile(f, ms, files) {
    const name = uniqueName(pasteName(f, ms), files)
    if (name === f.name) return f
    try { return new File([f], name, { type: f.type || '', lastModified: f.lastModified || ms }) } catch (e) { return f }
  }
  // 클립보드의 파일 → { files, onlyNames }. onlyNames = 글이 없거나 붙여 넣은 파일 이름뿐(Finder 에서 복사) — 그때는 글 칸에 넣지 않는다
  function clip(cd) {
    const files = []
    if (!cd) return { files, onlyNames: false }
    Array.prototype.forEach.call(cd.items || [], (it) => { if (it && it.kind === 'file') { const f = it.getAsFile(); if (f) files.push(f) } })
    if (!files.length) Array.prototype.forEach.call(cd.files || [], (f) => files.push(f)) // items 가 없는 브라우저(같은 파일을 두 번 넣지 않게 한쪽만)
    const names = files.map((f) => f.name), text = files.length ? String(cd.getData('text/plain') || '').trim() : ''
    return { files, onlyNames: !text || text.split(/\r?\n/).every((s) => { const x = s.trim(); return !x || names.indexOf(x) >= 0 || names.indexOf(x.split('/').pop()) >= 0 }) }
  }

  /* ── 녹음기 ── 한 번에 하나. 고르는 차례: webm(opus — 크롬 · 엣지 · 파이어폭스) → mp4(사파리 · 아이폰) → 브라우저가 고른 것 */
  const MAX_SEC = () => Number(window.CB_VOICE_MAX_SEC) || 600 // 10분까지 — 끝나기 1분 전에 알린다
  const WARN_SEC = 60, BITS = 32000 // 말소리에는 넉넉하다 — 10분이 2.4MB 쯤
  const TYPES = [['audio/webm;codecs=opus', 'audio/webm', 'webm'], ['audio/mp4', 'audio/mp4', 'm4a'], ['audio/webm', 'audio/webm', 'webm'], ['audio/ogg;codecs=opus', 'audio/ogg', 'ogg']]
  function pickType() {
    const MR = window.MediaRecorder
    for (const t of TYPES) { try { if (MR && MR.isTypeSupported && MR.isTypeSupported(t[0])) return { want: t[0], mime: t[1], ext: t[2] } } catch (e) { /* 없음 */ } }
    return { want: '', mime: '', ext: '' }
  }
  function typeOf(mimeType) {
    const m = String(mimeType || '').toLowerCase().split(';')[0].trim()
    if (/mp4|aac|m4a/.test(m)) return { mime: 'audio/mp4', ext: 'm4a' }
    if (/ogg/.test(m)) return { mime: 'audio/ogg', ext: 'ogg' }
    return { mime: 'audio/webm', ext: 'webm' }
  }
  // 파일 이름 = 녹음을 시작한 한국 시각: 「음성 요청 2026-12-06 13-05.webm」
  function voiceName(word, ms, ext) {
    const k = kst(ms)
    return word + ' ' + k.getUTCFullYear() + '-' + p2(k.getUTCMonth() + 1) + '-' + p2(k.getUTCDate()) + ' ' + p2(k.getUTCHours()) + '-' + p2(k.getUTCMinutes()) + '.' + ext
  }
  function micError(err) {
    const n = err && err.name
    if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') {
      return '마이크를 쓰도록 허락하지 않았어요 — 주소창 옆 사이트 설정(자물쇠)에서 마이크를 「허용」으로 바꾼 뒤 다시 눌러 주세요. 휴대폰은 설정의 브라우저 마이크 권한도 확인해 주세요.'
    }
    if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'OverconstrainedError') return '마이크를 찾지 못했어요 — 마이크가 연결돼 있는지 확인해 주세요.'
    if (n === 'NotReadableError' || n === 'TrackStartError' || n === 'AbortError') return '마이크를 열지 못했어요 — 다른 앱(회의 · 녹음)이 마이크를 쓰고 있으면 닫고 다시 눌러 주세요.'
    return '녹음을 시작하지 못했어요 — ' + ((err && (err.message || err.name)) || String(err))
  }
  const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)
  const NO_MIC = '이 브라우저에서는 바로 녹음할 수 없어요 — 녹음 앱으로 녹음한 파일을 「첨부」로 넣어 주세요.'
  const silence = (stream) => { try { stream.getTracks().forEach((t) => { try { t.stop() } catch (e) { /* 없음 */ } }) } catch (e) { /* 없음 */ } }
  let now = null // 지금 녹음하는(또는 마이크를 묻는) 것 — 화면 전체에 하나
  // o: { word 파일 이름의 앞말, wanted() 허락을 기다린 뒤에도 녹음할지, begun(r), tick(초), warn(), failed(말), broke(말), done({ … } | null 소리 없음) }
  function record(o) {
    if (now) stop(now)
    const r = now = { asking: true, o }
    Promise.resolve().then(() => navigator.mediaDevices.getUserMedia({ audio: true })).then((stream) => {
      if (now !== r || !o.wanted()) { silence(stream); if (now === r) now = null; return }
      const ty = pickType(), opt = { audioBitsPerSecond: BITS }
      if (ty.want) opt.mimeType = ty.want
      let recorder
      try { recorder = new MediaRecorder(stream, opt) } catch (e) { silence(stream); throw e }
      Object.assign(r, { asking: false, recorder, stream, chunks: [], t0: Date.now(), type: ty, warned: false })
      recorder.ondataavailable = (e) => { if (e.data && e.data.size) r.chunks.push(e.data) }
      recorder.onstop = () => finish(r)
      recorder.onerror = (e) => { o.broke('녹음이 끊겼어요 — ' + ((e && e.error && e.error.message) || '알 수 없는 이유') + '. 녹음된 데까지 남겼어요.'); stop(r) }
      recorder.start(1000)
      r.timer = setInterval(() => tick(r), 250)
      o.begun(r)
    }).catch((err) => { if (now === r) now = null; r.asking = false; o.failed(micError(err)) })
    return r
  }
  function tick(r) {
    if (now !== r) return
    const s = (Date.now() - r.t0) / 1000
    if (s >= MAX_SEC()) { r.capped = true; stop(r); return }
    if (!r.warned && s >= MAX_SEC() - WARN_SEC) { r.warned = true; r.o.warn() }
    r.o.tick(s)
  }
  function stop(r) {
    if (!r) return
    if (!r.recorder) { if (now === r) now = null; return } // (마이크를 묻는 중 — 그만둔다)
    clearInterval(r.timer)
    r.t1 = Math.min(Date.now(), r.t0 + MAX_SEC() * 1000)
    if (now === r) now = null
    try { if (r.recorder.state !== 'inactive') r.recorder.stop(); else finish(r) } catch (e) { finish(r) }
  }
  function finish(r) {
    if (r.done) return
    r.done = true
    clearInterval(r.timer)
    silence(r.stream)
    if (now === r) now = null
    const ty = r.type.mime ? r.type : typeOf(r.recorder.mimeType), blob = new Blob(r.chunks, { type: ty.mime })
    if (!blob.size) { r.o.done(null); return }
    const name = voiceName(r.o.word, r.t0, ty.ext)
    // 올릴 File 은 한 번만 만든다(이름 · 크기 · 고친 때가 같아야 다시 보낼 때 · 새로 고침 뒤에 같은 올리기로 이어진다)
    let file
    try { file = new File([blob], name, { type: ty.mime, lastModified: r.t0 }) } catch (e) { file = blob }
    r.o.done({ blob, file, name, mime: ty.mime, size: blob.size, seconds: Math.max(1, Math.round(((r.t1 || Date.now()) - r.t0) / 1000)), capped: !!r.capped })
  }

  /* ── 첨부 한 줄 ── (v1.4) 음성 · 올린 파일은 앞에 kind= · mime= · dur= 낱말. (v1.65) voice= 는 녹음을 옮겨 적을 때 찾는 지문. 링크는 「- <이름> <주소>」 */
  const MIME_RE = /^[a-z0-9][a-z0-9.+-]*\/[a-z0-9][a-z0-9.+-]*$/
  const ATT_NAME = { audio: '음성', file: '파일', link: '링크' }
  function attLine(a) {
    const toks = [], mime = String(a.mime || '').toLowerCase().split(';')[0].trim()
    if (a.kind === 'audio' || a.kind === 'file') toks.push('kind=' + a.kind)
    if (a.kind !== 'link' && MIME_RE.test(mime)) toks.push('mime=' + mime)
    if (a.kind === 'audio' && a.seconds != null) toks.push('dur=' + Math.round(a.seconds))
    if (a.kind === 'audio' && /^[0-9a-f]{32}$/.test(a.voice || '')) toks.push('voice=' + a.voice)
    return '- ' + toks.concat([cleanName(a.name) || ATT_NAME[a.kind || 'link'], a.url]).join(' ')
  }
  const withAtt = (text, att) => (att && att.length ? (text ? text + '\n\n' : '') + '첨부:\n' + att.map(attLine).join('\n') : text)

  return { cleanName, isImage, pastedFile, clip, canRecord, NO_MIC, MAX_SEC, record, stop, recording: () => now, attLine, withAtt, MIME_RE, ATT_NAME }
})()

window.CB_ATTACH = function (h) {
  'use strict'
  const C = window.CB_ATTACH_CORE
  const { el, add, clear, svgIcon, SRC, fmtSize, fmtDur, isPic, pctOf } = h
  const TEXTS = 'change-board-say-drafts', TO = 'say:', KEEP_MS = 7 * 86400000, HAND_MS = 50 * 60000
  const MAX_FILES = (SRC && SRC.UPLOAD && SRC.UPLOAD.MAX_FILES) || 20, MAX_BYTES = (SRC && SRC.UPLOAD && SRC.UPLOAD.MAX_BYTES) || 5 * 1073741824
  const CLIP = 'M20 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8', MIC = 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3', DOC = 'M6 3h8l4 4v14H6zM14 3v4h4'
  const on = () => !!(SRC && SRC.upload && SRC.discardUpload) && !h.local && h.contractAtLeast('1.65')

  /* ── 칸마다 들고 있는 것 ── key → { files, voice, rec, msg, bad, sending, cs } */
  const boxes = new Map(), bars = new Set()
  const boxOf = (key) => { let b = boxes.get(key); if (!b) boxes.set(key, b = { key, files: [], voice: null, rec: null, msg: '', bad: false, sending: false, cs: null }); return b }
  const all = (b) => (b.voice ? [b.voice] : []).concat(b.files)
  const count = (key) => { const b = boxes.get(key); return b ? all(b).length : 0 }
  const busy = (key) => { const b = boxes.get(key); return !!(b && (b.rec || b.sending)) }
  // 녹음만으로 뜻이 전해지는지 — 이유를 꼭 적어야 하는 창에서 쓴다(사진만으로는 이유가 되지 않는다)
  const recording = (key) => !!((boxes.get(key) || {}).rec)
  const spoken = (key) => { const b = boxes.get(key); return !!(b && b.voice && !b.cs) }

  /* ── 쓰던 글 ── 칸마다 하나, 이 기기에 7일 */
  const texts = () => { try { return JSON.parse(localStorage.getItem(TEXTS) || '{}') || {} } catch (e) { return {} } }
  const textOf = (key) => { const t = on() && texts()[key]; return t && Date.now() - t.t < KEEP_MS ? String(t.text || '') : '' }
  function keepText(key, text) {
    const l = texts(), now = Date.now()
    Object.keys(l).forEach((k) => { if (now - (l[k].t || 0) > KEEP_MS) delete l[k] })
    if (text && text.trim()) l[key] = { text, t: now }; else delete l[key]
    try { localStorage.setItem(TEXTS, JSON.stringify(l)) } catch (e) { /* 이 창에서만 */ }
  }

  /* ── 붙이기 · 빼기 ── */
  let seq = 0
  const urls = new Map()
  function urlOf(f) { if (!f.file) return ''; if (!urls.has(f)) urls.set(f, URL.createObjectURL(f.file)); return urls.get(f) }
  function free(f) { if (urls.has(f)) { URL.revokeObjectURL(urls.get(f)); urls.delete(f) } }
  function stage(b, f) { // 새로 고쳐도 남게 이 기기에 적어 둔다 — 고객 현장 자료는 적지 않는다(이 창에서만)
    if (b.cs) return
    f.upKey = SRC.uploadKey(f.file, 's' + (++seq))
    SRC.stageUpload(f.file, { kind: f.kind, seconds: f.seconds, to: TO + b.key, key: f.upKey, now: true })
  }
  function addFiles(key, list, pasted) {
    const b = boxOf(key), now = Date.now(), L = b.only || {}, max = L.max || MAX_FILES
    let over = 0, odd = 0
    if (b.sending || !list || !list.length) return
    Array.prototype.forEach.call(list, (f0) => {
      if (L.name && !L.name.test(f0.name || '')) { odd++; return }
      if ((L.max ? all(b).length : b.files.length) >= max) { over++; return }
      const file = pasted ? C.pastedFile(f0, now, b.files) : f0, big = (file.size || 0) > (L.bytes || MAX_BYTES)
      const f = { id: ++seq, kind: 'file', file, name: C.cleanName(file.name) || '파일', size: file.size || 0, mime: file.type || '', state: big ? 'bad' : 'ready', big, err: big ? (L.size || '5GB') + '가 넘어요' : '', sent: 0 }
      b.files.push(f)
      if (!big) stage(b, f)
    })
    say(b, odd ? L.say : over ? '파일은 ' + max + '개까지예요. ' + over + '개는 넣지 않았어요.' : '', !!(odd || over))
    changed(b)
  }
  function drop(b, f) {
    if (b.voice === f) b.voice = null; else b.files = b.files.filter((x) => x !== f)
    free(f)
    if (f.upKey) SRC.discardUpload(f.upKey).then((r) => { if (r === 'sent') SRC.forgetUpload(f.upKey) }) // 올렸으나 보내지 못한 것이면 드라이브 휴지통으로. 보내기를 누른 뒤의 것은 이미 갔을 수 있어 파일은 두고 이 기기의 기록만 지운다
  }
  function remove(key, f) { const b = boxOf(key); if (b.sending) return; drop(b, f); say(b, ''); changed(b) }
  function say(b, text, bad) { b.msg = text || ''; b.bad = !!bad }

  /* ── 녹음 ── */
  const stop = (key) => { if (recording(key)) voice(key) } // 창을 닫을 때 — 녹음된 데까지 남긴다
  function voice(key) {
    const b = boxOf(key)
    if (b.rec) { C.stop(b.rec); if (b.rec && b.rec.asking) { b.rec = null; say(b, ''); changed(b) } return }
    if (b.sending) return
    if (!C.canRecord()) { say(b, C.NO_MIC, true); paint(b); return }
    say(b, '마이크를 「허용」해 주세요.')
    const mine = () => b.rec === r
    const r = C.record({
      word: '녹음', wanted: mine, begun: () => { say(b, ''); changed(b) }, tick: () => clock(b),
      warn: () => { say(b, '1분 남았어요. ' + fmtDur(C.MAX_SEC()) + '에 자동으로 멈춰요.'); paint(b) },
      failed: (t) => { if (!mine()) return; b.rec = null; say(b, t, true); changed(b) },
      broke: (t) => say(b, t, true),
      done: (v) => {
        if (!mine()) return // (비운 칸의 녹음 — 버린다)
        b.rec = null
        if (!v) { say(b, '녹음된 소리가 없어요. 다시 녹음해 주세요.', true); changed(b); return }
        if (b.voice) drop(b, b.voice) // 다시 녹음하면 앞 녹음을 바꾼다
        b.voice = { id: ++seq, kind: 'audio', file: v.file, name: v.name, size: v.size, mime: v.mime, seconds: v.seconds, state: 'ready', err: '', sent: 0 }
        stage(b, b.voice)
        if (!b.bad) say(b, v.capped ? '녹음 한도인 ' + fmtDur(C.MAX_SEC()) + '이 되어 자동으로 멈췄어요 — 여기까지 녹음은 남아 있어요.' : '')
        changed(b)
      },
    })
    b.rec = r
    changed(b)
  }

  /* ── 그리기 ── 같은 칸이 두 곳에 보일 수 있다(목록과 자세히) — 둘 다 고친다 */
  const live = (b) => { const out = []; for (const x of bars) { if (x.key !== b.key) continue; if (x.root.isConnected || x.opt.cs) { x.seen = true; out.push(x) } else if (x.seen) bars.delete(x); else out.push(x) } return out }
  function paint(b) { live(b).forEach((x) => draw(x, b)) }
  function changed(b) { paint(b); live(b).forEach((x) => { if (x.opt.change) x.opt.change() }) }
  function clock(b) { live(b).forEach((x) => { const t = x.root.querySelector('.av-clock'); if (t && b.rec && b.rec.t0) t.textContent = fmtDur((Date.now() - b.rec.t0) / 1000) }) }
  const status = (f) => (f.state === 'up' ? (f.wait ? '연결 기다림 ' : '올리는 중 ') + pctOf(f) + '%' : f.state === 'bad' ? '못 올림 — ' + f.err : f.state === 'done' ? '올림' : f.size ? fmtSize(f.size) : '')
  function row(b, f) {
    const v = f.kind === 'audio', pic = !v && f.file && isPic(f.name, f.mime)
    return el('li', { class: 'av-item' + (v ? ' is-voice' : ''), 'data-av-file': f.name, 'data-state': f.state, style: f.state === 'up' ? '--p:' + pctOf(f) + '%' : null }, [
      pic ? el('button', { type: 'button', class: 'av-pic', 'data-pic-url': urlOf(f), 'data-pic-name': f.name, 'aria-haspopup': 'dialog', 'aria-label': f.name + ' 크게 보기' }, el('img', { src: urlOf(f), alt: '', draggable: 'false', onerror: (e) => { e.currentTarget.remove() } }))
        : v ? null : el('span', { class: 'av-ico', 'aria-hidden': 'true' }, svgIcon(DOC)),
      v && f.file ? el('audio', { controls: true, preload: 'metadata', src: urlOf(f), 'aria-label': '녹음 들어 보기' }) : el('span', { class: 'av-name', title: f.name, text: f.name }),
      el('span', { class: 'av-st', text: v && f.state === 'ready' ? fmtDur(f.seconds || 0) : status(f) }),
      el('button', { type: 'button', class: 'av-x', 'aria-label': (v ? '녹음' : f.name) + ' 빼기', title: '빼기', disabled: b.sending, onclick: () => remove(b.key, f) }, '×'),
    ])
  }
  function draw(x, b) {
    const show = on(), off = !show || (x.opt.off && x.opt.off()), rec = b.rec
    x.root.hidden = !show
    if (!show) return
    const playing = x.list.querySelector('audio') // 다시 그리면 듣던 소리가 끊긴다 — 목록이 그대로면 두고 글만 바꾼다
    const sig = JSON.stringify([all(b).map((f) => [f.id, f.state, f.err]), b.sending])
    if (x.sig !== sig || !playing) { x.sig = sig; clear(x.list); add(x.list, all(b).map((f) => row(b, f))) }
    else all(b).forEach((f, i) => { const li = x.list.children[i], s = li && li.querySelector('.av-st'); if (s && f.state !== 'ready') { s.textContent = status(f); li.style.setProperty('--p', pctOf(f) + '%') } })
    x.list.hidden = !x.list.children.length
    x.pick.disabled = x.rec.disabled = !!off || b.sending
    const st = rec ? (rec.asking ? 'asking' : 'recording') : 'idle'
    if (x.root.getAttribute('data-rec') !== st || !x.rec.childNodes.length) {
      x.root.setAttribute('data-rec', st)
      add(clear(x.rec), st === 'recording' ? [el('span', { class: 'av-dot', 'aria-hidden': 'true' }), '멈추기 ', el('span', { class: 'av-clock num', text: fmtDur((Date.now() - rec.t0) / 1000) })] : [svgIcon(MIC), st === 'asking' ? '마이크 여는 중' : '녹음'])
    }
    x.rec.setAttribute('aria-label', st === 'recording' ? '녹음 멈추기' : b.voice ? '다시 녹음' : '녹음')
    x.rec.title = b.voice && !rec ? '다시 녹음하면 앞 녹음은 없어져요' : ''
    const lack = x.opt.need && all(b).length && !b.voice && !rec && !x.ta.value.trim() ? '. 글을 적거나 녹음해야 보낼 수 있어요' : ''
    const note = b.msg || (all(b).length ? b.cs ? typeof b.cs.note === 'function' ? b.cs.note() : b.cs.note : '회사 계정이 있으면 누구나 열 수 있어요' + lack : '')
    x.msg.textContent = note
    x.msg.className = 'av-msg' + (b.msg && b.bad ? ' bad' : '')
    x.msg.hidden = !note
  }
  /* 글 칸에 붙인다 → 글 칸 바로 아래에 놓을 요소.
     opt: change() 붙인 것이 바뀜(보내기 단추를 다시 정한다) · off() 참이면 누를 수 없음 · also: [함께 보내는 글 칸들] · text:false 글을 적어 두지 않음(칸이 스스로 남긴다) · need 글이나 녹음이 꼭 있어야 하는 칸(파일만으로는 못 보낸다고 알린다) · cs: { note, put(files, progress) } 고객 현장 자료
     · only: { name 받는 파일 이름, say 받지 않을 때의 말, accept, max 녹음을 합친 수, bytes, size } */
  function bar(key, ta, opt) {
    const b = boxOf(key), x = { key, ta, opt: opt || {} }
    b.cs = x.opt.cs || null; b.only = x.opt.only || null
    x.list = el('ul', { class: 'av-list', 'aria-label': '첨부', 'data-pics': 'at:' + key, hidden: true })
    x.input = el('input', { type: 'file', multiple: true, hidden: true, accept: (b.only || {}).accept || null, onchange: (e) => { addFiles(key, [...e.target.files]); e.target.value = '' } })
    x.pick = el('button', { type: 'button', class: 'av-b', 'data-av-pick': key, onclick: () => x.input.click() }, [svgIcon(CLIP), '첨부'])
    x.rec = el('button', { type: 'button', class: 'av-b', 'data-av-rec': key, onclick: () => voice(key) })
    x.msg = el('p', { class: 'av-msg', role: 'status', 'aria-live': 'polite', hidden: true })
    x.root = el('div', { class: 'av', 'data-av': key, 'data-rec': 'idle' }, [x.list, el('div', { class: 'av-tools' }, [x.pick, x.rec, x.input, x.msg])])
    bars.add(x)
    if (x.opt.need) ta.addEventListener('input', () => { if (all(b).length) draw(x, b) })
    const open = () => on() && !ta.disabled && !(x.opt.off && x.opt.off())
    const tas = [ta].concat(x.opt.also || []) // 한 번에 보내는 칸이 여럿이면(현장 이슈의 증상 · 원인 · 조치) 첨부는 한 묶음이다
    tas.forEach((t) => { t.dataset.say = key })
    tas.forEach((t) => t.addEventListener('paste', (e) => { const c = C.clip(e.clipboardData); if (!c.files.length || !open()) return; if (c.onlyNames) e.preventDefault(); e.stopPropagation(); addFiles(key, c.files, true) }))
    const has = (e) => !!(e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files'))
    ;tas.concat(x.root).forEach((n) => {
      n.addEventListener('dragover', (e) => { if (!has(e) || !open()) return; e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy'; (n === x.root ? ta : n).classList.add('av-over') })
      n.addEventListener('dragleave', () => (n === x.root ? ta : n).classList.remove('av-over'))
      n.addEventListener('drop', (e) => { (n === x.root ? ta : n).classList.remove('av-over'); if (!has(e) || !open()) return; e.preventDefault(); e.stopPropagation(); addFiles(key, e.dataTransfer.files) })
    })
    if (x.opt.text !== false && !b.cs && on()) { // 고객 현장의 글은 이 기기에 적어 두지 않는다
      ta.addEventListener('input', () => keepText(key, ta.value))
      if (!ta.value) { const t = textOf(key); if (t) { ta.value = t; ta.dispatchEvent(new Event('input')) } }
    }
    draw(x, b)
    return x.root
  }
  // 글 칸 밖에 놓은 파일로 페이지가 바뀌지 않게 — 아무 칸에도 붙이지 않는다
  document.addEventListener('dragover', (e) => { if (!on() || e.defaultPrevented || !e.dataTransfer || ![...(e.dataTransfer.types || [])].includes('Files')) return; e.preventDefault(); e.dataTransfer.dropEffect = 'none' })

  /* ── 보내기 ── 누른 그 자리에서 부른다(권한 창은 사람이 누른 직후에만 열린다) → [{ name, url, kind, mime, seconds, voice }]. 하나라도 올리지 못하면 이유를 던지고 모두 그대로 남긴다 */
  function send(key) {
    const b = boxes.get(key)
    if (b && b.rec) return Promise.reject(new Error('녹음을 멈춘 뒤 보내 주세요.'))
    if (!b || !all(b).length) return Promise.resolve([])
    if (b.sending) return Promise.reject(new Error('첨부를 올리는 중이라 다시 보낼 수 없어요 — 잠시 기다려 주세요.'))
    const big = b.files.find((f) => f.big)
    if (big) return Promise.reject(new Error('「' + big.name + '」은 ' + ((b.only || {}).size || '5GB') + '가 넘어 올릴 수 없어요. 빼고 보내 주세요.'))
    const ask = b.cs ? Promise.resolve() : SRC.grant({ drive: true }).then((r) => { if (!r.drive) throw new Error('드라이브 사용을 허용하지 않아 첨부를 올리지 못했어요 — 구글 안내 창에서 허용해 주세요.') })
    b.sending = true
    say(b, '')
    changed(b)
    const up = (f) => {
      const hand = () => { // 소리를 이 맥에 건넨다. 건넨 것은 한 시간 뒤 비워지므로 오래된 지문은 쓰지 않는다
        if (f.kind !== 'audio' || (f.voice && Date.now() - f.voiceAt < HAND_MS)) return null
        f.voice = ''
        return f.file && SRC.relay ? SRC.relay(f.file).then((id) => { f.voice = id; f.voiceAt = Date.now(); return SRC.noteVoice(f.upKey, id) }, () => { /* 글로 옮기지 못할 뿐 소리는 간다 */ }) : null
      }
      if (f.state === 'done') return hand()
      f.state = 'up'; f.err = ''; paint(b)
      return SRC.upload(f.file, (n, i) => { if (f.state !== 'up') return; f.sent = n; f.wait = !!(i && i.waiting); paint(b) }, { kind: f.kind, seconds: f.seconds, to: TO + b.key, key: f.upKey, now: true })
        .then((r) => SRC.shareUpload(r.id).then(() => r, () => { f.shareBad = true; return r }))
        .then((r) => { f.url = r.url; f.sent = f.size; f.state = 'done' }, (e) => { f.state = 'bad'; f.err = (e && e.message) || String(e); throw new Error('「' + (f.kind === 'audio' ? '녹음' : f.name) + '」을 올리지 못해 아무것도 보내지 않았어요 — 글과 첨부는 그대로 있어요. ' + f.err) })
        .then(hand).then(() => paint(b))
    }
    const list = all(b)
    return ask.then(() => (b.cs ? b.cs.put(list, (f, pct) => { f.state = 'up'; f.sent = Math.round(f.size * pct / 100); paint(b) }) : list.reduce((p, f) => p.then(() => up(f)), Promise.resolve()))).then(() => {
      b.sending = false; paint(b)
      return list.map((f) => ({ name: f.name, url: f.url, kind: f.kind, mime: f.mime, seconds: f.seconds, voice: f.voice || '' }))
    }, (e) => {
      b.sending = false
      list.forEach((f) => { if (f.state === 'up') f.state = f.url ? 'done' : 'ready' })
      say(b, (e && e.message) || String(e), true)
      changed(b)
      throw e
    })
  }
  // 보냈다 — 이 칸을 비운다. 드라이브의 파일은 그대로 두고 이 기기의 기록만 지운다
  function done(key) {
    keepText(key, '')
    const b = boxes.get(key)
    if (!b) return
    const list = all(b), keys = list.map((f) => f.upKey).filter(Boolean), rec = b.rec
    if (rec) { b.rec = null; C.stop(rec) }
    b.files = []; b.voice = null; b.sending = false
    say(b, '')
    list.forEach(free)
    if (keys.length) SRC.keepUploads(keys).then(() => keys.forEach((k) => SRC.forgetUpload(k)))
    changed(b)
  }
  // 보낸 줄이 시트에 적히기 전에 — 이제 지우지 않는 첨부라고 적어 둔다(보낸 뒤 기록을 지우기 전에 꺼져도 드라이브 파일이 남게)
  const keep = (key) => { const b = boxes.get(key); return b ? SRC.keepUploads(all(b).map((f) => f.upKey).filter(Boolean)) : Promise.resolve() }

  /* ── 새로 고친 뒤 ── sheets.js 가 되살린 것 가운데 이 부품의 것 */
  const owns = (p) => String(p.to || '').indexOf(TO) === 0
  function restore(list) {
    list.filter(owns).forEach((p) => {
      const b = boxOf(p.to.slice(TO.length)), v = p.kind === 'audio'
      // (보낸 것은 done 이 기록을 지운다 — 「보냄」 표시가 있는데 남아 있으면 시트에 적지 못한 것이라 글과 함께 되살린다)
      if (v ? b.voice : b.files.length >= MAX_FILES) return
      const f = { id: ++seq, kind: p.kind, file: p.file, name: p.name, size: p.size || 0, mime: p.type || '', seconds: p.seconds || 0, state: p.result ? 'done' : 'ready', err: '', sent: p.offset || 0, url: (p.result && p.result.url) || '', upKey: p.key, voice: p.voice, voiceAt: p.voiceAt }
      if (v) b.voice = f; else b.files.push(f)
      changed(b)
    })
  }
  const unsaved = () => !!C.recording() || [...boxes.values()].some((b) => b.sending || b.cs && all(b).length)
  const any = () => !!C.recording() || [...boxes.values()].some((b) => all(b).length)
  const refresh = () => { for (const x of [...bars]) if (x.root.isConnected || x.opt.cs) draw(x, boxOf(x.key)) }

  return { on, bar, count, busy, recording, spoken, stop, send, keep, done, withAtt: C.withAtt, owns, restore, unsaved, any, refresh, textOf, keepText, state: (key) => boxes.get(key) }
}

/* (v1.57) 대시보드 채팅 — 오른쪽 아래 둥근 단추와 작은 채팅창. 진행 상황을 묻고, 답에 나온 카드를 눌러 연다.
   물은 글은 시트 「대시보드 채팅」의 내 칸에 적고(SRC.chat.put), 답은 같은 열의 아래쪽(이 맥만 쓰는 줄)에서 내 것만 읽는다(SRC.chat.read).
   채팅은 결정을 처리하지 않는다 — 승인 · Accept · 버림 · 새 요청은 지금의 단추로만. 누가 물을 수 있는지도 여기서는 안내일 뿐이고 정하는 것은 답하는 쪽이다.
   글은 언제나 글자 그대로(textContent) 보인다. AI CTO 에 끼운 화면과 미리 보기에는 단추가 없다. */
window.CB_CHAT = function (h) {
  'use strict'
  const { S, SRC, el, add, clear, svgIcon, str, parseTime } = h
  if (h.local || !SRC || !SRC.chat) return null
  const OUT = 'change-board-chat-out', SEEN = 'change-board-chat-seen', MAX = 1000
  const LATE = 45000, CLAIM = 30000, OFF = 11 * 60000, AGAIN = 90000, GIVE_UP = 3 * 86400000 // 못 받은 것으로 보는 때 · 자리를 다시 신청하는 간격 · 꺼진 것으로 보는 때(살아 있음은 5분마다) · 다시 적는 때 · 그만 보내는 때
  const wide = window.matchMedia('(min-width: 720px)')
  const SAY = 'M4 5h16v11H10l-5 4v-4H4z', DOWN = 'M6 9l6 6 6-6', GO = 'M5 12h14M13 6l6 6-6 6'
  const ASK_ME = ['지금 무엇이 밀려 있어?', '내 승인을 기다리는 일이 있어?', '오늘 끝난 일을 알려 줘']
  const json = (v, d) => { try { return JSON.parse(v) || d } catch (e) { return d } }
  const load = (k, d) => { try { return json(localStorage.getItem(k), d) } catch (e) { return d } }
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { /* 이 창에서만 */ } }
  const me = () => { const m = SRC.me && SRC.me(); return m && m.email ? String(m.email).trim().toLowerCase() : '' }

  let on = false, open = false, items = [], beat = NaN, full = 0, readBad = '', readAt = 0, out = load(OUT, []).filter((x) => x && x.id && (x.q || x.a)), busy = false, sending = false, timer = 0, sig = '', layered = false
  const mine = () => out.filter((x) => x.u === me())
  // 다른 탭에서 보내던 질문을 지우지 않는다 — 이 탭이 거둔 것만 빼고 합쳐 둔다
  const gone = new Set()
  function saveOut() { const has = new Set(out.map((x) => x.id)); out = out.concat(load(OUT, []).filter((x) => x && x.id && (x.q || x.a) && !has.has(x.id) && !gone.has(x.id))); save(OUT, out) }
  const waiting = () => mine().some((x) => !x.no) || items.some((x) => x.s === 'got' || x.s === 'find')
  const handed = () => items.some((x) => x.s === 'hand')
  const answered = (x) => x.s === 'done' || x.s === 'hand' || x.s === 'work' || x.s === 'no'
  const doneAt = (x) => Math.max(isFinite(x.d) ? x.d : 0, isFinite(x.w) ? x.w : 0)
  const unread = () => { const t = (load(SEEN, {})[me()]) || 0; return items.filter((x) => answered(x) && doneAt(x) > t).length }
  const why = () => { const mineRoles = h.myRoles(); return mineRoles === null || mineRoles.some((r) => h.ROLES.includes(r)) ? '' : 'PO, UI/UX, 아키텍트 역할이 있어야 질문할 수 있어요. 시트 소유자에게 구글 시트의 「역할」 탭에서 역할을 정해 달라고 해 주세요.' }

  /* ── 틀 ── */
  const dot = el('span', { class: 'pc-dot', hidden: true })
  const fab = el('button', { type: 'button', class: 'pc-fab', id: 'chatOpen', hidden: true, 'aria-expanded': 'false', 'aria-controls': 'chatPanel', onclick: () => show(true) }, [svgIcon(SAY), dot])
  const list = el('div', { class: 'pc-list', id: 'chatList', role: 'log', 'aria-live': 'polite', 'aria-label': '대화', tabindex: '0' })
  const state = el('p', { class: 'pc-state', role: 'status' })
  const ta = el('textarea', { id: 'chatText', rows: '1', maxlength: String(MAX), 'aria-label': '물어볼 것', placeholder: '진행 상황을 물어보세요' })
  const go = el('button', { type: 'submit', class: 'pc-go', id: 'chatSend', 'aria-label': '보내기', title: '보내기', disabled: true }, svgIcon(GO))
  const AT = 'chat', got = () => !!h.ATT && h.ATT.count(AT) > 0
  const form = el('form', { class: 'pc-form', onsubmit: (e) => { e.preventDefault(); ask(ta.value, true) } }, [el('div', { class: 'pc-say' }, [ta, h.ATT ? h.ATT.bar(AT, ta, { change: () => grow(), off: () => !!why() }) : null]), go])
  const panel = el('section', { class: 'pc', id: 'chatPanel', role: 'dialog', 'aria-labelledby': 'chatTitle', hidden: true }, [
    el('header', { class: 'pc-head' }, [el('div', null, [el('h2', { id: 'chatTitle', text: '진행 상황 묻기' }), state]), el('button', { type: 'button', class: 'pc-x', id: 'chatClose', 'aria-label': '채팅창 접기', title: '접기', onclick: () => show(false) }, svgIcon(DOWN))]),
    list, form, el('p', { class: 'pc-note', text: '이 창에는 내 대화만 보여요. 구글 시트에서는 회사 사람 누구나 읽을 수 있어요. 30일 뒤 지워요.' })])
  add(document.body, [fab, panel])
  function grow() { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 120) + 'px'; go.disabled = !(ta.value.trim() || got()) || !!why() || !!h.ATT && h.ATT.busy(AT) }
  ta.addEventListener('input', grow)
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (!go.disabled) ask(ta.value, true) } })
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); show(false) } })

  function show(v, fromBack) {
    if (open === v) return
    open = v
    panel.hidden = !v; document.body.classList.toggle('pc-open', v); fab.setAttribute('aria-expanded', String(v))
    if (v) {
      if (!wide.matches) { layered = true; h.pushLayer('chat', () => show(false, true)) } // 휴대폰은 뒤로 가기로 접는다
      sig = ''; paint(); list.scrollTop = list.scrollHeight
      if (window.matchMedia('(pointer: fine)').matches) ta.focus(); else list.focus({ preventScroll: true })
      poll()
    } else {
      if (layered && fromBack !== true) h.popLayer('chat')
      layered = false
      paint(); fab.focus({ preventScroll: true }) // 단추가 다시 보인 뒤에
    }
    paint(); plan()
  }

  /* ── 묻기 ── */
  // typed = 글 칸에서 보냄 — 붙인 것이 있으면 내 드라이브에 올린 뒤 함께 보낸다(올리지 못하면 글도 붙인 것도 그대로 남는다)
  function ask(text, typed) {
    const q = str(text).slice(0, MAX)
    if (why()) return
    if (typed && got()) { h.ATT.send(AT).then((a) => h.ATT.keep(AT).then(() => put(q, a)), () => {}).then(grow); grow(); return }
    if (q) put(q, null, typed)
  }
  function put(q, files, typed) {
    const a = new Uint8Array(9)
    crypto.getRandomValues(a)
    if (h.ATT && (files || typed)) h.ATT.done(AT)
    out.push({ ...(files ? { a: files } : {}), id: 'c' + [...a].map((b) => b.toString(36).padStart(2, '0')).join('').slice(0, 14), u: me(), q, at: Date.now() })
    if (files || typed) ta.value = ''
    grow(); saveOut(); paint(); list.scrollTop = list.scrollHeight
    flush(true)
  }
  // 내 칸에 적는다 — 처음이면 자리가 열릴 때까지 기다렸다가 다음 읽기에서 이어 적는다
  function flush(byHand) {
    const todo = mine().filter((x) => !x.no && (!x.sent || Date.now() - x.sent > AGAIN))
    if (sending || !todo.length) return
    sending = true
    SRC.chat.put(todo.map((x) => ({ v: 1, id: x.id, at: new Date(x.at).toISOString(), q: x.q, ...(x.a ? { a: x.a } : {}) })), !!byHand).then((r) => {
      for (const x of todo) { delete x.bad; if (r === 'wait') { x.wait = Date.now(); delete x.sent } else { delete x.wait; x.sent = Date.now(); x.first = x.first || x.sent } }
    }, (e) => { for (const x of todo) if (!x.sent) x.bad = e && e.code === 'quiet' ? '구글 로그인 시간이 끝나 질문을 보내지 못했어요. 「다시 보내기」를 눌러 다시 로그인해 주세요.' : (e && e.message) || String(e) }).then(() => {
      sending = false; saveOut(); paint(); plan()
      if (mine().some((x) => !todo.includes(x) && !x.sent && !x.wait && !x.bad)) flush(byHand)
    })
  }

  /* ── 읽기 ── */
  function parse(row) {
    const d = json(row, null)
    return d && d.v === 1 && d.id ? { id: str(d.id), at: parseTime(d.at), q: String(d.q || ''), s: str(d.s), t: String(d.t || ''), c: (Array.isArray(d.c) ? d.c : []).map((x) => ({ key: str(x && x[0]), title: str(x && x[1]), stage: str(x && x[2]) })).filter((x) => x.key), n: str(d.n), d: parseTime(d.d), b: parseTime(d.b), r: String(d.r || ''), w: parseTime(d.w), a: (Array.isArray(d.a) ? d.a : []).map((x) => ({ name: str(x && x.name), url: str(x && x.url), kind: str(x && x.kind), mime: str(x && x.mime), seconds: x && x.seconds != null ? +x.seconds : null, voice: str(x && x.voice) })).filter((x) => /^https:\/\//.test(x.url)), heard: d.h || {} } : null
  }
  function poll() {
    if (busy || !on || !me()) return
    busy = true
    SRC.chat.read().then((r) => {
      readBad = ''; readAt = Date.now()
      beat = parseTime(json(r.beat, {}).at); full = +json(r.beat, {}).full || 0
      items = r.rows.map(parse).filter(Boolean)
      const have = new Set(items.map((x) => x.id)), n = out.length
      out = out.filter((x) => { if (x.u !== me()) return true; if (Date.now() - (x.first || x.at) > GIVE_UP && !x.no) { x.no = true; x.bad = '보낸 지 3일이 지났는데 답이 오지 않았어요. 작업 채팅이나 카드의 「질문하기」로 물어 주세요.' } if (have.has(x.id)) gone.add(x.id); return !have.has(x.id) })
      if (out.length !== n) saveOut()
      if (r.seat && mine().some((x) => x.wait || (!x.no && x.sent && Date.now() - x.sent > AGAIN))) { for (const x of mine()) delete x.wait; flush(false) }
      // 자리가 없어졌거나(껐다 켬) 신청이 사라졌으면(열다가 꺼짐) 다시 신청한다 — 신청이 남아 있으면 겹쳐 적지 않는다
      if (!r.seat && !sending && mine().some((x) => !x.no && (x.sent || (x.wait && Date.now() - x.wait > CLAIM)))) { for (const x of mine()) delete x.sent; flush(false) }
    }, (e) => { if (e && e.status === 400) setTimeout(tick); readBad = e && e.code === 'login' ? '구글 로그인 시간이 끝나 답을 불러오지 못했어요. 다시 로그인해 주세요.' : '답을 불러오지 못했어요. 잠시 뒤 자동으로 다시 불러와요.' }).then(() => { busy = false; paint(); plan() })
  }
  // 기다리는 답이 있을 때만 짧게 확인한다. 작업 채팅에 넘긴 답은 보드를 읽을 때(1분마다) 함께 본다
  function plan() {
    clearTimeout(timer); timer = 0
    if (!on || document.hidden || !waiting()) return
    const from = Math.max(0, ...mine().map((x) => x.at), ...items.filter((x) => x.s === 'got' || x.s === 'find').map((x) => x.at || 0)), age = Date.now() - from
    timer = setTimeout(poll, age < 120000 ? 2500 : age < 600000 ? 10000 : 60000)
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on && (waiting() || handed())) poll() })

  /* ── 그리기 ── */
  const off = () => isFinite(beat) && Date.now() - beat > OFF
  const clock = (t) => (isFinite(t) ? new Date(t).toLocaleTimeString('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false }) : '')
  const offSay = () => '회사 컴퓨터가 꺼져 있거나 인터넷 연결이 끊겼어요(마지막 응답 ' + h.fmtFull(beat) + '). 질문은 남아 있어요. 컴퓨터가 다시 연결되면 자동으로 답해요.'
  function card(x) {
    const c = h.findChange(x.key), stage = c ? c.stage : x.stage
    return el('button', { type: 'button', class: 'pc-card', 'data-chat-card': x.key, disabled: !c, title: c ? '카드 열기' : '보드에서 없어진 작업이라 열 수 없어요', onclick: () => h.openDetail(x.key, null) }, [el('span', { class: 'pc-stage ' + h.stageCls(stage), text: stage || '?' }), el('span', { class: 'pc-title', text: (c && c.title) || x.title || x.key })])
  }
  const wait = (t, cls) => el('p', { class: 'pc-wait' + (cls ? ' ' + cls : '') }, [cls ? null : el('span', { class: 'pc-spin', 'aria-hidden': 'true' }), t])
  const bot = (kids, s) => el('div', { class: 'pc-a', 'data-s': s }, kids)
  const q = (x) => el('div', { class: 'pc-q' }, [x.q ? el('p', { text: x.q }) : null, h.saidBox ? h.saidBox(x.a, 'chat:' + x.id, x.s ? x.heard : null) : null, el('span', { class: 'pc-when', text: clock(x.at) })])
  function itemNode(x) {
    const late = Date.now() - x.at > 120000
    const body = x.s === 'got' ? [wait(off() ? offSay() : '질문을 받았어요. 먼저 보내신 질문에 답한 뒤 찾아볼게요.', off() ? 'warn' : '')] : x.s === 'find' ? [wait(off() ? offSay() : late ? '보드에서 답을 찾고 있어요. 2분이 넘어 평소보다 오래 걸려요.' : '질문을 받았어요. 보드에서 답을 찾고 있어요. 보통 10~25초 걸려요.', off() ? 'warn' : '')]
      : [el('p', { class: 'pc-t', text: x.t }), x.c.length ? el('div', { class: 'pc-cards' }, x.c.map(card)) : null,
        x.n ? el('p', { class: 'pc-hand' }, [el('button', { type: 'button', class: 'pc-link', 'data-chat-qa': x.n, onclick: () => { if (!wide.matches) show(false); h.showQa(x.n) } }, '질문 ' + x.n + ' 보기'), x.s === 'hand' ? ' · 답이 오면 여기에도 보여요' : '']) : null,
        x.r ? el('div', { class: 'pc-work' }, [el('b', { text: '작업 채팅의 답' }), el('p', { class: 'pc-t', text: x.r }), el('span', { class: 'pc-when', text: clock(x.w) })]) : null,
        el('span', { class: 'pc-when', text: isFinite(x.b) ? clock(x.b) + ' 보드 기준' : clock(x.d) })]
    return el('div', { class: 'pc-turn', 'data-chat': x.id }, [q(x), bot(body, x.s)])
  }
  function outNode(x) {
    const age = Date.now() - (x.sent || x.at)
    const body = x.bad ? el('p', { class: 'pc-wait bad' }, [x.bad + ' ', el('button', { type: 'button', class: 'pc-link', onclick: () => { if (x.no) { gone.add(x.id); out = out.filter((y) => y !== x) } else { delete x.bad; delete x.sent; flush(true) } saveOut(); paint() } }, x.no ? '지우기' : '다시 보내기')])
      : x.wait && full ? wait('채팅을 쓸 수 있는 인원(' + full + '명)이 다 차서 질문을 보내지 못했어요. 시트 소유자에게 알려 주세요.', 'warn')
      : x.wait ? wait(off() ? offSay() : '처음 이용할 때는 준비에 10초쯤 더 걸려요. 준비되면 자동으로 보내니 다시 누르지 않아도 돼요.', off() ? 'warn' : '') : !x.sent ? wait('보내는 중이에요.') : off() ? wait(offSay(), 'warn') : age > LATE ? wait('보낸 지 45초가 지났지만 회사 컴퓨터가 아직 질문을 확인하지 못했어요. 질문은 남아 있으니 기다려 주세요.', 'warn') : wait('질문을 보냈어요. AI가 몇 초 안에 확인해요.')
    return el('div', { class: 'pc-turn', 'data-chat-out': x.id }, [q(x), bot(body, 'out')])
  }
  function paint() {
    const n = open ? 0 : unread(), w = waiting()
    fab.hidden = !on || open
    dot.hidden = !n && !w; dot.textContent = n ? String(n) : ''; dot.classList.toggle('is-wait', !n && w)
    fab.setAttribute('aria-label', '진행 상황 묻기' + (n ? ' — 새 답 ' + n + '개' : w ? ' — 답을 기다리는 중' : '')); fab.title = '진행 상황 묻기'
    document.body.classList.toggle('pc-on', on)
    if (!open) return
    const no = why(), outs = mine(), t = Date.now()
    const s = JSON.stringify([items, outs, no, off(), full, readBad, outs.map((x) => t - (x.sent || x.at) > LATE), items.map((x) => x.s === 'find' && t - x.at > 120000), items.map((x) => x.c.map((c) => { const k = h.findChange(c.key); return k && [k.stage, k.title] }))])
    if (s !== sig) {
      sig = s
      const end = list.scrollHeight - list.scrollTop - list.clientHeight < 60, top = list.scrollTop, had = document.activeElement && list.contains(document.activeElement) ? document.activeElement.dataset.chatCard : null
      clear(list)
      if (!items.length && !outs.length) list.appendChild(el('div', { class: 'pc-empty' }, [el('p', { text: '작업의 진행 상황, 기다리는 승인, 최근 끝난 일을 물어보세요. 답 아래 작업을 누르면 자세한 내용을 볼 수 있어요.' }), no ? null : el('div', { class: 'pc-tips' }, ASK_ME.map((x) => el('button', { type: 'button', class: 'pc-tip', onclick: () => ask(x) }, x)))]))
      add(list, items.map(itemNode).concat(outs.map(outNode)))
      list.scrollTop = end ? list.scrollHeight : top
      if (had) { const b = list.querySelector('[data-chat-card="' + CSS.escape(had) + '"]'); if (b) b.focus({ preventScroll: true }) }
    }
    state.textContent = no || readBad || (off() ? '회사 컴퓨터가 10분 넘게 응답이 없어요' : isFinite(beat) ? 'AI가 보드 자료를 읽고 답해요' : '')
    state.classList.toggle('bad', !!(readBad || off()))
    ta.disabled = !!no; grow()
    if (!document.hidden) { const seen = load(SEEN, {}), last = Math.max(0, ...items.filter(answered).map(doneAt)); if (last > (seen[me()] || 0)) { seen[me()] = last; save(SEEN, seen) } }
  }

  // 휴대폰 자판이 올라오면 그만큼 위로 — 내려 읽는 동안에는 단추를 치워 카드의 단추를 가리지 않는다
  if (window.visualViewport) { const vv = window.visualViewport, fit = () => document.body.style.setProperty('--pc-kb', Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) + 'px'); vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit) }
  let lastY = window.scrollY
  window.addEventListener('scroll', () => { const y = window.scrollY; if (Math.abs(y - lastY) < 8) return; fab.classList.toggle('is-away', y > lastY && y > 80); lastY = y }, { passive: true })

  // 보드를 읽을 때마다(1분) — 탭이 생겼는지, 넘긴 질문에 답이 왔는지
  let first = true
  function tick() {
    SRC.chat.on().then((v) => {
      const was = on
      on = !!v && !S.preview
      if (!on && open) show(false)
      paint()
      if (on && (first || !was || open || waiting() || handed())) { first = false; poll() }
    }, () => {})
  }
  return { tick, show, state: () => ({ on, open, items, out: out.slice(), beat, readAt }) }
}

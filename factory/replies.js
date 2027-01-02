/* (v1.63 feedback-answer-under-line) 피드백 줄 바로 밑의 답 — 자세히의 「검수 · 피드백」에서 그 피드백에 달린 답(질문 큐) · 고치는 중과 고침 · 이어서 하는 일.
   자료는 둘이다: 「변경」의 「피드백 답」 칸(수집기 replies.cell — 피드백마다 바뀌지 않는 번호와 남긴 기록)과 「질문」의 「피드백」 칸(그 답이 어느 피드백의 것인지).
   글이 비슷한지로 잇지 않는다. 번호가 없는 답은 예전처럼 「질문하기」 칸에 남는다. 답 카드 · 그림 줄은 app.js 의 것을 그대로 쓴다. */
window.CB_REPLIES = function (h) {
  const { S, el, add, str, parseTime, fmtFull, rel } = h
  const VIA = { chat: '채팅', voice: '음성 검토', sales: '영업', local: 'AI CTO 화면' }
  const TAKES = ['feedback', 'opinion-send', 'request-append'] // 그 change 의 피드백이 되는 사건
  const KEEP = 14 * 86400000 // 고친 기록을 새것으로 알리는 날 수
  const ON = /^on=\S{6,400}\n/
  const on = () => h.contractAtLeast('1.63')

  // 칸 → { items } | null(칸 없음). 시트는 둘째 줄이 JSON(첫 줄은 사람이 읽는 글), 스냅숏은 사전
  function parse(v) {
    let d = v
    if (typeof v === 'string') { try { d = JSON.parse(v.slice(v.indexOf('\n') + 1)) } catch (e) { d = null } }
    const list = d && Array.isArray(d.items) ? d.items : []
    return { items: list.filter((x) => x && str(x.id)).map((x) => ({
      id: str(x.id), at: parseTime(x.at), by: str(x.by), via: str(x.via), text: str(x.text), past: !!x.past, state: x.state === 'work' || x.state === 'fixed' ? x.state : '',
      note: str(x.note), links: str(x.links), when: parseTime(x.when), whenText: str(x.when), next: (Array.isArray(x.next) ? x.next : []).map(str).filter(Boolean), re: str(x.re) })) }
  }
  const itemsOf = (key) => { const c = h.findChange(key); return (c && c.replies && c.replies.items) || [] }
  const itemOf = (key, id) => itemsOf(key).find((x) => x.id === id) || null
  const linked = (key, id) => S.qa.filter((q) => q.feedback === id && (!q.change || q.change === key)).sort((a, b) => (a.at || 0) - (b.at || 0))
  // 이 답이 들어갈 줄이 그 카드에 있는지 — 없으면 질문 칸에 그대로 보인다(답을 잃지 않게)
  const home = (q) => { if (!q || !q.feedback) return ''; if (q.change) return itemOf(q.change, q.feedback) ? q.change : ''; const c = S.changes.find((x) => x.replies && x.replies.items.some((y) => y.id === q.feedback)); return c ? c.key : '' }

  // 그 카드의 피드백 줄에 놓인 단순 작업 — change 칸이 비어 있어 「질문하기」 칸의 목록에는 없다
  const tasks = (key) => S.qa.filter((q) => q.feedback && !q.change && home(q) === key)

  /* ── 고침 = 답 하나 ── 질문의 답과 같은 꼴로 만들어 종 · 배지 · 저널 · 읽음이 한 기준을 쓴다 */
  const fixOf = (key, x) => ({ id: 'f:' + x.id, fix: true, cls: '고침', status: '답함', change: key, feedback: x.id, text: x.text, answer: x.note, related: x.links, answeredAt: x.when, answeredText: x.whenText })
  function fixes(key, all) { // all = 때를 가리지 않고(저널 검색)
    const since = all ? 0 : Date.now() - KEEP, out = []
    ;(key ? [h.findChange(key)] : S.changes).forEach((c) => { if (c && c.replies) c.replies.items.forEach((x) => { if (x.state === 'fixed' && x.when > since) out.push(fixOf(c.key, x)) }) })
    return out
  }

  /* ── 보낸 기록의 줄 ── 시트의 사건 줄과 장부의 피드백을 보낸 때로 맞춘다(같은 때의 것은 차례대로). 시트에 줄이 없는 것(채팅 · 음성 · 영업 · AI CTO)은 줄을 만들어 넣는다 */
  const mine = new WeakMap()
  function rows(key, evs) {
    const left = itemsOf(key).slice()
    const take = (e) => { const i = left.findIndex((x) => x.at === e.at); return i < 0 ? null : left.splice(i, 1)[0] }
    const got = evs.map((e) => { const o = { ...e, text: e.kind === 'feedback' || e.kind === 'qa-ask' ? plain(e.text) : e.text }; if (TAKES.includes(e.kind) && e.result) { const x = take(e); if (x) mine.set(o, x) } return o })
    left.forEach((x) => { const o = { kind: 'feedback', at: x.at, who: x.by, text: x.text, doneAt: x.at, result: '피드백 받음', via: VIA[x.via] && VIA[x.via] !== x.by ? VIA[x.via] : '' }; mine.set(o, x); got.push(o) })
    return got
  }
  const has = (key, x) => !!(x && (x.state || x.next.length || linked(key, x.id).length))
  // 보일 줄 — 최근 n건에, 답이 달린 것은 오래됐어도 함께
  const pick = (key, list, n) => list.filter((e, i) => i < n || has(key, mine.get(e)))
  const attrs = (e) => { const x = mine.get(e); return x ? { 'data-fb-id': x.id } : null }

  /* ── 줄 밑 ── */
  const same = (a, b) => str(a).replace(/\s+/g, ' ') === str(b).replace(/\s+/g, ' ')
  const time = (t) => (isFinite(t) ? el('span', { class: 'rp-when', title: fmtFull(t), 'data-t': t }, rel(t)) : null)
  function thread(key, e, open) {
    const x = mine.get(e)
    if (!x) return null
    const qs = linked(key, x.id), box = el('div', { class: 'rp', 'data-rp': x.id })
    const head = x.re ? itemOf(key, x.re) : null
    if (head) box.appendChild(el('p', { class: 'rp-line' }, ['앞서 보낸 피드백: ', jump(key, head)]))
    if (x.state === 'work') box.appendChild(el('div', { class: 'rp-fix', 'data-rp-state': 'work' }, [el('div', { class: 'rp-top' }, [el('span', { class: 'pill wait', text: '고치는 중' }), time(x.when)]), x.note ? h.mdBox(x.note, 'md') : null]))
    if (x.state === 'fixed') {
      const q = fixOf(key, x), fresh = h.unread(q)
      const d = el('details', { class: 'rp-fix', 'data-rp-state': 'fixed', 'data-pics': 'fb:' + x.id }, [
        el('summary', { class: 'rp-top' }, [el('span', { class: 'pill good', text: '고침' }), fresh ? el('span', { class: 'pill new', 'data-new': '1', text: '새 답' }) : null, time(x.when)]),
        h.lookText(q, 'md'), h.lookRow(q), h.related(q)])
      d.open = q.id in S.qaOpen ? S.qaOpen[q.id] : fresh || open
      d.addEventListener('toggle', () => { S.qaOpen[q.id] = d.open })
      box.appendChild(d)
    }
    if (qs.length) box.appendChild(el('ul', { class: 'q-list' }, qs.map((q) => h.qaCard(q, true, { same: same(q.text, x.text), open }))))
    if (x.next.length) box.appendChild(el('div', { class: 'rp-next' }, [el('b', { text: '이어서 하는 작업' })].concat(x.next.map((k) => nextLine(k)))))
    const after = itemsOf(key).filter((y) => y.re === x.id)
    if (after.length) box.appendChild(el('p', { class: 'rp-line' }, ['이어서 보낸 피드백: '].concat(after.map((y, i) => [i ? ' · ' : '', jump(key, y)]))))
    if (!has(key, x) && !x.past && !after.length) box.appendChild(el('p', { class: 'rp-line', 'data-rp-none': '1', text: '아직 답이나 고친 기록이 없어요.' }))
    add(box, talkOn(key, x))
    return box.childNodes.length ? box : null
  }
  const first = (t) => { const s = plain(t).split('\n').map((l) => l.trim()).find(Boolean) || '(글 없음)'; return s.length > 40 ? s.slice(0, 39) + '…' : s }
  const jump = (key, x) => el('button', { type: 'button', class: 'rp-link', 'data-rp-jump': x.id, onclick: () => show(key, x.id) }, '「' + first(x.text) + '」')
  function nextLine(k) {
    const c = h.findChange(k)
    return el('p', { class: 'rp-line', 'data-rp-next': k }, c ? [el('button', { type: 'button', class: 'rp-link', onclick: (e) => h.openDetail(k, e.currentTarget) }, c.title || c.name), ' ', el('span', { class: 'pill stage ' + h.stageCls(c.stage), text: c.stage })]
      : [el('span', { class: 'mono', text: k }), ' · 지금 보드에서 볼 수 없는 작업이에요.'])
  }

  /* ── 이어 말하기 ── 묻기(qa-ask)와 더 고쳐 달라고 하기(feedback). 권한은 그 두 단추의 것 그대로 */
  const drafts = {}
  function talkOn(key, x) {
    const c = h.findChange(key)
    if (!on() || !c) return null
    const sent = h.eventsOf(key).filter((e) => (e.kind === 'qa-ask' || e.kind === 'feedback') && h.pending(e)), pend = sent.filter((e) => str(e.text).includes('on=' + x.id + '\n'))
    const busy = (kind) => !!S.sending[key] || (kind === 'qa-ask' && sent.some((e) => e.kind === kind)) // 질문은 「질문하기」처럼 받을 때까지 하나씩
    const b = (kind, text) => el('button', { type: 'button', class: 'btn sm', 'data-rp-say': kind, disabled: busy(kind), onclick: () => say(c, x, kind) }, text)
    const list = [h.sendWhy('qa-ask') ? null : b('qa-ask', '이어서 묻기'), h.sendWhy('feedback') || !h.canFeedback(c) ? null : b('feedback', '더 고쳐 달라고 하기')].filter(Boolean)
    if (!pend.length && !has(key, x)) return null // 답이 없는 줄에는 덧붙일 것이 없다 — 위의 단추로 보낸다
    return [pend.length ? el('p', { class: 'rp-line', 'data-rp-pending': '1', text: '방금 보낸 글을 받는 중이에요. 보낸 글은 1분 안에 여기에 보여요.' }) : null, list.length ? el('div', { class: 'rp-acts' }, list) : null]
  }
  function say(c, x, kind) {
    if (h.sendWhy(kind) || S.sending[c.key]) return
    const draft = drafts[x.id + kind] || (drafts[x.id + kind] = { text: '', lane: '' }), ask = kind === 'qa-ask', slot = el('div')
    if (!ask) h.fillLane(slot, draft)
    h.confirmBox({ at: kind + ':' + x.id, title: ask ? '이어서 묻기' : '더 고쳐 달라고 하기', ok: ask ? '질문 보내기' : '보내기', input: ask ? '묻고 싶은 것' : '더 고칠 것', required: true, need: ask ? '물을 것을 적어야 보낼 수 있어요.' : '더 고칠 것을 적어야 보낼 수 있어요.', draft, max: ask ? 2000 : 4000, extra: slot.firstChild ? slot : null,
      body: [el('b', { text: '「' + first(x.text) + '」' }), ask ? '에 이어서 물어요. 답은 이 피드백 밑에 보여요.' : '에 이어서 더 고칠 내용을 적어 작업자에게 보내요.'] })
      .then((r) => { if (!r || !(r.text || r.at)) return; const t = 'on=' + x.id + '\n' + r.text; if (ask) h.send(c, 'qa-ask', t, '', r.at); else h.sendFeedback(c, draft, t, r.at); delete drafts[x.id + kind] })
  }
  const plain = (t) => { const s = String(t || ''), lane = /^lane=(spec|arch)\n/.exec(s), at = lane ? lane[0].length : 0; return s.slice(0, at) + s.slice(at).replace(ON, '') }

  /* ── 그 줄로 ── 카드를 열고 접힌 칸을 편 뒤, 늦게 차는 그림에 밀려도 그 줄을 지킨다(사람이 움직이면 그만) */
  function show(key, id, qid) {
    if (S.open !== key) h.openDetail(key, S.opener)
    if (qid) S.qaOpen[qid] = true
    setTimeout(() => {
      const body = document.getElementById('drawerBody'), find = () => body.querySelector('li[data-fb-id="' + CSS.escape(id) + '"]')
      let n = find()
      if (!n) return
      h.reveal(n)
      if (qid) n.querySelectorAll('details').forEach((d) => { if (d.getAttribute('data-qa-ans') === qid || 'f:' + id === qid && d.matches('[data-rp-state]')) d.open = true })
      let held = true
      const go = () => { n = find() || n; n.scrollIntoView({ block: 'start' }) }, stop = () => { held = false }
      go()
      n.classList.add('flash')
      ;['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => body.addEventListener(e, stop, { once: true, passive: true }))
      if (typeof ResizeObserver === 'undefined') return
      const ro = new ResizeObserver(() => { if (held && S.open === key) go() })
      Array.prototype.forEach.call(body.children, (x) => ro.observe(x))
      setTimeout(() => ro.disconnect(), 2500)
    }, 60)
  }
  // 목록을 다시 그려도 보던 피드백 줄과 누르던 단추를 지킨다
  function keep(run) {
    const body = document.getElementById('drawerBody'), top = body ? body.getBoundingClientRect().top + 50 : 0
    const at = body && body.offsetParent ? Array.prototype.find.call(body.querySelectorAll('li[data-fb-id]'), (n) => { const b = n.getBoundingClientRect(); return b.bottom > top && b.top < innerHeight }) : null
    if (!at) return run()
    const y = at.getBoundingClientRect().top, a = document.activeElement, own = a && a.closest && a.closest('#drawerBody li[data-fb-id]'), say = own && a.getAttribute('data-rp-say')
    const same = (n) => body.querySelector('li[data-fb-id="' + CSS.escape(n.getAttribute('data-fb-id')) + '"]')
    run()
    const now = same(at)
    if (now) body.scrollTop += now.getBoundingClientRect().top - y
    if (!own || a.isConnected) return
    const li = same(own), b = li && say && li.querySelector('[data-rp-say="' + say + '"]:not(:disabled)')
    if (b) b.focus({ preventScroll: true }); else if (li) { li.tabIndex = -1; li.focus({ preventScroll: true }) }
  }
  // 답 하나로 — 그 피드백 밑에 있으면 참
  function go(q) { const key = home(q); if (key) show(key, q.feedback, q.id); return !!key }

  return { parse, rows, pick, attrs, thread, has, home, tasks, fixes, go, show, keep, plain, first }
}

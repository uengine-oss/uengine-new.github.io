/* (v1.48) 접수한 요청에 덧붙이기 — 「접수」 열 카드의 자세히에서 글 · 음성 · 그림을 더 보낸다.
   새 요청 서랍을 그대로 쓴다(붙여 넣기 · 끌어다 놓기 · 녹음 · 이어 올리기가 같은 길). 쓰던 새 요청은 치워 두었다가 닫을 때 돌려놓고, 덧붙이던 글은 요청마다 따로 남는다.
   change 가 되었는지는 화면이 정하지 않는다. 받은 사건에 한 줄(key = `row:<행>`, 첫 줄 = `at=<그 줄의 시각>`)을 보내면 수집기가 처리하는 순간에 요청에 담을지 change 로 보낼지 정한다(collector/changeboard/appends.py). */
window.CB_APPEND = function (h) {
  'use strict'
  const { S, NR, $, el, str, rel, fmtFull } = h
  const KIND = 'request-append', STORE = 'change-board-append-drafts', KEEP_MS = 7 * 86400000 // 쓰던 글 · 받지 않은 덧붙임을 남겨 두는 동안
  const PH = '빠뜨린 조건이나 바뀐 생각을 적어 주세요. 말로 하려면 아래 「녹음」을 누르세요. 화면 캡처는 여기에 붙여 넣으면 바로 첨부돼요.'
  const PRIVATE = /^\[(maintenance-case|site-registration)\]/ // 사건 번호만 오는 접수 — 내용은 CS 화면에서 보낸다
  const on = () => h.contractAtLeast('1.48')
  const drawer = () => document.querySelector('.nr-drawer')

  /* ── 덧붙인 말 읽기 ── */
  const head = (t) => str(String(t || '').split('\n')[0])
  const parse = (t) => h.parseProposeText('review=none\n\n' + String(t || '').split('\n').slice(1).join('\n').trim())
  // 새 요청 줄 하나에 덧붙인 것 — 보낸 차례
  const itemsOf = (e) => (e.local ? [] : S.events.concat(S.localEv).filter((x) => x.kind === KIND && x.key === 'row:' + e.row && head(x.text) === 'at=' + e.atText))
  // change 카드의 보낸 기록에 — 그 change 를 만든 요청에 덧붙인 것과, 처리 결과에 그 change 로 갔다고 적힌 것(질문으로 갔다가 change 로 옮긴 요청)
  const howTo = (x, key) => { const m = [...str(x.result).matchAll(/([^()·]*)\(([^)]*)\)/g)].find((p) => p[2].split(', ').includes(key)); return m ? m[1] : '' }
  const forChange = (key) => [...new Set(S.events.filter((e) => e.kind === 'propose' && (h.madeKeys(e.result) || []).includes(key)).flatMap(itemsOf).concat(S.events.filter((x) => x.kind === KIND && howTo(x, key))))]
    .map((x) => (howTo(x, key).includes('담지 않음') ? Object.assign({}, x, { text: '', result: '덧붙임 — 비공개 작업이 섞여 담지 않음' }) : x)) // 고객 비공개 작업의 말일 수 있어 글은 보이지 않고, 담지 않았다는 것만
  const sig = (e) => itemsOf(e).map((x) => x.result)
  function plain(t) {
    const p = parse(t)
    return [p.text, p.att.length ? '첨부 ' + p.att.map((a) => a.name).join(', ') : ''].filter(Boolean).join('\n')
  }

  /* ── 쓰던 글 ── 요청마다 하나. 글과 링크는 이 브라우저에 남고, 파일과 녹음은 이 탭에만 있다(올리던 것은 sheets.js 가 남긴다) */
  const drafts = {}
  const idOf = (key, atText) => key + '@' + atText
  function stored() { try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {} } catch (e) { return {} } }
  function store(d, gone) {
    const all = stored(), now = Date.now()
    Object.keys(all).forEach((k) => { if (now - (all[k].t || 0) > KEEP_MS) delete all[k] })
    if (gone || !(d.text || d.links)) delete all[d.id]
    else all[d.id] = { text: d.text, links: d.links, t: now }
    try { localStorage.setItem(STORE, JSON.stringify(all)) } catch (e) { /* 없음 */ }
  }
  function draftOf(c) {
    const e = c.rq.e, id = idOf(c.key, e.atText), was = stored()[id] || {}
    return drafts[id] || (drafts[id] = { id, key: c.key, atText: e.atText, title: h.rqTitle(c), text: str(was.text), links: str(was.links), files: [], voice: null })
  }
  const reqOf = (id) => h.reqItems().find((c) => idOf(c.key, c.rq.e.atText) === id)
  // 새로 고침 뒤 되살린 첨부가 갈 자리 — 그 요청에 아직 덧붙일 수 있을 때만
  function draftById(id) { const c = reqOf(id); return c && offered(c) && !why(c) ? draftOf(c) : null }
  function save() {
    const d = NR.append
    if (!d) return
    d.text = $('nrText').value; d.links = $('nrLinks').value
    store(d)
  }

  /* ── 누가 · 언제 ── */
  const offered = (c) => on() && !h.kindWhy(KIND) && ['wait', 'received', 'made'].includes(c.rq.state) && !PRIVATE.test(c.rq.p.text)
  function why(c) {
    if (c.key.indexOf('row:') !== 0) return '아직 요청이 시트에 기록되지 않았어요. 1분쯤 뒤에 다시 눌러 주세요.'
    const w = h.sendWhy(h.ROLES, KIND)
    if (w) return w
    const me = h.meEmail()
    return h.can(['po']) || !me || me.toLowerCase() === str(c.rq.e.who).toLowerCase() ? '' : '요청을 보낸 사람과 PO만 덧붙일 수 있어요.'
  }
  // 서랍이 열린 뒤 — 그사이 change 가 되었어도 보낸다(수집기가 갈 곳을 정한다). 버린 요청이면 막는다
  function whyNow() {
    const c = reqOf(NR.append.id)
    return c && c.rq.state === 'dropped' ? '그사이 PO가 요청을 버려 덧붙일 수 없어요. 새 요청으로 보내 주세요.' : h.sendWhy(h.ROLES, KIND)
  }

  /* ── 서랍 ── */
  function show(opener, noFocus) {
    S.touched = NR.open = true
    h.pushLayer('new', () => h.closeNew(true)) // (뒤로 가기 = 닫기)
    NR.opener = opener || null
    $('toast').hidden = true
    h.renderNrFiles(); h.renderVoice(); h.nrMsg('')
    $('newDrawer').hidden = false
    document.body.style.overflow = 'hidden'
    h.fillNewFoot()
    if (!noFocus) h.focusIn($('newDrawer'), $('nrText'), 30)
  }
  function open(c, opener, noFocus) {
    if (!c || NR.open || resume(opener) || !offered(c) || why(c)) return
    const d = draftOf(c)
    NR.stash = { text: $('nrText').value, links: $('nrLinks').value, files: NR.files, voice: NR.voice, failed: NR.failed }
    NR.append = d
    NR.files = d.files; NR.voice = d.voice; NR.failed = false
    $('nrText').value = d.text; $('nrLinks').value = d.links
    $('nrText').placeholder = PH
    $('nrApSub').textContent = d.title
    drawer().classList.add('nr-append')
    h.voiceMsg('')
    show(opener, noFocus)
  }
  // 보내는 동안 닫은 서랍 — 다 보낼 때까지는 그 서랍을 다시 연다(올리던 첨부가 다른 요청에 섞이지 않게)
  function resume(opener) {
    if (!NR.append) return false
    show(opener, true)
    h.nrMsg('덧붙인 말을 보내는 중이에요. 다 보내면 이 창은 자동으로 닫혀요.')
    return true
  }
  function leave(sent) {
    const d = NR.append, st = NR.stash || {}
    if (!d) return
    if (sent) { delete drafts[d.id]; store(d, true) } else { save(); d.files = NR.files; d.voice = NR.voice }
    $('nrText').value = st.text || ''; $('nrLinks').value = st.links || ''
    NR.files = st.files || []; NR.voice = st.voice || null; NR.failed = !!st.failed
    NR.stash = null
    NR.append = null
    $('nrText').placeholder = h.NR_PH
    drawer().classList.remove('nr-append')
    h.voiceMsg('')
    h.renderNrFiles(); h.renderVoice()
  }
  const body = (d, text, att) => 'at=' + d.atText + (text ? '\n\n' + text : '') + (att.length ? '\n\n첨부:\n' + att.map(h.attLine).join('\n') : '')

  /* ── 받지 않은 덧붙임을 새 요청으로 ── 글은 새 요청 글 칸에, 이미 올린 첨부는 다시 올리지 않고 주소 그대로 */
  function attach(att) {
    att.forEach((a) => {
      if (a.kind === 'link') { const l = $('nrLinks'); if (!l.value.includes(a.url)) l.value = (l.value.trim() ? l.value.trim() + '\n' : '') + a.name + ' ' + a.url; return }
      const it = { name: a.name, mime: a.mime, seconds: a.seconds, size: 0, state: 'done', sent: 0, sending: 0, wait: false, err: '', shareError: '' }
      if (a.kind === 'audio' && !NR.voice) { NR.voice = Object.assign(it, { url: '', driveUrl: a.url }); return }
      if (!NR.files.some((f) => f.url === a.url)) NR.files.push(Object.assign(it, { id: ++NR.seq, url: a.url, kind: a.kind, big: false, pasted: false, fresh: false }))
    })
  }
  // 받지 않은 덧붙임이면 그 단추(요청 카드 · change 카드의 보낸 기록)
  const again = (x) => (x.kind === KIND && h.evStatus(x) === 'bad' && !h.newWhy() ? el('button', { type: 'button', class: 'btn sm', 'data-append-new': '1', onclick: (e) => asNew(x, e.currentTarget) }, '새 요청으로 옮기기') : null)
  // 작업이 되지 못하고 끝난 요청의 카드는 하루 뒤 사라지지만, 받지 않은 덧붙임이 있으면 그 말을 옮길 수 있게 더 남긴다
  const held = (e) => itemsOf(e).some((x) => h.evStatus(x) === 'bad' && Date.now() - x.at < KEEP_MS)
  const asNew = (x, opener) => { const p = parse(x.text); h.openNew(opener, { text: p.text, att: p.att }) }

  /* ── 자세히의 「덧붙인 말」 ── */
  const SAY = { '작업 채팅에 전함': '작업자에게 전했어요' }
  function item(c, x) {
    const p = parse(x.text), st = h.evStatus(x), [pics, rest] = h.splitPics(p.att)
    const res = x.result.replace(/^덧붙임 — /, '')
    return el('li', { class: 'ap-item', 'data-append': st }, [
      el('div', { class: 'ap-head' }, [
        el('span', { class: 'ap-who', title: fmtFull(x.at) }, [h.whoName(x.who) + ' · ', el('span', { 'data-t': isFinite(x.at) ? x.at : null }, rel(x.at))]),
        el('span', { class: 'pill ev ' + h.pillCls(st), title: h.evTitle(x), text: st === 'pending' ? '1분 안에 전해요' : SAY[res] || res }),
      ]),
      p.text ? el('p', { class: 'ap-text', text: p.text }) : null,
      pics.length ? h.picRow(pics, 'ap:' + c.key + ':' + (x.row || x.atText), 'is-sm') : null,
      rest.length ? el('ul', { class: 'rq-att' }, rest.map((a) => el('li', null, h.attItem(a, x.heard)))) : null,
      again(x),
    ])
  }
  function box(c) {
    const list = itemsOf(c.rq.e), give = offered(c), w = give ? why(c) : ''
    if (!list.length && !give) return null
    return [h.secTitle('덧붙인 말', list.length ? el('span', { class: 'num faint', text: String(list.length) }) : null),
      list.length ? el('ul', { class: 'ap-list' }, list.map((x) => item(c, x))) : null,
      give ? el('div', { class: 'act-row' }, [el('button', { type: 'button', class: 'btn', 'data-rq-append': c.key, disabled: !!w, title: w || null, 'aria-haspopup': 'dialog', onclick: (e) => open(h.findReq(c.key), e.currentTarget) },
        [el('b', { text: '덧붙이기' }), el('span', { class: 'act-sub', text: '글 · 음성 · 그림을 더 보내기' })])]) : null,
      w ? el('p', { class: 'act-why', 'data-why': KIND, text: w }) : null]
  }
  const pill = (c) => { const n = itemsOf(c.rq.e).length; return n ? el('span', { class: 'pill', 'data-appends': n, text: '덧붙임 ' + n }) : null }

  const hasVoice = () => Object.values(drafts).some((d) => d.voice)

  return { KIND, on, hasVoice, again, held, box, pill, sig, plain, forChange, open, leave, resume, save, whyNow, body, attach, draftById, openDraft: (d) => open(reqOf(d.id), null, true) }
}

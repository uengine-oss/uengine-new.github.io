// (spec-epic-feature-story) 칸 · 갈래 · 거르기 · 곁의 요약에 단위를 적는다: 에픽 → 피처 → 유저 스토리(예외 상황 · 기능 요구사항) → 테스트 · 코드. 이름은 atlas.js 의 CB_UNITS 에서, 상자의 번호(w: e: q: …)와 주소는 옛 꼴 그대로.
// (v1.45 spec-relation-mindmap) 「관계도」 — 누를 때마다 이어진 것을 펼친다. 피처(스펙)부터는 에픽 · 이어진 피처 · 유저 스토리 · 코드 · 테이블 · 테스트.
// (spec-map-first) 스펙 칸의 첫 화면이다: 저장소를 가운데 두고 업무 → 스펙으로 먼저 펼친다. 이 앞쪽 단계(G.lead)에는 갈래 이름표 없이 바로 딸린다.
// specs.js 가 그림을 처음 열 때만 이 파일을 받는다. 외부 그림 라이브러리는 쓰지 않는다(까닭: change spec-relation-mindmap 의 design.md D1).
// 읽는 것도 그때그때: 스펙끼리 · 테이블 이음은 rel, 파일 · 테이블을 펼치면 core, 함수를 펼치면 symbols, 테이블끼리는 erd.
// (spec-map-branch-spread) 자리: 펼친 것은 누른 것의 바로 옆에 차례대로 놓이고, 누른 것은 펼친 것들의 세로 가운데에 온다. 화면에서 누른 것은 제자리에 있고, 위의 갈래는 위로 아래의 갈래는 아래로 비켜난다.
// (v1.51 spec-map-inline-drill) 들어가기: 고른 것이 제목이 되고 그 아래만 보인다. 지나온 길(trail)에 들어오기 전의 그림을 통째로 두어, 나오면 보던 자리와 펼친 것이 그대로다.
// 카드(change) · 영상 · 캡처도 갈래로 나오고(자료 cards), 카드 · 영상 · 캡처 · 테이블 · 코드는 곁의 설명에서 바로 본다. 주소(so)에는 들어간 것을 ^id, 고른 것을 =id 로 적는다.
// (v1.59 spec-map-live-diagrams) 피처와 에픽에는 그림 갈래 둘(ds 데이터 구조 · ar 아키텍처)이 있다. 누르면 그 옆에 그림 칸(x:) 하나가 놓이고, 그리는 일은 specdraw.js 가 한다.
// 보는 자리: 끌면 옮겨지고, 휠과 두 손가락으로 확대 · 축소한다. 그림의 자리(world)는 그대로 두고 상자의 왼쪽 위(eye)만 옮긴다.
(function () {
  'use strict'
  /* 종류: 이름, 폭 넓은 때 한 갈래에 보이는 차례 */
  const U = window.CB_UNITS, KIND = { ...U.UNIT, r: '바뀐 범위', n: '못 찾음', x: '그림', o: '사이트에서 더함' }
  const DRAW = { ds: '데이터 구조', ar: '아키텍처' }
  const SHOW = ['w', 'e', 'q', 'ec', 'fr', 'c', 't', 'v', 'k', 'm', 'i'].map((k) => [k, k === 'c' ? '코드' : U.UNIT[k]])
  const TABLE = '코드나 스펙 글에 이름이 적힌 테이블이에요. 이 테이블을 읽는지 쓰는지는 알 수 없어요.'
  /* 갈래를 골랐을 때 곁에 보이는 한 줄 — 무엇을 모은 것인지 */
  const TELL = { '데이터 구조': '고른 피처나 에픽과 이어진 테이블, 클래스, 모듈(파일)의 관계를 보여요. 누를 때마다 마지막으로 모은 코드 자료로 그림을 그려요.', '아키텍처': '고른 피처나 에픽과 이어진 코드가 어느 폴더에 있고, 어느 폴더가 어느 폴더를 쓰는지 보여요. 누를 때마다 마지막으로 모은 코드 자료로 그림을 그려요.',
    '이어진 피처': '글에 이름이 적혀 있거나, 같은 코드나 테이블과 이어졌거나, 함께 바뀐 적이 있는 피처예요. 에픽 안에 피처가 있는 것처럼 한쪽이 다른 쪽에 속한 관계는 아니에요.', '사용하는 테이블': TABLE, '테스트되는 코드': U.TESTED, '함께 쓰는 테스트 코드': U.HELPS,
    '카드': '병합된 카드만 보여요. 「적힌 근거」는 이 항목의 스펙 글을 바꿨거나 코드를 고친 기록이 있다는 뜻이에요. 「change만 같음」은 이 항목과 이어진 코드만 고쳤다는 뜻으로, 이 항목 때문에 한 일인지는 확실하지 않아요.' }
  const LV = { fact: '적힌 근거', change: 'change만 같음', ai: 'AI 추정' }
  const RANK = { own: 0, fact: 1, ai: 2, change: 3, none: 4, etc: 5 }
  /* 뒤에 새 종류의 것이나 이음이 자료에 들어와도 그림은 그대로 돈다: 모르는 까닭은 근거의 세기를 정하지 않고 모르는 종류라고 적는다 */
  /* 시험을 고르는 도구가 적은 까닭 — 자료는 그대로 두고 화면에서만 같은 말로 */
  const wordy = (t) => String(t || '').replace(/시험(이|은|을|과|으로)?(?=[\s.,·)—]|$)/g, (_, j) => '테스트' + ({ 이: '가', 은: '는', 을: '를', 과: '와', 으로: '로' }[j] || ''))
  const NEW = '새로운 종류의 근거라 어떤 뜻인지, 얼마나 확실한지 알 수 없어요.', kindName = (k) => KIND[k] || '알 수 없음'
  const base = (p) => p.slice(p.lastIndexOf('/') + 1), dir = (p) => (p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '')
  const n0 = (n) => Number(n || 0).toLocaleString('ko-KR')
  const cut = (id) => { const i = id.indexOf('#'); return i < 0 ? [id.slice(2), ''] : [id.slice(2, i), id.slice(i + 1)] }

  /* 갈래의 번호 「상자|갈래」 → { of: 상자, g: 갈래 } */
  const asGroup = (id) => { const m = /^([\s\S]+)\|(w|e|q|ec|fr|c|t|v|h|b|k|m|i|ds|ar|o)$/.exec(id || ''); return m ? { of: m[1], g: m[2] } : null }

  /* ───────── 이웃 — 무엇이 무엇과 왜 이어지나 ─────────
     near(id) → [{ g, t, items: [{ id, lv, why: [글] }] }]. 필요한 자료만 그때 읽는다 */
  function model(x, doc) {
    const M = { x, scope: null }, memo = {}
    const once = (name, fn) => () => { if (!memo[name]) { memo[name] = doc(name).then(fn); memo[name].catch(() => { delete memo[name] }) } return memo[name] }
    const put = (o, k, v) => { (o[k] = o[k] || []).push(v) }
    const rel = once('rel', (r) => {
      if (!r) return null          // 아직 만들지 않은 저장소 — 읽지 못한 것(오류)과 가른다
      const R = { late: !!(x.commit && r.commit !== x.commit), pairs: {}, tables: {}, byTable: {}, uses: {}, tableUses: {}, commit: r.commit }
      r.pairs.forEach(([a, b, w, why]) => { put(R.pairs, r.specs[a], [r.specs[b], w, why, 0]); put(R.pairs, r.specs[b], [r.specs[a], w, why, 1]) })
      r.tables.forEach(([s, t, how, p, l]) => { put(R.tables, r.specs[s], [t, how, p, l]); put(R.byTable, t, [r.specs[s], how, p, l]) })
      r.uses.forEach(([p, n, t, l]) => { put(R.uses, p + '#' + n, [t, l]); put(R.tableUses, t, [p, n, l]) })
      return R
    })
    const core = once('core', (c) => {
      const C = { files: c.files, at: {}, out: {}, in: {}, tables: {}, tableFiles: {}, links: {}, specs: c.specs, about: c.about, commit: c.commit }
      c.files.forEach((f, i) => { C.at[f[0]] = i })
      for (let i = 0; i < c.uses.length; i += 3) { put(C.out, c.uses[i], [c.uses[i + 1], c.uses[i + 2]]); put(C.in, c.uses[i + 1], [c.uses[i], c.uses[i + 2]]) }
      c.tableUse.forEach(([t, f, l]) => { put(C.tables, f, [t, l]); put(C.tableFiles, t, [f, l]) })
      c.links.forEach((l) => put(C.links, c.specs[l[0]], l))
      return C
    })
    const syms = once('symbols', (s) => {
      const Y = { syms: s.syms, at: {}, out: {}, in: {}, commit: s.commit }
      s.syms.forEach((y, i) => { put(Y.at, y[0], i) })
      for (let i = 0; i < s.calls.length; i += 2) { put(Y.out, s.calls[i], s.calls[i + 1]); put(Y.in, s.calls[i + 1], s.calls[i]) }
      return Y
    })
    const erd = once('erd', (d) => { const E = {}; ((d.sets[0] || {}).tables || []).forEach((t) => { E[t.id] = E[t.id] || { to: [], by: [], desc: t.desc || '', file: t.file, line: t.line } ; t.fks.forEach((k) => E[t.id].to.push([k.to, k.cols.join(', ')])) }); Object.keys(E).forEach((k) => E[k].to.forEach(([to, c]) => { if (E[to] && to !== k) E[to].by.push([k, c]) })); return E })
    /* (v1.59) 클래스의 상속과 소속 — 앞선 판 자료에는 없다(null) */
    const classes = once('classes', (d) => (d && d.own ? d : null))
    /* 첫 그림만은 읽은 만큼이라도 보인다(까닭은 M.bad 에). 그 뒤 펼치기는 하나라도 읽지 못하면 멈추고 다시 읽게 한다 — 없는 이음처럼 보이지 않게 */
    let lax = false
    const soft = (p) => (lax ? p().catch((e) => { M.bad = M.bad || e; return null }) : p())
    /* 병합된 카드의 제목 · 요약 · 영상 · 캡처. 자료가 없거나 읽지 못하면 null — 그때는 카드를 하나도 그리지 않는다 */
    const cards = once('cards', (d) => { M.cards = d && d.cards ? d : null; return M.cards })
    Object.assign(M, { rel, core, erd, syms, classes, sets: () => doc('erd'), cardsOf: cards, cards: null })
    const draws = (id) => Object.keys(DRAW).map((g) => ({ g, t: DRAW[g], items: [{ id: 'x:' + g + '#' + id, lv: 'own', why: [], end: true }] }))
    /* 주소로 온 파일 · 함수 · 테스트가 지금 자료에 있나 — 지워진 것을 있는 것처럼 그리지 않게. 자료를 읽지 못하면 있다고 보고, 그리는 쪽이 까닭을 알린다 */
    M.lives = async (id) => {
      const [p, n] = cut(id), same = (y) => y[0] === p && (!n || y[1] === n)
      if (!'cfv'.includes(id[0]) || x.code.some(same)) return true
      try {
        const C = await core(), f = C.at[p]
        if (f == null || !n) return f != null
        const Y = await syms()
        return (Y.at[f] || []).some((i) => Y.syms[i][1] === n) || x.specs.some((s) => s.reqs.some((q) => q.ai.concat(q.ait).some(same)))
      } catch (e) { return true }
    }
    const MEDIA = { v: ['m', '영상'], i: ['i', '캡처'] }
    M.media = (name) => { const c = M.cards && M.cards.cards[name]; return ((c && c.m) || []).filter((y) => MEDIA[y[0]] && /^(yt|drive)$/.test(y[1]) && /^[\w-]+$/.test(y[2])).map(([k, src, fid, t]) => ({ id: MEDIA[k][0] + ':' + name + '#' + src + '/' + fid, k: MEDIA[k][0], src, fid, t: t || MEDIA[k][1], card: name })) }
    M.mediaOf = (id) => M.media(cut(id)[0]).find((y) => y.id === id)
    M.change = (name) => x.changes.findIndex((c) => c[0] === name)
    /* 자료에 있는 카드만 그린다. 없는 것은 고객 비공개처럼 수집기가 뺀 것일 수 있다. 자료가 통째로 없으면 무엇을 가려야 하는지 모르므로 이름 대신 까닭만 보인다 */
    const cardOk = M.cardOk = (name) => !!(M.cards && M.cards.cards[name])
    const cardList = (b, owner) => { const l = b.list().filter((it) => x.changes[M.change(it.id.slice(2))][2] !== 'active'); return grp('k', '카드', !l.length || M.cards ? l.filter((it) => cardOk(it.id.slice(2))) : [{ id: 'n:#cards#' + owner, lv: 'none', why: ['카드 자료를 아직 볼 수 없어 카드 이름과 수를 보여주지 않아요. 카드가 없다는 뜻은 아니에요. 나중에 다시 확인해 주세요.'], short: '카드 자료 없음', end: true }]) }
    const PLACE = (c) => (c[1] || base(c[0]))
    /* 스펙 글을 바꾼 카드(적힌 근거)와, 글은 그대로 두고 이어진 코드만 고친 카드(change만 같음) */
    function cardsFor(wrote, codes, what, owner) {
      const b = bag(), ids = new Set(codes)
      wrote.forEach((i) => b.add('k:' + x.changes[i][0], 'fact', '이 카드가 ' + what + '의 글을 바꿨어요.', 1e6 + i))
      x.changes.forEach((c, i) => { if (wrote.includes(i)) return; const hit = c[4].filter((y) => ids.has(y[0])); if (hit.length) b.add('k:' + c[0], 'change', '이 카드가 ' + what + '와 이어진 코드(' + [...new Set(hit.map((y) => PLACE(x.code[y[0]])))].slice(0, 3).join(' · ') + ')를 고쳤어요. ' + what + '의 글은 바꾸지 않았어요.', hit.length) })
      return cardList(b, owner)
    }
    const linked = (reqs) => reqs.flatMap((q) => q.links.map((l) => l[3]))

    const nid = (c) => (c[4] ? 'v:' + c[0] + '#' + c[1] : c[1] ? 'c:' + c[0] + '#' + c[1] : 'f:' + c[0])
    const reqId = (q) => 'q:' + q.s.p + '#' + q.key
    const reqOf = (id) => { const [p, k] = cut(id), s = x.by[p]; return s && s.reqs.find((q) => q.key === k) }
    const says = (l) => (l[4] === 0 ? '번호가 그대로 적혀 있어요' : l[4] === 1 ? '번호가 적힌 테스트가 이 함수를 불러요' : l[4] === 2 ? '글에 이름이 적혀 있어요' : NEW)
    const sure = (l) => (l[4] >= 0 && l[4] <= 2 ? 'fact' : 'etc')
    /* 같은 것이 여러 까닭으로 이어지면 하나로 모으고 가장 센 근거를 앞에 */
    const bag = () => {
      const m = new Map()
      return { add(id, lv, why, w) { const o = m.get(id); if (!o) m.set(id, { id, lv, why: why ? [why] : [], w: w || 0 }); else { if (RANK[lv] < RANK[o.lv]) o.lv = lv; if (why && !o.why.includes(why)) o.why.push(why); o.w += w || 0 } },
        list: () => [...m.values()].sort((a, b) => RANK[a.lv] - RANK[b.lv] || b.w - a.w || (a.id < b.id ? -1 : 1)), size: () => m.size }
    }
    const grp = (g, t, items) => (items.length ? [{ g, t, items }] : [])
    const units = (items, pre) => U.split(items, (it) => reqOf(it.id)).flatMap(([k, l]) => grp(k, (pre || '') + U.UNIT[k], l))          // 유저 스토리 · 예외 상황 · 기능 요구사항을 갈래로 나눈다
    /* 피처 위의 에픽 — 사람이나 AI 가 묶은 것이라 「적힌 근거」 선으로 그리지 않는다 */
    const epicOf = (s) => { const g = x.groups.find((y) => y.id !== '-' && y.specs.includes(s)); return g ? [{ id: 'w:' + g.id, lv: 'own', why: [g.by === 'person' ? '사람이 이 피처를 이 에픽에 묶었어요.' : 'AI가 스펙 문서를 읽고 이 피처를 이 에픽에 묶었어요.'], short: '이 피처가 속한 에픽' }] : [] }
    const reqItem = (q, lv, why) => ({ id: reqId(q), lv: lv || 'own', why: why ? [why] : [] })
    /* 요구 하나의 코드(test=0) · 시험(test=1) */
    function codeOf(q, test, b, wide) {
      q.links.forEach((l) => { const c = x.code[l[3]]; if (!!c[4] === !!test) b.add(nid(c), sure(l), says(l) + (l[2] >= 0 && q.scns[l[2]] ? ' · ' + q.scns[l[2]][0].slice(0, 40) : ''), 1) })
      ;(test ? q.ait : q.ai).forEach((a) => b.add((test ? 'v:' : 'c:') + a[0] + '#' + a[1], 'ai', a[3], 1))
      if (wide) q.ch.forEach((c) => x.changes[c][4].forEach((y) => { const k = x.code[y[0]]; if (!!k[4] === !!test) b.add(nid(k), 'change', '「' + x.changes[c][0] + '」에서 함께 바뀌었어요', 1 / (x.changes[c][3] || 1)) }))
      return b
    }
    const WHY = {
      n: (w, turned) => (w[1] === (turned ? 1 : 0) ? '펼친 피처의 스펙 문서 ' + w[2] + '번째 줄에 고른 피처의 이름이 적혀 있어요.' : '고른 피처의 스펙 문서 ' + w[2] + '번째 줄에 펼친 피처의 이름이 적혀 있어요.'),
      i: (w, turned) => (w[1] === (turned ? 1 : 0) ? '펼친 피처의 스펙 문서 ' + w[2] + '번째 줄에 고른 피처의' : '고른 피처의 스펙 문서 ' + w[2] + '번째 줄에 펼친 피처의') + ' Acceptance Criteria 번호(' + w[3] + ')가 적혀 있어요.',
      c: (w) => '두 피처가 같은 코드 ' + w[1] + '곳과 이어져 있어요 — ' + w[2].join(' · '),
      t: (w) => '두 피처가 같은 테이블 ' + w[1] + '개와 이어져 있어요 — ' + w[2].map((t) => t.replace(/^public\./, '')).join(' · '),
      g: (w) => '두 피처가 같은 change에서 함께 바뀐 적이 ' + w[1] + '번 있어요 — ' + w[2].join(' · ') + '. 함께 바뀌었다는 것만으로는 관계를 확신하기 어려워요.',
    }
    const SHORT = { n: '이름이 적힘', i: 'Acceptance Criteria 번호 적힘', c: (w) => '같은 코드 ' + w[1] + '곳', t: (w) => '같은 테이블 ' + w[1] + '개', g: (w) => '함께 바뀜 ' + w[1] + '번' }

    async function near(id) {
      const k = id[0]
      if (k === 'p') return grp('w', '에픽', x.groups.map((g) => ({ id: 'w:' + g.id, lv: 'own', why: [] })))
      if (k === 'w') { const g = x.groups.find((y) => y.id === id.slice(2)); return g ? grp('e', '피처', g.specs.map((s) => ({ id: 'e:' + s.p, lv: 'own', why: [] }))).concat(draws(id)) : [] }
      if (k === 'e') {
        const s = x.by[id.slice(2)], [R] = await Promise.all([soft(rel), soft(cards)])
        if (!s) return []
        const code = bag(), tests = bag(), out = []
        s.reqs.forEach((q) => { codeOf(q, 0, code); codeOf(q, 1, tests) })
        if (!code.size()) { const C = await soft(core); if (C) (C.links[s.p] || []).forEach((l) => code.add('f:' + C.files[l[1]][0], l[2] ? 'change' : 'fact', l[2] ? '같은 change가 함께 고침' : '스펙 글에 파일 이름이 적혀 있어요', 1)) }
        const lost = s.reqs.filter((q) => !q.tests && !q.ait.length), tl = tests.list()
        if (lost.length) tl.unshift({ id: 'n:' + s.p + '#v', lv: 'none', why: ['번호가 적힌 테스트도 AI가 고른 테스트도 찾지 못했어요. 테스트가 없다는 뜻은 아니에요.'], short: '이어진 테스트 못 찾음' })
        out.push(...grp('w', '에픽', epicOf(s)))
        out.push(...units(s.reqs.map((q) => reqItem(q))))
        out.push(...grp('e', '이어진 피처', ((R && R.pairs[s.p]) || []).map(([p, w, why, turned]) => ({ id: 'e:' + p, w, lv: why.some((y) => WHY[y[0]] && y[0] !== 'g') ? 'fact' : why.some((y) => y[0] === 'g') ? 'change' : 'etc', why: why.map((y) => (WHY[y[0]] ? WHY[y[0]](y, turned) : NEW)), short: [...new Set(why.map((y) => (typeof SHORT[y[0]] === 'function' ? SHORT[y[0]](y) : SHORT[y[0]] || '모르는 근거')))].join(' · ') })).sort((a, b) => RANK[a.lv] - RANK[b.lv] || b.w - a.w)))
        out.push(...grp('t', '사용하는 테이블', tablesOf(R, s)))
        out.push(...grp('c', '구현한 코드', code.list()), ...draws(id), ...grp('v', '테스트', tl), ...cardsFor(s.ch, linked(s.reqs), '이 피처', id))
        return out
      }
      if (k === 'n') { const s = x.by[cut(id)[0]]; return s ? units(s.reqs.filter((q) => !q.tests && !q.ait.length).map((q) => reqItem(q, 'none', '이어진 테스트 못 찾음'))) : [] }
      if (k === 'q') {
        const q = reqOf(id)
        if (!q) return []
        await soft(cards)
        const none = (g, t) => [{ g, t, items: [{ id: 'n:' + q.s.p + '#' + g + '#' + q.key, lv: 'none', why: [g === 'v' ? '이어진 테스트를 찾지 못했어요. 번호가 테스트에 적혀 있지 않으면 놓칠 수 있어요. 테스트가 없다는 뜻은 아니에요.' : '이어진 코드를 찾지 못했어요. 구현하지 않았다는 뜻은 아니에요.'], short: '이어진 것 못 찾음', end: true }] }]
        const code = codeOf(q, 0, bag(), true).list(), tests = codeOf(q, 1, bag(), true).list()
        return [...(tests.length ? grp('v', '테스트', tests) : none('v', '테스트')), ...(code.length ? grp('c', '구현한 코드', code) : none('c', '구현한 코드')), ...cardsFor(q.ch, linked([q]), '이 항목', id), ...grp('e', '피처', [{ id: 'e:' + q.s.p, lv: 'own', why: ['이 ' + U.josa(U.UNIT[U.of(q)], '이', '가') + ' 속한 피처'] }])]
      }
      if (k === 't') {
        const t = id.slice(2), [R, C, E] = await Promise.all([soft(rel), core(), soft(erd)]), files = bag()
        ;((R && R.tableUses[t]) || []).forEach(([p, n, l]) => files.add('c:' + p + '#' + n, 'fact', '코드의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요', 1))
        ;(C.tableFiles[t] || []).forEach(([f, l]) => files.add('f:' + C.files[f][0], 'fact', l ? '코드의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요' : '코드에 테이블 이름이 적혀 있어요', 0))
        const e = E && E[t], fk = bag()
        if (e) { e.to.forEach(([to, c]) => fk.add('t:' + to, 'fact', '펼친 테이블의 ' + c + ' 열이 고른 테이블을 가리켜요', 1)); e.by.forEach(([by, c]) => fk.add('t:' + by, 'fact', '고른 테이블의 ' + c + ' 열이 펼친 테이블을 가리켜요', 1)) }
        return [...grp('e', '이어진 피처', ((R && R.byTable[t]) || []).map(([p, how, f, l]) => ({ id: 'e:' + p, lv: 'fact', why: [tableWhy(how, f, l)], short: tableShort(how, f) }))), ...grp('c', '사용하는 코드', files.list()), ...grp('t', '이어진 테이블', fk.list())]
      }
      if (k === 'k') {
        const n = id.slice(2), i = M.change(n), c = x.changes[i], got = (await soft(cards), M.media(n)), pick = (g) => got.filter((y) => y.k === g).map((y) => ({ id: y.id, lv: 'own', why: [], short: y.src === 'yt' ? '유튜브' : '드라이브', end: true }))
        const out = [...grp('m', '영상', pick('m')), ...grp('i', '캡처', pick('i'))]
        if (!c) return out
        const specs = bag(), reqs = bag(), code = bag(), tests = bag(), mine = new Set(c[4].map((y) => y[0]))
        c[6].forEach((si) => { const p = x.order[si]; if (x.by[p]) specs.add('e:' + p, 'fact', '이 카드가 이 피처의 스펙 글을 바꿨어요.', 1e6) })
        x.specs.forEach((s) => s.reqs.forEach((q) => { if (q.ch.includes(i)) reqs.add(reqId(q), 'fact', '이 카드가 이 항목의 글을 바꿨어요.', 1) }))
        x.specs.forEach((s) => { const hit = linked(s.reqs).filter((y) => mine.has(y)); if (hit.length && !s.ch.includes(i)) specs.add('e:' + s.p, 'change', '이 카드가 이 피처와 이어진 코드(' + [...new Set(hit.map((y) => PLACE(x.code[y])))].slice(0, 3).join(' · ') + ')를 고쳤어요. 스펙 글은 바꾸지 않았어요.', hit.length) })
        c[4].forEach(([ci, wrote, at]) => { const y = x.code[ci]; (y[4] ? tests : code).add(nid(y), 'fact', '이 카드가 이 ' + (y[4] ? '테스트' : '코드') + '를 ' + (wrote ? n0(wrote) + '줄 ' : '') + '고쳤어요.' + (at ? ' ' + n0(at) + '번째 줄에 카드 이름이 적혀 있어요.' : ''), wrote || 0) })
        return [...out, ...grp('e', '바꾼 피처', specs.list()), ...units(reqs.list(), '바꾼 '), ...grp('c', '고친 코드', code.list()), ...grp('v', '고친 테스트', tests.list())]
      }
      if (k === 'm' || k === 'i') { await soft(cards); return [] }
      const [p, name] = cut(id)
      if (k === 'c' || k === 'f' || k === 'v') {
        const by = bag()
        await soft(cards)
        x.changes.forEach((c, i) => c[4].forEach(([ci, wrote, at]) => { const y = x.code[ci]; if (y[0] === p && (!name || y[1] === name)) by.add('k:' + c[0], 'fact', '이 카드가 ' + (name && y[1] ? y[1] : '이 파일') + '의 ' + (wrote ? n0(wrote) + '줄을 ' : '내용을 ') + '고쳤어요.' + (at ? ' ' + n0(at) + '번째 줄에 카드 이름이 적혀 있어요.' : ''), i) }))
        const reqs = bag(), hit = (a, b) => a === p && (!name || b === name)
        x.specs.forEach((s) => s.reqs.forEach((q) => {
          q.links.forEach((l) => { const c = x.code[l[3]]; if (hit(c[0], c[1])) reqs.add(reqId(q), sure(l), says(l), 1) })
          ;(k === 'v' ? q.ait : k === 'c' ? q.ai : q.ai.concat(q.ait)).forEach((a) => { if (hit(a[0], a[1])) reqs.add(reqId(q), 'ai', a[3], 1) })
        }))
        const C = await core(), f = C.at[p], uses = bag(), used = bag(), tests = bag(), helps = bag(), tables = bag()          // helps: 테스트가 가져다 쓰는 다른 테스트 파일 — 「테스트되는 코드」와 가른다
        const file = (list, b, why) => (list || []).forEach(([y, w]) => (C.files[y][4] ? (b === used ? tests : k === 'v' ? helps : b) : b).add((C.files[y][4] ? 'v:' + C.files[y][0] + '#' : 'f:' + C.files[y][0]), 'fact', why + ' ' + w + '번', w))
        if (k === 'c') {
          const [Y, R] = await Promise.all([soft(syms), soft(rel)]), me = Y && (Y.at[f] || []).find((i) => Y.syms[i][1] === name)
          const fn = (i) => 'c:' + C.files[Y.syms[i][0]][0] + '#' + Y.syms[i][1]
          if (me != null) { (Y.out[me] || []).forEach((i) => uses.add(fn(i), 'fact', '이 함수가 부름', 1)); (Y.in[me] || []).forEach((i) => used.add(fn(i), 'fact', '이 함수를 부름', 1)) }
          ;((R && R.uses[p + '#' + name]) || []).forEach(([t, l]) => tables.add('t:' + t, 'fact', '코드의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요', 1))
          uses.add('f:' + p, 'own', '이 함수가 있는 파일', 0)
          ;(C.in[f] || []).forEach(([y, w]) => { if (C.files[y][4]) tests.add('v:' + C.files[y][0] + '#', 'fact', '이 함수가 있는 파일을 씀 ' + w + '번', w) })
        } else {
          file(C.out[f], uses, k === 'v' ? '이 테스트가 씀' : '이 파일이 씀'); file(C.in[f], used, '이 파일을 씀')
          ;(C.tables[f] || []).forEach(([t, l]) => tables.add('t:' + t, 'fact', l ? '코드의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요' : '코드에 테이블 이름이 적혀 있어요', 1))
        }
        return [...units(reqs.list()), ...grp('t', '사용하는 테이블', tables.list()), ...grp('c', k === 'v' ? '테스트되는 코드' : '쓰는 코드', uses.list()), ...grp('h', '함께 쓰는 테스트 코드', helps.list()), ...grp('b', '쓰이는 곳', used.list()), ...(k === 'v' ? [] : grp('v', '테스트', tests.list())), ...cardList(by, id)]
      }
      if (k === 'r' && M.scope) {
        const s = M.scope
        return [...grp('c', '바뀐 파일', s.changed.map((f) => ({ id: s.tests.has(f) && isTest(f) ? 'v:' + f + '#' : 'f:' + f, lv: 'fact', why: ['바뀐 파일'] }))), ...grp('e', '이어진 피처', s.specs), ...grp('t', '이어진 테이블', s.tables),
          s.report ? { g: 'v', t: '돌릴 테스트', items: s.tests.size ? [...s.tests].map(([f, t]) => ({ id: 'v:' + f + '#', lv: 'fact', why: [t.why].concat(t.also || []).map(wordy), short: wordy(t.why), w: 0 })) : [{ id: 'n:#run', lv: 'none', why: ['테스트를 고른 결과, 이 바뀐 파일에 돌릴 테스트가 하나도 없어요.'], short: '고른 테스트 없음', end: true }] }
            : { g: 'v', t: '돌릴 테스트', items: [{ id: 'n:#wait', lv: 'none', why: ['이 change에서 돌릴 테스트를 고른 결과가 아직 없어 테스트를 보여주지 않아요.'], short: '고른 결과가 아직 없음', end: true }] }]
      }
      return []
    }
    const isTest = (f) => /(^|\/)(tests?|__tests__|e2e)\//.test(f) || /\.(test|spec)\.\w+$/.test(f)
    const tableWhy = (how, f, l) => (how ? '스펙 글에는 없지만, 이 피처와 이어진 코드에 테이블 이름이 적혀 있어요 · ' + base(f) + ' ' + l + '번째 줄' : /\/e2e\/README\.md$/.test(f) ? '이 피처의 테스트 안내(e2e/README.md) ' + l + '번째 줄에 테이블 이름이 적혀 있어요.' : '스펙의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요.')
    const tableShort = (how, f) => (how ? '이어진 코드에 이름' : /\/e2e\/README\.md$/.test(f) ? '테스트 안내에 적힘' : '스펙에 적힘')
    const tablesOf = (R, s) => ((R && R.tables[s.p]) || []).map(([t, how, f, l]) => ({ id: 't:' + t, lv: 'fact', w: how ? 0 : 1, why: [tableWhy(how, f, l)], short: tableShort(how, f) }))
    Object.assign(M, { sure, says, tableWhy })          // 그 자리에서 그리는 그림(specdraw.js)도 같은 규칙과 글을 쓴다

    /* 바뀐 범위 — 시작점은 change 나 파일 목록, 돌릴 시험은 고르는 도구(affected-tests)의 결과만 쓴다. 여기서 범위를 셈하지 않는다 */
    M.scopeOf = async function (name, report) {
      let fail = null
      const c = x.changes.findIndex((y) => y[0] === name), [C, R] = await Promise.all([core(), rel().catch((e) => { fail = e; return null })])
      const changed = report ? report.changed.slice() : c < 0 ? [] : [...new Set(x.changes[c][4].map((y) => x.code[y[0]][0]))]
      const S = { name, report: report && report.tests ? report : null, changed, files: new Set(changed), tests: new Map(), reqs: new Set() }, specs = bag(), tables = bag()
      if (c >= 0) x.changes[c][6].forEach((si) => { const p = x.order[si]; if (x.by[p]) specs.add('e:' + p, 'fact', '이 change가 고친 스펙 글이에요', 99) })
      x.specs.forEach((s) => s.reqs.forEach((q) => {
        if (q.links.some((l) => S.files.has(x.code[l[3]][0]))) { S.reqs.add(reqId(q)); specs.add('e:' + s.p, 'fact', '바뀐 파일의 코드나 테스트가 이 피처의 유저 스토리나 요구사항과 이어져 있어요', 1) } else if (q.ai.concat(q.ait).some((a) => S.files.has(a[0]))) { S.reqs.add(reqId(q)); specs.add('e:' + s.p, 'ai', 'AI가 바뀐 파일의 코드나 테스트를 이 피처의 유저 스토리나 요구사항과 이어진 것으로 추정했어요. 틀릴 수 있으니 코드를 열어 확인해 주세요.', 0.1) }
      }))
      changed.forEach((f) => (C.tables[C.at[f]] || []).forEach(([t, l]) => tables.add('t:' + t, 'fact', '코드의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요 · ' + base(f), 1)))
      if (S.report) report.tests.forEach((t) => S.tests.set(testFile(t, S.files), t))
      Object.assign(S, { specs: specs.list(), tables: tables.list(), late: R && R.late, bad: fail })
      return S
    }
    M.near = near
    M.first = async (id) => { M.bad = null; lax = true; try { return await near(id) } finally { lax = false } }
    M.reqOf = reqOf
    return M
  }
  /* 고른 시험의 파일 자리 — 적혀 있으면 그대로. 없으면 자바 클래스 이름과 모듈로 찾고, 이름이 경로면 그것 */
  function testFile(t, changed) {
    if (t.file) return t.file
    const p = (t.path || [])[0]
    if (p && (t.why === '바뀐 시험' || !changed.has(p))) return p
    return t.test.includes('/') ? t.test : (t.module ? t.module + '/' : '') + 'src/test/java/' + t.test.replace(/\./g, '/') + '.java'
  }
  /* 붙여 넣은 것 → { changed, tests? … }. 도구의 결과(JSON)거나 한 줄에 하나씩 적은 파일 목록 */
  function readScope(text) {
    const t = String(text || '').trim()
    if (!t) throw new Error('입력한 내용이 없어요. 바뀐 파일 경로를 한 줄에 하나씩 적거나, 돌릴 테스트를 고른 결과(JSON)를 붙여 넣어 주세요.')
    if (t[0] !== '{') return { changed: [...new Set(t.split('\n').map((l) => l.trim().replace(/^\.\//, '')).filter(Boolean))] }
    let j
    try { j = JSON.parse(t) } catch (e) { throw new Error('붙여 넣은 결과를 읽지 못했어요. 돌릴 테스트를 고른 결과를 처음부터 끝까지 다시 붙여 넣어 주세요.') }
    if (j.ok === false) throw new Error('붙여 넣은 결과에 돌릴 테스트를 고르지 못했다고 나와 있어요.' + (j.error ? ' ' + j.error : ''))
    if (j.format && j.format !== 'affected-tests/1') throw new Error('붙여 넣은 결과는 이 화면에서 읽을 수 없는 형식이에요. 바뀐 파일 경로를 한 줄에 하나씩 적으면 이어진 피처를 볼 수 있어요.')
    const str = (v) => typeof v === 'string', r = Array.isArray(j.changed) && Array.isArray(j.tests) && j.tests.every((y) => y && str(y.test) && str(y.why)) ? tidy(j) : null
    if (!r || !r.changed.every(str)) throw new Error('돌릴 테스트를 고른 결과가 아니에요. 바뀐 파일 목록과 고른 테스트 목록이 모두 들어 있는 결과를 붙여 넣어 주세요.')
    return r
  }
  /* 도구의 답에서 그림이 쓰는 것만. 바뀐 파일은 { file } 이거나 경로, 다른 까닭은 { why } 이거나 글이다 */
  const tidy = (j) => {
    const l = (v) => (Array.isArray(v) ? v.filter((y) => y && typeof y === 'object') : []), at = (k) => (y) => (y && typeof y === 'object' ? y[k] : y)
    return { changed: j.changed.map(at('file')), tests: j.tests.map((t) => ({ ...t, also: (Array.isArray(t.also) ? t.also : []).map(at('why')).filter(Boolean) })), all: +j.all || 0, selected: +j.selected || j.tests.length, widened: l(j.widened), unmatched: l(j.unmatched) }
  }

  /* ───────── 전체 화면 ─────────
     한 번에 하나만. 브라우저가 전체 화면을 내주지 않으면(아이폰 · 끼운 화면) 창을 가득 채운 채로 둔다 */
  let live = null          // { root, doc: 브라우저의 전체 화면을 맡는 문서(끼운 화면이면 바깥 문서), close(뒤로 가기로 닫았나), did: 브라우저의 전체 화면이 됐나 }
  const leave = () => (live ? live.close() : null)          // 다른 화면으로 넘어가기 전에 — 켜져 있으면 끝난 뒤를 기다릴 약속, 아니면 null
  const covered = () => [...document.querySelectorAll('.drawer-wrap, .cf-wrap, dialog[open]')].some((n) => n.getClientRects().length)          // 위에 다른 창이 떠 있으면 글쇠는 그 창의 것
  /* 전체 화면의 Esc 는 브라우저가 먼저 가져간다. 휴대폰의 「뒤로」도 브라우저가 전체 화면을 푸는 데 먼저 쓰므로, 안으로 들어가 있으면 그 한 번을 한 단계 나오는 데 쓰고 창은 가득 채운 채로 둔다 */
  const left = () => { if (!live || !live.did || live.doc.fullscreenElement) return; if (live.back && live.back()) { live.did = false; return } live.close() }
  window.addEventListener('keydown', (e) => {
    if (!live || e.isComposing || covered()) return
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (!live.esc || !live.esc()) live.close(); return }
    if (e.key !== 'Tab') return          // 뒤에 가려진 화면으로 초점이 새지 않게
    const f = [...live.root.querySelectorAll('button:not([disabled]), a[href], select, textarea, [tabindex="0"]')].filter((n) => n.getClientRects().length), a = document.activeElement, i = f.indexOf(a), at = live.root.contains(a)
    if (f.length && (!at || (e.shiftKey ? i === 0 : i === f.length - 1))) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus() }
  }, true)

  /* 페이지가 스크롤되고 있나 — 페이지를 굴리다가 그림이 커서 밑으로 들어와도 갑자기 확대되지 않게 */
  const page = { y: window.scrollY, t: -1e9 }
  let onPage = null          // 지금 그림이 페이지의 스크롤을 따라 할 일
  window.addEventListener('scroll', () => { page.y = window.scrollY; page.t = performance.now(); if (onPage) onPage() }, { passive: true })
  const rolling = () => window.scrollY !== page.y || performance.now() - page.t < 180

  /* ───────── 그림 ───────── */
  window.CB_SPECGRAPH = function (h) {
    const { el, clear, add, svgIcon } = h
    const SVG = 'http://www.w3.org/2000/svg'
    const svg = (t, a) => { const n = document.createElementNS(SVG, t); Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v)); return n }

    /* o: { x, doc, spec: 처음 스펙 경로(비면 저장소에서 시작), state: 주소의 상태, look: 보던 자리, title(s), go(at), toAtlas(kind, at), gh(p, l), about(id): 고른 것의 요약, toList(), onState(글), onPick(고른 것과 길), steps(수): 들어간 만큼 뒤로 가기로 나오게, media · inline · card: 곁에서 바로 볼 것, layer(켬, 닫기): 뒤로 가기로 닫히게, frame(켬): 끼운 화면의 틀을 넓힘, site: (v1.61) 표준 위에 겹친 사이트의 것 { near(id): 더한 갈래, label(id), mark(id): 상자의 표시, box(id): 곁의 설명 } — sitespec.js } */
    function mount(box, o) {
      const x = o.x, M = model(x, o.doc)
      const narrow = () => box.clientWidth < 620
      let G, thin = narrow(), hide = new Set(), hist = [], zoom = 1, busy = false, want = ''
      let trail = []          // 지나온 길 [{ id, t, k, f }] — 바깥부터. f 는 들어오기 전의 그림(나오면 그대로), 사이에 있던 것은 f 가 없다
      const heads = {}        // 갈래의 이름 — 갈래로 들어갔을 때의 제목
      const HOME = o.spec ? 'e:' + o.spec : 'p:'
      const dims = () => (thin ? { page: 4, specs: 6, first: 4, next: 4, W: 188, gw: 132, root: 300, pad: 6 } : { page: 6, specs: 10, first: 9, next: 8, W: 212, gw: 142, root: 190, pad: 20 })
      const H = 64, GH = 32, MH = 30, GAP = 8, APART = 20, RH = 78, IN = 46, ZMIN = 0.35, ZMAX = 1.6

      /* 앞쪽 단계 — 저장소에서 시작하면 업무 · 스펙 두 줄, 업무에서 시작하면 스펙 한 줄이 상자로 바로 딸린다. 그 뒤는 갈래 이름표와 상자가 번갈아 놓인다 */
      const slim = (d) => d > G.lead && (d - G.lead) % 2 === 1
      const colW = (d) => { const D = dims(); return slim(d) ? D.gw : d <= G.lead ? (thin ? (G.lead === 1 ? 260 : d === 1 ? 144 : 176) : 216) : D.W }
      const deep = () => !G.lead || trail.length > 0 || Object.values(G.n).some((N) => N.d > G.lead)          // 스펙보다 더 들어갔나
      const work = (id) => x.groups.find((g) => g.id === id.slice(2))
      const real = () => x.groups.filter((g) => g.id !== '-').length          // 「에픽 없음」은 에픽으로 세지 않는다

      /* 이름 */
      function label(id) {
        const g = asGroup(id)
        if (g) return { t: heads[id] || U.UNIT[g.g] || '이어진 것', s: label(g.of).t }
        const k = id[0], [p, n] = cut(id)
        if (k === 'x') return { t: DRAW[p], s: label(n).t }
        if (k === 'k') { const c = M.cards && M.cards.cards[p]; return { t: (c && c.t) || (o.card && o.card(p).title) || p, s: p } }
        if (k === 'm' || k === 'i') { const y = M.mediaOf(id); return { t: y ? y.t : U.UNIT[k], s: '' } }
        if (k === 'p') return { t: x.repo, s: (real() ? '에픽 ' + n0(real()) + '개 · ' : '') + '피처 ' + n0(x.specs.length) + '개' }
        if (k === 'w') { const g = work(id); return { t: g ? g.name : p, s: '' } }
        if (k === 'e') { const s = x.by[p]; return { t: s ? o.title(s) : p, s: s ? s.id : p } }
        if (k === 'q') { const q = M.reqOf(id); return q ? { t: q.name, key: q.key !== q.name ? q.key : '', s: q.s.id } : { t: n, s: p } }
        if (k === 'n') return id.startsWith('n:#cards') ? { t: '카드를 볼 수 없음', s: '' } : n.includes('#') || !p ? { t: p ? '찾지 못함' : '결과 없음', s: '' } : { t: '테스트를 찾지 못한 ' + U.says(x.by[p].reqs.filter((q) => !q.tests && !q.ait.length)), s: '' }
        if (k === 'r') return { t: M.scope ? M.scope.name : p, s: '' }
        if (k === 't') return { t: p.replace(/^public\./, ''), s: '' }
        if (k === 'o' && o.site) return o.site.label(id)
        return { t: n || base(p), s: n ? p : dir(p), mono: k !== 'v' || !n }
      }
      const unitOf = (N) => { if (N.k === 'z' || N.k === 'x') return ''; const q = N.k === 'q' && M.reqOf(N.id); return q ? U.of(q) : N.k === 'w' && N.id === 'w:-' ? '' : N.k }          // 단위 칩 — 「에픽 없음」은 에픽이 아니라 칩이 없다
      const kindOf = (N) => (N.g ? (N.g === 'b' ? 'c' : N.g === 'h' ? 'v' : N.g) : N.k === 'f' ? 'c' : N.k === 'n' ? (N.id.startsWith('n:#cards') ? 'k' : 'v') : N.k === 'q' ? unitOf(N) : N.k)
      const hidden = (N) => { for (let y = N; y && y.id !== G.root; y = G.n[y.up]) if (hide.has(kindOf(y)) || hide.has(y.lv)) return true; return false }

      /* 자리 — 가로는 쪽과 깊이로 정해지고, 세로는 펼쳐진 것 모두에서 셈한다(layout) */
      const colX = (side, d) => {
        const D = dims()
        if (thin) { let X = 18; for (let i = 1; i < d; i++) X += colW(i) + (i <= G.lead ? 14 : 18); return X }
        let X = D.root / 2 + 30
        for (let i = 1; i < d; i++) X += colW(i) + 26
        return side > 0 ? X : -X - colW(d)
      }
      /* 마인드맵처럼 — 부모는 바로 딸린 것들의 세로 가운데에 온다(하나뿐이거나 접혀 있으면 나란하다). 갈래마다 자기에게 딸린 모두를 덮는 띠를 갖고 띠끼리 차례대로 쌓으므로,
         겹치지 않고 다른 갈래의 것이 사이에 끼지 않는다. 자리는 펼쳐진 것만 보고 셈한다: 같은 것을 펼쳤으면 언제나 같은 그림이다.
         누른 것도 그림에서는 옮겨 가지만 화면에서는 hold 가 붙든다 — 그래서 위의 것은 위로, 아래 것은 아래로 비켜난다. 감춘 것도 자리를 차지한다(다시 보이면 있던 자리에) */
      function layout() {
        const kids = {}
        Object.values(G.n).forEach((N) => { if (N.id !== G.root) (kids[N.up] = kids[N.up] || []).push(N) })
        Object.keys(kids).forEach((id) => { const at = new Map((G.groups[id] || []).map((it, i) => [it.id, i])), rank = (N) => (N.g in DRAW && !at.has(N.id) && id[0] === 'w' ? 2e9 : N.k === '+' ? 1e9 : at.has(N.id) ? at.get(N.id) : -1); kids[id].sort((a, b) => rank(a) - rank(b)) })
        const shift = (N, by) => { N.y += by; (kids[N.id] || []).forEach((K) => shift(K, by)) }
        const mid = (l) => (l[0].y + l[l.length - 1].y + l[l.length - 1].h) / 2
        const place = (N) => {          // N 에 딸린 모두의 [위, 아래]
          const l = kids[N.id]
          if (!l) { N.y = 0; return [0, N.h] }
          const b = stack(l); N.y = l[0].k === 'x' ? l[0].y + 8 : Math.round(mid(l) - N.h / 2)          // 그림 칸은 크므로 이름표를 그 머리 옆에 둔다
          return [Math.min(N.y, b[0]), Math.max(N.y + N.h, b[1])]
        }
        const stack = (l) => {
          let low = 0
          l.forEach((N, i) => { const b = place(N), by = i ? low + (kids[N.id] || kids[l[i - 1].id] ? APART : GAP) - b[0] : -b[0]; shift(N, by); low = b[1] + by })
          return [0, low]
        }
        const R = G.n[G.root]
        for (const side of [1, -1]) {          // 넓으면 양쪽의 가운데가 처음 상자와 맞고, 좁으면 그 아래에서 시작한다
          const l = (kids[G.root] || []).filter((N) => N.side === side)
          if (l.length) { stack(l); const by = thin || l[0].k === 'x' ? R.y + R.h + 16 : Math.round(R.y + R.h / 2 - mid(l)); l.forEach((N) => shift(N, by)) }
        }
      }
      const mk = (id, up, side, d, extra) => { const D = dims(), g = !!extra.g; return (G.n[id] = Object.assign({ id, up, side, d, x: colX(side, d), y: 0, w: g ? D.gw : colW(d), h: g ? GH : H, open: false }, extra, !thin && side < 0 && extra.x == null && (extra.w || extra.g in DRAW) ? { x: colX(side, d) + colW(d) - (extra.w || D.gw) } : {})) }          // 폭이 다른 것도 부모 쪽에 붙인다
      const itemsOf = (N) => G.groups[N.id]                                         // 갈래에 딸린 것 모두(자료에서 다시 찾을 수 있는 값)

      /* 그림 칸의 폭 — 화면보다 넓지 않게. 높이는 그린 뒤에 잰다(sized) */
      const boxOf = (id) => { if (id[0] !== 'x') return {}; const alone = G.root === cut(id)[1] + '|' + cut(id)[0], w = thin ? Math.min(360, vw() - 16) : Math.max(480, Math.min(alone ? 1080 : 760, vw() - 44)); return { w, h: 200, ...(alone ? { x: thin ? 0 : -w / 2 } : {}) } }          // alone: 그림 갈래로 들어가 그림만 볼 때 — 제목 아래 크게
      const beside = (N, id, S) => (id[0] === 'x' && N.g && !thin ? { x: S > 0 ? N.x + N.w + 26 : N.x - 26 - boxOf(id).w } : {})          // 이름표가 피처보다 좁아도 그림은 이름표 바로 옆
      /* 갈래 하나를 연다: 앞에서 page 개를 놓고, 이미 그림에 있는 것은 선만 잇는다 */
      function openGroup(N, count) {
        const all = itemsOf(N), S = N.side || 1, from = N.shown || 0, to = Math.min(all.length, from + count), D = N.d + 1, put = []
        for (const it of all.slice(from, to)) {
          if (G.n[it.id]) G.cross.push({ from: N.id, to: it.id, lv: it.lv, why: it.why, short: it.short || it.why[0] || '' })
          else put.push(mk(it.id, N.id, S, D, { k: it.id[0], lv: it.lv, why: it.why, short: it.short || it.why[0] || '', end: !!it.end, ...boxOf(it.id), ...beside(N, it.id, S) }))
        }
        N.shown = to; N.open = true
        if (to < all.length) put.push(Object.assign(mk(N.id + '|+', N.id, S, D, { k: '+', rest: all.length - to }), { h: MH }))
        return put
      }
      const RIGHT = ['o', 'm', 'i', 'q', 'ec', 'fr', 'v', 'b', 'k']
      const own = (id) => Object.values(G.n).filter((N) => N.up === id)
      function drop(id) {      // 아래에 딸린 것을 모두 거둔다
        const gone = [], was = new Set([id])
        const walk = (y) => own(y).forEach((N) => { walk(N.id); gone.push(N.id); was.add(N.id); delete G.n[N.id]; delete G.groups[N.id] })
        walk(id)
        const orphan = G.cross.filter((c) => !was.has(c.from) && gone.includes(c.to))
        G.cross = G.cross.filter((c) => !was.has(c.from) && !gone.includes(c.to))
        orphan.forEach((c) => {  // 다른 갈래도 가리키던 것은 그 갈래에 딸리게 하고 그 옆으로 옮긴다 — 접었다고 이음까지 사라지지 않게
          const N = G.n[c.from]
          if (!N) return
          if (G.n[c.to]) { G.cross.push(c); return }
          mk(c.to, N.id, N.side || 1, N.d + 1, { k: c.to[0], lv: c.lv, why: c.why, short: c.short })
        })
      }
      async function branches(id, how) { const gs = (o.site ? o.site.near(id) : []).concat(await M[how || 'near'](id)).map((g) => ({ ...g, items: g.items.filter((it) => it.id !== id) })).filter((g) => g.items.length); gs.forEach((g) => { heads[id + '|' + g.g] = g.t }); return gs }
      /* 들어간 것의 아래만 — 위로 가는 이음(속한 에픽 · 속한 피처)과 바로 앞에 있던 것은 길에 있으므로 뺀다 */
      const under = (id, gs) => { const from = trail.filter((y) => !asGroup(y.id)).map((y) => y.id).pop(); return gs.map((g) => ({ ...g, items: g.items.filter((it) => it.id !== from && !(it.lv === 'own' && ((id[0] === 'e' && it.id[0] === 'w') || (id[0] === 'q' && it.id[0] === 'e')))) })).filter((g) => g.items.length) }
      /* 에픽의 그림 갈래 — 피처는 이름표 없이 바로 딸리고, 그림 둘만 이름표로 둔다 */
      const pics = (N, gs, side) => gs.filter((g) => g.g in DRAW).map((g) => { const id = N.id + '|' + g.g; G.groups[id] = g.items; return mk(id, N.id, side || N.side || 1, N.d + 1, { g: g.g, t: g.t, n: 1 }) })
      /* 노드 하나를 편다: 갈래를 놓고, 모두 합쳐 얼마 안 되면 갈래까지 연다 */
      async function openNode(N) {
        if (N.k === 'w' && N.d < G.lead) { const gs = await branches(N.id), g = gs[0]; if (!g || G.n[N.id] !== N || N.open) return []; if (g.g in DRAW) { N.open = true; return pics(N, gs) } G.groups[N.id] = g.items; return openGroup(N, few(g.items.length)).concat(pics(N, gs)) }
        const back = upOf(N), gs = (await branches(N.id)).map((g) => ({ ...g, items: g.items.filter((it) => it.id !== back) })).filter((g) => g.items.length)   // 펼쳐 온 곳으로 되돌아가는 이음은 이미 그려져 있다
        if (!G.n[N.id] || N.open) return []
        const put = []
        N.open = true; N.kids = gs.length
        if (!gs.length) return []
        const made = gs.map((g) => { const id = N.id + '|' + g.g; G.groups[id] = g.items; return mk(id, N.id, N.side || 1, N.d + 1, { g: g.g, t: g.t, n: g.items.length }) })
        put.push(...made)
        let left = dims().next
        for (const g of made) { if (g.g in DRAW) continue; const c = Math.min(g.n, dims().page); if (c > left) break; left -= c; put.push(...openGroup(g, c)) }
        return put
      }
      /* 갈래에 적는 수 — 「못 찾음」 상자는 세지 않는다(펼칠 때 나누는 수 N.n 과 다르다) */
      const countOf = (N) => { if ((N.g || (asGroup(N.id) || {}).g) in DRAW) return N.g ? '그림' : ''; const l = G.groups[N.id], c = l ? l.filter((it) => it.id[0] !== 'n').length : N.n; return c ? n0(c) + '개' : l && l.some((it) => it.id === 'n:#wait') ? '결과 없음' : l && l.some((it) => it.id.startsWith('n:#cards')) ? '알 수 없음' : '못 찾음' }
      const upOf = (N) => { const g = G.n[N.up]; return g ? (g.g ? g.up : g.id) : '' }
      const few = (n) => (n <= dims().specs + 2 ? n : dims().specs)          // 한두 개만 남기고 「더 보기」를 두지 않는다

      /* 처음 — 가운데 하나와 갈래. 넓으면 양쪽으로, 좁으면 아래로 */
      async function start(root) {
        const D = dims(), one = asGroup(root)
        let gs = await branches(one ? one.of : root, 'first')      // 읽지 못하면 지금 그림을 그대로 둔다
        if (one) { gs = gs.filter((g) => g.g === one.g); if (!gs.length) throw gone() } else if (trail.length) gs = under(root, gs)
        G = { root, lead: root[0] === 'p' ? 2 : one || root[0] === 'w' ? 1 : 0, n: {}, groups: {}, cross: [], ops: [], sel: root, bad: M.bad ? String(M.bad.message || M.bad) : '' }   // bad: 이 그림을 그릴 때 읽지 못한 자료의 까닭
        const h = trail.length ? IN : RH
        G.n[root] = { id: root, k: one ? 'z' : root[0], up: '', side: 0, d: 0, x: thin ? 8 : -D.root / 2, y: thin ? 0 : -h / 2, w: D.root, h, open: true, lv: 'own', why: [] }
        if (G.lead) { await spread(root, gs[0] && (one || !(gs[0].g in DRAW)) ? gs[0].items : []); if (!one && root[0] === 'w') { pics(G.n[root], gs, 1); layout() } await sized(); if (one && one.g in DRAW) G.sel = gs[0].items[0].id; return }
        const sides = thin ? [gs.map((g) => [g, 1])] : [gs.filter((g) => RIGHT.includes(g.g)).map((g) => [g, 1]), gs.filter((g) => !RIGHT.includes(g.g)).map((g) => [g, -1])]
        if (!thin && (!sides[0].length || !sides[1].length)) { const all = gs, half = Math.ceil(all.length / 2); sides[0] = all.slice(0, half).map((g) => [g, 1]); sides[1] = all.slice(half).map((g) => [g, -1]) }
        for (const list of sides) {
          let left = D.first + (trail.length && thin ? 4 : 0)
          list.forEach(([g, side]) => {
            const c = Math.min(g.items.length, D.page), id = root + '|' + g.g, on = c <= left && !(g.g in DRAW)
            G.groups[id] = g.items
            const N = mk(id, root, side, 1, { g: g.g, t: g.t, n: g.items.length })
            if (on) { left -= c; openGroup(N, c) }
          })
        }
        layout()
      }

      /* 저장소 · 업무에서 시작 — 딸린 상자를 양쪽에 나눠 놓는다(좁으면 아래로). 업무가 하나뿐이면 그 스펙까지 연다 */
      async function spread(root, items) {
        const R = G.n[root], n = root[0] === 'p' ? items.length : few(items.length), half = thin ? n : Math.ceil(n / 2)
        G.groups[root] = items
        items.slice(0, n).forEach((it, i) => mk(it.id, root, i < half ? 1 : -1, 1, { k: it.id[0], lv: it.lv, why: it.why, short: asGroup(root) ? it.short || it.why[0] || '' : '', end: !!it.end, ...boxOf(it.id) }))
        if (n < items.length) Object.assign(mk(root + '|+', root, 1, 1, { k: '+', rest: items.length - n }), { h: MH })
        R.shown = n
        if (root[0] === 'p' && items.length === 1) await openNode(G.n[items[0].id])
        layout()
      }

      /* ── (v1.59) 그림 칸 ── 그리는 파일과 자료는 처음 누를 때 받는다. 그린 것은 상태(N.v)와 폭이 같으면 다시 쓴다 */
      const drawn = new Map(), loaded = {}
      let pen = null
      async function artist(kind) { if (!pen) pen = (await o.inline.lib())({ el, clear, add, o, M, title: (id) => label(id).t }); if (!loaded[kind]) { await pen.load(kind); loaded[kind] = true } return pen }
      const canvas = (N) => { const key = JSON.stringify([N.v, N.w]), old = drawn.get(N.id); if (old && old.key === key) return old.n; const n = pen.make(N, { change: (fn, at) => redraw(N.id, fn, at), pick: (y) => { const X = G.n[N.id]; X.v.at = y; select(X.id); refresh(X, y.id); saveState() } }); drawn.set(N.id, { key: JSON.stringify([N.v, N.w]), n }); return n }
      const measure = (N) => { const n = canvas(N), was = n.parentNode; if (was !== $world) { n.style.visibility = 'hidden'; n.style.position = 'absolute'; $world.appendChild(n) } N.h = n.offsetHeight + 4; n.style.visibility = ''; n.style.position = ''; n.remove() }
      /* 그림에 있는 그림 칸의 높이를 재고 자리를 다시 셈한다 */
      async function sized() { const l = Object.values(G.n).filter((N) => N.k === 'x'); if (!l.length) return; for (const N of l) { await artist(cut(N.id)[0]); measure(N) } layout() }
      const refresh = (N, at) => { measure(N); const n = els.get(N.id); if (n) add(clear(n), canvas(N)); const y = at && [...n.querySelectorAll('[data-sd-box], [data-sd-close], [data-sd-do], [data-sd-tab]')].find((z) => z.dataset.sdBox === at || z.dataset.sdClose === at || z.dataset.sdDo === at || (at === 'tab' && z.dataset.sdTab === N.v.tab)); if (y) y.focus({ preventScroll: true }) }
      /* 그림 안에서 펼치고 접고 바꾼다 — 그림 칸의 머리는 제자리에 있고, 되돌리기도 된다 */
      function redraw(id, fn, at) { const N = G.n[id]; if (!N || busy) return; hist.push(snap()); if (hist.length > 40) hist.shift(); const pin = spot(id); fn(N.v); G.sel = id; measure(N); layout(); paint([], pin); refresh(N, at); saveState() }
      /* 연 그림이 읽히게 — 누른 이름표와 함께 들어오면 그대로 두고, 화면 밖이거나 글자가 작으면 그만큼만 옮기고 키운다 */
      function bring(N, from) {
        const want = Math.min(1, (vw() - 8) / (N.w + 8)), [a, b] = shown()
        if (zoom < want) { const n = spot(from.id), m = n && inside(n.x, n.y); zoomTo(want, m && m[0] > 0 && m[1] > 0 && m[0] < vw() && m[1] < vh() ? m : null) }
        const e = eyeNow(), W = vw() / zoom, H2 = (b - a) / zoom, top = e[1] + a / zoom, both = Math.max(N.x + N.w, from.x + from.w) - Math.min(N.x, from.x) + 24 <= W
        const l = (both ? Math.min(N.x, from.x) : N.x) - 8, r = (both ? Math.max(N.x + N.w, from.x + from.w) : N.x + N.w) + 8, x1 = l < e[0] || r - l > W ? l : r > e[0] + W ? r - W : e[0]
        const y1 = N.h + 16 > H2 ? N.y - 8 : N.y - 8 < top ? N.y - 8 : N.y + N.h + 8 > top + H2 ? N.y + N.h + 8 - H2 : top
        if (x1 !== e[0] || y1 !== top) glideTo([x1, y1 - a / zoom])
      }
      function glideTo(at) { const from = eyeNow(), t0 = performance.now(), my = ++glides, calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, step = (t) => { if (my !== glides) return; const k = calm ? 1 : Math.min(1, (t - t0) / 220), q = 1 - (1 - k) ** 3; frame([0, 1].map((i) => from[i] + (at[i] - from[i]) * q)); if (k < 1) requestAnimationFrame(step); else { delete $view.dataset.sgGlide; saveState() } }; $view.dataset.sgGlide = '1'; step(calm ? t0 + 999 : t0) }
      let glides = 0

      /* ── 움직임 ── */
      const note = (t) => { $say.textContent = t }
      let now = Promise.resolve()          // 지금 하는 일 — 들어가기와 나오기는 버리지 않고 끝나기를 기다린다
      function run(what, fn) { if (busy) return Promise.resolve(); busy = true; now = work1(fn, what); return now }
      const calm = async () => { while (busy) await now }
      async function work1(fn, what) {
        const t0 = performance.now(), outer = !('sgRun' in $view.dataset); $view.dataset.sgRun = '1'; const slow = setTimeout(() => $view.setAttribute('aria-busy', 'true'), 120)
        try { await fn(); $view.dataset.sgMs = Math.round(performance.now() - t0) } catch (e) {
          note(''); clear($err)
          if (e && e.plain) add($err, el('p', { class: 'at-note', 'data-sg-nostart': '1', text: e.message }))
          else add($err, [el('p', { class: 'at-empty bad', text: '이어진 자료를 읽지 못했어요. ' + ((e && e.message) || e) + ' 「다시 읽기」를 눌러 주세요.' }), el('button', { type: 'button', class: 'btn sm', 'data-sg-retry': '1', onclick: () => { clear($err); $err.hidden = true; run(what, fn) } }, '다시 읽기')]); $err.hidden = false
        }
        clearTimeout(slow); $view.removeAttribute('aria-busy'); busy = false; if (outer) delete $view.dataset.sgRun
      }
      const act = (id, quiet) => {
        const N = G.n[id]
        if (!N) return Promise.resolve()
        return run('펼치기', async () => {
          const before = snap(), was = deep()
          let put = []
          if (N.k === '+') {
            const g = G.n[N.up]
            delete G.n[N.id]
            put = openGroup(g, dims().page * 2)       // 「더 보기」가 있던 자리부터 아래로 이어진다
            if (put[0]) G.sel = put[0].id
            G.ops.push('+' + g.id)
          } else if (N.open && N.d) {
            const n = own(id).length
            drop(id); N.open = false; N.shown = 0
            if (G.ops[G.ops.length - 1] === '>' + id) G.ops.pop(); else G.ops.push('<' + id)
            note(n ? name(N) + ' 갈래를 접었어요' : ''); G.sel = id
          } else if (!N.end) {
            if (N.g in DRAW) await artist(N.g)          // 자료를 먼저 읽는다 — 읽지 못하면 펼치지 않고 까닭을 알린다
            put = N.g ? openGroup(N, dims().page) : await openNode(N)
            if (N.g in DRAW) await sized()
            G.ops.push('>' + id); G.sel = N.g in DRAW && put[0] ? put[0].id : id          // 그림을 열면 그림의 설명이 곁에 나온다
            if (N.g in DRAW) note(said(put[0])); else note(put.length ? name(N) + '에서 ' + n0(put.filter((y) => !y.g && y.k !== '+').length || put.length) + '개를 펼쳤어요' : name(N) + '에서 새로 펼칠 것이 없어요. 이어진 것은 이미 모두 그림에 있어요.')
          }
          layout()
          hist.push(before); if (hist.length > 40) hist.shift()
          /* 여기까지 화면은 아직 앞의 그림이다. 누른 것이 창의 어디에 있는지 재 두었다가 새 그림을 그 자리에 맞춘다(알림이나 거르기 줄이 생기고 사라져도) */
          const at = spot(id), pin = N.k !== '+' ? at : at && put[0] ? { ...at, id: put[0].id } : spot(N.up)
          if (!lost()) { clear($err); $err.hidden = true }      // 일부를 못 읽은 그림이면 그 알림은 펼친 뒤에도 남긴다
          if (quiet) return
          paint(put.map((y) => y.id), pin)
          if (!was && deep()) { await told(); hold(pin) }          // 스펙을 펼쳐 이음을 처음 읽었으면 그 자료가 없거나 앞선 판인지 그때 알린다
          if (put.length && put[0].k === 'x') { bring(put[0], N); return }
          if (put.length) hint(put, N.k === '+' ? N.up : id)
        })
      }
      const lost = () => (x.bad ? String(x.bad.message || x.bad) : (G && G.bad) || '')
      /* 되돌릴 때 쓸 것. 붙여 넣은 범위는 이름이 같아도 저마다 다른 것이라 차례로 가린다 */
      const scopes = []
      const snap = () => ({ s: JSON.stringify([G, M.scope ? scopes.indexOf(M.scope) : -1, [eyeNow(), zoom]]), trail })
      function undo() {
        const s = hist.pop()
        if (!s) return
        const [g, sc, [e, z]] = JSON.parse(s.s), pin = g.root === G.root ? spot(G.sel) : null
        G = g; M.scope = scopes[sc] || null; trail = s.trail; steps()
        paint([], pin)
        const same = pin && inView(G.n[G.sel])
        if (!same) { zoom = z; frame(e) }          // 다른 그림이거나 고른 것이 화면 밖이면 그때 보던 자리로
        const at = same ? pin : spot(G.sel)
        saveState(); focusSel(); told().then(() => hold(at))
      }
      const open = async (at) => { if (G.n[at] && !G.n[at].open) await act(at, true) }
      const reach = async (at, want) => { await open(at); while (!G.n[want] && G.n[at + '|+']) { const left = G.n[at + '|+'].rest; await act(at + '|+', true); if (G.n[at + '|+'] && G.n[at + '|+'].rest === left) break } }
      const branchOf = (id) => { const q = id[0] === 'q' && M.reqOf(id); return q ? U.of(q) : 'q' }
      const unfold = async (id) => { const e = 'e:' + cut(id)[0]; await open(e); await reach(e + '|' + branchOf(id), id) }          // 피처 아래의 유저 스토리 · 예외 상황 · 기능 요구사항 하나까지
      /* 찾은 것을 그림에서 보인다 — 거기까지의 에픽 · 피처 · 유저 스토리를 차례로 펼치고 고른다. 되돌리기는 한 번에 */
      async function find(id) {
        const before = snap(), inner = trail.length && !G.n[id], seat = id[0] === 'o' && o.site ? o.site.seat(id) : ''          // 사이트에서 더한 기능은 그 피처를 펼쳐 찾는다
        if (inner) await out(0)          // 안에 들어가 있었으면 바깥 그림에서 찾는다. 되돌리면 들어가 있던 그림으로
        const n = hist.length
        ;['w', 'e', branchOf(id), 'own'].forEach((k) => hide.delete(k))
        if (id[0] !== 'w' && !G.n[id]) {
          await reachTo(seat || id)
          if (seat) { await open(seat); await reach(seat + '|o', id) }
        } else if (id[0] === 'w') await open(id)
        if (hist.length > n || inner) hist.splice(n, hist.length, before)
        if (!G.n[id]) { paint(); return false }
        G.sel = id; paint(); reveal([G.n[id]], G.n[G.n[id].up]); done(); note(name(G.n[id]) + ' — 관계도에서 펼쳐 골랐어요')
        if (deep() && $err.hidden) await told()
        return true
      }
      /* ── 안으로 들어가기 ── 들어오기 전의 그림 · 보던 자리 · 되돌리기 목록을 길에 두고, 고른 것에서 새로 시작한다 */
      const gone = () => Object.assign(new Error('이 항목을 지금 자료에서 찾을 수 없어요. 찾은 데까지의 그림은 계속 볼 수 있어요.'), { plain: true })
      const steps = () => { if (o.steps) o.steps(trail.filter((y) => y.f).length) }
      const step = (id) => ({ id, t: label(id).t, k: kindText(id) })
      const kindText = (id) => { const g = asGroup(id); if (g) return heads[id] || ''; const q = id[0] === 'q' && M.reqOf(id); return id === 'w:-' ? '' : kindName(q ? U.of(q) : id[0]) }
      /* 지금 그림에서 그것까지의 사이. 그림에 없으면 늘 속한 자리(에픽 → 피처 → 유저 스토리)로 */
      function between(id) {
        const out = []
        if (G.n[id]) { for (let y = G.n[G.n[id].up]; y && y.id !== G.root; y = G.n[y.up]) if (!y.g) out.unshift(y.id); return out }
        const g = asGroup(id), p = cut(id)[0], s = (id[0] === 'e' || id[0] === 'q') && x.by[p], e = s && x.groups.find((y) => y.specs.includes(s))
        if (g) out.push(...between(g.of), g.of)
        else { if (e) out.push('w:' + e.id); if (id[0] === 'q') out.push('e:' + p); if (id[0] === 'm' || id[0] === 'i') out.push('k:' + p) }
        const at = out.lastIndexOf(G.root), had = new Set(trail.map((y) => y.id))
        return out.slice(at + 1).filter((y) => !had.has(y))
      }
      const known = (id) => { const g = asGroup(id), k = (id || '')[0], p = cut(id || '')[0]; return g ? known(g.of) : k === 'e' ? !!x.by[p] : k === 'w' ? !!work(id) : k === 'q' ? !!M.reqOf(id) : k === 'o' ? !!(o.site && o.site.seat(id)) : 'kmi'.includes(k) ? M.cardOk(p) : 'pcftv'.includes(k) && !!p }
      /* 카드 · 영상 · 캡처는 자료를 읽어야 있는지 안다 — 수집기가 뺀 것은 이름을 적은 주소로도 열리지 않는다 */
      const has = async (id) => { const g = asGroup(id), of = g ? g.of : id; if (G && G.n[of]) return known(id); if ('kmi'.includes(of[0])) await M.cardsOf().catch(() => null); return known(id) && M.lives(of) }
      async function enter(id, quiet) {
        await calm()
        if (!G || id === G.root || (G.n[id] && (G.n[id].end || G.n[id].k === '+'))) return
        await run('들어가기', async () => {
          if (!(await has(id))) throw gone()
          const old = trail, was = G
          if (G.n[id]) G.sel = id          // 나왔을 때 들어갔던 것이 골라져 있게
          trail = trail.concat({ ...step(G.root), f: { s: JSON.stringify([G, M.scope ? scopes.indexOf(M.scope) : -1]), root: G.root, ops: G.ops, look: quiet ? null : [eyeNow(), zoom, $view.offsetWidth, $view.offsetHeight], hist } }, between(id).map(step))
          try { await start(id) } catch (e) { trail = old; G = was; throw e }
          hist = []
          if (quiet) return
          clear($err); $err.hidden = true; zoom = 1; steps(); paint(); middle(); done(); note(name(G.n[id]) + ' 안으로 들어왔어요'); await told()
        })
      }
      /* 길의 i 번째로 나온다. 들어온 적이 있는 자리면 그때 그림 그대로, 사이에 있던 것이면 그 앞의 그림에서 그것으로 들어간다 */
      async function out(i) {
        await calm()
        if (!trail[i]) { steps(); return false }
        let v = i
        while (!trail[v].f) v--
        const to = v === i ? '' : trail[i].id, f = trail[v].f, [g, sc] = JSON.parse(f.s)
        G = g; M.scope = scopes[sc] || null; hist = f.hist; trail = trail.slice(0, v); hinted = []
        if (to) { await enter(to); if (trail[v] && trail[v].f) trail[v].f.look = f.look; return true }          // 그 앞의 그림은 화면에 그리지 않았으므로 그때 보던 자리를 물려준다
        steps(); clear($err); $err.hidden = true
        const k = f.look
        if (k) zoom = k[1]
        paint()
        if (k) frame([k[0][0] + (k[2] - $view.offsetWidth) / 2 / zoom, k[0][1] + (k[3] - $view.offsetHeight) / 2 / zoom]); else { zoom = 1; paint(); middle(); show(G.sel) }
        done(); note(name(G.n[G.root]) + ' — 이전 그림으로 돌아왔어요'); told()
        return true
      }
      const show = (id) => { const N = G.n[id]; if (N && N.d && !(inView(N) && N.x + N.w / 2 < eyeNow()[0] + vw() / zoom && N.y + N.h / 2 < eyeNow()[1] + vh() / zoom)) frame(centred(mid(N))) }          // 주소로 열었을 때 고른 것이 보이게 — 움직이지 않고 바로
      /* 뒤로 가기 한 번 = 들어오기 한 번을 되돌린다 */
      const back = () => { for (let i = trail.length - 1; i >= 0; i--) if (trail[i].f) return out(i); return Promise.resolve(false) }
      let redo = null            // 주소로 열다가 바뀐 범위를 읽지 못했을 때 — 「다시 읽기」는 그 범위부터 다시
      async function center(id, afresh) {
        await run('처음으로', async () => {
          const b = G ? snap() : '', old = trail
          trail = []
          try { await start(id) } catch (e) { trail = old; throw e }
          if (afresh) { M.scope = null; hide.clear() }
          if (b) hist.push(b)
          redo = null; steps(); paint(); middle(); note(name(G.n[id]) + ' — 처음 그림이에요'); done(); await told()
        })
      }
      async function scopeOn(nameOf, report, look) {
        await run('범위', async () => {
          if (look) report = ((await o.doc('scopes')) || {})[nameOf]          // 고른 결과를 못 읽었던 자리에서 골랐으면 다시 읽고, 그래도 못 읽으면 멈춘다
          const s = await M.scopeOf(nameOf, report && report.tests ? tidy(report) : report), b = G ? snap() : '', old = M.scope, road = trail
          if (!s.changed.length) throw Object.assign(new Error('이 change가 고친 코드가 이후에 삭제되거나 바뀌어 그림을 시작할 곳이 없어요. 다른 change를 고르거나 바뀐 파일 목록을 입력해 주세요.'), { plain: true })   // 읽기 실패가 아니라 다시 읽어도 같다
          M.scope = s; trail = []
          try { await start('r:' + s.name) } catch (e) { M.scope = old; trail = road; throw e }
          if (s.bad) G.bad = G.bad || String(s.bad.message || s.bad)
          scopes.push(s); redo = null; steps()
          if (b) hist.push(b)
          paint(); middle(); note('바뀐 파일 ' + n0(s.changed.length) + '개와 이어진 것을 보여요'); done(); await told()
        })
      }

      /* ── 틀 ── */
      clear(box)
      const btn = (key, t, fn, x2) => el('button', { type: 'button', class: 'btn sm', 'data-sg-do': key, onclick: fn, ...x2 }, t)
      /* 좁은 화면에서는 그림만 남는 단추 — 이름은 읽어 주는 글과 도움말로 */
      const ICON = { undo: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', more: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', home: 'M4 11 12 4l8 7M6 10v10h12V10' }
      const icon = (k) => (svgIcon ? svgIcon(ICON[k]) : null)
      const ibtn = (key, t, fn, x2) => el('button', { type: 'button', class: 'btn sm sg-ib', 'data-sg-do': key, title: t, onclick: fn, ...x2 }, [icon(key), el('span', { class: 'sg-bt', text: t })])
      const $say = el('p', { class: 'at-sr', role: 'status', 'aria-live': 'polite', 'data-sg-say': '1' })
      const $err = el('div', { class: 'sg-err', hidden: true, 'data-sg-err': '1' })
      const picking = (y) => { menu(false); $pick.hidden = !y; $scope.setAttribute('aria-expanded', String(y)); if (y) picker(); else $scope.focus() }
      const $scope = btn('scope', '바뀐 범위 보기', () => picking($pick.hidden), { 'aria-expanded': 'false' })
      const $undo = ibtn('undo', '한 단계 되돌리기', undo), $pct = el('span', { class: 'num sg-pct' })
      const $lines = svg('svg', { class: 'sg-lines', 'aria-hidden': 'true' })
      const $world = el('div', { class: 'sg-world', role: 'tree', 'aria-label': '이어진 것을 펼치는 그림' })
      const $size = el('div', { class: 'sg-size' }, [$world])
      const $view = el('div', { class: 'sg-view', 'data-sg-view': '1' }, [$size])
      const $hints = Object.fromEntries(['side', 'up', 'down'].map((k) => [k, el('button', { type: 'button', class: 'btn sm sg-hint', 'data-sg-do': 'hint', 'data-sg-hint': k, hidden: true })]))
      const $stage = el('div', { class: 'sg-stage' }, [$view, ...Object.values($hints)])
      const $full = ibtn('full', '전체 화면', () => setFull(!live), { 'aria-pressed': 'false' })
      const $side = el('aside', { class: 'sg-side', 'data-sg-side': '1' })
      const $grow = btn('grow', '설명 키우기', () => { const y = $sg.classList.toggle('tallside'); $grow.textContent = y ? '설명 줄이기' : '설명 키우기'; $grow.setAttribute('aria-pressed', String(y)) }, { 'aria-pressed': 'false', class: 'btn sm sg-grow' })
      const $filter = el('div', { class: 'sg-filter' })
      const $pick = el('div', { class: 'sg-pick', hidden: true })
      $world.appendChild($lines)
      /* 지나온 길과 단추 한 줄. 좁으면 나머지 단추와 거르기를 「보기 설정」에 접어 두고, 펼치면 그림 위에 겹쳐 보인다 — 그림을 좁히지 않는다 */
      const $crumbs = el('nav', { class: 'sg-crumbs', 'aria-label': '지나온 길', 'data-sg-crumbs': '1' }), $title = el('div', { class: 'sg-title', 'data-sg-title': '1', hidden: true }), $hop = el('div', { class: 'sg-hop', 'data-sg-hop': '1', hidden: true })
      const $menu = el('div', { class: 'sg-menu', 'data-sg-menu': '1' }, [btn('first', '처음 그림으로', () => { menu(false); center(HOME, true) }), $scope,
        el('span', { class: 'sg-zoom' }, [btn('out', '−', () => zoomTo(zoom / 1.25), { 'aria-label': '작게' }), $pct, btn('in', '+', () => zoomTo(zoom * 1.25), { 'aria-label': '크게' }), btn('fit', '전체 맞추기', fit)]), $filter])
      const $more = ibtn('more', '보기 설정', () => menu(!$menu.classList.contains('open')), { 'aria-expanded': 'false' })
      function menu(y) { $menu.classList.toggle('open', y); $more.setAttribute('aria-expanded', String(y)); if (y) hop(false) }
      function hop(y) { $hop.hidden = !y; const b = $crumbs.querySelector('[data-sg-do="hop"]'); if (b) b.setAttribute('aria-expanded', String(y)); if (y) menu(false) }
      const shut = () => { const y = $menu.classList.contains('open') || !$hop.hidden; menu(false); hop(false); return y }          // 열려 있던 것을 닫았나
      const $sg = el('div', { class: 'sg', 'data-sg': '1' }, [
        el('div', { class: 'sg-bar' }, [$crumbs, $undo, $more, $menu, $full, $hop]), $title, $pick, $err, el('div', { class: 'sg-two' }, [$stage, $side]), $say])
      box.appendChild($sg)

      /* 바뀐 범위의 시작점 고르기 */
      async function picker() {
        let ready, miss = null
        try { ready = (await o.doc('scopes')) || {} } catch (e) { ready = {}; miss = e }       // 없으면 null, 읽지 못하면 오류 — 가른다
        clear($pick)
        const names = Object.keys(ready).filter((n) => ready[n] && Array.isArray(ready[n].changed)), rest = x.changes.filter((c) => c[4].length && !names.includes(c[0]))
        const sel = el('select', { id: 'sgChange' }, [el('option', { value: '', text: 'change 고르기' }), names.length ? el('optgroup', { label: '돌릴 테스트를 고른 change' }, names.map((n) => el('option', { value: n, text: n }))) : null,
          rest.length ? el('optgroup', { label: miss ? '돌릴 테스트를 고른 결과를 읽지 못한 change' : '테스트를 고른 결과 없는 change' }, rest.slice(0, 200).map((c) => el('option', { value: c[0], text: c[0] + (c[1] ? ' · ' + c[1] : '') }))) : null])
        const ta = el('textarea', { id: 'sgPaste', rows: '3', spellcheck: 'false', placeholder: 'server/lib/store.js' }), bad = el('p', { class: 'at-note bad', role: 'alert' })
        const close = () => picking(false)
        sel.addEventListener('change', () => { if (sel.value) { close(); scopeOn(sel.value, ready[sel.value], !!miss) } })
        add($pick, [el('div', null, [el('label', { for: 'sgChange', text: '병합된 change 고르기' }), sel,
          miss ? el('p', { class: 'at-note bad', role: 'alert', 'data-sg-noscope': '1', text: '돌릴 테스트를 고른 결과를 읽지 못했어요. ' + (miss.message || miss) + ' 「다시 읽기」를 눌러 주세요.' }) : null, miss ? btn('rescope', '다시 읽기', picker) : null]),
          el('div', null, [el('label', { for: 'sgPaste', text: '바뀐 파일 경로 또는 돌릴 테스트를 고른 결과(JSON)' }), ta, bad, btn('paste', '그림에 보기', () => { bad.textContent = ''; try { const r = readScope(ta.value); close(); scopeOn('붙여 넣은 범위', r) } catch (e) { bad.textContent = e.message } })])])
        sel.focus()
      }

      /* 지나온 길 — 바깥부터. 길면 가운데를 「…」로 줄이고, 누르면 모두 보인다 */
      function road() {
        const go = (y, i) => el('button', { type: 'button', class: 'sg-cr', 'data-sg-crumb': y.id, title: (y.k ? y.k + ' · ' : '') + y.t, onclick: () => { hop(false); out(i) } }, i ? y.t : [icon('home'), el('span', { text: y.t })])
        const N = G.n[G.root]
        add(clear($crumbs), el('ol', null, trail.length ? trail.map((y, i) => el('li', null, go(y, i))) : el('li', null, el('span', { class: 'sg-cr', 'aria-current': 'page' }, [icon('home'), el('span', { text: name(N) })]))))
        if (trail.length > 2) $crumbs.firstChild.insertBefore(el('li', { class: 'sg-mid', hidden: true }, btn('hop', '…', () => hop($hop.hidden), { 'aria-label': '생략된 항목 모두 보기', 'aria-expanded': 'false' })), $crumbs.firstChild.children[1])
        add(clear($hop), el('ol', null, trail.map((y, i) => el('li', { style: 'padding-left:' + Math.min(i, 6) * 12 + 'px' }, go(y, i)))))
        $hop.hidden = true
        $title.hidden = !trail.length
        if (trail.length) { const L = label(G.root), g = asGroup(G.root); add(clear($title), [unitOf(N) ? unitChip(unitOf(N)) : null, el('h4', { title: L.t, class: L.mono ? 'mono' : '' }, [L.key ? el('b', { class: 'mono', text: L.key + ' ' }) : null, L.t, g ? el('span', { class: 'num', text: ' ' + countOf(N) }) : null])]) }
        narrowRoad()
      }
      function narrowRoad() {
        const ol = $crumbs.firstChild
        if (!ol || !ol.clientWidth) return
        const li = [...ol.children], dots = li.find((n) => n.classList.contains('sg-mid'))
        if (!dots) return
        const mids = li.slice(2, -1); dots.hidden = true; mids.forEach((n) => { n.hidden = false }); ol.classList.add('wide')          // 이름이 잘리기 전의 너비로 잰다
        for (const n of mids) { if (ol.scrollWidth <= ol.clientWidth + 1) break; dots.hidden = false; n.hidden = true }
        ol.classList.remove('wide')
      }

      /* ── 그리기 ── */
      const els = new Map()
      const unitChip = (k) => (U.UNIT[k] ? U.chip(el, k) : el('span', { class: 'sg-s-k', text: kindName(k) }))
      const name = (N) => (N.g ? N.t : N.k === '+' ? '나머지' : label(N.id).t)
      function markOf(N) {
        const s = M.scope
        if (!s || N.g || N.k === '+' || N.k === 'n' || N.k === 'r' || N.k === 'x') return null
        const [p] = cut(N.id)
        if (N.k === 'v' && s.tests.has(p)) return ['run', '돌릴 테스트']
        if ('cfv'.includes(N.k) && s.files.has(p)) return ['chg', '바뀐 곳']
        if (N.k === 'q' ? s.reqs.has(N.id) : N.k === 'e' ? s.specs.some((y) => y.id === N.id) : N.k === 't' && s.tables.some((y) => y.id === N.id)) return ['hit', '영향 가능']
        return ['far', '']
      }
      const size = (N) => { if (N.k === 'k') { const l = M.media(N.id.slice(2)), n = (k) => l.filter((y) => y.k === k).length; return [n('m') ? '영상 ' + n('m') : '', n('i') ? '캡처 ' + n('i') : ''].filter(Boolean).join(' · ') } if (N.k === 'w') { const g = work(N.id); return g ? '피처 ' + n0(g.specs.length) + '개' : '' } if (N.k === 'e' && N.d && N.d <= G.lead) { const s = x.by[N.id.slice(2)]; const [k, l] = (s && U.split(s.reqs)[0]) || []; return k ? U.UNIT[k] + ' ' + n0(l.length) + '개' : '' } return '' }
      const siteMark = (N) => (o.site && !N.g && N.k !== '+' ? o.site.mark(N.id) : null)          // (v1.61) { t: 상자의 글, say: 읽어 주는 글, cls }
      const testMark = (N) => { const q = N.k === 'q' && M.reqOf(N.id); return !q ? '' : q.tlv === 'fact' ? '테스트 ' + q.tests + '개' : q.tlv === 'ai' ? '테스트는 AI 추정뿐' : q.tlv === 'change' ? '테스트는 change만 같음' : '테스트 못 찾음' }
      function face(N) {
        if (N.g) return [el('b', { text: N.t }), el('span', { class: 'num', text: countOf(N) }), el('i', { class: 'sg-fold', 'aria-hidden': 'true', text: N.open ? '−' : '+' })]
        if (N.k === 'z') return [el('span', { class: 'sg-n-t', text: label(N.id).t })]
        if (N.k === '+') return [el('span', { text: '더 보기 · 나머지 ' + n0(N.rest) + '개' })]
        const L = label(N.id), m = markOf(N), v = siteMark(N), under = N.d ? N.short || '' : L.s, tm = testMark(N) || size(N)
        const y = (N.k === 'm' || N.k === 'i') && M.mediaOf(N.id)
        /* 상자의 윗줄 — 단위 · 근거 · 바뀐 범위 · 수. 표시를 더할 때는 이 차례에 하나를 넣는다 */
        const marks = [unitOf(N) ? el('span', { class: 'sg-k ut ut-' + unitOf(N), 'data-ut': unitOf(N), text: kindName(unitOf(N)) }) : null, N.lv in LV && N.lv !== 'fact' ? el('span', { class: 'sg-lv ' + N.lv, text: LV[N.lv] }) : null, m && m[1] ? el('span', { class: 'sg-m', text: m[1] }) : null, v ? el('span', { class: 'sg-sv ' + v.cls, 'data-sv': v.t, text: v.t }) : null, tm ? el('span', { class: 'sg-tm' + (/못 찾음/.test(tm) ? ' none' : ''), text: tm }) : null]
        return [y && o.media ? el('span', { class: 'sg-n-pic' + (N.k === 'm' ? ' v' : '') }, thumb(y)) : null, el('span', { class: 'sg-n-k' }, marks),
          el('span', { class: 'sg-n-t' + (L.mono ? ' mono' : '') }, [L.key ? el('b', { class: 'mono', text: L.key + ' ' }) : null, L.t]), under ? el('span', { class: 'sg-n-w', text: under }) : null, N.end || !N.d ? null : el('i', { class: 'sg-fold', 'aria-hidden': 'true', text: N.open ? '−' : '+' })]
      }
      function said(N) {      // 읽어 주는 글 — 선의 모양을 볼 수 없는 사람도 까닭과 확실한 정도를 안다
        if (N.g) return N.t + ' ' + countOf(N)
        if (N.k === '+') return '더 보기, 나머지 ' + n0(N.rest) + '개'
        if (N.k === 'x') { const n = drawn.get(N.id), p = n && n.n.querySelector('[data-sd-boxes]'); return label(N.id).s + '의 ' + label(N.id).t + ' 그림, ' + (p ? '상자 ' + p.dataset.sdBoxes + '개. Enter나 Tab 키를 누르면 그림 안의 상자로 이동해요.' : '찾은 것 없음') }
        const L = label(N.id), m = markOf(N)
        return [(unitOf(N) ? kindName(unitOf(N)) + ' ' : '') + (L.key ? L.key + ' ' : '') + L.t, N.d ? N.short : '가운데', N.lv in LV ? LV[N.lv] : N.lv === 'none' ? '찾지 못함' : '', m && m[1], (siteMark(N) || {}).say, testMark(N), size(N)].filter(Boolean).join(', ')
      }
      const order = () => { const out = [], walk = (id) => own(id).sort((a, b) => a.y - b.y).forEach((N) => { if (!hidden(N)) { out.push(N); walk(N.id) } }); out.push(G.n[G.root]); const top = own(G.root).sort((a, b) => b.side - a.side || a.y - b.y); top.forEach((N) => { if (!hidden(N)) { out.push(N); walk(N.id) } }); return out }
      function paint(fresh = [], pin) {
        const all = Object.values(G.n).filter((N) => !hidden(N)), seen = new Set(), list = order(), pad = dims().pad
        tight = [Math.min(...all.map((N) => N.x)) - pad, Math.min(...all.map((N) => N.y)) - pad, Math.max(...all.map((N) => N.x + N.w)) + pad, Math.max(...all.map((N) => N.y + N.h)) + pad]
        list.forEach((N, i) => {
          seen.add(N.id)
          let n = els.get(N.id)
          if (!n) {
            n = el('div', { role: 'treeitem', 'data-sg-n': N.id })
            n.addEventListener('click', (e) => { const M2 = G.n[N.id]; if (!M2) return; if (M2.k === 'x') { if (M2.v.at) { M2.v.at = null; refresh(M2) } select(N.id); saveState(); return } const fold = e.target.closest('.sg-fold'), was = G.sel === N.id; if (!M2.end && (M2.k === '+' || fold || !M2.open || was)) { select(N.id); act(N.id).then(done) } else { select(N.id); saveState() } })
            els.set(N.id, n); $world.appendChild(n)
          }
          const m = markOf(N), v = siteMark(N), can = !N.end && N.k !== '+' && N.d > 0
          n.className = 'sg-n k-' + (N.g ? 'g' : N.k === '+' ? 'more' : N.k) + ' ' + (N.lv || 'own') + (N.d ? '' : ' root' + (trail.length ? ' in' : '')) + (N.d && !N.g && N.k !== '+' && !N.short ? ' tall' : '') + (m ? ' m-' + m[0] : '') + (v ? ' v-' + v.cls : '') + (G.sel === N.id ? ' on' : '') + (fresh.includes(N.id) ? ' new' : '')
          n.style.cssText = `left:${N.x}px;top:${N.y}px;width:${N.w}px;height:${N.h}px`
          n.tabIndex = G.sel === N.id ? 0 : -1
          n.setAttribute('aria-level', N.d + 1); n.setAttribute('aria-selected', String(G.sel === N.id)); n.setAttribute('aria-label', said(N))
          n.setAttribute('aria-posinset', i + 1); n.setAttribute('aria-setsize', list.length)
          if (can) n.setAttribute('aria-expanded', String(!!N.open)); else n.removeAttribute('aria-expanded')
          n.title = N.g || N.k === '+' || N.k === 'x' ? '' : label(N.id).t + (N.why && N.why.length ? '\n' + N.why.join('\n') : '')
          if (N.k === 'x') { const c = canvas(N); if (n.firstChild !== c) add(clear(n), c) } else if (!((N.k === 'm' || N.k === 'i') && n.firstChild)) add(clear(n), face(N))          // 그림은 다시 받지 않는다
        })
        els.forEach((n, id) => { if (!seen.has(id)) { n.remove(); els.delete(id) } })
        drawn.forEach((_, id) => { if (!G.n[id]) drawn.delete(id) })
        lines(all)
        $undo.disabled = !hist.length
        $view.dataset.sgCount = all.length
        hinted = []; found()
        filters(); road(); side()
        hold(pin)
      }
      /* 이미 그림에 있는 것으로 가는 선 — 세로줄 사이의 틈과 상자 사이의 빈 줄로만 지나, 상자 뒤로 숨지 않는다 */
      function around(all, A, B) {
        const ac = A.x + A.w / 2, bc = B.x + B.w / 2, r = bc >= ac ? 1 : -1, ax = r > 0 ? A.x + A.w : A.x, bx = r > 0 ? B.x : B.x + B.w, ay = A.y + A.h / 2, by = B.y + B.h / 2
        const step = thin ? 9 : 13, ga = ax + r * step, gb = bx - r * step, lo = Math.min(ga, gb), hi = Math.max(ga, gb), mid = all.filter((N) => N !== A && N !== B && N.x < hi && N.x + N.w > lo)
        const clean = (y) => mid.every((N) => y < N.y - 2 || y > N.y + N.h + 2), way = [by, ay].concat(mid.flatMap((N) => [N.y - 4, N.y + N.h + 4])).filter(clean).sort((a, b) => Math.abs(a - ay) + Math.abs(a - by) - Math.abs(b - ay) - Math.abs(b - by))[0]
        const pts = [[ax, ay], [ga, ay], [ga, way], [gb, way], [gb, by], [bx, by]].filter((p, i, l) => !i || p[0] !== l[i - 1][0] || p[1] !== l[i - 1][1])
        return pts.map((p, i) => {
          if (!i || i === pts.length - 1) return (i ? 'L' : 'M') + p[0] + ' ' + p[1]
          const q = (o) => { const d = Math.hypot(o[0] - p[0], o[1] - p[1]), k = Math.min(7, d / 2) / d; return (p[0] + (o[0] - p[0]) * k) + ' ' + (p[1] + (o[1] - p[1]) * k) }
          return 'L' + q(pts[i - 1]) + 'Q' + p[0] + ' ' + p[1] + ' ' + q(pts[i + 1])
        }).join('')
      }
      function lines(all) {
        clear($lines)
        const has = new Set(all.map((N) => N.id)), P = (a, b, r) => { const m = Math.max(24, Math.abs(b[0] - a[0]) / 2) * r; return `M${a[0]} ${a[1]}C${a[0] + m} ${a[1]} ${b[0] - m} ${b[1]} ${b[0]} ${b[1]}` }
        const draw = (d, cls, data) => $lines.appendChild(svg('path', { d, class: 'sg-l ' + cls, ...data }))
        all.forEach((N) => {
          const U = G.n[N.up]
          if (!U || !has.has(U.id)) return
          const r = N.side || 1, b = [r > 0 ? N.x : N.x + N.w, N.k === 'x' && U.g ? U.y + U.h / 2 : N.y + N.h / 2]
          if (N.k === 'x' && !U.d) { draw(`M${thin ? 20 : 0} ${U.y + U.h}V${N.y}`, 'own', { 'data-sg-l': N.id }); return }
          if (thin && !U.d) { const X = 8; draw(`M${X} ${U.y + U.h}V${b[1]}H${b[0]}`, 'own', { 'data-sg-l': N.id }); return }
          draw(P([r > 0 ? U.x + U.w : U.x, U.y + U.h / 2], b, r), N.g || N.k === '+' ? 'own' : N.lv, { 'data-sg-l': N.id })
        })
        G.cross.forEach((c) => {
          const A = G.n[c.from], B = G.n[c.to]
          if (!A || !B || !has.has(A.id) || !has.has(B.id) || hide.has(c.lv)) return
          draw(around(all, A, B), c.lv + ' cross' + (G.sel === B.id || G.sel === A.id || G.sel === A.up ? ' on' : ''), { 'data-sg-cross': c.from + ' ' + c.to })
        })
      }
      /* 감추기 — 종류와 근거. 자리는 그대로 두어 다시 보이면 제자리에 나온다 */
      function filters() {
        const all = Object.values(G.n), up = all.some((N) => N.k === 'w' && N.d > G.lead) || hide.has('w'), has = new Set(U.split(x.specs.flatMap((s) => s.reqs)).map((y) => y[0]))          // 줄기가 되는 에픽은 감추면 그림이 다 사라지므로, 곁에 이어진 에픽이 있을 때만 고르게 한다
        const card = x.changes.length > 0, show = SHOW.filter(([k]) => (k === 'k' ? card : k === 'm' || k === 'i' ? card && (!!M.cards || hide.has(k)) : k === 'w' ? up : k === 'ec' || k === 'fr' ? has.has(k) : true))
        $filter.hidden = !deep() && !hide.size          // 에픽과 피처만 보일 때는 감출 종류도 선의 구분도 없다
        const chip = (k, t, cls) => el('button', { type: 'button', class: 'lv-chip sg-c ' + (cls || ''), 'aria-pressed': String(!hide.has(k)), 'data-sg-show': k, onclick: () => { if (hide.has(k)) hide.delete(k); else hide.add(k); if (hidden(G.n[G.sel] || {})) G.sel = G.root; paint(); if (!Object.values(G.n).some((N) => !hidden(N) && inView(N))) reveal([G.n[G.sel]]); saveState(); const y = $filter.querySelector(`[data-sg-show="${k}"]`); if (y) y.focus() } }, [cls ? el('i', { class: 'sg-key ' + cls, 'aria-hidden': 'true' }) : null, t])
        add(clear($filter), [el('div', { class: 'lv-chips', role: 'group', 'aria-label': '보일 종류' }, show.map(([k, t]) => chip(k, t))), el('div', { class: 'lv-chips', role: 'group', 'aria-label': '선의 뜻과 보일 근거' }, Object.keys(LV).map((k) => chip(k, LV[k], k)))])
      }
      /* 고른 것 — 왜 이어졌는지 · 갈 곳 */
      function side() {
        /* 그림 안의 상자를 골랐으면 그 코드나 테이블을 이 그림에 딸린 것처럼 설명한다 */
        const own0 = G.n[G.sel] || G.n[G.root], at = own0.k === 'x' && own0.v && own0.v.at, N = at ? { id: at.id, k: at.id[0], up: own0.id, d: own0.d + 1, lv: at.lv, why: at.why || [], short: '', seen: at } : own0, kids = [], s = M.scope
        const can = N.d > 0 && !N.end && N.k !== '+', acts = can ? el('div', { class: 'sg-to sg-go' }, [N.k !== 'n' ? btn('enter', '안으로 들어가기', () => enter(N.id), { class: 'btn sm primary' }) : null, N.seen ? null : btn('fold', N.open ? '접기' : '펼치기', () => act(N.id).then(done))]) : null
        if ($side.dataset.sgOf === N.id && $side.querySelector('iframe')) {          // 틀어 둔 영상이 끊기지 않게 단추 줄만 맞춘다 — 안으로 들어가 제목이 되면 단추가 없어진다
          const was = $side.querySelector('.sg-go'), on = was && was.contains(document.activeElement) && document.activeElement.dataset.sgDo
          if (!was ? !!acts : !acts || was.textContent !== acts.textContent) {
            if (!was) $side.querySelector('h4').after(acts); else if (acts) was.replaceWith(acts); else was.remove()
            if (on) { const y = acts && acts.querySelector(`[data-sg-do="${on}"]`); if (y) y.focus(); else focusSel() }
          }
          return
        }
        $side.dataset.sgOf = N.id; $side.dataset.sgKind = N.g ? 'g' : N.k
        const left = (g) => (g === 'k' && M.cards && M.cards.left ? el('p', { class: 'faint small', 'data-sg-left': M.cards.left, text: '이 저장소의 카드를 모두 담을 수 없어 오래된 카드 ' + n0(M.cards.left) + '개는 관계도에 나오지 않아요. 이 갈래에도 나오지 않은 카드가 있을 수 있어요.' }) : null)
        if (N.k === 'x') {
          const L = label(N.id)
          kids.push(el('p', { class: 'ut-line' }, el('span', { class: 'sg-s-k', text: L.s })), el('h4', { text: L.t }), el('div', { class: 'sg-to sg-go' }, [N.up !== G.root ? btn('enter', '안으로 들어가기', () => enter(N.up), { class: 'btn sm primary' }) : null, G.n[N.up] && G.n[N.up].g ? btn('fold', '접기', () => act(N.up).then(done)) : null]), el('p', { class: 'small', 'data-sg-tell': '1', text: TELL[L.t] }), el('p', { class: 'small', text: '상자를 누르면 그 코드나 테이블의 설명이 여기에 나와요.' + (N.up !== G.root ? ' 안으로 들어가면 그림을 더 크게 보고, 상자도 더 많이 볼 수 있어요.' : '') }), el('ul', { class: 'sd-notes', 'data-sd-notes': '1' }, (canvas(N).notes || []).map((t) => el('li', { class: 'faint small', text: t }))))
        } else if (N.k === 'z') {
          const L = label(N.id)
          kids.push(el('p', { class: 'ut-line' }, el('span', { class: 'sg-s-k', text: L.s })), el('h4', { text: L.t + ' ' + countOf(N) }), TELL[L.t] ? el('p', { class: 'small', 'data-sg-tell': '1', text: TELL[L.t] }) : null, left(asGroup(N.id).g))
        } else if (N.g || N.k === '+') {
          const over = G.n[N.up], U = G.n[N.g ? N.up : upOf(N)]
          const what = N.g ? N.t : over.g ? over.t : kindName(own(U.id).filter((y) => y.k !== '+').map(unitOf)[0])
          kids.push(el('p', { class: 'ut-line' }, [unitOf(U) ? unitChip(unitOf(U)) : null, el('span', { class: 'sg-s-k', text: name(U) })]), el('h4', { text: N.g ? what + ' ' + countOf(N) : '나머지 ' + what + ' ' + n0(N.rest) + '개' }), acts, TELL[what] ? el('p', { class: 'small', 'data-sg-tell': '1', text: TELL[what] }) : null, left(N.g), el('p', { class: 'faint small', text: '누르면 이어진 것이 펼쳐지고, 펼친 것을 다시 누르면 접혀요.' }))
        } else {
          const L = label(N.id), [p, n] = cut(N.id), owner = G.n[upOf(N)], why = []
          if (owner && N.k !== 'n' && N.why.length) why.push([name(owner), N.lv, N.why])
          G.cross.filter((c) => c.to === N.id).forEach((c) => { const g = G.n[c.from]; if (g && c.why.length) why.push([name(G.n[g.up]), c.lv, c.why]) })
          const un = unitOf(N)
          if (un || L.key) kids.push(el('p', { class: 'ut-line' }, [un ? unitChip(un) : null, L.key ? el('span', { class: 'sg-s-k mono', text: L.key }) : null]))
          kids.push(el('h4', { class: L.mono ? 'mono' : '', text: L.t }), L.s && L.s !== L.t ? el('p', { class: 'faint small mono', text: L.s }) : null, acts)
          if (N.seen && N.seen.has && N.seen.has.length) kids.push(el('div', { 'data-sd-has': N.seen.has.length }, [el('h5', { text: (N.k === 'c' ? '메서드 ' : '고른 피처나 에픽과 이어진 함수 ') + n0(N.seen.has.length) + '개' }), el('ul', { class: 'sd-has' }, N.seen.has.slice(0, 60).map(([id, t, l, lv]) => el('li', null, el('button', { type: 'button', 'data-sd-to': id, title: '이 함수를 중심으로 관계도 보기', onclick: () => enter(id) }, [el('span', { class: 'mono', text: t }), el('em', { text: (LV[lv] && lv !== 'fact' ? LV[lv] + ' · ' : '') + (l ? n0(l) + '줄' : '') })]))))]))
          if (N.k === 'k') kids.push(cardBox(p))
          if (N.k === 'm' || N.k === 'i') { const y = M.mediaOf(N.id); kids.push(y && o.media ? mediaBox(y) : el('p', { class: 'small', text: '이 결과물은 지금 목록에 없어요. 새 결과물로 바뀌었을 수 있으니 목록을 확인해 주세요.' })) }
          if (N.k === 't' && o.inline) kids.push(later('table', N.id, () => o.inline.table(p, (t) => pickIn('t:' + t))))
          if ('cfv'.includes(N.k) && p && o.inline) kids.push(later('code', N.id, () => o.inline.code(p, n, (N.seen && N.seen.line) || (x.code.find((c) => c[0] === p && c[1] === n) || [])[2] || 0)))
          if ('pwe'.includes(N.k) && o.about) kids.push(el('div', { class: 'sg-about', 'data-sg-about': N.k }, o.about(N.id)))
          if (o.site) kids.push(o.site.box(N.id))
          if (N.k === 'q') { const q = M.reqOf(N.id); if (q.scns.length) kids.push(el('p', { class: 'ut-line small', 'data-sg-crit': q.scns.length }, [unitChip('s'), n0(q.scns.length) + '개'])); kids.push(el('p', { class: 'small', 'data-sg-cover': q.tlv, text: q.tlv === 'none' ? '이어진 테스트를 찾지 못했어요. 테스트가 없다는 뜻은 아니에요.' : '테스트: ' + testMark(N).replace(/^테스트는? ?/, '') })) }
          if (N.k === 'n') kids.push(el('p', { class: 'small', text: N.why.join(' ') }))
          const others = !N.d && !'kmi'.includes(N.k) && own(N.id).filter((y) => y.g !== 'w' && !(y.g in DRAW)), alone = others && !others.length
          if (alone) kids.push(el('p', { class: 'small', 'data-sg-alone': '1', text: (own(N.id).some((y) => y.g === 'w') ? '속한 에픽 말고는 ' : '') + '이어진 것을 찾지 못했어요. 관계가 없다는 뜻은 아니에요. 스펙 글에 다른 피처나 테이블 이름을 적거나, 테스트에 유저 스토리의 번호를 적어 주세요. 다음 자동 갱신 때 이어져요.' }))
          if (N.k === 'r') kids.push(scopeSays(s))
          if (why.length) kids.push(el('div', { class: 'sg-why', 'data-sg-why': '1' }, [el('h5', { text: '왜 이어졌나요?' }), el('ul', null, why.map(([who, lv, list]) => el('li', null, [el('span', { class: 'sg-who' }, [el('i', { class: 'sg-key ' + lv, 'aria-hidden': 'true' }), who + (lv in LV ? ' · ' + LV[lv] : '')]), ...list.map((t) => el('span', { class: 'small', text: t }))])))]))
          const to = []
          const line = 'cv'.includes(N.k) && n ? (N.seen && N.seen.line) || (x.code.find((c) => c[0] === p && c[1] === n) || [])[2] : 0, url = N.k === 'e' || 'cfv'.includes(N.k) ? o.gh(p, line) : ''
          if (N.k === 'k' && o.card) { const c = o.card(p); if (c && c.open) to.push(btn('card', '카드 자세히 보기', c.open)); else if (c && c.href) to.push(el('a', { class: 'btn sm', href: c.href, target: '_blank', rel: 'noopener', 'data-sg-do': 'card' }, 'GitHub 에서 기록 보기')) }
          if (N.k === 'm' || N.k === 'i') to.push(btn('tocard', '그림에서 카드 보기', () => pickIn('k:' + p)))
          if (N.k === 'e') to.unshift(btn('text', (x.by[p] || { reqs: [] }).reqs.length ? U.split(x.by[p].reqs).map(([k]) => U.UNIT[k])[0] + ' · 스펙 원문 보기' : '스펙 원문 보기', () => o.go({ t: 'e', id: p })))
          if (N.k === 'w') to.push(btn('text', '목록으로 보기', () => o.go({ t: 'g', id: N.id.slice(2) })))
          if (N.k === 'q') to.push(btn('text', U.UNIT[unitOf(N)] + ' 보기', () => o.go({ t: 'q', id: p + '#' + n })))
          if ('cfv'.includes(N.k) && p) to.push(btn('place', '아키텍처에서 보기', () => o.toAtlas('map', N.k === 'c' && line ? { t: 's', id: p + '#' + n + '#' + line } : { t: 'f', id: p })))
          if (N.k === 't') to.push(btn('place', 'ERD에서 보기', () => o.toAtlas('erd', { t: 't', id: p })))
          if (url) to.push(el('a', { class: 'btn sm', href: url, target: '_blank', rel: 'noopener', 'data-sg-do': 'gh' }, 'GitHub 에서 보기'))
          if (to.length) kids.push(el('div', { class: 'sg-to' }, to))
        }
        add(clear($side), [$grow, ...kids])
        $side.scrollTop = 0
      }
      /* 곁에서 바로 보기 — 읽는 동안 자리를 두고, 그 사이에 다른 것을 고르면 버린다 */
      const kept = new Map()
      function later(what, id, fn) {
        const box = el('div', { class: 'sg-in', 'data-sg-in': what }), put = (n) => { add(clear(box), n) }
        if (kept.has(id)) { put(kept.get(id)); return box }
        const go = () => { put(el('p', { class: 'faint small', role: 'status', text: '읽는 중…' })); fn().then((n) => { kept.set(id, n); if (kept.size > 20) kept.delete(kept.keys().next().value); put(n) }, (e) => put([el('p', { class: 'small bad', role: 'alert', text: '자료를 읽지 못했어요. ' + ((e && e.message) || e) + ' 「다시 읽기」를 눌러 주세요.' }), btn('inagain', '다시 읽기', go)])) }
        go()
        return box
      }
      /* 곁의 설명에서 이어진 것을 누름 — 그림에 있으면 그것을 고르고, 없으면 그것으로 들어간다 */
      function pickIn(id) { const N = G.n[id]; if (N && !hidden(N)) { select(id); reveal([N]); saveState(); return Promise.resolve() } return enter(id) }

      /* ── 카드 · 영상 · 캡처 ── */
      const OPEN = { yt: '유튜브에서 열기', drive: '드라이브에서 열기' }
      const thumb = (y, big) => el('img', { src: o.media.thumb(y, big), alt: '', loading: 'lazy', decoding: 'async', draggable: 'false', referrerpolicy: y.src === 'yt' ? null : 'no-referrer', onerror: (e) => { const n = e.currentTarget.parentNode; if (n) n.classList.add('broken') } })
      const openLink = (y) => el('a', { class: 'btn sm', href: o.media.page(y), target: '_blank', rel: 'noopener noreferrer', 'data-sg-do': 'media' }, OPEN[y.src])
      const picLink = (y, kids, cls) => el('a', { class: cls, href: o.media.page(y), target: '_blank', rel: 'noopener noreferrer', title: y.t + ' — 크게 보기', 'data-pic': y.fid, 'data-pic-name': y.t, 'aria-haspopup': 'dialog', 'data-sg-media': y.id }, kids)
      const small = (y) => [thumb(y), el('span', { text: y.t })]
      function cardBox(nameOf) {
        const c = M.cards && M.cards.cards[nameOf], l = o.media ? M.media(nameOf) : [], i = M.change(nameOf), vids = l.filter((y) => y.k === 'm'), pics = l.filter((y) => y.k === 'i'), when = (c && c.d) || (i >= 0 && x.changes[i][1]) || ''
        return el('div', { class: 'sg-card', 'data-sg-card': nameOf }, [when ? el('p', { class: 'faint small', text: '병합 ' + when }) : null, c && c.s ? el('p', { class: 'small', 'data-sg-sum': '1', text: c.s }) : null,
          vids.length ? el('div', { class: 'sg-strip' }, vids.map((y) => el('button', { type: 'button', class: 'sg-pic v', 'data-sg-media': y.id, title: y.t, onclick: (e) => seeMedia(y, e.currentTarget) }, small(y)))) : null,
          pics.length ? el('div', { class: 'sg-strip', 'data-pics': 'sg:' + nameOf }, pics.map((y) => picLink(y, small(y), 'sg-pic'))) : null,
          !l.length ? el('p', { class: 'faint small', 'data-sg-nomedia': '1', text: '이 카드에는 보여줄 영상이나 캡처가 없어요.' }) : null,
          c && c.more ? el('p', { class: 'faint small', text: '여기서는 카드 하나당 영상 4개, 캡처 8개까지만 보여요. 나머지 ' + n0(c.more) + '개는 카드에서 볼 수 있어요.' }) : null])
      }
      /* 카드에서 영상을 누름 — 그 자리에서 튼다 */
      function seeMedia(y, at) { const box = at.closest('[data-sg-card]'), old = box.querySelector('.sg-media'), now = mediaBox(y, true); if (old) old.replaceWith(now); else box.insertBefore(now, box.querySelector('.sg-strip')); now.scrollIntoView({ block: 'nearest' }) }
      const WHY = { login: '구글 로그인 유지 시간이 지나 드라이브 영상을 불러오지 못했어요.', denied: '이 영상을 볼 권한이 없거나 영상이 없어요.', none: '드라이브 영상을 불러오지 못했어요. 볼 권한이 없거나, 브라우저가 구글 드라이브의 쿠키를 막았을 수 있어요. 권한과 쿠키 설정을 확인해 주세요.', frame: '이 화면에서는 드라이브 영상을 바로 틀 수 없어요.' }
      function mediaBox(y, play) {
        const box = el('div', { class: 'sg-media', 'data-sg-player': y.id })
        if (y.k === 'i') {
          const rest = M.media(y.card).filter((z) => z.k === 'i' && z.id !== y.id), bad = el('p', { class: 'small', hidden: true, 'data-sg-why-media': 'pic', text: '캡처를 불러오지 못했어요. 드라이브에 로그인했는지, 볼 권한이 있는지 확인해 주세요.' }), img = thumb(y, true)
          img.addEventListener('error', () => { bad.hidden = false })
          add(box, [el('div', { class: 'sg-shots', 'data-pics': 'sg:' + y.card }, [picLink(y, img, 'sg-big'), rest.length ? el('div', { class: 'sg-strip' }, rest.map((z) => picLink(z, small(z), 'sg-pic'))) : null]), bad, openLink(y)])
          return box
        }
        const say = el('p', { class: 'small', hidden: true, 'data-sg-why-media': '' }), tell = (k, t) => { say.textContent = (t || WHY[k]) + ' 「' + OPEN[y.src] + '」를 눌러 주세요.'; say.hidden = false; say.dataset.sgWhyMedia = k }
        const screen = el('div', { class: 'sg-screen' })
        const start = () => {
          const f = el('iframe', { title: y.t, allow: 'autoplay; fullscreen; encrypted-media; picture-in-picture', allowfullscreen: 'true', referrerpolicy: 'strict-origin-when-cross-origin' })
          /* 끼운 화면(AI CTO)의 규칙이 드라이브를 막으면 빈 네모 대신 까닭을 */
          const no = (e) => { if (!/^(frame|child|default)-src/.test(e.effectiveDirective || e.violatedDirective || '') || !f.src.startsWith(String(e.blockedURI).slice(0, 16))) return; poster(); tell('frame') }
          document.addEventListener('securitypolicyviolation', no); setTimeout(() => document.removeEventListener('securitypolicyviolation', no), 4000)
          f.src = o.media.embed(y); add(clear(screen), f)
          if (y.src === 'drive') tell('maybe', '영상이 나오지 않으면 드라이브에 로그인하지 않았거나, 볼 권한이 없거나, 브라우저가 쿠키를 막았을 수 있어요.')
        }
        function poster() {
          const img = thumb(y, true)
          add(clear(screen), el('button', { type: 'button', class: 'sg-play', 'data-sg-do': 'play', 'aria-label': y.t + ' 재생', onclick: start }, [img, el('i', { 'aria-hidden': 'true' })]))
          if (y.src === 'drive') img.addEventListener('error', () => { Promise.resolve(o.media.why ? o.media.why(y) : 'none').then((k) => { if (say.hidden) tell(WHY[k] ? k : 'none') }) })
        }
        poster(); if (play) start()
        add(box, [screen, play ? el('p', { class: 'small', text: y.t }) : null, say, openLink(y)])
        return box
      }
      function scopeSays(s) {
        const r = s.report
        return el('div', { class: 'small', 'data-sg-scope': s.name }, [el('p', { text: '바뀐 파일 ' + n0(s.changed.length) + '개 · 이어진 피처 ' + n0(s.specs.length) + '개 · 이어진 테이블 ' + n0(s.tables.length) + '개' }),
          r ? el('p', null, el('b', { text: '돌릴 테스트 ' + n0(r.selected) + '개' + (r.all ? ' / 전체 ' + n0(r.all) + '개' : '') })) : el('p', { text: '돌릴 테스트를 고른 결과가 아직 없어요. 피처와 이어진 테스트는 피처를 펼쳐 확인해 주세요.' }),
          r && r.widened.length ? el('div', null, [el('h5', { text: '테스트를 더 고른 까닭' }), el('ul', null, r.widened.slice(0, 6).map((w) => el('li', null, [el('span', { class: 'mono', text: base(String(w.file || '')) }), ' ' + wordy(w.why) + ' · 테스트 ' + n0(w.tests) + '개'])))]) : null,
          r && r.unmatched.length ? el('div', null, [el('h5', { text: '이어진 테스트를 못 찾은 파일' }), el('ul', null, r.unmatched.slice(0, 6).map((w) => el('li', null, [el('span', { class: 'mono', text: base(String(w.file || '')) }), ' ' + wordy(w.why)])))]) : null])
      }

      /* ── 보는 자리 ── */
      /* 그림의 자리(world)는 그대로 두고, 그림 상자의 왼쪽 위에 올 자리(eye)만 바꾼다. 스크롤할 수 있는 넓이는 그림과 지금 보는 자리를 함께 덮게 잡아,
         그림의 맨 위나 맨 왼쪽이라 스크롤할 여유가 없어도 보던 자리를 지킨다 */
      let off = [0, 0], tight = [0, 0, 0, 0], last = [0, 0, 0, 0]          // off: 스크롤 0 에 놓인 자리 · tight: 보이는 것을 모두 덮는 네모 · last: 마지막 [eye, 상자의 크기]
      const vw = () => $view.clientWidth, vh = () => $view.clientHeight
      const eyeNow = () => [off[0] + $view.scrollLeft / zoom, off[1] + $view.scrollTop / zoom]
      /* 창의 한 점 → 그림 상자 안의 점. 끼운 화면이 글자 크기를 키웠으면(body 의 zoom) 창의 값과 상자의 값이 다르다 */
      const inside = (x, y) => { const r = $view.getBoundingClientRect(), k = r.width / $view.offsetWidth || 1; return [(x - r.left) / k - $view.clientLeft, (y - r.top) / k - $view.clientTop] }
      const move = () => { $world.style.transform = `translate(${-off[0] * zoom}px, ${-off[1] * zoom}px) scale(${zoom})` }
      function frame(at) {
        off = [Math.min(tight[0], at[0]), Math.min(tight[1], at[1])]
        const w = Math.max(tight[2], at[0] + vw() / zoom) - off[0], h = Math.max(tight[3], at[1] + vh() / zoom) - off[1]
        $size.style.width = Math.ceil(w * zoom - 0.01) + 'px'; $size.style.height = Math.ceil(h * zoom - 0.01) + 'px'; $pct.textContent = Math.round(zoom * 100) + '%'
        move()
        $view.scrollLeft = (at[0] - off[0]) * zoom; $view.scrollTop = (at[1] - off[1]) * zoom
        off = [at[0] - $view.scrollLeft / zoom, at[1] - $view.scrollTop / zoom]; move()          // 브라우저가 스크롤을 1px 단위로 맞춘 나머지까지 없앤다
        last = [at[0], at[1], $view.offsetWidth, $view.offsetHeight]; found()
      }
      const spot = (id) => { const n = els.get(id), r = n && n.getBoundingClientRect(); return r ? { id, x: r.left, y: r.top } : null }          // 지금 창의 어디에 있나
      function hold(pin) { const N = pin && G.n[pin.id]; if (!N || hidden(N)) { frame(eyeNow()); return } const m = inside(pin.x, pin.y); frame([N.x - m[0] / zoom, N.y - m[1] / zoom]) }
      const inView = (N) => { if (!N) return false; const e = eyeNow(); return N.x < e[0] + vw() / zoom && N.x + N.w > e[0] && N.y < e[1] + vh() / zoom && N.y + N.h > e[1] }
      /* 그림이 화면 밖으로 다 나가지 않게 — keep 만큼은 남긴다 */
      const near = (at, keep) => [0, 1].map((i) => { const size = (i ? vh() : vw()) / zoom, k = Math.min(keep / zoom, tight[i + 2] - tight[i]); return Math.min(tight[i + 2] - k, Math.max(tight[i] - size + k, at[i])) })
      const spare = (p) => (p[0] >= tight[0] && p[0] <= tight[2] && p[1] >= tight[1] && p[1] <= tight[3] ? 0 : 80)          // 그림 밖의 빈 곳을 가리켜 확대하면 그림이 다 사라질 수 있다
      /* 한 점(world)을 가운데로. 그림이 한 화면에 들어오면 그림을 가운데로, 아니면 그림의 끝을 넘지 않게 */
      const centred = (c) => [0, 1].map((i) => { const size = (i ? vh() : vw()) / zoom, w = tight[i + 2] - tight[i]; return w <= size ? tight[i] - (size - w) / 2 : Math.min(tight[i + 2] - size, Math.max(tight[i], c[i] - size / 2)) })
      const mid = (N) => [N.x + N.w / 2, N.y + N.h / 2]
      /* m: 그림 상자 안의 점(비면 가운데). 그 점에 있던 것이 그대로 그 점에 남는다 */
      function zoomTo(z, m) {
        if (!G) return
        const c = m || [vw() / 2, vh() / 2], e = eyeNow(), p = [e[0] + c[0] / zoom, e[1] + c[1] / zoom]
        zoom = Math.min(ZMAX, Math.max(ZMIN, z)); frame(near([p[0] - c[0] / zoom, p[1] - c[1] / zoom], spare(p)))
      }
      function fit() { zoom = Math.max(ZMIN, Math.min(1, vw() / (tight[2] - tight[0]), vh() / (tight[3] - tight[1]))); frame(centred(mid(G.n[G.root]))) }
      function middle() {
        if (thin) { frame([tight[0], tight[1]]); return }
        const w = tight[2] - tight[0]
        if (w > vw() && zoom === 1) zoom = Math.max(0.8, vw() / w)
        frame(centred(mid(G.n[G.root])))
      }
      /* 그림 상자의 크기가 바뀌면(창 크기 · 전체 화면) 가운데 보던 것을 가운데에 둔다 */
      function resized() { const [x, y, w, h] = last; if (!G || !w || !$view.offsetWidth || (w === $view.offsetWidth && h === $view.offsetHeight)) return; narrowRoad(); frame([x + (w - $view.offsetWidth) / 2 / zoom, y + (h - $view.offsetHeight) / 2 / zoom]) }
      if (window.ResizeObserver) new ResizeObserver(resized).observe($view)

      /* ── 끌기 · 휠 · 두 손가락 ── */
      let grab = null, moved = false
      $view.addEventListener('pointerdown', (e) => {
        moved = false; shut()
        if (e.pointerType === 'touch' || e.button !== 0 || !G) return          // 한 손가락으로 미는 것은 브라우저의 스크롤 그대로
        const m = inside(e.clientX, e.clientY), at = eyeNow()
        if (m[0] >= vw() || m[1] >= vh()) return          // 스크롤 막대
        grab = { id: e.pointerId, x: e.clientX, y: e.clientY, p: [at[0] + m[0] / zoom, at[1] + m[1] / zoom], had: $world.contains(document.activeElement) }
      })
      $view.addEventListener('pointermove', (e) => {
        if (!grab || e.pointerId !== grab.id) return
        if (!e.buttons) { letGo(); return }
        if (!moved) {
          if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) < 5) return          // 짧게 누른 것은 펼치기다
          moved = true; $view.classList.add('drag'); $view.setPointerCapture(e.pointerId)
        }
        const m = inside(e.clientX, e.clientY)
        frame(near([grab.p[0] - m[0] / zoom, grab.p[1] - m[1] / zoom], 80))
      })
      function letGo() { if (!grab) return; const g = grab; grab = null; $view.classList.remove('drag'); if (moved && g.had) focusSel() }
      ;['pointerup', 'pointercancel', 'lostpointercapture'].forEach((k) => $view.addEventListener(k, letGo))
      $view.addEventListener('click', (e) => { if (moved) { moved = false; e.stopPropagation(); e.preventDefault() } }, true)          // 끈 뒤의 누르기는 펼치기가 아니다
      /* 휠과 트랙패드 — 위아래는 확대 · 축소, 옆으로 밀기와 Shift+휠은 옮기기. 한 번 미는 동안에는 처음 정한 쪽을 지킨다.
         한계에 닿아도 페이지가 대신 스크롤되지 않게 가로챈다. 그림 밖에서 시작해 페이지를 굴리던 것은 끝까지 페이지의 것이다 */
      let glide = { t: -1e9, side: false, page: false }
      $stage.addEventListener('wheel', (e) => {
        const first = e.timeStamp - glide.t > 180
        if (first) glide.page = !live && rolling()
        glide.t = e.timeStamp
        if (glide.page) return
        e.preventDefault()
        if (!G) return
        const u = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vh() : 1, dx = e.deltaX * u, dy = e.deltaY * u
        if (first) glide.side = !e.ctrlKey && (e.shiftKey || Math.abs(dx) > Math.abs(dy))
        if (glide.side && !e.ctrlKey) { const at = eyeNow(); frame(near([at[0] + (dx || dy) / zoom, at[1]], 80)); return }
        const step = Math.max(-0.2, Math.min(0.2, -dy * (e.ctrlKey ? 0.01 : 0.0015)))          // 벌리기 · 오므리기는 값이 잘다
        if (step) zoomTo(zoom * Math.exp(step), inside(e.clientX, e.clientY))
      }, { passive: false })
      let pinch = null
      const two = (t) => ({ d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1, m: inside((t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2) })
      $view.addEventListener('touchstart', (e) => { if (e.touches.length !== 2 || !G) { pinch = null; return } const t = two(e.touches), at = eyeNow(); pinch = { d: t.d, z: zoom, p: [at[0] + t.m[0] / zoom, at[1] + t.m[1] / zoom] } }, { passive: true })
      $view.addEventListener('touchmove', (e) => {
        if (!pinch || e.touches.length !== 2) return
        if (e.cancelable) e.preventDefault()
        const t = two(e.touches); moved = true
        zoom = Math.min(ZMAX, Math.max(ZMIN, pinch.z * t.d / pinch.d)); frame(near([pinch.p[0] - t.m[0] / zoom, pinch.p[1] - t.m[1] / zoom], spare(pinch.p)))
      }, { passive: false })
      ;['touchend', 'touchcancel'].forEach((k) => $view.addEventListener(k, () => { pinch = null }))

      /* 펼친 것이 화면 밖이면 어느 쪽에 몇 개가 있는지 알린다 — 누른 것을 제자리에 두려고 화면을 저절로 옮기지 않으므로.
         옆으로 다 벗어났으면 누른 것 바로 곁에 하나, 아니면 위와 아래에 아직 보지 못한 것의 수를 따로. 한 번 보인 것은 세지 않는다 */
      let hinted = [], aside = false, by = ''          // by: 누른 것
      const cards = (l) => l.filter((y) => !y.g).length || l.length          // 읽어 주는 수와 같게 갈래는 빼고 센다
      const shown = () => {          // 그림 상자 가운데 창에 보이는 높이 [위, 아래]
        const q = $view.getBoundingClientRect(), k = q.width / $view.offsetWidth || 1, a = Math.max(0, -q.top / k), b = Math.min(vh(), (window.innerHeight - q.top) / k)
        return b - a > 120 ? [a, b] : [0, vh()]
      }
      function found() {
        const out = { side: [], up: [], down: [] }
        if (hinted.length && $view.isConnected) {
          const e = eyeNow(), [a, b] = shown(), x1 = e[0] + vw() / zoom, y0 = e[1] + a / zoom, y1 = e[1] + b / zoom
          const wide = (N) => Math.min(N.x + N.w, x1) - Math.max(N.x, e[0]) >= N.w / 2, tall = (N) => Math.min(N.y + N.h, y1) - Math.max(N.y, y0) >= N.h / 2
          if (aside && hinted.some(wide)) aside = false
          hinted = hinted.filter((N) => !(wide(N) && tall(N)))
          if (aside) out.side = hinted
          else hinted.filter(wide).forEach((N) => out[N.y < y0 ? 'up' : 'down'].push(N))
          out.up.reverse()          // 가까운 것부터
          const say = (k, text, top, left) => { const n = $hints[k]; n.textContent = text; n.className = 'btn sm sg-hint ' + (k === 'side' ? left : 'mid'); n.style.top = top + 'px'; n.style.left = k === 'side' ? '' : left + 'px' }
          const at = (l) => Math.max(70, Math.min(vw() - 70, (l[0].x + l[0].w / 2 - e[0]) * zoom)), U = out.side[0] && G.n[by], text = (l) => '펼친 ' + n0(cards(l)) + '개 보기'
          const beside = (N) => { const t = (N.y - e[1]) * zoom, low = t + N.h * zoom + 6; return low <= b - 40 || t - 40 < a ? Math.max(a + 6, Math.min(b - 40, low)) : t - 40 }          // 바로 아래, 아래에 자리가 없으면 바로 위
          if (U) { const l = (out.side[0].side || 1) < 0; say('side', l ? '← ' + text(out.side) : text(out.side) + ' →', beside(U), l ? 'left' : 'right') }
          if (out.up.length) say('up', '↑ ' + text(out.up), a + 6, at(out.up))
          if (out.down.length) say('down', '↓ ' + text(out.down), b - 40, at(out.down))
        }
        Object.keys(out).forEach((k) => { const n = $hints[k], go = !out[k].length; if (go && !n.hidden && n === document.activeElement) focusSel(); n.hidden = go; n.sgList = out[k] })
      }
      function hint(put, id) { by = id; hinted = put.filter((y) => y.k !== '+' && !hidden(y)).sort((m, n) => m.y - n.y); aside = true; found() }
      Object.values($hints).forEach((n) => n.addEventListener('click', () => { const l = n.sgList; if (l.length) reveal(l, n === $hints.side ? G.n[by] : null); focusSel() }))
      onPage = found
      $view.addEventListener('scroll', () => { const e = eyeNow(); last[0] = e[0]; last[1] = e[1]; found() })

      /* ── 전체 화면 ── 도구 줄부터 그림과 설명까지가 창을 채우고, 브라우저가 내주면 모니터까지 채운다. 아래의 화면은 그대로 있다 */
      function dress(on) {
        $sg.classList.toggle('full', on); document.documentElement.classList.toggle('sg-lock', on)
        $full.lastChild.textContent = $full.title = on ? '전체 화면 끝내기' : '전체 화면'; $full.setAttribute('aria-pressed', String(on))
      }
      function setFull(on) {
        if (!on) { if (live) live.close(); return }
        if (live) return
        box.style.minHeight = box.offsetHeight + 'px'          // 그림이 빠져나간 자리를 지켜 페이지가 줄지 않게
        const doc = (o.frame && o.frame(true)) || document, D = doc.documentElement          // 끼운 틀만 전체 화면이 되면 바깥 화면의 보안 표시(「외부 열림」)까지 가린다
        keepFull(window.scrollY, false, doc); doc.addEventListener('fullscreenchange', left)
        dress(true); resized()
        if (o.layer) o.layer(true, () => { if (live) live.close(true) })
        const me = live
        if (D.requestFullscreen && !doc.fullscreenElement) D.requestFullscreen({ navigationUI: 'hide' }).then(() => { if (live && live.y === me.y) live.did = true; else doc.exitFullscreen().catch(() => {}) }).catch(() => {})
      }
      /* y: 돌아갈 페이지의 자리. 자료가 새로 와 그림을 다시 그리면 새 그림이 이어받는다 */
      function keepFull(y, did, doc) {
        live = { root: $sg, y, did: !!did, doc, esc: shut, back: () => { if (!trail.length || !window.matchMedia('(pointer: coarse)').matches) return false; back(); return true }, async close(back) {
          const was = live
          live = null; doc.removeEventListener('fullscreenchange', left); dress(false); box.style.minHeight = ''; hinted = []; found()
          if (o.frame) o.frame(false)
          const home = () => { window.scrollTo(0, y); resized() }
          home()
          if (doc.fullscreenElement && was.did) { try { await doc.exitFullscreen() } catch (e) { /* 이미 풀림 */ } home() }
          if (!$sg.contains(document.activeElement) && $sg.isConnected) $full.focus({ preventScroll: true })
          if (!back && o.layer) await o.layer(false)
        } }
      }
      /* 새로 펼친 것이 보이게 — 이미 다 보이면 움직이지 않는다 */
      function reveal(put, from) {
        const wide = (l) => Math.max(...l.map((N) => N.x + N.w)) - Math.min(...l.map((N) => N.x)), both = from ? [from, ...put] : put
        const tall = (l) => Math.max(...l.map((N) => N.y + N.h)) - Math.min(...l.map((N) => N.y)), at = $view.getBoundingClientRect(), cutTop = Math.max(0, -at.top)
        let high = Math.min(at.bottom, window.innerHeight) - Math.max(at.top, 0)          // 창에 실제로 보이는 높이 — 그림 상자의 아래가 창 밖일 수 있다
        if (high < 160) high = $view.clientHeight
        const list = wide(both) * zoom > $view.clientWidth || (tall(both) * zoom > high && tall(put) * zoom <= high) ? put : both       // 다 안 들어가면 새로 나온 것(찾은 것)부터
        const l = Math.min(...list.map((N) => N.x)) - off[0], r = Math.max(...list.map((N) => N.x + N.w)) - off[0], t = Math.min(...list.map((N) => N.y)) - off[1], b = Math.max(...list.map((N) => N.y + N.h)) - off[1]
        const one = (pos, size, a, z) => (z - a > size ? (a < pos || a > pos + size * 0.6 ? a - 12 : pos) : a < pos ? a - 12 : z > pos + size ? z - size + 12 : pos)
        /* 다 들어가지 않으면 누른 것을 가운데 둔다(펼친 것의 처음과 끝은 넘지 않게) */
        const mid = ((from || put[0]).y + (from || put[0]).h / 2 - off[1]) * zoom, up = (pos) => ((b - t) * zoom <= high ? one(pos, high, t * zoom, b * zoom) : Math.max(t * zoom - 12, Math.min(b * zoom - high + 12, mid - high / 2)))
        const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches
        $view.scrollTo({ left: one($view.scrollLeft, $view.clientWidth, l * zoom, r * zoom), top: up($view.scrollTop + cutTop) - cutTop, behavior: calm ? 'auto' : 'smooth' })
      }
      function select(id) { G.sel = id; els.forEach((n, k) => { n.classList.toggle('on', k === id); n.tabIndex = k === id ? 0 : -1; n.setAttribute('aria-selected', String(k === id)) }); side() }
      const focusSel = () => { const n = els.get(G.sel); if (n) n.focus({ preventScroll: true }) }
      const done = () => { focusSel(); saveState() }

      $sg.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !live && shut()) { e.preventDefault(); e.stopPropagation() } })
      $world.addEventListener('keydown', (e) => {
        const N = G.n[G.sel], inner = e.target.closest('.sd')
        if (inner) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); focusSel() } return }          // 그림 안의 단추는 제 글쇠를 쓴다
        if (N && N.k === 'x' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const y = els.get(N.id).querySelector('.sd button'); if (y) y.focus({ preventScroll: true }); return }
        if (!N || e.altKey || e.ctrlKey || e.metaKey) return
        const list = order(), i = list.indexOf(N), to = (Y) => { if (Y) { select(Y.id); focusSel(); reveal([Y]); clearTimeout(slowly); slowly = setTimeout(saveState, 250) } }
        const k = e.key, go = { ArrowDown: () => to(list[i + 1]), ArrowUp: () => to(list[i - 1]), Home: () => to(list[0]), End: () => to(list[list.length - 1]),
          ArrowRight: () => { if (N.k === '+' || (!N.open && !N.end)) act(N.id).then(done); else to(own(N.id).filter((y) => !hidden(y)).sort((a, b) => a.y - b.y)[0]) },
          ArrowLeft: () => { if (N.open && N.d) act(N.id).then(done); else to(G.n[N.up]) },
          Enter: () => act(N.id).then(done), ' ': () => act(N.id).then(done) }[k]
        if (go) { e.preventDefault(); go() }
      })

      /* ── 주소 — 가운데 것과 펼친 차례를 적는다. 길면 앞의 것까지만 ── */
      const short = (t) => t.replace(/^([>^<+=]?[a-z]:)openspec\/specs\/([^/#|]+)\/spec\.md(?=[#|]|$)/, '$1@$2'), long = (t) => t.replace(/^([>^<+=]?[a-z]:)@([^/#|]+)(?=[#|]|$)/, '$1openspec/specs/$2/spec.md')
      const LONG = 1500, PASTED = 'r:붙여 넣은 범위'
      let slowly = 0
      /* 차례: 바깥 그림에서 펼친 것 → ^들어간 것 → 그 안에서 펼친 것 … → =고른 것. 넘치면 바깥에서 펼친 것부터 줄이고, 들어간 길과 고른 것은 남긴다.
         앞 글자가 뜻이다(> < + ^ =). 새 글자를 더해도 된다 — 모르는 글자는 열 때 건너뛴다 */
      function saveState() {
        clearTimeout(slowly)
        const lv = trail.filter((y) => y.f).map((y) => [y.f.root, y.f.ops]).concat([[G.root, G.ops]]), pasted = lv[0][0] === PASTED, enc = (t) => '~' + short(t.replace(/~/g, ''))
        const head = [!pasted && lv[0][0] !== HOME ? lv[0][0] : '', [...hide].join('.')].map(short).join('~'), sel = G.sel !== G.root && !/\|\+$/.test(G.sel) && !(pasted && lv.length < 2) ? enc('=' + G.sel) : ''
        const into = lv.map((y, i) => (i ? enc('^' + y[0]) : '')), ops = lv.map(() => '')
        let room = LONG - head.length - sel.length - into.join('').length
        for (let i = 0; room < 0 && i < into.length - 1; i++) { room += into[i].length; into[i] = '' }
        for (let i = lv.length - 1; i >= (pasted ? 1 : 0); i--) for (const op of lv[i][1]) { const t = enc(op); if (t.length > room) { room = Math.min(room, 0); break } room -= t.length; ops[i] += t }
        const all = head + lv.map((_, i) => into[i] + ops[i]).join('') + sel
        o.onState(all === '~' ? '' : all)
        if (o.onPick) { const N = G.n[G.sel] || G.n[G.root]; o.onPick({ node: N.id, title: name(N), kind: N.g ? N.t : N.k === '+' ? '' : kindText(N.id), path: trail.concat(step(G.root)).map((y) => ({ node: y.id, title: y.t })) }) }
      }
      async function restore(text) {
        const [root, hid, ...ops] = String(text || '').split('~').map(long)
        ;(hid || '').split('.').filter((k) => k in LV || SHOW.some((y) => y[0] === k)).forEach((k) => hide.add(k))
        let miss = null
        if (ops.some((op) => /^[\^=][kmi]:/.test(op))) try { await M.cardsOf() } catch (e) { miss = e }          // 카드를 가리키는 주소인데 읽지 못했으면 「찾을 수 없음」이 아니다 — 다시 읽은 뒤에
        if (/^r:/.test(root || '')) {
          const n = root.slice(2)
          let got = {}
          try { got = (await o.doc('scopes')) || {} } catch (e) { miss = e }
          if (!miss) await scopeOn(n, got[n])
        } else await start(root && (root === 'p:' || (!asGroup(root) && await has(root))) ? root : HOME)
        const fell = miss || !G || (/^r:/.test(root || '') && G.root !== root)               // 범위를 못 읽었으면 펼친 차례도 맞지 않는다 — 다시 읽은 뒤에
        redo = fell ? () => restore(text) : null
        if (fell) { await start(HOME); if (miss) G.bad = G.bad || String(miss.message || miss); paint(); return }
        paint()
        want = ''
        for (const op of ops) {
          if (op[0] === '^') { const id = op.slice(1); if (id !== G.root) { await enter(id, true); if (G.root !== id) { paint(); break } } continue }          // 없어진 항목이면 거기까지만
          if (op[0] === '=') { want = op.slice(1); continue }
          if (!'><+'.includes(op[0])) continue
          const id = op.slice(1), at = op[0] === '+' ? id + '|+' : id, N = G.n[at]
          if (!N && op[0] === '>' && /^q:/.test(id)) await unfold(id)          // 예외 상황 · 기능 요구사항이 「요구」 갈래에 함께 있던 때의 주소
          if (G.n[at] && (op[0] === '<') === !!G.n[at].open) await act(at, true)
        }
        if (!want || G.n[want]) return
        if (want[0] === 'x') { const [g, of] = cut(want); if (g in DRAW && await has(of)) { if (!G.n[of]) await reachTo(of); await open(of); if (G.n[of + '|' + g]) await open(of + '|' + g); if (G.n[want]) return } }          // 그림만 가리키는 주소
        if (asGroup(want) ? G.n[asGroup(want).of] : await has(want)) {          // 고른 것만 적힌 주소 — 늘 속한 자리를 따라 펼치고, 그런 자리가 없으면 그것으로 들어간다
          if (asGroup(want)) await open(asGroup(want).of); else if (!trail.length && G.root[0] === 'p' && 'weq'.includes(want[0])) await reachTo(want)
          if (!G.n[want]) { await enter(want, true); paint() }
        } else if (!'nr'.includes(want[0])) { add(clear($err), el('p', { class: 'at-note', 'data-sg-gone': '1', text: gone().message })); $err.hidden = false }
      }
      async function reachTo(id) {
        const sp = cut(id)[0], s = x.by[sp], g = s && x.groups.find((y) => y.specs.includes(s))
        if (id[0] !== 'w' && g && !G.n['e:' + sp]) await reach('w:' + g.id, 'e:' + sp)
        if (id[0] === 'q') await unfold(id)
      }

      /* 첫 그림 위의 알림 — 자료가 아직 없음 · 앞선 판 · 읽지 못함을 가른다 */
      async function told(keep) {
        let bad = lost(), R = null
        if (!bad && !deep()) { if (!keep || $err.hidden) { clear($err); $err.hidden = true } return }          // 아직 스펙을 펼치지 않았으면 이음 자료를 읽지 않는다
        if (!bad) try { R = await M.rel() } catch (e) { bad = String((e && e.message) || e) }
        if (keep && !bad && !$err.hidden) return          // 주소의 범위를 열지 못한 까닭을 지우지 않는다
        clear($err); $err.hidden = true
        if (bad) {
          add($err, [el('p', { class: 'at-empty bad', text: '이어진 자료를 읽지 못했어요. ' + bad + ' 「다시 읽기」를 눌러 주세요.' }), el('button', { type: 'button', class: 'btn sm', 'data-sg-retry': '1', onclick: () => (x.bad ? x.again() : run('다시', again)) }, '다시 읽기'), o.toList ? btn('list', '목록으로 보기', o.toList) : null])
          $err.hidden = false; return
        }
        if (!R) add(clear($err), el('p', { class: 'at-note', 'data-sg-norel': '1', text: '피처끼리 또는 피처와 테이블이 어떻게 이어졌는지는 아직 볼 수 없어요. 유저 스토리와 코드, 테스트가 이어진 모습은 볼 수 있어요. 나중에 다시 확인해 주세요.' }))
        else if (R.late) add(clear($err), el('p', { class: 'at-note', text: '피처끼리 또는 피처와 테이블이 이어진 모습만 현재 글보다 이전 버전(' + String(R.commit).slice(0, 8) + ')을 기준으로 보여요.' }))
        if (!R || R.late) $err.hidden = false
      }
      async function again() {
        clear($err); $err.hidden = true
        if (redo) { busy = false; await redo(); busy = true } else await start(G.root)
        paint(); middle(); await told(true)
      }
      const ready = run('처음', async () => {
        busy = false
        await restore(o.state)
        busy = true
        hist = []; G.sel = want && G.n[want] && !hidden(G.n[want]) ? want : G.root; steps(); paint(); middle(); if (o.look) see(o.look); else show(G.sel)
        if (!redo) saveState()
        await told(true)
      })
      /* 보던 자리 — 글을 보고 돌아오거나 자료가 새로 와 다시 그릴 때 */
      const look = () => ({ sel: G && G.sel, zoom, eye: eyeNow(), up: trail.map((y) => y.f && [y.id, y.f.look]) })
      function see(k) { if (!G) return; if (G.n[k.sel] && !hidden(G.n[k.sel])) { G.sel = k.sel; paint() } (k.up || []).forEach((u, i) => { if (u && u[1] && trail[i] && trail[i].f && trail[i].id === u[0]) trail[i].f.look = u[1] }); zoom = k.zoom; frame(k.eye) }
      if (live && !live.root.isConnected) { keepFull(live.y, live.did, live.doc); dress(true) }
      return { ready, find, look, see, back, depth: () => trail.filter((y) => y.f).length, tell: () => { if (G) saveState() }, state: () => G, positions: () => Object.fromEntries(Object.values(G.n).map((N) => [N.id, [N.x, N.y]])) }
    }
    return { mount }
  }
  window.CB_SPECGRAPH.model = model
  window.CB_SPECGRAPH.leave = leave
  window.CB_SPECGRAPH.readScope = readScope
  window.CB_SPECGRAPH.testFile = testFile
})()

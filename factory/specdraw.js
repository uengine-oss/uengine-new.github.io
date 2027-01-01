// (v1.59 spec-map-live-diagrams) 관계도의 피처와 에픽에서 여는 그림 — 「데이터 구조」(테이블 · 클래스 · 모듈)와 「아키텍처」(폴더와 테이블).
// 미리 만들어 두지 않는다: 누를 때 이미 실린 자료(rel · core · symbols · classes · erd)에서 그 피처나 에픽의 범위만 골라 여기서 그린다. 모델을 부르지 않는다.
// specs.js 가 그림을 처음 누를 때만 이 파일을 받는다. 상자의 자리와 선은 「아키텍처」 칸의 것(atlas.js 의 inline.draw)을 그대로 쓴다.
// 읽을 수 있게: 처음에는 중요한 상자 몇 개만 그리고(FIRST) 나머지는 「나머지 N개」 상자에 모은다. 누르면 그 자리에서 더 나온다.
// 코드의 글은 싣지 않는다 — 이름 · 경로 · 줄 번호뿐. 추정으로 이은 것은 점선과 글로 가른다.
(function () {
  'use strict'
  const U = window.CB_UNITS
  const FIRST = { wide: { t: 6, c: 6, m: 6, a: 9 }, big: { t: 11, c: 11, m: 11, a: 12 }, thin: { t: 5, c: 5, m: 5, a: 6 } }          // big: 안으로 들어가 크게 볼 때
  const TITLE = { ds: '데이터 구조', ar: '아키텍처' }, TAB = { t: '테이블', c: '클래스', m: '모듈' }
  const RANK = { fact: 1, ai: 2, change: 3, etc: 4, weak: 5, file: 6 }, loose = (lv) => lv === 'weak' || lv === 'file'          // weak: 이어진 함수가 든 파일에 이름이 적혀 있지만 그 함수 안인지 모르는 테이블 · file: 파일 전체로만 이어진 곳에 적힌 테이블
  const base = (p) => p.slice(p.lastIndexOf('/') + 1), dir = (p) => (p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : ''), n0 = (n) => Number(n || 0).toLocaleString('ko-KR')
  const list = (o, k) => o[k] || []

  /* ───────── 범위 — 이 피처나 에픽과 이어진 코드와 테이블 ─────────
     여러 길로 이어졌으면 가장 센 근거로. 같은 change 에서 함께 고쳤을 뿐인 코드는 따로 세어 두고, 켰을 때만 넣는다 */
  /* 한 파일에 이름이 같은 함수나 클래스들(c 는 범위의 코드, f 는 파일 번호) · 그 가운데 이어진 줄이 하나도 없으면 어느 것인지 모른다 */
  const twins = (Y, f, n) => list(Y.at, f).filter((j) => Y.syms[j][1] === n), vague = (Y, c, l) => l.length > 1 && !l.some((j) => c.at.has(Y.syms[j][3]))
  const TWIN = '이 파일에 이름이 같은 것이 여럿이라 어느 것과 이어졌는지 알 수 없어요.'
  function scopeOf(M, x, specs, C, R, withChange, Y) {          // Y(함수 목록)가 있으면 지금 코드에 없는 함수도 뺀다
    const code = new Map(), later = new Map(), lost = new Set(), lostLater = new Set()
    const add = (to, p, n, l, lv, why) => {
      const i = C.at[p]
      if (i != null && C.files[i][4]) return false
      if (i == null || (n && Y && !list(Y.at, i).some((j) => Y.syms[j][1] === n))) { (to === later ? lostLater : lost).add(p + '#' + n); return true }
      const k = p + '#' + (n || ''), more = (o) => { if (RANK[lv] < RANK[o.lv]) o.lv = lv; if (!o.why.includes(why)) o.why.push(why); return o }
      const o = more(to.get(k) || { p, n: n || '', l: l || 0, lv, why: [], at: new Map() }); to.set(k, o); o.at.set(l, more(o.at.get(l) || { lv, why: [] }))          // at: 줄마다의 근거 — 한 파일에 같은 이름이 여럿일 때 가른다
      return true
    }
    specs.forEach((s) => {
      const from = specs.length > 1 ? '피처 「' + (s.t || s.id) + '」의 ' : ''
      let has = false          // 이 피처에 이어진 코드가 있나 — 앞 피처와 겹쳐도 있는 것이다
      s.reqs.forEach((q) => {
        const who = from + (q.key !== q.name ? q.key + ' ' : '') + q.name
        q.links.forEach((y) => { const c = x.code[y[3]]; if (!c[4]) has = add(code, c[0], c[1], c[2], M.sure(y), who + ' — ' + M.says(y).replace(/\.?$/, '.')) || has })
        q.ai.forEach((a) => { has = add(code, a[0], a[1], a[2], 'ai', who + ' — AI가 고름: ' + a[3]) || has })
        q.ch.forEach((c) => x.changes[c][4].forEach((y) => { const k = x.code[y[0]]; if (!k[4]) add(later, k[0], k[1], k[2], 'change', '「' + x.changes[c][0] + '」에서 함께 바뀌었어요') }))
      })
      if (!has) list(C.links, s.p).forEach((l) => add(l[2] ? later : code, C.files[l[1]][0], '', 0, l[2] ? 'change' : 'fact', from + (l[2] ? '같은 change가 함께 고쳤어요' : '스펙 글에 파일 이름이 적혀 있어요')))
    })
    const extra = [...later.entries()].filter(([k]) => !code.has(k))
    if (withChange) { extra.forEach(([k, v]) => code.set(k, v)); lostLater.forEach((k) => lost.add(k)) }
    const files = new Map()
    code.forEach((c) => { const f = files.get(c.p) || { p: c.p, i: C.at[c.p], lv: c.lv, syms: [], why: [] }; if (RANK[c.lv] < RANK[f.lv]) f.lv = c.lv; if (c.n) f.syms.push(c); else f.why.push(...c.why); files.set(c.p, f) })
    /* 테이블: 스펙 글이나 이어진 함수에 이름이 적힌 것이 먼저. 이어진 파일에 적혀 있지만 그 함수 안인지 모르는 것은 약한 근거라 점선이고, 여러 곳이 다 쓰는 테이블일수록 뒤로 간다 */
    const tables = new Map(), use = {}
    const FROM = { ai: ' 이 함수는 AI가 추정해 이은 것이에요.', change: ' 이 함수는 같은 change가 함께 고쳤을 뿐이에요.', etc: ' 이 함수가 어떤 근거로 이어졌는지는 알 수 없어요.' }          // 함수가 이어진 근거보다 센 근거로 보이지 않게
    const put = (id, lv, why, w) => { const o = tables.get(id) || { id, lv, why: [], w: 0, by: new Set(), fn: new Set() }; if (RANK[lv] < RANK[o.lv]) o.lv = lv; if (why && !o.why.includes(why)) o.why.push(why); o.w += w; tables.set(id, o); return o }
    specs.forEach((s) => list((R && R.tables) || {}, s.p).forEach(([t, how, p, l]) => { if (!how) put(t, 'fact', (specs.length > 1 ? '피처 「' + (s.t || s.id) + '」 — ' : '') + M.tableWhy(how, p, l), 2) }))          // how 1(이어진 코드에 적힘)은 아래에서 함수 · 파일의 근거로 따로 정한다
    code.forEach((c) => { if (c.n) list((R && R.uses) || {}, c.p + '#' + c.n).forEach(([t, l]) => {
      /* 이름이 같은 함수가 여럿이면, 테이블이 적힌 줄이 이어진 함수의 것일 때만 그 근거를 물려받는다 */
      const same = Y ? twins(Y, C.at[c.p], c.n) : [], own = same.length > 1 ? same.map((j) => Y.syms[j][3]).filter((k) => k <= l).sort((a, b) => b - a)[0] : null, hit = same.length > 1 ? c.at.get(own) : c
      const o = put(t, hit ? hit.lv : 'etc', '이어진 함수 ' + c.n + '의 코드 ' + l + '번째 줄에 테이블 이름이 적혀 있어요.' + (hit ? FROM[hit.lv] || '' : ' 다만 ' + TWIN), 1); o.fn.add(C.at[c.p])
    }) })
    Object.entries(C.tableFiles).forEach(([t, l]) => { const src = l.filter((y) => !C.files[y[0]][4]); src.forEach(([f]) => { const y = files.get(C.files[f][0]); if (y) { const o = put(t, y.syms.length ? 'weak' : 'file', '', Math.log2(1 + y.syms.length) / src.length); if (!o.fn.has(f)) o.by.add(f); (use[f] = use[f] || []).push(t) } }) })
    tables.forEach((o) => { 
      const say = (l, head, rest) => { if (l.length) o.why.push(head + l.slice(0, 3).map((f) => base(C.files[f][0])).join(' · ') + (l.length > 3 ? ' 외 ' + (l.length - 3) + '개' : '') + rest) }, fn = (f) => files.get(C.files[f][0]).syms.length
      say([...o.by].filter(fn), '이어진 함수가 든 파일 ', '에 테이블 이름이 적혀 있어요. 그 함수에서 쓰는 것인지는 확실하지 않아요.'); say([...o.by].filter((f) => !fn(f)), '이어진 파일 ', '에 테이블 이름이 적혀 있어요.')
    })
    /* 스펙 글이 적은 파일처럼 범위의 코드에는 없는 곳에서만 온 테이블 — 빠뜨리지 않고 약한 근거로 */
    specs.forEach((s) => list((R && R.tables) || {}, s.p).forEach(([t, how, p, l]) => { if (how && !tables.has(t)) put(t, 'file', '스펙과 이어진 파일 ' + base(p) + '의 ' + l + '번째 줄에 테이블 이름이 적혀 있어요.', 1) }))
    return { code, files, tables: [...tables.values()].sort((a, b) => loose(a.lv) - loose(b.lv) || b.w - a.w || (a.id < b.id ? -1 : 1)), use, extra: extra.length, lost: lost.size }
  }

  /* ───────── 폴더로 묶기 ─────────
     실제 폴더만 쓴다. 이름을 보고 화면 · 서버라고 짐작하지 않는다. 큰 폴더부터 쪼개며 상자 수가 max 를 넘지 않는 데서 멈춘다 */
  const common = (ps) => { let a = dir(ps[0]).split('/'); ps.forEach((p) => { const b = dir(p).split('/'); let i = 0; while (i < a.length && a[i] === b[i]) i++; a = a.slice(0, i) }); return a.join('/') }
  const unit = (fs, direct) => (fs.length === 1 ? { k: 'f', id: 'f:' + fs[0].p, name: base(fs[0].p), fs } : { k: 'd', id: (direct != null ? 'x:' + direct : 'd:' + common(fs.map((f) => f.p))), name: direct != null ? direct : common(fs.map((f) => f.p)), direct: direct != null, fs })
  function kids(u) {
    const at = u.name, sub = {}, here = []
    u.fs.forEach((f) => { const r = at ? f.p.slice(at.length + 1) : f.p; if (r.includes('/')) (sub[r.split('/')[0]] = sub[r.split('/')[0]] || []).push(f); else here.push(f) })
    const out = Object.values(sub).map((fs) => unit(fs))
    return out.concat(out.length && here.length > 1 ? [unit(here, at)] : here.map((f) => unit([f])))
  }
  /* 폴더 이름이 길면 앞을 줄인다 — 끝이 무엇인지가 중요하다 */
  const tail = (p) => { if (!p) return '맨 위 폴더'; const a = p.split('/'); let cut = false; while (a.length > 1 && a.join('/').length > 17) { a.shift(); cut = true } return (cut ? '…/' : '') + a.join('/') + '/' }
  /* 처음 보일 것 고르기 — 중요한 것부터, 다만 이미 고른 것과 선으로 이어지는 것을 먼저 넣어 외딴 상자만 모이지 않게 한다 */
  function choose(all, max, score, linked) {
    const left = all.map((y, i) => ({ y, i, s: score(y) })), top = Math.max(1, ...left.map((z) => z.s)), out = []
    while (out.length < max && left.length) {
      let b = 0, v = -1
      left.forEach((z, k) => { const w = z.s / top + (out.length && out.some((o) => linked(o, z.y)) ? 0.5 : 0); if (w > v + 1e-9) { v = w; b = k } })
      out.push(left.splice(b, 1)[0].y)
    }
    return out
  }
  const weigh = (u) => u.fs.reduce((s, f) => s + 1 + f.syms.length, 0)
  const heavy = (l) => l.slice().sort((a, b) => weigh(b) - weigh(a) || (a.id < b.id ? -1 : 1))
  function folders(files, max) {
    let out = [unit(files)]
    for (;;) {
      const next = heavy(out).map((u) => (u.k === 'd' ? [u, kids(u)] : null)).find((y) => y && out.length - 1 + y[1].length <= max)
      if (!next) return heavy(out)
      out = out.filter((u) => u !== next[0]).concat(next[1])
    }
  }

  /* h: { el, add, clear, o: specgraph 의 o, M: 이음 모델, title(s) }. 그림 하나는 make(N, on) 이 만든다 —
     N.v: { tab, open: 펼친 폴더, more: 더 보인 횟수, ch: change만 같은 코드도, at: 고른 상자 } */
  window.CB_SPECDRAW = function (h) {
    const { el, add, clear, o, M } = h, x = o.x, A = o.inline.draw, { svg, tname } = A
    let seq = 0
    const data = {}          // 읽어 둔 자료 — 다시 그릴 때는 기다리지 않는다
    const specsOf = (owner) => { const id = owner.slice(2); if (owner[0] === 'e') return x.by[id] ? [x.by[id]] : []; const g = x.groups.find((y) => y.id === id); return g ? g.specs : [] }
    async function load(kind) {
      const [R, C, N] = await Promise.all([M.rel(), M.core(), o.inline.notes()])
      Object.assign(data, { R, C, N })
      data.E = await M.sets().catch((e) => { if (e && e.code === 'absent') return null; throw e })
      const K = await M.classes()
      /* 짐작으로 이은 파일 짝 — 모듈과 아키텍처의 점선. 파일 번호가 같은 커밋의 것일 때만, 없으면 모른다고 적는다 */
      data.soft = null; if (K && K.commit === C.commit) { data.soft = new Set(); for (let i = 0; i < K.guess.length; i += 2) data.soft.add(K.guess[i] + ',' + K.guess[i + 1]) }
      if (kind === 'ds') { const Y = await M.syms(); Object.assign(data, { Y, K: K && Y && K.commit === Y.commit ? K : null }); if (data.K && !data.K.home) indexClasses(data.K) }
    }
    function indexClasses(K) { K.home = {}; K.mine = {}; for (let i = 0; i < K.own.length; i += 2) { K.home[K.own[i]] = K.own[i + 1]; (K.mine[K.own[i + 1]] = K.mine[K.own[i + 1]] || []).push(K.own[i]) } }

    const LV = { ai: 'AI 추정', change: 'change만 같음', weak: '같은 파일에 적힘', file: '이어진 파일', up: '물려준 클래스', etc: '모르는 근거' }
    const tag = (lv) => (LV[lv] ? el('span', { class: 'sd-lv ' + lv, text: LV[lv] }) : null)
    const best = (fs) => fs.reduce((lv, f) => (RANK[f.lv] < RANK[lv] ? f.lv : lv), 'etc')
    /* 상자 하나의 속: kind t · c · m · a 모두 이름 줄 + 표시 + 줄 몇 개 */
    const line = (mark, text, right, cls) => el('span', { class: 'at-t-c ' + (cls || '') }, [el('i', { text: mark || '' }), el('span', { class: 'mono', text }), right ? el('em', { text: right }) : null])

    /* ── 테이블(ERD) — 선은 선언된 외래 키만 ── */
    function tables(S, max, thin) {
      const E = (data.E && data.E.sets) || [], all = new Map(E.flatMap((s, k) => s.tables.map((t) => [t.id, { t, k }]))), got = S.tables, here = got.filter((y) => all.has(y.id)), gone = got.length - here.length
      const fkTo = (a, b) => all.get(a).t.fks.some((f) => f.to === b), pick = choose(here, max, (y) => (loose(y.lv) ? 0 : 100) + y.w, (a, b) => fkTo(a.id, b.id) || fkTo(b.id, a.id)), ids = new Set(pick.map((y) => y.id)), edges = [], SHOW = 3
      const boxes = pick.map((y) => {
        const { t, k } = all.get(y.id), fk = new Set(t.fks.flatMap((f) => f.cols)), key = t.cols.filter((c) => t.pk.includes(c.name) || fk.has(c.name)), cols = key.concat(t.cols.filter((c) => !key.includes(c))).slice(0, SHOW), d = A.tableSays(data.N, k, t)
        t.fks.forEach((f) => { if (ids.has(f.to) && f.to !== t.id) edges.push({ a: t.id, b: f.to, w: 1, many: !A.uniq(t, f.cols), t: f.cols.join(', ') }) })
        return { id: t.id, h: 40 + (y.lv === 'fact' ? 0 : 17) + cols.length * 19 + (t.cols.length > SHOW ? 19 : 0), lv: y.lv, go: { id: 't:' + t.id, lv: loose(y.lv) ? 'etc' : y.lv, why: y.why.slice(0, 8) }, name: tname(t.id), says: d && d.d, kids: [...cols.map((c) => line(t.pk.includes(c.name) ? 'PK' : fk.has(c.name) ? 'FK' : '', c.name, c.type)), t.cols.length > SHOW ? line('', '열 ' + (t.cols.length - SHOW) + '개 더', '', 'more') : null] }
      })
      return { boxes, edges, rest: here.length - pick.length, what: '테이블', none: !here.length ? (gone ? '이름이 적힌 테이블 ' + n0(gone) + '개를 만드는 문장을 이 저장소의 SQL에서 찾지 못했어요. 열과 관계를 알 수 없어 그림을 그릴 수 없어요.' : '이어진 테이블을 찾지 못했어요. 테이블을 쓰지 않는다는 뜻은 아니에요.') : '', total: here.length,
        notes: [edges.length ? '선은 SQL에 적힌 외래 키 관계예요. 세 갈래 끝 쪽 테이블의 여러 행이 짧은 막대 끝 쪽 테이블의 한 행을 가리켜요.' : '그림 속 테이블 사이에는 SQL에 적힌 외래 키가 없어 선이 없어요. 적혀 있지 않은 관계는 짐작해서 그리지 않아요.', gone ? '이 저장소의 SQL에서 만드는 문장을 찾지 못한 테이블 ' + n0(gone) + '개는 그림에 나오지 않아요.' : ''] }
    }
    /* ── 클래스 — 상속과 쓰는 관계 ── */
    const symId = (s) => 'c:' + data.C.files[s[0]][0] + '#' + s[1]
    /* 이 함수나 클래스가 범위에 드나 — 한 파일에 같은 이름이 여럿이면 줄 번호로 고르고, 맞는 줄이 없으면 어느 것인지 모른다고 한다. 파일 전체로 이어졌으면 그 안의 클래스도 그 근거로 */
    const hitOf = (S, i) => {
      const Y = data.Y, s = Y.syms[i], p = data.C.files[s[0]][0], o = S.code.get(p + '#' + s[1]), whole = (s[2] === 'c' && S.code.get(p + '#')) || null
      if (!o) return whole
      const same = twins(Y, s[0], s[1])
      if (same.length < 2) return o
      return o.at.get(s[3]) || whole || (vague(Y, o, same) ? { ...o, lv: 'etc', why: [TWIN] } : null)
    }
    function classes(S, max, thin) {
      const K = data.K, Y = data.Y
      if (!K) return { boxes: [], edges: [], rest: 0, total: 0, unknown: true, what: '클래스', none: '클래스 그림은 다음 자동 갱신이 끝나면 볼 수 있어요. 지금은 「모듈」에서 파일과 함수의 관계를 보세요.', notes: [] }
      const got = new Map()
      S.files.forEach((f) => list(Y.at, f.i).forEach((i) => { const s = Y.syms[i], c = s[2] === 'c' ? i : K.home[i], y = hitOf(S, i); if (c == null || !y) return; const o = got.get(c) || { i: c, lv: y.lv, hit: new Map() }; if (RANK[y.lv] < RANK[o.lv]) o.lv = y.lv; o.hit.set(i, y); got.set(c, o) }))
      const own = got.size, parents = {}, outside = {}
      K.up.forEach(([a, b]) => { if (typeof b === 'number') (parents[a] = parents[a] || []).push(b); else (outside[a] = outside[a] || []).push(b) })
      ;[...got.keys()].forEach((c) => list(parents, c).forEach((p) => { if (!got.has(p)) got.set(p, { i: p, lv: 'up', hit: new Map() }) }))          // 바로 위의 상위 클래스는 범위 밖이어도 함께
      const deg = {}; K.has.forEach(([a, b]) => { if (got.has(a) && got.has(b)) { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1 } })
      K.up.forEach(([a, b]) => { if (got.has(a) && got.has(b)) { deg[a] = (deg[a] || 0) + 2; deg[b] = (deg[b] || 0) + 2 } })
      const all = [...got.values()].sort((a, b) => b.hit.size * 2 + (deg[b.i] || 0) - a.hit.size * 2 - (deg[a.i] || 0) || a.i - b.i), near = new Set([...K.has, ...K.up].map(([a, b]) => a + ',' + b)), pick = choose(all, max, (y) => y.hit.size * 2 + (deg[y.i] || 0), (a, b) => near.has(a.i + ',' + b.i) || near.has(b.i + ',' + a.i)), ids = new Set(pick.map((y) => y.i)), SHOW = 3, edges = []
      K.up.forEach(([a, b, how]) => { if (ids.has(a) && ids.has(b)) edges.push({ a, b, w: 3, t: how ? '구현' : '상속', up: true }) })
      K.has.forEach(([a, b, how, w]) => { if (ids.has(a) && ids.has(b) && !edges.some((e) => e.up && e.a === a && e.b === b)) edges.push({ a, b, w, t: how === 0 ? '안에 가짐' : '씀', own: how === 0, guess: how === 2 }) })
      const boxes = pick.map((y) => {
        const s = Y.syms[y.i], p = data.C.files[s[0]][0], m = list(K.mine, y.i).slice().sort((a, b) => (y.hit.has(b) ? 1 : 0) - (y.hit.has(a) ? 1 : 0) || Y.syms[a][3] - Y.syms[b][3]), out = list(outside, y.i), show = m.slice(0, SHOW), why = [...new Set([...y.hit.values()].flatMap((z) => z.why))]
        return { id: y.i, h: 62 + 19 * (Math.min(SHOW, m.length) + (m.length > SHOW || !m.length ? 1 : 0)), lv: y.lv, name: s[1], sub: out.length ? '상속 ' + out.join(', ') : base(p), says: p, go: { id: symId(s), line: s[3], lv: y.lv === 'up' ? 'own' : y.lv, why: y.lv === 'up' ? ['그림 속 클래스에 속성과 기능을 물려준 클래스라 함께 그렸어요.'] : why.slice(0, 8), has: m.map((i) => [symId(Y.syms[i]), Y.syms[i][1], Y.syms[i][3], y.hit.has(i) ? y.hit.get(i).lv : '']) },
          kids: [...show.map((i) => line('', Y.syms[i][1] + '()', '', y.hit.has(i) ? '' : 'far')), m.length > SHOW ? line('', '메서드 ' + n0(m.length - SHOW) + '개 더', '', 'more') : m.length ? null : line('', '메서드 없음', '', 'more')] }
      })
      return { boxes, edges, bare: !edges.length && boxes.every((b) => !b.go.has.length), rest: all.length - pick.length, total: own, what: '클래스', none: own ? '' : '고른 피처나 에픽에는 클래스가 없어요. 「모듈」에서 파일과 함수의 관계를 볼 수 있어요.', limit: true,
        notes: ['속이 빈 세모 화살표는 속성과 기능을 물려받는 관계, 보통 화살표는 다른 클래스를 쓰는 관계예요. 흐린 메서드는 고른 피처나 에픽과 바로 이어지지 않은 것이에요.', '클래스 안의 속성 목록은 자료에 없어 그리지 않아요.'] }
    }
    /* ── 모듈 — 파일마다 주요 함수와 파일끼리 쓰는 관계 ── */
    function modules(S, max, thin) {
      const all = [...S.files.values()], C = data.C, Y = data.Y, ids0 = new Set(all.map((f) => f.i)), deg = {}, calls = (i) => list(Y.in, i).length, SHOW = 3
      all.forEach((f) => list(C.out, f.i).forEach(([b]) => { if (ids0.has(b)) { deg[f.i] = (deg[f.i] || 0) + 1; deg[b] = (deg[b] || 0) + 1 } }))
      const ord = all.sort((a, b) => b.syms.length * 2 + (deg[b.i] || 0) - a.syms.length * 2 - (deg[a.i] || 0) || (a.p < b.p ? -1 : 1)), uses = (a, b) => list(C.out, a.i).some(([j]) => j === b.i), pick = choose(ord, max, (f) => f.syms.length * 2 + (deg[f.i] || 0), (a, b) => uses(a, b) || uses(b, a)), ids = new Set(pick.map((f) => f.i)), edges = []
      pick.forEach((f) => list(C.out, f.i).forEach(([b, w]) => { if (ids.has(b)) edges.push({ a: f.i, b, w, t: '씀 ' + w + '번', guess: !!(data.soft && data.soft.has(f.i + ',' + b)) }) }))
      const row = (f, c) => { const l = twins(Y, f.i, c.n); return { c, i: l.find((i) => c.at.has(Y.syms[i][3])) ?? l[0], lv: vague(Y, c, l) ? 'etc' : c.lv } }
      const boxes = pick.map((f) => {
        const s = f.syms.map((c) => row(f, c)).sort((a, b) => (b.i == null ? 0 : calls(b.i)) - (a.i == null ? 0 : calls(a.i)) || a.c.l - b.c.l)
        return { id: f.i, group: dir(f.p), h: 44 + (f.lv === 'fact' ? 0 : 17) + 19 * (Math.min(SHOW, s.length) + (s.length > SHOW || !s.length ? 1 : 0)), lv: f.lv, name: base(f.p), says: f.p, sub: '', go: { id: 'f:' + f.p, lv: f.lv, why: f.why.slice(0, 8), has: s.map(({ c, i, lv }) => ['c:' + c.p + '#' + c.n, c.n, i == null ? c.l : Y.syms[i][3], lv]) },
          kids: [...s.slice(0, SHOW).map(({ c, lv }) => line('', c.n + '()', lv === 'ai' ? 'AI' : lv === 'etc' ? '모름' : '')), s.length > SHOW ? line('', '함수 ' + n0(s.length - SHOW) + '개 더', '', 'more') : s.length ? null : line('', '파일 전체', '', 'more')] }
      })
      return { boxes, edges, rest: ord.length - pick.length, total: all.length, what: '파일', none: all.length ? '' : '이어진 코드를 찾지 못했어요. 구현하지 않았다는 뜻은 아니에요.', limit: true, notes: ['상자는 파일이고, 안에 적힌 함수는 고른 피처나 에픽과 이어진 주요 함수예요. 화살표는 쓰는 쪽에서 쓰이는 쪽으로 가요.'] }
    }
    /* ── 아키텍처 — 실제 폴더와 테이블 ── */
    function arch(S, max, v, thin) {
      const C = data.C, all = [...S.files.values()], got = S.tables, few = got.length <= 2
      if (!all.length) return { boxes: [], edges: [], rest: 0, total: 0, what: '폴더', none: '이어진 코드를 찾지 못해 아키텍처를 그릴 수 없어요. 구현하지 않았다는 뜻은 아니에요.', notes: [] }
      const open = new Set(v.open || []), out = [], put = (u, group) => {
        if (u.k === 'd' && open.has(u.id)) { const l = heavy(kids(u)), lim = max * (1 + ((v.more || {})[u.id] || 0)), cutAt = l.length > lim + 1 ? lim : l.length, name = u.name || '맨 위 폴더'; l.slice(0, cutAt).forEach((y) => put(y, { id: u.id, name })); if (cutAt < l.length) out.push({ id: '+' + u.id, rest: u.id, n: l.length - cutAt, fs: l.slice(cutAt).flatMap((y) => y.fs), group: { id: u.id, name } }) } else out.push({ ...u, group })
      }
      folders(all, Math.max(2, max - (got.length ? (few ? got.length : 1) : 0))).forEach((u) => put(u, null))
      const where = new Map(); out.forEach((u) => u.fs.forEach((f) => where.set(f.i, u.id)))
      const T = '#tables', tOpen = open.has(T), tl = few ? got : tOpen ? got.slice(0, max * (1 + ((v.more || {})[T] || 0))) : [], tAt = new Map(tl.map((t) => [t.id, 't:' + t.id])), W = {}
      const link = (a, b, w, soft) => { if (!a || !b || a === b) return; const k = a + '\n' + b, e = W[k] = W[k] || { a, b, w: 0, guess: true }; e.w += w; if (!soft) e.guess = false }
      all.forEach((f) => { list(C.out, f.i).forEach(([b, w]) => link(where.get(f.i), where.get(b), w, data.soft && data.soft.has(f.i + ',' + b))); list(S.use, f.i).forEach((t) => link(where.get(f.i), tAt.get(t) || (got.length ? T : ''), 1)) })
      const edges = Object.values(W).sort((a, b) => b.w - a.w), H = 94, boxes = out.map((u) => {
        const lv = best(u.fs), nf = u.fs.reduce((s, f) => s + f.syms.length, 0), count = '파일 ' + n0(u.fs.length) + (nf ? ' · 함수 ' + n0(nf) : ''), G = u.group ? { group: u.group.name, gid: u.group.id } : {}
        if (u.rest) return { id: u.id, h: H, name: n0(u.n) + '개 더', sub: count, more: u.rest, ...G }
        const f = u.k === 'f' ? u.fs[0] : null, d = f ? A.fileNote(C.files[f.i], data.N) : A.dirNote(C.about, data.N, u.name + (u.direct ? '/*' : '')), top = f ? f.syms.slice(0, 2).map((c) => c.n + '()').join(' · ') : ''
        return { id: u.id, h: H, lv, ...G, name: f ? u.name : tail(u.name), sub: f ? (f.syms.length ? '함수 ' + n0(f.syms.length) : '파일') : (u.direct ? '바로 든 ' : '') + count, say: d || (top ? { d: top } : null), says: f ? f.p : u.name, folder: f ? '' : u.id, go: f ? { id: 'f:' + f.p, lv: f.lv, why: f.why.slice(0, 8), has: f.syms.map((c) => ['c:' + c.p + '#' + c.n, c.n, c.l, c.lv]) } : null }
      })
      const names = new Map(((data.E && data.E.sets) || []).flatMap((s, k) => s.tables.map((t) => [t.id, A.tableSays(data.N, k, t)])))
      if (got.length && !few && !tOpen) boxes.push({ id: T, h: H, name: '테이블 ' + n0(got.length) + '개', sub: '고른 항목과 이어짐', say: { d: got.slice(0, 3).map((t) => tname(t.id)).join(' · ') + (got.length > 3 ? ' 외' : '') }, folder: T, db: true })
      tl.forEach((t) => boxes.push({ id: 't:' + t.id, h: H, name: tname(t.id), sub: '테이블', say: names.get(t.id), lv: t.lv, db: true, ...(tOpen ? { group: '테이블', gid: T } : {}), go: { id: 't:' + t.id, lv: loose(t.lv) ? 'etc' : t.lv, why: t.why.slice(0, 8) } }))
      if (tOpen && got.length > tl.length) boxes.push({ id: '+' + T, h: H, name: '테이블 ' + n0(got.length - tl.length) + '개 더', sub: '테이블', more: T, group: '테이블', gid: T, db: true })
      if (tOpen) edges.forEach((e) => { if (e.b === T) e.b = '+' + T })
      return { boxes, edges, strong: true, rest: 0, total: all.length, what: '파일', none: '', notes: ['상자는 폴더와 파일이에요. 화살표는 쓰는 쪽에서 쓰이는 쪽으로 가요. 상자마다 가장 많이 쓰는 관계를 선 두 개씩만 그렸어요. 상자에 마우스를 올리거나 키보드로 이동하면 나머지 선도 보여요.', '코드에 적힌 내용에서 바로 알 수 있는 관계만 선으로 그려요. 화면이 서버에 HTTP로 요청하는 것처럼 실행할 때 이어지는 관계는 자료에 없어 선이 없어요.'] }
    }

    /* 상자와 선을 그린다. compose 가 자리를 정하고 paint 가 그린다 — 「아키텍처」 칸과 같은 것 */
    function picture(P, N, on, kind) {
      const W = N.w - 26, thin = W < 480, pic = el('div', { class: 'at-pic sd-pic' + (kind === 'a' ? '' : ' erd'), 'data-sd-boxes': P.boxes.length, 'data-sd-lines': P.edges.length }), v = N.v, id = ++seq
      const list2 = P.boxes.map((b) => (thin && kind !== 'a' && b.name.length > 17 ? { ...b, h: b.h + 17, two: true } : b))          // 좁으면 긴 이름을 두 줄로
      if (P.rest) list2.push({ id: '+', h: 54, name: P.what + ' ' + n0(P.rest) + '개 더', sub: '눌러서 더 보기', more: v.tab })
      const per = thin ? 2 : Math.min(kind === 'a' ? 4 : W > 880 ? 4 : 3, Math.max(2, list2.length)), E = P.edges, max = Math.max(1, ...E.map((e) => e.w))
      /* 선이 너무 많으면 상자마다 굵은 둘만 — 나머지는 그 상자로 갔을 때 */
      const show = P.strong || E.length > list2.length * 1.6 ? A.strongest(list2.map((b) => b.id), E.slice().sort((a, b) => (b.up ? 1 : 0) - (a.up ? 1 : 0) || b.w - a.w)) : new Set(E)
      E.forEach((e) => { if (e.up) show.add(e) })
      const L = A.compose(list2, [...show], E, { W, per, gx: thin ? 18 : 32, gy: thin ? 40 : 46, max: thin ? 190 : 250, tight: true }), by = new Map(list2.map((b) => [b.id, b])), defs = svg('defs', {})
      const mk = (name, d, refX, cls) => { const k = svg('marker', { id: 'sd' + id + name, viewBox: '-1 -8 16 16', refX, refY: 0, markerWidth: 16, markerHeight: 16, markerUnits: 'userSpaceOnUse', orient: 'auto', class: cls }); k.appendChild(svg('path', { d })); defs.appendChild(k) }
      mk('arr', 'M4 -4L12 0L4 4z', 12, 'at-arr'); mk('arrout', 'M4 -4L12 0L4 4z', 12, 'at-arr out'); mk('arrin', 'M4 -4L12 0L4 4z', 12, 'at-arr in'); mk('up', 'M1 -6L12 0L1 6z', 12, 'sd-up'); mk('many', 'M0 -6L11 0L0 6', 0, 'at-foot-mk'); mk('one', 'M6 -6V6', 12, 'at-foot-mk'); mk('ones', 'M6 -6V6', 0, 'at-foot-mk')
      const url = (n) => 'url(#sd' + id + n + ')'
      const attr = (e, c) => (kind === 't' ? { 'stroke-width': 1.4, 'marker-start': url(e.many ? 'many' : 'ones'), 'marker-end': url('one') } : { 'stroke-width': e.up ? 1.8 : (1 + 2.4 * Math.sqrt(e.w / max)).toFixed(1), 'marker-end': url(e.up ? 'up' : 'arr' + c), style: e.guess ? 'stroke-dasharray:1.5 5;stroke-linecap:round' : e.own ? 'stroke-dasharray:none' : '' })
      A.paint(pic, L, W, E, show, defs, attr, (k) => {
        const b = by.get(k), on1 = v.at && b.go && v.at.id === b.go.id
        const act = b.more ? () => on.change((z) => { z.more = { ...z.more, [b.more]: ((z.more || {})[b.more] || 0) + 1 } }, '+') : b.folder ? () => on.change((z) => { z.open = (z.open || []).concat(b.folder) }, b.folder) : () => on.pick(b.go, k)
        const mate = [...new Set(E.filter((e) => e.a === k || e.b === k).map((e) => (by.get(e.a === k ? e.b : e.a) || {}).name).filter(Boolean))]          // 선은 눈으로만 보이므로 이어진 상자를 글로도
        const label = b.name + (b.more || b.folder ? ', 눌러서 펼치기' : '') + (LV[b.lv] ? ', ' + LV[b.lv] : '') + (b.sub ? ', ' + b.sub : '') + (mate.length ? ', 이어진 상자 ' + n0(mate.length) + '개: ' + mate.slice(0, 6).join(', ') : '')
        return el('button', { type: 'button', class: 'at-node sd-n ' + (kind === 'a' ? '' : 'tbl ') + (b.lv || '') + (b.more ? ' rest' : '') + (b.db ? ' db' : '') + (on1 ? ' pk' : '') + (b.two ? ' two' : ''), 'data-sd-box': String(b.go ? b.go.id : b.folder || b.more ? (b.more ? '+' : '') + (b.folder || b.more) : k), 'aria-label': label, 'aria-pressed': b.go ? String(!!on1) : null, title: (b.says || b.name) + (b.say && b.say.d ? '\n' + b.say.d : ''), onclick: (e) => { e.stopPropagation(); act() } },
          kind === 'a' || b.more ? [el('span', { class: 'at-n-t' }, [el('b', { class: 'mono', text: b.name }), b.folder ? el('i', { class: 'sd-plus', 'aria-hidden': 'true', text: '+' }) : null]), el('span', { class: 'sd-sub' }, [tag(b.lv), el('span', { text: b.sub })]), b.say ? el('span', { class: 'at-n-d' }, [A.mark(b.say), b.say.d]) : null]
            : [el('b', { class: 'mono at-t-h', text: b.name }), tag(b.lv) || b.sub ? el('span', { class: 'sd-sub' }, [tag(b.lv), el('span', { text: b.sub || '' })]) : null, ...b.kids])
      })
      /* 막 그린 그림이 가만히 있는 마우스 밑으로 들어온 것은 올린 것이 아니다 — 손이 움직일 때까지 흐리게 하지 않는다 */
      let moved = false
      pic.addEventListener('mouseenter', (e) => { if (!moved && e.target !== pic) e.stopPropagation() }, true)
      pic.addEventListener('mousemove', (e) => { if (moved || !(e.movementX || e.movementY)) return; moved = true; const n = e.target.closest('.at-node'); if (n) n.dispatchEvent(new MouseEvent('mouseenter')) })
      /* 펼친 폴더의 테두리에는 접는 단추 — 이름은 잘리지 않게 도움말로도 */
      const gids = new Map(list2.filter((b) => b.gid).map((b) => [b.group, b.gid]))
      pic.querySelectorAll('.at-frame').forEach((n, i) => { const f = L.frames[i], g = gids.get(f.name); n.firstChild.textContent = f.name; n.title = f.name; if (g) n.appendChild(el('button', { type: 'button', class: 'sd-fold', 'data-sd-close': g, 'aria-label': f.name + ' 접기', onclick: (e) => { e.stopPropagation(); on.change((z) => { z.open = z.open.filter((y) => y !== g) }, g) } }, '접기')) })
      return pic
    }

    /* 그림 칸 하나 — 제목 · 고르는 줄 · 그림 · 읽는 법. on: { change(fn, 초점을 둘 것), pick(고른 것) } */
    function make(N, on) {
      const [kind, owner] = [N.id.slice(2, 4), N.id.slice(5)], v = N.v = N.v || {}, specs = specsOf(owner), thin = N.w < 500, max = FIRST[thin ? 'thin' : N.w > 880 ? 'big' : 'wide'], S = scopeOf(M, x, specs, data.C, data.R, v.ch, kind === 'ds' ? data.Y : null), lim = (k) => max[k] * (1 + ((v.more || {})[k] || 0))
      const draws = kind === 'ar' ? { a: () => arch(S, max.a, v, thin) } : { t: () => tables(S, lim('t'), thin), c: () => classes(S, lim('c'), thin), m: () => modules(S, lim('m'), thin) }, P = Object.fromEntries(Object.keys(draws).map((k) => [k, draws[k]()]))
      /* 처음 볼 것: 테이블이 있으면 테이블, 클래스가 충분하면 클래스, 아니면 모듈. 메서드도 관계도 없는 형 선언뿐이면 클래스로 시작하지 않는다 */
      const tab = kind === 'ar' ? 'a' : v.tab || (v.tab = P.t.total ? 't' : P.c.total > 2 && !P.c.bare ? 'c' : 'm'), D = P[tab], who = h.title(owner), sha = String((tab === 't' && o.inline.sha && o.inline.sha('erd')) || data.C.commit || ''), btn = (key, text, fn, more2) => el('button', { type: 'button', class: 'btn sm', 'data-sd-do': key, onclick: (e) => { e.stopPropagation(); fn() }, ...more2 }, text)
      const head = el('div', { class: 'sd-head' }, [el('b', { class: 'sd-t' }, [who, ' · ', TITLE[kind]]),
        kind === 'ds' ? el('div', { class: 'sd-tabs', role: 'group', 'aria-label': '볼 그림' }, ['t', 'c', 'm'].map((k) => el('button', { type: 'button', class: 'lv-chip', 'aria-pressed': String(k === tab), 'data-sd-tab': k, onclick: (e) => { e.stopPropagation(); if (k !== tab) on.change((z) => { z.tab = k; z.at = null }, 'tab') } }, [TAB[k] + ' ', el('b', { class: 'num', text: P[k].unknown ? '–' : n0(P[k].total) })]))) : null,
        (v.open && v.open.length) || (v.more && Object.keys(v.more).length) ? btn('reset', '이 그림 처음으로', () => on.change((z) => { z.open = []; z.more = {} }, 'reset')) : null])
      const few = kind === 'ds' && tab === 'm' && (P.c.total < 3 || P.c.bare) ? (P.c.total > 2 ? '클래스 ' + P.c.total + '개에 메서드도 서로 이어진 관계도 없어 파일과 함수의 관계를 먼저 보여요.' : P.c.total ? '클래스가 ' + P.c.total + '개뿐이라 파일과 함수의 관계를 먼저 보여요.' : data.K ? '고른 피처나 에픽에는 클래스가 없어 파일과 함수의 관계를 보여요.' : '') : ''
      const box = el('div', { class: 'sd', 'data-sd': kind, 'data-sd-tab-on': tab, 'data-sd-of': owner, style: 'width:' + N.w + 'px' }, [head, few ? el('p', { class: 'sd-note', text: few }) : null,
        D.none ? el('p', { class: 'sd-none', 'data-sd-none': tab, text: D.none }) : picture(D, N, on, tab),
        el('div', { class: 'sd-foot' }, [
          S.extra ? el('label', { class: 'sd-ch' }, [el('input', { type: 'checkbox', checked: v.ch ? 'checked' : null, 'data-sd-do': 'change', onclick: (e) => e.stopPropagation(), onchange: () => on.change((z) => { z.ch = !z.ch }, 'change') }), '같은 change에서 함께 바뀌었을 뿐인 코드 ' + n0(S.extra) + '곳도 넣기']) : null,
          el('p', { class: 'sd-note', 'data-sd-commit': sha }, [D.none ? '' : 'am'.includes(tab) && !data.soft ? '점선 상자는 AI가 추정해 이은 것이라 확실하지 않아요. 화살표에도 추정한 것이 있지만, 아직 이 저장소에는 이를 구분할 자료가 없어 모두 실선으로 보여요. 다음 자동 갱신이 끝나면 추정한 화살표는 점선으로 보여요. · ' : '점선 상자와 점선 화살표는 추정이라 확실하지 않아요. · ', '바탕 커밋 ', el('span', { class: 'mono', text: sha.slice(0, 8) })])])])
      /* 읽는 법은 곁의 설명에 — 그림 칸이 길어지지 않게 */
      box.notes = (D.none ? [] : D.notes.filter(Boolean)).concat(S.lost ? ['삭제되거나 이름이 바뀌어 지금 코드에서 찾지 못한 함수나 파일 ' + n0(S.lost) + '곳은 그림에 나오지 않아요.'] : [])
      return box
    }
    return { load, make, TITLE }
  }
  Object.assign(window.CB_SPECDRAW, { scopeOf, folders, kids, FIRST })
})()

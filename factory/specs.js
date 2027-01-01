// (spec-epic-feature-story) 화면의 말: 저장소 → 에픽(업무 묶음) → 피처(스펙) → 유저 스토리 · 예외 상황 · 기능 요구사항(요구) → Acceptance Criteria(시나리오) → 테스트 · 구현한 코드. 이름과 칩은 atlas.js 의 CB_UNITS 한 곳에서 정하고, 자료의 꼴과 주소는 옛 이름 그대로 읽는다.
// (v1.42 spec-first-trace-to-code) 「스펙」 칸 — 저장소 → 업무 묶음 → 스펙 → 요구(시나리오) → 구현한 코드 · 시험. app.js 가 도우미를 넘겨 부른다(window.CB_SPECS(h)).
// 자료는 아키텍처와 같은 탭에서 읽는다(atlas.js 의 doc): specs · spec-<h>(본문) · trace(요구와 코드의 이음 — 적힌 사실) · groups(묶음 · 관련 원칙 · 추정 — 모델이 정한 것).
// 이음마다 어떻게 알았는지를 갈라 보인다: 번호 · 이름이 적힘 → AI 추정 → 같은 change 만 앎(함께 고친 여럿 가운데 어느 것인지는 모름). 코드를 찾지 못한 요구도 그대로 보인다.
// (spec-map-first) 「스펙」을 누르면 관계도가 먼저 나온다. 자리(A.at): { t:'m', id:'' } = 저장소 관계도, { t:'m', id:스펙 } = 그 스펙에서 시작한 관계도, null = 목록의 첫 화면, 나머지는 목록과 글.
(function () {
  'use strict'
  window.CB_SPECS = function (h) {
    const { S, $, el, add, clear, svgIcon, mdBox, rel, fmtFull, parseTime } = h
    const U = window.CB_UNITS, chip = (k) => U.chip(el, k), nameOf = (q) => U.UNIT[U.of(q)]
    const PIC = 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5'
    const A = { repo: '', at: null, back: [], q: '', only: '', more: {}, seq: 0, sig: '', ix: {}, graph: '', pick: '', kept: null, site: '' }   // graph: 관계도에서 펼쳐 둔 것(주소의 so) · pick: 찾기에서 고른 것 · kept: 그려 둔 관계도(글을 보고 돌아오면 그대로) · site: (v1.61) 겹쳐 볼 사이트 번호(주소의 st)
    const n0 = (n) => Number(n || 0).toLocaleString('ko-KR')
    const base = (p) => p.slice(p.lastIndexOf('/') + 1), dir = (p) => (p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '')
    const LV = { fact: ['적힌 근거', '코드나 테스트에 번호나 함수 이름이 그대로 적혀 있어요'], ai: ['AI 추정', '적힌 근거가 없어 AI가 코드를 읽고 골랐어요. 틀릴 수 있으니 코드를 열어 확인해 주세요.'], change: ['change만 같음', '같은 change에서 함께 고친 코드예요. 어느 것이 구현한 코드인지는 몰라요.'], none: ['못 찾음', '이어진 코드를 찾지 못했어요. 구현하지 않았다는 뜻은 아니에요.'] }
    const LVS = Object.keys(LV)
    const atlas = () => h.atlas()
    const row = (repo = A.repo) => atlas().row('specs', repo)
    const has = (repo) => { const r = row(repo); return !!(r && r.commit) }
    const repos = () => atlas().repos().filter(has)
    const on = () => atlas().on() && repos().length > 0

    /* 첫 화면 — 관계도가 기본이고, 「목록」을 고르면 그 기기에서는 목록 */
    const VIEW = 'change-board-spec-view', MAP = () => ({ t: 'm', id: '' }), isMap = () => !!A.at && A.at.t === 'm'
    const likes = () => { if (h.local) return 'map'; try { return localStorage.getItem(VIEW) === 'list' ? 'list' : 'map' } catch (e) { return 'map' } }
    const first = () => (likes() === 'list' ? null : MAP())

    /* ── 켜고 끄기 · 주소 ── */
    function apply() {
      const y = on()
      if (y) ensureDom()
      if ($('spTab-specs')) $('spTab-specs').hidden = !y
      if (!y) return
      if (!repos().includes(A.repo)) { const u = fromUrl(); A.repo = repos().includes(u.repo) ? u.repo : repos()[0]; A.at = u.repo === A.repo ? u.at : first(); A.graph = u.repo === A.repo && isMap() ? graphUrl() : ''; A.site = u.repo === A.repo ? siteUrl() : '' }
      const sig = JSON.stringify(repos().map((r) => { const x = row(r); return [r, x.atText, x.state, x.sum, x.ready] }))
      if (sig !== A.sig) { A.sig = sig; A.ix = {}; if (S.space === 'specs') render() }
    }
    const unpack = (t) => { const m = /^([gebqnm]):([\s\S]*)$/.exec(t || ''); return m ? { t: m[1], id: m[2] } : null }
    function fromUrl() {
      try {
        const q = new URLSearchParams(location.search)
        if (q.get('sr')) return { repo: q.get('sr'), at: q.get('sn') ? unpack(q.get('sn')) : first() }   // 자리가 적히지 않은 주소는 칸을 누른 것과 같다. 목록의 첫 화면은 sn=l: 로 적는다
        if (q.get('ad') === 'specs' || /^e:/.test(q.get('an') || '')) return { repo: q.get('ar') || atlas().repos()[0], at: unpack(q.get('an')) }   // 옛 주소 — 아키텍처 안에 있던 때
      } catch (e) { /* 없음 */ }
      return { repo: '', at: null }
    }
    const graphUrl = () => { try { return new URLSearchParams(location.search).get('so') || '' } catch (e) { return '' } }
    const siteUrl = () => { try { const t = new URLSearchParams(location.search).get('st') || ''; return /^ST-\d{4,6}$/.test(t) ? t : '' } catch (e) { return '' } }
    const isOld = () => { try { const q = new URLSearchParams(location.search); return q.get('space') === 'atlas' && (q.get('ad') === 'specs' || /^e:/.test(q.get('an') || '')) } catch (e) { return false } }
    function toUrl() {
      try {
        const u = new URL(location.href), here = S.space === 'specs', put = (k, v) => (v ? u.searchParams.set(k, v) : u.searchParams.delete(k))
        if (!onMap()) { steps(0); tell({ repo: A.repo, node: null }) }
        put('sr', here && A.repo); put('sn', here && (A.at ? A.at.t + ':' + A.at.id : 'l:')); put('so', here && isMap() && A.graph); put('st', here && A.site)
        history.replaceState(null, '', u.pathname + u.search + u.hash)
      } catch (e) { /* 없음 */ }
    }

    /* ── 자료 ── */
    const doc = (name, repo) => atlas().doc(name, repo)
    async function load(repo = A.repo) {
      const r = row(repo), key = repo + '\n' + r.atText + r.sum
      if (!A.ix[key]) {
        let bad = null           // 아직 없는 자료는 없는 대로, 있는데 읽지 못한 것은 까닭을 들고 간다(관계 그림이 「찾지 못함」과 가른다)
        const soft = (e) => { if (!e || e.code !== 'absent') bad = bad || e; return null }
        A.ix[key] = Promise.all([doc('specs', repo), doc('trace', repo).catch(soft), doc('groups', repo).catch(soft)]).then(([s, t, g]) => Object.assign(index(repo, s.specs, t, g), { bad, again: () => { delete A.ix[key]; render({}) } }))
        A.ix[key].catch(() => { delete A.ix[key] })
      }
      return A.ix[key]
    }
    function index(repo, specs, t, g) {
      const x = { repo, specs: specs.slice(), by: {}, code: (t && t.code) || [], changes: (t && t.changes) || [], rules: (t && t.rules) || [], commit: t && t.commit, traced: !!t, late: !!(t && t.commit && row(repo) && row(repo).commit && t.commit !== row(repo).commit), order: t ? t.specs.map((s) => s.p) : [], groups: [], of: {}, g: g || { groups: [], specs: {}, rules: {}, code: {}, tests: {}, asked: {} } }
      const T = {}
      ;(t ? t.specs : []).forEach((s, i) => { T[s.p] = i })
      const links = {}
      ;(t ? t.links : []).forEach((l) => { const k = l[0] + ',' + l[1]; (links[k] = links[k] || []).push(l) })
      x.specs.forEach((s) => {
        const si = T[s.p], ts = si == null ? null : t.specs[si], ai = x.g.code[s.p] || {}, ait = x.g.tests[s.p] || {}, asked = new Set(x.g.asked[s.p] || [])
        s.ch = ts ? ts.ch : []
        s.reqs = (ts ? ts.reqs : []).map((r, ri) => {
          const q = { s, key: r[0], name: r[1], line: r[2], end: r[3], scns: r[4], ch: r[5], links: links[si + ',' + ri] || [], ai: ai[r[0]] || [], ait: ait[r[0]] || [], asked: asked.has(r[0]) }, made = (test) => q.ch.some((c) => x.changes[c][4].some((y) => !!x.code[y[0]][4] === test))
          const code = q.links.some((l) => !x.code[l[3]][4])
          q.tests = new Set(q.links.filter((l) => x.code[l[3]][4]).map((l) => l[3])).size
          q.lv = code ? 'fact' : q.ai.length ? 'ai' : made(false) ? 'change' : 'none'
          q.tlv = q.tests ? 'fact' : q.ait.length ? 'ai' : made(true) ? 'change' : 'none'
          return q
        })
        s.n = tally(s.reqs)
        x.by[s.p] = s
        s.g = (x.g.specs[s.p] || [])[0] || ''
      })
      const recent = (a, b) => (b.at || '').localeCompare(a.at || '')
      x.groups = x.g.groups.map(([id, name, about, by, others]) => ({ id, name, about, by, others: others || [], specs: x.specs.filter((s) => s.g === id).sort(recent) })).filter((y) => y.specs.length)
      x.groups.sort((a, b) => b.specs.length - a.specs.length || (a.name < b.name ? -1 : 1))
      const known = new Set(x.groups.map((y) => y.id)), loose = x.specs.filter((s) => !known.has(s.g)).sort(recent)
      if (loose.length) x.groups.push({ id: '-', name: '에픽 없음', about: x.groups.length ? 'AI가 아직 에픽을 정하지 못한 피처예요.' : '아직 피처를 에픽으로 묶지 않았어요. 다음 자동 갱신 뒤에 다시 보세요.', others: [], specs: loose })
      x.groups.forEach((y) => { y.n = tally(y.specs.flatMap((s) => s.reqs)) })
      return x
    }
    function tally(reqs) { const n = { all: reqs.length, says: U.says(reqs), t: {} }; LVS.forEach((k) => { n[k] = 0; n.t[k] = 0 }); reqs.forEach((q) => { n[q.lv]++; n.t[q.tlv]++ }); return n }
    const groupOf = (x, s) => x.groups.find((g) => g.specs.includes(s))
    const reqId = (q) => q.s.p + '#' + q.key

    /* 거꾸로 — 파일이나 함수가 지키는 요구(아키텍처가 부른다) → { reqs: [{q, lv, why}], changes: [번호] } */
    async function reqsOf(repo, path, name) {
      if (!has(repo)) return null
      const x = await load(repo), hit = (c) => c[0] === path && (name == null || c[1] === name), out = new Map(), chg = []
      const put = (q, lv, why) => { const o = out.get(q); if (!o || LVS.indexOf(lv) < LVS.indexOf(o.lv)) out.set(q, { q, lv, why }) }
      const few = new Set()
      x.changes.forEach((c, i) => { if (c[4].some((y) => hit(x.code[y[0]]))) { chg.push(i); if (c[3] && c[3] <= 3) few.add(i) } })
      x.specs.forEach((s) => s.reqs.forEach((q) => {
        const l = q.links.find((y) => hit(x.code[y[3]]))
        if (l) put(q, 'fact', evText(l))
        const c = q.ch.find((y) => few.has(y))
        if (c != null) put(q, 'change', x.changes[c][0])
        const a = q.ai.concat(q.ait).find(hit)
        if (a) put(q, 'ai', a[3])
      }))
      return { x, reqs: [...out.values()].sort((a, b) => LVS.indexOf(a.lv) - LVS.indexOf(b.lv)), changes: chg.filter((c) => !few.has(c)) }
    }

    /* ── 움직이기 ── */
    const here = () => ({ repo: A.repo, at: A.at, only: A.only, graph: A.graph, site: A.site, y: window.scrollY })
    /* 관계도가 전체 화면이면 먼저 돌아온 뒤에 넘어간다 */
    function out(fn) {
      const p = window.CB_SPECGRAPH && window.CB_SPECGRAPH.leave(), g = A.kept && A.kept.g
      const next = () => (onMap() && g && g.depth() && !h.local ? popped(() => steps(0)).then(fn) : fn())          // 안으로 들어간 만큼 넣어 둔 방문 기록도 걷힌 뒤에
      if (p) p.then(next); else next()
    }
    const popped = (act) => new Promise((ok) => { const t = setTimeout(ok, 500); window.addEventListener('popstate', () => { clearTimeout(t); ok() }, { once: true }); act() })
    function go(at, repo) { out(() => goTo(at, repo)) }
    function goTo(at, repo) {
      A.back.push(here())
      if (A.back.length > 60) A.back.shift()
      Object.assign(A, { at, repo: repo || A.repo, site: repo && repo !== A.repo ? '' : A.site, q: '', more: {}, only: '', graph: '' })
      if (at && at.t === 'm' && !at.id && A.kept && A.kept.key === A.repo + '\n') A.graph = A.kept.text          // 저장소 관계도로 돌아오면 펼쳐 둔 그대로
      render({ focus: true })
    }
    /* 「관계도 / 목록」 — 보던 것을 따라 바꾼다. 고른 값은 이 기기에 남는다 */
    function mode(to, once) {
      if (!h.local && !once) try { localStorage.setItem(VIEW, to) } catch (e) { /* 없음 */ }
      const a = A.at, was = isMap() ? 'map' : 'list', spec = a && 'ebq'.includes(a.t) ? a.id.split('#')[0] : ''
      if (to === was) { if (a && a.id) go(to === 'map' ? MAP() : null); return }
      if (to === 'list') { go(a.id ? { t: 'e', id: a.id } : null); return }
      if (a && a.t === 'g') A.pick = 'w:' + a.id
      if (a && a.t === 'q') A.pick = 'q:' + a.id
      go(spec ? { t: 'm', id: spec } : MAP())
    }
    /* 「스펙」 탭을 누름 — 처음 들어올 때는 고른 첫 화면, 이미 이 칸이면 첫 화면으로 */
    function tab(again) {
      if (!on()) return
      if (!again) { if (!A.at) Object.assign(A, { at: first(), graph: '' }); return }
      const f = first()
      if (JSON.stringify(f) !== JSON.stringify(A.at)) go(f)
    }
    /* 관계도에서 찾은 것을 누름 — 글로 넘어가지 않고 그림의 그 자리로 */
    function pick(at) { const id = (at.t === 'g' ? 'w' : at.t) + ':' + at.id; A.pick = id; if (isMap() && !A.at.id) { A.q = ''; render() } else go(MAP()) }
    const to = (at) => (A.q && isMap() ? pick(at) : go(at))
    function back() { const b = A.back.pop(); if (!b) return; if (b.ret) { b.ret(); return } Object.assign(A, { more: {}, q: '' }, b); render({ y: b.y }) }
    function ret() { const b = here(), stack = A.back.slice(); return () => { Object.assign(A, b, { back: stack }); h.show('specs'); render({ y: b.y }) } }   // 다른 칸에서 「뒤로」로 돌아올 자리
    function open(repo, at, from) { Object.assign(A, { repo: repos().includes(repo) ? repo : A.repo, site: '', at, q: '', only: '', more: {}, graph: '', pick: '', back: from ? [{ ret: from }] : [] }); h.show('specs'); render({ focus: true }) }

    /* ── 틀 ── */
    function ensureDom() {
      if ($('specsView')) return
      h.putTab(el('button', { type: 'button', class: 'sp', role: 'tab', id: 'spTab-specs', 'data-space': 'specs', 'aria-selected': 'false', 'aria-controls': 'specsView', tabindex: '-1' }, [svgIcon(PIC), '스펙']))
      $('qaView').after(el('section', { class: 'qv at sx', id: 'specsView', 'aria-labelledby': 'specsTitle', role: 'tabpanel', hidden: true }, [
        el('div', { class: 'qv-head' }, [el('h2', { id: 'specsTitle', text: '스펙' }), el('span', { class: 'faint small', text: '에픽 → 피처 → 유저 스토리 순서로 눌러 구현한 코드와 테스트까지 볼 수 있어요.' })]),
        el('div', { class: 'lv-chips', id: 'sxRepos', role: 'group', 'aria-label': '저장소' }),
        el('div', { id: 'sxStatus' }),
        el('div', { class: 'sx-row' }, [el('div', { class: 'seg', role: 'radiogroup', 'aria-label': '스펙 보기', id: 'sxMode' }, [['map', '관계도', 'M4 12h4M8 12c4 0 3-6 7-6M8 12c4 0 3 6 7 6M8 12h7M15 4h5v4h-5zM15 10h5v4h-5zM15 16h5v4h-5z'], ['list', '목록', 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01']].map(([k, t, p]) => el('button', { type: 'button', role: 'radio', 'data-sx-mode': k, 'aria-checked': 'false', onclick: () => mode(k) }, [svgIcon(p), t]))),
          el('form', { class: 'at-find', role: 'search', onsubmit: (e) => e.preventDefault() }, [el('label', { class: 'at-sr', for: 'sxQ', text: '이 저장소의 스펙에서 찾기' }),
          el('input', { type: 'search', id: 'sxQ', autocomplete: 'off', placeholder: '에픽 · 피처 · 유저 스토리 · 함수 이름이나 번호로 찾기' })])]),
        el('div', { id: 'sxBody' }),
      ]))
      let t = 0
      $('sxQ').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { A.q = $('sxQ').value.trim(); body() }, 180) })
    }
    function status() { if ($('sxStatus') && A.repo) add(clear($('sxStatus')), atlas().statusBox(A.repo, 'specs')) }
    function render(opt) {
      if (!$('specsView') || !on()) return
      const rs = clear($('sxRepos'))
      repos().forEach((r) => rs.appendChild(el('button', { type: 'button', class: 'lv-chip', 'aria-pressed': String(r === A.repo), 'data-sx-repo': r,
        onclick: () => { const at = isMap() ? MAP() : null; if (r === A.repo && !(A.at && A.at.id) && !A.q) return; Object.assign(A, { repo: r, at, site: '', graph: '', pick: '', back: [], q: '', only: '', more: {} }); render() } }, r)))
      status()
      $('sxQ').value = A.q
      document.querySelectorAll('#sxMode button').forEach((b) => { const y = b.dataset.sxMode === (isMap() ? 'map' : 'list'); b.setAttribute('aria-checked', String(y)) })
      toUrl()
      body(opt)
    }
    async function body(opt = {}) {
      const box = $('sxBody'), my = ++A.seq, r = row()
      if (!r) return
      const K = A.kept
      if (K && K.g && K.box.isConnected && K.box.offsetWidth) K.look = K.g.look()          // 그림을 떼기 전에 보던 자리를 적어 둔다
      if (isMap()) graphLib().catch(() => {})          // 자료와 함께 받아 첫 그림이 빨리 나오게
      if (!r.ready) { clear(box).appendChild(note('자료를 시트에 싣는 중이에요 — 잠시 뒤 다시 보세요.')); return }
      const slow = setTimeout(() => { if (my === A.seq) clear(box).appendChild(el('p', { class: 'at-wait', role: 'status', text: '스펙을 읽는 중…' })) }, 150)
      let kids
      try { const x = await load(); SV = await over(x); if (SV && my === A.seq && A.site !== SV.site) { A.site = SV.site; toUrl() } kids = [SV && SV.bar(), A.q ? search(x) : await view(x)] } catch (e) {
        kids = [note('자료를 읽지 못했어요 — ' + ((e && e.message) || e), true), el('button', { type: 'button', class: 'btn sm', onclick: () => { A.ix = {}; atlas().forget(); body() } }, '다시 읽기')]
      }
      clearTimeout(slow)
      if (my !== A.seq) return
      add(clear(box), kids)
      if (A.after) { const f = A.after; A.after = null; f() } else if (window.CB_SPECGRAPH) window.CB_SPECGRAPH.leave()          // 관계도가 없는 화면이 됐으면 전체 화면도 끝낸다
      if (opt.focus) { const t = box.querySelector('[data-sx-head]'); if (t) { t.focus({ preventScroll: true }); const top = $('sxStatus').getBoundingClientRect().top + window.scrollY - 70; if (window.scrollY > top) window.scrollTo(0, top) } }
      if (opt.y != null) window.scrollTo(0, opt.y)
      if (opt.site && $('svSite')) $('svSite').focus({ preventScroll: true })
    }
    /* (v1.61 site-spec-overrides) 사이트마다 다르게 쓰는 기능 — 표준 지도 위에 겹칠 것을 sitespec.js 에서 받는다. 자료가 없거나 읽지 못하면 제품 지도 그대로 */
    let SV = null
    const over = async (x) => (h.overlay ? h.overlay(x, await doc('sites', x.repo).catch(() => null), A.site, {
      pick: (st) => { A.site = st; toUrl(); body({ y: window.scrollY, site: true }) }, find: (id, seat) => { const to = isMap() ? id : seat; (isMap() ? pick : go)({ t: to[0], id: to.slice(2) }) } }) : null)
    const svTag = (id) => (SV ? SV.tag(id) : null), svBox = (id) => (SV ? SV.box(id) : null)
    const note = (t, bad) => el('p', { class: 'at-empty' + (bad ? ' bad' : ''), text: t })
    const more = (key, list, n, fn) => {
      const lim = A.more[key] || n, out = list.slice(0, lim).map(fn)
      if (list.length > lim) out.push(el('li', { class: 'at-more' }, el('button', { type: 'button', class: 'btn sm', 'data-sx-more': key, onclick: () => { A.more[key] = lim + n * 3; body({ y: window.scrollY }) } }, '더 보기 · 남은 ' + n0(list.length - lim) + '개')))
      return out
    }
    const crumbs = (list) => el('nav', { class: 'at-crumbs', 'aria-label': '지금 자리' }, [A.back.length ? el('button', { type: 'button', class: 'btn sm', 'data-sx-back': '1', onclick: back }, '← 뒤로') : null,
      el('ol', null, list.map((c, i) => el('li', null, c.on && i < list.length - 1 ? el('button', { type: 'button', class: 'at-link', onclick: c.on }, c.text) : el('span', { 'aria-current': i === list.length - 1 ? 'page' : null, text: c.text }))))])
    const trail = (x, g, s, q) => crumbs([{ text: x.repo + ' 스펙', on: () => go(null) }].concat(g ? { text: g.name, on: () => go({ t: 'g', id: g.id }) } : [], s ? { text: s.id, on: () => go({ t: 'e', id: s.p }) } : [], q ? { text: q.key === q.name ? nameOf(q) : q.key } : []))
    const h3 = (t, x) => el('h3', { tabindex: '-1', 'data-sx-head': '1', text: t, ...x })
    const gh = (x, p, l, at) => { const r = row(x.repo); return r && r.gh && (x.commit || r.commit) ? 'https://github.com/' + r.gh + '/blob/' + (at || x.commit || r.commit) + '/' + p.split('/').map(encodeURIComponent).join('/') + (l ? '#L' + l : '') : '' }
    const ghBtn = (x, p, l, text) => (gh(x, p, l) ? el('a', { class: 'btn sm', href: gh(x, p, l), target: '_blank', rel: 'noopener', 'data-sx-gh': p + ':' + (l || 1) }, text || 'GitHub 에서 보기') : null)

    /* 요구마다 무엇으로 이어졌나 — 띠와 글(색만으로 가르지 않는다) */
    const nums = (n) => LVS.map((k) => (n[k] ? el('span', { class: 'sx-c ' + k, title: LV[k][1] }, [el('i', { class: 'sx-dot ' + k, 'aria-hidden': 'true' }), LV[k][0] + ' ' + n0(n[k])]) : null))
    const line = (n) => LVS.map((k) => n[k]).join('/')
    // full 이면 코드와 시험을 두 줄로, 아니면 시험은 찾은 수만. 「없음」이라고 하지 않는다 — 찾지 못한 것뿐이다
    let TRACED = true   // 이음을 아직 만들지 않은 자료면 셀 것이 없다
    const counts = (n, full) => (!TRACED ? null : !n.all ? el('span', { class: 'sx-counts' }, '유저 스토리·요구사항 항목이 없는 피처') : el('span', { class: 'sx-cs' }, [
      el('b', { class: 'sx-says', 'data-sx-says': '1', text: n.says }),
      el('span', { class: 'sx-counts', 'data-sx-counts': line(n) }, [el('span', { class: 'sx-c-k', text: '구현한 코드' })].concat(nums(n))),
      full ? el('span', { class: 'sx-counts', 'data-sx-tests': line(n.t) }, [el('span', { class: 'sx-c-k', text: '테스트' })].concat(nums(n.t))) : el('span', { class: 'sx-counts' }, [el('span', { class: 'sx-c-k', text: '테스트' }), el('span', { title: '유저 스토리와 요구사항 중 테스트가 이어진 항목 수예요. 테스트에 항목 번호가 적혀 있거나 AI가 관련 테스트로 고른 경우예요.', text: '이어짐 ' + n0(n.t.fact + n.t.ai) + ' / ' + n0(n.all) })])]))
    const lvPill = (k) => el('span', { class: 'pill sx-lv ' + k, 'data-sx-lv': k, title: LV[k][1] }, LV[k][0])

    /* ── 화면 ── */
    async function view(x) {
      TRACED = x.traced
      const at = A.at
      if (!x.specs.length) return note('이 저장소에는 아직 스펙 문서가 없어요.')
      if (!at) return home(x)
      if (at.t === 'g') { const g = x.groups.find((y) => y.id === at.id); if (g) return groupView(x, g) }
      if (at.t === 'n') return missing(x)
      if (at.t === 'm') { const s = x.by[at.id]; if (s || !at.id) return graphView(x, s) }
      if (at.t === 'e' || at.t === 'b') { const s = x.by[at.id]; if (s) return specView(x, s, at.t === 'b') }
      if (at.t === 'q') { const i = at.id.indexOf('#'), s = x.by[at.id.slice(0, i)], q = s && s.reqs.find((y) => y.key === at.id.slice(i + 1)); if (q) return reqView(x, q); if (s) return specView(x, s) }
      return [note('이 링크의 피처나 유저 스토리가 지금은 없어요. 이름이 바뀌었거나 삭제되었을 수 있어요. 에픽 목록에서 다시 찾아보세요.'), el('button', { type: 'button', class: 'btn sm', onclick: () => { A.at = null; A.back = []; render() } }, '에픽 목록으로')]
    }
    function home(x) {
      const n = tally(x.specs.flatMap((s) => s.reqs)), real = x.groups.filter((g) => g.id !== '-').length
      return [el('div', { class: 'sx-top' }, [h3(real ? '에픽 ' + real + '개 · 피처 ' + n0(x.specs.length) + '개' : '피처 ' + n0(x.specs.length) + '개'), counts(n, true),
        el('p', { class: 'faint small', text: x.traced ? '에픽은 AI가 피처를 묶어 정했어요. 한 번 정한 에픽은 유지하고, 새로 생기거나 바뀐 피처만 어느 에픽에 넣을지 다시 정해요.' : '유저 스토리와 이어진 코드 정보가 아직 없어요. 나중에 다시 확인해 주세요.' }),
        x.late ? el('p', { class: 'faint small', 'data-sx-late': '1', text: '스펙 문서는 최신이지만, 이어진 코드와 테스트는 이전 커밋 ' + x.commit.slice(0, 8) + ' 기준이에요.' }) : null,
        noneBtn(x, n)]),
      el('ul', { class: 'sx-groups', 'data-sx-groups': x.groups.length }, x.groups.map((g) => epicCard(g, () => go({ t: 'g', id: g.id }))))]
    }
    /* 에픽 · 피처 · 유저 스토리가 같은 꼴의 카드 — 맨 위 줄에 단위 칩과 곁의 수, 그 아래 이름 */
    const card = (o) => el('li', null, el('button', { type: 'button', class: 'sx-group ' + (o.cls || ''), onclick: o.on, ...o.data }, [
      o.unit || o.key || o.tag ? el('span', { class: 'sx-g-top' }, [el('span', { class: 'sx-g-k' }, [o.unit ? chip(o.unit) : null, o.key ? el('span', { class: 'sx-id mono', text: o.key }) : null]), typeof o.tag === 'string' ? el('span', { class: 'num', text: o.tag }) : o.tag]) : null,
      el('b', { class: 'sx-g-name', text: o.name }), o.id ? el('span', { class: 'at-i-s mono', text: o.id }) : null, o.about ? el('span', { class: 'sx-g-about', text: o.about }) : null, o.foot]))
    const epicCard = (g, on, data) => card({ unit: g.id === '-' ? '' : 'w', cls: g.id === '-' ? 'loose' : '', tag: '피처 ' + n0(g.specs.length) + '개', name: g.name, about: g.about, on, data: data || { 'data-sx-g': g.id },
      foot: [el('span', { class: 'sx-g-specs', text: g.specs.slice(0, 3).map((s) => title(s)).join(' · ') + (g.specs.length > 3 ? ' 외 ' + (g.specs.length - 3) + '개' : '') }), svTag('w:' + g.id), counts(g.n)] })
    const lost = (x) => x.specs.flatMap((s) => s.reqs.filter((q) => q.lv === 'none'))
    const noneBtn = (x, n) => (n.none ? el('button', { type: 'button', class: 'btn sm', 'data-sx-none': n.none, onclick: () => go({ t: 'n', id: '' }) }, '구현한 코드를 찾지 못한 것 ' + n0(n.none) + '개 보기') : null)
    const kindLine = (k, more) => el('p', { class: 'ut-line' }, [chip(k), more])
    const title = (s) => { const t = (s.t || '').replace(/ Specification$/, ''); return t && t !== s.id ? t : s.id }
    const specItem = (s) => card({ unit: 'e', cls: 'sx-spec', tag: s.at ? rel(parseTime(s.at)) : '', name: title(s), id: title(s) !== s.id ? s.id : '', about: s.d, foot: [svTag('e:' + s.p), counts(s.n)], on: () => to({ t: 'e', id: s.p }), data: { 'data-sx-go': 'e:' + s.p } })
    function groupView(x, g) {
      return [trail(x, g), el('div', { class: 'sx-top' }, [g.id === '-' ? null : kindLine('w'), h3(g.name), g.about ? el('p', { text: g.about }) : null, counts(g.n, true),
        g.by === 'person' ? el('p', { class: 'faint small', text: '사람이 정한 에픽이라 AI가 바꾸지 않아요.' }) : null,
        g.others.length ? el('p', { class: 'sx-others' }, ['다른 저장소에서 같은 이름의 에픽 보기 · ', g.others.filter((r) => repos().includes(r)).map((r) => el('button', { type: 'button', class: 'lv-chip', 'data-sx-other': r, onclick: () => sameWork(r, g.name) }, r))]) : null]),
      el('h4', { class: 'sx-list-h', text: '피처 ' + n0(g.specs.length) + '개' }), el('ul', { class: 'sx-groups', 'data-sx-specs': g.specs.length }, more('g' + g.id, g.specs, 40, (s) => specItem(s)))]
    }
    async function sameWork(repo, name) { const y = await load(repo).catch(() => null), g = y && y.groups.find((z) => z.name === name); go(g ? { t: 'g', id: g.id } : null, repo) }
    const reqItem = (q, withSpec) => card({ unit: U.of(q), cls: 'sx-req', key: q.key !== q.name ? q.key : '', tag: lvPill(q.lv), name: q.name, on: () => to({ t: 'q', id: reqId(q) }), data: { 'data-sx-go': 'q:' + reqId(q) },
      foot: [svTag('q:' + reqId(q)), withSpec ? el('span', { class: 'sx-in' }, [chip('e'), title(q.s)]) : null, el('span', { class: 'sx-g-specs', text: [q.scns.length ? 'Acceptance Criteria ' + q.scns.length + '개' : '', codeSum(q), q.tests ? '테스트 ' + q.tests + '개' : q.ait.length ? 'AI가 고른 테스트 ' + q.ait.length + '개' : ''].filter(Boolean).join(' · ') })] })
    const codeSum = (q) => { const n = new Set(q.links.filter((l) => !isTest(q, l)).map((l) => l[3])).size; return n ? '코드 ' + n + '곳' : q.ai.length ? 'AI가 고른 코드 ' + q.ai.length + '곳' : '' }
    let CODE = null   // 지금 그리는 저장소의 코드 목록
    const isTest = (q, l) => !!(CODE && CODE[l[3]] && CODE[l[3]][4])
    function missing(x) {
      CODE = x.code
      const list = x.groups.map((g) => [g, g.specs.flatMap((s) => s.reqs.filter((q) => q.lv === 'none'))]).filter((y) => y[1].length)
      return [crumbs([{ text: x.repo + ' 스펙', on: () => go(null) }, { text: '구현한 코드를 찾지 못한 것' }]),
        el('div', { class: 'sx-top' }, [h3('구현한 코드를 찾지 못한 것 ' + n0(list.reduce((n, y) => n + y[1].length, 0)) + '개'), el('b', { class: 'sx-says', text: U.says(lost(x)) }), el('p', { class: 'faint small', text: '구현하지 않았다는 뜻은 아니에요. 번호나 함수 이름이 적힌 근거도, AI가 고른 코드도, 같은 change에서 고친 코드 기록도 찾지 못했어요.' })]),
        list.map(([g, qs]) => el('section', { class: 'sx-sec', 'data-sx-sec': g.id }, [el('h4', { class: 'sx-in' }, [g.id === '-' ? null : chip('w'), g.name + ' ', el('b', { class: 'num', text: n0(qs.length) + '개' })]), el('ul', { class: 'sx-groups' }, more('n' + g.id, qs, 8, (q) => reqItem(q, true)))]))]
    }

    /* 피처(스펙) 하나 — 유저 스토리 목록 · 원문, 곁에 관련 원칙 · 바꾼 change · 테이블 */
    async function specView(x, s, whole) {
      CODE = x.code
      const [b, core] = await Promise.all([whole || !s.reqs.length ? doc(s.f, x.repo) : null, doc('core', x.repo).catch(() => null)]), g = groupOf(x, s)
      const si = core ? core.specs.indexOf(s.p) : -1, tables = si < 0 ? [] : core.tableSpec.filter((t) => t[0] === si).map((t) => t[1])
      const files = core && si >= 0 && !s.reqs.length ? core.links.filter((l) => l[0] === si).slice(0, 12) : []
      const list = s.reqs.filter((q) => !A.only || q.lv === A.only)
      let main
      if (b) { const box = mdBox(b.body, 'md'); h.specLook(box, b.body, x.repo); main = el('article', { class: 'at-now sx-doc' }, box) } else {
        main = el('div', null, [el('div', { class: 'lv-chips sx-only', role: 'group', 'aria-label': '이어진 근거로 거르기' }, [['', '모두', s.n.all]].concat(LVS.map((k) => [k, LV[k][0], s.n[k]])).filter((y) => y[2]).map(([k, t, n]) => el('button', { type: 'button', class: 'lv-chip', 'aria-pressed': String(A.only === k), 'data-sx-only': k || 'all', onclick: () => { A.only = k; body({ y: window.scrollY }) } }, [t + ' ', el('b', { text: n0(n) })]))),
          el('div', { 'data-sx-reqs': list.length }, U.split(list).map(([k, l]) => el('section', { class: 'sx-sec', 'data-sx-unit': k }, [el('h4', null, [U.UNIT[k] + ' ', el('b', { class: 'num', text: n0(l.length) + '개' })]), el('ul', { class: 'sx-groups' }, more('r' + k + s.p, l, 40, (q) => reqItem(q)))])))])
      }
      return [trail(x, g, s), el('div', { class: 'sx-top' }, [kindLine('e'), el('div', { class: 'at-head' }, [h3(title(s)), ghBtn(x, s.p)]), title(s) !== s.id ? el('p', { class: 'faint small mono', text: s.id }) : null, s.d ? el('p', { text: s.d }) : null, counts(s.n, true),
        el('p', { class: 'faint small', text: s.k + (s.at ? ' · 마지막으로 바뀜 ' + fmtFull(parseTime(s.at)) : '') }), svBox('e:' + s.p)]),
      specTabs(s, whole || !s.reqs.length ? 'b' : 'e'),
      el('div', { class: 'at-spec sx-two' }, [main, el('aside', null, [rulesOf(x, s), changesOf(x, s), tables.length ? side('tables', '사용하는 테이블', tables.map((t) => el('li', null, el('button', { type: 'button', class: 'at-link', 'data-sx-table': t, onclick: () => h.toAtlas(x.repo, 'erd', { t: 't', id: t }, ret()) }, t.replace(/^public\./, '')))), '', '스펙 글에 이름이 적힌 테이블이에요. 이 테이블을 읽는지 쓰는지는 알 수 없어요.') : null,
        files.length ? side('files', '이어진 코드 파일', files.map((l) => el('li', null, el('button', { type: 'button', class: 'at-link mono', onclick: () => h.toAtlas(x.repo, 'map', { t: 'f', id: core.files[l[1]][0] }, ret()) }, core.files[l[1]][0])))) : null])])]
    }
    const specTabs = (s, on) => el('div', { class: 'lv-chips', role: 'group', 'aria-label': '보기' }, [['e', U.split(s.reqs).map(([k]) => U.UNIT[k]).join(' · '), s.reqs.length], ['b', '스펙 원문'], ['m', '관계도']].filter((y) => y[0] !== 'e' || s.reqs.length).map(([id, text, n]) => el('button', { type: 'button', class: 'lv-chip', 'aria-pressed': String(on === id), 'data-sx-tab': id,
      onclick: () => { A.at = { t: id, id: s.p }; A.graph = ''; render({ y: window.scrollY }) } }, [text, n ? el('b', { text: ' ' + n }) : null])))
    /* (v1.45) 관계도 — 그림을 그리는 파일은 처음 열 때만 받는다. 받지 못해도 목록과 글은 그대로 볼 수 있다 */
    let graphP = null
    const fetchLib = (name, got) => new Promise((ok, no) => {
      const v = (window.CB_CONFIG || {}).build, q = v ? '?v=' + v : '', s = document.createElement('script'), c = document.createElement('link')
      c.rel = 'stylesheet'; c.href = name + '.css' + q; c.onload = () => { s.src = name + '.js' + q; document.head.appendChild(s) }
      s.onload = () => (got() ? ok(got()) : no(new Error('그림을 그리는 파일이 비어 있어요')))
      c.onerror = s.onerror = () => { c.remove(); s.remove(); no(new Error('그림을 그리는 파일을 받지 못했어요')) }
      document.head.appendChild(c)
    })
    function graphLib() {
      if (window.CB_SPECGRAPH) return Promise.resolve(window.CB_SPECGRAPH)
      if (graphP) return graphP
      graphP = fetchLib('specgraph', () => window.CB_SPECGRAPH).catch((e) => { graphP = null; throw e })
      return graphP
    }
    /* (v1.59) 피처와 에픽 안의 그림 — 처음 누를 때만 받는다 */
    let drawP = null
    function drawLib() {
      if (window.CB_SPECDRAW) return Promise.resolve(window.CB_SPECDRAW)
      return (drawP = drawP || fetchLib('specdraw', () => window.CB_SPECDRAW).catch((e) => { drawP = null; throw e }))
    }
    const listBtn = (t) => el('button', { type: 'button', class: 'btn sm', 'data-sx-tolist': '1', onclick: () => mode('list', true) }, t || '목록으로 보기')          // 막혔을 때 비켜 가는 단추 — 고른 보기로 남기지 않는다
    function graphView(x, s) {
      const key = x.repo + '\n' + (s ? s.p : ''), K = A.kept, same = K && K.key === key && K.text === A.graph, pick = A.pick, sv = SV ? SV.key : ''
      A.pick = ''
      const keep = same && K.x === x && K.sv === sv && K.g ? K : (A.kept = { key, x, sv, text: A.graph, look: same ? K.look : null, g: null, box: el('div', { 'data-sx-graph': s ? s.id : '' }, el('p', { class: 'at-wait', role: 'status', text: '관계도를 준비하는 중…' })) })
      const box = keep.box
      const draw = () => graphLib().then(async (lib) => {
        if (!box.isConnected) return
        const g = lib({ el, clear, add, svgIcon }).mount(box, { x, site: SV, spec: s ? s.p : '', state: A.graph, look: keep.look, title, doc: (n) => doc(n, x.repo), go, about: (id) => about(x, id), toList: () => mode('list', true),
          toAtlas: (d, at) => out(() => h.toAtlas(x.repo, d, at, ret())), layer, frame: h.frame, gh: (p, l) => gh(x, p, l), media: h.media, card: (n) => cardOf(x, n), inline: { table: (t, on2) => atlas().inline.table(x.repo, t, on2), code: (p, n, l) => atlas().inline.code(x.repo, p, n, l, gh(x, p, l)), notes: () => atlas().inline.notes(x.repo), draw: atlas().inline.draw, lib: drawLib, sha: (doc) => (atlas().row(doc, x.repo) || {}).commit || '' }, steps: (n) => { if (A.kept === keep && onMap()) steps(n) },
          onPick: (k) => { if (A.kept === keep && onMap()) tell({ repo: x.repo, ...(SV ? SV.told(k) : k) }) }, onState: (t) => { keep.text = t; if (A.kept === keep && isMap()) { A.graph = t; toUrl() } } })
        await g.ready; keep.g = g
        if (pick) await g.find(pick)
      }).catch((e) => { keep.g = null; add(clear(box), [note('관계도를 열지 못했어요(' + e.message + '). 「다시 열기」를 눌러 주세요. 「목록으로 보기」로 바꿀 수도 있어요.', true), el('span', { class: 'sx-tags' }, [el('button', { type: 'button', class: 'btn sm', 'data-sx-graph-retry': '1', onclick: draw }, '다시 열기'), listBtn()])]) })
      A.after = keep.g ? () => { if (keep.look) keep.g.see(keep.look); steps(keep.g.depth()); if (pick) keep.g.find(pick); else keep.g.tell() } : draw
      if (s) return [mapTrail(x, s), el('div', { class: 'sx-top' }, [kindLine('e'), el('div', { class: 'at-head' }, [h3(title(s)), ghBtn(x, s.p)]), el('p', { class: 'faint small', text: '상자를 누르면 이어진 에픽 · 피처 · 유저 스토리 · 코드 · 테이블 · 테스트 · 카드가 옆에 펼쳐져요. 선 모양과 상자의 글을 보면 어떤 근거로 이어졌는지 알 수 있어요. 그림을 끌어 옮기고, 휠이나 두 손가락으로 크기를 조절해요.' })]), specTabs(s, 'm'), box]
      const real = x.groups.filter((g) => g.id !== '-').length, why = !x.bad && (!real ? '아직 에픽이 없어 모든 피처를 한 상자에 모아 보여요.' : '')
      const bare = !x.bad && !x.traced ? '유저 스토리와 이어진 코드 정보가 아직 없어 피처까지만 펼쳐져요. 나중에 다시 확인해 주세요.' : ''
      return [A.back.length ? mapTrail(x) : null, el('div', { class: 'sx-map-top' }, [h3((real ? '에픽 ' + n0(real) + '개 · ' : '') + '피처 ' + n0(x.specs.length) + '개'), el('p', { class: 'faint small', text: '에픽을 누르면 피처가, 피처를 누르면 유저 스토리 · 코드 · 카드 등이 펼쳐져요. 그림을 끌어 옮기고, 휠이나 두 손가락으로 크기를 조절해요.' })]),
        why || bare || x.late ? el('div', { class: 'sx-map-why', 'data-sx-map-why': '1' }, [[why, bare, x.late ? '스펙 글은 최신이지만 코드 · 테스트는 앞선 커밋 ' + x.commit.slice(0, 8) + ' 기준으로 이어져 있어요. 다음 갱신 때 자동으로 맞춰져요.' : ''].filter(Boolean).map((t) => el('p', { class: 'at-note', text: t })), why || bare ? listBtn() : null]) : null, box]
    }
    /* (v1.51) 안으로 들어간 만큼 방문 기록에 칸을 두어 「뒤로 가기」로 한 단계씩 나온다. 관계도를 떠나면 걷고, 돌아오면 다시 놓는다 */
    const onMap = () => S.space === 'specs' && isMap() && !A.q
    const steps = (n) => { if (h.steps) h.steps(n, () => { const g = A.kept && A.kept.g; if (g) g.back(); else steps(0) }) }
    /* (v1.51) 끼운 화면(AI CTO)이면 지금 고른 것과 지나온 길을 바깥 창에 알린다. 같은 출처에만. 꼴은 docs/CONTRACT.md 「관계도의 자리」 */
    let told = ''
    function tell(k) {
      if (window.parent === window || (!k.node && !told)) return
      const u = new URL(location.href)
      u.searchParams.set('space', 'specs')
      const m = { type: 'spec-map:select', repo: k.repo, node: k.node, title: k.title || '', kind: k.kind || '', path: k.path || [], href: k.node ? u.href : '' }, sig = JSON.stringify(m)
      if (sig === told) return
      told = k.node ? sig : ''
      try { window.parent.postMessage(m, location.origin) } catch (e) { /* 바깥 창이 막음 */ }
    }
    const cardOf = (x, n) => { const key = x.repo + '/' + n, r = row(x.repo), c = x.changes.find((y) => y[0] === n); return h.findChange(key) ? { title: h.titleOf(key), open: () => h.openDetail(key) } : { title: '', href: c && r && r.gh ? 'https://github.com/' + r.gh + '/tree/' + (x.commit || r.commit) + '/' + c[7] : '' } }
    /* 전체 화면은 「뒤로 가기」로도 닫힌다(다른 팝업과 같은 길). 닫을 때는 넣어 둔 방문 기록이 걷힌 뒤에 끝난다 — 그 사이에 바꾼 주소가 지워지지 않게 */
    function layer(on, close) {
      if (!h.layer) return Promise.resolve()
      if (on || h.local) { h.layer(on, close); return Promise.resolve() }
      return popped(() => h.layer(on, close))
    }
    window.addEventListener('popstate', () => { if (on() && isMap()) toUrl() })
    const mapTrail = (x, s) => crumbs([{ text: x.repo + ' 관계도', on: () => go(MAP()) }].concat(s ? { text: s.id } : []))
    /* 관계도에서 고른 것의 요약 — 목록의 카드가 말하는 것과 같은 수 */
    function about(x, id) {
      const p = id.slice(2)
      TRACED = x.traced
      if (id[0] === 'p') { const n = tally(x.specs.flatMap((s) => s.reqs)); return [counts(n, true), noneBtn(x, n)] }
      if (id[0] === 'w') { const g = x.groups.find((y) => y.id === p); return g ? [g.about ? el('p', { class: 'small', text: g.about }) : null, counts(g.n, true), g.id === '-' ? null : el('p', { class: 'faint small', 'data-sx-by': g.by, text: g.by === 'person' ? '사람이 정한 에픽이라 AI가 바꾸지 않아요.' : 'AI가 피처를 묶어 정한 에픽이에요.' })] : [] }
      const s = x.by[p], g = s && groupOf(x, s)
      return s ? [g ? el('p', { class: 'sx-in', 'data-sx-epic': g.id }, g.id === '-' ? g.name : [chip('w'), g.name]) : null, s.d ? el('p', { class: 'small sg-d', text: s.d }) : null, counts(s.n, true), s.at ? el('p', { class: 'faint small', text: '마지막으로 바뀜 ' + fmtFull(parseTime(s.at)) }) : null] : []
    }
    const side = (key, t, lis, foot, why) => el('section', { class: 'sx-side', 'data-sx-side': key }, [el('h4', { text: t }), why ? el('p', { class: 'at-col-why', text: why }) : null, lis.length ? el('ul', null, lis) : el('p', { class: 'at-none', text: foot })])
    const fold = (lis, n) => (lis.length <= n ? lis : lis.slice(0, n).concat(el('li', null, el('details', null, [el('summary', { text: '나머지 ' + (lis.length - n) + '개' }), el('ul', null, lis.slice(n))]))))
    const chgBtn = (x, c) => { const n = x.changes[c][0], r = row(x.repo), key = x.repo + '/' + n; return h.findChange(key) ? el('button', { type: 'button', class: 'wt-link', 'data-sx-change': n, title: n + ' — 눌러서 이 change 보기', onclick: () => h.openDetail(key) }, h.titleOf(key))
      : r && r.gh ? el('a', { class: 'at-link', 'data-sx-change': n, href: 'https://github.com/' + r.gh + '/tree/' + (x.commit || r.commit) + '/' + x.changes[c][7], target: '_blank', rel: 'noopener', text: n }) : el('span', { class: 'mono sx-word', 'data-sx-change': n, text: n }) }
    function changesOf(x, s) {
      if (!x.traced) return null
      return side('changes', '이 피처를 바꾼 change', fold(s.ch.map((c) => el('li', null, [chgBtn(x, c), el('span', { class: 'faint small', text: (x.changes[c][1] || '진행 중') + (s.reqs.some((q) => q.ch.includes(c)) ? ' · ' + U.says(s.reqs.filter((q) => q.ch.includes(c))) : '') })])), 6), '이 피처를 바꾼 change 기록을 찾지 못했어요.')
    }
    /* 원칙: 검증 기록(그 change 가 바꾼 스펙에 이음)이 먼저, AI 가 고른 것은 「추정」 */
    function rulesOf(x, s) {
      const rec = {}, name = (id) => { const p = h.ruleOf(x.repo, id); return p ? p.name : '' }
      x.rules.forEach(([c, id, v]) => { if (!x.changes[c][6] || !s.ch.includes(c)) return; const o = rec[id] = rec[id] || { ok: 0, off: 0 }; o[v === '어긋남' ? 'off' : 'ok']++ })
      const ai = x.g.rules[s.p] || [], ids = Object.keys(rec).filter((id) => name(id)).sort((a, b) => rec[b].off - rec[a].off || rec[b].ok - rec[a].ok)
      const li = (id, tags, why) => el('li', { 'data-sx-rule': id }, [el('button', { type: 'button', class: 'at-link', onclick: () => h.toRule(x.repo, id, ret()) }, [el('b', { class: 'mono', text: id }), ' ' + name(id)]), el('span', { class: 'sx-tags' }, tags), why ? el('span', { class: 'faint small', text: why }) : null])
      const lis = ids.map((id) => li(id, [rec[id].off ? el('span', { class: 'pill bad', text: '어긋난 기록 ' + rec[id].off }) : null, rec[id].ok ? el('span', { class: 'pill good', text: '지킨 기록 ' + rec[id].ok }) : null]))
        .concat(ai.filter(([id]) => !rec[id] && name(id)).map(([id, why]) => li(id, [el('span', { class: 'pill draft', text: 'AI 추정' })], why)))
      return side('rules', '지켜야 할 원칙과 확인 기록', fold(lis, 5), '이어진 원칙이 없어요')
    }

    /* 요구 하나 — 글 · 시나리오(와 그 시험), 곁에 구현한 코드 */
    const evText = (l) => (l[4] === 0 ? '번호 적힘' : l[4] === 1 ? '번호가 적힌 테스트가 부름' : '글에 함수 이름이 적힘') + (l[5] ? ' · ' + l[5].replace(/^\S*\//, '') : '')
    function codeItem(x, c, says, ai) {
      const [p, n, l, k, test] = c, name = n || base(p), inMap = k !== 't'
      return el('li', { class: 'sx-code', 'data-sx-code': p + '#' + (n || '') }, [
        el('div', { class: 'sx-code-t' }, [el('button', { type: 'button', class: 'sx-name' + (test && k === 't' ? '' : ' mono'), title: '아키텍처에서 보기', onclick: () => h.toAtlas(x.repo, 'map', inMap && n && !test ? { t: 's', id: p + '#' + n + '#' + l } : { t: 'f', id: p }, ret()) }, name),
          gh(x, p, l) ? el('a', { class: 'sx-line', href: gh(x, p, l, ai && x.g.commit), target: '_blank', rel: 'noopener', 'data-sx-gh': p + ':' + l, title: 'GitHub 에서 이 줄 보기', text: l + '줄 ↗' }) : el('span', { class: 'sx-line', text: l + '줄' })]),
        n ? el('span', { class: 'at-i-s mono', text: p }) : dir(p) ? el('span', { class: 'at-i-s mono', text: dir(p) }) : null,
        says ? el('span', { class: 'sx-why' }, [ai ? el('i', { class: 'at-ai', text: 'AI' }) : null, says]) : null])
    }
    async function reqView(x, q) {
      CODE = x.code
      const s = q.s, lines = (await doc(s.f, x.repo)).body.split('\n'), g = groupOf(x, s)
      const story = /^US\d/.test(q.key), local = q.key !== q.name && !story, what = nameOf(q), un = U.of(q)
      /* 유저 스토리의 Acceptance Scenarios 도 아래의 Acceptance Criteria 로 — 그 제목 줄과 끝의 구분선은 뺀다 */
      let firstScn = q.scns.length ? q.scns[0][1] - 1 : q.end
      if (story) while (firstScn > q.line && /^\s*(\*\*Acceptance Scenarios\*\*:?.*)?\s*$/i.test(lines[firstScn - 1] || '')) firstScn--
      const crit = (j) => { const l = q.scns[j][1], to = j + 1 < q.scns.length ? q.scns[j + 1][1] - 1 : q.end; if (!story) return md(l, to); if (x.late) return null; const t = lines.slice(l - 1, to).join('\n').replace(/^\s*\d+\.\s*/, '').replace(/\n\s*-{3,}\s*$/, ''), box = mdBox(t, 'md'); h.specLook(box, t, x.repo); return box }
      const md = (a, b) => { if (x.late) return null; const t = lines.slice(a, b).join('\n'), box = mdBox(t, 'md'); h.specLook(box, t, x.repo); return box }
      const perScn = (i) => { const seen = new Set(); return q.links.filter((l) => l[2] === i && isTest(q, l) && !seen.has(l[3]) && seen.add(l[3])) }
      const facts = [], seen = new Set()
      q.links.slice().sort((a, b) => a[4] - b[4]).forEach((l) => { if (!isTest(q, l) && !seen.has(l[3])) { seen.add(l[3]); facts.push(l) } })
      const made = (test) => q.ch.map((c) => [c, x.changes[c][4].filter((y) => !!x.code[y[0]][4] === test && !seen.has(y[0]))]).filter((y) => y[1].length)
      const loose = perScn(-1)
      const sec = (k, t, says, kids) => el('section', { class: 'sx-how', 'data-sx-how': k }, [el('h4', null, [el('i', { class: 'sx-dot ' + k, 'aria-hidden': 'true' }), t]), says ? el('p', { class: 'faint small', text: says }) : null, kids])
      const chSec = (test) => ([c, ys]) => sec('change', '같은 change에서 고친 ' + (test ? '테스트' : '코드'), x.changes[c][3] > 1 ? '이 change에서 유저 스토리와 요구사항을 합해 ' + x.changes[c][3] + '개를 바꿨어요. 아래 ' + (test ? '테스트가' : '코드가') + ' 이 ' + what + '의 ' + (test ? '테스트' : '코드') + '인지는 확실하지 않아요.' : '', [el('p', { class: 'sx-by' }, chgBtn(x, c)), el('ul', null, more((test ? 'ct' : 'c') + c, ys, q[test ? 'tlv' : 'lv'] === 'change' ? 5 : 3, (y) => codeItem(x, x.code[y[0]], y[1] ? '그 change 가 쓴 줄 ' + y[1] : 'change 이름이 적힘 · ' + y[2] + '줄')))])
      const aiSec = (list, test) => (list.length ? sec('ai', 'AI가 고른 ' + (test ? '테스트' : '코드'), '적힌 근거가 없어 AI가 코드의 앞부분을 읽고 골랐어요. 틀릴 수 있으니 옆의 단추로 코드를 열어 확인해 주세요.', el('ul', null, list.map((a) => codeItem(x, [a[0], a[1], a[2], !test || /^test_/.test(a[1]) ? 'f' : 't', test ? 1 : 0], a[3], true)))) : null)
      const part = (t, key, kids) => el('div', { class: 'sx-part', 'data-sx-part': key }, [el('h3', { class: 'sx-h', text: t }), kids])
      const i = s.reqs.indexOf(q), step = (d, t) => (s.reqs[i + d] ? el('button', { type: 'button', class: 'btn sm', 'data-sx-step': d, onclick: () => { A.at = { t: 'q', id: reqId(s.reqs[i + d]) }; A.more = {}; render({ focus: true }) } }, t) : null)
      return [trail(x, g, s, q), el('div', { class: 'at-spec sx-two' }, [
        el('div', null, [el('article', { class: 'at-now sx-doc' }, [
          kindLine(un, [q.key !== q.name ? el('b', { class: 'sx-id mono', text: q.key }) : null, lvPill(q.lv)]), el('div', { class: 'at-head' }, [h3(q.name), ghBtn(x, s.p, q.line)]), svBox('q:' + reqId(q)),
          x.late ? el('p', { class: 'at-none', 'data-sx-late': '1', text: '이음이 앞선 커밋의 것이라 이 ' + what + '의 글을 여기서 보여 줄 수 없어요. 「GitHub에서 보기」로 그때의 글을 보세요.' }) : null,
          md(local ? q.line - 1 : q.line, firstScn)]),
        q.scns.length ? el('section', { class: 'sx-sec', 'data-sx-crit': q.scns.length }, [el('h4', { class: 'sx-in' }, [chip('s'), el('b', { class: 'num', text: n0(q.scns.length) + '개' })]), el('ol', { class: 'sx-scns' }, q.scns.map(([t], j) => { const ts = perScn(j); return el('li', { class: 'sx-scn', 'data-sx-scn': j }, [story ? el('b', { class: 'num', text: (j + 1) + '.' }) : el('b', { text: t }), crit(j),
          ts.length ? el('div', { class: 'sx-tests' }, [el('span', { class: 'sx-in' }, [chip('v'), el('b', { class: 'num', text: n0(ts.length) + '개' })]), el('ul', null, more('t' + j, ts, 3, (y) => codeItem(x, x.code[y[3]], '')))]) : q.tests ? el('p', { class: 'at-none', text: '이 Acceptance Criteria의 번호가 적힌 테스트를 찾지 못했어요. 테스트가 없다는 뜻은 아니에요.' }) : null]) }))]) : null,
        el('div', { class: 'sx-steps' }, [step(-1, '← 이전'), step(1, '다음 →')])]),
        el('aside', { 'data-sx-trace': q.lv }, [
          part('구현한 코드', 'code', [facts.length ? sec('fact', '번호 · 이름이 적힌 코드', '', el('ul', null, more('fact', facts, 8, (l) => codeItem(x, x.code[l[3]], evText(l))))) : null,
            aiSec(q.ai), made(false).map(chSec(false)),
            q.lv === 'none' ? el('div', { class: 'sx-none', 'data-sx-nocode': '1' }, [el('b', { text: '이어진 코드를 찾지 못했어요' }), el('p', { class: 'faint small', text: !x.traced ? '이어진 코드 정보가 아직 없어요. 다음 자동 갱신 뒤에 다시 보세요.' : q.asked ? 'AI가 관련 있어 보이는 코드도 읽었지만 이 ' + what + '의 코드를 고르지 못했어요. 구현하지 않았다는 뜻은 아니에요.' : '번호나 함수 이름이 적힌 근거도, 같은 change에서 고친 코드 기록도 없어요. AI는 아직 확인하지 않았어요. 다음 자동 갱신 뒤에 다시 보세요.' })]) : null]),
          part('테스트', 'tests', [loose.length ? sec('fact', '번호 · 이름이 적힌 테스트', '', el('ul', null, more('loose', loose, 6, (l) => codeItem(x, x.code[l[3]], evText(l))))) : q.tests ? el('p', { class: 'at-none', text: '이어진 테스트 ' + q.tests + '개는 각 Acceptance Criteria 아래에 있어요.' }) : null,
            aiSec(q.ait, true), made(true).map(chSec(true)),
            q.tlv === 'none' ? el('div', { class: 'sx-none', 'data-sx-notest': '1' }, [el('b', { text: '이어진 테스트를 찾지 못했어요' }), el('p', { class: 'faint small', text: '테스트에 이 ' + what + '의 번호가 적혀 있지 않으면 놓칠 수 있어요. 테스트가 없다는 뜻은 아니에요.' })]) : null]),
          rulesOf(x, s)])])]
    }

    /* ── 찾기 ── */
    function search(x) {
      CODE = x.code
      TRACED = x.traced
      const q = A.q.toLowerCase(), hit = (...t) => t.some((v) => String(v || '').toLowerCase().includes(q))
      const gs = x.groups.filter((g) => hit(g.name, g.about)), ss = x.specs.filter((s) => hit(s.id, s.t, s.d)), code = new Set(x.code.map((c, i) => (hit(c[1], base(c[0])) ? i : -1)).filter((i) => i >= 0))
      const rs = x.specs.flatMap((s) => s.reqs).filter((r) => hit(r.key, r.name) || r.scns.some((c) => hit(c[0]))), via = x.specs.flatMap((s) => s.reqs).filter((r) => !rs.includes(r) && (r.links.some((l) => code.has(l[3])) || r.ai.concat(r.ait).some((a) => hit(a[1], base(a[0])))))
      const tot = gs.length + ss.length + rs.length + via.length, sec = (t, list, fn) => (list.length ? el('section', { class: 'sx-sec' }, [el('h4', null, [t + ' ', el('b', { class: 'num', text: n0(list.length) + '개' })]), el('ul', { class: 'sx-groups' }, more('q' + t, list, 8, fn))]) : null)
      return [el('p', { class: 'at-hint', role: 'status', 'data-sx-found': tot, text: '「' + A.q + '」 ' + (tot ? n0(tot) + '개' : '검색 결과가 없어요. 검색어의 일부만 넣어 보세요.') }),
        sec('에픽', gs, (g) => epicCard(g, () => to({ t: 'g', id: g.id }), { 'data-sx-go': 'g:' + g.id })),
        sec('피처', ss, (s) => specItem(s)), U.split(rs).map(([k, l]) => sec(U.UNIT[k], l, (r) => reqItem(r, true))), U.split(via).map(([k, l]) => sec('이 이름의 코드나 테스트와 이어진 ' + U.UNIT[k], l, (r) => reqItem(r, true)))]
    }

    /* ── 다른 칸에 놓는 것 ── */
    // 컨스티튜션의 원칙 아래: 어긋난 기록 → 따르는 스펙(기록) → AI 추정
    function ruleBox(repo, id) {
      if (!has(repo) || !row(repo).ready) return null
      const box = el('div', { class: 'sx-rule', 'data-sx-rulebox': id })
      load(repo).then((x) => {
        const mine = x.rules.filter((r) => r[1] === id), off = mine.filter((r) => r[2] === '어긋남'), by = new Map()
        mine.filter((r) => r[2] !== '어긋남').forEach((r) => x.changes[r[0]][6].forEach((si) => { const s = specAt(x, r[0], si); if (s) by.set(s, (by.get(s) || 0) + 1) }))
        const ai = Object.entries(x.g.rules).map(([p, l]) => [x.by[p], l.find((y) => y[0] === id)]).filter((y) => y[0] && y[1] && !by.has(y[0]))
        const btn = (s) => el('button', { type: 'button', class: 'at-link', 'data-sx-spec': s.id, onclick: () => h.toSpec(repo, { t: 'e', id: s.p }, () => h.toRule(repo, id)) }, title(s))
        if (!off.length && !by.size && !ai.length) return
        const d = (key, t, lis) => (lis.length ? el('details', { 'data-sx-fold': key, open: key === 'off' ? '' : null }, [el('summary', null, t), el('ul', null, lis)]) : null)
        add(box, [d('off', [el('span', { class: 'pill bad', text: '어긋난 change ' + off.length + '개' })], off.map((r) => el('li', null, [chgBtn(x, r[0]), el('span', { class: 'small', text: r[3] }), r[4] && !/^(없음|—|-)$/.test(r[4]) ? el('span', { class: 'faint small', text: '어긴 까닭: ' + r[4] }) : null]))),
          d('ok', [el('b', { text: '원칙을 지켰다고 기록된 change가 바꾼 피처 ' + by.size + '개' }), el('span', { class: 'faint small', text: ' 검증에서 이 원칙을 지켰다고 기록된 change가 바꾼 피처예요.' })], [...by].sort((a, b) => b[1] - a[1]).map(([s, n]) => el('li', null, [btn(s), el('span', { class: 'faint small', text: '기록 ' + n })]))),
          d('ai', [el('b', { text: '관련 있어 보이는 피처 ' + ai.length + '개' }), ' ', el('span', { class: 'pill draft', text: 'AI 추정' })], ai.map(([s, y]) => el('li', null, [btn(s), el('span', { class: 'faint small', text: y[1] })])))])
      }, () => { /* 자료가 없으면 원칙만 보인다 */ })
      return box
    }
    const specAt = (x, c, si) => x.specs.find((s) => s.p === x.order[si])
    // 아키텍처의 파일 · 함수 아래: 이것과 이어진 유저 스토리 · 요구사항
    async function codeBox(repo, path, name) {
      const r = await reqsOf(repo, path, name).catch(() => null)
      if (!r || !r.x.traced) return null
      const x = r.x, li = (o) => el('li', null, el('button', { type: 'button', class: 'at-item', 'data-sx-go': 'q:' + reqId(o.q), onclick: () => h.toSpec(repo, { t: 'q', id: reqId(o.q) }) }, [
        el('span', { class: 'sx-r-top' }, [el('span', { class: 'at-i-n' }, [chip(U.of(o.q)), o.q.name]), lvPill(o.lv)]), el('span', { class: 'at-i-s', text: '피처 · ' + title(o.q.s) }), el('span', { class: 'at-i-d', text: o.why })]))
      const rest = r.reqs.length > 6 ? el('details', { class: 'sx-rest' }, [el('summary', { text: '나머지 ' + (r.reqs.length - 6) + '개' }), el('ul', { class: 'at-ul' }, r.reqs.slice(6).map(li))]) : null
      return el('section', { class: 'at-col', 'data-at-col': 'reqs' }, [el('h4', null, ['이어진 ' + (U.says(r.reqs, (o) => o.q) || '유저 스토리')]),
        r.reqs.length ? el('ul', { class: 'at-ul' }, r.reqs.slice(0, 6).map(li)) : el('p', { class: 'at-none', text: '이어진 유저 스토리를 찾지 못했어요' }), rest,
        r.changes.length ? el('p', { class: 'sx-by small' }, ['어느 유저 스토리의 코드인지는 알 수 없고, 코드를 고친 change만 확인했어요: ', r.changes.slice(0, 4).map((c, i) => [i ? ' · ' : '', chgBtn(x, c)])]) : null])
    }
    return { on, apply, render, status, has, open, tab, ruleBox, codeBox, isOld, leave: toUrl, state: A }
  }
})()

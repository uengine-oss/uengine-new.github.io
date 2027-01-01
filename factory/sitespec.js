/* (v1.61 site-spec-overrides) 사이트마다 다르게 쓰는 기능 — 세 곳에서 쓴다. app.js 가 도우미를 넘겨 부른다(window.CB_SITESPEC(h)).
   1. 보드 · 목록의 「유지보수」 카드 — 시트 「현장 사건」(사건 번호 · 사이트 번호 · 단계뿐). 누르면 CS 권한이 있는 사람은 「현장 · CS」의 그 사건으로, 없는 사람은 카드에서 안내.
   2. 「현장 · CS → 사이트별 기능」 — AI 가 고른 후보를 CS 담당자가 확인한다. CS 시트를 본인 토큰으로 읽고, 답은 「스펙이음 확인」 탭에 한 줄 덧붙인다.
   3. 「스펙」의 관계도와 목록 — 표준 스펙 위에 확인된 이음을 겹친다. 그림과 목록은 specs.js · specgraph.js 가 그리고, 여기서는 얹을 것만 낸다(overlay).
   공용 자료에는 번호와 이어진 스펙, 바꿈 · 더함 · 끔만 온다. 고객 · 사이트 이름과 바꾼 내용의 글, 확인 전 후보는 CS 권한이 있는 사람의 화면이 CS 시트에서만 읽는다. */
window.CB_SITESPEC = function (h) {
  'use strict'
  const { S, el, clear, add, svgIcon } = h
  const U = window.CB_UNITS
  const str = (v) => String(v == null ? '' : v).trim()
  const COLS = ['사건 번호', '사이트 번호', '단계']
  const SITE = /^ST-\d{4,6}$/, CASE = /^MC-[0-9a-f]{16}$/, CZ = /^CZ-\d{4,6}$/
  const HOW = ['바꿈', '더함', '끔']
  const HOW_SAY = { 바꿈: '표준과 다르게 작동해요', 더함: '표준에 없는 기능을 더했어요', 끔: '표준 기능을 쓰지 않아요' }

  /* ── 1. 유지보수 카드 ── 사람이 볼 차례인 것은 「검수 대기」, 끝난 것은 「종료」 */
  const COL = { 접수: '접수', 분석중: '구현 중', 확인필요: '검수 대기', 현장대기: '검수 대기', 실패: '검수 대기', 해결: '종료' }
  const SHOWN = { 분석중: '분석 중', 확인필요: '확인 필요', 현장대기: '현장 결과 기다림', 실패: '자동 처리 실패' }
  const SAY = { 접수: '곧 AI가 원인을 살펴보기 시작해요', 분석중: 'AI가 원인을 찾고 고치는 중이에요', 확인필요: 'CS 담당자의 확인을 기다려요', 현장대기: '현장에 적용했어요. 확인 결과를 기다려요', 실패: 'CS 담당자가 내용을 보고 다시 맡겨야 해요', 해결: '해결됐어요' }
  const A = { rows: [], told: '' }
  function norm(g) {
    const id = str(g['사건 번호']), site = str(g['사이트 번호']), state = str(g['단계'])
    return CASE.test(id) && SITE.test(site) && COL[state] ? { id, site, state } : null
  }
  const apply = (rows) => { A.rows = rows || [] }
  // 시각은 공용 자료에 없다. 끝나지 않은 건은 열의 앞에, 끝난 건은 뒤에 — 시트의 차례(새 건 먼저) 그대로
  const items = () => (S.readOk ? A.rows.map((c, i) => ({ key: c.id, stage: COL[c.state], updatedAt: (c.state === '해결' ? 0 : 9e15) - i - 1, createdAt: 0, dirty: 0, cs: c })) : [])
  const sig = () => JSON.stringify([A.rows, A.told, h.csOn()])
  function visible() {
    if (S.type || S.level || S.requester || S.repo) return []      // 유형 · 영향 수준 · 요청자 · 저장소는 change 에만 있다
    const words = S.q.toLowerCase().split(/\s+/).filter(Boolean)
    return items().filter((c) => (!S.only || S.only.includes(c.stage)) && words.every((w) => ['유지보수', c.key, c.cs.site, c.cs.state, SHOWN[c.cs.state]].join('\n').toLowerCase().includes(w)))
  }
  const pills = (c) => [el('span', { class: 'pill mt-kind', text: '유지보수' }), el('span', { class: 'pill mt-st', 'data-mt-state': c.cs.state, text: SHOWN[c.cs.state] || c.cs.state })]
  function press(c) {
    if (h.csOn()) { h.openCase(c.key); return }
    A.told = A.told === c.key ? '' : c.key
    h.render()
    const n = document.querySelector('[data-mt="' + c.key + '"]')
    if (n) n.focus()
  }
  const told = (c) => (A.told === c.key && !h.csOn() ? el('p', { class: 'mt-told', role: 'status', text: '카드에는 사건 번호와 사이트 번호만 나와요. 자세한 내용은 사건 번호로 CS 담당자에게 물어보세요.' }) : null)
  const face = (c) => ({ type: 'button', 'data-mt': c.key, 'data-mt-site': c.cs.site, 'aria-expanded': h.csOn() ? null : String(A.told === c.key), title: h.csOn() ? '「현장 · CS」에서 이 사건 보기' : null, onclick: () => press(c) })
  function card(c, st) {
    return [el('button', { ...face(c), class: 'kc mt-card ' + st.cls + (st.end ? ' compact' : '') }, [
      el('span', { class: 'kc-top' }, [el('span', { class: 'mono kc-key', text: c.key })]),
      el('span', { class: 'kc-title' }, [el('span', { class: 'mono', text: c.cs.site }), ' 유지보수']),
      el('span', { class: 'rq-sub', text: SAY[c.cs.state] }),
      el('span', { class: 'kc-meta' }, pills(c)),
    ]), told(c)]
  }
  function row(c, st) {
    return el('li', { class: 'lv-card mt-row ' + st.cls, 'data-flow-key': c.key }, [el('button', { ...face(c), class: 'lv-toggle' }, [
      el('span', { class: 'lv-main' }, [
        el('span', { class: 'lv-top' }, [el('span', { class: 'mono lv-key', text: c.key }), el('span', { class: 'pill st-chip', text: st.name }), pills(c)]),
        el('span', { class: 'lv-title' }, [el('span', { class: 'mono', text: c.cs.site }), ' 유지보수']),
        el('span', { class: 'lv-meta' }, [el('span', { text: SAY[c.cs.state] })])])]), told(c)])
  }

  /* ── 2. 사이트별 기능 — CS 담당자 확인 ── */
  const TABS = { customs: ['CZ ID', '사이트ID', '날짜', '제목', '바뀐 곳', '이유', '적용한 판', '상태'], releases: ['판', '릴리즈 날짜'],
    links: ['이음ID', 'CZ ID', '사이트ID', '저장소', '스펙', '항목', '항목 이름', '방식', '기준 글', '상태', '정한 곳', '확인한 사람', '확인한 때', '까닭', '사건ID'],
    asks: ['시각', '확인한 사람', '이음ID', 'CZ ID', '저장소', '스펙', '항목', '방식', '결정', '메모', '처리', '처리 메모'] }
  const MAP = '제품 저장소 '          // CS 시트 「설정」 탭의 항목 = 이 말 + 제품 이름, 값 = 저장소 약칭
  const PARTS = [['todo', '확인할 것'], ['again', '다시 확인할 것'], ['sure', '확인함']]
  const B = { part: '', std: {}, pick: null, busy: '', bad: {} }      // pick: 지금 열어 둔 고르기 { key, link, q, at, how }
  const ready = (d) => !!(d && d.slinks)
  function csNorm(raw, rowsOf) {
    const t = (k) => (Array.isArray(raw[k]) && raw[k].length ? rowsOf(raw[k], TABS[k]) : [])
    return { customs: t('customs').filter((r) => CZ.test(r['CZ ID']) && SITE.test(r['사이트ID'])), releases: t('releases'),
      slinks: Array.isArray(raw.links) && raw.links.length ? t('links').filter((r) => /^SL-\d+$/.test(r['이음ID']) && SITE.test(r['사이트ID'])) : null, sasks: t('asks') }
  }
  const reposOf = (d, site) => {
    const s = d.sites.find((x) => x['사이트ID'] === site), r = s && d.settings.find((x) => str(x[0]) === MAP + str(s['제품']))
    return r ? str(r[1]).split(/[\s,·]+/).filter((x) => h.atlas().repos().includes(x)) : []
  }
  /* 표준 스펙(공용 지도의 자료) — 이름을 보이고 고르는 데 쓴다 */
  function std(repo) {
    const got = B.std[repo]
    if (got) return got.ok ? got : null
    const d = (n) => h.atlas().doc(n, repo)
    B.std[repo] = { ok: false }
    Promise.all([d('specs'), d('trace'), d('sites').catch(() => null)]).then(([s, t, o]) => {
      const by = {}
      s.specs.forEach((x) => { by[x.p] = { p: x.p, t: x.t || x.id, reqs: [] } })
      ;(t.specs || []).forEach((x) => { if (by[x.p]) by[x.p].reqs = x.reqs.map((r) => ({ key: r[0], name: r[1] })) })
      const again = {}
      ;((o && o.links) || []).forEach((l) => { const k = l[1]; (again[k] = again[k] || []).push(l) })
      B.std[repo] = { ok: true, by, list: Object.values(by).sort((a, b) => a.t.localeCompare(b.t, 'ko')), again }
      h.renderCs()
    }, () => { B.std[repo] = { ok: false, bad: true }; h.renderCs() })
    return null
  }
  /* 확인한 이음을 견줄 표준을 아직 모르면 수를 말하지 않는다 — '' 모두 읽음 · wait 읽는 중 · bad 읽지 못함(CS 시트를 새로 읽을 때 다시 읽는다) */
  function stdNow(d) {
    if (B.of !== d) { B.of = d; Object.keys(B.std).forEach((k) => { if (B.std[k].bad) delete B.std[k] }) }
    const l = [...new Set(d.slinks.filter((x) => x['상태'] === '확인' && x['저장소']).map((x) => x['저장소']))].filter((k) => !std(k)).map((k) => B.std[k])
    return l.some((x) => x.bad) ? 'bad' : l.length ? 'wait' : ''
  }
  const unitOf = (q) => U.UNIT[U.of(q)]
  const cap = (p) => p.replace(/^openspec\/specs\//, '').replace(/\/spec\.md$/, '')
  /* 확인한 이음의 지금 사정: 0 그대로 · 1 표준의 글이 바뀜 · 2 없어짐 */
  function againOf(l) {
    const x = l['저장소'] && std(l['저장소'])
    if (!x) return 0
    const mine = (x.again[l['CZ ID']] || []).filter((y) => y[0] === l['사이트ID'])
    const hit = mine.find((y) => y[2] === l['스펙'] && y[3] === l['항목'])
    return hit ? hit[5] : (x.by[l['스펙']] && (!l['항목'] || x.by[l['스펙']].reqs.some((r) => r.key === l['항목']))) ? 0 : mine.length ? 2 : 0
  }
  const waiting = (d, key) => d.sasks.filter((a) => !str(a['처리']) && (key.link ? a['이음ID'] === key.link : a['CZ ID'] === key.cz && !a['이음ID'])).pop()
  const refused = (d, key) => { const l = d.sasks.filter((a) => (key.link ? a['이음ID'] === key.link : a['CZ ID'] === key.cz && !a['이음ID'])).pop(); return l && l['처리'] === '거절' ? l : null }
  function tasks(d) {
    const out = []
    const put = (o) => {
      o.links = o.links.filter((l) => l['상태'] !== '아님')
      o.sure = o.links.filter((l) => l['상태'] === '확인'); o.guess = o.links.filter((l) => l['상태'] === '후보')
      o.again = o.sure.some((l) => againOf(l) > 0)
      o.part = o.again ? 'again' : o.guess.length || (!o.sure.length && !o.no) ? 'todo' : 'sure'
      out.push(o)
    }
    d.customs.filter((c) => c['상태'] === '사용중').forEach((c) => {
      const links = d.slinks.filter((l) => l['CZ ID'] === c['CZ ID'])
      put({ key: c['CZ ID'], site: c['사이트ID'], title: c['제목'] || '(제목 없음)', where: c['바뀐 곳'], why: c['이유'], day: c['날짜'], cz: c['CZ ID'], links, no: links.length > 0 && links.every((l) => l['상태'] === '아님') })
    })
    const byCase = {}
    d.slinks.filter((l) => !l['CZ ID'] && l['사건ID'] && l['상태'] === '후보').forEach((l) => { (byCase[l['사건ID']] = byCase[l['사건ID']] || []).push(l) })
    Object.entries(byCase).forEach(([id, links]) => put({ key: id, site: links[0]['사이트ID'], title: links[0]['까닭'].split(' — ')[0] || '유지보수에서 고침', where: '', why: '', day: '', cz: '', links, case: id }))
    return out.sort((a, b) => (b.day || '9').localeCompare(a.day || '9') || (a.key < b.key ? 1 : -1))
  }
  const count = (d) => (ready(d) ? tasks(d).filter((t) => t.part !== 'sure').length : 0)

  async function say(d, t, link, what, o) {
    const key = link ? link['이음ID'] : t.cz
    if (B.busy) return
    B.busy = key; delete B.bad[key]; h.renderCs()
    const r = [h.csNow(), h.csName(), link ? link['이음ID'] : '', link ? link['CZ ID'] : t.cz, (o && o.repo) || '', (o && o.spec) || '', (o && o.item) || '', (o && o.how) || '', what, '']
    try {
      await h.csAppend('스펙이음 확인', r)
      d.sasks.push(Object.fromEntries(TABS.asks.map((k, i) => [k, r[i] || ''])))
      B.pick = null
    } catch (e) { B.bad[key] = (e && e.message) || '답을 보내지 못했어요. 잠시 뒤 다시 눌러 주세요.' }
    B.busy = ''
    h.renderCs()
  }
  const btn = (text, on, o) => el('button', { type: 'button', class: 'btn sm' + (o && o.main ? ' primary' : ''), disabled: !!B.busy || !!(o && o.off), 'data-sl-act': o && o.id, onclick: on }, text)
  const refusedSay = (no) => '앞서 보낸 답을 반영하지 못했어요. ' + str(no['처리 메모']).replace(/\.$/, '') + '. 내용을 확인하고 다시 답해 주세요.'
  const howPill = (w) => el('span', { class: 'pill sh sh-' + HOW.indexOf(w), 'data-how': w, title: HOW_SAY[w], text: w })
  /* 이어진 표준 기능 한 줄: 피처 › 유저 스토리 */
  function spot(l) {
    if (!l['스펙']) return el('span', { class: 'sl-at', text: '표준에 없는 기능' })
    const x = std(l['저장소']), s = x && x.by[l['스펙']], name = l['항목 이름'] || l['항목']
    return el('button', { type: 'button', class: 'sl-at link', 'data-sl-spec': l['스펙'] + (l['항목'] ? '#' + l['항목'] : ''), title: '표준 스펙에서 보기',
      onclick: () => h.toSpec(l['저장소'], l['항목'] ? { t: 'q', id: l['스펙'] + '#' + l['항목'] } : { t: 'e', id: l['스펙'] }) },
    [el('span', { class: 'faint', text: l['저장소'] + ' › ' }), s ? s.t : cap(l['스펙']), name ? [el('span', { class: 'faint', text: ' › ' }), name] : null])
  }
  function linkRow(d, t, l) {
    const id = l['이음ID'], wait = waiting(d, { link: id }), no = refused(d, { link: id }), sure = l['상태'] === '확인', ag = sure ? againOf(l) : 0, write = h.csWrite()
    const open = B.pick && B.pick.key === id
    return el('li', { class: 'sl-link', 'data-sl': id, 'data-sl-state': wait ? 'sent' : ag ? 'again' : l['상태'] }, [
      el('div', { class: 'sl-head' }, [howPill(l['방식']), spot(l)]),
      sure ? el('p', { class: 'sl-note' }, [l['확인한 사람'] + ' 확인' + (l['확인한 때'] ? ' · ' + l['확인한 때'].slice(5, 10).replace('-', '/') : '')])
        : el('p', { class: 'sl-note' }, [el('span', { class: 'pill', text: 'AI 추정' }), ' ', (t.case ? l['까닭'].split(' — ').slice(1).join(' — ') : l['까닭']) || '까닭을 적지 않았어요']),
      ag ? el('p', { class: 'sl-warn', text: ag === 2 ? '표준 스펙에서 이 기능이 없어졌어요. 연결할 기능을 다시 골라 주세요.' : '확인한 뒤에 표준 스펙의 기능 설명이 바뀌었어요. 이 사이트에 맞춰 고친 내용을 그대로 두어도 되는지 확인해 주세요.' }) : null,
      no && !wait ? el('p', { class: 'sl-warn bad', text: refusedSay(no) }) : null,
      B.bad[id] ? el('p', { class: 'sl-warn bad', role: 'alert', text: B.bad[id] }) : null,
      wait ? el('p', { class: 'sl-sent', role: 'status', text: '「' + sentName(wait) + '」로 보냈어요. 보통 10분 안에 반영돼요.' })
        : !write ? null : open ? picker(d, t, l)
          : el('div', { class: 'mc-actions' }, [
            sure ? (ag === 1 ? btn('그대로 두어도 돼요', () => say(d, t, l, '다시 확인함'), { main: true, id: 'again' }) : null)
              : l['스펙'] ? btn(B.busy === id ? '보내는 중…' : '맞아요', () => say(d, t, l, '맞음', { how: l['방식'] }), { main: true, id: 'yes' }) : null,
            btn('다른 기능 고르기', () => openPick(id, l), { id: 'other', main: ag === 2 || (!sure && !l['스펙']) }),
            btn(sure ? '연결 없애기' : '해당 없어요', () => say(d, t, l, '해당 없음'), { id: 'no' })]),
    ])
  }
  const SENT = { 맞음: '맞아요', '다른 기능': '다른 기능', '해당 없음': '해당 없어요', '다시 확인함': '그대로 두어도 돼요', '표준에 없음': '표준에 없는 기능' }
  const sentName = (a) => SENT[a['결정']] || a['결정']
  function openPick(key, l) {
    B.pick = { key, q: '', at: null, how: (l && l['방식']) || '바꿈' }
    h.renderCs()
    const n = document.getElementById('slQ')
    if (n) n.focus()
  }
  /* 표준 기능 고르기 — 이름으로 찾아 하나를 고르고, 어떻게 다른지 정해 보낸다 */
  function picker(d, t, l) {
    const P = B.pick, repos = reposOf(d, t.site), list = el('ul', { class: 'sl-find', id: 'slList', 'aria-label': '고른 표준 기능' })
    const foot = el('div', { class: 'sl-foot' })
    const all = repos.flatMap((r) => { const x = std(r); return x ? x.list.flatMap((s) => [{ repo: r, spec: s.p, item: '', unit: U.UNIT.e, name: s.t, in: '' }].concat(s.reqs.map((q) => ({ repo: r, spec: s.p, item: q.key, unit: unitOf(q), name: q.name, in: s.t })))) : [] })
    const same = (a, b) => !!b && a.repo === b.repo && a.spec === b.spec && a.item === b.item
    const draw = () => {
      const words = P.q.toLowerCase().split(/\s+/).filter(Boolean)
      const hit = all.filter((o) => words.every((w) => (o.name + '\n' + o.in + '\n' + o.item + '\n' + cap(o.spec)).toLowerCase().includes(w)))
      const shown = words.length ? hit.slice(0, 30) : hit.filter((o) => !o.item).slice(0, 30)
      add(clear(list), shown.map((o) => el('li', null, el('button', { type: 'button', 'aria-pressed': String(same(o, P.at)), 'data-sl-pick': o.spec + (o.item ? '#' + o.item : ''), onclick: () => { P.at = o; draw(); foots() } },
        [el('span', { class: 'ut', text: o.unit }), el('b', { text: o.name }), o.in ? el('span', { class: 'faint', text: o.in }) : null]))))
      if (!shown.length) list.appendChild(el('li', { class: 'q-empty', text: repos.length ? (all.length ? '찾는 기능이 없어요. 다른 말로 찾아보세요.' : '표준 스펙을 읽는 중이에요…') : '이 제품의 표준 스펙이 아직 연결되지 않아 기능을 고를 수 없어요. 공장장에게 알려 주세요.' }))
    }
    const key = l ? l : null
    const foots = () => add(clear(foot), [
      P.at ? [el('p', { class: 'sl-chosen' }, ['고른 기능: ', el('b', { text: (P.at.in ? P.at.in + ' › ' : '') + P.at.name })]),
        el('div', { class: 'seg', role: 'radiogroup', 'aria-label': '이 사이트에서는 기능을 어떻게 다르게 쓰나요?' }, HOW.map((w) => el('button', { type: 'button', role: 'radio', 'aria-checked': String(P.how === w), 'data-sl-how': w, title: HOW_SAY[w], onclick: () => { P.how = w; foots() } }, w))),
        el('p', { class: 'sl-note', text: HOW_SAY[P.how] })] : null,
      el('div', { class: 'mc-actions' }, [btn('이 기능으로 확인', () => say(d, t, key, key ? '다른 기능' : '맞음', { ...P.at, how: P.how }), { main: true, off: !P.at, id: 'send' }),
        btn('표준에 없는 기능이에요', () => say(d, t, key, '표준에 없음'), { id: 'none' }), btn('닫기', () => { B.pick = null; h.renderCs() }, { id: 'close' })])])
    draw(); foots()
    return el('div', { class: 'sl-pick' }, [
      el('label', { class: 'cs-f' }, [el('span', { text: '표준 기능 이름이나 번호로 찾기' }), el('input', { type: 'search', id: 'slQ', autocomplete: 'off', value: P.q, oninput: (e) => { P.q = e.target.value; draw() } })]), list, foot])
  }
  function taskCard(d, t) {
    const site = d.sites.find((s) => s['사이트ID'] === t.site), wait = t.cz && waiting(d, { cz: t.cz }), has = t.links.length > 0
    const last = t.cz && refused(d, { cz: t.cz }), no = last && t.links.every((l) => l['확인한 때'] < last['시각']) ? last : null
    return el('article', { class: 'sl-card', 'data-sl-task': t.key }, [
      el('div', { class: 'sl-top' }, [el('span', { class: 'mono', text: t.site }), site ? el('span', { class: 'faint', text: site['사이트명'] }) : null, el('span', { class: 'mono faint', text: t.cz || t.case })]),
      el('h4', { text: t.title }),
      t.where || t.why ? el('p', { class: 'sl-what' }, [t.where ? '바뀐 곳: ' + t.where : '', t.where && t.why ? ' · ' : '', t.why ? '이유: ' + t.why : '']) : null,
      t.case ? el('p', { class: 'sl-what' }, ['유지보수 사건에서 나온 후보예요. ', el('button', { type: 'button', class: 'link', onclick: () => h.openCase(t.case) }, '사건 보기')]) : null,
      t.links.length ? el('ul', { class: 'sl-links' }, t.links.map((l) => linkRow(d, t, l))) : null,
      has && t.part !== 'sure' ? null : wait ? el('p', { class: 'sl-sent', role: 'status', text: '「' + sentName(wait) + '」로 보냈어요. 보통 10분 안에 반영돼요.' }) : [
        has ? null : el('p', { class: 'sl-note', text: t.no ? '표준과 다르지 않다고 확인했어요.' : 'AI가 아직 후보를 고르지 않았어요. 기다리지 않고 직접 기능을 골라도 돼요.' }),
        no ? el('p', { class: 'sl-warn bad', text: refusedSay(no) }) : null,
        B.bad[t.cz] ? el('p', { class: 'sl-warn bad', role: 'alert', text: B.bad[t.cz] }) : null,
        h.csWrite() ? (B.pick && B.pick.key === t.cz ? picker(d, t, null) : el('div', { class: 'mc-actions' }, [btn(has ? '기능 더 고르기' : '기능 고르기', () => openPick(t.cz), { id: has ? 'more' : 'pick', main: !has && !t.no })])) : null],
    ])
  }
  function renderLinks(body, d) {
    if (!ready(d)) { body.appendChild(el('p', { class: 'q-empty', 'data-sl-off': '1', text: '사이트별 기능이 아직 켜져 있지 않아요. 공장장에게 CS 시트에 「스펙이음」 탭을 추가해 달라고 요청하세요.' })); return }
    const q = S.cs.q.trim().toLowerCase(), not = stdNow(d)
    const all = tasks(d).filter((t) => (!S.cs.site || t.site === S.cs.site) && (!q || [t.key, t.site, t.title, t.where, t.why].join('\n').toLowerCase().includes(q)))
    const n = (k) => all.filter((t) => t.part === k).length
    const part = B.part || (PARTS.find((p) => n(p[0])) || PARTS[0])[0]
    body.appendChild(el('p', { class: 'sl-lead', text: '사이트에 맞춰 고친 일이 표준 제품의 어느 기능에 해당하는지 연결해 주세요. 담당자가 확인한 것만 모두가 보는 스펙 관계도에 나와요. 이름은 나오지 않고 사이트 번호만 보여요.' }))
    body.appendChild(el('div', { class: 'lv-chips', role: 'group', 'aria-label': '확인 상태' }, PARTS.map(([k, name]) => el('button', { type: 'button', class: 'lv-chip', 'aria-pressed': String(part === k), 'data-sl-part': k, onclick: () => { B.part = k; B.pick = null; h.renderCs() } }, [name + ' ', el('b', { class: 'num', text: k === 'again' && not ? (not === 'bad' ? '모름' : '…') : String(n(k)) })]))))
    if (not === 'bad') body.appendChild(el('p', { class: 'sl-warn', role: 'status', 'data-sl-std': 'bad', text: '표준 스펙을 읽지 못해 다시 확인할 것이 있는지 알 수 없어요. 「새로 읽기」를 눌러 주세요.' }))
    const list = all.filter((t) => t.part === part)
    body.appendChild(list.length ? el('div', { class: 'sl-list' }, list.map((t) => taskCard(d, t)))
      : el('p', { class: 'q-empty', text: part === 'todo' ? '확인할 것이 없어요.' : part === 'again' ? (not === 'wait' ? '표준 스펙을 읽는 중이에요.' : not ? '다시 확인할 것이 있는지 아직 알 수 없어요.' : '표준이 바뀌어 다시 확인할 것은 없어요.') : '아직 확인한 것이 없어요.' }))
  }
  /* 유지보수 사건의 자세히 — 이 일로 달라진 기능이 있으면 한 줄과 확인하러 가는 단추 */
  function caseNote(item, d) {
    if (!ready(d)) return null
    const cz = d.customs.filter((c) => c['이유'].includes(item.id) && c['사이트ID'] === item.site).map((c) => c['CZ ID'])
    const links = d.slinks.filter((l) => l['상태'] !== '아님' && l['사이트ID'] === item.site && (l['사건ID'] === item.id || cz.includes(l['CZ ID'])))
    if (!links.length) return null
    const todo = links.some((l) => l['상태'] === '후보')
    return el('div', { class: 'mc-part', 'data-sl-case': item.id }, [el('strong', { text: '이 유지보수로 표준과 달라진 기능' }), el('ul', { class: 'sl-links' }, links.map((l) => el('li', { class: 'sl-head' }, [howPill(l['방식']), spot(l), l['상태'] === '후보' ? el('span', { class: 'pill', text: '확인 전' }) : null]))),
      todo ? btn('확인하러 가기', () => { B.part = 'todo'; h.openLinks(item.site) }, { id: 'go' }) : null])
  }

  /* ── 3. 스펙 지도에 겹치기 ── 사이트를 고르지 않으면 제품 지도에 다르게 쓰는 사이트의 수와 번호를, 고르면 그 사이트에서 도는 모습을.
     x: 표준 지도(specs.js 의 색인), doc: 공용 자료 sites(없으면 null), site: 고른 사이트 번호 또는 '' */
  const SAYS = { 바꿈: '이 기능이 표준과 다르게 작동해요.', 더함: '표준에 없는 기능을 더했어요.', 끔: '이 기능을 쓰지 않아요.' }
  const AGAIN = ['', '표준 스펙의 기능 설명이 바뀌었어요. 이 사이트에 맞춰 고친 내용을 그대로 두어도 되는지 CS 담당자가 다시 확인해야 해요.', '연결해 둔 기능이 표준 스펙에서 없어졌어요. CS 담당자가 연결할 기능을 다시 골라야 해요.']
  const uniq = (l) => [...new Set(l)]
  function overlay(x, doc, site, on) {
    if (!doc) return null
    const spot = (l) => { const s = x.by[l.spec]; return !s ? '' : l.how !== '더함' && l.item && s.reqs.some((q) => q.key === l.item) ? 'q:' + l.spec + '#' + l.item : 'e:' + l.spec }          // 더한 기능은 늘 피처 아래에 둔다
    const sure = (doc.links || []).filter((l) => SITE.test(l[0]) && HOW.includes(l[4])).map(([st, cz, spec, item, how, again]) => ({ id: cz, site: st, cz, spec, item, how, again, guess: false })).map((l) => ({ ...l, at: spot(l) }))
    const cs = () => (h.csOn() ? S.cs.data : null)          // CS 권한이 있는 사람이 본인 토큰으로 읽은 시트. 없으면 번호만
    const sites = uniq(sure.map((l) => l.site)).sort()
    const lost = site && !sites.includes(site) ? site : ''          // 주소로 왔지만 이 저장소에는 확인된 것이 없는 사이트
    if (lost) site = ''
    const guess = () => { const d = cs(); return d && d.slinks ? d.slinks.filter((l) => l['상태'] === '후보' && l['저장소'] === x.repo && x.by[l['스펙']]).map((l) => ({ id: l['CZ ID'] || l['이음ID'], site: l['사이트ID'], cz: l['CZ ID'], spec: l['스펙'], item: l['항목'], how: l['방식'], again: 0, guess: true })).map((l) => ({ ...l, at: spot(l) })) : [] }
    const mine = () => sure.concat(guess()).filter((l) => !site || l.site === site)
    const specsIn = (id) => (id[0] === 'w' ? (x.groups.find((g) => g.id === id.slice(2)) || { specs: [] }).specs : []).map((s) => s.p)
    /* 그 자리에 바로 걸린 것 · 아래까지 모은 것. 피처를 통째로 껐으면 그 아래 유저 스토리도 끈 것이다 */
    const here = (id) => mine().filter((l) => l.at === id || (id[0] === 'q' && l.how === '끔' && l.at === 'e:' + id.slice(2).split('#')[0]))
    const under = (id) => { if (id[0] === 'p') return mine(); if (id[0] === 'q') return here(id); const ps = id[0] === 'e' ? [id.slice(2)] : specsIn(id); return mine().filter((l) => ps.includes(l.spec)) }
    const one = (id) => mine().find((l) => 'o:' + l.id === id)
    const siteRow = (st) => { const d = cs(); return d && d.sites.find((y) => y['사이트ID'] === st) }
    const siteName = (st) => { const r = siteRow(st); return r ? r['사이트명'] : '' }
    const custom = (l) => { const d = cs(); return d && l.cz ? d.customs.find((c) => c['CZ ID'] === l.cz) : null }
    const nameAt = (l) => { const s = x.by[l.spec], q = s && l.at[0] === 'q' && s.reqs.find((y) => y.key === l.item); return q ? q.name : s ? s.t.replace(/ Specification$/, '') || s.id : '' }
    const title = (l) => { const c = custom(l); return (c && c['제목']) || l.site + '에서 더한 기능' }
    const pillOf = (l) => [howPill(l.how), l.guess ? el('span', { class: 'pill', text: '확인 전' }) : l.again ? el('span', { class: 'pill sv-again', text: '다시 확인할 것' }) : null]

    const near = (id) => { if (id[0] !== 'e') return []; const l = mine().filter((y) => y.how === '더함' && y.at === id && (site || !y.guess)); return l.length ? [{ g: 'o', t: '사이트에서 더함', items: l.map((y) => ({ id: 'o:' + y.id, lv: 'own', why: [], short: y.site + (y.cz ? ' · ' + y.cz : ''), end: true })) }] : [] }
    const seat = (id) => (one(id) || {}).at || ''
    const label = (id) => { const l = one(id); return { t: l ? title(l) : id.slice(2), s: l ? l.site : '' } }
    const nDiff = (l) => { const g = l.filter((y) => y.guess).length; return '다르게 쓰는 기능 ' + (l.length - g) + '개' + (g ? ' · 확인 전 ' + g + '개' : '') }          // 수는 확인한 것만 센다
    function mark(id) {
      if (!'pweq'.includes(id[0])) return null
      const all = under(id), l = site && 'eq'.includes(id[0]) && here(id).find((y) => y.how !== '더함')
      if (l) return { t: l.how + (l.guess ? ' · 확인 전' : l.again ? ' · 다시 확인' : ''), say: l.site + '에서 ' + l.how + (l.guess ? ', 확인 전' : l.again ? ', 다시 확인할 것' : ''), cls: 'sh-' + HOW.indexOf(l.how) + (l.again ? ' sv-again' : '') }
      const ok = all.filter((y) => !y.guess), n = site ? ok.length : uniq(ok.map((y) => y.site)).length, g = site ? all.length - n : 0
      return !n && !g ? null : site ? { t: n ? '다름 ' + n + '개' : '확인 전 ' + g + '개', say: site + '에서 ' + nDiff(all), cls: 'sv-n' } : { t: '사이트 ' + n + '곳', say: '다르게 쓰는 사이트 ' + n + '곳', cls: 'sv-n' }
    }
    const jump = (l) => (l.at ? el('button', { type: 'button', class: 'link sl-at', 'data-sv-at': l.at, onclick: () => on.find(l.how === '더함' ? 'o:' + l.id : l.at, l.at) }, nameAt(l)) : el('span', { class: 'sl-at', text: l.again === 2 ? '표준에서 없어진 기능' : cs() ? title(l) : '표준에 없는 기능' }))
    const row = (l) => el('li', { 'data-sv-l': l.id }, [el('span', { class: 'sv-h' }, [pillOf(l), jump(l)]), el('span', { class: 'faint small' }, [el('span', { class: 'mono', text: l.cz }), cs() && custom(l) && l.at ? ' ' + custom(l)['제목'] : ''])])
    /* 고른 것의 곁 — 제품 지도면 어느 사이트가 다른지, 사이트를 골랐으면 무엇이 다른지 */
    function box(id) {
      if (!'pweqo'.includes(id[0])) return null
      if (id[0] === 'o') { const l = one(id); return l ? el('div', { class: 'sv-box', 'data-sv-box': id }, detail(l)) : null }
      const list = under(id)
      if (!list.length) return null
      if (site) { const at = 'eq'.includes(id[0]) ? here(id).filter((l) => l.how !== '더함') : [], rest = id[0] === 'q' ? [] : list.filter((l) => !at.includes(l))
        return el('div', { class: 'sv-box', 'data-sv-box': id }, [at.map(detail), rest.length ? [el('h5', { text: site + '에서 ' + nDiff(rest) }), el('ul', null, rest.map(row))] : null]) }
      const by = uniq(list.map((l) => l.site)).sort(), sureBy = uniq(list.filter((l) => !l.guess).map((l) => l.site))
      return el('div', { class: 'sv-box', 'data-sv-box': id }, [el('h5', { text: '다르게 쓰는 사이트 ' + sureBy.length + '곳' }), el('ul', null, by.map((st) => { const l = list.filter((y) => y.site === st), few = 'eq'.includes(id[0]) ? l : []
        return el('li', { 'data-sv-s': st }, [el('span', { class: 'sv-h' }, [el('button', { type: 'button', class: 'link sl-at mono', 'data-sv-go': st, title: '이 사이트에서 쓰는 모습으로 보기', onclick: () => on.pick(st) }, st),
          few.length ? uniq(few.map((y) => y.how + (y.guess ? 1 : 0))).map((k) => { const y = few.find((z) => z.how + (z.guess ? 1 : 0) === k); return [howPill(y.how), y.guess ? el('span', { class: 'pill', text: '확인 전' }) : null] }) : el('span', { class: 'faint small', text: nDiff(l) })]),
          siteName(st) ? el('span', { class: 'faint small', text: siteName(st) }) : null]) })), el('p', { class: 'faint small', text: '사이트 번호를 누르면 그 사이트에서 쓰는 모습으로 바뀌어요.' })])
    }
    function detail(l) {
      const c = custom(l)
      return [el('p', { class: 'sv-h' }, [pillOf(l), el('span', { class: 'mono small', text: l.site + (l.cz ? ' · ' + l.cz : '') })]), el('p', { class: 'small', text: l.site + '에서는 ' + SAYS[l.how] }),
        l.guess ? el('p', { class: 'small', text: 'AI가 고른 후보예요. CS 담당자가 아직 확인하지 않아 틀릴 수 있어요.' }) : null, AGAIN[l.again] ? el('p', { class: 'sl-warn', text: AGAIN[l.again] }) : null,
        c ? [el('p', { class: 'small' }, el('b', { text: c['제목'] })), c['바뀐 곳'] ? el('p', { class: 'small', text: '바뀐 곳: ' + c['바뀐 곳'] }) : null, c['이유'] ? el('p', { class: 'small', text: '이유: ' + c['이유'] }) : null] : h.csOn() ? null : el('p', { class: 'faint small', text: '자세한 내용은 CS 시트를 볼 권한이 있는 사람만 볼 수 있어요.' }),
        h.csOn() ? el('div', { class: 'sg-to' }, btn('현장 · CS에서 보기', () => { B.part = l.guess ? 'todo' : l.again ? 'again' : 'sure'; h.openLinks(l.site) }, { id: 'cs' })) : null,
        site ? null : el('div', { class: 'sg-to' }, btn(l.site + '의 모습 보기', () => on.pick(l.site), { id: 'site' }))]
    }
    /* 설치된 판이 최신 릴리즈보다 오래됐으면 알린다 — 지도는 늘 최신 표준이다 */
    function late() {
      const r = siteRow(site), d = cs(), v = r && str(r['설치 판']), to = d && d.releases.filter((y) => y['판'] && y['릴리즈 날짜']).sort((a, b) => b['릴리즈 날짜'].localeCompare(a['릴리즈 날짜']))[0]
      return v && to && to['판'] !== v ? '이 사이트에는 이전 버전(' + v + ')이 설치돼 있어요. 화면은 최신 표준(' + to['판'] + ')을 기준으로 보여 줘서, 그동안 바뀐 기능은 사이트에서 다르게 작동할 수 있어요.' : ''
    }
    function bar() {
      if (!sites.length) return null
      if (h.csOn() && !S.cs.data && !S.cs.loading && !S.cs.denied && !S.cs.err) h.csLoad()          // 이름과 바꾼 내용은 CS 시트에서만 — 처음 한 번
      const sel = el('select', { id: 'svSite', onchange: (e) => on.pick(e.target.value) }, [el('option', { value: '', text: '표준 제품' })].concat(sites.map((st) => el('option', { value: st, text: st + (siteName(st) ? ' ' + siteName(st) : '') + ' · 다르게 쓰는 기능 ' + sure.filter((l) => l.site === st).length + '개' }))))
      sel.value = site
      const list = site ? mine() : [], old = site ? late() : ''
      return el('div', { class: 'sv', 'data-sv-bar': site || 'all' }, [
        el('div', { class: 'sv-top' }, [el('label', { class: 'sel' }, [el('span', { text: '사이트' }), sel]), site ? btn('표준 제품으로', () => on.pick(''), { id: 'all' }) : el('p', { class: 'faint small', text: '사이트 ' + sites.length + '곳에서 표준과 다르게 쓰는 기능이 있어요. 사이트를 고르면 아래 내용이 그 사이트에서 실제로 쓰는 모습으로 바뀌어요.' })]),
        lost ? el('p', { class: 'sl-warn', 'data-sv-lost': '1', text: lost + '에서 표준과 다르게 쓰는 기능은 아직 확인된 것이 없어요. 사이트를 선택하지 않은 상태로 보여 드려요.' }) : null,
        site ? [el('h4', { text: site + '에서 다르게 쓰는 기능 ' + list.filter((l) => !l.guess).length + '개' }), el('ul', { class: 'sv-list' }, list.map(row)), old ? el('p', { class: 'sl-warn', 'data-sv-late': '1', text: old }) : null,
          el('p', { class: 'faint small', text: '최신 표준 스펙에 이 사이트에서 다르게 쓰는 기능을 겹쳐 보여요.' + (h.csOn() ? '' : ' CS 담당자가 확인한 것만 나와요.') })] : null])
    }
    /* 목록의 카드에 붙는 표시 — 상자의 것과 같은 말 */
    const tag = (id) => { const m = mark(id); return m ? el('span', { class: 'sg-sv ' + m.cls, 'data-sv': m.t, 'aria-label': m.say, text: site ? m.t : m.say }) : null }
    /* 끼운 화면(AI CTO)에 알리는 것 — 사이트에서 더한 기능은 그 피처로 바꿔 알린다. CS 시트에서 읽은 제목이 이 화면 밖으로 나가지 않는다 */
    const told = (k) => { const l = one(k.node || ''); return !l ? k : l.at ? { ...k, node: l.at, title: nameAt(l), kind: '피처' } : { node: '' } }
    return { site, key: JSON.stringify([site, sure]), near, seat, label, mark, box, bar, tag, told }
  }
  return { COLS, norm, apply, items, visible, sig, card, row, isCase: (k) => CASE.test(str(k)), csNorm, renderLinks, count, picking: () => !!B.pick, caseNote, overlay, HOW, HOW_SAY }
}

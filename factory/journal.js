/* 저널 — 보드 옆에 늘 떠 있는 패널. 새 화면 · 볼만한 진행 · 물어본 것의 답이 위에서부터 쌓인다. 읽는 곳이라 답하기 · Accept 는 없고, 누르면 그 카드 · 답 · 승인 요청으로 간다.
   글은 새 장부가 아니라 이미 읽은 것에서 만든다: 시트 「변경」의 「소식」 칸(수집기 journal.cell — 사진 · 결과물 · 단계가 바뀐 때) · 계획 보고 · 승인 요청 · 질문의 답.
   갈래는 그 자료의 칸으로만 정한다(글의 낱말로 짐작하지 않음). 때를 모르는 것은 싣지 않는다.
   고객 비공개 저장소의 일은 카드에서 이미 보이는 것(제목 · 단계 · 결과물의 이름과 링크 · 승인 요청과 답)만 싣고 글에 priv 를 단다. 사진 · 진행 글 · 의견은 싣지 않는다.
   priv 글은 이 패널에만 나온다: 밖으로 내주는 posts() 는 언제나 priv 를 뺀 것이다(TV 모드가 쓴다). 비공개로 올린 물음과, 걸린 change 를 보드에서 찾을 수 없어 알 수 없는 것은 패널에도 싣지 않는다.
   검색은 최근 14일 · 200개에 매이지 않는다: 읽어 둔 승인 요청 · 답 전부와, 소식이 남아 있지 않은 일은 카드(제목 · 이름 · 결과물)로 찾는다. */
window.CB_JOURNAL = function (h) {
  'use strict'
  const { S, $, el, add, clear, svgIcon, str, cut, firstLine, parseTime, rel, fmtFull, fmtDay } = h
  const KEY = 'change-board-journal', DAY = 86400000
  const KEEP_DAYS = 14, KEEP = 200, PAGE = 40, SHOTS = 4
  const SEP = ' · '
  const wide = window.matchMedia('(min-width: 1100px)') // 이보다 좁으면 보드를 줄이지 않고 옆에서 나온다

  // 갈래 → [이름, 색, 그림]
  const KINDS = {
    shots: ['새로운 화면', 'blue', 'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15.5 9h.01'],
    figure: ['숫자로 보는 공장', 'blue', 'M4 20h16M7 20v-6M12 20V9M17 20V4'], // 일에 묶이지 않은 글 둘 — 아래 factory
    kudos: ['검토 축하', 'green', 'M12 3a5.5 5.5 0 1 0 0 11a5.5 5.5 0 0 0 0-11M8.5 13l-1.5 8 5-3 5 3-1.5-8'],
    result: ['결과물', 'plan', 'M8 5v14l11-7z'],
    review: ['검수 대기', 'orange', 'M9 11l3 3 8-8M20 12v7H4V5h11'],
    doc: ['문서 승인 대기', 'plan', 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6'],
    done: ['반영됨', 'green', 'M5 12.5l4.5 4.5L19 7'],
    fail: ['병합 실패', 'crit', 'M12 8v5M12 16.5h.01M12 3l9.5 17h-19z'],
    drop: ['버림', 'gray', 'M6 6l12 12M18 6L6 18'],
    hold: ['보류', 'gray', 'M9 5v14M15 5v14'],
    turn: ['방향 바꿈', 'plan', 'M4 12h11a4 4 0 0 0 0-8h-3M4 12l4-4M4 12l4 4'],
    blocked: ['막힘', 'crit', 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M6 6l12 12'],
    ask: ['승인 요청', 'orange', 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5h.01M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18'],
    picked: ['정한 것', 'green', 'M5 12.5l4.5 4.5L19 7'],
    answer: ['답 옴', 'blue', 'M4 5h16v11H10l-5 4v-4H4z'],
    card: ['작업', 'gray', 'M4 5h16v14H4zM4 10h16'], // 검색에만 — 소식이 남아 있지 않은 일
  }
  if (h.tech) KINDS.tech = h.tech.KIND // (v1.66) 오늘의 기술 — 글 · 화면은 tech.js
  // 단계 이름(시트 「단계」와 같은 이름) → [갈래, 한 문장]
  const STAGE_SAY = {
    '검수 대기': ['review', '다 만들어 검수를 기다려요.'],
    '반영됨': ['done', '검수를 통과해 main에 반영했어요.'],
    '병합 실패': ['fail', '합치지 못해 작업자가 고치고 있으니 기다려 주세요.'],
    '버림': ['drop', '이 일은 하지 않기로 했어요.'],
    '보류': ['hold', '이 일을 잠시 멈춰 두었어요.'],
    'proposal 검토': ['doc', '제안서를 다 써 승인을 기다려요.'], 'spec 검토': ['doc', '스펙을 다 써 승인을 기다려요.'], 'design 검토': ['doc', '설계 문서를 다 써 승인을 기다려요.'],
  }

  /* ── 「소식」 칸 → { hidden(아무것도 싣지 않음), priv(이 패널에만), items: [{ at, kind: shot · result · stage, … }] } ── */
  const RESULT = /^(영상|문서|폴더|파일|사진):([a-z]+):(\S+)$/, KIND_OF = { 영상: 'video', 문서: 'doc', 폴더: 'folder', 파일: 'file', 사진: 'image' }
  function item(at, kind, a, b) {
    const t = parseTime(at)
    if (!isFinite(t)) return null
    if (kind === '단계') return STAGE_SAY[a] ? { at: t, kind: 'stage', stage: a } : null
    if (kind === '사진') { const [id, group] = str(a).split(':'); return h.fileId(id) ? { at: t, kind: 'shot', id, group: group || id, name: b || '화면' } : null }
    const m = RESULT.exec(a)
    return kind === '결과물' && m ? { at: t, kind: 'result', what: KIND_OF[m[1]], src: m[2], id: m[3], name: b || m[1] } : null
  }
  /* ── (v1.56) 일에 묶이지 않은 글 — 「숫자로 보는 공장」 · 「검토 축하」. 언제 무엇을 실을지는 수집기(factorynews.py)가 한 번 정하고, 여기서는 시트 「정보」의 「공장 소식」 줄을 글로 바꾼다.
     <때> · 숫자 · 끝난 일|끝난 일 기록|재작업률 · <그 주 월요일> · <그 주 값> · <견준 주 월요일 | 견준 주의 수> · <견준 값>
     <때> · 축하 · <이름> · <첫날> · <끝날> · <승인> · <놓침> · <연속>[ · <그 사람이 남긴 구글 프로필 사진 주소>]
     글 번호는 f:<갈래>:<주> — 저장소 이름도 일의 제목도 들어 있지 않다. 누르면 「통계」의 그 숫자로 간다(stat) ── */
  const DATE = /^\d{4}-(\d\d)-(\d\d)$/, PHOTO = /^https:\/\/lh\d\.googleusercontent\.com\/[\w\-=/.]+$/
  function span(a, b) {
    const x = DATE.exec(a), y = DATE.exec(b)
    return Number(x[1]) + '월 ' + Number(x[2]) + (x[1] === y[1] ? '~' : '일~' + Number(y[1]) + '월 ') + Number(y[2]) + '일'
  }
  const week = (d) => span(d, new Date(Date.parse(d + 'T00:00:00Z') + 6 * DAY).toISOString().slice(0, 10))
  const rate = (k, n) => Math.round(k / n * 100) + '%', pair = (v) => { const m = /^(\d+)\/(\d+)$/.exec(v); return m && +m[2] ? [+m[1], +m[2]] : null }
  function factory(line) {
    const [when, sort, what, a, b, c, d, e, photo] = str(line).split(SEP).map(str), at = parseTime(when), n = Number(b), m = Number(d)
    if (!isFinite(at) || !DATE.test(a)) return null
    if (sort === '축하') {
      const [ok, miss, run] = [c, d, e].map(Number)
      if (!what || !DATE.test(b) || !(ok > 0) || !(miss >= 0)) return null
      return { id: 'f:kudos:' + b, kind: 'kudos', at, title: what + ' 님, 꼼꼼한 검토 고마워요', text: span(a, b) + '에 ' + ok + '건을 승인했고, 승인 후 2주 안에 다른 사람이 문제를 찾아 다시 손본 일은 ' + (miss ? miss + '건이에요.' : '없어요.'),
        fig: { tiles: [[ok + '건', '검토'], [rate(miss, ok), '재작업률']].concat(run > 1 ? [[run + '주', '연속 축하']] : []) }, stat: { to: 'reviewers', name: what }, photo: PHOTO.test(photo) ? photo : '' }
    }
    if (sort !== '숫자') return null
    if (what === '재작업률') {
      const x = pair(b), y = pair(d)
      if (!x || !y || !DATE.test(c)) return null
      return { id: 'f:rework:' + a, kind: 'figure', at, title: '재작업률이 ' + rate(...y) + '에서 ' + rate(...x) + '로 내려갔어요', text: week(a) + '에 결과가 나온 ' + x[1] + '건 가운데 ' + x[0] + '건을 다시 손봤어요. 그 전주에는 ' + y[1] + '건 가운데 ' + y[0] + '건이었어요.',
        fig: { bars: [[week(c), y[0] / y[1], rate(...y)], [week(a), x[0] / x[1], rate(...x)]] }, stat: { to: 'rework', week: a } }
    }
    if (!(n > 0) || !(m >= 0)) return null
    const base = { id: 'f:done:' + a, kind: 'figure', at, stat: { to: 'done', week: a } }
    if (what === '끝난 일') return DATE.test(c) ? { ...base, title: '한 주에 ' + n + '건이 검수를 통과했어요. 그 전주보다 ' + (n - m) + '건 많아요', text: week(a) + '에 검수를 통과한 일이에요. 그 전주에는 ' + m + '건이었어요.', fig: { bars: [[week(c), m / n, m + '건'], [week(a), 1, n + '건']] } } : null
    if (what === '끝난 일 기록') return { ...base, title: '한 주에 ' + n + '건, 최근 ' + c + '주 가운데 가장 많이 끝냈어요', text: week(a) + '에 검수를 통과한 일이에요. 그 전에 가장 많았던 주는 ' + m + '건이었어요.', fig: { bars: [['이전 최고 기록', m / n, m + '건'], [week(a), 1, n + '건']] } }
    return null
  }
  // 글 · TV 모드가 함께 쓰는 그림 — 견준 두 막대 또는 숫자 칸. 막대는 같은 내용이 글에도 있어 읽어 주지 않고, 숫자 칸은 재작업률과 연속 주가 거기에만 있어 읽어 준다
  function figure(f) {
    if (f.tiles) return el('div', { class: 'nf nf-tiles' }, f.tiles.map((t) => el('div', {}, [el('b', { class: 'num', text: t[0] }), el('span', { text: t[1] })])))
    return el('div', { class: 'nf nf-bars', 'aria-hidden': 'true' }, f.bars.map((b, i) => el('div', { class: i ? 'is-now' : '' }, [el('span', { text: b[0] }), el('b', { class: 'num', text: b[2] }), el('i', {}, el('u', { style: 'width:' + Math.max(2, Math.round(b[1] * 100)) + '%' }))])))
  }
  // 축하받는 사람의 사진 — 이름이 글에 있어 읽어 주지 않는다. 못 받으면 자리까지 없애 사진이 없는 글과 같은 모양이 된다
  function face(url, big) { // big: 주소 끝의 크기(=s96-c)를 키워 받고, 안 되면 온 주소 그대로
    const src = big ? url.replace(/=s\d+(-c)?$/, '=s384-c') : url
    return el('img', { class: 'nf-face', src, alt: '', decoding: 'async', referrerpolicy: 'no-referrer', draggable: 'false', onerror: (e) => { const n = e.currentTarget; if (n.getAttribute('src') !== url) n.src = url; else n.remove() } })
  }
  // 칸이 비었거나 첫 줄의 key 가 다르면(옛 수집기로 되돌려 줄이 밀린 시트) 모르는 것 — null 이면 그 change 의 일은 싣지 않는다
  function parse(v, key) {
    if (v == null || v === '') return null
    const made = (shut, panel, items) => ({ hidden: shut && !panel, priv: shut && panel, items: !shut ? items : panel ? items.filter((x) => x && x.kind !== 'shot') : [] })
    if (typeof v === 'object') return made(!!v.private, !!v.panel, (Array.isArray(v.items) ? v.items : []).map((x) => item(x.at, x.kind, x.stage || str(x.ref) + (x.group ? ':' + x.group : ''), x.name)).filter(Boolean))
    const lines = str(v).split('\n').map(str).filter(Boolean)
    const head = (lines.shift() || '').split(SEP)
    return head[0] !== key ? null : made(head[1] === '비공개', /^소식 \d+$/.test(head[2] || ''), lines.map((l) => { const p = l.split(SEP); return item(p[0], p[1], p[2], p.slice(3).join(SEP)) }).filter(Boolean))
  }

  /* ── 읽은 것 → 글 ── */
  // 싣지 않는 것 — 비공개로 올렸거나 어느 일인지 확인할 수 없는 것. 걸린 일이 아예 없는 물음 · 답은 싣는다(답의 절반쯤이 그렇고, 비공개면 올릴 때 비공개로 올린다)
  // priv… = 고객 비공개 저장소의 일에 걸린 것 — 이 패널에만
  function gate() {
    const byKey = new Map(S.changes.map((c) => [c.key, c])), closed = (k) => { const c = byKey.get(k); return !c || !c.news || c.news.hidden }, priv = (k) => { const c = byKey.get(k); return !!(c && c.news && c.news.priv) }
    // 의견에서 온 요청의 제목 · 내용은 의견 원문이다 — 비공개 일이면 싣지 않는다
    const secret = new Set(S.asks.filter((a) => a.secret || h.askKeys(a).some(closed) || (a.q && a.q.opinions && h.askKeys(a).some(priv))).map((a) => a.id))
    const known = new Set(S.asks.map((a) => a.id)), inner = new Set(S.asks.filter((a) => h.askKeys(a).some(priv)).map((a) => a.id))
    // (v1.63) 피드백에 이은 단순 작업은 change 칸이 비어 있다 — 그 피드백의 카드로 가린다. 어느 카드인지 모르면 싣지 않는다
    const at = (q) => q.change || (q.feedback && h.lineOf ? h.lineOf(q) : '')
    return { closed, priv, at, ask: (id) => secret.has(id), qa: (q) => (!!(q.change || q.feedback) && closed(at(q))) || (!!q.ask && (secret.has(q.ask) || !known.has(q.ask))),
      privAsk: (id) => inner.has(id), privQa: (q) => priv(at(q)) || (!!q.ask && inner.has(q.ask)) }
  }
  // 글마다 바뀌지 않는 번호 id 와, 새 소식인지 가리는 표시 mark 를 둔다. 사진이 더 붙거나 물음에 답하면 id 는 그대로이고 mark 만 바뀌어 다시 새 소식이 된다.
  // id 의 규칙은 design.md 「글의 자료 꼴」 — 다른 기록이 이 번호를 가리키므로 바꾸지 않는다
  const hash = (t) => { let n = 5381; for (const x of t.replace(/\s+/g, ' ').trim()) n = (n * 33 ^ x.codePointAt(0)) >>> 0; return n.toString(36) }
  // deep = 검색에 쓸 것: 때를 가리지 않고 모두. more = 글에 보이지 않지만 찾을 수 있는 것 [[이름, 글]]
  function posts(deep) {
    const out = [], since = deep ? -Infinity : Date.now() - KEEP_DAYS * DAY, shut = gate()
    const push = (p, more) => { if (isFinite(p.at) && (p.at >= since || p.keep)) out.push({ mark: p.id, ...p, ...(deep ? { more: (p.key ? [['작업 이름', p.key]] : []).concat(more || []) } : {}) }) }
    for (const c of S.changes) {
      if (!c.news || c.news.hidden) continue
      const base = { key: c.key, title: c.title || c.name, ...(c.news.priv ? { priv: true } : {}) }, was = out.length
      const shots = c.news.items.filter((x) => x.kind === 'shot').sort((a, b) => b.at - a.at)
      const groups = new Map() // 묶음은 수집기가 정한다(journal._groups)
      for (const x of shots) groups.set(x.group, (groups.get(x.group) || []).concat([x]))
      for (const [first, g] of groups) {
        const id = 'p:' + c.key + ':' + first
        push({ ...base, id, mark: id + ':' + g[0].id, kind: 'shots', at: g[0].at, text: g.length > 1 ? '화면 사진 ' + g.length + '장을 새로 올렸어요.' : g[0].name.replace(/\.\w+$/, ''), pics: g }, [['사진', g.map((x) => x.name).join(' · ')]])
      }
      for (const x of c.news.items) {
        if (x.kind === 'result') push({ ...base, id: 'r:' + c.key + ':' + x.src + ':' + x.id, kind: 'result', at: x.at, text: x.what === 'video' && !c.news.priv ? x.name : '', result: x })
        else if (x.kind === 'stage') push({ ...base, id: 's:' + c.key + ':' + x.stage + ':' + x.at, kind: STAGE_SAY[x.stage][0], at: x.at, text: STAGE_SAY[x.stage][1] })
      }
      const same = new Set() // 때는 시트에 분까지만 있다. 같은 분에 알린 것이 둘일 수 있어 글의 지문을 붙이고, 글까지 같으면 하나로 본다
      for (const x of (!c.news.priv && c.progress && c.progress.plan && c.progress.plan.history) || []) {
        if (x.kind !== 'change' && x.kind !== 'blocked') continue
        const id = 'n:' + c.key + ':' + x.kind + ':' + Math.floor(x.at / 60000) * 60000 + ':' + hash(x.text)
        if (same.has(id)) continue
        same.add(id)
        push({ ...base, id, kind: x.kind === 'change' ? 'turn' : 'blocked', at: x.at, text: x.text + (x.why ? ' — ' + x.why : '') })
      }
      // 결과물의 이름은 처음 나온 때를 몰라 소식에 없는 것도 찾는다
      const names = deep ? c.results.now.concat(c.results.old).map((x) => x.name).filter((n) => !out.slice(was).some((p) => p.result && p.result.name === n)) : []
      if (deep && out.length === was) push({ ...base, id: 'c:' + c.key, kind: 'card', at: [c.archivedAt, c.updatedAt, c.createdAt].find(isFinite), text: '지금 단계는 「' + c.stage + '」예요.' }, names.map((n) => ['결과물', n]))
      else if (names.length) out[was].more.push(...names.map((n) => ['결과물', n]))
    }
    for (const a of S.asks) {
      if (shut.ask(a.id)) continue
      const keys = h.askKeys(a), wait = a.answer === h.ASK_WAIT
      if (a.answer === '취소' || (wait && !h.askOpen(a))) continue
      const priv = shut.privAsk(a.id)
      push({ ...(priv ? { priv } : {}), id: 'a:' + a.id, mark: (wait ? 'a:' : 'd:') + a.id, ask: a.id, key: a.change || keys[0] || '', kind: wait ? 'ask' : 'picked', at: wait ? a.at : a.answeredAt, title: a.title, text: wait ? '답을 기다려요.' : h.answerSum(a), pics: priv ? [] : h.mockPics(a) }, [['승인 요청', a.body], ['답', a.text]])
    }
    for (const q of S.qa) {
      if (!q.answer || (q.status !== '답함' && q.status !== '확인함') || shut.qa(q)) continue
      push({ ...(shut.privQa(q) ? { priv: true } : {}), id: 'q:' + q.id + ':' + q.answeredText, qa: q.id, key: shut.at(q), kind: 'answer', at: q.answeredAt, title: firstLine(q.text) || q.interpret || q.id, text: firstLine(q.answer).replace(/^#+\s*|[*`]/g, '') }, [['질문', q.text], ['답', q.answer]])
    }
    for (const q of h.fixes ? h.fixes(deep) : []) { // (v1.63) 피드백을 고친 기록 — 고객 비공개 저장소의 것은 싣지 않는다
      if (shut.closed(q.change) || shut.priv(q.change)) continue
      push({ id: q.id + ':' + q.answeredText, fix: q.feedback, key: q.change, kind: 'answer', at: q.answeredAt, title: '피드백대로 고쳤어요', text: firstLine(q.answer).replace(/^#+\s*|[*`]/g, '') }, [['피드백', q.text], ['고친 것', q.answer]])
    }
    for (const l of str(S.factoryNews).split('\n')) { const p = factory(l); if (p) push({ key: '', ...p }) }
    if (h.tech) h.tech.posts().forEach(push) // 오래 새로 못 만들었으면 가장 최근 것 하나는 14일이 지나도 남는다(keep)
    return out.sort((a, b) => b.at - a.at || (a.id < b.id ? 1 : -1))
  }
  const outside = () => posts().filter((p) => !p.priv) // 이 패널 밖으로 내주는 것
  function filtered(all, most = KEEP) {
    const vis = h.filterOn() ? new Set(h.visible().map((c) => c.key)) : null
    // 걸린 일이 없는 물음 · 답은 저장소 · 요청자 · 유형을 알 수 없다 — 찾기만 걸었을 때 글로 견준다
    const words = S.q.toLowerCase().split(/\s+/).filter(Boolean), only = words.length && !(S.repo || S.only || S.requester || S.type || S.level)
    // 거른 뒤에 자른다 — 자른 뒤에 거르면 걸러 본 저장소의 소식이 있어도 없다고 한다
    return (vis ? all.filter((p) => (vis.has(p.key) || (!p.key && only && words.every((w) => (p.title + '\n' + p.text).toLowerCase().includes(w))))) : all).slice(0, most)
  }

  /* ── 검색 ── 낱말이 모두 든 글. 글자를 조합하는 중이라 맞는 것이 없으면, 마지막 글자의 받침을 떼고 앞이 같은 것까지 본다(「보고」를 치는 사이의 「복」) */
  const flat = (t) => str(t).normalize('NFC').replace(/\s+/g, ' ')
  const low = (t, loose) => (loose ? flat(t).normalize('NFD') : flat(t)).toLowerCase()
  const split = (t) => flat(t).split(' ').filter(Boolean)
  function half(words) {
    const l = words.slice(), w = l.pop() || '', c = w.charCodeAt(w.length - 1), end = c >= 0xAC00 && c <= 0xD7A3 ? String.fromCharCode(c - (c - 0xAC00) % 28) : /[ㄱ-ㅣ]/.test(w.slice(-1)) ? '' : w.slice(-1)
    return l.concat(w.slice(0, -1) + end).filter(Boolean)
  }
  function hits(pool, words, loose) {
    const ws = words.map((w) => low(w, loose))
    return pool.filter((p) => { const hay = low([p.title, p.text, p.result ? p.result.name : ''].concat(p.more.map((m) => m[1])).join('\n'), loose); return ws.every((w) => hay.includes(w)) })
  }
  // 맞은 자리 [[처음, 끝]] — 화면에 보이는 글(flat)의 글자 자리로
  function spots(t) {
    const chars = [...t], at = [], ws = F.words.map((w) => low(w, F.loose)), on = []
    let hay = ''
    chars.forEach((ch, i) => { for (const x of low(ch, F.loose) || ch) { hay += x; for (let k = 0; k < x.length; k++) at.push(i) } })
    for (const w of ws) for (let k = hay.indexOf(w); k >= 0; k = hay.indexOf(w, k + w.length)) for (let j = at[k]; j <= at[k + w.length - 1]; j++) on[j] = true
    return { chars, on }
  }
  function lit(t, max) {
    const { chars, on } = spots(flat(t)), i0 = on.findIndex(Boolean)
    if (i0 < 0) return null
    const from = max && chars.length > max && i0 > 40 ? i0 - 30 : 0, to = max ? Math.min(chars.length, from + max) : chars.length, out = [from ? '…' : '']
    for (let i = from; i < to;) { let j = i; while (j < to && !!on[j] === !!on[i]) j++; const s = chars.slice(i, j).join(''); out.push(on[i] ? el('mark', { class: 'jr-hit', text: s }) : s); i = j }
    return out.concat(to < chars.length ? '…' : '')
  }
  // 글에 보이는 것(제목 · 글 · 결과물 이름)에서 찾지 못한 낱말이 있으면 어디에 있는지 한 줄로
  function foundAt(p) {
    const say = low([p.title, p.text, p.result ? p.result.name : ''].join('\n'), F.loose), left = F.words.filter((w) => !say.includes(low(w, F.loose))), out = []
    while (left.length) { const m = p.more.find((x) => low(x[1], F.loose).includes(low(left[0], F.loose))); if (!m) break; out.push(m); for (let i = left.length - 1; i >= 0; i--) if (low(m[1], F.loose).includes(low(left[i], F.loose))) left.splice(i, 1) }
    return out.map((m) => el('p', { class: 'jr-where' }, [el('b', { text: m[0] }), ' '].concat(lit(m[1], 120) || [])))
  }

  /* ── 기억: 접었는지 · 본 글 ── (AI CTO 에 끼운 화면은 접힌 채 시작하고, 접은 것을 남기지 않는다) */
  let mem = {}
  try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) { mem = {} }
  const seen = new Set(Array.isArray(mem.seen) ? mem.seen : [])
  let alive = new Set()
  let first = !Array.isArray(mem.seen)
  let fold = h.local ? true : !!mem.fold, slid = false // slid = 좁은 화면에서 옆으로 나와 있음
  // 지금 있는 글의 번호는 모두 남기고, 빠진 글의 번호는 최근 1000개까지(잠깐 못 읽은 것이 다시 새것이 되지 않게)
  const kept = () => { const l = [...seen]; return l.filter((x) => !alive.has(x)).slice(-1000).concat(l.filter((x) => alive.has(x))) }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ fold: h.local ? !!mem.fold : fold, seen: kept() })) } catch (e) { /* 저장할 수 없으면 이 창에서만 */ } }

  /* ── 그리기 ── */
  let all = [], shown = [], fresh = new Set(), waiting = [], limit = PAGE, N = null, sigF = ''
  let F = null // 찾는 중 { words, loose, text, back: 읽던 자리 { list, limit, top, id, off } | null }. 찾는 동안 shown 은 결과이고, 새 소식이 와도 그대로 둔다
  const on = () => S.changes.some((c) => c.news)
  const open = () => (wide.matches ? !fold : slid)
  const atTop = () => N.list.scrollTop < 4

  function build() {
    const count = () => el('span', { class: 'jr-n num', hidden: true })
    N = { list: null }
    N.rail = el('button', { type: 'button', class: 'jr-rail', id: 'journalOpen', 'aria-controls': 'journal', 'aria-expanded': 'false', onclick: () => { if (!N.drag) toggle(true) } }, [svgIcon('M4 5h16v14H4zM8 9h8M8 13h8M8 17h4'), el('span', { class: 'jr-rail-t', text: '저널' }), N.count = count()])
    N.more = el('button', { type: 'button', class: 'btn sm jr-more', hidden: true, onclick: () => { limit += PAGE; draw() } }, '지난 소식 더 보기')
    N.empty = el('div', { class: 'jr-empty', hidden: true })
    N.ol = el('ol', { class: 'jr-ol' })
    N.list = el('div', { class: 'jr-list', tabindex: '0', role: 'region', 'aria-label': '저널 글' }, [N.ol, N.empty, N.more])
    N.pill = el('button', { type: 'button', class: 'jr-new', hidden: true, onclick: () => { if (F) look(true); else { N.list.scrollTop = 0; apply() } N.list.focus({ preventScroll: true }) } })
    N.x = el('button', { type: 'button', class: 'btn icon jr-x', id: 'journalClose', 'aria-label': '저널 접기', title: '저널 접기', onclick: () => toggle(false) }, svgIcon('M14 6l-6 6 6 6M20 5v14'))
    N.seek = el('button', { type: 'button', class: 'btn icon jr-x', id: 'journalFind', 'aria-expanded': 'false', 'aria-controls': 'journalFindBox', 'aria-label': '저널 검색', title: '저널 검색', onclick: () => seek(N.find.hidden) }, svgIcon('M11 4.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13M20 20l-4.2-4.2'))
    let wait = 0
    N.q = el('input', { type: 'search', id: 'journalQuery', autocomplete: 'off', enterkeyhint: 'search', placeholder: '제목·글·결과물·승인 요청 찾기', 'aria-label': '저널에서 찾을 말', 'aria-describedby': 'journalFindSay',
      oninput: (e) => { const c = e.isComposing; clearTimeout(wait); wait = setTimeout(() => look(false, c), N.q.value ? 150 : 0) },
      oncompositionend: () => { clearTimeout(wait); wait = setTimeout(look, 150) },
      onkeydown: (e) => { if (e.key === 'Enter' && !e.isComposing) { clearTimeout(wait); look() } } })
    N.find = el('div', { class: 'jr-find', id: 'journalFindBox', role: 'search', hidden: true }, [el('label', { class: 'search' }, [svgIcon('M11 4.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13M20 20l-4.2-4.2'), N.q]), N.say = el('p', { class: 'jr-say', id: 'journalFindSay', role: 'status' })])
    N.scrim = el('div', { class: 'jr-scrim', onclick: () => toggle(false) })
    N.panel = el('aside', { class: 'jr', id: 'journal', 'aria-labelledby': 'journalTitle' }, [
      el('header', { class: 'jr-head' }, [el('h2', { id: 'journalTitle', text: '저널' }), N.live = el('span', { class: 'vh', role: 'status' }), N.tv = h.tv ? el('button', { type: 'button', class: 'btn sm jr-tv', id: 'journalTvOpen', title: '저널 소식을 화면 가득 하나씩 자동으로 넘겨 보기', onclick: () => h.tv() }, 'TV 모드') : null, N.seek, N.x]),
      N.find,
      el('div', { class: 'jr-body' }, [N.pill, N.list])])
    document.body.append(N.scrim, N.panel, N.rail)
    N.list.addEventListener('scroll', () => { if (!F && waiting.length && atTop()) apply() }, { passive: true })
    N.list.addEventListener('click', (e) => { const a = e.target.closest('[data-pic]'); if (a) a.focus({ preventScroll: true }) }, true)
    swipe()
    let kept = false // AI CTO 는 해설을 트는 동안 이 틀을 창 가득 넓힌다 — 닫고 다시 좁아지면 옆에서 나와 있던 저널을 그대로 되돌린다
    wide.addEventListener('change', () => {
      if (slid) { kept = !!(h.tech && h.tech.state()); slide(false) } else if (kept && !wide.matches) { kept = false; slide(true) }
      place(); if (open() && !F) apply()
    })
    document.addEventListener('visibilitychange', () => { if (!document.hidden && S.readOk) refresh() })
    // 카드 · 그림이 위에 열려 있으면 그것부터, 검색 칸에 있으면 검색부터 닫힌다
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.isComposing && !N.find.hidden && N.find.contains(document.activeElement)) { e.stopImmediatePropagation(); e.preventDefault(); seek(false) } }, true)
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && slid && !h.busy() && !document.querySelector('dialog[open]')) { e.stopPropagation(); toggle(false) } }, true)
  }
  // 손잡이를 끌어 열고, 패널을 왼쪽으로 밀어 닫는다
  function swipe() {
    let x = 0, y = 0, id = null
    N.rail.addEventListener('pointerdown', (e) => { if (wide.matches) return; x = e.clientX; N.drag = false; id = e.pointerId; try { N.rail.setPointerCapture(id) } catch (x) { /* 없음 */ } })
    N.rail.addEventListener('pointermove', (e) => { if (e.pointerId === id && e.clientX - x > 24) { id = null; N.drag = true; toggle(true); setTimeout(() => { N.drag = false }, 300) } })
    N.rail.addEventListener('pointerup', () => { id = null })
    let tx = 0, moving = false
    N.panel.addEventListener('touchstart', (e) => { tx = 0; moving = false; x = e.touches[0].clientX; y = e.touches[0].clientY }, { passive: true })
    N.panel.addEventListener('touchmove', (e) => {
      if (!slid) return
      const dx = e.touches[0].clientX - x, dy = e.touches[0].clientY - y
      if (!moving && !(dx < -12 && Math.abs(dx) > Math.abs(dy) * 1.5)) return
      moving = true; tx = Math.min(0, dx); N.panel.style.transition = 'none'; N.panel.style.transform = 'translateX(' + tx + 'px)'
    }, { passive: true })
    const end = () => { N.panel.style.transition = ''; N.panel.style.transform = ''; if (moving && tx < -70) toggle(false); moving = false }
    N.panel.addEventListener('touchend', end); N.panel.addEventListener('touchcancel', end)
  }
  function place() {
    const show = on(), b = document.body.classList
    b.toggle('jr-on', show); b.toggle('jr-dock', show && wide.matches); b.toggle('jr-open', show && open())
    if (!N) return
    N.panel.hidden = !show; N.rail.hidden = !show || (wide.matches && open()); N.scrim.hidden = !slid
    N.panel.inert = !open()
    if (slid) { N.panel.setAttribute('role', 'dialog'); N.panel.setAttribute('aria-modal', 'true') } else { N.panel.removeAttribute('role'); N.panel.removeAttribute('aria-modal') }
    document.querySelector('.app').inert = slid
    document.documentElement.classList.toggle('jr-lock', slid)
    N.rail.setAttribute('aria-expanded', String(open()))
  }
  function slide(v, fromBack) {
    if (slid === v) return
    slid = v
    if (v) h.pushLayer('journal', () => { slide(false, true); place(); badge(); N.rail.focus({ preventScroll: true }) })
    else if (!fromBack) h.popLayer('journal')
  }
  function toggle(v) {
    if (wide.matches) { fold = !v; save() } else slide(v)
    place()
    if (v) { if (!F) { N.list.scrollTop = 0; apply() } else refresh(); N.x.focus({ preventScroll: true }) } else { badge(); N.rail.focus({ preventScroll: true }) }
  }
  // 접어 두었을 때의 수 — 거르기에 맞는 것 가운데 아직 못 본 것
  function badge() {
    const n = all.filter((p) => !seen.has(p.mark)).length, t = n > 99 ? '99+' : String(n)
    N.count.hidden = !n; N.count.textContent = t
    N.rail.setAttribute('aria-label', '저널 열기' + (n ? ', 안 읽은 소식 ' + n + '개' : ''))
    N.rail.title = n ? '저널 — 안 읽은 소식 ' + n + '개' : '저널'
    N.pill.hidden = !waiting.length || !open()
    N.pill.textContent = '새 소식 ' + waiting.length + '개 보기'
  }
  // 새 글을 목록에 올린다 — 맨 위를 보고 있거나 「새 소식」을 눌렀을 때만
  function apply() {
    const add = all.filter((p) => !seen.has(p.mark))
    if (add.length) { fresh = new Set(add.map((p) => p.id)); add.forEach((p) => seen.add(p.mark)); save(); if (N.live && !first) N.live.textContent = '새 소식 ' + add.length + '개' }
    shown = all; waiting = []
    draw(); badge()
  }
  /* 검색 칸 — 열고 닫기 · 찾기 · 읽던 자리로 */
  const pool = () => filtered(posts(true), Infinity)
  function seek(v) {
    N.find.hidden = !v
    N.seek.setAttribute('aria-expanded', String(v)); N.seek.title = v ? '검색 닫기' : '저널 검색'; N.seek.setAttribute('aria-label', N.seek.title)
    if (v) { tellFind(pool()); N.q.focus({ preventScroll: true }) } else { N.q.value = ''; stopFind(); N.seek.focus({ preventScroll: true }) }
  }
  // 찾을 수 있는 가장 오래된 날 — 실제로 읽어 둔 것에서
  function tellFind(list) {
    const from = list.length ? fmtDay(list.reduce((n, p) => Math.min(n, p.at), Infinity)) : ''
    N.say.textContent = F ? '소식 ' + shown.length + '개' + (from ? ' · ' + from + '부터 찾았어요' : '') : from ? from + '부터 지금까지의 소식과 작업만 찾을 수 있어요.' : '찾을 소식이 없어요.'
  }
  function look(again, composing) {
    const words = split(N.q.value)
    if (!words.length) { stopFind(); tellFind(pool()); return }
    if (!again && F && F.text === words.join(' ') && !F.loose) return
    const list = pool()
    let got = hits(list, words), loose = false, ws = words
    if (!got.length && composing) { ws = half(words); if (!ws.length) return; got = hits(list, ws, loose = true) }
    const l = N.list.getBoundingClientRect().top, li = [...N.ol.children].find((n) => n.getBoundingClientRect().bottom > l)
    F = { words: ws, loose, text: words.join(' '), back: F ? F.back : { list: shown, limit, top: N.list.scrollTop, id: li && li._id, off: li ? li.getBoundingClientRect().top - l : 0 } }
    shown = got; waiting = []; limit = PAGE
    N.panel.classList.add('is-find')
    draw(); N.list.scrollTop = 0; badge(); tellFind(list)
  }
  function stopFind() {
    if (!F) return
    const b = F.back
    F = null; waiting = []
    N.panel.classList.remove('is-find')
    if (b) { shown = b.list; limit = b.limit } else { shown = []; limit = PAGE }
    draw()
    const li = b && [...N.ol.children].find((n) => n._id === b.id)
    N.list.scrollTop = !b || b.top < 4 ? 0 : li ? N.list.scrollTop + li.getBoundingClientRect().top - N.list.getBoundingClientRect().top - b.off : b.top
    refresh()
  }
  // 이미 보이는 글 가운데 이제 보이면 안 되는 것 — 닫힌 일의 글은 빼고, 비공개가 된 일의 글은 비공개판으로 바꾼다(사진 · 진행 글은 비공개판이 없어 빠진다)
  function recheck(list, now) {
    const shut = gate(), qa = new Map(S.qa.map((q) => [q.id, q])), cur = new Map(now.map((p) => [p.id, p])), tech = new Set(h.tech ? h.tech.rows().map((r) => r.id) : [])
    let same = true
    const out = list.flatMap((p) => {
      if (p.stat) return [p] // 숫자 · 축하 — 걸린 일이 없어 닫히지도 비공개가 되지도 않는다
      if (p.tech) { if (tech.has(p.tech)) return [p]; same = false; return [] } // 오늘의 기술 — 내린 해설은 읽는 중에도 곧바로 뺀다
      const q = p.qa && qa.get(p.qa)
      if (p.ask ? shut.ask(p.ask) : p.qa ? q && shut.qa(q) : shut.closed(p.key)) { same = false; return [] }
      if (p.priv || !(p.ask ? shut.privAsk(p.ask) : p.qa ? q && shut.privQa(q) : shut.priv(p.key))) return [p]
      same = false
      return cur.has(p.id) ? [cur.get(p.id)] : []
    })
    return same ? list : out
  }

  function refresh() {
    if (!on()) { if (slid) slide(false); shown = []; place(); return }
    if (!N) build()
    const every = posts()
    alive = new Set(every.map((p) => p.mark))
    all = filtered(every)
    if (first) { every.forEach((p) => seen.add(p.mark)); first = false; save() } // 처음 여는 브라우저 — 지난 것을 모두 새 글로 세지 않는다
    place()
    const f = JSON.stringify([S.repo, S.q, S.only, S.requester, S.type, S.level]), moved = f !== sigF
    sigF = f
    if (F) { // 찾는 중 — 결과는 그대로 두고 몇 개가 더 맞는지만. 보드의 거르기를 바꾸면 그 안에서 다시 찾고, 지우면 새 목록의 맨 위로
      if (moved) { F.back = null; look(true); return }
      const list = pool(), now = recheck(shown, list), old = new Set(shown.map((p) => p.mark))
      if (F.back) F.back.list = recheck(F.back.list, every)
      waiting = hits(list, F.words, F.loose).filter((p) => !old.has(p.mark))
      if (now !== shown) { shown = now; draw(); tellFind(list) }
      badge(); return
    }
    if (moved) { limit = PAGE; N.list.scrollTop = 0 }
    if (!open() || document.hidden) { waiting = []; badge(); if (!open()) return; draw(); return }
    if (moved || !shown.length || atTop()) { apply(); return }
    // 읽는 중 — 목록은 그대로 두고 몇 개가 왔는지만. 비공개로 바뀐 것만 곧바로 뺀다
    const old = new Set(shown.map((p) => p.mark)), now = recheck(shown, every)
    waiting = all.filter((p) => !old.has(p.mark))
    if (now !== shown) { shown = now; draw() }
    badge()
  }
  function draw() {
    const list = shown.slice(0, limit), old = new Map([...N.ol.children].map((n) => [n._id, n]))
    const nodes = list.map((p) => {
      const sig = JSON.stringify([p, fresh.has(p.id), !!h.foot && h.footOn(), F && [F.words, F.loose]]), o = old.get(p.id)
      if (o && o._sig === sig) return o
      const n = card(p); n._id = p.id; n._sig = sig
      return n
    })
    const keep = new Set(nodes);
    [...N.ol.children].forEach((n) => { if (!keep.has(n)) n.remove() })
    nodes.forEach((n, i) => { if (N.ol.children[i] !== n) N.ol.insertBefore(n, N.ol.children[i] || null) })
    N.more.hidden = shown.length <= limit
    N.empty.hidden = !!shown.length
    if (!shown.length) N.empty.textContent = F ? '찾는 말이 모두 들어 있는 소식이 없어요. 낱말을 줄이거나 바꿔 보세요.' + (h.filterOn() ? ' 보드의 필터를 풀면 소식이 더 나올 수 있어요.' : '') : h.filterOn() ? '선택한 필터에 맞는 소식이 없어요. 필터를 풀어 보세요.' : '최근 14일 동안 소식이 없어요. 새 소식이 올라오면 여기서 확인하세요.'
  }
  // 글 아래에 단추 줄을 더하는 자리는 li 의 맨 끝이다. 제목(.jr-go)이 글 전체를 덮어 누르게 하므로, 그 위에서 눌릴 것은 .jr-pic 처럼 position: relative · z-index: 1 을 준다
  function card(p) {
    const k = KINDS[p.kind], where = p.ask ? '승인 요청 보기' : p.qa || p.fix ? '답 보기' : p.stat ? '통계에서 보기' : p.tech ? '기술 해설 보기' : '눌러서 자세히 보기'
    const words = [el('button', { type: 'button', class: 'jr-go', title: where, onclick: (e) => go(p, e.currentTarget) }, (F && lit(p.title)) || p.title), p.text ? el('p', { class: 'jr-text' }, (F && lit(p.text, 160)) || cut(p.text, 160)) : null, F ? foundAt(p) : null]
    return el('li', { class: 'jr-post jr-' + k[1] + (fresh.has(p.id) ? ' is-new' : ''), 'data-journal': p.id, 'data-kind': p.kind }, [
      el('div', { class: 'jr-top' }, [svgIcon(k[2], 'jr-i'), el('b', { text: k[0] }), el('span', { class: 'jr-when', title: fmtFull(p.at), 'data-t': F ? null : p.at }, F ? fmtDay(p.at) : rel(p.at)), p.priv ? el('span', { class: 'jr-lock', title: '이 카드를 볼 수 있는 회사 사람의 저널에만 보여요. TV 모드에는 나오지 않아요.', text: '비공개' }) : null, fresh.has(p.id) ? el('span', { class: 'jr-dot', title: '새 소식' }, el('span', { class: 'vh', text: '새 소식' })) : null]),
      ...(p.photo ? [el('div', { class: 'jr-who' }, [face(p.photo), el('div', {}, words)])] : words),
      p.result ? resultLink(p) : null,
      p.fig ? figure(p.fig) : null,
      p.pics && p.pics.length ? pics(p) : null,
      p.tech && p.past && !F ? el('button', { type: 'button', class: 'jr-ts', onclick: (e) => h.tech.openList(e.currentTarget) }, '지난 기술 해설 보기') : null,
      h.foot && !F && !p.priv ? h.foot(p) : null, // 반응 · 의견(talk.js)
    ])
  }
  // 못 받은 그림은 자리를 줄이고 까닭 대신 짧게 — 누르면 크게 보기가 다시 받아 본다
  const lost = (cls) => (e) => { const n = e.currentTarget; n.parentNode.classList.add('is-lost'); if (cls) n.closest(cls).classList.toggle('all-lost', !n.closest(cls).querySelector('a:not(.is-lost)')) }
  function pics(p) {
    const list = p.pics, n = Math.min(list.length, SHOTS), left = list.length - SHOTS
    // 넘겨 보기는 글의 사진 모두 — 화면에는 네 장까지만 보인다
    return el('div', { class: 'jr-pics jr-p' + n, 'data-pics': 'journal:' + p.id }, list.map((x, i) => el('a', { class: 'jr-pic', hidden: i >= SHOTS, href: h.pgView(x.id), target: '_blank', rel: 'noopener noreferrer', title: x.name, 'aria-label': x.name + ' 크게 보기',
      'data-pic': x.id, 'data-pic-name': x.name, 'aria-haspopup': 'dialog' }, [
      el('img', { src: h.picSrc(x.id, 640), alt: '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer', draggable: 'false', onerror: lost('.jr-pics') }),
      i === SHOTS - 1 && left > 0 ? el('span', { class: 'jr-plus num', text: '+' + left }) : null])))
  }
  // 결과물을 여는 길은 카드와 같다(resOpener) — 영상은 그림으로, 문서 · 폴더는 이름만
  function resultLink(p) {
    const c = h.findChange(p.key), x = { kind: p.result.what, src: p.result.src, id: p.result.id, name: p.result.name }
    const tip = x.name + (x.src === 'report' ? ' 보기' : ' 새 탭에서 열기')
    if (x.kind !== 'video' || p.priv) return h.resOpener(c, x, { class: 'jr-doc', title: tip, 'aria-label': tip }, [svgIcon('M7 3h7l5 5v13H7zM14 3v5h5'), el('span', {}, (F && lit(x.name)) || x.name)])
    return h.resOpener(c, x, { class: 'jr-video', title: tip, 'aria-label': tip }, [
      el('img', { src: x.src === 'yt' ? h.ytThumb(x.id) : h.picSrc(x.id, 640), alt: '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer', draggable: 'false', onerror: lost() }),
      el('span', { class: 'jr-play', 'aria-hidden': 'true' }, svgIcon('M8 5v14l11-7z'))])
  }
  // 카드는 저널 위에 열려 닫으면 읽던 자리로 돌아온다. 답 · 승인 요청은 다른 칸이라 좁은 화면에서는 저널을 치운다
  function go(p, from) {
    if (h.atCard && h.atCard(p)) return // (v1.63) 피드백에 달린 답과 고친 기록은 그 카드의 그 줄로
    if (p.tech) return h.tech.open(p.tech, from) // 저널 위에 창 가득 — 닫으면 읽던 자리로
    if (!p.ask && !p.qa && !p.stat) { h.openDetail(p.key, from); return }
    if (slid) { slide(false); place(); badge() }
    if (p.stat) h.showStat(p.stat, p); else if (p.ask) h.showAsk(p.ask); else h.showQa(p.qa)
  }
  return { parse, refresh, redraw: () => { if (N && N.ol) draw() }, on, posts: outside, figure, face, kinds: KINDS, state: () => ({ open: open(), ids: shown.map((p) => p.id), waiting: waiting.length, find: F && F.text, unseen: all.filter((p) => !seen.has(p.mark)).length }) }
}

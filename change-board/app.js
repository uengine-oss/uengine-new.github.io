// change 보드 — 화면(docs/CONTRACT.md 「대시보드」). 옛 작업 흐름 대시보드의 보드 · 목록 보기 · 그 자리에서 펼치는 카드 · 서랍(자세히 보기) ·
// 영상 썸네일 · 밝기 · 말투를 이어받은 새 파일이다. 데이터는 이 파일이 가져오지 않는다: 빌드가 붙인 출처(window.CB_SOURCE)를 부른다.
//   CB_SOURCE.read()      → { kind: 'sheet', change: [[…]], info: [[…]], events: [[…]], roles: [[…]] | null, title } (sheets.js — 로그인한 사람 권한으로
//                           「변경」 · 「정보」 · 「받은 사건」 · (v1.3) 「역할」(값 그대로 — 체크박스 = 참 · 거짓))
//                         | { kind: 'snapshot', snapshot }                       (preview.js — 빌드 인자 --preview 로만, 로컬 미리 보기)
//   CB_SOURCE.docs(c)     → [{ doc: 'proposal' | 'design' | 'spec:<capability>' | 'tasks' | 'record', body }] (시트 「문서」 — 자세히 보기를 열 때만)
//   CB_SOURCE.access()    → { write: true | false | null }  (「받은 사건」에 덧붙일 수 있는지 — 모르면 null, 미리 보기판에는 없음)
//   CB_SOURCE.send(ev)    → 「받은 사건」에 A~E 한 줄(시각 · 누가 · key · 종류 · 글) — 처리(「처리 시각」 · 「처리 결과」)는 수집기가 채운다
//   CB_SOURCE.grant(o) · upload(file, onProgress) → (v1.3 「새 요청」 첨부) 쓰기 + drive.file 한 번의 동의 · 내 드라이브에 올리고 회사 읽기 권한
//                         (v1.4 서랍에서 녹음한 음성도 같은 길 — 저장소는 기본 「알아서 정하기」 = propose key auto)
// 1분마다 다시 읽고(보이는 탭일 때), 헤더에 「N분 전 수집」(시트 「정보」의 마지막 수집 시각)을 보인다.
(function () {
  'use strict'
  const CFG = window.CB_CONFIG || {}
  const SRC = window.CB_SOURCE
  const REFRESH_MS = Number(window.CB_REFRESH_MS || CFG.refreshMs) || 60000
  // 수집기는 1분마다 돌지만 바뀐 게 없으면 「정보」의 마지막 수집 시각을 10분마다만 고친다(약속 v1.1) — 그보다 넉넉히 넘으면 「작업 PC 가 조용함」
  const STALE_MIN = 15
  const CONTRACT_MAJOR = '1'
  const KST = 9 * 3600 * 1000
  // Mermaid(문서 안 그림): 고정 판 + SRI. 문서에 그림이 있을 때만 읽는다.
  const MERMAID = CFG.mermaid || {
    src: 'https://cdn.jsdelivr.net/npm/mermaid@11.12.2/dist/mermaid.min.js',
    integrity: 'sha384-1ggI9FC3CkghppRD/XCR4aD+jp4DxwXlJIW0wxhyTLNKuiZEW3c4BwcjKXl0iVAJ',
  }

  /* ── 약속: 단계(CONTRACT 「단계」 — 수집기가 계산한 이름 그대로). (v1.5) 열 개 — 흐름 순서(보드 열 · 목록 칩) ── */
  const STAGES = [
    { name: '접수', cls: 'st-recv', desc: 'proposal 이 아직 요청뿐 — 작업자가 의도 · Why 를 채우면 proposal 검토로', review: 'proposal' }, // (v1.5)
    { name: 'proposal 검토', cls: 'st-gate', desc: 'PO 의 proposal 승인 · 거절을 기다림 — 승인하면 구현(계획 검토면 spec 검토)으로', review: 'proposal' },
    { name: 'spec 검토', cls: 'st-gate', desc: '계획 검토 — 비즈니스 그룹(PO · UI/UX)의 spec 승인 · 거절을 기다림', review: 'spec' },
    { name: 'design 검토', cls: 'st-gate', desc: '계획 검토 — 아키텍트의 design 승인 · 거절을 기다림', review: 'design' },
    { name: '구현 중', cls: 'st-work', desc: '구현하는 중 — PR 이 초안이거나, PR 없는 change 가 아직 검수 요청 전' }, // (v1.5) v1.4 「작업 중」
    { name: '검수 대기', cls: 'st-review', desc: '열린 PR(초안 아님) 또는 PR 없는 change 의 검수 요청 — Accept 는 이 단계에서만' }, // (v1.3) record.md 「- 검수 요청 · <시각>」
    { name: '병합 실패', cls: 'st-fail', desc: '열린 PR 이 충돌하거나 필수 CI 가 실패' },
    { name: '스펙 반영 대기', cls: 'st-spec', desc: 'PR 병합됨 — archive(스펙 반영)를 기다림' },
    { name: '종료', cls: 'st-done', desc: 'archive 끝 — 30일 동안 보임', end: true },
    { name: '버림', cls: 'st-drop', desc: 'PR 이 병합 없이 닫혔거나 proposal 이 거절됨 — 30일 동안 보임', end: true },
  ]
  const STAGE_BY = {}
  const skey = (s) => String(s == null ? '' : s).replace(/\s+/g, '')
  STAGES.forEach((s, i) => { s.i = i; STAGE_BY[skey(s.name)] = s })
  const IMPL = '구현 중'
  const REVIEW_STAGE = { proposal: 'proposal 검토', spec: 'spec 검토', design: 'design 검토' }
  // (v1.5 호환) v1.4 수집기가 쓴 이름: 「작업 중」 = 「구현 중」, 「계획 검토」 = 승인 칸으로 차례 문서의 검토 단계(legacyStage)
  const STAGE_ALIAS = { [skey('작업 중')]: IMPL }
  function stageOf(name) {
    const k = skey(name)
    return STAGE_BY[k] || STAGE_BY[skey(STAGE_ALIAS[k])] || { name: String(name || '단계 없음'), cls: 'st-drop', desc: '약속에 없는 단계 — 수집기가 적은 값 그대로', i: 50, unknown: true }
  }
  const isReviewStage = (name) => !!stageOf(name).review
  // 시트 「변경」의 칸(순서 고정 — 머리 이름으로 찾고, 머리가 없으면 이 순서)
  const COLS = ['key', '저장소', '이름', '제목', '단계', '만든 때', '바뀐 때', '작업 트리', '브랜치', '미커밋', '안 올린 커밋', 'PR', 'PR 상태', 'CI', '문서', '진행', '영상', '요청',
    '미커밋(작업 트리 전체)', 'archive 된 때', // (약속 v1.1)
    'PR head', '보류', '사건 진행', // (약속 v1.2 — PR 마지막 커밋 sha · 보류 사건의 시각 · 「accept: <처리 결과>」)
    'archive 폴더', '계획 검토', '승인', // (약속 v1.3 — 계획 검토 표시 「먼저」 · 문서마다 한 줄 「<문서> · <시각> · <그룹> · <이름>」)
    '거절', // (약속 v1.5 — 걸려 있는 거절 「<문서> · <시각> · <그룹> · <이름> · [고침 <시각> · ]까닭: <까닭>」)
    '반영'] // (약속 v1.6 — Accept 하면 운영에 나가는 것: 항목마다 「<종류> · <대상> · <병합 전|병합 뒤> · <상태>[ · <메모>]」, 꼴이 틀리면 「꼴 틀림 · <까닭>」)
  // 「받은 사건」(약속 v1.2 — 대시보드는 A~E 만 덧붙이고, 수집기가 뒤 두 칸을 채운다)
  const EVENT_COLS = ['시각', '누가', 'key', '종류', '글', '처리 시각', '처리 결과']
  const KIND_KO = { accept: 'Accept', feedback: '피드백', hold: '보류', unhold: '보류 풀기', drop: '버림', propose: '새 요청', approve: '승인', reject: '거절' }
  // 처리 결과 글(약속 v1.2 표): 「진행 중 — …」은 accept 가 걸음마다 고쳐 쓰는 중, 실패 · 거절 · 멈춤 꼴은 빨강, 나머지는 끝남.
  // (v1.5) 「거절 — spec(비즈니스) · …」(문서를 거절함 — 받아들여진 거절 사건)은 주황 'rej', 「거절: …」(사건을 받지 않음)은 그대로 빨강
  function resultClass(r) {
    r = str(r)
    if (!r) return 'pending'
    if (/^진행\s*중/.test(r)) return 'progress'
    if (/^거절\s+—/.test(r)) return 'rej'
    if (/^(실패|거절|먼저 병합 필요|작업 트리에 미커밋|이미 진행 중|모르는|병합 실패)/.test(r)) return 'bad' // (v1.6 「병합 실패 — 홈페이지 충돌(…)」)
    return 'ok'
  }
  const EV_SHOW_MS = 24 * 3600 * 1000 // 카드에는 처리 중이거나 하루 안에 처리된 마지막 사건만
  const SOURCE_KO = { worktree: '작업 트리', pr: 'PR 브랜치', main: 'main' }
  const DOC_ORDER = { proposal: 0, design: 1, spec: 2, tasks: 3, record: 4 }
  const DOC_KO = { proposal: '제안 · 요청', design: '설계', spec: '스펙 델타', tasks: '할 일', record: '기록' }

  const S = {
    changes: [], info: {}, title: '', preview: !!(SRC && SRC.preview), sig: '',
    view: 'board', repo: '', q: '', lvStage: '', lvSort: 'changed', lvOpen: {}, kbAll: {},
    open: null, opener: null, loading: false, lastRead: 0, readOk: false, docCache: {}, docTab: {},
    // 2단계(검수 · 피드백): 시트 「받은 사건」 · 방금 보낸 것(시트에 보일 때까지) · 쓸 수 있는지(null = 모름) · 보내는 중 · 알림 · 피드백 초안
    events: [], localEv: [], evSig: '', write: null, me: null, sending: {}, actMsg: {}, fb: {},
    roles: null, // (v1.3) 「역할」 탭: { 이메일(소문자): { name, roles: ['po' …] } } — null 이면 못 읽음(탭 없음)
  }
  const $ = (id) => document.getElementById(id)

  /* ── 작은 도구 ── */
  function el(tag, attrs, kids) {
    const n = document.createElement(tag)
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k]
        if (v == null || v === false) continue
        if (k === 'text') n.textContent = v
        else if (k === 'class') n.className = v
        else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v)
        else if (k === 'hidden') n.hidden = !!v
        else n.setAttribute(k, v === true ? '' : String(v))
      }
    }
    add(n, kids)
    return n
  }
  function add(n, kids) {
    if (kids == null) return n
    if (!Array.isArray(kids)) kids = [kids]
    for (const k of kids) {
      if (k == null || k === false) continue
      if (Array.isArray(k)) add(n, k)
      else n.appendChild(typeof k === 'object' ? k : document.createTextNode(String(k)))
    }
    return n
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n }
  function svgIcon(d, cls) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2')
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true')
    if (cls) s.setAttribute('class', cls)
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); s.appendChild(p)
    return s
  }
  const str = (v) => (v == null ? '' : String(v).trim())
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]) }
  function int(v) { const n = parseInt(String(v == null ? '' : v).replace(/[^\d-]/g, ''), 10); return isFinite(n) ? n : null }

  /* ── 시각(한국 시각으로 보인다) ── */
  // ISO(+09:00 · Z) · 「2026-12-05 21:00(:00)」(한국 시각) · 「2026. 12. 5 오후 9:00:00」(시트 표시 형식) · 시트 날짜 일련번호
  function parseTime(v) {
    if (v == null || v === '') return NaN
    if (typeof v === 'number') return v > 1e11 ? v : (v - 25569) * 86400000 - KST
    const s = String(v).trim()
    if (!s) return NaN
    if (/^\d+(\.\d+)?$/.test(s)) return parseTime(Number(s))
    if (/[zZ]$|[+-]\d\d:?\d\d$/.test(s)) { const t = Date.parse(s.replace(' ', 'T')); if (isFinite(t)) return t }
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(s)
    if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) - KST
    m = /^(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\.?(?:\s*(오전|오후)?\s*(\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(s)
    if (m) {
      let h = +(m[5] || 0)
      if (m[4] === '오후' && h < 12) h += 12
      if (m[4] === '오전' && h === 12) h = 0
      return Date.UTC(+m[1], +m[2] - 1, +m[3], h, +(m[6] || 0), +(m[7] || 0)) - KST
    }
    const t = Date.parse(s)
    return isFinite(t) ? t : NaN
  }
  const p2 = (n) => (n < 10 ? '0' : '') + n
  function kst(ms) { return new Date(ms + KST) }
  function fmtFull(ms) {
    if (!isFinite(ms)) return '—'
    const k = kst(ms), now = kst(Date.now())
    return (k.getUTCFullYear() !== now.getUTCFullYear() ? k.getUTCFullYear() + '-' : '') + p2(k.getUTCMonth() + 1) + '-' + p2(k.getUTCDate()) + ' ' + p2(k.getUTCHours()) + ':' + p2(k.getUTCMinutes())
  }
  function dayOf(ms) { return kst(ms).toISOString().slice(0, 10) }
  const isDateOnly = (v) => /^\d{4}-\d{2}-\d{2}$/.test(str(v))
  function fmtDay(ms) { if (!isFinite(ms)) return '—'; const k = kst(ms); return k.getUTCFullYear() + '-' + p2(k.getUTCMonth() + 1) + '-' + p2(k.getUTCDate()) }
  function relDay(ms) {
    if (!isFinite(ms)) return '—'
    if (dayOf(ms) === dayOf(Date.now())) return '오늘'
    if (dayOf(ms) === dayOf(Date.now() - 86400000)) return '어제'
    const k = kst(ms)
    return (k.getUTCMonth() + 1) + '/' + k.getUTCDate()
  }
  function rel(ms) {
    if (!isFinite(ms)) return '—'
    const d = Date.now() - ms
    if (d < 60000) return '방금'
    if (d < 3600000) return Math.floor(d / 60000) + '분 전'
    if (d < 86400000 && dayOf(ms) === dayOf(Date.now())) return Math.floor(d / 3600000) + '시간 전'
    if (dayOf(ms) === dayOf(Date.now() - 86400000)) { const k = kst(ms); return '어제 ' + p2(k.getUTCHours()) + ':' + p2(k.getUTCMinutes()) }
    const k = kst(ms)
    return (k.getUTCMonth() + 1) + '/' + k.getUTCDate()
  }

  /* ── 데이터 → 모델 ── */
  function parsePr(cell, stateCell, ciCell, repo) {
    cell = str(cell); stateCell = str(stateCell); ciCell = str(ciCell)
    let number = null, url = ''
    const u = /https:\/\/github\.com\/[^\s"'<>]+?\/pull\/(\d+)/.exec(cell)
    if (u) { url = u[0]; number = +u[1] } else { const n = /(?:^|#|\s)(\d{1,7})\b/.exec(cell); if (n) number = +n[1] }
    if (!url && number && /^[\w.-]+\/[\w.-]+$/.test(repo)) url = 'https://github.com/' + repo + '/pull/' + number
    if (!number && !stateCell) return null
    return normPr({ number, url, state: stateCell, ci: ciCell, text: stateCell })
  }
  function normPr(p) {
    if (!p) return null
    const t = String(p.state || '') + ' ' + String(p.text || '')
    const state = /MERGED|병합됨|병합/.test(t) ? 'MERGED' : /CLOSED|닫힘/.test(t) ? 'CLOSED' : /OPEN|열림|초안|DRAFT/i.test(t) ? 'OPEN' : ''
    const draft = p.draft === true || /DRAFT|초안/i.test(t)
    const conflict = p.mergeable === 'CONFLICTING' || /CONFLICT|충돌/i.test(t)
    const c = String(p.ci || '').toUpperCase()
    const ci = /SUCCESS|PASS|통과|성공/.test(c) ? 'SUCCESS' : /FAIL|ERROR|실패/.test(c) ? 'FAILURE' : /PENDING|RUNNING|QUEUED|EXPECTED|진행|도는/.test(c) ? 'PENDING' : ''
    const url = /^https:\/\//.test(String(p.url || '')) ? String(p.url) : ''
    const h = str(p.head || p.headSha || p.headRefOid)
    return { number: p.number == null ? null : +p.number, url, state, draft, conflict, ci, mergedAt: parseTime(p.mergedAt), head: /^[0-9a-f]{7,40}$/i.test(h) ? h.toLowerCase() : '' }
  }
  function parseTasks(v) {
    if (Array.isArray(v)) return v.length === 2 && isFinite(v[0]) && isFinite(v[1]) && +v[1] > 0 ? [+v[0], +v[1]] : null
    const m = /(\d+)\s*\/\s*(\d+)/.exec(str(v))
    return m && +m[2] > 0 ? [+m[1], +m[2]] : null
  }
  const YT = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/
  function parseVideos(v) {
    if (Array.isArray(v)) return v.map((x) => ({ id: str(x && x.id), label: str(x && x.label) })).filter((x) => /^[A-Za-z0-9_-]{11}$/.test(x.id))
    const out = []
    for (const line of str(v).split(/\n+/)) {
      let id = '', rest = line
      const m = YT.exec(line)
      if (m) { id = m[1]; rest = line.replace(/https?:\/\/\S+/, '') } else {
        const b = /(?:^|[\s(])([A-Za-z0-9_-]{11})(?=$|[\s)·|,])/.exec(line)
        if (b) { id = b[1]; rest = line.replace(b[1], '') }
      }
      if (!id || out.some((x) => x.id === id)) continue
      out.push({ id, label: rest.replace(/^[\s·|:,()\-–—]+|[\s·|:,()\-–—]+$/g, '') })
    }
    return out
  }
  function normChange(c) {
    const key = str(c.key)
    const repo = str(c.repo)
    const tasks = parseTasks(c.tasks)
    return {
      key, repo,
      repoShort: str(c.repoShort) || key.split('/')[0] || repo,
      name: str(c.name) || key.split('/').slice(1).join('/') || key,
      title: str(c.title),
      stage: legacyStage(c.stage, c.approvals),
      createdAt: parseTime(c.createdAt), updatedAt: parseTime(c.updatedAt), createdDay: isDateOnly(c.createdAt),
      request: String(c.request == null ? '' : c.request).replace(/\r\n?/g, '\n').trim(),
      worktree: str(c.worktree), branch: str(c.branch), dirty: int(c.dirty), dirtyAll: int(c.dirtyAll), ahead: int(c.ahead),
      sources: Array.isArray(c.sources) ? c.sources.map(str).filter(Boolean) : [],
      pr: c.pr, tasks, videos: parseVideos(c.videos),
      docsText: str(c.docsText), docsFlags: c.docsFlags || null,
      archivedAt: parseTime(c.archivedAt),
      held: c.held == null ? null : !!c.held, heldAt: parseTime(c.heldAt),
      action: c.action && str(c.action.result) ? { kind: str(c.action.kind) || 'accept', result: str(c.action.result), step: str(c.action.step), at: parseTime(c.action.at) } : null,
      planReview: !!c.planReview, approvals: parseApprovals(c.approvals), // (v1.3)
      rejections: parseRejections(c.rejections), // (v1.5)
      deploy: parseDeploy(c.deploy), // (v1.6) { items: [{ kind, target, phase, state, note }], error } | null
    }
  }
  // (v1.6) 「반영」 칸 · 스냅숏 deploy → { items, error } | null(운영에 나갈 것 없음)
  const DEPLOY_KIND = { '운영 SQL': 'sql', '홈페이지': 'homepage', '대시보드': 'dashboard', 'k8s PR': 'k8s', '배포 확인': 'check' }
  const DEPLOY_KIND_KO = { sql: '운영 SQL', homepage: '홈페이지', dashboard: '대시보드', k8s: 'k8s PR', check: '배포 확인' }
  const DEPLOY_STATE = { '할 일': 'todo', '하는 중': 'run', '끝': 'done', '건너뜀': 'skip', '실패': 'fail' }
  const DEPLOY_STATE_KO = { todo: '할 일', run: '하는 중', done: '끝', skip: '건너뜀', fail: '실패' }
  function parseDeploy(v) {
    if (v && typeof v === 'object') {
      const items = (v.items || []).map((x) => ({ kind: str(x.kind), target: str(x.target) + (x.verify ? '(확인 ' + str(x.verify) + ')' : ''), phase: x.phase === 'pre' ? 'pre' : 'post',
        state: DEPLOY_STATE_KO[x.state] ? x.state : 'todo', note: str(x.note) }))
      return items.length || v.error ? { items, error: str(v.error) } : null
    }
    const t = str(v)
    if (!t) return null
    const m = /^꼴 틀림 · ([\s\S]*)$/.exec(t)
    if (m) return { items: [], error: m[1].trim() || '꼴이 틀림' }
    const items = []
    for (const line of t.split(/\n+/)) {
      const p = line.split(' · ')
      if (p.length < 4) continue
      items.push({ kind: DEPLOY_KIND[p[0].trim()] || p[0].trim(), target: p[1].trim(), phase: p[2].trim() === '병합 전' ? 'pre' : 'post',
        state: DEPLOY_STATE[p[3].trim()] || 'todo', note: p.slice(4).join(' · ').trim() })
    }
    return items.length ? { items, error: '' } : null
  }
  // (v1.5 호환) v1.4 「계획 검토」 → 승인 칸으로 차례 문서의 검토 단계(셋 다 승인됐으면 구현 중), 그 밖은 stageOf(별칭 포함)
  function legacyStage(name, approvals) {
    if (skey(name) !== skey('계획 검토')) return stageOf(name).name
    const a = parseApprovals(approvals)
    const d = APPR_DOCS.find((x) => !a[x])
    return d ? REVIEW_STAGE[d] : IMPL
  }
  // 「사건 진행」 칸: 「accept: 진행 중 — CI 기다림」
  function parseAction(v) {
    const m = /^\s*([a-z]+)\s*:\s*([\s\S]+)$/.exec(str(v))
    return m ? { kind: m[1], result: m[2].trim() } : str(v) ? { kind: 'accept', result: str(v) } : null
  }
  function fromSnapshot(snap) {
    snap = snap || {}
    const changes = (snap.changes || []).map((c) => {
      const w = c.where || {}
      const d = c.docs || null
      return normChange({ key: c.key, repo: c.repo, repoShort: c.repoShort, name: c.name, title: c.title, stage: c.stage, createdAt: c.createdAt,
        updatedAt: c.updatedAt, request: c.request, worktree: w.worktree, branch: w.branch, dirty: w.dirty, dirtyAll: w.dirtyAll, ahead: w.ahead,
        pr: c.pr ? normPr(c.pr) : null, tasks: d && d.tasks, videos: c.videos, docsFlags: d, archivedAt: c.archivedAt, sources: c.sources,
        held: 'hold' in c ? !!c.hold : null, heldAt: c.hold && c.hold.at, action: c.action || null, planReview: c.planReview, approvals: c.approvals,
        rejections: c.rejections, deploy: c.deploy })
    }).filter((c) => c.key)
    return { changes, events: [], roles: null, info: { collectedAt: parseTime(snap.generatedAt), host: str(snap.host), version: str(snap.collectorVersion || ''), count: changes.length, repos: [] }, title: '' }
  }
  function fromSheet(raw) {
    const rows = raw.change || []
    const norm = (s) => String(s == null ? '' : s).replace(/\s+/g, '').toLowerCase()
    const head = rows[0] || []
    const hasHead = norm(head[0]) === 'key'
    const idx = {}
    COLS.forEach((c, i) => { const j = head.map(norm).indexOf(norm(c)); idx[c] = hasHead ? j : i })
    const changes = []
    rows.slice(hasHead ? 1 : 0).forEach((row) => {
      const g = (n) => { const j = idx[n]; return j >= 0 && row[j] != null ? String(row[j]) : '' }
      if (!str(g('key'))) return
      const repo = str(g('저장소'))
      const pr = parsePr(g('PR'), g('PR 상태'), g('CI'), repo)
      if (pr) { const h = str(g('PR head')); if (/^[0-9a-f]{7,40}$/i.test(h)) pr.head = h.toLowerCase() }
      changes.push(normChange({ key: g('key'), repo, name: g('이름'), title: g('제목'), stage: g('단계'), createdAt: g('만든 때'), updatedAt: g('바뀐 때'),
        worktree: g('작업 트리'), branch: g('브랜치'), dirty: g('미커밋'), ahead: g('안 올린 커밋'), pr,
        docsText: g('문서'), tasks: g('진행'), videos: g('영상'), request: g('요청'), dirtyAll: g('미커밋(작업 트리 전체)'), archivedAt: g('archive 된 때'),
        held: idx['보류'] >= 0 ? !!str(g('보류')) : null, heldAt: g('보류'), action: parseAction(g('사건 진행')),
        planReview: !!str(g('계획 검토')), approvals: g('승인'), rejections: g('거절'), deploy: g('반영') }))
    })
    return { changes, events: parseEvents(raw.events || []), info: parseInfo(raw.info || []), roles: parseRoles(raw.roles), title: str(raw.title) }
  }
  // 「받은 사건」: 머리 이름으로 칸을 찾는다(없으면 약속 순서). 처리 결과는 수집기가 쓴 글 그대로 — 「실패: …」로 시작하면 실패
  function parseEvents(rows) {
    const norm = (s) => String(s == null ? '' : s).replace(/\s+/g, '')
    const head = rows[0] || []
    const hasHead = norm(head[0]) === norm(EVENT_COLS[0])
    const idx = {}
    EVENT_COLS.forEach((c, i) => { const j = head.map(norm).indexOf(norm(c)); idx[c] = hasHead ? j : i })
    const out = []
    rows.slice(hasHead ? 1 : 0).forEach((row, i) => {
      const g = (n) => { const j = idx[n]; return j >= 0 && row[j] != null ? String(row[j]) : '' }
      const key = str(g('key')), kind = str(g('종류')).toLowerCase()
      if (!key || !kind) return
      out.push({ n: i, at: parseTime(g('시각')), atText: str(g('시각')), who: str(g('누가')), key, kind, text: String(g('글')).replace(/\r\n?/g, '\n').trim(),
        doneAt: parseTime(g('처리 시각')), result: str(g('처리 결과')) })
    })
    return out
  }
  // 「정보」: 머리 한 줄 + 값 한 줄, 또는 한 줄에 [이름, 값]
  function parseInfo(rows) {
    const kv = {}
    const r0 = rows[0] || []
    if (r0.length > 2 && rows[1]) r0.forEach((h, i) => { kv[str(h)] = rows[1][i] })
    else rows.forEach((r) => { if (r && str(r[0])) kv[str(r[0])] = r[1] })
    const find = (re) => { const k = Object.keys(kv).find((x) => re.test(x.replace(/\s+/g, ''))); return k ? kv[k] : '' }
    return { collectedAt: parseTime(find(/^마지막수집시각$|generatedAt/i)), wroteAt: parseTime(find(/^마지막반영시각$/)), host: str(find(/^수집한맥$|^host$/i)),
      version: str(find(/^수집기판$|^version$/i)), count: int(find(/^change수$/i)), stages: str(find(/^단계별수$/)), contract: str(find(/^약속판$/)),
      // (v1.3) 「등록 저장소」: `약칭=owner/repo · 약칭 · …`(약속한 꼴) — 「새 요청」의 저장소 고르기
      repos: str(find(/^등록저장소$/)).split(/\s+·\s+/).map(str).filter(Boolean).map((x) => { const i = x.indexOf('='); return i > 0 ? { short: x.slice(0, i), repo: x.slice(i + 1) } : { short: x, repo: '' } }) }
  }
  // 문서: 순서 proposal · design · spec:* · tasks · record
  function normDocs(list) {
    return (list || []).map((d) => {
      const id = str(d.doc), base = id.split(':')[0]
      return { id, base, cap: id.includes(':') ? id.slice(id.indexOf(':') + 1) : '', body: String(d.body == null ? '' : d.body) }
    }).filter((d) => d.id).sort((a, b) => (DOC_ORDER[a.base] ?? 9) - (DOC_ORDER[b.base] ?? 9) || a.id.localeCompare(b.id))
  }

  /* ── 거르기 ── */
  function matches(c, words) {
    if (!words.length) return true
    const hay = [c.key, c.title, c.repo, c.branch, c.worktree, c.stage, c.request, c.pr && c.pr.number ? '#' + c.pr.number : ''].join('\n').toLowerCase()
    return words.every((w) => hay.includes(w))
  }
  function visible() {
    const words = S.q.toLowerCase().split(/\s+/).filter(Boolean)
    return S.changes.filter((c) => (!S.repo || c.repoShort === S.repo) && matches(c, words))
  }
  const KB_LIMIT = 12
  const byChanged = (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0) || a.key.localeCompare(b.key)

  /* ── 그리기 ── */
  function render() {
    const list = visible()
    $('clearFilter').hidden = !(S.repo || S.q)
    renderKpis(list)
    renderReqs()
    if (S.view === 'list') renderList(list); else renderBoard(list)
    renderFoot()
    updateNewBtn()
  }
  function renderKpis(list) {
    const box = clear($('kpis'))
    if (!S.readOk) return
    const open = list.filter((c) => !stageOf(c.stage).end)
    const n = (st) => list.filter((c) => c.stage === st).length
    const dirty = list.filter((c) => c.dirty > 0), ahead = list.filter((c) => c.ahead > 0)
    const today = list.filter((c) => isFinite(c.updatedAt) && dayOf(c.updatedAt) === dayOf(Date.now()))
    const last = list.reduce((m, c) => Math.max(m, c.updatedAt || 0), 0)
    const tile = (o) => el(o.go ? 'button' : 'div', { class: 'kpi' + (o.hero ? ' kpi-hero' : '') + (o.alert ? ' alert' : '') + (o.cls ? ' ' + o.cls : ''),
      type: o.go ? 'button' : null, 'data-kpi': o.id, title: o.go ? '목록에서 이것만 보기' : null, onclick: o.go || null }, [
      el('span', { class: 'kpi-label' }, [o.dot ? el('i', { style: 'background:var(--st)' }) : null, o.label]),
      el('span', { class: 'kpi-value num' }, [String(o.value), el('span', { class: 'kpi-unit', text: '건' })]),
      o.sub ? el('span', { class: 'kpi-sub', text: o.sub }) : null,
    ])
    const toList = (st) => () => { S.lvStage = st; setView('list') }
    // (v1.5) 승인 기다림 = 접수 · proposal · spec · design 검토(문서 차례를 기다리는 change)
    const gate = list.filter((c) => isReviewStage(c.stage))
    const gateSub = STAGES.filter((s) => s.review && n(s.name)).map((s) => s.name.replace(' 검토', '') + ' ' + n(s.name)).join(' · ')
    add(box, [
      tile({ id: 'open', hero: true, label: '열린 change', value: open.length, sub: '구현 중 ' + n(IMPL) + ' · 종료 ' + n('종료') + ' · 버림 ' + n('버림') + '(끝난 것은 30일 동안 보임)' }),
      tile({ id: 'gate', cls: 'st-gate', dot: true, label: '승인 기다림', value: gate.length, sub: gateSub || '접수 · proposal · spec · design 검토', go: toList('@gate') }),
      tile({ id: 'review', cls: 'st-review', dot: true, label: '검수 대기', value: n('검수 대기'), sub: 'Accept 기다림 — 열린 PR · 검수 요청한 change', go: toList('검수 대기') }),
      tile({ id: 'fail', cls: 'st-fail', dot: true, label: '병합 실패', value: n('병합 실패'), alert: n('병합 실패') > 0, sub: failSummary(list).text, go: toList('병합 실패') }),
      tile({ id: 'dirty', label: '미커밋 있음', value: dirty.length, sub: '안 올린 커밋 있는 곳 ' + ahead.length, go: toList('@dirty') }),
      tile({ id: 'today', label: '오늘 바뀐 것', value: today.length, sub: last ? '마지막 ' + rel(last) : '' }),
    ])
  }
  /* ── 「병합 실패」의 까닭 — 단계 이름(약속 · 수집기 · 시험이 쓰는 이름)은 그대로 두고 까닭을 함께 보인다.
     「병합 실패」만 보면 병합을 해 보다 실패한 것처럼 읽히지만, 대개는 main 이 앞서 나가 PR 이 충돌한 것이다(2026-12-06 「병합 실패 9」 = 충돌 9).
     까닭은 normPr 가 만든 pr.conflict(mergeable=CONFLICTING · 시트 PR 상태의 「· 충돌」)와 pr.ci 에서 고른다. ── */
  const FAIL_WHY = {
    conflict: { label: '충돌 — main 합치기 필요', desc: 'main 이 앞서 나가 PR 과 충돌해요 — PR 브랜치에 main 을 합치면 풀려요' },
    ci: { label: 'CI 실패', desc: '필수 CI 가 실패했어요 — 고쳐서 다시 돌려야 해요' },
  }
  const FAIL_BOTH_DESC = 'main 과 충돌하고 필수 CI 도 실패했어요 — main 을 합치고 CI 를 고쳐야 해요'
  // → [] | ['conflict'] | ['ci'] | ['conflict', 'ci'] (「병합 실패」가 아니거나 까닭을 모르면 [])
  function failReasons(c) {
    if (!c || stageOf(c.stage).name !== '병합 실패' || !c.pr) return []
    return [c.pr.conflict && 'conflict', c.pr.ci === 'FAILURE' && 'ci'].filter(Boolean)
  }
  const failLabel = (why) => why.map((w) => FAIL_WHY[w].label).join(' · ')
  // 단계 설명: 「병합 실패」는 그 change 의 까닭으로, 까닭을 모르거나 다른 단계면 약속의 설명 그대로
  function stageDesc(c) {
    const why = failReasons(c)
    return why.length === 2 ? FAIL_BOTH_DESC : why.length ? FAIL_WHY[why[0]].desc : stageOf(c.stage).desc
  }
  // 요약 칸: 「충돌 N · CI 실패 M」(0 은 뺌 · 까닭 모름도 셈). 병합 실패가 없으면 단계 뜻 그대로
  function failSummary(list) {
    const fails = list.filter((c) => stageOf(c.stage).name === '병합 실패')
    const n = { conflict: 0, ci: 0, unknown: 0 }
    fails.forEach((c) => { const w = failReasons(c); if (!w.length) n.unknown++; w.forEach((x) => n[x]++) })
    const text = fails.length ? [n.conflict && '충돌 ' + n.conflict, n.ci && 'CI 실패 ' + n.ci, n.unknown && '까닭 모름 ' + n.unknown].filter(Boolean).join(' · ') : '충돌 · 필수 CI 실패'
    return { total: fails.length, conflict: n.conflict, ci: n.ci, unknown: n.unknown, text }
  }
  function stageChip(c) {
    const st = stageOf(c.stage)
    const why = failReasons(c)
    return el('span', { class: 'chip-stage ' + st.cls + (why.length ? ' has-why' : ''), title: stageDesc(c), 'data-fail': why.join(' ') || null }, [
      el('i'), st.name, why.length ? [el('span', { class: 'chip-sep', 'aria-hidden': 'true', text: '·' }), el('span', { class: 'chip-why', text: failLabel(why) })] : null])
  }
  // 보드 카드: 열 머리가 이미 「병합 실패」이므로 까닭만 한 줄
  function failLine(c) {
    const why = failReasons(c)
    return why.length ? el('span', { class: 'kc-why', 'data-fail': why.join(' '), title: stageDesc(c), text: failLabel(why) }) : null
  }
  function prPill(pr, long) {
    if (!pr || !pr.number) return null
    const cls = pr.conflict ? 'pill bad' : pr.state === 'MERGED' ? 'pill good' : pr.draft ? 'pill draft' : pr.state === 'CLOSED' ? 'pill' : 'pill wait'
    const ci = pr.ci ? el('i', { class: 'ci ' + (pr.ci === 'SUCCESS' ? 'ok' : pr.ci === 'FAILURE' ? 'bad' : 'wait'), title: ciLabel(pr.ci) }) : null
    return el('span', { class: cls, 'data-pr': pr.number, title: prLabel(pr) + (pr.ci ? ' · ' + ciLabel(pr.ci) : '') }, ['#' + pr.number, long ? ' ' + prLabel(pr) : '', ci])
  }
  function prLabel(pr) {
    const s = pr.state === 'MERGED' ? '병합됨' : pr.state === 'CLOSED' ? '닫힘(병합 안 함)' : pr.draft ? '초안' : pr.state === 'OPEN' ? '열림' : '상태 모름'
    return s + (pr.conflict ? ' · 충돌' : '')
  }
  function ciLabel(ci) { return ci === 'SUCCESS' ? 'CI 통과' : ci === 'FAILURE' ? 'CI 실패' : ci === 'PENDING' ? 'CI 도는 중' : 'CI 없음' }
  function meter(t) {
    const pct = Math.round((t[0] / t[1]) * 100)
    return el('span', { class: 'meter' + (t[0] >= t[1] ? ' full' : ''), title: '할 일(tasks.md) ' + t[0] + '/' + t[1] + ' · ' + pct + '%' },
      [el('span', { class: 'bar' }, [el('i', { style: 'width:' + pct + '%' })]), el('b', { class: 'num', text: t[0] + '/' + t[1] })])
  }
  function vidPill(c) { return c.videos.length ? el('span', { class: 'pill', title: '영상 ' + c.videos.length + '편', 'data-videos': c.videos.length }, ['▶ ', String(c.videos.length)]) : null }
  function dirtyPill(c) { return c.dirty > 0 ? el('span', { class: 'pill dirty', title: '작업 트리에 커밋하지 않은 파일 ' + c.dirty + '개', 'data-dirty': c.dirty, text: '미커밋 ' + c.dirty }) : null }

  /* ── 받은 사건(2단계) — 시트의 줄 + 방금 보내 아직 시트에서 못 읽은 줄 ── */
  function eventsOf(key) {
    const list = S.events.filter((e) => e.key === key)
    S.localEv.forEach((e) => { if (e.key === key) list.push(e) })
    return list.sort((a, b) => (a.at || 0) - (b.at || 0) || (a.n || 0) - (b.n || 0))
  }
  function evStatus(e) { return !e.result && !isFinite(e.doneAt) ? 'pending' : resultClass(e.result || '처리됨') }
  const busyStatus = (st) => st === 'pending' || st === 'progress'
  const pillCls = (st) => (busyStatus(st) ? 'wait' : st === 'bad' ? 'bad' : st === 'rej' ? 'rej' : 'good')
  // 보류: 「변경」의 보류 칸(v1.2), 없으면 받은 사건에서. 아직 처리되지 않은 hold · unhold 가 있으면 그쪽(누르자마자 바뀌어 보이게)
  function isHeld(c) {
    let h = c.held != null ? c.held : false
    const hu = eventsOf(c.key).filter((e) => e.kind === 'hold' || e.kind === 'unhold')
    if (c.held == null) hu.forEach((e) => { if (evStatus(e) === 'ok') h = e.kind === 'hold' })
    const last = hu[hu.length - 1]
    if (last && evStatus(last) === 'pending') h = last.kind === 'hold'
    return h
  }
  function pendingOf(c, kind) { return eventsOf(c.key).some((e) => busyStatus(evStatus(e)) && (!kind || e.kind === kind)) }
  function acceptBusy(c) { return pendingOf(c, 'accept') || !!(c.action && c.action.kind === 'accept' && resultClass(c.action.result) === 'progress') }
  function evLabel(e) {
    return evStatus(e) === 'pending' ? '처리 중 · ' + (KIND_KO[e.kind] || e.kind) : e.result || (KIND_KO[e.kind] || e.kind) + ' 처리됨'
  }
  function evTitle(e) {
    return (KIND_KO[e.kind] || e.kind) + ' · ' + (e.who || '?') + ' · ' + fmtFull(e.at) + ' → ' + (evStatus(e) === 'pending' ? '처리 중(수집기가 다음 회차에 처리)' : (e.result || '처리됨') + (isFinite(e.doneAt) ? ' · ' + fmtFull(e.doneAt) : ''))
  }
  const cut = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t)
  // 카드: accept 진행(「사건 진행」 칸) · 다른 마지막 사건(처리 중이거나 하루 안) · 보류
  function evPills(c) {
    const out = [apprCard(c)]
    const list = eventsOf(c.key)
    const held = isHeld(c)
    const acc = list.filter((e) => e.kind === 'accept').pop()
    if (acc && evStatus(acc) === 'pending') out.push(el('span', { class: 'pill ev wait', 'data-ev': 'pending', 'data-ev-kind': 'accept', title: evTitle(acc), text: evLabel(acc) }))
    else if (c.action) {
      const st = resultClass(c.action.result)
      out.push(el('span', { class: 'pill ev ' + pillCls(st), 'data-ev': st, 'data-ev-kind': c.action.kind, title: (KIND_KO[c.action.kind] || c.action.kind) + ' — ' + c.action.result, text: cut(c.action.result, 26) }))
    }
    const other = list.filter((e) => e.kind !== 'accept' && !(e.kind === 'hold' && held && evStatus(e) !== 'bad')).pop()
    if (other) {
      const st = evStatus(other)
      const t = isFinite(other.doneAt) ? other.doneAt : other.at
      if (busyStatus(st) || (isFinite(t) && Date.now() - t < EV_SHOW_MS)) {
        out.push(el('span', { class: 'pill ev ' + pillCls(st), 'data-ev': st, 'data-ev-kind': other.kind, title: evTitle(other), text: cut(evLabel(other), 26) }))
      }
    }
    if (held) out.push(el('span', { class: 'pill held', 'data-held': '1', title: '보류 중' + (isFinite(c.heldAt) ? '(' + fmtFull(c.heldAt) + '부터)' : '') + ' — 「보류 풀기」 전까지 Accept 를 받지 않아요', text: '보류' }))
    return out
  }
  function evSlot(c) { return el('span', { class: 'ev-slot', 'data-ev-key': c.key }, evPills(c)) }

  function emptyMsg(tag, filtered) {
    return el(tag, { class: 'state-msg', style: tag === 'div' ? 'grid-column:1/-1' : null }, filtered
      ? [el('b', { text: '찾는 change 가 없어요' }), '찾는 글이나 저장소를 바꿔 보세요.']
      : [el('b', { text: '열린 change 가 없어요' }), '수집기가 모은 change 가 아직 없거나, 끝난 지 30일이 지나 빠졌어요.'])
  }
  function renderBoard(list) {
    const host = clear($('board'))
    if (!S.readOk) { host.appendChild(el('div', { class: 'state-msg', style: 'grid-column:1/-1', text: '데이터를 아직 읽지 못했습니다.' })); return }
    if (!list.length) { host.appendChild(emptyMsg('div', S.changes.length > 0)); return }
    const cols = STAGES.slice()
    list.forEach((c) => { const st = stageOf(c.stage); if (st.unknown && !cols.some((x) => x.name === st.name)) cols.push(st) })
    // (v1.5) 열 열 개 — 카드가 있는 열은 넓게, 빈 열은 좁게(너비는 CSS 변수 · 좁은 화면 규칙). 넘치면 보드를 옆으로 민다
    host.style.gridTemplateColumns = cols.map((st) => list.some((c) => c.stage === st.name) ? (st.end ? 'var(--kb-col-end)' : 'var(--kb-col)') : 'var(--kb-col-empty)').join(' ')
    for (const st of cols) {
      const items = list.filter((c) => c.stage === st.name).sort(byChanged)
      const ul = el('ul', { class: 'kb-cards' })
      if (!items.length) ul.appendChild(el('li', { class: 'kb-empty', text: '없음' }))
      // 한 열이 길면 앞 KB_LIMIT 장만 — 나머지는 「N개 더 보기」(찾기 · 저장소로 좁히면 다 보일 때가 많다)
      const shown = S.kbAll[st.name] || items.length <= KB_LIMIT + 2 ? items : items.slice(0, KB_LIMIT)
      shown.forEach((c) => ul.appendChild(el('li', null, [kcCard(c, st)])))
      if (shown.length < items.length) {
        ul.appendChild(el('li', null, [el('button', { type: 'button', class: 'kb-more', 'data-more': st.name,
          onclick: () => { S.kbAll[st.name] = 1; render() } }, (items.length - shown.length) + '개 더 보기')]))
      }
      host.appendChild(el('section', { class: 'kb-col ' + st.cls + (items.length ? '' : ' is-empty'), 'data-stage': st.name, 'aria-label': st.name + ' ' + items.length + '건' }, [
        el('div', { class: 'kb-head' }, [el('i', { class: 'dot' }), el('h2', { text: st.name }), el('span', { class: 'kb-count num', text: String(items.length) })]),
        el('p', { class: 'kb-desc', text: st.desc }),
        ul,
      ]))
    }
  }
  function kcCard(c, st) {
    return el('button', { type: 'button', class: 'kc ' + st.cls + (st.end ? ' compact' : ''), 'data-key': c.key, 'aria-haspopup': 'dialog',
      onclick: (e) => openDetail(c.key, e.currentTarget) }, [
      el('span', { class: 'mono kc-key', text: c.key, title: c.key }),
      el('span', { class: 'kc-title', text: c.title || c.name }),
      failLine(c),
      el('span', { class: 'kc-meta' }, [
        el('span', { class: 'kc-when', 'data-t': c.updatedAt, title: '바뀐 때 ' + fmtFull(c.updatedAt), text: rel(c.updatedAt) }),
        prPill(c.pr),
        st.end ? null : dirtyPill(c),
        st.end || !c.tasks ? null : meter(c.tasks),
        vidPill(c),
        st.end ? null : deployPill(c),
        evSlot(c),
      ]),
    ])
  }
  // (v1.6) 카드: Accept 하면 운영에 나가는 것이 있으면 「운영 반영 N」(꼴이 틀리면 빨강)
  function deployPill(c) {
    const d = c.deploy
    if (!d) return null
    if (d.error) return el('span', { class: 'pill bad', 'data-deploy': 'error', title: 'deploy.json 꼴이 틀려요 — ' + d.error, text: '반영 꼴 틀림' })
    return el('span', { class: 'pill deploy', 'data-deploy': d.items.length, title: 'Accept 하면 운영에 나가는 것 — ' + d.items.map(deployLabel).join(' · '), text: '운영 반영 ' + d.items.length })
  }
  // 짧은 이름(수집기 deployplan.label 과 같은 꼴) — 운영 SQL 은 파일 이름만, 대시보드는 이름만. 전체 경로는 자세히 보기 목록에
  function deployLabel(x) {
    const t = x.kind === 'sql' ? x.target.replace(/\(확인 [^)]*\)$/, '').split('/').pop() : x.kind === 'dashboard' ? '' : x.target
    return ((DEPLOY_KIND_KO[x.kind] || x.kind) + ' ' + t).trim()
  }

  /* ── 목록 보기 ── */
  const LIST_SORTS = [['changed', '바뀐 때 최근 순'], ['created', '만든 때 최근 순'], ['stage', '단계 순'], ['key', '저장소 · 이름 순']]
  function lvSorted(list) {
    const cmp = {
      changed: byChanged,
      created: (a, b) => (b.createdAt || 0) - (a.createdAt || 0) || byChanged(a, b),
      stage: (a, b) => stageOf(a.stage).i - stageOf(b.stage).i || byChanged(a, b),
      key: (a, b) => a.key.localeCompare(b.key),
    }[S.lvSort] || byChanged
    return list.slice().sort(cmp)
  }
  function renderList(list) {
    const chips = $('lvChips'), keep = chips.scrollLeft
    clear(chips)
    const counts = {}
    list.forEach((c) => { counts[c.stage] = (counts[c.stage] || 0) + 1 })
    const nDirty = list.filter((c) => c.dirty > 0).length
    const nGate = list.filter((c) => isReviewStage(c.stage)).length
    const opts = [['', '전체', list.length, '']]
    if (nGate > 1 || S.lvStage === '@gate') opts.push(['@gate', '승인 기다림', nGate, 'st-gate']) // (v1.5) 요약 카드에서 오는 묶음
    opts.push(...STAGES.filter((s) => counts[s.name] || S.lvStage === s.name).map((s) => [s.name, s.name, counts[s.name] || 0, s.cls]))
    Object.keys(counts).filter((k) => stageOf(k).unknown).forEach((k) => opts.push([k, k, counts[k], 'st-drop']))
    if (nDirty || S.lvStage === '@dirty') opts.push(['@dirty', '미커밋 있음', nDirty, ''])
    opts.forEach((o) => chips.appendChild(el('button', { type: 'button', class: 'lv-chip ' + o[3], 'aria-pressed': String(S.lvStage === o[0]), 'data-stage': o[0] },
      [o[3] ? el('i', { class: 'dot' }) : null, o[1] + ' ', el('b', { class: 'num', text: String(o[2]) })])))
    chips.scrollLeft = keep
    const shown = lvSorted(list.filter((c) => !S.lvStage || (S.lvStage === '@dirty' ? c.dirty > 0 : S.lvStage === '@gate' ? isReviewStage(c.stage) : c.stage === S.lvStage)))
    const sortName = (LIST_SORTS.find((o) => o[0] === S.lvSort) || LIST_SORTS[0])[1]
    $('lvSum').textContent = S.readOk ? (shown.length === S.changes.length ? shown.length + '건' : S.changes.length + '건 중 ' + shown.length + '건') + ' · ' + sortName : ''
    const ul = clear($('lvList'))
    if (!S.readOk) { ul.appendChild(el('li', { class: 'state-msg', text: '데이터를 아직 읽지 못했습니다.' })); return }
    if (!shown.length) { ul.appendChild(emptyMsg('li', S.changes.length > 0)); return }
    shown.forEach((c) => ul.appendChild(lvCard(c)))
  }
  function lvCard(c) {
    const open = !!S.lvOpen[c.key]
    const bodyId = 'lv-' + c.key.replace(/[^A-Za-z0-9_-]/g, '_')
    const st = stageOf(c.stage)
    const toggle = el('button', { type: 'button', class: 'lv-toggle', 'aria-expanded': String(open), 'aria-controls': bodyId }, [
      el('span', { class: 'lv-main' }, [
        el('span', { class: 'lv-top' }, [el('span', { class: 'mono lv-key', text: c.key }), stageChip(c), prPill(c.pr, true), dirtyPill(c), evSlot(c)]),
        el('span', { class: 'lv-title', text: c.title || c.name }),
        el('span', { class: 'lv-meta' }, [
          el('span', null, '저장소 ' + (c.repo || c.repoShort)),
          el('span', { title: fmtFull(c.updatedAt), 'data-t': c.updatedAt, 'data-pre': '바뀐 때 ' }, '바뀐 때 ' + rel(c.updatedAt)),
          c.createdDay ? el('span', { title: fmtDay(c.createdAt) }, '만든 때 ' + relDay(c.createdAt))
            : el('span', { title: fmtFull(c.createdAt), 'data-t': c.createdAt, 'data-pre': '만든 때 ' }, '만든 때 ' + rel(c.createdAt)),
          c.tasks ? el('span', null, ['진행 ', meter(c.tasks)]) : null,
          c.videos.length ? el('span', null, ['영상 ', el('b', { class: 'num', text: String(c.videos.length) })]) : null,
          c.branch ? el('span', { class: 'mono' }, c.branch) : null,
        ]),
      ]),
      svgIcon('M6 9l6 6 6-6', 'lv-chev'),
    ])
    const body = el('div', { class: 'lv-body', id: bodyId, hidden: !open })
    const li = el('li', { class: 'lv-card ' + st.cls + (open ? ' is-open' : ''), 'data-key': c.key }, [toggle, body])
    if (open) body.appendChild(detail(c))
    toggle.addEventListener('click', () => {
      const on = !S.lvOpen[c.key]
      if (on) S.lvOpen[c.key] = 1; else delete S.lvOpen[c.key]
      toggle.setAttribute('aria-expanded', String(on))
      li.classList.toggle('is-open', on)
      clear(body)
      if (on) body.appendChild(detail(c)) // (펼칠 때만 만든다 — 문서 · 썸네일도 그때 읽음)
      body.hidden = !on
    })
    return li
  }

  /* ── 자세히 보기(서랍 · 목록 카드 안 — 같은 조각) ── */
  function secTitle(t, extra) { return el('div', { class: 'sec-title' }, [t, extra || null]) }
  function copyBtn(text, label) {
    return el('button', { type: 'button', class: 'copy', title: label + ' 복사', onclick: (e) => {
      const b = e.currentTarget
      e.stopPropagation()
      const done = () => { b.textContent = '복사함'; setTimeout(() => { b.textContent = '복사' }, 1500) }
      try { navigator.clipboard.writeText(text).then(done, () => { b.textContent = '복사 못 함' }) } catch (x) { b.textContent = '복사 못 함' }
    } }, '복사')
  }
  function detail(c) {
    const st = stageOf(c.stage)
    const box = el('div', { class: 'detail', 'data-key': c.key })
    add(box, [
      el('div', { class: 'd-stage' }, [stageChip(c), el('span', { class: 'd-stage-desc', text: stageDesc(c) })]),
      secTitle('요청'),
      c.request ? mdBox(c.request, 'req-body md') : el('p', { class: 'faint small', text: '요청 글이 없어요 — proposal 의 「## 요청」 절이 비어 있습니다.' }),
      secTitle('정보'),
      infoKv(c),
      secTitle('출처 · 산출물'),
      provBox(c),
      c.videos.length ? [secTitle('영상 · ' + c.videos.length + '편'), videoThumbs(c)] : null,
      secTitle('문서'),
      docsBox(c),
      st.end && !(c.stage === '버림' && c.rejections.proposal) ? null : [secTitle('문서 승인'), apprBox(c)], // (v1.5) proposal 거절로 버린 change 는 거절 까닭을 보인다
      c.deploy || c.stage === '검수 대기' ? [secTitle('Accept 하면 운영에 나가는 것'), deployBox(c)] : null, // (v1.6)
      st.end && !eventsOf(c.key).length ? null : [secTitle('검수 · 피드백'), actsBox(c)],
    ])
    return box
  }
  // (v1.6) 반영 목록 — Accept 전에는 「할 일」, Accept 가 진행되면 걸음마다 상태(수집기 action 이 고정한 목록)
  function deployBox(c) {
    const box = el('div', { class: 'deploy-box', 'data-deploy-key': c.key })
    const d = c.deploy
    if (!d) {
      box.appendChild(el('p', { class: 'faint small', 'data-deploy': 'none', text: '운영에 따로 나가는 것은 없어요 — Accept 하면 병합 · archive 만 해요(운영 SQL · 홈페이지 · k8s · 대시보드 없음).' }))
      return box
    }
    if (d.error) {
      box.appendChild(el('p', { class: 'deploy-err', 'data-deploy': 'error' }, [el('b', { text: 'deploy.json 꼴이 틀려요' }), ' — ' + d.error + '. 작업자가 고치기 전에는 Accept 를 보내도 수집기가 병합 전에 멈춰요.']))
      return box
    }
    const running = c.action && c.action.kind === 'accept' && d.items.some((x) => x.state !== 'todo')
    const fail = d.items.find((x) => x.state === 'fail')
    const allDone = d.items.every((x) => x.state === 'done' || x.state === 'skip')
    const lead = fail ? ['fail', '멈췄어요 — ' + deployLabel(fail) + ' 에서 실패했어요. ' + (fail.phase === 'pre'
      ? '병합 전이라 코드는 병합하지 않았어요. 고친 뒤 다시 Accept 하면 이미 적용한 운영 SQL 은 건너뛰어요.'
      : '코드는 이미 병합됐어요 — 남은 항목은 손으로 마무리해야 해요.')]
      : allDone ? ['done', '모두 반영됐어요.']
      : running ? ['run', '수집기가 걸음마다 고쳐 써요(1분마다). 병합 전 항목이 실패하면 병합하지 않고 멈춰요.']
      : ['todo', 'Accept 가 곧 운영 반영 승인이에요 — 수집기가 아래 차례대로 해요. 병합 전 항목(운영 SQL 등)이 실패하면 병합하지 않고 멈춰요.']
    box.appendChild(el('p', { class: 'deploy-lead' + (fail ? ' bad' : ''), 'data-deploy-lead': lead[0], text: lead[1] }))
    const ol = el('ol', { class: 'deploy-list' })
    d.items.forEach((x) => {
      ol.appendChild(el('li', { 'data-deploy-kind': x.kind, 'data-deploy-state': x.state }, [
        el('span', { class: 'dp-kind', text: DEPLOY_KIND_KO[x.kind] || x.kind }),
        el('span', { class: 'dp-target mono', text: x.target }),
        el('span', { class: 'pill dp-phase ' + x.phase, text: x.phase === 'pre' ? '병합 전' : '병합 뒤' }),
        el('span', { class: 'pill dp-state ' + x.state, text: DEPLOY_STATE_KO[x.state] || x.state }),
        x.note ? el('span', { class: 'dp-note', text: x.note }) : null,
      ]))
    })
    box.appendChild(ol)
    return box
  }
  function infoKv(c) {
    const dl = el('dl', { class: 'kv info-kv' })
    const put = (k, v) => { if (v == null || v === '') return; dl.appendChild(el('dt', { text: k })); dl.appendChild(el('dd', null, v)) }
    const gh = /^[\w.-]+\/[\w.-]+$/.test(c.repo) ? 'https://github.com/' + c.repo : ''
    put('저장소', gh ? el('a', { class: 'lnk', href: gh, target: '_blank', rel: 'noopener noreferrer', text: c.repo }) : c.repo || c.repoShort)
    put('change', [el('span', { class: 'mono', text: c.name })])
    put('만든 때', c.createdDay ? fmtDay(c.createdAt) + ' · ' + relDay(c.createdAt) : fmtFull(c.createdAt) + ' · ' + rel(c.createdAt))
    put('바뀐 때', fmtFull(c.updatedAt) + ' · ' + rel(c.updatedAt))
    put('작업 트리', c.worktree ? [el('span', { class: 'mono', text: c.worktree }), copyBtn(c.worktree, '작업 트리 경로')] : el('span', { class: 'faint', text: '없음(PR 브랜치 · main 에서 읽음)' }))
    if (c.branch) put('브랜치', [el('span', { class: 'mono', text: c.branch }), copyBtn(c.branch, '브랜치 이름')])
    if (c.worktree) {
      put('로컬 상태', [c.dirty > 0 ? el('span', { class: 'pill dirty', text: '미커밋 ' + c.dirty + '개 파일' }) : el('span', { class: 'faint', text: '미커밋 없음' }),
        c.ahead > 0 ? el('span', { class: 'pill', text: '안 올린 커밋 ' + c.ahead + '개' }) : null,
        c.dirtyAll > (c.dirty || 0) ? el('span', { class: 'faint small', 'data-dirty-all': c.dirtyAll, text: '작업 트리 전체 미커밋 ' + c.dirtyAll + '개' }) : null])
    }
    if (c.sources.length) put('찾은 곳', c.sources.map((x) => el('span', { class: 'pill', text: SOURCE_KO[x] || x })))
    if (c.pr && c.pr.number) {
      put('PR', [c.pr.url ? el('a', { class: 'lnk', href: c.pr.url, target: '_blank', rel: 'noopener noreferrer', 'data-pr-link': c.pr.number, text: '#' + c.pr.number + ' 열기' }) : '#' + c.pr.number,
        el('span', { class: c.pr.conflict ? 'pill bad' : c.pr.state === 'MERGED' ? 'pill good' : c.pr.draft ? 'pill draft' : 'pill wait', text: prLabel(c.pr) })])
      put('CI', el('span', { class: 'pill ' + (c.pr.ci === 'SUCCESS' ? 'good' : c.pr.ci === 'FAILURE' ? 'bad' : c.pr.ci === 'PENDING' ? 'dirty' : ''), 'data-ci': c.pr.ci || 'none', text: ciLabel(c.pr.ci) }))
      if (isFinite(c.pr.mergedAt)) put('병합된 때', fmtFull(c.pr.mergedAt))
    } else put('PR', el('span', { class: 'faint', text: '없음' }))
    put('진행', c.tasks ? [meter(c.tasks), el('span', { class: 'faint small', text: 'tasks.md 체크 ' + c.tasks[0] + ' / ' + c.tasks[1] })] : el('span', { class: 'faint', text: 'tasks.md 없음' }))
    if (c.docsFlags) {
      const f = c.docsFlags
      const names = [f.proposal && 'proposal', f.design && 'design'].concat((f.specs || []).map((s) => 'spec · ' + s), [f.tasks && 'tasks', f.record && 'record']).filter(Boolean)
      put('문서', names.length ? names.map((n) => el('span', { class: 'pill', text: n })) : el('span', { class: 'faint', text: '없음' }))
    } else if (c.docsText) put('문서', c.docsText.split(/\s+·\s+/).filter(Boolean).map((n) => el('span', { class: 'pill', text: n })))
    if (isFinite(c.archivedAt)) put('archive', fmtFull(c.archivedAt))
    return dl
  }
  function videoThumbs(c) {
    return el('div', { class: 'vthumbs' }, c.videos.map((v) => el('a', { class: 'vcard', href: 'https://www.youtube.com/watch?v=' + v.id, target: '_blank', rel: 'noopener noreferrer',
      'data-video': v.id, title: (v.label || '영상') + ' — 유튜브에서 열기' }, [
      el('img', { src: 'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg', alt: '', loading: 'lazy' }),
      el('span', { class: 'vplay', 'aria-hidden': 'true' }),
      el('span', { class: 'vcap', text: (v.label || '영상') + ' · 유튜브' }),
    ])))
  }
  /* ── 출처 · 산출물 링크: 요청의 첨부(드라이브 파일 · 첨부 폴더) · record.md 의 PR · 영상 · (종료) 본 스펙 ──
     요청 글(「변경」의 요청 칸)로 먼저 그리고, 문서(proposal · record — 「문서」 탭)를 읽으면 채운다. 링크는 http(s) 만. */
  const MD_LINK = /\[([^\]]+)\]\(\s*<?(https?:\/\/[^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g
  const BARE_URL = /https?:\/\/[^\s<>"'`)\]|]*[^\s<>"'`)\]|.,;:!?」』]/g
  const trimCtx = (t) => t.replace(/^\s*(?:[-*+>]|\d+[.)])\s+/, '').replace(/[\s:：·(（\-–—]+$/, '').replace(/^[\s:：·)）\-–—]+/, '').trim()
  // 한 줄의 링크들 — 표 줄은 링크 없는 첫 칸이 이름, 나머지는 「 · 」로 나눈 조각마다 링크 앞 글이 이름
  function lineLinks(line) {
    const t = String(line).trim()
    const out = []
    if (/^\|.*\|$/.test(t)) {
      const cells = t.slice(1, -1).split('|').map((x) => x.trim())
      const name = cells.find((x) => x && !/https?:\/\//.test(x) && !/^:?-{3,}:?$/.test(x)) || ''
      cells.forEach((x) => segLinks(x).forEach((l) => out.push({ url: l.url, text: l.text, ctx: name })))
      return out
    }
    t.replace(/^\s*(?:[-*+>]|\d+[.)])\s+/, '').split(/\s+·\s+/).forEach((seg) => segLinks(seg).forEach((l) => out.push(l)))
    return out
  }
  function segLinks(seg) {
    const found = []
    seg.replace(MD_LINK, (m, text, url, at) => { found.push({ at, end: at + m.length, url, text: text.trim() }); return m })
    seg.replace(BARE_URL, (url, at) => { if (!found.some((f) => at >= f.at && at < f.end)) found.push({ at, end: at + url.length, url, text: '' }); return url })
    found.sort((a, b) => a.at - b.at)
    return found.map((f, i) => ({ url: f.url, text: f.text, ctx: trimCtx(seg.slice(i ? found[i - 1].end : 0, f.at).replace(MD_LINK, '')) }))
  }
  function mdSection(body, name) {
    const lines = String(body || '').split('\n')
    const i = lines.findIndex((l) => new RegExp('^##\\s+' + name + '\\s*$').test(l.trim()))
    if (i < 0) return ''
    const j = lines.findIndex((l, k) => k > i && /^#{1,2}\s/.test(l))
    return lines.slice(i + 1, j < 0 ? lines.length : j).join('\n')
  }
  // 요청의 첨부: 드라이브 · 문서 주소는 모두, 그 밖의 주소는 「첨부」로 시작하는 줄에서. 폴더 주소 · 「첨부 폴더」 조각은 폴더
  function attachments(text) {
    const out = []
    String(text || '').split('\n').forEach((line) => {
      const head = trimCtx(line.replace(/^\s*>\s*/, ''))
      lineLinks(line).forEach((l) => {
        let host = ''
        try { host = new URL(l.url).hostname } catch (e) { return }
        const drive = /(^|\.)(drive|docs)\.google\.com$/.test(host)
        if (!drive && !/^첨부/.test(head)) return
        const folder = /\/folders\//.test(l.url) || /^첨부\s*폴더/.test(l.ctx)
        if (!out.some((x) => x.url === l.url)) out.push({ kind: folder ? 'folder' : 'file', url: l.url, label: l.text || (folder ? '첨부 폴더' : l.ctx && !/^첨부$/.test(l.ctx) ? l.ctx : '첨부 파일'), host })
      })
    })
    return out
  }
  // record.md 의 PR · 유튜브 링크(이름은 링크 앞 글 · 표의 첫 칸)
  function recordLinks(body) {
    const prs = [], videos = []
    String(body || '').split('\n').forEach((line) => lineLinks(line).forEach((l) => {
      const pm = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/pull\/(\d+)/.exec(l.url)
      if (pm) { if (!prs.some((x) => x.url === pm[0])) prs.push({ url: pm[0], repo: pm[1] + '/' + pm[2], number: +pm[3], label: l.text && !/^#?\d+$/.test(l.text) && !/^https?:/.test(l.text) ? l.text : l.ctx }); return }
      const ym = YT.exec(l.url)
      if (ym && !videos.some((x) => x.id === ym[1])) videos.push({ url: 'https://www.youtube.com/watch?v=' + ym[1], id: ym[1], label: l.text && !/^https?:/.test(l.text) ? l.text : l.ctx })
    }))
    return { prs, videos }
  }
  function specCaps(c) {
    if (c.docsFlags && Array.isArray(c.docsFlags.specs)) return c.docsFlags.specs.map(str).filter(Boolean)
    const m = /specs\(([^)]*)\)/.exec(c.docsText || '')
    return m ? m[1].split(',').map(str).filter(Boolean) : []
  }
  function provLink(kind, url, label, sub) {
    return el('a', { class: 'prov-link', href: url, target: '_blank', rel: 'noopener noreferrer', 'data-prov': kind, title: url }, [
      el('span', { class: 'prov-kind', text: { file: '파일', folder: '폴더', pr: 'PR', video: '영상', spec: '스펙' }[kind] }),
      el('span', { class: 'prov-label', text: label }), sub ? el('span', { class: 'prov-sub', text: sub }) : null])
  }
  function provBox(c) {
    const box = el('div', { class: 'prov', 'data-prov-key': c.key })
    const fill = (docs, settled) => {
      clear(box)
      const prop = docs && docs.find((d) => d.base === 'proposal')
      const rec = docs && docs.find((d) => d.base === 'record')
      const att = attachments([c.request, prop ? mdSection(prop.body, '요청') : ''].join('\n'))
      const r = rec ? recordLinks(rec.body) : { prs: [], videos: [] }
      const gh = /^[\w.-]+\/[\w.-]+$/.test(c.repo) ? c.repo : ''
      const caps = c.stage === '종료' && gh ? specCaps(c) : []
      const dl = el('dl', { class: 'kv prov-kv' })
      const put = (k, v) => { dl.appendChild(el('dt', { text: k })); dl.appendChild(el('dd', null, v)) }
      if (att.length) put('요청 첨부', att.map((a) => provLink(a.kind, a.url, a.label, /(^|\.)(drive|docs)\.google\.com$/.test(a.host) ? '구글 드라이브' : a.host)))
      if (r.prs.length) put('PR(기록)', r.prs.map((p) => provLink('pr', p.url, (p.repo === c.repo ? '' : p.repo.split('/')[1] + ' ') + '#' + p.number, p.label && p.label !== 'PR' ? p.label : '')))
      if (r.videos.length) put('영상(기록)', r.videos.map((v) => provLink('video', v.url, v.label || '영상', '유튜브')))
      if (caps.length) put('본 스펙', caps.map((cap) => provLink('spec', 'https://github.com/' + gh + '/blob/HEAD/openspec/specs/' + encodeURIComponent(cap) + '/spec.md', cap, 'openspec/specs')))
      if (dl.children.length) box.appendChild(dl)
      else box.appendChild(el('p', { class: 'faint small', text: settled ? '요청 첨부 · 기록(record.md)의 PR · 영상 링크가 없어요.' : '문서를 읽는 중…' }))
    }
    fill(null, !(SRC && SRC.docs))
    if (SRC && SRC.docs) loadDocs(c).then((docs) => fill(docs, true), () => fill(null, true))
    return box
  }

  /* ── 검수 · 피드백: 「받은 사건」에 한 줄(시각 · 누가 · key · 종류 · 글)을 덧붙인다. 처리는 수집기가 하고 결과를 그 줄 뒤 두 칸에 쓴다 ── */
  function canSend() { return !S.preview && !!(SRC && SRC.send) }
  // Accept 를 받을 수 있는 때(약속 v1.2 의 확인 걸음을 미리): 검수 대기 · 보류 아님 · 진행 중인 accept 없음 ·
  // 열린 PR 이면 초안 아님 · 충돌 없음 · 지금 head 를 앎(검수한 그 커밋만 병합하도록 head=<sha> 를 실어 보낸다).
  // PR 없는 검수 대기(원격 없는 저장소 · 코드 없는 change)는 head 없이 보낸다 — 수집기가 로컬 archive · 병합
  function acceptWhy(c) {
    // (v1.3) Accept 는 「검수 대기」에서만 — 수집기도 다른 단계의 Accept 는 「거절: 아직 검수 대기가 아님(…)」으로 닫는다
    if (c.stage === '병합 실패') return '충돌 · CI 실패를 먼저 풀어야 병합할 수 있어요'
    // (v1.5) 문서 검토 단계 · 구현 중
    if (c.stage === '접수') return '아직 접수 단계예요 — 작업자가 proposal 을 채우면 PO 가 「문서 승인」에서 승인해요. Accept 는 구현이 끝나 검수 대기가 되면 열려요'
    if (isReviewStage(c.stage)) return c.stage + ' 중이에요 — 문서는 위 「문서 승인」에서 차례대로 승인하고, Accept 는 구현이 끝나 검수 대기가 되면 열려요'
    if (c.stage === IMPL) {
      const rej = rejectedDocs(c)
      if (rej.length) return rej.join(' · ') + ' 이(가) 거절돼 작업자가 고치는 중이에요 — 고친 문서를 다시 승인하고 검수 요청이 오면 열려요'
      return c.pr && c.pr.state === 'OPEN' && c.pr.draft ? 'PR 이 아직 초안이에요(구현 중) — 검수 대기가 되면 열려요'
        : '아직 구현 중이에요 — 작업자가 검수 요청을 하면 검수 대기가 되고 그때 열려요. 문서 승인은 위 「문서 승인」에서'
    }
    if (c.stage !== '검수 대기') return '검수 대기에서만 보낼 수 있어요(지금: ' + stageOf(c.stage).name + ')'
    if (c.deploy && c.deploy.error) return 'deploy.json 꼴이 틀려요(' + c.deploy.error + ') — 작업자가 고치면 열려요' // (v1.6)
    if (isHeld(c)) return '보류 중이에요 — 먼저 보류를 풀어 주세요'
    if (acceptBusy(c)) return '보낸 Accept 를 처리하는 중이에요'
    const pr = c.pr
    if (pr && pr.number && pr.state === 'OPEN') {
      if (pr.draft) return 'PR 이 초안이에요'
      if (pr.conflict) return 'PR 이 충돌해요'
      if (!pr.head) return 'PR 의 지금 커밋(head)을 아직 몰라요 — 수집기가 5분 안에 시트에 적어요'
    } else if (pr && pr.number && pr.state === 'MERGED') return 'PR 이 이미 병합됐어요'
    return ''
  }
  const acceptPr = (c) => (c.pr && c.pr.number && c.pr.state === 'OPEN' && c.pr.head ? c.pr : null)
  function actsBox(c) {
    const root = el('div', { class: 'acts', 'data-acts': c.key })
    const fb = S.fb[c.key] || (S.fb[c.key] = { open: false, text: '' })
    const ta = el('textarea', { 'aria-label': '피드백 글', maxlength: '4000', placeholder: '무엇을 고치면 좋을지 적어 주세요 — 그 change 의 작업자에게 그대로 전해져요.' })
    ta.value = fb.text
    ta.addEventListener('input', () => { fb.text = ta.value; const b = root.querySelector('[data-fb-send]'); if (b) b.disabled = !ta.value.trim() || !!S.sending[c.key] })
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && ta.value.trim()) { e.preventDefault(); sendFeedback(c, ta) } })
    const fbBox = el('div', { class: 'fb-box', 'data-fb': c.key, hidden: true }, [
      ta,
      el('div', { class: 'fb-foot' }, [
        el('span', { class: 'faint', text: '시트 「받은 사건」에 한 줄로 남아요(⌘/Ctrl + Enter 로 보내기).' }),
        el('button', { type: 'button', class: 'btn sm', onclick: () => { fb.open = false; fillActs(root, findChange(c.key) || c) } }, '접기'),
        el('button', { type: 'button', class: 'btn sm primary', 'data-fb-send': '1', onclick: () => sendFeedback(c, ta) }, '피드백 보내기'),
      ]),
    ])
    add(root, [el('div', { class: 'acts-top' }), fbBox, el('p', { class: 'act-msg', role: 'status', 'aria-live': 'polite' }), el('ol', { class: 'ev-list', 'aria-label': '이 change 에 보낸 사건' })])
    fillActs(root, c)
    return root
  }
  // 단추 · 알림 · 지난 사건만 다시 그린다(피드백 글 칸은 그대로 — 1분마다 읽어도 쓰던 글 · 커서가 흔들리지 않게)
  function fillActs(root, c) {
    const key = c.key
    const st = stageOf(c.stage)
    const top = clear(root.querySelector('.acts-top'))
    const fbBox = root.querySelector('.fb-box')
    const fb = S.fb[key] || (S.fb[key] = { open: false, text: '' })
    const busy = S.sending[key] || ''
    let open = false
    if (!canSend()) {
      top.appendChild(el('p', { class: 'act-note', 'data-write': 'preview', text: S.preview ? '미리 보기에서는 보내지 않아요 — 배포판에서 로그인하면 Accept · 피드백 · 보류 · 버림을 보낼 수 있어요.' : '이 화면에서는 보낼 수 없어요.' }))
    } else if (S.write === false) {
      top.appendChild(el('p', { class: 'act-note', 'data-write': 'no' }, [el('b', { text: '소유자만' }), ' — Accept · 피드백 · 보류 · 버림은 시트 「받은 사건」에 쓸 수 있는 사람(지금은 시트 소유자)만 보낼 수 있어요. 보는 것은 그대로 됩니다.']))
    } else if (!st.end && !can(ROLES)) {
      // (v1.3) 「역할」 탭에 없는 사람 — 보기만
      top.appendChild(el('p', { class: 'act-note', 'data-role': 'none' }, [el('b', { text: '역할 없음' }), ' — 검수 · 피드백 · 승인은 시트 「역할」 탭에 있는 사람(PO · UI/UX · 아키텍트)만 보낼 수 있어요. 역할은 시트 주인이 넣어요. 보는 것은 그대로 됩니다.']))
    } else if (!st.end) {
      const held = isHeld(c)
      const why = acceptWhy(c)
      const po = can(PO_KINDS_ROLE)
      const poTitle = 'PO 만 보낼 수 있어요'
      const btn = (kind, cls, label, sub, dis, title) => el('button', { type: 'button', class: 'btn ' + cls, 'data-act': kind, disabled: !!(busy || dis), title: title || null,
        'aria-expanded': kind === 'feedback' ? String(!!fb.open) : null, onclick: () => act(c, kind) },
        [el('b', { text: busy === kind ? '보내는 중…' : label }), sub ? el('span', { class: 'act-sub', text: sub }) : null])
      top.appendChild(el('div', { class: 'act-row' }, [
        btn('accept', 'primary', 'Accept', c.deploy && c.deploy.items.length ? '검수 통과 → 병합 · 운영 반영 ' + c.deploy.items.length + '가지' : '검수 통과 → 병합 · archive', !!why || !po, !po ? poTitle : why || (acceptPr(c) ? 'PR #' + c.pr.number + ' 의 지금 커밋 ' + c.pr.head.slice(0, 7) + ' 을 승인' : 'PR 없는 change — 수집기가 archive 하고 main 에 합쳐요')),
        btn('feedback', fb.open ? 'on' : '', '피드백 보내기', '작업자에게 글로', false),
        held ? btn('unhold', 'on', '보류 풀기', '다시 병합할 수 있게', pendingOf(c, 'unhold') || !po, po ? null : poTitle) : btn('hold', '', '보류', '병합을 멈춰 둠', pendingOf(c, 'hold') || !po, po ? null : poTitle),
        btn('drop', 'danger', '버림', '병합 안 함 · PR 닫기', pendingOf(c, 'drop') || !po, po ? null : poTitle),
      ]))
      if (!po) top.appendChild(el('p', { class: 'act-why', 'data-why': 'role', text: 'Accept · 보류 · 버림은 PO 만 보낼 수 있어요(내 역할: ' + (myRoles() || []).map((x) => ROLE_KO[x]).join(' · ') + '). 피드백 · 문서 승인은 그대로 됩니다.' }))
      else if (why) top.appendChild(el('p', { class: 'act-why', 'data-why': 'accept', text: 'Accept — ' + why + '.' }))
      const me = S.me || (SRC && SRC.me && SRC.me())
      top.appendChild(el('p', { class: 'act-who', text: '누르면 시트 「받은 사건」에 한 줄을 덧붙이고(보내는 사람 ' + (me && me.email ? me.email : '로그인한 계정') + '), 수집기가 1분 안에 처리해 결과를 여기에 보여 줘요.' +
        (S.write == null ? ' 처음 보낼 때 시트 편집 권한을 한 번 물어요.' : '') }))
      open = fb.open
    }
    fbBox.hidden = !open
    const sendB = fbBox.querySelector('[data-fb-send]')
    if (sendB) { sendB.disabled = !fb.text.trim() || !!busy; sendB.textContent = busy === 'feedback' ? '보내는 중…' : '피드백 보내기' }
    const m = S.actMsg[key] && S.actMsg[key].kind !== 'approve' && S.actMsg[key].kind !== 'reject' ? S.actMsg[key] : null // (승인 · 거절 알림은 「문서 승인」 칸에)
    const msg = root.querySelector('.act-msg')
    msg.textContent = m ? m.text : ''
    msg.className = 'act-msg' + (m && m.bad ? ' bad' : '')
    const ol = clear(root.querySelector('.ev-list'))
    const list = eventsOf(key).slice().reverse()
    ol.hidden = !list.length
    list.slice(0, 20).forEach((e) => {
      const stt = evStatus(e)
      const hm = e.kind === 'accept' ? /(?:^|\s)head=([0-9a-f]{7,40})(?=\s|$)/i.exec(e.text) : null
      const text = hm ? '커밋 ' + hm[1].slice(0, 7) : e.kind === 'accept' ? '' : e.kind === 'approve' ? approveDoc(e) + ' 승인'
        : e.kind === 'reject' ? approveDoc(e) + ' 거절 — 까닭: ' + rejectReason(e) : e.text
      ol.appendChild(el('li', { 'data-ev-kind': e.kind, 'data-ev': stt }, [
        el('span', { class: 'ev-when', title: fmtFull(e.at), 'data-t': isFinite(e.at) ? e.at : null }, rel(e.at)),
        el('span', { class: 'ev-what', title: e.who }, [el('b', { text: KIND_KO[e.kind] || e.kind }), ' · ' + whoName(e.who)]),
        el('span', { class: 'pill ev ' + pillCls(stt), title: evTitle(e), text: stt === 'pending' ? '처리 중' : e.result || '처리됨' }),
        text ? el('span', { class: 'ev-text', text: text.length > 400 ? text.slice(0, 400) + '…' : text }) : null,
      ]))
    })
  }
  function act(c, kind) {
    c = findChange(c.key) || c
    if (kind !== 'feedback' && !can(PO_KINDS_ROLE)) return // (v1.3) Accept · 보류 · 버림은 PO 만
    if (kind === 'feedback') {
      const fb = S.fb[c.key] || (S.fb[c.key] = { open: false, text: '' })
      fb.open = !fb.open
      refreshEvents()
      if (fb.open) setTimeout(() => { const t = document.querySelector('.acts[data-acts="' + CSS.escape(c.key) + '"] textarea'); if (t) t.focus() }, 20)
      return
    }
    if (kind === 'accept') {
      const why = acceptWhy(c)
      if (why) return
      const pr = acceptPr(c)
      const dep = c.deploy && c.deploy.items.length ? c.deploy.items : null // (v1.6) Accept = 운영 반영 승인
      confirmBox({ title: dep ? 'Accept — 검수 통과 · 운영 반영' : 'Accept — 검수 통과', ok: dep ? 'Accept · 운영 반영 보내기' : 'Accept 보내기',
        warn: dep ? 'Accept 하면 운영에 나가요 — ' + dep.map((x) => (x.phase === 'pre' ? '(병합 전) ' : '') + deployLabel(x)).join(' · ') + '. 따로 묻지 않아요.' : null,
        body: pr
          ? [el('b', { text: c.key }), ' — PR #' + pr.number + ' 의 지금 커밋 ', el('code', { text: pr.head.slice(0, 7) }), ' 을 검수 통과로 보냅니다. 수집기가 change 를 archive 하고 CI 를 기다려 그 커밋을 병합해요(그 사이 PR 에 새 커밋이 오면 멈춰요). 걸음마다 이 카드에 보여 줘요.']
          : [el('b', { text: c.key }), ' — PR 이 없는 change 예요. 수집기가 change 를 archive 하고 main 에 합친 뒤 결과를 이 카드에 보여 줘요.'] })
        .then((r) => { if (r) send(c, 'accept', pr ? 'head=' + pr.head : '') })
      return
    }
    if (kind === 'drop') {
      confirmBox({ title: '버림 — 병합하지 않음', ok: '버림 보내기', danger: true, input: '까닭(선택 — 작업자에게 전해져요)',
        body: [el('b', { text: c.key }), ' 를 병합하지 않고 버립니다. 수집기가 ' + (c.pr && c.pr.number ? 'PR #' + c.pr.number + ' 을 닫고' : '') + ' 결과를 이 카드에 보여 줘요.'] })
        .then((r) => { if (r) send(c, 'drop', r.text) })
      return
    }
    send(c, kind, '') // hold · unhold — 확인 없이(되돌릴 수 있다)
  }
  function sendFeedback(c, ta) {
    const text = ta.value.trim()
    if (!text || S.sending[c.key]) return
    send(c, 'feedback', text)
  }
  function send(c, kind, text, note) {
    const key = c.key
    if (S.sending[key] || !canSend()) return
    S.sending[key] = kind
    S.actMsg[key] = null
    refreshEvents()
    Promise.resolve().then(() => SRC.send({ key, kind, text: text || '' })).then((r) => {
      const row = (r && r.row) || []
      actedOn(key); S.localEv.push({ local: true, at: parseTime(row[0]) || Date.now(), atText: str(row[0]), who: str(row[1]) || (S.me && S.me.email) || '', key, kind, text: text || '', doneAt: NaN, result: '', sentAt: Date.now() })
      S.write = true
      S.me = S.me || (SRC.me && SRC.me())
      if (kind === 'feedback') S.fb[key] = { open: false, text: '' }
      const doc = kind === 'approve' || kind === 'reject' ? String(text).split('\n')[0].slice(4) : ''
      S.actMsg[key] = { kind, text: '「' + (KIND_KO[kind] || kind) + (doc ? ' — ' + doc : '') + (note ? ' · ' + note : '') + '」 보냈어요 — 수집기가 1분 안에 처리하고 결과를 여기에 보여 줘요.' }
    }, (err) => {
      if (err && err.code === 'forbidden') S.write = false
      S.actMsg[key] = { kind, text: '보내지 못했어요 — ' + ((err && err.message) || err), bad: true }
    }).then(() => {
      delete S.sending[key]
      refreshEvents()
      if (S.localEv.some((e) => e.key === key)) setTimeout(load, 300) // (덧붙인 줄을 곧바로 다시 읽는다)
    })
  }
  // 확인 창 — Accept · 버림 · 승인 · (v1.5) 거절. 결과: null(취소) | { text }
  // o.required: 글이 비면 보내기 단추를 닫고 까닭을 보인다(거절의 까닭). o.warn: 눈에 띄는 경고 한 줄(proposal 거절 = 버림)
  function confirmBox(o) {
    return new Promise((resolve) => {
      const prev = document.activeElement
      const ta = o.input ? el('textarea', { 'aria-label': o.input, maxlength: '2000', placeholder: o.input, 'aria-required': o.required ? 'true' : null }) : null
      const finish = (v) => { document.removeEventListener('keydown', onKey, true); wrap.remove(); if (prev && prev.isConnected) prev.focus(); resolve(v) }
      const okB = el('button', { type: 'button', class: 'btn primary' + (o.danger ? ' danger' : ''), 'data-confirm': 'ok',
        onclick: () => { if (o.required && !ta.value.trim()) return; finish({ text: ta ? ta.value.trim() : '' }) } }, o.ok || '보내기')
      const need = o.required ? el('p', { class: 'cf-need', 'data-need': '1', text: '까닭을 적어야 보낼 수 있어요.' }) : null
      const sync = () => { if (!o.required) return; const empty = !ta.value.trim(); okB.disabled = empty; need.hidden = !empty }
      if (ta) ta.addEventListener('input', sync)
      const wrap = el('div', { class: 'cf-wrap' }, [
        el('div', { class: 'scrim', onclick: () => finish(null) }),
        el('div', { class: 'cf-box', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'cfTitle' }, [
          el('h4', { id: 'cfTitle', text: o.title }),
          o.warn ? el('p', { class: 'cf-warn', 'data-warn': '1', text: o.warn }) : null,
          el('p', null, o.body),
          ta ? [el('label', { text: o.input }), ta, need] : null,
          el('div', { class: 'cf-foot' }, [el('button', { type: 'button', class: 'btn', 'data-confirm': 'cancel', onclick: () => finish(null) }, '취소'), okB]),
        ]),
      ])
      const onKey = (e) => {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(null) }
        if (e.key === 'Tab') { const f = Array.prototype.filter.call(wrap.querySelectorAll('button, textarea'), (n) => !n.disabled); const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus() } }
      }
      document.addEventListener('keydown', onKey, true)
      document.body.appendChild(wrap)
      sync()
      setTimeout(() => (ta || okB).focus(), 20)
    })
  }
  // 사건만 바뀌었을 때: 카드의 사건 표시 · 자세히 보기의 단추 · 지난 사건만 그 자리에서 고친다
  function refreshEvents() {
    document.querySelectorAll('.ev-slot[data-ev-key]').forEach((n) => { const c = findChange(n.getAttribute('data-ev-key')); clear(n); if (c) add(n, evPills(c)) })
    document.querySelectorAll('.acts[data-acts]').forEach((n) => { const c = findChange(n.getAttribute('data-acts')); if (c) fillActs(n, c) })
    document.querySelectorAll('.appr-box[data-appr-box]').forEach((n) => { const c = findChange(n.getAttribute('data-appr-box')); if (c) fillAppr(n, c) })
    renderReqs()
    updateNewBtn()
  }

  /* ── 문서(시트 「문서」 — 열 때 읽고, 그 change 의 바뀐 때가 같으면 다시 읽지 않는다) ── */
  function loadDocs(c) {
    const hit = S.docCache[c.key]
    if (hit && hit.at === c.updatedAt) return hit.p
    const p = Promise.resolve().then(() => SRC.docs(c)).then(normDocs)
    S.docCache[c.key] = { at: c.updatedAt, p }
    p.catch(() => { if (S.docCache[c.key] && S.docCache[c.key].p === p) delete S.docCache[c.key] })
    return p
  }
  function docsBox(c) {
    const tabs = el('div', { class: 'tabs', role: 'tablist', 'aria-label': '문서' })
    const panel = el('div', { class: 'doc-panel', role: 'tabpanel' }, [el('p', { class: 'doc-msg', text: '문서를 읽는 중…' })])
    const box = el('div', { class: 'docs', 'data-docs': c.key }, [tabs, panel])
    const show = (docs, id) => {
      S.docTab[c.key] = id
      Array.prototype.forEach.call(tabs.children, (t) => { const on = t.getAttribute('data-doc') === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1 })
      const d = docs.find((x) => x.id === id)
      clear(panel)
      if (!d) return
      panel.setAttribute('aria-label', d.id)
      if (!d.body.trim()) { panel.appendChild(el('p', { class: 'doc-msg', text: '빈 문서예요.' })); return }
      const cut = /…\(잘림\)\s*$/.test(d.body)
      panel.appendChild(mdBox(d.body.replace(/…\(잘림\)\s*$/, ''), 'md'))
      if (cut) panel.appendChild(el('p', { class: 'doc-msg', text: '…(잘림) — 시트 칸 하나에 45000자까지라 뒤가 잘렸어요. 전체는 작업 트리나 PR 에서 보세요.' }))
    }
    const go = () => {
      loadDocs(c).then((docs) => {
        if (!docs.length) { clear(panel).appendChild(el('p', { class: 'doc-msg', text: '시트 「문서」에 이 change 의 문서가 아직 없어요.' })); return }
        clear(tabs)
        docs.forEach((d) => tabs.appendChild(el('button', { type: 'button', class: 'tab', role: 'tab', 'data-doc': d.id, title: DOC_KO[d.base] || d.id,
          onclick: () => show(docs, d.id) }, d.base === 'spec' ? 'spec · ' + d.cap : d.id)))
        tabs.onkeydown = (e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          const i = docs.findIndex((x) => x.id === S.docTab[c.key])
          const j = (i + (e.key === 'ArrowRight' ? 1 : docs.length - 1)) % docs.length
          show(docs, docs[j].id); tabs.children[j].focus()
        }
        const want = S.docTab[c.key]
        show(docs, docs.some((d) => d.id === want) ? want : docs[0].id)
      }, (err) => {
        clear(panel).appendChild(el('p', { class: 'doc-msg bad' }, ['문서를 읽지 못했어요 — ' + ((err && err.message) || err) + ' ',
          el('button', { type: 'button', class: 'btn sm', onclick: () => { clear(panel).appendChild(el('p', { class: 'doc-msg', text: '문서를 읽는 중…' })); go() } }, '다시 읽기')]))
      })
    }
    go()
    return box
  }

  /* ── 마크다운(글은 모두 이스케이프 — 원 HTML 은 그대로 글자로 보인다) · Mermaid ── */
  function safeHref(u) { return /^https?:\/\/[^\s"'<>]+$/i.test(u) }
  function inline(s) {
    const keep = []
    const put = (h) => '\u0000' + (keep.push(h) - 1) + '\u0000'
    s = String(s)
    s = s.replace(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g, (_, t, code) => put('<code>' + esc(code.replace(/^ ([\s\S]*) $/, '$1')) + '</code>'))
    s = s.replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_, alt, url) => safeHref(url)
      ? put('<img src="' + esc(url) + '" alt="' + esc(alt) + '" loading="lazy" referrerpolicy="no-referrer">') : put('<span class="faint">[그림' + (alt ? ': ' + esc(alt) : '') + ']</span>'))
    s = s.replace(/\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_, text, url) => safeHref(url)
      ? put('<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">') + text + put('</a>')
      : put('<span class="rel-link" title="' + esc(url) + '">') + text + put('</span>'))
    s = s.replace(/https?:\/\/[^\s<>"'`\u0000]*[^\s<>"'`\u0000.,;:!?)\]」』>]/g, (u) => put('<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(u) + '</a>'))
    s = esc(s)
    s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\w])__(?=\S)([\s\S]*?\S)__(?!\w)/g, '$1<strong>$2</strong>')
    s = s.replace(/(^|[^*\w])\*(?=[^\s*])([^*]*?[^\s*])\*(?!\*)/g, '$1<em>$2</em>')
    s = s.replace(/(^|[^_\w])_(?=[^\s_])([^_]*?[^\s_])_(?![_\w])/g, '$1<em>$2</em>')
    s = s.replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>')
    return s.replace(/\u0000(\d+)\u0000/g, (_, n) => keep[+n])
  }
  const RE_FENCE = /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)/
  const RE_LIST = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/
  const RE_TSEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/
  const indentOf = (l) => /^\s*/.exec(l)[0].length
  function isBlockStart(lines, i) {
    const l = lines[i]
    return RE_FENCE.test(l) || /^ {0,3}#{1,6}\s/.test(l) || /^ {0,3}>/.test(l) || RE_LIST.test(l) || /^ {0,3}([-*_])(\s*\1){2,}\s*$/.test(l) ||
      (l.includes('|') && i + 1 < lines.length && RE_TSEP.test(lines[i + 1]))
  }
  function cells(l) { return l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((x) => x.trim().replace(/\\\|/g, '|')) }
  function blocks(lines, codes) {
    let out = '', i = 0
    while (i < lines.length) {
      const line = lines[i]
      let m = RE_FENCE.exec(line)
      if (m) {
        const fence = m[1], lang = m[2].toLowerCase(), ind = indentOf(line), buf = []
        const close = new RegExp('^ {0,3}' + (fence[0] === '`' ? '`' : '~') + '{' + fence.length + ',}\\s*$')
        i++
        while (i < lines.length && !close.test(lines[i])) { buf.push(lines[i].slice(Math.min(ind, indentOf(lines[i])))); i++ }
        i++
        const code = buf.join('\n')
        if (lang === 'mermaid') { codes.push(code); out += '<div class="mmd" data-state="todo" data-i="' + (codes.length - 1) + '"></div>' }
        else out += '<pre><code' + (lang ? ' data-lang="' + esc(lang) + '"' : '') + '>' + esc(code) + '</code></pre>'
        continue
      }
      if (/^\s*$/.test(line)) { i++; continue }
      m = /^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line)
      if (m) { const n = m[1].length; out += '<h' + n + '>' + inline(m[2]) + '</h' + n + '>'; i++; continue }
      if (/^ {0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) { out += '<hr>'; i++; continue }
      if (/^ {0,3}>/.test(line)) {
        const buf = []
        while (i < lines.length && /^ {0,3}>/.test(lines[i])) { buf.push(lines[i].replace(/^ {0,3}> ?/, '')); i++ }
        out += '<blockquote>' + blocks(buf, codes) + '</blockquote>'
        continue
      }
      if (line.includes('|') && i + 1 < lines.length && RE_TSEP.test(lines[i + 1])) {
        const head = cells(line)
        const al = cells(lines[i + 1]).map((a) => (/^:-+:$/.test(a) ? ' style="text-align:center"' : /-:$/.test(a) ? ' style="text-align:right"' : ''))
        i += 2
        const rows = []
        while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) { rows.push(cells(lines[i])); i++ }
        out += '<div class="tbl"><table><thead><tr>' + head.map((h, k) => '<th' + (al[k] || '') + '>' + inline(h) + '</th>').join('') + '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + head.map((_, k) => '<td' + (al[k] || '') + '>' + inline(r[k] || '') + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'
        continue
      }
      if (RE_LIST.test(line)) { const r = list(lines, i, codes); out += r.html; i = r.next; continue }
      const buf = [line.trim()]
      i++
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !isBlockStart(lines, i)) { buf.push(lines[i].trim()); i++ }
      out += '<p>' + buf.map(inline).join('<br>') + '</p>'
    }
    return out
  }
  function list(lines, i, codes) {
    const first = RE_LIST.exec(lines[i])
    const base = first[1].length, ordered = /\d/.test(first[2])
    const start = ordered ? parseInt(first[2], 10) : 1
    let html = ordered ? '<ol' + (start !== 1 ? ' start="' + start + '"' : '') + '>' : '<ul>'
    while (i < lines.length) {
      const m = RE_LIST.exec(lines[i])
      if (!m || m[1].length !== base || /\d/.test(m[2]) !== ordered) break
      const contentIndent = m[1].length + m[2].length + 1
      const item = [m[3]]
      i++
      while (i < lines.length) {
        const l = lines[i]
        if (/^\s*$/.test(l)) {
          let j = i + 1
          while (j < lines.length && /^\s*$/.test(lines[j])) j++
          if (j < lines.length && indentOf(lines[j]) > base && !(RE_LIST.test(lines[j]) && indentOf(lines[j]) === base)) { item.push(''); i++; continue }
          break
        }
        const ind = indentOf(l)
        if (ind > base) { item.push(l.slice(Math.min(ind, contentIndent))); i++; continue }
        if (!isBlockStart(lines, i)) { item.push(l.trim()); i++; continue }
        break
      }
      let task = null
      const t = /^\[([ xX])\]\s+([\s\S]*)$/.exec(item[0])
      if (t) { task = t[1] !== ' '; item[0] = t[2] }
      let k = 0
      const para = []
      while (k < item.length && item[k] !== '' && !(k > 0 && isBlockStart(item, k))) { para.push(item[k].trim()); k++ }
      const inner = para.map(inline).join('<br>') + (k < item.length ? blocks(item.slice(k), codes) : '')
      html += task === null ? '<li>' + inner + '</li>' : '<li class="task"><input type="checkbox" disabled' + (task ? ' checked' : '') + ' aria-label="' + (task ? '끝남' : '안 끝남') + '">' + inner + '</li>'
      // 항목 사이 빈 줄: 다음이 같은 깊이의 항목이면 이어 간다
      let j = i
      while (j < lines.length && /^\s*$/.test(lines[j])) j++
      if (j > i && j < lines.length) { const n = RE_LIST.exec(lines[j]); if (n && n[1].length === base && /\d/.test(n[2]) === ordered) i = j }
    }
    return { html: html + (ordered ? '</ol>' : '</ul>'), next: i }
  }
  function mdBox(text, cls) {
    const codes = []
    const box = el('div', { class: cls })
    box.innerHTML = blocks(String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n'), codes)
    box.querySelectorAll('.mmd').forEach((n) => { n.__code = codes[+n.getAttribute('data-i')] })
    if (codes.length) setTimeout(() => drawMermaid(box), 0)
    return box
  }
  let mmdP = null, mmdQueue = Promise.resolve(), mmdN = 0, mmdTheme = ''
  function isDark() {
    const t = document.documentElement.getAttribute('data-theme')
    return t ? t === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)
  }
  function mermaidLib() {
    if (window.mermaid && window.mermaid.render) return Promise.resolve(window.mermaid)
    if (mmdP) return mmdP
    mmdP = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = MERMAID.src
      if (MERMAID.integrity) { s.integrity = MERMAID.integrity; s.crossOrigin = 'anonymous' }
      s.referrerPolicy = 'no-referrer'
      s.onload = () => (window.mermaid && window.mermaid.render ? resolve(window.mermaid) : reject(new Error('Mermaid 가 없어요')))
      s.onerror = () => { mmdP = null; s.remove(); reject(new Error('그림 도구(Mermaid)를 불러오지 못했어요 — 네트워크나 무결성 확인(SRI)이 막았습니다')) }
      document.head.appendChild(s)
    })
    return mmdP
  }
  function drawMermaid(root) {
    const nodes = Array.prototype.filter.call(root.querySelectorAll('.mmd'), (n) => n.getAttribute('data-state') === 'todo')
    if (!nodes.length) return
    nodes.forEach((n) => { n.setAttribute('data-state', 'wait'); n.classList.add('wait') })
    mermaidLib().then((m) => { nodes.forEach((n) => { mmdQueue = mmdQueue.then(() => drawOne(m, n)) }) },
      (err) => nodes.forEach((n) => mmdFallback(n, err.message)))
  }
  async function drawOne(m, n) {
    if (!n.isConnected) { n.setAttribute('data-state', 'todo'); return }
    const theme = isDark() ? 'dark' : 'default'
    if (mmdTheme !== theme) {
      m.initialize({ startOnLoad: false, securityLevel: 'strict', theme, fontFamily: 'system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif' })
      mmdTheme = theme
    }
    const id = 'cb-mmd-' + (++mmdN)
    try {
      const r = await m.render(id, n.__code || '')
      n.innerHTML = r.svg
      // 칸보다 넓은 그림은 맞춰 줄여 보이고(한눈에), 「크게 보기」로 원래 크기 · 옆으로 밀어 보기(긴 시퀀스의 작은 글씨)
      const svg = n.querySelector('svg')
      const natural = svg ? parseFloat(svg.style.maxWidth) || (svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal.width : 0) : 0
      const prev = n.previousElementSibling
      if (prev && prev.classList.contains('mmd-bar')) prev.remove()
      n.classList.remove('wide')
      if (natural && natural > n.clientWidth - 26) {
        const b = el('button', { type: 'button', class: 'mmd-zoom', 'aria-pressed': 'false', text: '크게 보기' })
        b.addEventListener('click', () => {
          const on = !n.classList.contains('wide')
          n.classList.toggle('wide', on)
          svg.style.width = on ? Math.round(natural) + 'px' : ''
          b.textContent = on ? '맞춰 보기' : '크게 보기'
          b.setAttribute('aria-pressed', String(on))
        })
        n.parentNode.insertBefore(el('div', { class: 'mmd-bar' }, [b]), n)
      }
      n.classList.remove('wait', 'bad')
      n.setAttribute('data-state', 'done')
      n.setAttribute('data-theme', theme)
    } catch (e) {
      mmdFallback(n, '그림 문법을 읽지 못했어요 — ' + String((e && (e.message || e.str)) || e).split('\n')[0].slice(0, 160))
    } finally {
      const junk = document.getElementById('d' + id) || document.getElementById(id)
      if (junk && !n.contains(junk)) junk.remove()
    }
  }
  function mmdFallback(n, msg) {
    n.classList.remove('wait'); n.classList.add('bad'); n.setAttribute('data-state', 'bad')
    clear(n)
    add(n, [el('p', { class: 'mmd-note', text: msg + ' — 그림 대신 원문을 보여 드려요.' }), el('pre', null, [el('code', { text: n.__code || '' })])])
  }
  function redrawMermaid() {
    const theme = isDark() ? 'dark' : 'default'
    document.querySelectorAll('.mmd[data-state="done"]').forEach((n) => { if (n.getAttribute('data-theme') !== theme) { n.setAttribute('data-state', 'todo'); drawMermaid(n.parentNode) } })
  }

  /* ── (v1.3) 역할 · 문서 승인 — 「역할」 탭(시트 주인이 고침)과 record.md 「## 승인」(수집기가 「변경」의 「승인」 칸으로 옮김) ── */
  const ROLES = ['po', 'uiux', 'architect']
  const ROLE_KO = { po: 'PO', uiux: 'UI/UX', architect: '아키텍트' }
  const APPR_DOCS = ['proposal', 'spec', 'design']
  const DOC_ROLES = { proposal: ['po'], spec: ['po', 'uiux'], design: ['architect'] }
  const DOC_GROUP = { proposal: 'PO', spec: '비즈니스', design: '아키텍트' }
  const DOC_GROUP_LONG = { proposal: 'PO', spec: '비즈니스 그룹(PO · UI/UX)', design: '아키텍트' }
  const PO_KINDS_ROLE = ['po'] // Accept · 보류 · 보류 풀기 · 버림
  const checkedCell = (v) => v === true || str(v).toUpperCase() === 'TRUE'
  // 「역할」 탭 2행부터(값 그대로): A 이메일 · B 이름(선택) · C po · D uiux · E architect(체크박스). 수집기 roles.parse_rows 와 같은 규칙
  function parseRoles(rows) {
    if (!Array.isArray(rows)) return null
    const out = {}
    rows.forEach((r) => {
      r = Array.isArray(r) ? r : []
      const email = str(r[0]).toLowerCase()
      const has = ROLES.filter((x, i) => checkedCell(r[2 + i]))
      if (email.indexOf('@') < 0 || !has.length) return
      const p = out[email] || (out[email] = { name: '', roles: [] })
      p.name = p.name || str(r[1]).replace(/\s+/g, ' ')
      p.roles = ROLES.filter((x) => p.roles.includes(x) || has.includes(x))
    })
    return out
  }
  const rolesOn = () => !!(S.roles && Object.keys(S.roles).length)
  function meEmail() { const me = S.me || (SRC && SRC.me && SRC.me()); return me && me.email ? String(me.email).trim().toLowerCase() : '' }
  // 내 역할 — null 이면 「역할」 탭이 없거나 비었음: 시트에 쓸 수 있는 사람 = 모든 역할(수집기의 owners.json 검사와 같은 뜻, 판단은 수집기가)
  function myRoles() { if (!rolesOn()) return null; const p = S.roles[meEmail()]; return p ? p.roles.slice() : [] }
  function can(need) { const mine = myRoles(); return mine === null || need.some((r) => mine.includes(r)) }
  const needText = (need) => need.map((r) => ROLE_KO[r] || r).join(' 또는 ')
  // 보낸 사람: 「역할」 탭 이름, 없으면 계정의 @ 앞(남의 메일 주소를 화면에 늘어놓지 않는다 — 전체 주소는 풍선 도움말에만)
  function whoName(who) { const p = S.roles && S.roles[str(who).toLowerCase()]; return (p && p.name) || str(who).split('@')[0] || '?' }
  // 승인: 스냅숏은 { 문서: { at, group, by } }, 시트 「승인」 칸은 한 줄에 「<문서> · <시각> · <그룹> · <이름>」(약속 v1.3)
  function parseApprovals(v) {
    const out = {}
    if (v && typeof v === 'object') {
      APPR_DOCS.forEach((d) => { const a = v[d]; if (a && typeof a === 'object') out[d] = { at: parseTime(a.at), atText: str(a.at), group: str(a.group) || DOC_GROUP[d], by: str(a.by) } })
      return out
    }
    str(v).split('\n').forEach((line) => {
      const p = line.split(' · ').map(str)
      if (p.length !== 4 || !APPR_DOCS.includes(p[0]) || out[p[0]]) return
      out[p[0]] = { at: parseTime(p[1]), atText: p[1], group: p[2], by: p[3] }
    })
    return out
  }
  function hasDoc(c, d) {
    const f = c.docsFlags
    if (f) return d === 'spec' ? !!(f.specs && f.specs.length) : !!f[d]
    const parts = c.docsText.split(/\s+·\s+/)
    return d === 'spec' ? parts.some((x) => x.indexOf('specs(') === 0) : parts.includes(d)
  }
  // approve · (v1.5) reject 줄의 글 첫 줄 = doc=<문서>(약속한 낱말). reject 는 둘째 줄부터 까닭
  function approveDoc(e) { const t = String(e.text || '').split('\n')[0].trim(); return t.indexOf('doc=') === 0 && APPR_DOCS.includes(t.slice(4)) ? t.slice(4) : '' }
  const rejectReason = (e) => String(e.text || '').split('\n').slice(1).join('\n').trim()
  /* (v1.5) 걸려 있는 거절: 스냅숏은 { 문서: { at, group, by, reason, fixedAt } }, 시트 「거절」 칸은 한 줄에
     「<문서> · <시각> · <그룹> · <이름> · [고침 <시각> · ]까닭: <까닭>」(까닭은 늘 맨 뒤 — 「 · 」가 들어 있어도 됨) */
  function parseRejections(v) {
    const out = {}
    const put = (d, o) => { out[d] = { at: parseTime(o.at), atText: str(o.at), group: str(o.group) || DOC_GROUP[d], by: str(o.by), reason: str(o.reason), fixedAt: parseTime(o.fixedAt) } }
    if (v && typeof v === 'object') { APPR_DOCS.forEach((d) => { if (v[d] && typeof v[d] === 'object') put(d, v[d]) }); return out }
    str(v).split('\n').forEach((line) => {
      const i = line.indexOf(' · 까닭: ')
      if (i < 0) return
      const p = line.slice(0, i).split(' · ').map(str)
      if (p.length < 4 || !APPR_DOCS.includes(p[0]) || out[p[0]]) return
      const fix = p.slice(4).find((x) => x.indexOf('고침 ') === 0)
      put(p[0], { at: p[1], group: p[2], by: p[3], reason: line.slice(i + ' · 까닭: '.length), fixedAt: fix ? fix.slice(3) : '' })
    })
    return out
  }
  // 승인 차례 — proposal → spec → design 가운데 아직 승인 안 된 첫 문서(수집기 textutil.turn_of 와 같음)
  const turnOf = (c) => APPR_DOCS.find((d) => !c.approvals[d]) || null
  const rejectedDocs = (c) => APPR_DOCS.filter((d) => c.rejections && c.rejections[d] && !c.approvals[d])
  // 시트 「정보」 약속 판이 v 이상인지(모르면 참 — 판단은 수집기가)
  function contractAtLeast(v) {
    const have = str(S.info.contract).split('.').map((x) => parseInt(x, 10)), want = v.split('.').map(Number)
    if (!isFinite(have[0])) return true
    return have[0] !== want[0] ? have[0] > want[0] : (have[1] || 0) >= want[1]
  }
  const canReject = () => contractAtLeast('1.5')
  // (v1.7) 누적 승인 — 뒤 문서를 승인하면 앞의 아직 승인 안 된 문서도 함께 승인된다(수집기 events._prev_docs). 시트 약속 판이
  // 1.7 보다 낮으면(옛 v1.5 · v1.6 수집기는 차례가 아닌 문서를 「거절: 아직 차례가 아님」으로 닫음) v1.5 처럼 차례인 문서만 연다.
  const cumulative = () => contractAtLeast('1.7')
  // 함께 승인될 앞 문서 — d 앞의 아직 승인 안 된 문서(차례대로)
  const prevDocs = (c, d) => APPR_DOCS.slice(0, APPR_DOCS.indexOf(d)).filter((x) => !c.approvals[x])
  // 문서 상태: done(승인) · pending(보낸 승인 · 거절 처리 중 — (v1.7) 뒤 문서 승인과 함께 승인될 앞 문서도) · missing(문서 없음) ·
  // locked(차례 아님 — v1.6 이하 시트) · later((v1.7) 차례 아님 — 승인하면 앞 문서도 함께) · rejected(거절됨 — 차례) · todo(차례)
  function apprState(c, d) {
    if (c.approvals[d]) return 'done'
    const busyEv = eventsOf(c.key).filter((e) => (e.kind === 'approve' || e.kind === 'reject') && busyStatus(evStatus(e)))
    if (busyEv.some((e) => approveDoc(e) === d)) return 'pending'
    if (!hasDoc(c, d)) return 'missing'
    const cum = cumulative()
    if (cum && busyEv.some((e) => e.kind === 'approve' && APPR_DOCS.indexOf(approveDoc(e)) > APPR_DOCS.indexOf(d))) return 'pending'
    if (turnOf(c) !== d) return cum ? 'later' : 'locked'
    return c.rejections && c.rejections[d] ? 'rejected' : 'todo'
  }
  // (v1.7) 뒤 문서(later)의 「승인」을 열 수 있는지 → { prev, why: null | [data-why, 까닭] }. 수집기와 같은 차례 — 앞 문서가 있는지 →
  // 그 역할(로그인한 사람). 앞 문서가 처리 중이면(보낸 승인 · 거절) 끝날 때까지 닫는다(거절 뒤에 곧바로 함께 승인되지 않게).
  function laterInfo(c, d) {
    const prev = prevDocs(c, d)
    const busy = prev.filter((x) => apprState(c, x) === 'pending')
    if (busy.length) return { prev, why: ['prev-pending', '앞 문서 ' + busy.join(' · ') + ' 처리를 기다려요 — 수집기가 1분 안에'] }
    const miss = prev.find((x) => !hasDoc(c, x))
    if (miss) return { prev, why: ['prev-missing', '앞 문서 ' + miss + ' 이 아직 없어요 — 작업자가 쓰면 열려요'] }
    const lack = prev.filter((x) => !can(DOC_ROLES[x]))
    if (lack.length) return { prev, why: ['prev-role', '앞 문서 ' + lack.map((x) => x + '(' + DOC_GROUP[x] + ')').join(' · ') + ' 승인이 먼저 — 그 역할이 없어요'] }
    return { prev, why: null }
  }
  const withText = (prev) => '앞 문서 ' + prev.join(' · ') + ' 도 함께 승인돼요'
  const APPR_MARK = { done: '✓', pending: '…', todo: '○', missing: '○', locked: '○', later: '○', rejected: '✕' }
  function apprTitle(c, d, s) {
    const a = c.approvals[d], r = c.rejections && c.rejections[d]
    return d + ' — ' + DOC_GROUP_LONG[d] + (s === 'done' ? ' 승인 · ' + (a.by || '?') + ' · ' + (isFinite(a.at) ? fmtFull(a.at) : a.atText)
      : s === 'pending' ? ' 보냄 — 수집기가 처리하는 중' : s === 'missing' ? ' — 아직 없는 문서'
        : s === 'rejected' ? ' 거절됨 · ' + (r.by || '?') + ' · ' + (isFinite(r.at) ? fmtFull(r.at) : r.atText) + ' · 까닭: ' + r.reason
          : s === 'locked' ? ' — 차례가 아님(' + turnOf(c) + ' 승인 뒤)' : s === 'later' ? ' 승인 전 — 승인하면 ' + withText(prevDocs(c, d)) : ' 승인 전')
  }
  function apprRow(c) {
    const out = []
    APPR_DOCS.forEach((d, i) => {
      const s = apprState(c, d)
      if (i) out.push(' → ')
      out.push(el('span', { class: 'appr-i ' + s, 'data-doc': d, 'data-state': s, title: apprTitle(c, d, s) }, d + ' ' + APPR_MARK[s] + ' ' + DOC_GROUP[d]))
    })
    return out
  }
  // 카드: 거절된 문서(「spec 거절됨 — 고치는 중」) · 계획 검토 change 는 세 문서 승인 줄 · 승인 없이 구현에 들어간 change 는 「proposal 승인 전」 ·
  // 계획 검토가 아닌 검수 대기 카드는 빠진 승인을 살짝만(아무것도 막지 않음 — design.md 「맡긴 판단」)
  function apprCard(c) {
    const out = []
    if (stageOf(c.stage).end) {
      const r = c.stage === '버림' && c.rejections && c.rejections.proposal
      return r ? el('span', { class: 'appr-note rej', 'data-appr': 'rejected', title: 'proposal 거절 · ' + (r.by || '?') + ' · 까닭: ' + r.reason, text: 'proposal 거절됨 · ' + cut(r.reason, 30) }) : null
    }
    rejectedDocs(c).forEach((d) => {
      const r = c.rejections[d]
      out.push(el('span', { class: 'pill rej', 'data-rej': d, 'data-fixed': isFinite(r.fixedAt) ? '1' : null, title: d + ' 거절 · ' + (r.by || '?') + ' · 까닭: ' + r.reason,
        text: d + ' 거절됨 — ' + (isFinite(r.fixedAt) ? '고침, 다시 승인 기다림' : '고치는 중') }))
    })
    if (c.planReview) out.push(el('span', { class: 'appr', 'data-appr': 'plan' }, apprRow(c)))
    else if (!c.approvals.proposal && !isReviewStage(c.stage)) {
      out.push(el('span', { class: 'appr-note', 'data-appr': 'pre', title: 'proposal 승인 없이 구현을 시작한 change 예요 — 승인하면 기록으로 남아요(막지는 않음)', text: 'proposal 승인 전' }))
    } else if (c.stage === '검수 대기') {
      const miss = APPR_DOCS.filter((d) => hasDoc(c, d) && apprState(c, d) !== 'done' && !(c.rejections && c.rejections[d]))
      if (miss.length) out.push(el('span', { class: 'appr-note', 'data-appr': 'note', title: '승인은 기록으로만 남아요 — 검수 · Accept 를 막지 않아요', text: miss.join(' · ') + ' 승인 전' }))
    }
    return out
  }
  function apprBox(c) {
    const box = el('div', { class: 'appr-box', 'data-appr-box': c.key })
    fillAppr(box, c)
    return box
  }
  function apprLead(c) {
    const all = APPR_DOCS.every((d) => c.approvals[d])
    if (stageOf(c.stage).end) return ['end', c.stage === '버림' && c.rejections.proposal ? 'proposal 이 거절돼 버림으로 갔어요. 되살리려면 채팅으로 말해 주세요.' : '끝난 change 예요 — 승인 · 거절을 더 받지 않아요.']
    if (c.planReview) return [all ? 'done' : 'wait', all ? '계획 승인 끝 — 세 문서가 모두 승인돼 구현을 시작했어요.'
      : cumulative() ? '계획 검토 — proposal(PO) → spec(비즈니스) → design(아키텍트) 차례예요. 뒤 문서를 승인하면 아직 승인 안 된 앞 문서도 함께 승인돼요(그 역할이 다 있을 때). 셋 다 승인되면 구현을 시작해요. 받아들이지 않으면 까닭을 적어 거절해요(차례인 문서만) — proposal 거절은 버림, spec · design 거절은 작업자에게 되돌려 고치게 해요.'
        : '계획 검토 — proposal(PO) → spec(비즈니스) → design(아키텍트) 차례로 하나씩 승인해요. 셋 다 승인되면 구현을 시작해요. 받아들이지 않으면 까닭을 적어 거절해요 — proposal 거절은 버림, spec · design 거절은 작업자에게 되돌려 고치게 해요.']
    if (!c.approvals.proposal) return ['none', isReviewStage(c.stage) ? 'proposal 을 승인하면 곧바로 구현을 시작해요(계획 검토가 아닌 change). 거절하면 버림으로 가요.'
      : '이 change 는 proposal 승인 전에 구현을 시작했어요(약속 v1.5 전에 만든 change). 승인하면 기록으로 남아요 — 막지는 않아요.']
    return ['none', (cumulative() ? '문서는 proposal → spec → design 차례예요 — 뒤 문서를 승인하면 앞 문서도 함께 승인되고, 거절은 차례인 문서만 해요.'
      : '문서는 proposal → spec → design 차례로만 승인 · 거절할 수 있어요.') + ' 승인은 record.md 「## 승인」에 이름과 시각으로 남고, 계획 검토가 아니라서 검수 · Accept 를 막지 않아요.']
  }
  function fillAppr(box, c) {
    clear(box)
    const lead = apprLead(c)
    box.appendChild(el('p', { class: 'appr-lead', 'data-plan': lead[0], text: lead[1] }))
    const end = stageOf(c.stage).end
    const sendable = canSend() && S.write !== false && !end
    const busy = S.sending[c.key] || ''
    const ul = el('ul', { class: 'appr-list' })
    APPR_DOCS.forEach((d) => {
      const s = apprState(c, d), a = c.approvals[d], r = c.rejections && c.rejections[d], need = DOC_ROLES[d]
      const turn = turnOf(c)
      const mine = sendable && can(need)
      const later = s === 'later' ? laterInfo(c, d) : null // (v1.7) 뒤 문서 — 앞 문서와 함께 승인
      let right = null
      if (sendable && (s === 'todo' || s === 'rejected' || s === 'locked' || s === 'later')) {
        if (!mine) right = el('span', { class: 'appr-why', 'data-why': 'role', text: needText(need) + ' 만' })
        else {
          const locked = s === 'locked', shut = locked || !!(later && later.why)
          const noRej = !canReject()
          right = el('span', { class: 'appr-btns' }, [
            el('button', { type: 'button', class: 'btn sm primary', 'data-appr-act': d, 'data-with': later && !later.why ? later.prev.join(' ') : null, disabled: !!busy || shut,
              title: locked ? turn + ' 승인 뒤에 열려요' : later ? (later.why ? later.why[1] : withText(later.prev)) : null,
              onclick: () => approveAct(c, d) }, busy === 'approve' ? '보내는 중…' : '승인'),
            el('button', { type: 'button', class: 'btn sm danger-line', 'data-appr-rej': d, disabled: !!busy || locked || !!later || noRej,
              title: locked ? turn + ' 승인 뒤에 열려요' : later ? '거절은 차례인 문서만 — ' + turn + ' 승인 뒤에 열려요' : noRej ? '수집기가 약속 v1.5 가 되면 거절할 수 있어요' : d === 'proposal' ? '까닭을 적어 거절 — 버림으로 가요' : '까닭을 적어 거절 — 작업자에게 되돌려요',
              onclick: () => rejectAct(c, d) }, busy === 'reject' ? '보내는 중…' : '거절'),
          ])
        }
      }
      const rejLine = r && !a ? el('span', { class: 'appr-rej', 'data-rej': d }, [
        el('b', { text: '거절됨' }), ' · 까닭: ', el('q', { text: r.reason || '(까닭 없음)' }), ' · ' + (r.by || '?') + ' · ',
        el('span', { title: r.atText, text: isFinite(r.at) ? fmtFull(r.at) : r.atText }),
        end ? null : el('span', { class: 'appr-fix', 'data-fixed': isFinite(r.fixedAt) ? '1' : '0', text: isFinite(r.fixedAt) ? ' — 고침 ' + fmtFull(r.fixedAt) + ', 다시 승인 기다림' : ' — 작업자가 고치는 중' }),
      ]) : null
      ul.appendChild(el('li', { 'data-doc': d, 'data-state': s }, [
        el('span', { class: 'appr-doc' }, [el('b', { class: 'mono', text: d }), el('span', { class: 'faint small', text: DOC_GROUP_LONG[d] })]),
        el('span', { class: 'appr-st ' + s }, [
          s === 'done' ? ['✓ 승인 · ', el('b', { text: a.by || '?' }), ' · ', el('span', { title: a.atText, text: isFinite(a.at) ? fmtFull(a.at) : a.atText })]
            : s === 'pending' ? '처리 중 — 수집기가 1분 안에 적어요' : s === 'missing' ? '아직 없는 문서'
              : s === 'locked' ? el('span', { 'data-why': 'order', text: '차례가 아니에요 — ' + turn + ' 승인 뒤에 열려요' })
                : s === 'later' ? (end ? '승인 안 됨' : !mine ? '승인 전 — 지금 차례는 ' + turn
                  : later.why ? el('span', { 'data-why': later.why[0], text: later.why[1] }) : el('span', { class: 'appr-with', 'data-why': 'with', text: withText(later.prev) }))
                  : s === 'rejected' ? null : end ? '승인 안 됨' : '승인 전 — 지금 차례',
          rejLine,
        ]),
        right,
      ]))
    })
    box.appendChild(ul)
    if (sendable && !canReject()) box.appendChild(el('p', { class: 'appr-why', 'data-why': 'contract', text: '거절은 수집기가 약속 v1.5 가 된 뒤에 보낼 수 있어요(지금 시트의 약속 판 ' + S.info.contract + ').' }))
    const m = S.actMsg[c.key]
    if (m && (m.kind === 'approve' || m.kind === 'reject')) box.appendChild(el('p', { class: 'act-msg' + (m.bad ? ' bad' : ''), role: 'status', text: m.text }))
  }
  function approveAct(c, d) {
    c = findChange(c.key) || c
    const s = apprState(c, d)
    const later = s === 'later' ? laterInfo(c, d) : null
    if (!can(DOC_ROLES[d]) || !(s === 'todo' || s === 'rejected' || (later && !later.why))) return
    const prev = later ? later.prev : [] // (v1.7) 함께 승인될 앞 문서
    const start = !c.planReview && (d === 'proposal' || prev.includes('proposal')) && isReviewStage(c.stage)
    const next = APPR_DOCS.find((x) => x !== d && !prev.includes(x) && !c.approvals[x])
    const note = prev.length ? '앞 문서 ' + prev.join(' · ') + ' 함께' : ''
    confirmBox({ title: d + ' 승인 — ' + DOC_GROUP_LONG[d] + (note ? ' · ' + note : ''), ok: '승인 보내기',
      body: [el('b', { text: c.key }), ' 의 ' + d + ' 문서를 ' + DOC_GROUP_LONG[d] + '(으)로 승인해요. ' +
        (prev.length ? '앞 문서 ' + prev.map((x) => x + '(' + DOC_GROUP[x] + ')').join(' · ') + ' 도 함께 승인돼요 — 수집기가 record.md 「## 승인」에 문서마다 같은 이름 · 시각으로 한 줄씩 남겨요'
          : '수집기가 record.md 「## 승인」에 이름과 시각을 한 줄로 남겨요') + '(메일 주소는 남기지 않음).' +
        (c.planReview ? (next ? ' 다음 차례는 ' + next + ' 이에요.' : ' 세 문서가 모두 승인돼 구현을 시작해요.') : start ? ' 승인하면 곧바로 구현을 시작해요.' : '')] })
      .then((r) => { if (r) send(c, 'approve', 'doc=' + d, note) })
  }
  // (v1.5) 거절 — 까닭 필수(빈 까닭은 보내지 못함). proposal 거절 = 버림(PR 닫기), spec · design 거절 = 작업자에게 되돌림
  function rejectAct(c, d) {
    c = findChange(c.key) || c
    const s = apprState(c, d)
    if (!can(DOC_ROLES[d]) || !canReject() || (s !== 'todo' && s !== 'rejected')) return
    const pr = c.pr && c.pr.number && c.pr.state === 'OPEN' ? c.pr : null
    confirmBox({ title: d + ' 거절 — ' + (d === 'proposal' ? '버림' : '작업자에게 되돌림'), ok: '거절 보내기', danger: d === 'proposal', required: true,
      input: '까닭(꼭 적어 주세요 — 작업자에게 그대로 전해져요)',
      warn: d === 'proposal' ? '버림으로 가요(PR 닫기) — ' + (pr ? 'PR #' + pr.number + ' 을 닫고 ' : '') + '이 change 는 「버림」 열로 가요. 브랜치 · 작업 트리는 남아요.' : null,
      body: [el('b', { text: c.key }), ' 의 ' + d + ' 문서를 ' + DOC_GROUP_LONG[d] + '(으)로 거절해요. ' + (d === 'proposal'
        ? '수집기가 record.md 「## 승인」에 거절 줄(까닭 · 이름 · 시각)을 남기고 버림으로 보내요.'
        : '수집기가 record.md 「## 승인」에 거절 줄을 남기고 까닭을 작업자에게 보내요. 작업자가 고친 뒤 다시 승인을 받아요 — change 는 버리지 않아요.')] })
      .then((r) => { if (r && r.text) send(c, 'reject', 'doc=' + d + '\n' + r.text) })
  }

  /* ── (v1.3) 접수 대기 — 「받은 사건」의 propose 줄에서 바로 만든다(약속 「새 요청」 끝의 규칙) ── */
  // propose 글(약속한 꼴): 첫 줄 review=plan|none · 빈 줄 · 요청 글 · (빈 줄 · 「첨부:」 · 「- <이름> <주소>」 줄들)
  // (v1.4) 글이 없어도 된다(review=none · 빈 줄 · 첨부:). 첨부 항목 앞의 약속 낱말 kind=audio|file|link · mime=<형식> · dur=<초>
  // — 수집기 events.parse_attachment 와 같은 모양. kind 가 없으면 드라이브 파일 주소는 file, 나머지는 link
  const AUTO = 'auto' // (v1.4) propose key — 저장소 미정(「알아서 정하기」)
  const ATT_KINDS = ['audio', 'file', 'link']
  const ATT_TOKEN = /^(kind|mime|dur)=(\S+)$/
  const MIME_RE = /^[a-z0-9][a-z0-9.+-]*\/[a-z0-9][a-z0-9.+-]*$/
  const DRIVE_FILE = /^https:\/\/drive\.google\.com\/file\/d\/[A-Za-z0-9_-]+/
  const ATT_NAME = { audio: '음성', file: '파일', link: '링크' }
  function parseAttLine(line) {
    const s = String(line || '').trim()
    if (s.indexOf('- ') !== 0) return null
    const body = s.slice(2).trim()
    const k = body.search(/\S+$/)
    const url = k >= 0 ? body.slice(k) : ''
    if (!/^https?:\/\//.test(url)) return null
    let rest = body.slice(0, k).trim()
    const meta = {}
    while (rest) {
      const m = /^(\S+)\s*([\s\S]*)$/.exec(rest)
      const t = ATT_TOKEN.exec(m[1])
      if (!t) break
      if (t[1] === 'kind' && ATT_KINDS.includes(t[2])) meta.kind = t[2]
      else if (t[1] === 'mime' && MIME_RE.test(t[2].toLowerCase())) meta.mime = t[2].toLowerCase()
      else if (t[1] === 'dur' && /^\d{1,6}$/.test(t[2])) meta.seconds = +t[2]
      rest = m[2].trim()
    }
    const kind = meta.kind || (DRIVE_FILE.test(url) ? 'file' : 'link')
    return { name: rest || ATT_NAME[kind], url, kind, mime: meta.mime || '', seconds: meta.seconds == null ? null : meta.seconds }
  }
  function parseProposeText(t) {
    let lines = String(t || '').replace(/\r\n?/g, '\n').split('\n')
    let review = false
    const first = (lines[0] || '').trim()
    if (first === 'review=plan' || first === 'review=none') {
      review = first === 'review=plan'
      lines = lines.slice(1)
      if (lines.length && !lines[0].trim()) lines = lines.slice(1)
    }
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop()
    let att = []
    const i = lines.map((l) => l.trim()).lastIndexOf('첨부:')
    if (i >= 0 && i + 1 < lines.length && (i === 0 || !lines[i - 1].trim())) {
      const items = lines.slice(i + 1).map(parseAttLine)
      if (items.every(Boolean)) { att = items; lines = lines.slice(0, i) }
    }
    return { review, text: lines.join('\n').trim(), att }
  }
  const fmtDur = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + p2(s % 60) }
  // 처리 결과 「change 만듦 — <key> · <key>」(수집기가 쓰는 글 그대로 — v1.4 key 여럿은 「 · 」)
  function madeKeys(result) {
    const m = /^change 만듦 — (.+)$/.exec(str(result))
    return m ? m[1].split(/\s+·\s+/).map(str).filter((k) => /^[^/\s]+\/[^/\s]+$/.test(k)) : null
  }
  function pendingReqs() {
    const keys = {}
    S.changes.forEach((c) => { keys[c.key] = 1 })
    const out = []
    S.events.concat(S.localEv).forEach((e) => {
      if (e.kind !== 'propose') return
      const st = evStatus(e)
      const made = madeKeys(e.result)
      if (made && made.length) { if (!made.every((k) => keys[k])) out.push({ e, state: 'made', keys: made }); return }
      if (st === 'pending') { out.push({ e, state: 'wait' }); return }
      if (e.result.indexOf('접수') === 0) { out.push({ e, state: 'received' }); return }
      if (st === 'bad') { const t = isFinite(e.doneAt) ? e.doneAt : e.at; if (isFinite(t) && Date.now() - t < EV_SHOW_MS) out.push({ e, state: 'bad' }) }
    })
    // 새것 먼저 — 같은 초에 보낸 줄은 나중에 덧붙인 것(시트 아래 · 방금 보낸 것)이 먼저
    out.forEach((x, i) => { x.i = i })
    return out.sort((a, b) => (b.e.at || 0) - (a.e.at || 0) || b.i - a.i)
  }
  function voicePill(a) {
    const dur = a.seconds != null ? fmtDur(a.seconds) : '음성'
    const t = '음성 요청' + (a.seconds != null ? ' · ' + fmtDur(a.seconds) : '') + ' — 드라이브에서 열기(회사 계정) · ' + a.name
    return safeHref(a.url)
      ? el('a', { class: 'pill voice', href: a.url, target: '_blank', rel: 'noopener', 'data-voice': a.seconds == null ? '' : a.seconds, title: t, 'aria-label': t }, [el('span', { 'aria-hidden': 'true', text: '🎙' }), ' ' + dur])
      : el('span', { class: 'pill voice', 'data-voice': a.seconds == null ? '' : a.seconds, title: t }, [el('span', { 'aria-hidden': 'true', text: '🎙' }), ' ' + dur])
  }
  function renderReqs() {
    const host = $('reqs')
    if (!host) return
    const items = S.readOk ? pendingReqs() : []
    host.hidden = !items.length
    $('reqsCount').textContent = String(items.length)
    const ul = clear($('reqsList'))
    items.forEach((it) => {
      const e = it.e, p = parseProposeText(e.text), auto = e.key === AUTO
      const voices = p.att.filter((a) => a.kind === 'audio'), others = p.att.filter((a) => a.kind !== 'audio')
      const label = it.state === 'wait' ? '처리 중 · 새 요청' : it.state === 'made' ? 'change 만듦' + (it.keys.length > 1 ? ' ' + it.keys.length + '개' : '') : e.result
      const sub = it.state === 'wait' ? '수집기가 1분 안에 받아요'
        : it.state === 'received' ? (auto ? '작업자가 내용을 보고' + (voices.length ? '(음성은 받아써서)' : '') + ' 저장소를 정하는 중이에요' : '작업자가 change 로 만드는 중이에요')
          : it.state === 'made' ? '곧 보드에 보여요' : '처리된 지 하루 동안 보여요'
      const repoPill = auto
        ? el('span', { class: 'pill auto', 'data-auto': '1', title: '저장소를 고르지 않은 요청 — 작업자가 내용을 보고 정해요(여러 저장소면 change 여럿)', text: it.state === 'wait' || it.state === 'received' ? '저장소: 알아서(배분 중)' : '저장소: 알아서' })
        : el('span', { class: 'pill', title: '저장소', text: e.key })
      ul.appendChild(el('li', { class: 'rq', 'data-rq': it.state, 'data-repo': e.key }, [
        el('div', { class: 'rq-top' }, [
          repoPill,
          el('span', { class: 'pill ev ' + (it.state === 'bad' ? 'bad' : it.state === 'made' ? 'good' : 'wait'), 'data-ev': it.state, title: evTitle(e), text: cut(label, 34) }),
          p.review ? el('span', { class: 'pill plan', 'data-review': 'plan', title: '스펙 · 설계를 먼저 검토하고 구현', text: '계획 먼저' }) : null,
          voices.map(voicePill),
          others.length ? el('span', { class: 'pill', 'data-att': others.length, title: others.map((a) => a.name).join(', '), text: '첨부 ' + others.length }) : null,
        ]),
        it.state === 'made' ? el('p', { class: 'rq-keys' }, it.keys.map((k) => {
          const c = findChange(k)
          return c ? el('button', { type: 'button', class: 'pill key on', 'data-made-key': k, title: '보드에 있음 — 눌러서 자세히 보기', onclick: (ev) => openDetail(k, ev.currentTarget) }, k + ' ✓')
            : el('span', { class: 'pill key', 'data-made-key': k, title: '만든 change — 수집기가 다음 회차에 보드에 올려요', text: k })
        })) : null,
        p.text ? el('p', { class: 'rq-text', text: p.text })
          : el('p', { class: 'rq-text faint', 'data-voice-only': voices.length ? '1' : null, text: voices.length ? '(음성으로 보낸 요청 — 글 없음)' : '(글 없음)' }),
        el('p', { class: 'rq-meta' }, [el('span', { title: e.who, text: whoName(e.who) }), ' · ', el('span', { 'data-t': isFinite(e.at) ? e.at : null, title: fmtFull(e.at) }, rel(e.at)), ' · ' + sub]),
      ]))
    })
  }

  /* ── (v1.3) 새 요청(서랍) — 「받은 사건」에 propose 한 줄. 파일은 보내는 사람의 드라이브에 올려 첨부 줄로 ──
     (v1.4) 저장소는 기본 「알아서 정하기」(key auto) · 그 자리에서 음성 녹음(보낼 때 드라이브에) · 글 · 음성 · 파일 · 링크 가운데 하나만 있어도 보냄 */
  const NR = { open: false, opener: null, files: [], sending: false, seq: 0, failed: false, voice: null, loaded: false }
  const DRAFT_KEY = 'change-board-new-draft'
  const UP = (SRC && SRC.UPLOAD) || { MAX_FILES: 20, MAX_BYTES: 5 * 1024 * 1024 * 1024, FOLDER: 'change 보드 첨부' }
  const cleanName = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim()
  function repoOptions() {
    if (S.info.repos && S.info.repos.length) return S.info.repos.filter((r) => r.short !== AUTO).map((r) => ({ short: r.short, repo: r.repo }))
    const seen = {}
    S.changes.forEach((c) => { if (c.repoShort && c.repoShort !== AUTO && !(c.repoShort in seen)) seen[c.repoShort] = c.repo && c.repo !== c.repoShort ? c.repo : '' })
    return Object.keys(seen).sort().map((k) => ({ short: k, repo: seen[k] }))
  }
  function newWhy() {
    if (!canSend()) return S.preview ? '미리 보기에서는 보내지 않아요' : '이 화면에서는 보낼 수 없어요'
    if (S.write === false) return '시트 「받은 사건」에 쓸 수 있는 사람만 보낼 수 있어요'
    if (!can(ROLES)) return '역할이 있는 사람(PO · UI/UX · 아키텍트)만 보낼 수 있어요 — 역할은 시트 주인이 「역할」 탭에 넣어요'
    return ''
  }
  function updateNewBtn() {
    const b = $('newReqBtn')
    if (!b) return
    b.hidden = !S.readOk || S.preview || !(SRC && SRC.send)
    const why = newWhy()
    b.disabled = !!why
    b.title = why || '새 요청 — 글 · 음성 · 첨부를 시트 「받은 사건」에 한 줄로 보내요(저장소는 알아서 정해도 돼요)'
    b.setAttribute('data-why', why ? (S.write === false ? 'write' : 'role') : '')
    if (NR.open) fillNewFoot()
  }
  function fillNewRepos() {
    const sel = $('nrRepo'), keep = sel.value
    const opts = repoOptions()
    clear(sel).appendChild(el('option', { value: AUTO }, '알아서 정하기 — 작업자가 내용을 보고 정해요'))
    opts.forEach((o) => sel.appendChild(el('option', { value: o.short }, o.repo ? o.short + ' — ' + o.repo : o.short)))
    sel.value = opts.some((o) => o.short === keep) ? keep : AUTO
  }
  function loadDraft() {
    let d = {}
    try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') || {} } catch (e) { d = {} }
    // 저장소는 이 페이지에서 처음 열 때만 쓰던 것으로(기본 「알아서 정하기」)
    if (!NR.loaded && d.repo && repoOptions().some((o) => o.short === d.repo)) $('nrRepo').value = d.repo
    NR.loaded = true
    if (!$('nrText').value && d.text) $('nrText').value = String(d.text)
    if (!$('nrLinks').value && d.links) $('nrLinks').value = String(d.links)
    if (d.review === true) $('nrReview').checked = true
  }
  function saveDraft() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ repo: $('nrRepo').value, text: $('nrText').value, review: $('nrReview').checked, links: $('nrLinks').value })) } catch (e) { /* 없음 */ }
  }
  function openNew(opener) {
    if (newWhy() || NR.open) return
    NR.open = true
    NR.opener = opener || null
    $('toast').hidden = true
    fillNewRepos()
    loadDraft()
    renderNrFiles()
    renderVoice()
    nrMsg('')
    $('newDrawer').hidden = false
    document.body.style.overflow = 'hidden'
    fillNewFoot()
    setTimeout(() => { $('nrText').focus() }, 30)
  }
  function closeNew() {
    if (!NR.open) return
    // 녹음 중이면 멈추고 그 녹음은 남긴다(다시 열면 그대로) · 마이크를 묻는 중이면 그만둔다
    if (VO.rec && VO.rec.recorder) stopVoice()
    else if (VO.rec) { VO.rec = null; renderVoice() }
    NR.open = false
    saveDraft()
    clearTimeout(pasteT); $('nrPasted').textContent = ''
    $('newDrawer').hidden = true
    document.body.classList.remove('dragging')
    document.body.style.overflow = S.open ? 'hidden' : ''
    const a = $('nrAudio')
    if (a && !a.paused) { try { a.pause() } catch (e) { /* 없음 */ } }
    const back = NR.opener && NR.opener.isConnected ? NR.opener : $('newReqBtn')
    if (back && !back.hidden) back.focus()
  }
  function fmtSize(n) { return n < 1024 ? n + 'B' : n < 1048576 ? Math.round(n / 1024) + 'KB' : n < 1073741824 ? (n / 1048576).toFixed(1) + 'MB' : (n / 1073741824).toFixed(1) + 'GB' }
  // 첨부에 넣는다(고르기 · 끌어다 놓기 · 붙여 넣기). 넣은 것과 한도 때문에 빠진 수를 돌려준다
  function addFiles(list, opt) {
    const r = { added: [], over: 0 }
    if (!NR.open || NR.sending) return r
    const pasted = !!(opt && opt.pasted), now = Date.now()
    Array.prototype.forEach.call(list || [], (f0) => {
      if (NR.files.length >= UP.MAX_FILES) { r.over++; return }
      const f = pasted ? pastedFile(f0, now) : f0
      const big = (f.size || 0) > UP.MAX_BYTES
      const it = { id: ++NR.seq, file: f, name: cleanName(f.name) || '파일', size: f.size || 0, mime: f.type || '', state: big ? 'bad' : 'ready', big, sent: 0, url: '', err: big ? '5GB 가 넘는 파일은 올릴 수 없어요' : '', shareError: '', pasted, fresh: pasted }
      NR.files.push(it)
      r.added.push(it)
    })
    renderNrFiles()
    r.added.forEach((it) => { it.fresh = false }) // 막 붙여 넣은 줄은 한 번만 반짝인다
    fillNewFoot()
    if (r.over) nrMsg('파일은 한 번에 ' + UP.MAX_FILES + '개까지예요 — ' + r.over + '개는 넣지 않았어요.', true)
    return r
  }

  /* ── (2026-12-06) 붙여 넣기 — 서랍이 열려 있을 때 클립보드에 그림(파일)이 있으면 첨부에 바로 넣는다 ──
     브라우저는 화면 캡처를 대개 「image.png」로 준다 → 「붙여 넣은 그림 21-05-09.png」(한국 시각)로, 이미 있는 이름이면 「(2)」를 붙인다.
     Finder 등에서 복사한 파일은 제 이름 그대로 둔다. 글이 함께 있으면(웹 · 문서에서 복사) 글은 평소대로 칸에 들어가게 둔다. */
  const PASTE_EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'image/avif': 'avif', 'image/bmp': 'bmp', 'image/tiff': 'tiff', 'image/heic': 'heic', 'image/heif': 'heif', 'image/svg+xml': 'svg' }
  const isImage = (type) => /^image\//i.test(String(type || ''))
  function pasteName(f, ms) {
    const name = cleanName(f.name), type = String(f.type || '').toLowerCase()
    if (name && !/^image\.[a-z0-9]+$/i.test(name)) return name
    const ext = ((/\.([a-z0-9]+)$/i.exec(name) || [])[1] || PASTE_EXT[type] || (type.split('/')[1] || '').replace(/[^a-z0-9]/g, '') || 'png').toLowerCase()
    const k = kst(ms)
    return (isImage(type) || !type ? '붙여 넣은 그림 ' : '붙여 넣은 파일 ') + p2(k.getUTCHours()) + '-' + p2(k.getUTCMinutes()) + '-' + p2(k.getUTCSeconds()) + '.' + ext
  }
  function uniqueName(name) {
    const taken = (n) => NR.files.some((x) => x.name === n)
    if (!taken(name)) return name
    const m = /^(.*?)(\.[^.\s]{1,8})?$/.exec(name)
    for (let i = 2; ; i++) { const n = m[1] + ' (' + i + ')' + (m[2] || ''); if (!taken(n)) return n }
  }
  // 드라이브에 올라가는 이름도 같게 — 이름이 바뀌면 같은 바이트로 새 File 을 만든다
  function pastedFile(f, ms) {
    const name = uniqueName(pasteName(f, ms))
    if (name === f.name) return f
    try { return new File([f], name, { type: f.type || '', lastModified: f.lastModified || ms }) } catch (e) { return f }
  }
  function clipFiles(cd) {
    const out = []
    Array.prototype.forEach.call(cd.items || [], (it) => { if (it && it.kind === 'file') { const f = it.getAsFile(); if (f) out.push(f) } })
    if (!out.length) Array.prototype.forEach.call(cd.files || [], (f) => out.push(f)) // items 가 없는 브라우저(같은 파일을 두 번 넣지 않게 한쪽만)
    return out
  }
  let pasteT = null
  function pasteNote(r) {
    const n = $('nrPasted')
    const img = r.added.filter((f) => isImage(f.mime)).length, other = r.added.length - img
    const parts = []
    if (img) parts.push('그림 ' + img + '장')
    if (other) parts.push('파일 ' + other + '개')
    const said = [parts.length ? parts.join(' · ') + (other ? '를' : '을') + ' 첨부했어요.' : '',
      r.over ? '파일은 한 번에 ' + UP.MAX_FILES + '개까지예요 — ' + r.over + '개는 넣지 않았어요.' : ''].filter(Boolean).join(' ')
    clearTimeout(pasteT)
    // 같은 글이 이어져도 화면 읽기 프로그램이 다시 읽도록 한 번 비운 뒤 쓴다
    n.textContent = ''
    n.className = 'nr-pasted' + (r.over ? ' bad' : '')
    n.setAttribute('data-n', String(r.added.length))
    pasteT = setTimeout(() => {
      n.textContent = said
      pasteT = setTimeout(() => { n.textContent = '' }, r.over ? 10000 : 6000)
    }, 30)
  }
  function onPaste(e) {
    if (!NR.open || NR.sending) return
    const cd = e.clipboardData
    if (!cd) return
    // 서랍 안(글 칸 · 링크 칸 · 단추 등)이나 아무 데도 고르지 않은 화면에서 붙여 넣은 것만
    const t = e.target
    if (t && t.nodeType === 1 && t !== document.body && t !== document.documentElement && !$('newDrawer').contains(t)) return
    const files = clipFiles(cd)
    if (!files.length) return
    // 글이 없거나 붙여 넣은 파일 이름뿐이면(Finder 에서 파일 복사) 글 칸에 넣지 않는다. 글이 있으면 그대로 들어가게 둔다
    const names = files.map((f) => f.name)
    const text = String(cd.getData('text/plain') || '').trim()
    const onlyNames = !text || text.split(/\r?\n/).every((s) => { const x = s.trim(); return !x || names.indexOf(x) >= 0 || names.indexOf(x.split('/').pop()) >= 0 })
    if (onlyNames) e.preventDefault()
    pasteNote(addFiles(files, { pasted: true }))
  }
  function upState(f) {
    const pct = f.size ? Math.floor((f.sent / f.size) * 100) : 0
    return f.state === 'up' ? '올리는 중 ' + pct + '%' : f.state === 'done' ? '올림 ✓' + (f.shareError ? ' · 회사 읽기 권한을 못 줌(나만 열림)' : '')
      : f.state === 'bad' ? '못 올림 — ' + f.err : '보낼 때 드라이브에 올려요'
  }
  function renderNrFiles() {
    const ul = clear($('nrFiles'))
    ul.hidden = !NR.files.length
    NR.files.forEach((f) => {
      const st = upState(f)
      ul.appendChild(el('li', { 'data-file': f.name, 'data-state': f.state, 'data-pasted': f.pasted ? '1' : null, class: f.fresh ? 'fresh' : null }, [
        el('span', { class: 'nr-fname', text: f.name, title: f.name }),
        el('span', { class: 'nr-fsize faint', text: fmtSize(f.size) }),
        el('span', { class: 'nr-fst ' + f.state, text: st, title: st }),
        el('button', { type: 'button', class: 'nr-x', 'aria-label': f.name + ' 빼기', title: '빼기', disabled: NR.sending,
          onclick: () => { NR.files = NR.files.filter((x) => x.id !== f.id); if (!nrFailed().length) NR.failed = false; renderNrFiles(); fillNewFoot() } }, '×'),
      ]))
    })
  }

  /* ── (v1.4) 음성 — 서랍에서 바로 녹음(MediaRecorder). 보낼 때 파일과 같은 길로 드라이브에 올려 첨부 줄(kind=audio)로 ── */
  const VOICE_MAX_SEC = Number(window.CB_VOICE_MAX_SEC) || 600 // 10분까지 — 끝나기 1분 전에 알린다
  const VOICE_WARN_SEC = 60
  // 고르는 차례: webm(opus — 크롬 · 엣지 · 파이어폭스) → mp4(사파리 · 아이폰) → 브라우저가 고른 것
  const VOICE_TYPES = [['audio/webm;codecs=opus', 'audio/webm', 'webm'], ['audio/mp4', 'audio/mp4', 'm4a'], ['audio/webm', 'audio/webm', 'webm'], ['audio/ogg;codecs=opus', 'audio/ogg', 'ogg']]
  const VO = { rec: null } // 녹음 중: { asking } → { recorder, stream, chunks, t0, type, timer, warned }
  function pickVoiceType() {
    const MR = window.MediaRecorder
    for (const t of VOICE_TYPES) { try { if (MR && MR.isTypeSupported && MR.isTypeSupported(t[0])) return { want: t[0], mime: t[1], ext: t[2] } } catch (e) { /* 없음 */ } }
    return { want: '', mime: '', ext: '' }
  }
  function typeOf(mimeType) {
    const m = String(mimeType || '').toLowerCase().split(';')[0].trim()
    if (/mp4|aac|m4a/.test(m)) return { mime: 'audio/mp4', ext: 'm4a' }
    if (/ogg/.test(m)) return { mime: 'audio/ogg', ext: 'ogg' }
    return { mime: 'audio/webm', ext: 'webm' }
  }
  // 파일 이름 = 녹음을 시작한 한국 시각: 「음성 요청 2026-12-06 13-05.webm」
  function voiceName(ms, ext) {
    const k = kst(ms)
    return '음성 요청 ' + k.getUTCFullYear() + '-' + p2(k.getUTCMonth() + 1) + '-' + p2(k.getUTCDate()) + ' ' + p2(k.getUTCHours()) + '-' + p2(k.getUTCMinutes()) + '.' + ext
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
  function voiceMsg(text, kind) {
    const m = $('nrVMsg')
    if (!m) return
    m.textContent = text || ''
    m.className = 'nr-vmsg' + (kind === true ? ' bad' : kind ? ' ' + kind : '')
  }
  function startVoice() {
    if (!NR.open || NR.sending || VO.rec) return
    const md = navigator.mediaDevices
    if (!(md && md.getUserMedia) || !window.MediaRecorder) {
      voiceMsg('이 브라우저에서는 바로 녹음할 수 없어요 — 녹음 앱으로 녹음한 파일을 아래 「파일 고르기」로 넣어 주세요.', true)
      return
    }
    const asked = { asking: true }
    VO.rec = asked
    voiceMsg('마이크를 쓰도록 허락해 주세요 — 브라우저가 묻는 창에서 「허용」을 누르면 바로 녹음이 시작돼요.')
    renderVoice(); fillNewFoot()
    Promise.resolve().then(() => md.getUserMedia({ audio: true })).then((stream) => {
      if (VO.rec !== asked || !NR.open) { stream.getTracks().forEach((t) => { try { t.stop() } catch (e) { /* 없음 */ } }); return }
      const ty = pickVoiceType()
      let recorder
      try { recorder = ty.want ? new MediaRecorder(stream, { mimeType: ty.want }) : new MediaRecorder(stream) } catch (e) { stream.getTracks().forEach((t) => t.stop()); throw e }
      const r = { recorder, stream, chunks: [], t0: Date.now(), type: ty, timer: null, warned: false }
      VO.rec = r
      recorder.ondataavailable = (e) => { if (e.data && e.data.size) r.chunks.push(e.data) }
      recorder.onstop = () => finishVoice(r)
      recorder.onerror = (e) => { voiceMsg('녹음이 끊겼어요 — ' + ((e && e.error && e.error.message) || '알 수 없는 까닭') + '. 녹음된 데까지 남겼어요.', true); stopVoice() }
      recorder.start(1000)
      r.timer = setInterval(() => voiceTick(r), 250)
      voiceMsg('녹음 중이에요 — 다 말했으면 「멈추기」를 눌러 주세요. ' + fmtDur(VOICE_MAX_SEC) + '까지 녹음돼요.')
      renderVoice(); fillNewFoot()
    }).catch((err) => {
      if (VO.rec === asked) VO.rec = null
      voiceMsg(micError(err), true)
      renderVoice(); fillNewFoot()
    })
  }
  function voiceTick(r) {
    if (VO.rec !== r) return
    const s = (Date.now() - r.t0) / 1000
    if (s >= VOICE_MAX_SEC) { r.capped = true; stopVoice(); return }
    if (!r.warned && s >= VOICE_MAX_SEC - VOICE_WARN_SEC) {
      r.warned = true
      $('nrVoice').setAttribute('data-warn', '1')
      voiceMsg('1분 남았어요 — ' + fmtDur(VOICE_MAX_SEC) + '이 되면 녹음이 저절로 멈춰요.', 'warn')
    }
    const t = $('nrVTime')
    if (t) t.textContent = fmtDur(s)
  }
  function stopVoice() {
    const r = VO.rec
    if (!r || !r.recorder) return
    clearInterval(r.timer)
    r.t1 = Math.min(Date.now(), r.t0 + VOICE_MAX_SEC * 1000)
    try { if (r.recorder.state !== 'inactive') r.recorder.stop(); else finishVoice(r) } catch (e) { finishVoice(r) }
  }
  function finishVoice(r) {
    if (r.done) return
    r.done = true
    clearInterval(r.timer)
    try { r.stream.getTracks().forEach((t) => t.stop()) } catch (e) { /* 없음 */ }
    if (VO.rec === r) VO.rec = null
    const ty = r.type.mime ? r.type : typeOf(r.recorder.mimeType)
    const blob = new Blob(r.chunks, { type: ty.mime })
    if (!blob.size) { voiceMsg('녹음된 소리가 없어요 — 다시 눌러 녹음해 주세요.', true); renderVoice(); fillNewFoot(); return }
    dropVoice() // (다시 녹음 — 앞 녹음을 이것으로 바꾼다)
    const seconds = Math.max(1, Math.round(((r.t1 || Date.now()) - r.t0) / 1000))
    NR.voice = { blob, url: URL.createObjectURL(blob), name: voiceName(r.t0, ty.ext), mime: ty.mime, seconds, size: blob.size, state: 'ready', sent: 0, driveUrl: '', err: '', shareError: '' }
    if (!nrFailed().length) NR.failed = false
    voiceMsg(r.capped ? fmtDur(VOICE_MAX_SEC) + '이 되어 녹음을 멈췄어요 — 들어 보고 보내 주세요.' : '녹음했어요 — 들어 보고 보내거나, 다시 녹음할 수 있어요.')
    renderVoice(); fillNewFoot()
  }
  function dropVoice() {
    if (NR.voice && NR.voice.url) { try { URL.revokeObjectURL(NR.voice.url) } catch (e) { /* 없음 */ } }
    NR.voice = null
  }
  function deleteVoice() {
    if (NR.sending || VO.rec) return
    dropVoice()
    if (!nrFailed().length) NR.failed = false
    voiceMsg('녹음을 지웠어요.')
    renderVoice(); fillNewFoot()
    $('nrRec').focus()
  }
  function renderVoice() {
    const host = $('nrVoice')
    if (!host) return
    const v = NR.voice, r = VO.rec
    const st = r ? (r.asking ? 'asking' : 'recording') : v ? v.state : 'idle'
    host.setAttribute('data-state', st)
    if (!r) host.removeAttribute('data-warn')
    const rec = $('nrRec')
    rec.disabled = NR.sending || st === 'asking'
    rec.setAttribute('data-rec', st === 'recording' ? 'stop' : 'start')
    clear(rec)
    if (st === 'recording') add(rec, [el('span', { class: 'nr-dot', 'aria-hidden': 'true' }), '멈추기'])
    else add(rec, [svgIcon('M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3', 'nr-mic'), st === 'asking' ? '마이크 묻는 중…' : v ? '다시 녹음' : '녹음'])
    rec.setAttribute('aria-label', st === 'recording' ? '녹음 멈추기' : v ? '다시 녹음 — 지금 녹음을 새 녹음으로 바꿔요' : '녹음 시작')
    const time = $('nrVTime')
    time.hidden = !(st === 'recording' || v)
    if (st === 'recording') time.textContent = fmtDur((Date.now() - r.t0) / 1000)
    else if (v) time.textContent = fmtDur(v.seconds)
    $('nrVMax').hidden = st !== 'recording'
    $('nrVMax').textContent = '/ ' + fmtDur(VOICE_MAX_SEC)
    const del = $('nrVDel')
    del.hidden = !v || !!r
    del.disabled = NR.sending
    const info = $('nrVInfo')
    info.hidden = !v || !!r
    if (v && !r) {
      // (까닭은 아래 알림 줄에 — 여기는 짧게)
      const up = v.state === 'bad' ? '못 올림' : upState({ state: v.state, sent: v.sent, size: v.size, err: v.err, shareError: v.shareError })
      clear(info)
      add(info, [el('span', { class: 'nr-fname', text: v.name, title: v.name }),
        el('span', { class: 'nr-vmeta' }, [el('span', { class: 'faint', text: fmtSize(v.size) }), el('span', { class: 'nr-fst ' + v.state, 'data-vstate': v.state, text: up, title: v.state === 'bad' ? v.err : up })])])
    }
    const a = $('nrAudio')
    const show = !!v && !r
    a.hidden = !show
    if (show && a.getAttribute('data-url') !== v.url) { a.src = v.url; a.setAttribute('data-url', v.url) }
    if (!v && a.getAttribute('data-url')) { try { a.pause() } catch (e) { /* 없음 */ } a.removeAttribute('src'); a.removeAttribute('data-url'); try { a.load() } catch (e) { /* 없음 */ } }
  }

  // 붙여 넣은 링크: 한 줄에 하나 — 「이름 주소」 · 「주소 이름」 · 주소만(이름은 「링크」). 주소 = http(s) 로 시작하는 마지막 낱말
  function parseLinks(t) {
    const links = [], bad = []
    String(t || '').split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const words = l.replace(/^[-*•]\s+/, '').split(/\s+/)
      const k = words.map((w) => /^https?:\/\/\S+$/.test(w)).lastIndexOf(true)
      if (k < 0) { bad.push(l); return }
      links.push({ name: cleanName(words.filter((_, j) => j !== k).join(' ')) || '링크', url: words[k], kind: 'link' })
    })
    return { links, bad }
  }
  // 첨부 한 줄: (v1.4) 음성 · 올린 파일은 앞에 kind= · mime= · (음성) dur= 낱말. 링크는 「- <이름> <주소>」 그대로
  function attLine(a) {
    const toks = []
    if (a.kind === 'audio' || a.kind === 'file') toks.push('kind=' + a.kind)
    const mime = String(a.mime || '').toLowerCase().split(';')[0].trim()
    if (a.kind !== 'link' && MIME_RE.test(mime)) toks.push('mime=' + mime)
    if (a.kind === 'audio' && a.seconds != null) toks.push('dur=' + Math.round(a.seconds))
    return '- ' + toks.concat([cleanName(a.name) || ATT_NAME[a.kind || 'link'], a.url]).join(' ')
  }
  function composeText(text, review, att) {
    const body = String(text || '').trim()
    let t = 'review=' + (review ? 'plan' : 'none') + '\n\n' + body
    if (att.length) t += (body ? '\n\n' : '') + '첨부:\n' + att.map(attLine).join('\n')
    return t
  }
  function nrMsg(text, bad) {
    const m = $('nrMsg')
    m.textContent = text || ''
    m.className = 'nr-msg' + (bad ? ' bad' : '')
  }
  // 보낼 것이 하나라도 있는지(글 · 음성 · 파일 · 링크) — 모두 비면 「보내기」를 닫는다
  function nrHasContent() { return !!($('nrText').value.trim() || $('nrLinks').value.trim() || NR.files.length || NR.voice) }
  function nrFailed() { return NR.files.filter((f) => f.state === 'bad').concat(NR.voice && NR.voice.state === 'bad' ? [NR.voice] : []) }
  // 「… 빼고 보내기」를 눌러도 보낼 것이 남는지 — 글 · 링크 · 이미 올린 것. 음성만(또는 파일만) 있는 요청은 빈 채로 보내지 않는다
  function nrRestAfterSkip() {
    return !!($('nrText').value.trim() || $('nrLinks').value.trim() || NR.files.some((f) => f.state === 'done') || (NR.voice && NR.voice.state === 'done'))
  }
  function skipLabel() {
    const parts = []
    if (NR.voice && NR.voice.state === 'bad') parts.push('음성')
    if (NR.files.some((f) => f.state === 'bad')) parts.push('파일')
    return (parts.join(' · ') || '파일') + ' 빼고 보내기'
  }
  function fillNewFoot() {
    const me = S.me || (SRC && SRC.me && SRC.me())
    const mine = myRoles()
    $('nrWho').textContent = '보내는 사람 ' + ((me && (me.name || me.email)) || '로그인한 계정') + (mine && mine.length ? '(' + mine.map((r) => ROLE_KO[r]).join(' · ') + ')' : '') +
      (S.write == null ? ' · 처음 보낼 때 시트 편집 권한(음성 · 파일이 있으면 드라이브도)을 한 번 물어요' : '')
    const send = $('nrSend')
    const why = newWhy(), empty = !nrHasContent(), rec = !!VO.rec
    send.disabled = NR.sending || !!why || empty || rec
    send.textContent = NR.sending ? '보내는 중…' : '보내기'
    send.title = rec ? '녹음을 멈춘 뒤 보낼 수 있어요' : empty ? '글 · 음성 · 파일 · 링크 가운데 하나는 있어야 보낼 수 있어요' : why || ''
    send.setAttribute('data-why', NR.sending ? 'sending' : why ? 'role' : rec ? 'recording' : empty ? 'empty' : '')
    const skip = $('nrSkip')
    skip.hidden = !(NR.failed && !NR.sending && nrFailed().length && nrRestAfterSkip())
    skip.textContent = skipLabel()
    skip.disabled = NR.sending
  }
  function sendNew(opt) {
    if (NR.sending) return
    const why = newWhy()
    if (why) { nrMsg(why, true); return }
    if (VO.rec) { nrMsg('녹음을 멈춘 뒤 보내 주세요.', true); return }
    if (!nrHasContent()) { nrMsg('글 · 음성 · 파일 · 링크 가운데 하나는 있어야 보낼 수 있어요.', true); $('nrText').focus(); return }
    const repo = $('nrRepo').value || AUTO, text = $('nrText').value.trim(), review = $('nrReview').checked
    const lk = parseLinks($('nrLinks').value)
    if (lk.bad.length) { nrMsg('링크 줄에 http(s) 주소가 없어요 — 「' + cut(lk.bad[0], 40) + '」', true); $('nrLinks').focus(); return }
    if (opt && opt.skipFiles) {
      if (!nrRestAfterSkip()) { nrMsg('빼고 나면 보낼 것이 없어요 — 다시 보내 보세요.', true); return }
      NR.files = NR.files.filter((f) => f.state === 'done')
      if (NR.voice && NR.voice.state !== 'done') { dropVoice(); voiceMsg('') }
    }
    const todo = NR.files.filter((f) => f.state !== 'done' && !f.big)
    const voice = NR.voice && NR.voice.state !== 'done' ? NR.voice : null
    NR.sending = true
    NR.failed = false
    nrMsg(todo.length || voice ? '드라이브에 올리는 중…' : '보내는 중…')
    fillNewFoot(); renderNrFiles(); renderVoice()
    // 쓰기(+ 음성 · 파일이 있으면 drive.file)를 누른 그 자리에서 한 번의 동의로 묻는다(팝업은 사람이 누른 직후에만 열린다)
    const first = (todo.length || voice) && SRC.grant ? SRC.grant({ drive: true }) : Promise.resolve(null)
    first.then(() => {
      let chain = Promise.resolve()
      if (voice) {
        chain = chain.then(() => {
          voice.state = 'up'; voice.sent = 0; voice.err = ''
          renderVoice()
          const file = new File([voice.blob], voice.name, { type: voice.mime })
          return Promise.resolve().then(() => SRC.upload(file, (n) => { voice.sent = n; renderVoice() }))
            .then((r) => { voice.state = 'done'; voice.driveUrl = r.url; voice.shareError = r.shareError || '' }, (e) => { voice.state = 'bad'; voice.err = (e && e.message) || String(e) })
            .then(renderVoice)
        })
      }
      todo.forEach((f) => {
        chain = chain.then(() => {
          f.state = 'up'; f.sent = 0; f.err = ''
          renderNrFiles()
          return Promise.resolve().then(() => SRC.upload(f.file, (n) => { f.sent = n; renderNrFiles() }))
            .then((r) => { f.state = 'done'; f.url = r.url; f.shareError = r.shareError || '' }, (e) => { f.state = 'bad'; f.err = (e && e.message) || String(e) })
            .then(renderNrFiles)
        })
      })
      return chain
    }).then(() => {
      const failed = NR.files.filter((f) => f.state !== 'done')
      const vbad = NR.voice && NR.voice.state !== 'done' ? NR.voice : null
      if (failed.length || vbad) {
        NR.failed = true
        const rest = nrRestAfterSkip()
        let msg
        if (vbad) {
          msg = '음성을 드라이브에 올리지 못했어요 — ' + vbad.err + ' 녹음은 그대로 있어요 — 다시 보내면 다시 올려요.' +
            (failed.length ? ' (파일 ' + failed.length + '개도 못 올렸어요)' : '') +
            (rest ? ' 「' + skipLabel() + '」로 글과 링크만 보낼 수도 있어요.' : ' 음성만 있는 요청은 음성이 올라가야 보내요.')
          voiceMsg('드라이브에 올리지 못했어요 — ' + vbad.err + ' 녹음은 그대로 있어요 — 다시 보내면 다시 올려요.', true)
        } else {
          msg = '파일 ' + failed.length + '개를 올리지 못했어요 — ' + failed[0].err +
            (rest ? ' 글은 그대로 있어요: 「' + skipLabel() + '」로 글과 링크만 보내거나, 다시 보내 보세요.' : ' 파일만 있는 요청은 파일이 올라가야 보내요 — 다시 보내 보세요.')
        }
        const e = new Error(msg)
        e.nr = 'files'
        throw e
      }
      const att = (NR.voice ? [{ name: NR.voice.name, url: NR.voice.driveUrl, kind: 'audio', mime: NR.voice.mime, seconds: NR.voice.seconds }] : [])
        .concat(NR.files.map((f) => ({ name: f.name, url: f.url, kind: 'file', mime: f.mime })), lk.links)
      const body = composeText(text, review, att)
      return Promise.resolve(SRC.send({ key: repo, kind: 'propose', text: body })).then((r) => ({ r, body }))
    }).then((done) => {
      const row = (done.r && done.r.row) || []
      S.localEv.push({ local: true, at: parseTime(row[0]) || Date.now(), atText: str(row[0]), who: str(row[1]) || meEmail(), key: repo, kind: 'propose', text: done.body, doneAt: NaN, result: '', sentAt: Date.now() })
      S.write = true
      S.me = S.me || (SRC.me && SRC.me())
      const shareBad = NR.files.filter((f) => f.shareError).length + (NR.voice && NR.voice.shareError ? 1 : 0)
      NR.files = []; NR.sending = false; NR.failed = false
      dropVoice(); voiceMsg('')
      $('nrText').value = ''; $('nrLinks').value = ''; $('nrReview').checked = false; $('nrRepo').value = AUTO
      saveDraft()
      closeNew()
      flash('새 요청을 보냈어요 — 수집기가 1분 안에 받아 「접수 대기」에 보여 줘요.' + (shareBad ? ' (파일 ' + shareBad + '개는 회사 읽기 권한을 못 줘 나만 열 수 있어요)' : ''))
      renderReqs(); updateNewBtn(); refreshEvents()
      setTimeout(load, 300)
    }, (err) => {
      NR.sending = false
      if (err && err.code === 'forbidden') S.write = false
      if (NR.voice && NR.voice.state === 'up') NR.voice.state = 'ready'
      nrMsg((err && err.nr ? '' : '보내지 못했어요 — ') + ((err && err.message) || err), true)
      renderNrFiles(); renderVoice(); updateNewBtn(); fillNewFoot()
    })
  }
  let toastT = null
  function flash(text) {
    const t = $('toast')
    t.textContent = text
    t.hidden = false
    clearTimeout(toastT)
    toastT = setTimeout(() => { t.hidden = true }, 6000)
  }

  /* ── 서랍 ── */
  function findChange(key) { return S.changes.find((c) => c.key === key) || null }
  function openDetail(key, opener) {
    S.open = key
    S.opener = opener || null
    $('drawer').hidden = false
    document.body.style.overflow = 'hidden'
    renderDrawer(false)
    setUrl()
    setTimeout(() => { const x = document.querySelector('#drawer .close'); if (x) x.focus() }, 30)
  }
  function closeDetail() {
    if (!S.open) return
    const key = S.open
    S.open = null
    $('drawer').hidden = true
    document.body.style.overflow = ''
    setUrl()
    const back = S.opener && S.opener.isConnected ? S.opener : document.querySelector('.kc[data-key="' + CSS.escape(key) + '"]')
    if (back) back.focus()
  }
  // keep = 같은 change 를 다시 그릴 때 읽던 자리를 지킨다(「다시 보기」). 처음 열 때만 맨 위.
  function renderDrawer(keep) {
    const c = findChange(S.open)
    const top = keep ? $('drawerBody').scrollTop : 0
    const t = clear($('drawerTitle')), b = clear($('drawerBody'))
    drawerFresh(null)
    if (!c) {
      t.textContent = S.open
      b.appendChild(el('p', { class: 'state-msg', text: S.readOk ? '이 change 는 이제 보드에 없어요 — 끝난 지 30일이 지났거나 이름이 바뀌었어요.' : '시트를 읽는 중…' }))
      S.drawerSig = ''
      return
    }
    add(t, [c.title || c.name, el('span', { class: 'sub mono', text: c.key })])
    b.appendChild(detail(c))
    holdScroll(b, top)
    S.drawerSig = sigOf(c)
  }
  // 다시 그린 뒤 문서 · 그림이 늦게 차면서 높이가 바뀌어도 읽던 자리로 — 사람이 스스로 움직이면 그만둔다(3초까지)
  function holdScroll(b, top) {
    b.scrollTop = top
    if (!top || typeof ResizeObserver === 'undefined') return
    let moved = false
    const stop = () => { moved = true }
    ;['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => b.addEventListener(e, stop, { once: true, passive: true }))
    const ro = new ResizeObserver(() => { if (!moved && b.scrollTop < top) b.scrollTop = top })
    Array.prototype.forEach.call(b.children, (n) => ro.observe(n))
    setTimeout(() => ro.disconnect(), 3000)
  }
  // 이 화면에서 사건을 보낸 change — 30분 동안은 바뀌면 서랍을 저절로 새로 그림(걸음 · 결과를 지켜보는 중)
  function actedOn(key) { if (key) (S.acted = S.acted || {})[key] = Date.now() }
  function recentlyActed(key) { const t = (S.acted || {})[key]; return !!t && Date.now() - t < 30 * 60000 }
  // 1분 다시 읽기에서 띄워 둔 change 가 바뀌면 다시 그리지 않고 띠로만 알린다(뒤의 보드 · 목록 · 단추 칸은 그대로 새로 고침)
  function drawerFresh(msg) {
    const bar = $('drawerFresh')
    if (!bar) return
    bar.hidden = !msg
    if (msg) $('drawerFreshText').textContent = msg
  }
  function sigOf(c) { return JSON.stringify(c) }

  // 「N분 전」 글을 그 자리에서 고친다(데이터가 같아 다시 그리지 않을 때도 시간은 흐른다)
  function tick() {
    document.querySelectorAll('[data-t]').forEach((n) => { const t = +n.getAttribute('data-t'); if (isFinite(t)) n.textContent = (n.getAttribute('data-pre') || '') + rel(t) })
  }

  /* ── 머리 · 바닥 ── */
  function renderHeader() {
    const ra = clear($('readAt'))
    const t = S.info.collectedAt
    const stale = isFinite(t) && Date.now() - t > STALE_MIN * 60000
    ra.classList.toggle('stale', stale)
    if (!S.readOk) { ra.textContent = S.lastRead ? '시트를 읽지 못했어요' : '시트를 읽는 중…'; return }
    add(ra, [el('strong', { class: 'num', text: isFinite(t) ? rel(t) : '—' }), ' 수집'])
    ra.title = '마지막 수집 ' + fmtFull(t) + '(한국 시각)' + (isFinite(S.info.wroteAt) ? ' · 마지막 반영 ' + fmtFull(S.info.wroteAt) : '') + (S.info.host ? ' · 수집한 맥 ' + S.info.host : '') +
      ' · ' + (S.preview ? '미리 보기는 다시 읽지 않습니다' : '시트를 1분마다 다시 읽습니다(바뀐 게 없으면 수집 시각은 10분마다 바뀝니다)')
    const notes = []
    if (stale) notes.push('작업 PC 가 조용해요 — 수집기가 ' + Math.floor((Date.now() - t) / 60000) + '분째 소식이 없어요. 수집한 맥' + (S.info.host ? '(' + S.info.host + ')' : '') + '이 켜져 있는지, 수집기가 도는지 확인해 주세요. 보이는 내용은 ' + fmtFull(t) + ' 때의 것이에요.')
    if (S.info.contract && S.info.contract.split('.')[0] !== CONTRACT_MAJOR) notes.push('시트의 약속 판(' + S.info.contract + ')이 이 화면이 아는 판(' + CONTRACT_MAJOR + '.x)과 달라요 — 대시보드를 새로 빌드해야 할 수 있어요.')
    staleBanner(notes.join(' '))
  }
  let bannerErr = '', bannerStale = ''
  function errBanner(msg) { bannerErr = msg || ''; showBanner() }
  function staleBanner(msg) { bannerStale = msg || ''; showBanner() }
  function showBanner() {
    const b = $('banner')
    const msg = bannerErr || bannerStale
    b.textContent = msg
    b.className = 'banner' + (bannerErr ? ' bad' : '')
    b.hidden = !msg
  }
  function renderFoot() {
    const f = clear($('footnote'))
    if (S.preview) {
      add(f, [el('b', { text: '미리 보기' }), ' — 수집기 스냅숏(' + fmtFull(S.info.collectedAt) + ')을 넣은 로컬 전용 화면입니다. 로그인 · 시트 없이 보며, 다시 읽지 않습니다.'])
      return
    }
    if (!S.readOk) return
    add(f, [S.title ? '시트 「' + S.title + '」' : '시트', S.info.host ? ' · 수집한 맥 ' + S.info.host : '', S.info.version ? ' · 수집기 판 ' + S.info.version : '',
      S.info.contract ? ' · 약속 판 ' + S.info.contract : '', ' · change ' + S.changes.length + '개',
      isFinite(S.info.wroteAt) ? ' · 마지막 반영 ' + fmtFull(S.info.wroteAt) : '', ' · 마지막으로 읽은 때 ' + fmtFull(S.lastRead), el('br'),
      '시트는 수집기만 씁니다(사람이 칸을 고치지 않음 — 「역할」 탭만 시트 주인이 고침) — 원천은 각 저장소의 change 폴더입니다. 1분마다 다시 읽습니다.'])
  }
  function fillRepos() {
    const sel = $('repoSel'), keep = S.repo
    const seen = {}
    S.changes.forEach((c) => { if (!seen[c.repoShort]) seen[c.repoShort] = c.repo })
    clear(sel).appendChild(el('option', { value: '' }, '모두'))
    Object.keys(seen).sort().forEach((k) => sel.appendChild(el('option', { value: k }, seen[k] && seen[k] !== k ? k + ' (' + seen[k] + ')' : k)))
    if (keep && !seen[keep]) { sel.appendChild(el('option', { value: keep }, keep)) }
    sel.value = keep
  }

  /* ── 불러오기 ── */
  function load() {
    if (S.loading || !SRC) return
    S.loading = true
    document.body.classList.add('is-loading')
    const done = () => { S.loading = false; document.body.classList.remove('is-loading') }
    Promise.resolve().then(() => SRC.read()).then((raw) => { done(); onData(raw) }, (err) => { done(); onFail(err) })
  }
  function onData(raw) {
    let m
    try { m = raw && raw.kind === 'snapshot' ? fromSnapshot(raw.snapshot) : fromSheet(raw || {}) } catch (e) { onFail(e); return }
    const sig = JSON.stringify([m.changes, m.title])
    const first = !S.readOk
    S.changes = m.changes; S.info = m.info; S.title = m.title || S.title
    S.roles = m.roles || null
    S.lastRead = Date.now(); S.readOk = true
    // 받은 사건: 시트에 보이게 된 내 줄은 지역 사본에서 뺀다(같은 key · 종류 · 누가 · 시각). 3분이 지나도 안 보이면 버린다
    S.events = m.events || []
    S.localEv = S.localEv.filter((e) => Date.now() - e.sentAt < 180000 && !S.events.some((x) => x.key === e.key && x.kind === e.kind && x.who === e.who && x.atText === e.atText))
    const evSig = JSON.stringify([S.events, S.localEv.length, S.roles])
    errBanner('')
    renderHeader()
    if (first || sig !== S.sig) {
      S.sig = sig
      fillRepos()
      render()
      if (S.open) {
        const c = findChange(S.open)
        const top = $('drawerBody').scrollTop
        if (!S.drawerSig) { if (c) renderDrawer(false) }   // 시트를 읽기 전에 연 서랍(주소의 ?open=) — 처음 그림
        else if (!c) drawerFresh('이 change 가 보드에서 빠졌어요 — 끝났거나 이름이 바뀌었어요.')
        else if (sigOf(c) === S.drawerSig) { /* 그대로 */ }
        // 방금 이 화면에서 누른 change(Accept 걸음 · 승인 결과를 지켜봄)이거나 맨 위를 보고 있으면 그 자리 그대로 다시 그림,
        // 아래를 읽는 중이면 다시 그리지 않고 띠로만(사용자 12-07 「읽고 있는 중에 리프레시가 벌어지면 스크롤이 자꾸 위로」)
        else if (top < 24 || recentlyActed(c.key)) renderDrawer(true)
        else drawerFresh('새 내용이 있어요(' + (c.stage || '') + ')')
      }
      S.evSig = evSig
      refreshEvents()
    } else {
      renderFoot(); tick()
      if (evSig !== S.evSig) { S.evSig = evSig; refreshEvents() }
    }
    if (first && canSend() && SRC.access) {
      S.me = SRC.me && SRC.me()
      Promise.resolve().then(() => SRC.access()).then((a) => { if (S.write !== true) S.write = a ? a.write : null; refreshEvents() }, () => {})
    }
    if (first) {
      const want = new URLSearchParams(location.search).get('open')
      if (want && !S.open) openDetail(want, null)
    }
  }
  function onFail(err) {
    S.lastRead = Date.now()
    errBanner('시트를 읽지 못했어요 — ' + ((err && err.message) || err || '알 수 없는 오류') + ' 1분 뒤 다시 읽습니다.')
    renderHeader()
    if (!S.readOk) render()
  }

  /* ── 보기 · 주소 ── */
  function setUrl() {
    try {
      const u = new URL(location.href)
      if (S.view === 'list') u.searchParams.set('view', 'list'); else u.searchParams.delete('view')
      if (S.open) u.searchParams.set('open', S.open); else u.searchParams.delete('open')
      history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash)
    } catch (e) { /* (file: 주소 등) */ }
  }
  function applyView() {
    const isList = S.view === 'list'
    $('boardView').hidden = isList
    $('listView').hidden = !isList
    document.body.classList.toggle('view-list', isList)
    Array.prototype.forEach.call(document.querySelectorAll('#viewSeg button'), (b) => b.setAttribute('aria-checked', String(b.getAttribute('data-view') === S.view)))
  }
  function setView(v) {
    if (v !== 'list' && v !== 'board') return
    S.view = v
    try { localStorage.setItem('change-board-view', v) } catch (e) { /* 없음 */ }
    applyView(); setUrl(); render()
  }

  /* ── 화면 밝기 ── */
  const THEMES = ['auto', 'light', 'dark'], THEME_KO = { auto: '자동', light: '밝게', dark: '어둡게' }
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t)
    else document.documentElement.removeAttribute('data-theme')
    const b = $('themeBtn')
    b.setAttribute('aria-label', '화면 밝기: ' + THEME_KO[t])
    b.title = '화면 밝기: ' + THEME_KO[t] + ' (눌러서 바꾸기)'
    redrawMermaid()
  }
  let theme = 'auto'
  try { theme = localStorage.getItem('change-board-theme') || 'auto' } catch (e) { theme = 'auto' }
  try { const q = new URLSearchParams(location.search).get('theme'); if (THEMES.includes(q)) theme = q } catch (e) { /* 없음 */ }
  if (!THEMES.includes(theme)) theme = 'auto'
  applyTheme(theme)
  $('themeBtn').addEventListener('click', () => {
    theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]
    applyTheme(theme)
    try { localStorage.setItem('change-board-theme', theme) } catch (e) { /* 없음 */ }
  })
  if (window.matchMedia) { try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redrawMermaid) } catch (e) { /* 옛 브라우저 */ } }

  /* ── 이벤트 ── */
  try {
    const q = new URLSearchParams(location.search)
    S.view = q.get('view') === 'list' ? 'list' : q.get('view') === 'board' ? 'board' : (localStorage.getItem('change-board-view') === 'list' ? 'list' : 'board')
    S.lvSort = localStorage.getItem('change-board-sort') || 'changed'
  } catch (e) { /* 없음 */ }
  applyView()
  $('viewSeg').addEventListener('click', (e) => { const b = e.target.closest('button[data-view]'); if (b && b.getAttribute('data-view') !== S.view) setView(b.getAttribute('data-view')) })
  LIST_SORTS.forEach((o) => $('lvSort').appendChild(el('option', { value: o[0] }, o[1])))
  if (!LIST_SORTS.some((o) => o[0] === S.lvSort)) S.lvSort = 'changed'
  $('lvSort').value = S.lvSort
  $('lvSort').addEventListener('change', (e) => { S.lvSort = e.target.value; try { localStorage.setItem('change-board-sort', S.lvSort) } catch (x) { /* 없음 */ } render() })
  $('lvChips').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-stage]')
    if (!b) return
    const s = b.getAttribute('data-stage')
    S.lvStage = S.lvStage === s ? '' : s
    render()
    const on = $('lvChips').querySelector('[aria-pressed="true"]')
    if (on) { on.focus(); try { on.scrollIntoView({ block: 'nearest', inline: 'nearest' }) } catch (x) { /* 없음 */ } }
  })
  $('repoSel').addEventListener('change', (e) => { S.repo = e.target.value; render() })
  let qt = null
  $('query').addEventListener('input', (e) => { clearTimeout(qt); const v = e.target.value; qt = setTimeout(() => { S.q = v; render() }, 120) })
  $('clearFilter').addEventListener('click', () => { S.repo = ''; S.q = ''; $('repoSel').value = ''; $('query').value = ''; render() })
  $('refreshBtn').addEventListener('click', () => load())
  $('drawerFreshBtn').addEventListener('click', () => { if (S.open) renderDrawer(true) })
  document.querySelectorAll('[data-close]').forEach((n) => n.addEventListener('click', closeDetail))
  // (v1.3) 새 요청 서랍 · 첨부(서랍이 열려 있는 동안 화면 어디에든 끌어다 놓기)
  $('newReqBtn').addEventListener('click', (e) => openNew(e.currentTarget))
  document.querySelectorAll('[data-nr-close]').forEach((n) => n.addEventListener('click', closeNew))
  $('nrSend').addEventListener('click', () => sendNew())
  $('nrSkip').addEventListener('click', () => sendNew({ skipFiles: true }))
  $('nrPick').addEventListener('click', () => $('nrFile').click())
  $('nrFile').addEventListener('change', (e) => { addFiles(e.target.files); e.target.value = '' })
  $('nrRepo').addEventListener('change', saveDraft)
  $('nrReview').addEventListener('change', saveDraft)
  $('nrText').addEventListener('input', () => { saveDraft(); fillNewFoot() })
  $('nrLinks').addEventListener('input', () => { saveDraft(); fillNewFoot() })
  // (v1.4) 음성: 녹음 · 멈추기 · 다시 녹음(같은 단추) · 지우기. 보내지 않은 녹음이 있으면 페이지를 떠나기 전에 묻는다(녹음은 이 탭에만 있다)
  $('nrRec').addEventListener('click', () => { if (VO.rec && VO.rec.recorder) stopVoice(); else startVoice() })
  $('nrVDel').addEventListener('click', deleteVoice)
  window.addEventListener('beforeunload', (e) => { if (NR.voice || (VO.rec && VO.rec.recorder)) { e.preventDefault(); e.returnValue = '' } })
  $('nrText').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); sendNew() } })
  let dragDepth = 0
  const hasFiles = (e) => !!(e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0)
  document.addEventListener('dragenter', (e) => { if (!NR.open || NR.sending || !hasFiles(e)) return; e.preventDefault(); dragDepth++; document.body.classList.add('dragging') })
  document.addEventListener('dragover', (e) => { if (!NR.open || NR.sending || !hasFiles(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy' })
  document.addEventListener('dragleave', (e) => { if (!NR.open || !hasFiles(e)) return; dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) document.body.classList.remove('dragging') })
  document.addEventListener('drop', (e) => { if (!NR.open || !hasFiles(e)) return; e.preventDefault(); dragDepth = 0; document.body.classList.remove('dragging'); addFiles(e.dataTransfer.files) })
  // (2026-12-06) 붙여 넣기 — 서랍이 열려 있으면 클립보드의 그림(파일)을 첨부에 넣는다. 글쇠 안내: 맥 · 아이폰 · 아이패드 ⌘V, 나머지 Ctrl+V, 손가락만 쓰는 화면은 길게 누르기
  document.addEventListener('paste', onPaste)
  {
    const mm = (q) => !!(window.matchMedia && window.matchMedia(q).matches)
    const touch = mm('(pointer: coarse)') && !mm('(any-pointer: fine)')
    const k = $('nrPasteKey')
    k.textContent = touch ? '칸을 길게 눌러 「붙여넣기」' : /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '') ? '⌘V' : 'Ctrl+V'
    k.classList.toggle('touch', touch)
  }
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (NR.open) closeNew(); else if (S.open) closeDetail() })
  if (S.preview) { $('previewBadge').hidden = false; $('refreshBtn').title = '미리 보기는 다시 읽지 않습니다' }
  setInterval(() => { if (!document.hidden && !S.preview) load() }, REFRESH_MS)
  setInterval(() => { if (S.readOk) { renderHeader(); tick() } }, 20000)
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !S.preview && Date.now() - S.lastRead > REFRESH_MS) load() })

  // 시험 · 화면 사진용 손잡이(데이터를 바꾸지 않는다)
  window.__cb = { state: S, nr: NR, voice: VO, refresh: load, open: openDetail, close: closeDetail, openNew: () => openNew(null), md: (t) => { const c = []; return blocks(String(t).split('\n'), c) }, links: { attachments, recordLinks, lineLinks },
    fail: { reasons: failReasons, desc: stageDesc, summary: failSummary, normPr } }
  if (!SRC) { errBanner('데이터 출처가 없어요 — tools/build.mjs 로 만든 화면을 여세요.'); return }
  load()
})()

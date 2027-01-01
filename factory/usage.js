/* (v1.49 · 2027-01-01 agent-token-usage) 에이전트와 토큰 사용량 — 머리의 작은 단추(지금 연결된 에이전트 · 모델 · 오늘 쓴 토큰 · 한도)와 누르면 열리는 자세히(오늘 · 최근 7일).
   자료는 시트 「에이전트 사용량」(스냅숏 usage) 한 곳 — 수집기 usage.py 가 이 맥의 대화 기록에서 세어 합계만 싣는다. 여기서는 더하고 보이기만 한다. 모델을 부르지 않는다.
   대표 숫자 = 새로 읽음 + 캐시에 저장 + 작성함. 캐시에서 다시 쓴 것은 같은 글을 부를 때마다 다시 세어 수십 배로 부풀므로 따로 보인다. */
window.CB_USAGE = function (h) {
  'use strict'
  const { S, $, el, add, clear, parseTime, findChange, openDetail } = h
  const str = (v) => String(v == null ? '' : v).trim(), num = (v) => +str(v).replace(/,/g, '') || 0
  const COLS = ['구분', '날짜', '에이전트', '모델', 'change', '새로 읽음', '캐시에 저장', '캐시에서 다시 씀', '작성함', '때', '글']
  const LIVE_MIN = 15 // 마지막 답이 이 안이면 「지금 연결됨」 — 도구 하나(시험 · 빌드)가 10분 넘게 도는 일이 흔하다
  const OLD_MIN = 30 // 한도를 본 지 이보다 오래면 지금 값이라 하지 않는다
  const HOT = 80 // 한도를 이만큼(%) 쓰면 붉게 · 휴대폰에서도 보임
  const DAY = 86400000, KST = 9 * 3600000
  const PARTS = [['fresh', '새로 읽음'], ['saved', '캐시에 저장'], ['out', '작성함'], ['reused', '캐시에서 다시 씀']]
  const dayOf = (t) => new Date(t + KST).toISOString().slice(0, 10)
  const head = (v) => v.fresh + v.saved + v.out
  let mode = 'day', opener = null, drawn = ''

  function norm(g) {
    const kind = str(g['구분'])
    if (!kind) return null
    return { kind, day: str(g['날짜']), agent: str(g['에이전트']), model: str(g['모델']), change: str(g.change), fresh: num(g['새로 읽음']), saved: num(g['캐시에 저장']), reused: num(g['캐시에서 다시 씀']), out: num(g['작성함']), at: parseTime(g['때']), say: str(g['글']) }
  }
  function apply(list) { S.usage = list && list.some((x) => x.kind === '장부') ? list : null; render() }

  /* ── 셈 ── */
  // 12,404,211 → 1,240만 · 1억 이상은 소수 한 자리
  function tok(n) {
    if (n < 10000) return Math.round(n).toLocaleString('ko-KR')
    if (n < 100000) return +(n / 10000).toFixed(1) + '만'
    return Math.round(n / 10000) < 10000 ? Math.round(n / 10000).toLocaleString('ko-KR') + '만' : +(n / 100000000).toFixed(1) + '억'
  }
  // claude-opus-5-6 → Opus 5.6. 다른 회사의 이름은 그대로
  function modelName(id) {
    const p = id.split('-').filter((x) => !/^\d{8}$/.test(x))
    if (p[0] !== 'claude' || p.length < 2) return id
    const words = p.slice(1).filter((x) => !/^\d+$/.test(x)), ver = p.slice(1).filter((x) => /^\d+$/.test(x)).join('.')
    return words.map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') + (ver ? ' ' + ver : '')
  }
  const zero = () => ({ fresh: 0, saved: 0, reused: 0, out: 0 })
  const plus = (a, b) => { PARTS.forEach(([k]) => { a[k] += b[k] }); return a }
  function group(rows, keyOf) {
    const m = new Map()
    rows.forEach((r) => { const k = keyOf(r); if (!m.has(k)) m.set(k, Object.assign(zero(), { key: k, agent: r.agent, model: r.model })); plus(m.get(k), r) })
    return [...m.values()].sort((a, b) => head(b) - head(a))
  }
  const used = (days) => (S.usage || []).filter((x) => x.kind === '사용' && days.includes(x.day))
  const lastDays = (now) => Array.from({ length: 7 }, (_, i) => dayOf(now - i * DAY))
  const total = (rows) => rows.reduce(plus, zero())
  // 한도 「6 · 10080 · 다시 세는 때」 → {pct, name, reset, old: 본 지 오래면 그 때}. 다시 센 뒤에는 그 비율을 모른다. 다시 세기 전에는 줄지 않으므로 오래된 값은 「적어도 이만큼」이다
  function limitOf(agent, now) {
    const r = (S.usage || []).find((x) => x.kind === '한도' && x.agent === agent)
    if (!r) return null
    const p = r.say.split(' · '), min = +p[1] || 0, reset = parseTime(p[2])
    if (p[0] === '' || !isFinite(+p[0]) || (isFinite(reset) && reset <= now)) return null
    return { pct: Math.round(+p[0]), name: min >= 1440 ? Math.round(min / 1440) + '일 한도' : min ? Math.round(min / 60) + '시간 한도' : '한도', reset, old: now - r.at <= OLD_MIN * 60000 ? 0 : r.at }
  }
  const sure = (l) => l.pct + '%' + (l.old && l.pct < 100 ? '+' : '')
  // 에이전트마다: 지금 연결됐나 · 연결된 모델(오늘 많이 쓴 것부터) · 마지막으로 답한 때
  function agents(now) {
    const day = dayOf(now), by = new Map()
    ;(S.usage || []).filter((x) => x.kind === '모델').forEach((x) => { if (!by.has(x.agent)) by.set(x.agent, []); by.get(x.agent).push(x) })
    return [...by].map(([name, list]) => {
      const mine = (x) => head(total(used([day]).filter((u) => u.agent === name && u.model === x.model)))
      const last = list.reduce((a, b) => (b.at > a.at ? b : a)), live = list.filter((x) => now - x.at <= LIVE_MIN * 60000).sort((a, b) => mine(b) - mine(a))
      return { name, live: live.length > 0, models: (live.length ? live : [last]).map((x) => modelName(x.model)), at: last.at, limit: limitOf(name, now), today: total(used([day]).filter((u) => u.agent === name)) }
    }).sort((a, b) => b.live - a.live || b.at - a.at)
  }
  const clock = (t, now) => { const d = new Date(t + KST).toISOString(); return (dayOf(t) === dayOf(now) ? '' : +d.slice(5, 7) + '월 ' + +d.slice(8, 10) + '일 ') + d.slice(11, 16) }
  const book = () => (S.usage || []).find((x) => x.kind === '장부') || null
  const filling = () => { const m = /^채우는 중 · (\d+)$/.exec((book() || {}).say || ''); return m ? +m[1] : null }

  /* ── 머리의 단추 ── */
  function render() {
    const b = $('usageBtn')
    if (!b) return
    const now = Date.now(), list = agents(now), live = list.filter((a) => a.live), hot = (a) => !!a.limit && a.limit.pct >= HOT
    const less = !!S.usage && ((book() || {}).say !== '정상' || book().day !== dayOf(now)), sum = tok(head(total(used([dayOf(now)])))) + (less ? '+' : '') // 덜 읽었거나 못 읽었으면 적어도 이만큼(수집이 멈춘 채 날이 바뀐 때도)
    const sig = JSON.stringify([S.usage, dayOf(now), list.map((a) => [a.name, a.live, a.models, !!a.limit, !!a.limit && a.limit.old])]) // 20초마다 불린다 — 달라진 것이 없으면 그대로 둔다
    if (sig === drawn) return
    drawn = sig
    b.hidden = !S.usage
    clear(b)
    if (b.hidden) { const d = $('usageDlg'); if (d && d.open) d.close(); return }
    const near = list.filter((a) => a.live || hot(a)), show = near.length ? near : list.slice(0, 1) // 한도가 거의 찬 에이전트는 막혀서 조용해도 남긴다
    if (!show.length) { b.textContent = '최근 7일 기록 없음'; b.setAttribute('aria-label', '토큰 사용량 — 최근 7일 기록 없음') } else {
      add(b, [show.map((a) => el('span', { class: 'us-a', 'data-us-agent': a.name }, [el('i', { class: 'us-dot' + (a.live ? ' on' : ''), 'aria-hidden': 'true' }), el('b', { text: a.name }),
        el('span', { class: 'us-m', text: ' ' + a.models[0] + (a.models.length > 1 ? ' 외 ' + (a.models.length - 1) : '') }),
        a.limit && (a.live && !a.limit.old || hot(a)) ? el('span', { class: 'us-l' + (hot(a) ? ' hot' : ''), title: a.limit.name }, [' ', el('span', { class: 'us-w', text: '한도 ' }), sure(a.limit), el('span', { class: 'us-w', text: ' 씀' })]) : null])),
      live.length ? null : el('span', { class: 'us-off', text: '마지막 답 ' + clock(Math.max(...show.map((a) => a.at)), now) }),
      el('span', { class: 'us-n' }, ['오늘 ', el('b', { class: 'num', 'data-us-today': '1', text: sum })])])
      b.classList.toggle('one', show.length === 1)
      b.classList.toggle('tight', show.filter(hot).length > 1) // 휴대폰에서 두 한도가 다 거의 찼으면 오늘 숫자는 자세히에만
      b.setAttribute('aria-label', '토큰 사용량 — ' + (live.length ? '연결됨 ' + live.map((a) => a.name + ' ' + a.models.join(', ')).join(' · ') : '연결된 에이전트 없음') + list.filter((a) => a.limit).map((a) => ' · ' + a.name + ' ' + a.limit.name + (a.limit.old ? ', ' + clock(a.limit.old, now) + '에 마지막으로 확인했을 때 ' : ' ') + a.limit.pct + '% 씀').join('') + ' · 오늘 ' + sum.replace('+', '') + ' 토큰' + (less ? ' 이상' : ''))
    }
    b.title = '에이전트별 토큰 사용량 보기'
    b.onclick = () => open(b)
    const d = $('usageDlg')
    if (d && d.open) paint()
  }

  /* ── 자세히 ── */
  function open(from) {
    let d = $('usageDlg')
    if (!d) {
      d = el('dialog', { id: 'usageDlg', class: 'us-dlg', 'aria-labelledby': 'usTitle' })
      document.body.append(d)
      d.addEventListener('click', (e) => { if (e.target === d) d.close() })
      d.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus() })
    }
    opener = from
    paint()
    if (!d.open) d.showModal()
  }
  function table(title, id, first, rows, cell) {
    return el('section', { class: 'us-sec', 'data-us-table': id }, [el('h3', { text: title }), rows.length ? el('table', { class: 'us-t' }, [
      el('thead', null, el('tr', null, [el('th', { scope: 'col', text: first }), el('th', { scope: 'col', text: '합' })].concat(PARTS.map(([k, t]) => el('th', { scope: 'col', class: k === 'reused' ? 'us-re' : '', text: t }))))),
      el('tbody', null, rows.map((r) => el('tr', { 'data-us-row': r.key }, [el('th', { scope: 'row' }, cell(r)), el('td', { class: 'num us-sum', text: tok(head(r)) })].concat(PARTS.map(([k, t]) => el('td', { class: 'num' + (k === 'reused' ? ' us-re' : ''), 'data-t': t, text: tok(r[k]) }))))))])
      : el('p', { class: 'faint', text: '이 기간에는 사용 기록이 없어요.' })])
  }
  function days(now) {
    const list = lastDays(now).map((d) => ({ d, n: head(total(used([d]))) })), max = Math.max(1, ...list.map((x) => x.n))
    return el('section', { class: 'us-sec' }, [el('h3', { text: '날짜별 사용량' }), el('ul', { class: 'us-days' }, list.map((x, i) => el('li', { 'data-us-day': x.d }, [
      el('span', { class: 'us-d', text: i ? +x.d.slice(5, 7) + '월 ' + +x.d.slice(8) + '일' : '오늘' }), el('span', { class: 'us-track', 'aria-hidden': 'true' }, el('i', { class: 'us-bar', style: 'width:' + (x.n / max * 100).toFixed(1) + '%' })),
      el('span', { class: 'num', text: tok(x.n) })])))])
  }
  function paint() {
    const d = $('usageDlg'), now = Date.now(), rows = used(mode === 'day' ? [dayOf(now)] : lastDays(now)), sum = total(rows), fill = filling(), b = book(), keep = d.querySelector('.us-body'), y = keep ? keep.scrollTop : 0
    const seg = (m, t) => el('button', { type: 'button', role: 'radio', 'aria-checked': String(mode === m), 'data-us-mode': m, onclick: () => { mode = m; paint(); d.querySelector('[data-us-mode="' + m + '"]').focus() }, text: t })
    const bad = /^읽지 못함/.test(b.say)
    const inside = d.contains(document.activeElement) && document.activeElement.dataset.usMode === undefined && d.open
    clear(d)
    add(d, [el('header', { class: 'us-head' }, [el('h2', { id: 'usTitle', text: '토큰 사용량' }), el('button', { type: 'button', class: 'close', 'aria-label': '닫기', onclick: () => d.close() }, '×')]),
      el('div', { class: 'us-body' }, [
        fill != null ? el('p', { class: 'us-note', role: 'status', text: '최근 7일 기록을 읽는 중이에요(' + fill + '%). 다 읽을 때까지 실제보다 적게 보여요.' }) : null,
        bad ? el('p', { class: 'us-note', role: 'status', text: '기록을 새로 읽지 못해 ' + clock(b.at, now) + '에 읽은 사용량을 보여 드려요. 자동으로 다시 읽어요.' }) : null,
        b.say === '일부 읽지 못함' ? el('p', { class: 'us-note', role: 'status', text: '일부 기록을 읽지 못해 나머지만 합산했어요. 실제보다 적게 보일 수 있어요.' }) : null,
        el('ul', { class: 'us-agents' }, agents(now).map((a) => el('li', { 'data-us-card': a.name }, [
          el('div', null, [el('i', { class: 'us-dot' + (a.live ? ' on' : ''), 'aria-hidden': 'true' }), el('b', { text: a.name }), ' ', el('span', { class: 'muted', text: a.models.join(' · ') })]),
          el('div', { class: 'small muted', text: a.live ? '연결됨 · ' + LIVE_MIN + '분 안에 답함' : '마지막 답 ' + clock(a.at, now) }),
          a.limit ? el('div', { class: 'us-lim' }, [el('span', { class: 'us-track', role: 'img', 'aria-label': a.limit.name + ' ' + a.limit.pct + '% 씀' }, el('i', { class: 'us-bar' + (a.limit.pct >= HOT ? ' hot' : ''), style: 'width:' + Math.min(100, a.limit.pct) + '%' })),
            el('span', { class: 'small', text: a.limit.name + ' ' + a.limit.pct + '% 씀' + (a.limit.old ? '(' + clock(a.limit.old, now) + '에 마지막 확인)' : '') + (isFinite(a.limit.reset) ? ' · ' + clock(a.limit.reset, now) + '에 0부터 다시 셈' : '') })])
            : el('div', { class: 'small faint', text: '한도를 얼마나 썼는지는 기록에 없어 알 수 없어요.' })]))),
        el('div', { class: 'seg us-seg', role: 'radiogroup', 'aria-label': '기간' }, [seg('day', '오늘'), seg('week', '최근 7일')]),
        el('p', { class: 'us-big' }, [el('b', { class: 'num', 'data-us-sum': String(head(sum)), text: tok(head(sum)) }), ' 토큰']),
        el('p', { class: 'small muted us-mean', text: '새로 읽음, 캐시에 저장, 작성함을 더한 수예요. 캐시에서 다시 쓴 ' + tok(sum.reused) + '은 뺐어요.' }),
        el('dl', { class: 'us-parts' }, PARTS.map(([k, t]) => el('div', { class: k === 'reused' ? 'us-re' : '' }, [el('dt', { text: t }), el('dd', { class: 'num', text: tok(sum[k]) })]))),
        mode === 'week' ? days(now) : null,
        table('에이전트 · 모델', 'model', '모델', group(rows, (r) => r.agent + ' · ' + r.model), (r) => [el('span', { class: 'muted', text: r.agent + ' ' }), modelName(r.model)]),
        table('작업(change)', 'change', 'change', group(rows, (r) => r.change), (r) => { const c = findChange(r.key); return c ? el('button', { type: 'button', class: 'us-key', onclick: () => { opener = null; d.close(); openDetail(r.key) }, title: c.title, text: r.key }) : r.key }),
        el('p', { class: 'small faint', text: '작업 폴더나 기록에서 어느 작업인지 확인되는 사용량만 change별로 나눠요. 나머지는 「나누지 못함」에 모아 보여요.' }),
        el('p', { class: 'small faint', text: (S.info && S.info.host ? S.info.host : '수집하는 컴퓨터') + '의 클로드 · 코덱스 기록만 센 것으로, 다른 컴퓨터나 웹에서 쓴 양은 빠져 있어요. ' + clock(b.at, now) + '에 읽었고, 몇 분 늦을 수 있어요. AI를 부르지 않고 기록만 세므로 집계 비용은 없어요.' })])])
    d.querySelector('.us-body').scrollTop = y
    if (inside) d.querySelector('.close').focus()
  }
  return { COLS, norm, apply, render, open }
}

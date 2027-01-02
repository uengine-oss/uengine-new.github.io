/* 오늘의 기술 — 하루 하나, 어려운 기술을 뉴스 꼭지처럼 푼 해설(daily-tech-explainer). 저널의 글 · TV 모드의 한 차례 · 지난 해설 목록이 모두 이 파일의 화면을 쓴다.
   날마다 만들어 둔 영상(진행자의 얼굴 · 두 사람의 목소리 · 자막)을 튼다. 영상을 못 받으면 같은 글과 장면 자료를 그 자리에서 그려 자막으로 이어 간다 — 영상도 이 그림을 찍은 것이다
   (tools/tech-film). 글은 이미 다 만들어져 있고 여기서는 모델을 부르지 않는다. 소리는 늘 꺼진 채로 시작한다.
   h.index()          시트 「정보」의 「오늘의 기술」 줄(수집기 techstory.index_text) — <만든 때> · <날짜> · <초> · <제목> · <한 줄>
   h.body(날짜)       해설 한 편(「문서」 탭 tech/<날짜>) → Promise
   h.film             영상을 받는 길(SRC.film). 없으면 자막으로만
     film.can()  더 묻지 않고 받을 수 있는가      h.filmNote() 묻기 전에 단추 아래에 보일 글      film.ask() 드라이브 읽기를 허락받기(누른 자리에서) → Promise      film.get(영상, 날짜) → Promise<Blob>
   h.face(document)   영상을 찍는 자리에서만 온다: 진행자의 얼굴 { node }
   h.frame(켬)        AI CTO 에 끼운 화면에서 이 틀을 창 가득 넓힌다 — TV 모드와 같은 길이라, 하던 음성 대화는 잠깐 끊고 닫으면 잇는다
   h.layer(켬, 닫기)  뒤로 가기로 닫히게 */
window.CB_TECH = function (h) {
  'use strict'
  const { el, clear, svgIcon, parseTime, fmtFull } = h
  const SEP = ' · ', DATE = /^\d{4}-\d\d-\d\d$/
  const KIND = ['오늘의 기술', 'plan', 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3']
  const WAIT = 8000, FILM_WAIT = 12000, STALL = 6000, GAP = 260, KEEP = 3 // 글을 기다리는 한도 · 영상을 기다리는 한도(넘으면 자막으로 시작) · 문장 사이 · 받아 둔 영상 수
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  const fast = () => Number(window.CB_TV_SPEED) || 1 // 시험이 시간을 줄일 때만
  const ICON = {
    play: 'M8 5v14l11-7z', film: 'M3 5h18v14H3zM10 9v6l5-3z', pause: 'M9 5v14M15 5v14', prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', mute: 'M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6', sound: 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
    end: 'M6 6l12 12M18 6L6 18', list: 'M5 7h14M5 12h14M5 17h9', back: 'M10 5l-7 7 7 7M3 12h18', quote: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
    // 장면의 그림 — 모델은 이 이름만 고른다
    doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6', person: 'M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6', gear: 'M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1',
    shield: 'M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5c-4.5-1.5-7.5-5-7.5-9.5V6z', chat: 'M4 5h16v11H11l-5 4v-4H4z', screen: 'M3 5h18v12H3zM9 21h6M12 17v4', store: 'M4 6.5c0-1.9 3.6-3.5 8-3.5s8 1.6 8 3.5s-3.6 3.5-8 3.5s-8-1.6-8-3.5M4 6.5v11c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5v-11M4 12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5',
    cloud: 'M7 18.5a4.5 4.5 0 0 1-.5-9a6 6 0 0 1 11.5 1.5a3.8 3.8 0 0 1-.5 7.5z', clock: 'M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17M12 7.5V12l3 2', key: 'M8 11a4 4 0 1 0 0 8a4 4 0 0 0 0-8M11 12l8-8M16 7l3 3', search: 'M11 4.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13M20 20l-4.2-4.2',
    bot: 'M5 8.5h14v10H5zM12 8.5V5M12 4.5h.01M9 13h.01M15 13h.01M9.5 16h5M2.5 12v3M21.5 12v3', check: 'M5 12.5l4.5 4.5L19 7', cross: 'M6 6l12 12M18 6L6 18', box: 'M4 8l8-4l8 4v8l-8 4l-8-4zM4 8l8 4l8-4M12 12v8', voice: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M6 11a6 6 0 0 0 12 0M12 17v4', dot: 'M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6',
  }
  const pic = (name) => svgIcon(ICON[name] || ICON.dot, 'ts-ic')
  const str = (v) => String(v == null ? '' : v).trim()

  /* ── 목록 ── */
  const day = (d) => { const m = DATE.test(d) ? d.split('-').map(Number) : null; return m ? m[1] + '월 ' + m[2] + '일' : '' }
  function rows() {
    return str(h.index()).split('\n').map((l) => {
      const p = str(l).split(SEP), at = parseTime(p[0]), sec = Number(p[2])
      return isFinite(at) && DATE.test(p[1]) && sec > 0 && p[3] ? { id: p[1], at, sec, title: p[3], line: p.slice(4).join(SEP) } : null
    }).filter(Boolean).sort((a, b) => (a.id < b.id ? 1 : -1))
  }
  // 저널의 글 — 최근 14일(journal.js 가 자른다). 그 안에 하나도 없으면 가장 최근 것 하나는 남긴다
  const posts = () => rows().map((r, i) => ({ id: 't:' + r.id, kind: 'tech', key: '', at: r.at, title: r.title, text: r.line, tech: r.id, keep: i === 0, past: i === 0 && rows().length > 1 }))
  const latest = () => rows()[0] || null

  /* ── 해설 한 편 ── */
  const made = new Map(), stamp = new Map() // stamp: 그 글을 받을 때 목록에 적힌 만든 때 — 같은 날 다시 만들면 달라진다
  const madeAt = (id) => (rows().find((r) => r.id === id) || {}).at
  function load(id) {
    if (!made.has(id)) {
      const p = Promise.resolve().then(() => h.body(id)).then((s) => { const v = shape(s); if (!v) throw new Error('해설의 꼴이 맞지 않음'); return v })
      made.set(id, p); stamp.set(id, madeAt(id))
      p.catch(() => made.delete(id)) // 다음에 다시
      while (made.size > 12) made.delete(made.keys().next().value)
    }
    return made.get(id)
  }
  function shape(s) {
    if (typeof s === 'string') { try { s = JSON.parse(s) } catch (e) { return null } }
    if (!s || s.v !== 1 || !Array.isArray(s.beats) || !s.beats.length || !Array.isArray(s.scenes)) return null
    return { ...s, beats: s.beats.filter((b) => b && str(b.cap)).map((b) => ({ ...b, sec: Math.max(1.5, Number(b.sec) || 4), on: Array.isArray(b.on) ? b.on : [], scene: s.scenes[b.scene] ? b.scene : null, at: Number(b.at) || 0 })), film: s.film && Number(s.film.sec) > 0 ? s.film : null, cast: s.cast || {}, sources: Array.isArray(s.sources) ? s.sources : [] }
  }

  /* ── 장면 틀 ── 모델은 틀의 이름과 낱말만 고르고, 그림과 움직임은 여기서 정한다. light(켤 것들) — 지금 말하는 것 · 이미 말한 것 · 아직 */
  const word = (t, sub) => [el('b', { text: t }), sub ? el('span', { text: sub }) : null]
  const BUST = 'M50 13c-10 0-17 8-17 19c0 8 3 14 8 18v6c-3 4-9 6-16 8c-12 4-17 12-18 28h86c-1-16-6-24-18-28c-7-2-13-4-16-8v-6c5-4 8-10 8-18c0-11-7-19-17-19z' // 누구의 얼굴도 아닌 그림자
  const TALK = '이해를 돕기 위해 구성한 인터뷰'
  const node = (x, i) => el('div', { class: 'ts-n', 'data-i': i }, [pic(x.icon), el('div', {}, word(x.t, x.s))])
  const FIG = {
    word: (c) => el('div', { class: 'ts-f ts-word' }, [el('div', { class: 'ts-n ts-term', 'data-i': 0 }, el('b', { text: c.items[0].t })), c.items[1] ? el('div', { class: 'ts-n', 'data-i': 1 }, [el('i', { text: '뜻' }), el('p', { text: c.items[1].t })]) : null, c.items[2] ? el('div', { class: 'ts-n ts-like', 'data-i': 2 }, [el('i', { text: '비유하면' }), el('p', { text: c.items[2].t })]) : null]),
    flow: (c) => el('div', { class: 'ts-f ts-flow' }, c.items.flatMap((x, i) => [i ? el('div', { class: 'ts-arrow', 'data-a': i }, el('u')) : null, node(x, i)])),
    compare: (c) => el('div', { class: 'ts-f ts-two' }, c.items.slice(0, 2).map((x, i) => el('div', { class: 'ts-n ts-side', 'data-i': i }, [el('div', { class: 'ts-side-h' }, [pic(x.icon), el('b', { text: x.t })]), el('ul', {}, (x.rows || []).map((r, k) => el('li', { style: '--d:' + k * .18 + 's', text: r })))]))),
    sift: (c) => el('div', { class: 'ts-f ts-sift' }, [node(c.items[0], 0), el('div', { class: 'ts-rain', 'aria-hidden': 'true' }, Array.from({ length: 14 }, (_, k) => el('u', { class: k % 4 === 1 ? 'bad' : '', style: '--x:' + (6 + (k * 37) % 88) + '%;--d:-' + ((k * .47) % 3.2).toFixed(2) + 's' }))),
      el('div', { class: 'ts-n ts-sieve', 'data-i': 1 }, [pic(c.items[1].icon), el('div', {}, word(c.items[1].t, c.items[1].s))]), el('div', { class: 'ts-out' }, c.items.slice(2, 4).map((x, k) => node({ icon: k ? 'cross' : 'check', ...x }, k + 2)))]),
    loop: (c) => el('div', { class: 'ts-f ts-loop' + (c.items.length > 4 ? ' is-many' : ''), style: '--n:' + c.items.length }, [el('div', { class: 'ts-ring', 'aria-hidden': 'true' }, el('u')), ...c.items.map((x, i) => { const n = node(x, i); n.style.setProperty('--k', i); return n })]),
    stack: (c) => el('div', { class: 'ts-f ts-stack' + (c.items.some((x) => x.t.length > 10) ? ' is-wide' : '') }, c.items.map((x, i) => node(x, i))),
    bars: (c) => { const top = Math.max(...c.items.map((x) => Number(x.v) || 0), 1); return el('div', { class: 'ts-f ts-bars' + (c.items.length > 4 || c.items.some((x) => String(x.s || '').length > 7) ? ' is-wide' : '') }, c.items.map((x, i) => el('div', { class: 'ts-n', 'data-i': i }, [el('b', { text: x.t }), el('div', { class: 'ts-bar' }, el('u', { style: '--w:' + Math.max(2, Math.round((Number(x.v) || 0) / top * 100)) + '%' })), el('strong', { class: 'num', text: x.s || String(x.v) })]))) },
  }
  FIG.talk = (c) => el('div', { class: 'ts-f ts-talk' }, c.items.map((x, i) => { const b = svgIcon(BUST, 'ts-bust'); b.setAttribute('viewBox', '0 0 100 92'); return el('div', { class: 'ts-n ts-seat', 'data-i': i }, [el('div', { class: 'ts-shade', 'aria-hidden': 'true' }, [b, el('span', { class: 'ts-wave' }, [0, 1, 2, 3, 4].map((k) => el('u', { style: '--d:-' + k * .17 + 's' })))]), el('div', {}, word(x.t, x.s))]) }))
  // 글은 모델이 쓰므로 길이가 날마다 다르다 — 칸이 장면의 자리를 벗어나거나 서로 겹치면 맞을 때까지 장면만 줄인다(가장 긴 글까지 화면 시험이 본다)
  const tidy = (f) => {
    const R = (n) => n.getBoundingClientRect(), F = R(f), all = [...f.querySelectorAll('.ts-n')].map(R)
    return !F.height || (all.every((a, i) => a.top >= F.top - 1 && a.bottom <= F.bottom + 1 && a.left >= F.left - 1 && a.right <= F.right + 1 && all.slice(i + 1).every((b) => a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1))
      && [...f.querySelectorAll('.ts-n, .ts-n b, .ts-n span, .ts-n strong, .ts-n p, .ts-n li')].every((n) => n.scrollWidth <= n.clientWidth + 1 || getComputedStyle(n).display === 'inline'))
  }
  function squeeze(f) {
    for (const z of [1, .93, .86, .8, .74, .68, .62, .56]) { f.style.setProperty('--z', z); if (tidy(f)) return }
  }
  const room = window.ResizeObserver ? new ResizeObserver((l) => l.forEach((e) => { const f = e.target.querySelector('.ts-scene:not(.out) .ts-f'); if (f) squeeze(f) })) : null
  const fits = (c) => c && FIG[c.kind] && Array.isArray(c.items) && c.items.length >= ({ word: 1, talk: 1, sift: 4, compare: 2, loop: 3 }[c.kind] || 2)
  function light(fig, on, was) {
    fig.querySelectorAll('.ts-n').forEach((n) => { const i = Number(n.dataset.i); n.classList.toggle('now', on.includes(i)); n.classList.toggle('was', !on.includes(i) && was.has(i)) })
    fig.querySelectorAll('.ts-arrow').forEach((n) => { const i = Number(n.dataset.a); n.classList.toggle('now', on.includes(i)); n.classList.toggle('was', !on.includes(i) && was.has(i)) })
    const r = fig.querySelector('.ts-ring')
    if (r && on.length) r.style.setProperty('--at', Math.max(...on))
  }

  // 인터뷰의 말이면 그 사람(「개발자 A」) — 이름은 장면 자료에 있다(수집기 techmake.ROLES). 실제 사람이 아니라서 어디서나 「구성한 인터뷰」를 함께 적는다
  const guest = (s, b) => (b.who === 'guest' && b.scene !== null && s.scenes[b.scene].kind === 'talk' ? s.scenes[b.scene].items[b.on[0]] || null : null)

  // 같은 일의 기록은 제목을 한 번만 — 「제목」 제안서 · 스펙
  function cites(list) {
    const by = new Map()
    list.forEach((x) => { const t = str(x.label), i = t.lastIndexOf('」') + 1, k = t.slice(0, i); by.set(k, [...(by.get(k) || []), t.slice(i).trim()]) })
    return [...by].map(([k, v]) => str(k + ' ' + v.join(SEP))).join(', ')
  }

  /* ── 영상 받기 ── 받은 것은 몇 개만 든다. 내린 해설의 영상은 refresh 가 바로 버린다 */
  const reels = new Map()
  const toss = (k) => { const p = reels.get(k); reels.delete(k); if (p) p.then((u) => URL.revokeObjectURL(u), () => {}) }
  function reel(f, id) {
    if (!reels.has(id)) {
      const p = Promise.resolve().then(() => h.film.get(f, id)).then((b) => URL.createObjectURL(b.type === 'video/mp4' ? b : new Blob([b], { type: 'video/mp4' })))
      reels.set(id, p); p.catch(() => reels.delete(id))
      while (reels.size > KEEP) toss(reels.keys().next().value)
    }
    return reels.get(id)
  }
  const ahead = (id) => load(id).then((s) => (s.film && h.film && !still.matches && h.film.can() ? reel(s.film, id) : null)).catch(() => {}) // TV 모드가 앞 차례에서 미리 받는다

  /* ── 트는 자리 ── TV 모드의 한 차례와 저널에서 연 화면이 함께 쓴다. 그림과 자막은 늘 그리고, 영상이 있으면 그 위에 얹어 영상의 때를 따라간다
     opt: onend() 끝 · onbeat(i, n) · sound 소리로 시작할지 · onvoice() 소리 단추가 달라짐 · made 얼굴과 목소리가 든 영상을 찍는 중.
     → { node, play, pause, step, sound, ask, voice, left(ms), total(ms), story, close, state } */
  function stage(id, opt = {}) {
    const row = rows().find((r) => r.id === id) || { id, sec: 120, title: '', line: '' }
    const N = { cap: el('p', { class: 'ts-cap', 'aria-live': 'off' }), who: el('div', { class: 'ts-who' }), view: el('div', { class: 'ts-view' }) }
    N.band = el('div', { class: 'ts-band' })
    N.node = el('article', { class: 'ts', 'data-tech': id }, [N.view, el('footer', { class: 'ts-low' }, [el('div', { class: 'ts-name' }, [N.band, N.who]), N.cap])])
    let s = null, at = 0, playing = false, over = false, since = 0, spent = 0, timer = 0, scene = undefined, fig = null, lit = new Set(), face = null, want = !!opt.sound, dead = false
    let film = null, due = '' // film = 얹은 <video>, due = 영상이 어떤가: '' 없음 · 'ask' 허락 전 · 'wait' 받는 중 · 'on'
    const secs = () => (film ? s.film.sec : s ? s.beats.reduce((n, b) => n + b.sec, 0) + s.beats.length * GAP / 1000 : row.sec)
    const left = () => { if (film) return Math.max(0, (s.film.sec - film.currentTime) * 1000); if (!s) return row.sec * 1000 / fast(); let n = 0; for (let k = at; k < s.beats.length; k++) n += s.beats[k].sec * 1000 + GAP; return Math.max(0, n / fast() - spent - (playing && since ? performance.now() - since : 0)) + (due === 'wait' ? FILM_WAIT : 0) }
    // 여닫는 장면 — 진행자가 스튜디오에 있다. 얼굴은 영상을 찍는 자리(h.face)에서만 그리고, 보는 화면은 영상에서 보인다
    // kind: open 여는 말(인터뷰로 시작하면 그 어려움을, 아니면 기술 이름을 크게) · turn 인터뷰 뒤에 기자에게 넘기는 말(들은 어려움 아래에 그것을 푸는 방법) · close 맺는 말
    function desk(kind) {
      const close = kind === 'close', talk = s && s.scenes.find((x) => x.kind === 'talk'), hard = kind === 'turn' && talk ? talk.items.map((i) => str(i.s)).filter(Boolean) : []
      const t = (kind === 'open' && talk && talk.title) || (s ? s.topic || s.title : row.title), src = close && s ? s.scenes.filter((x) => x.kind !== 'talk').map((x) => x.title).filter(Boolean) : null
      N.face = el('div', { class: 'ts-face' })
      return el('div', { class: 'ts-studio' }, [el('div', { class: 'ts-back' }), N.face, el('div', { class: 'ts-desk' }), el('div', { class: 'ts-screen' }, hard.length
        ? [el('ul', { class: 'ts-hard' }, hard.map((x, i) => el('li', { style: '--d:' + (.1 + i * .2) + 's' }, [pic('cross'), el('span', { text: x })]))), el('p', { class: 'ts-day', text: '이 어려움을 푸는 방법' }), el('b', { class: 'ts-big long', text: t })]
        : src
        ? [el('ol', { class: 'ts-sum' }, src.map((x, i) => el('li', { style: '--d:' + (.2 + i * .25) + 's' }, [el('i', { text: i + 1 }), el('span', { text: x })]))), s.sources.length ? el('p', { class: 'ts-src', text: '참고한 자료: ' + cites(s.sources) }) : null, el('p', { class: 'ts-src', text: '글 · 그림 · 목소리는 AI로 만들었어요.' })]
        : [el('p', { class: 'ts-day', text: day(id) + ' 해설' }), el('b', { class: 'ts-big' + (t.length > 11 ? ' long' : ''), text: t }), el('p', { class: 'ts-line', text: s ? s.line : row.line })])])
    }
    function draw() {
      const b = s ? s.beats[at] : null, c = b && b.scene !== null && b.who !== 'anchor' ? b.scene : null, said = (x) => x.who !== 'anchor', key = c === null ? (!s || !s.beats.slice(0, at).some(said) ? 'open' : s.beats.slice(at).some(said) ? 'turn' : 'close') : c
      if (key !== scene) {
        scene = key; lit = new Set(); fig = null
        const x = c === null ? null : s.scenes[c]
        const v = !x || !fits(x) ? desk(key) : el('div', { class: 'ts-scene' }, [el('h2', {}, [el('span', { text: x.title || s.title }), x.kind === 'talk' || x.example ? el('em', { text: x.kind === 'talk' ? TALK : '이해를 돕기 위해 지어낸 예' }) : null]), fig = FIG[x.kind](x)])
        v.classList.add('in')
        const old = [...N.view.children]
        N.view.append(v)
        if (fig) squeeze(fig)
        old.forEach((o) => { if (still.matches) return o.remove(); o.classList.add('out'); setTimeout(() => o.remove(), 380) })
        if (!fig && face) N.face.prepend(face.node)
      }
      N.node.classList.toggle('is-studio', !fig)
      const head = s ? s.title : row.title
      N.band.replaceChildren(el('em', { text: key === 'close' ? '정리' : key === 'turn' ? '새 기술' : '오늘의 기술' }), el('h1', { class: head.length > 20 ? 'long' : '', text: head }))
      if (!b) { N.cap.textContent = ''; N.who.replaceChildren(); return }
      if (fig) { light(fig, b.on, lit); b.on.forEach((i) => lit.add(i)) }
      const anchor = b.who === 'anchor', one = guest(s, b), name = one ? one.t : (anchor ? s.cast.anchor : s.cast.reporter) || ''
      N.who.replaceChildren(el('b', { text: name }), el('span', { text: (anchor ? '진행' : one ? '구성한 인터뷰' : '해설') + (!film && !opt.made ? '' : anchor ? ' · AI로 만든 진행자' : ' · AI로 만든 목소리') }))
      N.cap.replaceChildren(el('span', { text: b.cap }))
      if (opt.onbeat) opt.onbeat(at, s.beats.length)
    }
    const say = (v) => { if (due === v) return; due = v; if (opt.onvoice) opt.onvoice() }
    /* 문장 하나 — 정해 둔 길이만큼. 영상이 얹혀 있으면 영상이 넘긴다 */
    function speak() {
      clearTimeout(timer)
      if (!playing || !s) return
      since = performance.now()
      if (film) return roll()
      if (due === 'wait') { timer = setTimeout(() => { say(''); speak() }, FILM_WAIT); return }
      timer = setTimeout(next, Math.max(0, s.beats[at].sec * 1000 / fast() - spent))
    }
    function next() {
      clearTimeout(timer); spent = 0
      if (at >= s.beats.length - 1) return finish()
      since = performance.now(); at++; draw(); speak()
    }
    function finish() { clearTimeout(timer); playing = false; over = true; if (opt.onend) opt.onend() }
    /* 영상 얹기 — 못 받거나 막히면 걷어 내고 그 문장부터 자막으로 */
    function thread() {
      if (!h.film || !s.film || dead || still.matches) return // 움직임 줄이기를 켠 컴퓨터에서는 영상을 쓰지 않는다(journal-tv FR-008) — 자막과 그림으로
      if (!h.film.can()) return say('ask')
      say('wait')
      reel(s.film, id).then((url) => {
        if (dead || due !== 'wait') return
        const v = film = el('video', { playsinline: '', preload: 'auto', disablepictureinpicture: '', 'aria-label': s.title + ' — 영상' })
        v.muted = !want; v.src = url
        const mine = (f) => () => { if (film === v) f() }
        v.addEventListener('timeupdate', mine(sync)); v.addEventListener('ended', mine(finish)); v.addEventListener('error', mine(bare))
        v.addEventListener('playing', mine(() => N.node.classList.add('is-film'))) // 첫 그림이 나온 뒤에 덮는다
        N.reel = el('div', { class: 'ts-reel' }, v); N.node.append(N.reel)
        if (s.beats[at].at > 0 && at) v.currentTime = s.beats[at].at
        say('on'); draw(); speak()
      }).catch(() => { if (!dead && due === 'wait') { say(''); speak() } })
    }
    function roll() {
      const v = film
      v.play().catch((e) => { if (film !== v || !playing || (e && e.name === 'AbortError')) return; if (v.muted) return bare(); want = false; v.muted = true; if (opt.onvoice) opt.onvoice(); roll() }) // 브라우저가 소리를 막으면 소리 없이, 그래도 막으면 자막으로
      watch(v.currentTime)
    }
    // 틀고 있다는데 나아가지 않으면(그 컴퓨터의 소리 장치가 멎으면 영상도 선다) 소리 없이 한 번 더, 그래도 서 있으면 자막으로
    function watch(was) {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const v = film
        if (!v || !playing) return
        if (document.hidden || v.currentTime !== was) return watch(v.currentTime)
        if (v.muted) return bare()
        want = false; v.muted = true; if (opt.onvoice) opt.onvoice(); roll()
      }, STALL)
    }
    function bare() { strip(); spent = 0; say(''); draw(); speak() }
    function strip() { if (!film) return; const v = film; film = null; v.pause(); v.removeAttribute('src'); v.load(); N.reel.remove(); N.node.classList.remove('is-film') }
    function sync() {
      const t = film.currentTime + .05
      let k = 0
      while (k < s.beats.length - 1 && s.beats[k + 1].at <= t) k++
      if (k !== at) { at = k; draw() }
    }
    function play() {
      if (playing || dead) return
      playing = true
      if (over) { over = false; at = 0; spent = 0; if (film) film.currentTime = 0; draw() }
      N.node.classList.add('is-on')
      if (s) speak(); else { since = performance.now(); clearTimeout(timer); timer = setTimeout(() => { if (!s) finish() }, WAIT) }
    }
    function pause() {
      if (!playing) return
      if (due !== 'wait') spent += since ? performance.now() - since : 0
      playing = false; clearTimeout(timer); if (film) film.pause()
      N.node.classList.remove('is-on')
    }
    function step(d) {
      if (!s) return
      clearTimeout(timer); spent = 0; over = false
      if (d > 0 && at >= s.beats.length - 1) { if (playing) { if (film) film.pause(); return finish() } return }
      at = Math.max(0, Math.min(s.beats.length - 1, at + d)); if (film) film.currentTime = s.beats[at].at; draw()
      if (playing) speak()
    }
    draw()
    if (room) room.observe(N.view) // 창 크기가 바뀌거나 이제 막 화면에 붙었을 때 다시 잰다
    load(id).then((v) => {
      if (dead) return
      s = v; scene = undefined; draw(); thread()
      if (opt.onready) opt.onready(s)
      if (playing) speak()
    }, () => { if (!dead) { N.cap.textContent = '해설을 불러오지 못했어요. 닫았다가 다시 열어 주세요.'; if (opt.onfail) opt.onfail() } })
    if (h.face) Promise.resolve(h.face(document)).then((f) => { if (!f || dead) return; face = f; if (!fig && N.face) N.face.prepend(f.node); N.node.classList.add('has-face'); draw() })
    return { node: N.node, play, pause, step, left, total: () => secs() * 1000 / (film ? 1 : fast()), get story() { return s },
      get voice() { return due === 'on' ? (want ? 'on' : 'off') : due === 'ask' ? 'ask' : '' }, // 소리 단추: 켜짐 · 꺼짐 · 먼저 허락받기 · 단추 없음
      sound(on) { want = on; if (film) film.muted = !on },
      ask: () => h.film.ask().then(() => { if (!dead && due === 'ask') { thread(); if (playing) speak() } }),
      close() { dead = true; playing = false; clearTimeout(timer); strip(); if (room) room.unobserve(N.view) },
      state: () => ({ id, at, n: s ? s.beats.length : 0, playing, scene, film: due, sound: !!film && !film.muted, over, face: !!face }) }
  }
  // 소리 단추 하나 — 저널과 TV 모드가 같은 말을 쓴다
  const SOUND = { on: ['sound', '소리 끄기'], off: ['mute', '소리 켜기'], ask: ['film', '영상으로 보기'] }

  /* ── 근거 ── 문장마다 어느 기록의 어느 글에서 왔는지 */
  const talk = (s) => el('ol', { class: 'ts-says' }, s.beats.map((b) => el('li', { class: b.who === 'anchor' ? 'is-anchor' : '' }, [guest(s, b) ? el('small', { text: '구성한 인터뷰 · ' + guest(s, b).t }) : null, el('p', { text: b.cap }), b.quote ? el('q', { text: b.quote }) : null, b.quote && b.from ? el('small', { text: b.from }) : null])))
  const proof = (s) => el('div', { class: 'ts-proof' }, [el('h1', { text: s.title }), el('p', { class: 'ts-note', text: '문장 아래 작은 글은 근거가 된 회사 기록의 이름과 글자 그대로 옮긴 원문이에요. 비유나 인사처럼 근거가 된 글이 없는 문장도 있어요.' + (s.scenes.some((x) => x.kind === 'talk') ? ' 인터뷰는 기록에 적힌 어려움을 지어낸 사람의 말로 옮긴 것이에요.' : '') + '' }), talk(s)])
  const shelf = (pick, now) => el('ol', { class: 'ts-shelf' }, rows().map((r) => el('li', {}, el('button', { type: 'button', 'data-tech-pick': r.id, 'aria-current': r.id === now ? 'true' : null, onclick: () => pick(r.id) }, [el('time', { text: day(r.id) }), el('b', { text: r.title }), el('span', { text: r.line })]))))

  /* ── 저널에서 열기 ── */
  const V = {}
  const btn = (id, icon, text, fn, cls) => el('button', { type: 'button', class: 'tv-b' + (cls ? ' ' + cls : ''), 'data-ts': id, onclick: fn }, [svgIcon(ICON[icon]), el('span', { text })])
  // 허락을 묻기 전에 무엇을 왜 묻는지 — 「영상으로 보기」가 보일 때만 단추 줄에 함께
  const noteOf = (id) => el('p', { class: 'ts-ask', id, hidden: true })
  function notes(n, b, v) { n.hidden = v !== 'ask' || !h.filmNote; if (!n.hidden && !n.textContent) n.textContent = h.filmNote(); if (n.hidden) b.removeAttribute('aria-describedby'); else b.setAttribute('aria-describedby', n.id) }
  const setBtn = (b, icon, text) => b.replaceChildren(svgIcon(ICON[icon]), el('span', { text }))
  function build() {
    V.b = { prev: btn('prev', 'prev', '앞 문장', () => V.cur.step(-1)), play: btn('play', 'pause', '멈춤', flip), next: btn('next', 'next', '다음 문장', () => V.cur.step(1)), ...(h.film ? { sound: btn('sound', 'mute', '소리 켜기', sound) } : {}),
      proof: btn('proof', 'quote', '근거 보기', () => side('proof')), list: btn('list', 'list', '지난 기술 해설', () => side('list')), end: btn('end', 'end', '닫기', () => close()) }
    V.segs = el('div', { class: 'tv-segs', 'aria-hidden': 'true' })
    V.stage = el('div', { class: 'tv-stage' }); V.side = el('div', { class: 'ts-side-panel', hidden: true, tabindex: '-1' })
    V.root = el('section', { class: 'tv hot ts-open', id: 'techView', role: 'dialog', 'aria-modal': 'true', 'aria-label': '오늘의 기술', tabindex: '-1', hidden: true }, [V.top = el('header', { class: 'tv-top' }), V.stage, el('footer', { class: 'tv-foot' }, [V.segs, el('div', { class: 'tv-bar', role: 'toolbar', 'aria-label': '해설 조작' }, [...Object.values(V.b), V.note = noteOf('tsAsk')])]), V.side])
    document.body.append(V.root)
    window.addEventListener('keydown', (e) => {
      if (V.root.hidden || e.metaKey || e.ctrlKey || e.altKey) return
      const inBtn = document.activeElement && document.activeElement.tagName === 'BUTTON', take = (f) => { e.preventDefault(); e.stopPropagation(); f() }
      if (e.key === 'Escape') return take(() => (V.side.hidden ? close() : side('')))
      if (e.key === 'Tab') { const f = [...(V.side.hidden ? V.root : V.side).querySelectorAll('button')].filter((n) => n.getClientRects().length), k = f.indexOf(document.activeElement); if (f.length && (k < 0 || (e.shiftKey ? k === 0 : k === f.length - 1))) take(() => f[e.shiftKey ? f.length - 1 : 0].focus()); return }
      if (!V.side.hidden) { e.stopPropagation(); return }
      if (e.key === ' ' && !inBtn) return take(flip)
      if (e.key === 'ArrowRight') return take(() => V.cur.step(1))
      if (e.key === 'ArrowLeft') return take(() => V.cur.step(-1))
      e.stopPropagation()
    }, true)
    document.addEventListener('visibilitychange', () => { if (!V.root.hidden && document.hidden && V.cur.state().playing) flip() })
  }
  function look() {
    const st = V.cur.state()
    setBtn(V.b.play, st.playing ? 'pause' : 'play', st.playing ? '멈춤' : st.over ? '다시 보기' : '이어 보기')
    if (V.b.sound) { const v = V.cur.voice; V.b.sound.hidden = !v; if (v) setBtn(V.b.sound, ...SOUND[v]); notes(V.note, V.b.sound, v) }
    V.b.proof.disabled = !V.cur.story
    V.b.prev.disabled = !st.at; V.b.next.disabled = !st.n || st.at >= st.n - 1
    V.segs.replaceChildren(...Array.from({ length: st.n }, (_, k) => el('i', { class: k < st.at || st.over ? 'done' : k === st.at ? 'now' : '' }, el('u'))))
  }
  function flip() { const c = V.cur; if (c.state().playing) c.pause(); else c.play(); look() }
  function sound() { const c = V.cur; if (c.voice === 'ask') return c.ask().then(look, (e) => h.toast(e.message)); V.loud = c.voice !== 'on'; c.sound(V.loud); look() }
  function side(what) {
    if (what && V.cur.state().playing) V.cur.pause()
    V.side.hidden = !what
    clear(V.side)
    if (!what) { look(); V.root.focus({ preventScroll: true }); return }
    V.side.append(el('div', { class: 'tv-lh' }, btn('back', 'back', '해설로 돌아가기', () => side(''))), what === 'proof' ? proof(V.cur.story) : el('div', { class: 'ts-proof' }, [el('h1', { text: '지난 기술 해설' }), shelf((id) => { side(''); show(id) }, V.id)]))
    look(); V.side.querySelector('button').focus({ preventScroll: true })
  }
  function show(id) {
    if (V.cur) V.cur.close()
    const r = rows().find((x) => x.id === id)
    V.id = id; V.at = (r || {}).at
    V.cur = null
    const c = V.cur = stage(id, { sound: V.loud, onbeat: () => look(), onend: () => look(), onready: () => look(), onfail: () => look(), onvoice: () => look() })
    V.stage.replaceChildren(c.node)
    V.top.replaceChildren(el('div', { class: 'tv-tag' }, [el('span', { class: 'tv-k tv-plan' }, [svgIcon(KIND[2]), KIND[0]]), r ? el('time', { title: fmtFull(r.at), text: day(id) }) : '']))
    V.cur.play(); look()
  }
  function open(id, from) {
    if (!V.root) build()
    V.loud = false // 소리는 사람이 켤 때만 — 저절로 나지 않는다
    if (V.root.hidden) {
      V.from = from || document.activeElement
      V.root.hidden = false
      document.documentElement.classList.add('tv-lock')
      if (h.frame) h.frame(true)
      if (h.layer) h.layer(true, () => close(true))
    }
    V.side.hidden = true; clear(V.side); show(id || (latest() || {}).id)
    V.root.focus({ preventScroll: true })
  }
  function openList(from) { open(null, from); side('list') }
  function close(fromBack) {
    if (!V.root || V.root.hidden) return
    V.cur.close(); V.root.hidden = true; V.stage.replaceChildren(); V.side.hidden = true
    document.documentElement.classList.remove('tv-lock')
    if (h.frame) h.frame(false)
    if (h.layer && fromBack !== true) h.layer(false)
    if (V.from && V.from.isConnected) V.from.focus({ preventScroll: true })
  }
  // 내렸거나 같은 날 다시 만든 해설은 글도 영상도 버리고, 띄워 둔 화면에서도 곧바로 사라진다
  function refresh() {
    const at = new Map(rows().map((r) => [r.id, r.at])), old = [...stamp.keys()].filter((k) => !at.has(k) || at.get(k) !== stamp.get(k))
    old.forEach((k) => { toss(k); made.delete(k); stamp.delete(k) })
    if (V.root && !V.root.hidden && (!at.has(V.id) || V.at !== at.get(V.id))) close()
  }
  return { KIND, rows, posts, latest, ahead, stage, SOUND, noteOf, notes, loud: !!h.film, proof, shelf, open, openList, close, refresh, has: () => rows().length > 0, state: () => (V.cur && !V.root.hidden ? { ...V.cur.state(), side: !V.side.hidden } : null) }
}

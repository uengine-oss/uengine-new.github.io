// Process GPT Lite 소개 페이지: 만져 보는 미리 보기와 접힌 대목 열기. 서버를 부르지 않고 정해 둔 예시만 보여 준다.
(function () {
  var box = document.getElementById('try'); if (!box) return;
  var app = box.querySelector('.lp-app'), main = box.querySelector('[data-main]');
  var all = function (q, el) { return [].slice.call((el || box).querySelectorAll(q)); };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 이야기마다: 누구의 화면인지, 몇째 단계인지, 단계의 첫 장면, 프로세스 탭이 시작되는 장면, 맡길 일 목록을 감추는 장면
  var TALE = {
    q: { who: { 3: 'b', 5: 'c', 7: 'c', 8: 'c', 9: 'c', 10: 'c' }, step: { 1: 1, 2: 1, 3: 2, 4: 3, 5: 3, 6: 3, 7: 4, 8: 5, 9: 5, 10: 5 }, first: { 1: 1, 2: 3, 3: 4, 4: 7, 5: 8 }, map: 7, last: 10, solo: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
    t: { who: { 3: 'b', 4: 'c' }, step: { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 4 }, first: { 1: 1, 2: 3, 3: 4, 4: 5 }, map: 6, last: 6, solo: [3, 4, 6] }
  };
  var story = 'q', reached = 1, run = 0;
  var wait = function (ms, f) { var mine = run; setTimeout(function () { if (mine === run) f(); }, calm ? 0 : ms); };
  function scene(n) { return n === 1 ? box.querySelector('[data-scene="1"]') : box.querySelector('[data-story="' + story + '"][data-scene="' + n + '"]'); }
  function show(n, quiet) {
    var K = TALE[story], G = story + n; run++; reached = Math.max(reached, K.step[n]);
    all('[data-scene]').forEach(function (s) { s.hidden = s !== scene(n); });
    all('[data-guide]').forEach(function (g) { g.hidden = g.getAttribute('data-guide') !== G; });
    all('[data-step]').forEach(function (b) { var i = +b.getAttribute('data-step'); b.disabled = i > reached; if (i === K.step[n]) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    var who = K.who[n] || 'a';
    app.setAttribute('data-person', who); app.setAttribute('data-at', n); app.setAttribute('data-tale', story); app.classList.toggle('solo', K.solo.indexOf(n) >= 0);
    all('[data-who]').forEach(function (e) { e.hidden = e.getAttribute('data-who') !== who; if (!e.hidden) box.querySelector('[data-face]').textContent = e.textContent.charAt(0); });
    all('[data-tab]').forEach(function (t) { t.classList.toggle('on', (t.getAttribute('data-tab') === 'process') === (n >= K.map)); });
    main.scrollTop = 0;
    if (n === 2) work();
    if (story === 'q') quote(n);
    if (story === 't' && n === 4 && !scene(4).querySelector('[data-busy]').hidden) redrawn(scene(4));
    if (!quiet) { main.setAttribute('aria-label', box.querySelector('[data-guide="' + G + '"]').textContent); main.focus({ preventScroll: true }); seat(); }
  }
  // 긴 화면의 아래에서 눌렀으면 새 화면의 처음(안내 글)부터 보이게 올린다
  function seat() { var y = box.getBoundingClientRect().top; if (y < 60) window.scrollBy({ top: y - 84, behavior: 'instant' }); }
  // 견적서: 여기 숫자 하나에서 모든 화면의 금액을 셈한다
  var START = { q1: 120, p1: 12000, q2: 60, p2: 15000 }, MAX = { q1: 9999, p1: 9999999, q2: 9999, p2: 9999999 }, quoteNow, past, plan = 1, reply = 'ok';
  function won(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, ','); }
  function copy(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
  function paint(skip) {
    var s = quoteNow, ship = reply === 'ship' ? 80000 : 0, v = { a1: s.q1 * s.p1, a2: s.q2 * s.p2 };
    ['q1', 'p1', 'q2', 'p2'].forEach(function (k) { v[k] = s[k]; }); v.ship = 80000;
    all('[data-v]').forEach(function (e) {
      var k = e.getAttribute('data-v'), sub = v.a1 + v.a2 + (e.closest('[data-scene="6"]') ? ship : 0), vat = Math.round(sub * .1);
      e.textContent = won(k === 'sub' ? sub : k === 'vat' ? vat : k === 'sum' ? sub + vat : v[k]);
    });
    all('[data-in]').forEach(function (e) { if (e !== skip) e.value = won(s[e.getAttribute('data-in')]); });
    all('[data-undo]').forEach(function (b) { b.disabled = !past.length; });
    all('[data-shiprow]').forEach(function (r) { r.hidden = !ship; });
    all('[data-said]').forEach(function (e) { e.hidden = e.getAttribute('data-said') !== reply; });
  }
  function change(next, skip) { var d = Object.keys(next).some(function (k) { return next[k] !== quoteNow[k]; }); if (d) { past.push(copy(quoteNow)); quoteNow = next; } paint(skip); return d; }
  function press(list, on, name) { list.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute(name) === on)); }); }
  function setPlan(n) { plan = +n; press(all('[data-lever]'), String(n), 'data-lever'); all('[data-plan]').forEach(function (e) { e.hidden = e.getAttribute('data-plan') !== String(n); }); }
  function quote(n) {
    all('[data-edited]').forEach(function (e) { e.hidden = true; }); paint();
    toNeck();
  }
  // 좁은 화면의 보드는 병목 열부터 보인다. 휴대폰을 돌려 너비가 바뀌어도 다시 맞춘다
  function toNeck() { all('.lp-board').forEach(function (b) { var c = b.querySelector('.neck'); if (b.offsetParent && c) b.scrollLeft = c.offsetLeft; }); }
  var wide = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth !== wide) { wide = window.innerWidth; toNeck(); } });
  box.addEventListener('focusin', function (e) { if (e.target.hasAttribute('data-in')) e.target.select(); });
  box.addEventListener('input', function (e) {
    var k = e.target.getAttribute('data-in'); if (!k) return;
    var s = copy(quoteNow); s[k] = Math.min(MAX[k], +e.target.value.replace(/[^0-9]/g, '')); change(s, e.target);
  });
  box.addEventListener('focusout', function (e) { if (e.target.hasAttribute('data-in')) paint(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute('data-in')) { e.preventDefault(); e.target.blur(); e.target.focus(); } });
  function work() {
    var s = scene(2), lines = all('li', s), late = s.querySelector('.lp-late');
    lines.forEach(function (l) { l.hidden = true; }); late.hidden = true;
    lines.forEach(function (l, i) { wait(450 * (i + 1), function () { l.hidden = false; }); });
    wait(1900, function () { late.hidden = false; main.scrollTo({ top: main.scrollHeight, behavior: calm ? 'auto' : 'smooth' }); });
  }
  function redrawn(s) { s.querySelector('[data-busy]').hidden = true; s.querySelector('.lp-go').disabled = false; all('[data-story="' + story + '"] [data-added]').forEach(function (r) { r.hidden = false; }); }
  function pick(v) { all('[data-story="' + story + '"] [data-pick]').forEach(function (t) { t.textContent = v; }); }
  function choose(k) {
    story = k; reached = 1; quoteNow = copy(START); past = []; reply = 'ok'; setPlan(1); press(all('[data-reply]'), 'ok', 'data-reply'); press(all('[data-story="q"] [data-stage]'), 'ask', 'data-stage'); all('[data-story="q"] [data-say]').forEach(function (p) { p.hidden = p.getAttribute('data-say') !== 'ask'; }); paint();
    all('[data-of]').forEach(function (e) { e.hidden = e.getAttribute('data-of') !== k; });
    all('[data-pickstory]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pickstory') === k)); });
    all('[data-saying]').forEach(function (s) { s.hidden = s.getAttribute('data-saying') !== k; });
    all('[data-added],[data-fb],[data-busy]').forEach(function (e) { e.hidden = true; }); all('[data-feedback]').forEach(function (e) { e.hidden = false; });
    all('.lp-go').forEach(function (b) { b.disabled = false; });
    pick(scene(3).querySelector('[data-choose][aria-pressed="true"]').textContent);
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var at = b.closest('[data-scene]'), v;
    if ((v = b.getAttribute('data-pickstory'))) { choose(v); show(1, true); }
    else if ((v = b.getAttribute('data-to'))) { show(+v); if (window.gtag && (v === '2' || +v === TALE[story].last)) gtag('event', v === '2' ? 'lite_try_start' : 'lite_try_done', { story: story }); }
    else if ((v = b.getAttribute('data-step'))) show(TALE[story].first[v]);
    else if ((v = b.getAttribute('data-edit'))) { var s = copy(quoteNow); if (v === 'qty') s.q1 = 150; else { s.p1 = Math.round(s.p1 * .95); s.p2 = Math.round(s.p2 * .95); } at.querySelector('[data-edited]').hidden = !change(s); }
    else if (b.hasAttribute('data-undo')) { if (past.length) quoteNow = past.pop(); all('[data-edited]').forEach(function (e) { e.hidden = true; }); paint(); if (b.disabled) at.querySelector('[data-in]').focus(); }
    else if ((v = b.getAttribute('data-lever'))) setPlan(v);
    else if ((v = b.getAttribute('data-reply'))) { reply = v; press(all('[data-reply]'), v, 'data-reply'); paint(); }
    else if (b.hasAttribute('data-again')) { choose(story); show(1); }
    else if ((v = b.getAttribute('data-choose'))) { all('[data-choose]', at).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); pick(b.textContent); }
    else if ((v = b.getAttribute('data-stage'))) { all('[data-stage]', at).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); all('[data-say]', at).forEach(function (p) { p.hidden = p.getAttribute('data-say') !== v; }); if (story === 'q') at.querySelector('.lp-go').disabled = v === 'watch'; }
    else if (b.hasAttribute('data-feedback')) {
      var ok = at.querySelector('.lp-go'), busy = at.querySelector('[data-busy]');
      at.querySelector('[data-fb]').hidden = false; busy.hidden = false; b.hidden = true; ok.disabled = true; main.focus({ preventScroll: true });
      wait(1300, function () { redrawn(at); });
    }
  });
  choose('q'); show(1, true);

  // 접힌 대목 안을 가리키는 링크는 먼저 펼친다
  function open(hash) {
    var t; try { t = hash && hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return null; }
    if (!t) return null; var was = false;
    for (var d = t; d; d = d.parentElement) if (d.tagName === 'DETAILS' && !d.open) { d.open = true; was = true; }
    return was ? t : null;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && !a.classList.contains('plite-vlink')) { var t = open(a.hash); if (t) setTimeout(function () { t.scrollIntoView(); }, 60); }
  }, true);
  function land() { var t = open(location.hash); if (t) setTimeout(function () { t.scrollIntoView(); }, 300); }
  window.addEventListener('hashchange', land); land();
})();

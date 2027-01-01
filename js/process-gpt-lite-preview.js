// Process GPT Lite 소개 페이지: 만져 보는 미리 보기와 접힌 대목 열기. 서버를 부르지 않고 정해 둔 예시만 보여 준다.
(function () {
  var box = document.getElementById('try'); if (!box) return;
  var app = box.querySelector('.lp-app'), main = box.querySelector('[data-main]');
  var all = function (q, el) { return [].slice.call((el || box).querySelectorAll(q)); };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHO = { 3: 'b', 4: 'c' }, STEP = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 4 }, FIRST = { 1: 1, 2: 3, 3: 4, 4: 5 };
  var story = 'q', reached = 1, run = 0;
  var wait = function (ms, f) { var mine = run; setTimeout(function () { if (mine === run) f(); }, calm ? 0 : ms); };
  function scene(n) { return n === 1 ? box.querySelector('[data-scene="1"]') : box.querySelector('[data-story="' + story + '"][data-scene="' + n + '"]'); }
  function show(n, quiet) {
    run++; reached = Math.max(reached, STEP[n]);
    all('[data-scene]').forEach(function (s) { s.hidden = s !== scene(n); });
    all('[data-guide]').forEach(function (g) { g.hidden = g.getAttribute('data-guide') !== String(n); });
    all('[data-step]').forEach(function (b) { var i = +b.getAttribute('data-step'); b.disabled = i > reached; if (i === STEP[n]) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    var who = WHO[n] || 'a';
    app.setAttribute('data-person', who); app.setAttribute('data-at', n); app.classList.toggle('solo', n === 3 || n === 4 || n === 6);
    all('[data-who]').forEach(function (e) { e.hidden = e.getAttribute('data-who') !== who; if (!e.hidden) box.querySelector('[data-face]').textContent = e.textContent.charAt(0); });
    all('[data-tab]').forEach(function (t) { t.classList.toggle('on', (t.getAttribute('data-tab') === 'process') === (n === 6)); });
    main.scrollTop = 0;
    if (n === 2) work();
    if (n === 4 && !scene(4).querySelector('[data-busy]').hidden) redrawn(scene(4));
    if (!quiet) { main.setAttribute('aria-label', box.querySelector('[data-guide="' + n + '"]').textContent); main.focus({ preventScroll: true }); }
  }
  function work() {
    var s = scene(2), lines = all('li', s), late = s.querySelector('.lp-late');
    lines.forEach(function (l) { l.hidden = true; }); late.hidden = true;
    lines.forEach(function (l, i) { wait(450 * (i + 1), function () { l.hidden = false; }); });
    wait(1900, function () { late.hidden = false; main.scrollTo({ top: main.scrollHeight, behavior: calm ? 'auto' : 'smooth' }); });
  }
  function redrawn(s) { s.querySelector('[data-busy]').hidden = true; s.querySelector('.lp-go').disabled = false; all('[data-story="' + story + '"] [data-added]').forEach(function (r) { r.hidden = false; }); }
  function pick(v) { all('[data-story="' + story + '"] [data-pick]').forEach(function (t) { t.textContent = v; }); }
  function choose(k) {
    story = k; reached = 1;
    all('[data-pickstory]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pickstory') === k)); });
    all('[data-saying]').forEach(function (s) { s.hidden = s.getAttribute('data-saying') !== k; });
    all('[data-added],[data-fb],[data-busy]').forEach(function (e) { e.hidden = true; }); all('[data-feedback]').forEach(function (e) { e.hidden = false; });
    all('.lp-go').forEach(function (b) { b.disabled = false; });
    pick(scene(3).querySelector('[data-choose][aria-pressed="true"]').textContent);
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var at = b.closest('[data-scene]'), v;
    if ((v = b.getAttribute('data-pickstory'))) { choose(v); show(1, true); }
    else if ((v = b.getAttribute('data-to'))) { show(+v); if (window.gtag && (v === '2' || v === '6')) gtag('event', v === '2' ? 'lite_try_start' : 'lite_try_done', { story: story }); }
    else if ((v = b.getAttribute('data-step'))) show(FIRST[v]);
    else if (b.hasAttribute('data-again')) { choose(story); show(1); }
    else if ((v = b.getAttribute('data-choose'))) { all('[data-choose]', at).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); pick(b.textContent); }
    else if ((v = b.getAttribute('data-stage'))) { all('[data-stage]', at).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); all('[data-say]', at).forEach(function (p) { p.hidden = p.getAttribute('data-say') !== v; }); }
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

/* 이미지 크게 보기 다이얼로그 — 새 탭 대신 같은 페이지 위에 띄운다.
 * 대상: <a ... data-zoom> 로 감싼 이미지(href 가 큰 이미지), [data-zoom-img] 를 단 이미지,
 *       그리고 .feature-card 바로 아래의 이미지. 스크립트가 없으면 링크는 원래대로 새 탭으로 열린다. */
(function () {
  var lang = (document.documentElement.lang || 'ko').slice(0, 2);
  var T = lang === 'en' ? { close: 'Close', open: 'View larger' } : { close: '닫기', open: '크게 보기' };
  var dlg, img, cap, opener;

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'img-dialog';
    dlg.setAttribute('aria-label', T.open);
    dlg.innerHTML = '<button type="button" class="img-dialog-close" aria-label="' + T.close + '">✕</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(dlg);
    img = dlg.querySelector('img'); cap = dlg.querySelector('figcaption');
    dlg.querySelector('.img-dialog-close').addEventListener('click', close);
    // 이미지 밖(배경)을 누르면 닫힌다
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('img-dialog-open');
      img.removeAttribute('src');
      if (opener && opener.focus) opener.focus();
    });
  }
  function show(src, alt, from) {
    if (!dlg) build();
    if (typeof dlg.showModal !== 'function') { window.open(src, '_blank', 'noopener'); return; }
    opener = from;
    img.src = src; img.alt = alt || '';
    cap.textContent = alt || ''; cap.hidden = !alt;
    document.documentElement.classList.add('img-dialog-open');
    dlg.showModal();
  }
  function close() { if (dlg && dlg.open) dlg.close(); }

  function wire(el, src, alt) {
    el.classList.add('img-zoomable');
    if (el.tagName !== 'A') { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); }
    el.setAttribute('aria-label', (alt ? alt + ' — ' : '') + T.open);
    el.addEventListener('click', function (e) { e.preventDefault(); show(src, alt, el); });
    el.addEventListener('keydown', function (e) {
      if (el.tagName !== 'A' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(src, alt, el); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-zoom]').forEach(function (a) {
      var i = a.querySelector('img'); wire(a, a.getAttribute('href'), i ? i.alt : '');
    });
    document.querySelectorAll('img[data-zoom-img], .feature-card > img').forEach(function (i) {
      if (i.closest('a')) return;
      wire(i, i.getAttribute('data-zoom-img') || i.currentSrc || i.src, i.alt);
    });
  });
})();

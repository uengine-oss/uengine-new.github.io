/* 소프트웨어 공장 소개 페이지의 대표 영상(한국어 · 영문 페이지가 함께 읽는다).
   유튜브에 올린 뒤 아래 따옴표 안에 영상 번호만 넣으면 된다. 예: https://youtu.be/AbCdEfGhIjk → 'AbCdEfGhIjk'
   비어 있으면 「영상을 준비하고 있습니다」로 보이고 재생 단추는 나오지 않는다. */
var SF_VIDEO_ID = 'VRC8a4C72ck';

(function () {
    var box = document.getElementById('top-video'), btn = box && box.querySelector('.st-play');
    if (!btn || !SF_VIDEO_ID) return;
    var en = document.documentElement.lang === 'en', links = document.querySelectorAll('[data-sf-video-link]');
    function play() {
        if (!document.body.contains(btn)) return;
        var f = document.createElement('iframe');
        // 영문 자막을 유튜브에 올리면 영문 페이지는 자막을 켠 채 시작한다. 그때 영문 설명 글에도 자막이 있다고 적는다
        f.src = 'https://www.youtube.com/embed/' + SF_VIDEO_ID + '?autoplay=1&rel=0' + (en ? '&cc_load_policy=1&cc_lang_pref=en&hl=en' : '');
        f.title = btn.getAttribute('aria-label');
        f.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
        f.allowFullscreen = true;
        btn.replaceWith(f);
        f.focus();
    }
    box.classList.remove('is-wait');
    btn.disabled = false;
    btn.querySelector('[data-sf-video-wait]').remove();
    btn.addEventListener('click', play);
    links.forEach(function (a) { a.hidden = false; a.addEventListener('click', play); });
    // 첫 장면 그림은 유튜브의 것을 쓴다. 아직 없으면 지금 그림을 둔다
    var t = new Image();
    t.onload = function () { if (t.naturalWidth > 200) { btn.querySelector('img').src = t.src; box.classList.add('is-thumb'); } };
    t.src = 'https://i.ytimg.com/vi/' + SF_VIDEO_ID + '/maxresdefault.jpg';
})();

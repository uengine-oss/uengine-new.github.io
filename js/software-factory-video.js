/* 소프트웨어 공장 소개 페이지의 영상 둘(한국어 · 영문 페이지가 함께 읽는다).
   유튜브에 올린 뒤 아래 따옴표 안에 영상 번호만 넣으면 된다. 예: https://youtu.be/AbCdEfGhIjk → 'AbCdEfGhIjk'
   누르기 전에는 유튜브를 부르지 않는다. 표지 그림은 images/softwarefactory/n1.jpg 와 loop1.jpg.
   비어 있으면 「영상을 준비하고 있습니다」로 보이고 재생 단추는 나오지 않는다. */
var SF_VIDEO_ID = 'XzGvqjsggWw';      // 맨 위 소개 영상
var SF_LOOP_VIDEO_ID = 'eirwt1vVZYw';            // 「그로스 해킹 실습」 절의 영상

(function () {
    var en = document.documentElement.lang === 'en';
    function ready(boxId, id, links) {
        var box = document.getElementById(boxId), btn = box && box.querySelector('.st-play');
        if (!btn || !id) return;
        function play() {
            if (!document.body.contains(btn)) return;
            var f = document.createElement('iframe');
            f.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0' + (en ? '&hl=en' : '');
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
    }
    ready('top-video', SF_VIDEO_ID, document.querySelectorAll('[data-sf-video-link]'));
    ready('loop-video', SF_LOOP_VIDEO_ID, []);
})();

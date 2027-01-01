#!/usr/bin/env python3
"""Assemble an English page from a Korean source page + translations.

  apply.py <src.html> <segments.json> <tm.json> <out.html>

- splices the English text into the exact byte ranges recorded by extract.py
- rewrites relative asset paths (one directory deeper: en/ mirrors the tree)
- html lang / og:locale / canonical / hreflang / JSON-LD inLanguage
- swaps Korean-only JS helpers for their en/ variants
- inserts a KO/EN language switch in the nav
"""
import hashlib
import base64
import importlib.util
import re, json, sys, os, html as htmlmod

ASSET_DIRS = ('images', 'css', 'js', 'webfonts', 'php', 'docs', 'fonts', 'learning', 'newsletters', 'media')
JS_EN = {'js/product-ontology.js', 'js/contact-form.js', 'js/register-form.js'}
SITE = 'https://www.uengine.org/'


def splice(src, segs, tm, missing):
    out = src
    for sg in sorted(segs, key=lambda s: s['start'], reverse=True):
        assert src[sg['start']:sg['end']] == sg.get('raw', sg['ko']), ('segment drift', sg['id'], sg['kind'])
        en = tm.get(sg['ko'])
        if en is None:
            missing.append(sg['ko'])
            continue
        k = sg['kind']
        if k == 'attr':
            q = sg.get('quote', '"')
            en = en.replace('"', '&quot;') if q == '"' else en.replace("'", '&#39;')
            en = en.replace('\n', ' ')
        elif k == 'json':
            en = json.dumps(en, ensure_ascii=False)[1:-1]
        elif k in ('js', 'jsfile'):
            q = sg['quote']
            if q == '`':
                en = en.replace('`', '\\`')
            else:
                # keep existing escapes; escape bare quote chars of the same kind
                en = re.sub(r'(?<!\\)' + re.escape(q), '\\' + q, en)
                en = en.replace('\n', '\\n')
        out = out[:sg['start']] + en + out[sg['end']:]
    return out


SITE_ROOT = os.path.dirname(os.path.abspath(__file__))  # overridden by batch.py


def fix_asset_paths(s, root):
    """Point relative asset URLs one level deeper, and prefer an English screenshot
    at images/en/<path> whenever one has been captured."""
    dirs = '|'.join(ASSET_DIRS)
    pat = re.compile(r'(?P<q>["\'(])(?P<rel>(?:\.\./)*)(?P<dir>' + dirs + r')/(?P<rest>[^"\')]*)')

    def repl(m):
        d, rest = m.group('dir'), m.group('rest')
        if d == 'docs' and root:
            # a doc site with its own English edition (en/docs/...) stays inside en/
            path, _, anchor = rest.partition('#')
            site = path.split('/')[0]
            # EN_DOCS only covers a doc site whose English edition is not on disk yet; once it is,
            # a chapter that has no English page falls back to the Korean chapter instead of a 404
            pending = site in EN_DOCS and not os.path.isdir(os.path.join(root, 'en', 'docs', site))
            if anchor not in KO_ANCHORS and (pending or os.path.exists(os.path.join(root, 'en', 'docs', path.split('?')[0]))):
                anchor = DOC_ANCHORS.get(anchor, anchor)
                return m.group('q') + m.group('rel') + 'docs/' + path + ('#' + anchor if anchor else '')
        if d == 'images' and root:
            candidate = os.path.join(root, 'images', 'en', rest.split('?')[0].split('#')[0])
            if os.path.isfile(candidate):
                return m.group('q') + m.group('rel') + '../images/en/' + rest
        return m.group('q') + m.group('rel') + '../' + d + '/' + rest

    return pat.sub(repl, s)


# Doc sites whose English edition (en/docs/<name>/) ships together with the English pages that
# link to it, even while it is still being built and is not on disk yet.
EN_DOCS = {'process-gpt-lite'}

# Chapters whose English edition does not have the section yet; the link stays on the Korean chapter.
KO_ANCHORS = {
    '따라-하기-6-프로젝트에서-맡기고-가져간-일이-새로-발견-프로세스로',
    '따라-하기-6-프로젝트-방에서-포크하기',
    '따라-하기-7-프로젝트-마일스톤에-끝-날짜-넣고-고치기',
    '따라-하기-8-산출물을-폴더로-보고-폴더-하나를-팀원에게-맡기기',
}

# Heading anchors differ between a Korean doc page and its English edition.
DOC_ANCHORS = {
    'macos에-설치하기': 'installing-on-macos',
    # Process GPT Lite 6장(browser) — 블로그 processgptlite-browser-learn
    '따라-하기-2-크게-보고-직접-제어하기': 'try-it-2-view-it-large-and-take-control',
    '한-번-보여-주면-다음엔-스스로-브라우저-습관': 'show-it-once-and-next-time-it-does-it-alone-browser-habits',
    # Process GPT Lite 2장(tour) — 블로그 processgptlite-android-awareness
    '안드로이드-앱의-상시-상황인식': 'always-on-awareness-in-the-android-app',
    # Process GPT Lite 13장(folders) · 19장(process-run) — 블로그 processgptlite-project-goals · processgptlite-process-board
    '따라-하기-9-프로젝트-목표를-정하고-단계로-보기': 'try-it-6-set-project-goals-and-see-them-as-levels',
    '따라-하기-6-보드에서-일이-쌓인-곳-찾기': 'try-it-6-find-where-work-is-piling-up-on-the-board',
    # Process GPT Lite 3장(first-chat) · 28장(admin) — 블로그 processgptlite-raise-model
    '따라-하기-4-답이-아쉬우면-더-높은-모델에-맡기기': 'try-it-3-hand-it-to-a-higher-model-when-the-answer-falls-short',
    '더-높은-모델로-켜기': 'turn-on-higher-model',
    # Process GPT Lite 19장(process-run) — 블로그 processgptlite-company-data
    '따라-하기-7-끝난-일이-회사-데이터로-쌓이게-하기': 'try-it-7-keep-finished-work-as-company-data',
    # Process GPT Lite 10장(skills) — 블로그 processgptlite-skill-fork
    '따라-하기-6-일하면서-스킬을-다듬고-골라-반영하기': 'try-it-5-refine-a-skill-while-you-work-then-pick-what-to-merge',
}


def rel_prefix(page):
    depth = page.count('/')
    return '../' * depth


def add_lang_switch(s, page, to_en):
    """Insert a KO/EN switch in the desktop nav and mobile header."""
    if to_en:
        target = rel_prefix(page) + 'en/' + page
        label, title = 'EN', 'English'
    else:
        # the English page lives one directory deeper (en/<page>), so climb one extra level
        target = '../' * (page.count('/') + 1) + page
        label, title = 'KO', 'Korean'
    desktop = (f'<li class="pc-chat lang-switch"><a href="{target}" class="opacity-1 no-hover" title="{title}" hreflang="{"en" if to_en else "ko"}">'
               f'<span class="link-hover-anim underline" data-link-animate="y">{label}</span></a></li>\n                            ')
    n = 0
    s, n = re.subn(r'(<ul class="items-end clearlist">\s*)', lambda m: m.group(1) + desktop, s, count=1)
    # wrapped in comments so the switch never merges into the neighbouring text run
    mobile = (f'<!--lang-switch--><a href="{target}" class="opacity-1 no-hover mobile-chat lang-switch" '
              f'title="{title}">{label}</a><!--/lang-switch-->\n                        ')
    s, n2 = re.subn(r'(<div class="mobile-nav"[^>]*>\s*(?:<!--[^>]*-->\s*)?)', lambda m: m.group(1) + mobile, s, count=1)
    return s, n, n2


def to_en_url(u):
    """https://www.uengine.org/contents/x.html -> .../en/contents/x.html (html pages and root only)."""
    m = re.match(r'^' + re.escape(SITE) + r'(?!en/)(?P<p>(?:[A-Za-z0-9_./-]*\.html)?)$', u)
    if not m:
        return u
    return SITE + 'en/' + m.group('p')


def seo_fixes(s, page):
    s = re.sub(r'<html\s+lang="ko"', '<html lang="en"', s, count=1)
    s = s.replace('<meta property="og:locale" content="ko_KR">', '<meta property="og:locale" content="en_US">')
    s = s.replace('"inLanguage":"ko"', '"inLanguage":"en"')
    # canonical / og:url / breadcrumb items
    s = re.sub(r'(<link rel="canonical" href=")([^"]+)(")', lambda m: m.group(1) + to_en_url(m.group(2)) + m.group(3), s)
    s = re.sub(r'(<meta property="og:url" content=")([^"]+)(")', lambda m: m.group(1) + to_en_url(m.group(2)) + m.group(3), s)
    s = re.sub(r'("item":")([^"]+)(")', lambda m: m.group(1) + to_en_url(m.group(2)) + m.group(3), s)
    s = re.sub(r'("@type":"(?:SoftwareApplication|Article|BlogPosting|WebPage|Product|Service|Course|Event|NewsArticle|TechArticle|CollectionPage|AboutPage|ContactPage)"[^{}]*?"url":")([^"]+)(")',
               lambda m: m.group(1) + to_en_url(m.group(2)) + m.group(3), s)
    # Social/search preview images are absolute URLs, so the relative-path pass never sees
    # them; point them at the English capture whenever one exists.
    def en_image(m):
        rest = m.group(1)
        if SITE_ROOT and os.path.isfile(os.path.join(SITE_ROOT, 'images', 'en', rest)):
            return SITE + 'images/en/' + rest
        return m.group(0)

    s = re.sub(re.escape(SITE) + r'images/(?!en/)([^"\'\s)]+)', en_image, s)

    ko_url = SITE + ('' if page == 'index.html' else page)
    en_url = SITE + 'en/' + ('' if page == 'index.html' else page)
    alt = (f'\n        <link rel="alternate" hreflang="ko" href="{ko_url}">'
           f'\n        <link rel="alternate" hreflang="en" href="{en_url}">'
           f'\n        <link rel="alternate" hreflang="x-default" href="{ko_url}">')
    # a Korean page may already carry its own set (apply_seo.py, "hreflang": true); keep one set only
    s = re.sub(r'[ \t]*<link rel="alternate" hreflang="[^"]*"[^>]*>\n?', '', s)
    if '<!-- SEO:END -->' in s:
        s = s.replace('<!-- SEO:END -->', '<!-- SEO:END -->' + alt, 1)
    else:
        s = re.sub(r'(<meta charset="utf-8">)', lambda m: m.group(1) + alt, s, count=1)
    return s


def localize_youtube(s):
    """Force the YouTube player chrome into English. Without hl= the embed follows the
    viewer's browser locale, so a Korean visitor saw "다음에서 보기" over an English page."""
    def repl(m):
        url = m.group(0)
        if 'hl=' in url:
            return url
        return url + ('&' if '?' in url else '?') + 'hl=en&cc_lang_pref=en'
    return re.sub(r'https://www\.youtube(?:-nocookie)?\.com/embed/[A-Za-z0-9_-]+(?:\?[^"\'\s<>]*)?', repl, s)


# Some posts embed their figures as base64 data URIs rather than files, so no path-based
# pass can reach them. These are Korean-lettered diagrams redrawn in English; keyed by the
# md5 of the decoded Korean bytes so the swap survives an edit elsewhere in the page.
INLINE_IMAGE_OVERRIDES = {
    '327420ee5110fd8bf32fb0a2077f2289': 'images/en/blog/aidevoutlook/fig1.png',
    '7ed64f6c53f526ae9f1c65a201c561e3': 'images/en/blog/aidevoutlook/fig2.png',
    'dd1396b9e1757c65c0908482e2a5c119': 'images/en/blog/aidevoutlook/fig3.png',
    'ea790220a8172dfd583a2e364b643086': 'images/en/blog/aidevoutlook/fig4.png',
    '499eaeac89db29b5321c3274d18867ec': 'images/en/blog/aidevoutlook/fig5.png',
}

INLINE_IMAGE = re.compile(r'data:image/(?:png|jpeg|jpg|gif|webp);base64,([A-Za-z0-9+/=]{500,})')


def swap_inline_images(s, page):
    """Replace a base64-inlined Korean figure with the English redraw held on disk."""
    up = '../' * (page.count('/') + 1)

    def repl(m):
        try:
            digest = hashlib.md5(base64.b64decode(m.group(1))).hexdigest()
        except Exception:
            return m.group(0)
        local = INLINE_IMAGE_OVERRIDES.get(digest)
        return up + local if local else m.group(0)

    return INLINE_IMAGE.sub(repl, s)


# A Korean-narrated YouTube demo is replaced on the English site wherever an English
# recording of the same walkthrough exists. Keyed by YouTube id.
VIDEO_OVERRIDES = {
    'U_21lPKoGOI': 'images/en/video/prompt-chaining-demo-en.mp4',
}


# Korean-narrated YouTube video -> an English-narrated YouTube video of the same walkthrough.
YOUTUBE_OVERRIDES = {'KD2r0zyk_ss': 'eYQfeSVmX9w', 'P6_EYBbIOLY': '0DN8Pg5IiMo', 'dUzcK1I2HSo': 'SeOiNrY2-q8', 
    'qRZ8bE8Ffsg': 'ckduR9oRtuE',  # Ontological Studio: build from a document (tutorial ch. 12)
    'np3Q9484lYo': 'ajoW9Oxf83g',  # Ontological Studio: run actions (tutorial ch. 16)
    'Lq4ZL_8vMtk': 'gAZZTiakdAA',  # Ontological Studio: code apps (tutorial ch. 18)
    'HBk3WCvYx2c': 'TNdTiwJD8-s',  # 메인 전체 소개 영상(Showcase 나레이션판)
    # Robo Architect tutorial (docs/robo-architect) chapter videos, KR playlist -> EN playlist
    '835RppWnQvc': '2Dpz5qE5sHk',  # ch. 0 introduction
    '_QeXQRdvAjA': 'oe-gnLpasHk',  # ch. 1 install
    'jcBO9QrEdL4': 'UPTVjqau6dE',  # ch. 2 tour
    '2chRz-w1Xvo': 'BSrKavdxjlU',  # ch. 3 proposal
    '4VAm8eH1dE0': 'Hoi9ySeP0qc',  # ch. 4 constitution
    'S8UloNVUEGE': 'Ea2_dsoDfVc',  # ch. 5 plan
    'k6UJg-sq1Ig': 'btmWz494WE8',  # ch. 10 skills
    'Xtt9fhm9Esg': 'snAEMhSsyCU',  # ch. 11 data fabric
    'QL30s-Qju-s': '4luG6V6Doys',  # ch. 12 requirements document
    'Ku1mD08laVU': 'eUWHZ1IOkE4',  # ch. 13 legacy
    '89iDfsDUhOo': 'pifkRAAA1lk',  # ch. 14 final project
    'xbaFznVapoQ': 'mpKMeJFyT6k',  # ch. 6 implement
    'X7uMBfXB9oM': 'QgGREx0-krg',  # ch. 7 verify
    'UnyvHHgfQ1c': 'Z5kojRyuYtY',  # ch. 8 design
    'q_aU3ZZOf9c': 'sL80KljOC9U',  # ch. 9 change
    'EAq5rZlH6RQ': 'p_rrviHehd0',  # Robo Architect Lite full tour (product page hero)
}

# Korean playlist -> English playlist of the same tutorial.
PLAYLIST_OVERRIDES = {
    'PLcEEMmcn-wIM': 'PLR2C_G9zElUs',  # Robo Architect tutorial
}


# A Korean document with an English edition of the same document (site paths as they appear in hrefs).
DOC_OVERRIDES = {
    'docs/Robo-Architect-%EC%A0%9C%ED%92%88%EC%86%8C%EA%B0%9C%EC%84%9C-2026.12.pdf': 'docs/Robo-Architect-Brochure-2026.10.pdf',
    'docs/ProcessGPT-%EC%A0%9C%ED%92%88%EC%86%8C%EA%B0%9C%EC%84%9C-2026.10.pdf': 'docs/ProcessGPT-Brochure-2026.10.pdf',
    'docs/ProcessGPT-제품소개서-2026.10.pdf': 'docs/ProcessGPT-Brochure-2026.10.pdf',
    'docs/uEngine-Cloud-product-brochure-2026.09.pdf': 'docs/uEngine-Cloud-Brochure-2026.10.pdf',
    'images/Ontologic-Autonomous-Enterprise.pdf': 'images/Ontologic-Autonomous-Enterprise-en.pdf',
    'images/Robo-Analyzer-intro.pdf': 'images/Robo-Analyzer-intro-en.pdf',
    'images/OpenSource-2.0-Survival-Strategy.pdf': 'images/OpenSource-2.0-Survival-Strategy-en.pdf',
    'images/uEngine-BPM6-intro.pdf': 'images/uEngine-BPM6-intro-en.pdf',
}


def swap_docs(s):
    for ko, en in DOC_OVERRIDES.items():
        s = s.replace('/' + ko + '"', '/' + en + '"')
    return s


# Products the English site does not offer: their pages stay reachable by direct link, but the
# English nav and footer menus leave them out (a menu <li> holding only that link, and a menu
# group left empty by it).
EN_MENU_HIDDEN = ('uenginecloud', 'uengine-pal', 'ontologic', 'aitools', 'dreamvibe')
_MENU_ITEM = re.compile(r'\n?[ \t]*<li>\s*<a href="(?:[^"]*/)?(?:' + '|'.join(re.escape(p) for p in EN_MENU_HIDDEN)
                        + r')\.html"[^>]*>[^<]*</a>\s*</li>')
_EMPTY_GROUP = re.compile(r'\n?[ \t]*<span class="mn-group-title"[^>]*>[^<]*</span>\s*<ul>\s*</ul>')


def hide_menu_items(s):
    return _EMPTY_GROUP.sub('', _MENU_ITEM.sub('', s))


def swap_videos(s, page):
    """Swap a Korean-narrated YouTube video for its English counterpart (on YouTube or hosted here)."""
    for vid, en in YOUTUBE_OVERRIDES.items():
        # embeds, links, gallery thumbnails and click-to-play buttons
        s = re.sub(r'(youtube(?:-nocookie)?\.com/embed/|youtu\.be/|youtube\.com/watch\?v=|i\.ytimg\.com/vi/|data-yt=")'
                   + re.escape(vid) + r'\b', lambda m: m.group(1) + en, s)
    for pl, en in PLAYLIST_OVERRIDES.items():
        s = re.sub(r'(youtube\.com/playlist\?list=)' + re.escape(pl) + r'\b', lambda m: m.group(1) + en, s)
    up = '../' * (page.count('/') + 1)
    for vid, local in VIDEO_OVERRIDES.items():
        src = up + local
        # <iframe ... src="https://www.youtube.com/embed/<id>..." ...></iframe>
        s = re.sub(r'<iframe\b[^>]*?(?:youtube\.com/embed|youtube-nocookie\.com/embed)/' + re.escape(vid) +
                   r'[^>]*?>\s*</iframe>',
                   f'<video class="vd-box" src="{src}" controls playsinline preload="metadata" '
                   f'style="width:100%;aspect-ratio:16/9;border:0;"></video>', s)
        # plain links to the same recording
        s = re.sub(r'https://youtu\.be/' + re.escape(vid) + r'\b', src, s)
    return s


def pgl_rules(s, page):
    """English Process GPT Lite page (see tools/pgl-en-images.md and tools/pgl-en-videos.json).

    - screenshots: images/processgptlite/en/<name>.jpg, falling back to the Korean capture until the
      English one exists
    - the in-place player shows YouTube's chrome and captions in English
    - Korean videos are swapped for their English re-recordings as tools/pgl-en-videos.json fills up
    """
    s = re.sub(r'src="((?:\.\./)*)images/processgptlite/([A-Za-z0-9_-]+\.jpg)"',
               lambda m: (f'src="{m.group(1)}images/processgptlite/en/{m.group(2)}" '
                          f'onerror="this.onerror=null;this.src=\'{m.group(1)}images/processgptlite/{m.group(2)}\'"'), s)
    s = s.replace(*PGL_OG_IMAGE)
    return pgl_videos(s, page)


def pgl_videos(s, page):
    """The Lite videos on the English Lite page and the English Lite course page (ax-lite-course)."""
    s = s.replace("'?autoplay=1&rel=0'", "'?autoplay=1&rel=0&hl=en&cc_lang_pref=en'")
    tool = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'pgl-en-videos.py')
    if os.path.isfile(tool):
        spec = importlib.util.spec_from_file_location('pgl_en_videos', tool)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        s, _ = mod.rewrite(s, mod.load_map())
    return s


# Page-specific rules, applied after the generic passes and before links are resolved.
PAGE_RULES = {
    'contents/processgptlite.html': pgl_rules,
    'contents/ax-lite-course.html': pgl_videos,
}


# A block wrapped in <!-- ko-only --> ... <!-- /ko-only --> on a Korean page is left out of the English page
# (Korean-language videos such as the Yu Aejin shorts and episodes).
KO_ONLY = re.compile(r'[ \t]*<!-- ko-only -->.*?<!-- /ko-only -->[ \t]*\n?', re.S)

# The Korean Lite page shares the Yu Aejin episode image; the English page keeps the product image.
PGL_OG_IMAGE = ('images/processgptlite/yu-aejin-episodes-share-20261105.png', 'images/full-width-images/main-img-processgptlite.png')


def swap_js(s):
    for js in JS_EN:
        s = re.sub(r'((?:\.\./)*)' + re.escape(js), lambda m: m.group(1) + js.replace('js/', 'js/en/'), s)
    return s


def link_untranslated(s, page, root):
    """A linked page that has no English edition yet opens in Korean instead of a 404."""
    if not root:
        return s
    here = os.path.dirname(page)
    up = '../' * (page.count('/') + 1)

    def repl(m):
        target = os.path.normpath(os.path.join(here, m.group(2)))
        if os.path.isfile(os.path.join(root, target)) and not os.path.isfile(os.path.join(root, 'en', target)):
            return m.group(1) + up + target + m.group(3)
        return m.group(0)

    return re.sub(r'(href=")((?!https?:|/|#|mailto:)[A-Za-z0-9_./-]+\.html)((?:#[^"]*)?")', repl, s)


KO_LINK = re.compile(r'<a\b[^>]*\bhreflang="ko"[^>]*>')


def keep_korean_links(s, page):
    """A link marked hreflang="ko" on a Korean page keeps pointing at the Korean page in the English
    build. Use it for a chapter whose English edition exists but does not have the section the link
    is about yet (label the link as Korean in the translation)."""
    here = os.path.dirname(page)
    up = '../' * (page.count('/') + 1)

    def fix_href(h):
        url = h.group(2)
        if re.match(r'(?:[a-z]+:|/|#)', url):
            return h.group(0)
        path, sep, frag = url.partition('#')
        target = os.path.normpath(os.path.join('en', here, path)).replace(os.sep, '/')
        if not target.startswith('en/'):
            return h.group(0)
        return h.group(1) + up + target[3:] + ('/' if path.endswith('/') else '') + sep + frag + h.group(3)

    return KO_LINK.sub(lambda m: re.sub(r'(\bhref=")([^"]*)(")', fix_href, m.group(0)), s)


STRIP_SWITCH = (re.compile(r'<li class="pc-chat lang-switch">.*?</li>\s*'), re.compile(r'<a [^>]*class="[^"]*lang-switch"[^>]*>[^<]*</a>\s*'))


def page_tm(page, tm):
    """tm plus the page's own translations in tm-pages/<page>.json, which win over the shared ones.

    For short words that read differently on one page ("승인" as a button: Approve, not Approval).
    """
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tm-pages', page.replace('/', '__') + '.json')
    return {**tm, **json.load(open(p, encoding='utf-8'))} if os.path.isfile(p) else tm


def build(page, src, segs, tm):
    missing = []
    tm = page_tm(page, tm)
    s = splice(src, segs, tm, missing)
    s = KO_ONLY.sub('', s)
    # the Korean source now carries an "EN" link; drop it before adding the "KO" one
    for pat in STRIP_SWITCH:
        s = pat.sub('', s)
    s = fix_asset_paths(s, SITE_ROOT)
    s = swap_js(s)
    s = swap_videos(s, page)
    s = swap_docs(s)
    s = hide_menu_items(s)
    s = swap_inline_images(s, page)
    s = localize_youtube(s)
    # Korean pages link into the English tree as "en/contents/x.html"; inside that tree the
    # same link must stay relative to en/ itself, or it would resolve to /en/en/contents/.
    s = re.sub(r'((?:\.\./)*)en/(contents/|index\.html)', lambda m: m.group(1) + m.group(2), s)
    s = re.sub(r'(href=")((?:\.\./)*)en/docs/', lambda m: m.group(1) + m.group(2) + 'docs/', s)
    if page in PAGE_RULES:
        s = PAGE_RULES[page](s, page)
    s = keep_korean_links(s, page)
    s = link_untranslated(s, page, SITE_ROOT)
    s = seo_fixes(s, page)
    s, n1, n2 = add_lang_switch(s, page, to_en=False)
    return s, missing, (n1, n2)


if __name__ == '__main__':
    page, segp, tmp, outp = sys.argv[1:5]
    src = open(page, encoding='utf-8').read()
    segs = json.load(open(segp, encoding='utf-8'))
    tm = json.load(open(tmp, encoding='utf-8'))
    s, missing, ns = build(page, src, segs, tm)
    os.makedirs(os.path.dirname(outp) or '.', exist_ok=True)
    open(outp, 'w', encoding='utf-8').write(s)
    print(f'{page} -> {outp}: missing={len(missing)} switch={ns}')
    for m in missing[:5]:
        print('   MISSING', repr(m[:100]))

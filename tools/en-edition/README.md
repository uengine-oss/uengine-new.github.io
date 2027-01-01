# English edition build (`/en`)

The English site under `en/` is **generated** from the Korean pages. Never edit `en/*.html`
by hand — the next build overwrites it. Edit the Korean page, then rebuild.

## How it works

Each Korean page is scanned for translatable pieces, and each piece is recorded with its exact
character offsets in the original file. The build splices English text back into those exact
ranges, so markup, scripts, styles and whitespace are preserved byte-for-byte — only the words
change. Translations live in `tm.json`, keyed by the original Korean string, so identical text
(the nav, the footer, repeated buttons) is translated once and reused across all pages.

What gets translated: text inside elements, `alt` / `title` / `placeholder` / `aria-label` /
`content` attributes, Korean string literals in inline `<script>`, and JSON-LD values.
Korean in HTML/JS comments is left alone — it never renders.

## Rebuilding

```bash
python3 tools/en-edition/batch.py extract   # rescan the Korean pages
python3 tools/en-edition/batch.py status    # report anything not yet translated
python3 tools/en-edition/batch.py packets   # write packets/pNN.json for the untranslated text
#   ... translate each packets/pNN.json into packets/pNN.out.json (same keys, English values),
#       following GLOSSARY.md, then check each one:
python3 tools/en-edition/validate.py tools/en-edition/packets/p00.json tools/en-edition/packets/p00.out.json
python3 tools/en-edition/batch.py merge     # fold the finished packets into tm.json
python3 tools/en-edition/batch.py apply     # write the en/ tree
```

A page can keep its own wording in `tm-pages/<page>.json` (same format, `/` → `__`). It wins over
`tm.json` on that page only. `contents/processgptlite.html` uses it.

`apply` rewrites every page, and a segment missing from `tm.json` stays Korean. When `status`
shows untranslated text on pages you are not working on, build just your page instead:

```bash
python3 -c "import json,importlib.util as u,os; s=u.spec_from_file_location('ap','tools/en-edition/apply.py'); ap=u.module_from_spec(s); s.loader.exec_module(ap); ap.SITE_ROOT=os.getcwd(); p='contents/ontologystudio.html'; h,m,_=ap.build(p,open(p).read(),json.load(open('tools/en-edition/seg/'+p.replace('/','__')+'.json')),json.load(open('tools/en-edition/tm.json'))); open('en/'+p,'w').write(h); print('missing',len(m))"
```

A page built for the first time links to itself through the Korean page (its English file does not
exist yet when links are resolved), so build a new page twice.

`extract` must be re-run after **any** edit to a Korean page — the offsets are position-based,
and a stale offset makes `apply` stop with a "segment drift" error rather than corrupt a file.

### Verifying

`render_check.mjs` loads built pages in a real browser and reports Korean that a visitor would
actually see (it reads rendered text, so commented-out markup is excluded by construction):

```bash
python3 -m http.server 8777          # from the site root
cd /path/to/process-gpt/services/frontend   # any checkout with Playwright installed
node render_check.mjs en/index.html en/contents/processgpt.html   # SITE_URL overrides the host
```

## What the build does besides translating

- `html lang`, `og:locale` and JSON-LD `inLanguage` switch to English.
- `canonical`, `og:url` and breadcrumb URLs point at the `/en/` address, and every page gets
  `hreflang` alternates for `ko`, `en` and `x-default`.
- Relative asset paths gain one `../`, because `en/` sits one level deeper.
- **English screenshots**: if `images/en/<same path>` exists, the English page uses it instead of
  the Korean screenshot — including the absolute `og:image` / `twitter:image` URLs. Dropping a
  file into `images/en/...` is all that's needed; no page edit.
- **English videos**: `VIDEO_OVERRIDES` in `apply.py` maps a YouTube id to a locally hosted
  English recording, which replaces that embed on the English side only. `YOUTUBE_OVERRIDES` maps a
  Korean YouTube id to an English YouTube id of the same walkthrough (embeds and links).
- **English documents**: `DOC_OVERRIDES` maps a Korean PDF (its site path as written in hrefs) to its English
  edition, e.g. the Process GPT · uEngine Cloud · Robo Architect brochures and the BPM6 · Ontologic ·
  Robo Analyzer · OpenSource decks. `PLAYLIST_OVERRIDES` does the same for YouTube playlists, and
  `YOUTUBE_OVERRIDES` also swaps gallery thumbnails (`i.ytimg.com/vi/<id>`) and click-to-play buttons (`data-yt`).
- **Products not offered in English**: `EN_MENU_HIDDEN` (uEngine Cloud, uEngine PAL, Ontologic, AI Tools,
  DreamVibe) drops those menu items from every English nav and footer; their pages still build and stay
  reachable by direct link. `hide_menu_items()` is idempotent, so it can also be run over existing en/ files.
- **Docs with an English edition** (`en/docs/...`, e.g. the Ontological Studio tutorial): links stay
  inside `en/` instead of gaining `../`. Heading anchors that differ are mapped in `DOC_ANCHORS`.
  A docs site listed in `EN_DOCS` (the Process GPT Lite tutorial) is treated the same way before its
  English edition is on disk, because it ships together with the English pages that link to it.
- **Page-specific rules** (`PAGE_RULES`): the Process GPT Lite page loads its screenshots from
  `images/processgptlite/en/` and falls back to the Korean capture until the English one exists
  (`tools/pgl-en-images.md`) and swaps each Korean video for its English re-recording once
  `tools/pgl-en-videos.json` has an `en_id` for it (`tools/pgl-en-videos.py` does the same swap on the
  built page without a rebuild). The Lite course page (`ax-lite-course.html`) gets the same video swap.
- A chapter of an `EN_DOCS` site that has no English page yet (its English edition is otherwise on disk)
  links to the Korean chapter, so label such a link as Korean in the translation.
- **Pages without an English edition yet** (no `en/<page>` on disk): links to them open the Korean
  page instead of a 404.
- **A chapter whose English page lags behind** (it exists, but lacks the section being linked): mark the
  link `hreflang="ko"` on the Korean page and the English build keeps it pointing at the Korean chapter.
  Label it as Korean in the translation. Example: the Ontological Studio tutorial links in
  `contents/blog/all-models-are-wrong-ontology.html`.
- **Korean-only blocks**: anything between `<!-- ko-only -->` and `<!-- /ko-only -->` on a Korean page is left
  out of the English page. Use it for Korean-language videos with no English edition (the Yu Aejin shorts on
  the Ontological Studio page, the episode gallery on the Process GPT Lite page). The English Lite page also
  keeps the product title, description and share image instead of the episode ones.
- A KO/EN language switch is inserted into the nav on both sides.
- Links written as `en/contents/x.html` on Korean pages are rewritten to stay inside `en/`.

## Pages deliberately excluded

`contents/consultingMSAcopy.html`, `contents/vibeCodingRental.html`, `contents/openingSoon.html`
and the two `supplychain-risk-before-edit.html` copies. They are orphans, stubs or `noindex`
pre-edit snapshots. They carry no language switch, so nothing links to a page that isn't built.

## Watch out: sitemap.xml and the SEO skill

`sitemap.xml` lists both trees. `.claude/skills/seo-optimize/apply_seo.py` rebuilds only the
Korean `index.html` and `contents/` entries and carries every other entry (`/en/`, `/docs/`) over
from the existing file, dropping only pages that no longer exist or became `noindex`. New English
pages still have to be added to `sitemap.xml` by hand; the script lists the ones that are missing.

The per-page SEO block in each Korean page is still owned by the SEO skill; the English pages
inherit it through the build, so run the SEO skill first and rebuild `en/` afterwards.

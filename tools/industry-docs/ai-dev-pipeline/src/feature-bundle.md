# 기능 한 묶음으로 끝내기

> 기능 하나를 완성하려면 코드만으로는 부족합니다. 계획 · 구현 · 시험 · 회귀 · 스펙 · 영상 · 튜토리얼 · 제품 페이지 · 기록의 아홉 칸이 다 차야 합니다. 사람은 채팅에 「<기능>을 끝까지 해 줘. 칸부터 정하고 쭉 다 해」라고 말합니다. 실습 시연에서는 기능을 요청하는 한 마디에 Claude가 change · 작업 트리 · 시험 · 스펙 · design · 다듬기 · 검수 요청까지 한 번에 해냈습니다. 칸을 정한 `ship.json`을 만들고 change 폴더 점검과 빈칸 검사를 돌리는 일도 Claude가 합니다. 사람은 마지막 절의 읽는 법대로 ✅ · ◐ · ✗를 확인합니다.

## 무엇을 · 왜

앞 장의 장치를 하나씩 쓰다 보면 기능마다 빠지는 칸이 생깁니다. 어떤 기능은 스펙이 없고, 어떤 기능은 영상 제작이 "나중에"로 밀립니다. 그래서 유엔진은 영상과 문서 반영을 매번 따로 말하지 않아도 챙기고, 중간에 묻지 않고 끝까지 진행하는 것을 기본으로 정했습니다. 기능 하나를 아홉 칸으로 정의하고, 이를 기능 묶음 스킬로 만들었습니다.

| 칸 | 결과물 | 어디에 | 언제 | 장 |
|---|---|---|---|---|
| 1 계획 | 기존 구현과의 대조표, 범위, 시나리오 3~5개, 결정 | change의 `proposal.md` · `tasks.md`(계획 검토면 spec · design까지) | 검수 전 | [4장](request-change.html) · [13장](plan-review.html) |
| 2 구현 | 코드, DB 이주, 화면 | change 작업 트리(`feat/<이름>`) | 검수 전 | [5장](worktrees.html) |
| 3 시험 | 단위 + 통합(실제 DB · 실제 서버) | `server/test/` | 검수 전 | [6장](tests.html) |
| 4 회귀 | 사례 JSON + Playwright 회귀 + 카탈로그 절 | `server/test/*-cases.json`, `e2e/tests/feature/`, `e2e/README.md` | 검수 전 | [6장](tests.html) |
| 5 스펙 · 설계 | 스펙 delta + design.md(ADR · 그림) → archive 뒤 메인 스펙 | change의 `specs/` · `design.md` | 검수 전 | [7장](spec.html) |
| 6 영상 | 구현 설명 · 데모 두 편 → 유튜브 | change의 `record.md` 「영상」 표 | 검수 전 | [11장](videos.html) |
| 7 튜토리얼 | 따라 하기 장 하나(그림 · 영상 포함) | 사이트의 튜토리얼 원고 | Accept 뒤 | 이 장 |
| 8 제품 페이지 | 기능 카드 + 영상 갤러리 카드(+ 영문판 한 페이지) | 사이트의 제품 소개 페이지 | Accept 뒤 | 이 장 |
| 9 기록 | 한 일 · 맡긴 판단 · 결정, CHANGELOG, 메모리, 마무리 보고 | change의 `record.md` · `design.md`, 저장소, 메모리 | 검수 전 · 끝 | [9장](decisions.html) · [2장](instructions.html) |

1~6과 9는 검수 요청([14장](accept.html)) 전에 채웁니다. PO는 이 칸들을 보고 Accept를 결정합니다. 7 · 8은 병합된 기능을 알리는 일이므로 Accept 뒤 마케팅으로 이어 갑니다. 아직 병합되지 않은 기능을 튜토리얼과 제품 페이지에 먼저 올리면, 버려진 기능이 사이트에 남을 수 있기 때문입니다.

## 따라 하기 ① 말로 시키기

<ol class="steps" markdown="1">
<li markdown="block">**한 마디로 맡깁니다.** 기능 묶음 스킬이 있는 환경에서는 이렇게 말합니다.

```text
<기능>을 끝까지 해 줘. 칸부터 정하고(ship.json) 쭉 다 해. 기존 구현을 먼저 찾아 계승 매핑을 계획에 적고,
묻는 건 로그인 · 공개 범위 · 운영 승인만. 검수 요청 전에 change 폴더 점검, 끝에 빈칸 검사를 돌리고 ✗ 가 남으면 이유를 보고에 적어.
```

스킬의 description에는 사람이 실제로 쓰는 말(「구현하고 테스트까지」 · 「쭉 다 해」 · 「끝까지 완주」)이 들어 있어서, 「태그 색 고르기, 쭉 다 해」처럼 짧게 말해도 Claude가 이 스킬을 고릅니다([3장](first-skill.html)).
</li>
<li markdown="block">**실습에서는 기능 한 마디가 한 묶음이 됐습니다.** 2026년 12월 6일 지어낸 실습 저장소(노트 앱)에서 Claude Code 2.1.333으로 실제 진행한 장면입니다. 이 저장소의 CLAUDE.md에는 [2장](instructions.html)에서 말로 넣은 규칙(change 먼저 · 작업 트리 · 끝나면 스펙과 design을 구현에 맞추고 검수 요청)이 있고, 메모리에는 한국어 문서를 다 쓴 뒤 haiku에게 다듬게 하라는 규칙이 있었습니다. 새 세션에서 사람은 기능만 말했습니다.

```text
지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘
```

Claude가 한 일을 순서대로 적으면 이렇습니다.

1. 작업 트리를 만들었습니다(`git worktree add -b note-trash .claude/worktrees/note-trash`).
2. `openspec new change note-trash`로 change를 만들고 proposal(맨 앞 「요청」 절에 사람의 말 그대로) · specs · design · tasks를 쓴 뒤 `openspec validate --strict`로 확인했습니다.
3. 구현하고 시험 NT-U-03~08을 더했습니다(기존 것을 합쳐 8개 통과).
4. 스펙과 design.md를 실제 구현에 맞췄습니다(정확히 30일이 되는 순간부터 만료라는 경계값, 없는 id를 지울 때의 동작 등).
5. 「Memory 규칙에 따라 커밋하기 전에 haiku에게 한국어 문장을 한 번 다듬게 합니다」라고 알리고, 다듬은 결과에서 조사가 겹친 한 줄을 직접 고쳤습니다.
6. record.md에 「검수 요청」 줄을 넣고 작업 트리의 브랜치에 커밋했습니다.

마지막 보고는 이렇게 시작했습니다(줄임). 실행마다 문장은 달라질 수 있습니다.

```text
⏺ 지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 했습니다. note-trash 작업 트리의 같은 이름 브랜치에
  커밋(91e4c9c)했고, 메인 작업 트리는 건드리지 않았습니다. 시험 8개(기존 2개와 새 6개)가 모두 통과했고 openspec validate
  --strict도 통과했습니다.
  …
  정해 두지 않은 것: 휴지통 비우기, 휴지통에서 바로 영구 삭제하기, 보관 기간 바꾸기는 이번에 넣지 않았습니다. 필요하면
  다음 change로 하겠습니다.
```

아홉 칸과 대조해 보면 1 계획 · 2 구현 · 3 시험 · 5 스펙 · 설계 · 9 기록이 찼습니다. 4 회귀(Playwright)와 6 영상은 실습 저장소에 화면이 없어 비었고, 7 · 8은 Accept 뒤의 일입니다. 규칙과 메모리가 있으면 기능을 요청하는 한 마디가 이 정도의 작업 묶음으로 이어지고, 기능 묶음 스킬은 나머지 칸까지 같은 방식으로 챙깁니다.
</li>
<li markdown="block">**칸을 정하고 빈칸을 보게 합니다.** 칸이 많은 기능은 처음과 끝에 한 마디씩 더합니다.

```text
이 기능의 칸부터 정해 줘(ship.json). 일부러 하지 않을 칸은 지우지 말고 skip 에 이유를 적어
검수 요청 전에 change 폴더 점검 돌려서 결과 보여 줘
다 끝났으면 빈칸 검사 돌려서 ✗ 남은 것과 이유를 보고해
```

Claude는 change 이름(= 작업 트리와 브랜치), 바뀔 스펙의 기능 이름, 영상 목록(시나리오마다), 튜토리얼 장과 그 장이 들어갈 부, 제품 페이지의 카드 위치를 정해 `ship.json`을 씁니다. 계획은 change의 proposal.md(요청 아래 Why · What Changes)와 tasks.md에 쓰고, 필요한 개념마다 "이미 있음(어디) · 비어 있음 · 이번에 할 것"을 적은 대조표부터 만듭니다. 그다음 시나리오 3~5개(등장인물 · 데이터 · 단계 · 기대 결과)를 정하고 단계(P0 … Pn)를 나눕니다. 공통 핵심(P0~P1)은 주 세션이 직접 하고, 시나리오별 단계는 병렬로 진행하도록 나눕니다. 사람이 "알아서 정해"라고 한 것은 기본값을 고르고 이유를 한 줄로 적습니다.

구현 · 시험 · 회귀 · 스펙 · 설계는 [5장](worktrees.html)~[7장](spec.html)의 방식대로 하고, 영상은 [11장](videos.html)의 방식대로 시나리오 시험이 통과한 **직후**에 같은 서버에서 찍어 링크를 record.md 「영상」 표에 적습니다. 끝나면 CHANGELOG의 `[Unreleased]`에 사람에게 보이는 동작과 측정값을 적고, 메모리를 고친 뒤 빈칸 검사를 돌립니다. ✗가 남으면 채우거나, 채우지 못하는 이유를 보고에 적습니다.
</li>
<li markdown="block">**Accept 뒤 알리는 일도 말로 이어 갑니다.** 병합된 뒤 「튜토리얼 장과 제품 페이지에 반영해 줘」라고 하면(메모리가 있으면 말하지 않아도) Claude는 최종 영상과 프레임이 나온 뒤 튜토리얼 장을 씁니다. 장의 형식은 이 교재를 따르고, 따라 하기의 단계는 녹화 단계와 맞춥니다. 그림은 녹화 프레임에서 잘라 넣습니다. 사이트도 작업 트리에서 고치고, 빌드 결과와 사이트맵을 함께 커밋합니다. 제품 페이지의 해당 기능 카드에는 한 줄과 영상 링크를 넣고, 영상 갤러리에 카드를 더합니다. 머리 줄의 버튼은 네 개를 넘기지 않습니다(① 바로 써 보기 ② 따라 하기 ③ 도입 경로 ④ 그 밖). 영문판은 그 한 페이지만 다시 만듭니다. 사이트 전체를 다시 만들면 번역되지 않은 다른 페이지의 한국어가 섞입니다.
</li>
</ol>

## 판단은 여기서 나옵니다

기능 묶음 스킬에 들어 있는 판단 기준입니다. Claude가 묻지 않고 정한 것이 이 기준에 맞는지 보면 됩니다.

- **시나리오 하나가 네 가지 결과물이 됩니다.** 계획에 적은 시나리오가 시험 단계, 녹화 단계, 스펙의 WHEN/THEN, 튜토리얼의 따라 하기가 됩니다([7장](spec.html)). 그래서 시나리오는 처음부터 사람이 화면에서 따라 할 수 있도록 씁니다.
- **실제로 돌린 것만 보여 줍니다.** 영상은 시험이 실제 앱에서 실행될 때 찍고, 그 실행에서 나온 수치와 ID를 `NOTES.md`에 적습니다.
- **기존 구현을 먼저 찾습니다.** 이 규칙은 실제 실수에서 나왔습니다. 팀 메신저를 새 테이블로 따로 만들었는데, 기존 제품에 이미 채팅방 · 에이전트 어시스트가 있었습니다. 그 뒤로 계획의 첫 칸은 「계승 매핑(그대로 씀 · 확장 · 대체)」입니다.
- **사람에게만 묻습니다.** 로그인, 권한 때문에 막힌 배포, 공개 범위, 목소리 같은 취향만 묻습니다. 나머지는 합리적으로 정해 design.md 「Decisions」와 record.md 「맡긴 판단」에 적고 진행합니다. 병합 여부는 따로 묻지 않고 검수(Accept)로 확인합니다. 사람이 중간에 질문하면("중간에 요금제를 바꾸면 정산은?") 답만 하지 말고 구현과 시험에도 반영합니다.
- **말의 뜻을 규칙으로 맞히지 않습니다.** 녹화 한 편을 통과시키려고 정규식을 넓히거나 녹화 속 문장에 맞춘 사례를 더하지 않습니다. 뜻은 모델이 판정하고(기준 0.7~0.8), 사이트 · 업무 지식은 필요할 때 읽는 스킬 모듈에 둡니다. 시험은 가짜 판정 서버로 모델 없이 한 번, 실제 모델로 한 번 돌립니다.

## 순서 감각

칸 1 → 2 → 3은 순서대로 진행합니다. 영상은 시나리오 시험이 통과한 직후에 찍고, 스펙 · 설계와 회귀는 녹화가 진행되는 동안 씁니다. 1~6 · 9를 채우면 검수 요청을 올립니다. 튜토리얼과 제품 페이지 · 영문판은 Accept 뒤 마케팅으로 진행하고, 한 커밋으로 묶습니다. 시나리오가 여럿이면 시나리오마다 2~6을 진행하고, 7 · 8은 모아서 한 번에 합니다.

## ② 화면에서(UI)

기능 묶음에 따로 쓰는 화면은 없습니다. 칸 1~6 · 9의 결과물은 소프트웨어 공장([12장](change-board.html))의 자세히 보기에서 PO가 봅니다. 문서 탭에서 proposal · spec · design · record를, 「영상 · 2편」에서 두 영상을 보고 Accept를 결정합니다([14장](accept.html)).

## ③ 만들어진 것 읽기

### `ship.json`

Claude가 change 폴더에 두는 칸 목록입니다. 아직 정하지 않은 칸은 지우지 않고 비워 두며, 일부러 하지 않는 칸에는 `"skip": "이유"`를 적습니다.

```json
{
  "feature": "hitl-resume",
  "repo": "~/work/my-product-hitl-resume",
  "branch": "feat/hitl-resume",
  "change": "openspec/changes/hitl-resume",
  "plan": "openspec/changes/hitl-resume/proposal.md",
  "tests": {
    "unit": ["server/test/hitlResume.test.js"],
    "e2e": ["server/test/hitlResume.integration.test.js"],
    "run": "cd server && node --test test/hitlResume.test.js"
  },
  "regression": {
    "cases": "server/test/hitl-cases.json",
    "runner": "server/test/hitl-regression.test.js",
    "playwright": "e2e/tests/feature/hitl-resume.spec.js",
    "catalog": "e2e/README.md",
    "catalog_heading": "질문에 답하면 이어 간다"
  },
  "spec": { "delta": "openspec/changes/hitl-resume/specs/turn-plan/spec.md", "design": "openspec/changes/hitl-resume/design.md" },
  "videos": [
    { "slug": "hitl-resume-explain-ko", "youtube": "<유튜브 ID>" },
    { "slug": "hitl-resume-demo-ko", "youtube": "<유튜브 ID>" }
  ],
  "tutorial": { "site": "~/work/site-worktree", "chapter": "hitl-resume", "part": "에이전트와 일하기",
                "english": { "skip": "영문판은 다음 영문 동기화 때" } },
  "product_page": { "file": "contents/product.html", "video_ids": ["<유튜브 ID>"] },
  "record": "openspec/changes/hitl-resume/record.md",
  "changelog": "CHANGELOG.md",
  "memory": "~/.claude/projects/<프로젝트>/memory/hitl-resume.md"
}
```

검토할 때는 아홉 칸이 다 있는지, 비운 칸과 `skip` 칸이 구분되는지, `skip`에 이유가 있는지 봅니다. 위 예에서는 영문 튜토리얼만 이유와 함께 건너뛰었습니다.

### change 폴더 점검 출력

검수 요청 전에 Claude가 돌리는 점검입니다. 아래는 실습 저장소에서 계획 검토 중인 `tag-colors`를 점검한 출력입니다. 문서는 갖췄지만 아직 구현 전이라 tasks.md와 영상이 비어 있습니다.

```text
$ ~/course-lab/tools/change_check.sh openspec/changes/tag-colors
✅ proposal 「요청」 절
✅ proposal Why · What Changes
✅ 스펙 delta
✅ openspec validate --strict
✅ design.md 그림 두 개 이상
✗  tasks.md 없음
✗  record.md 영상 링크
◐  검수 요청 줄 없음 — PR 로 검수받으면 괜찮음
(종료 코드 1)
```

✅는 채운 칸, ✗는 빈칸, ◐는 조건에 따라 괜찮은 칸을 뜻합니다. ✗가 하나라도 있으면 종료 코드가 1이고, ✗가 없어야 검수 요청을 올립니다([14장](accept.html)).

점검 스크립트도 말로 만들게 한 것으로, 열 줄 남짓입니다. 판단은 하지 않고 파일과 형식만 봅니다. 사람이 직접 돌려도 됩니다.

```bash
#!/bin/bash
# change_check.sh <change 폴더> — 검수 요청 전에 change 폴더의 빈칸을 본다(판단하지 않고 파일 · 형식만)
CH="$(cd "$1" && pwd)"; NAME="$(basename "$CH")"; ROOT="${CH%/openspec/changes/*}"; FAIL=0
ok(){ echo "✅ $1"; }; no(){ echo "✗  $1"; FAIL=1; }; part(){ echo "◐  $1"; }
grep -q '^## 요청' "$CH/proposal.md" && ok "proposal 「요청」 절" || no "proposal 「요청」 절"
grep -q '(계획 단계에서 씀)' "$CH/proposal.md" && no "proposal Why · What Changes 가 비어 있음" || ok "proposal Why · What Changes"
ls "$CH"/specs/*/spec.md >/dev/null 2>&1 && ok "스펙 delta" || no "스펙 delta"
(cd "$ROOT" && openspec validate "$NAME" --strict >/dev/null 2>&1) && ok "openspec validate --strict" || no "openspec validate --strict"
[ "$(grep -c '^```mermaid' "$CH/design.md" 2>/dev/null)" -ge 2 ] && ok "design.md 그림 두 개 이상" || no "design.md 그림(클래스 · 시퀀스)"
if [ ! -f "$CH/tasks.md" ]; then no "tasks.md 없음"; elif grep -q '^- \[ \]' "$CH/tasks.md"; then part "tasks.md 에 체크 안 한 항목"; else ok "tasks.md"; fi
grep -Eq 'youtu\.be/|youtube\.com/watch' "$CH/record.md" 2>/dev/null && ok "record.md 영상 링크" || no "record.md 영상 링크"
grep -q '^- 검수 요청 · ' "$CH/record.md" 2>/dev/null && ok "검수 요청 줄" || part "검수 요청 줄 없음 — PR 로 검수받으면 괜찮음"
exit $FAIL
```

### 아홉 칸 빈칸 검사

끝에 Claude가 돌리는 빈칸 검사는 기능 묶음 스킬에 들어 있는 스크립트입니다.

```bash
python3 ~/.claude/skills/feature-ship-studio/scripts/ship_check.py docs/hitl-resume/ship.json --run
```

칸마다 확인하는 내용은 다음과 같습니다. 출력에 ✗가 보이면 이 표에서 그 칸에서 무엇을 확인하는지 봅니다.

| 칸 | 검사 |
|---|---|
| 계획 | proposal.md에 「요청」 절과 Why · What Changes가 있는지 확인합니다 |
| 시험 | 파일이 있는지 확인합니다. `--run`이면 실행해 통과 · 실패 수를 봅니다 |
| 회귀 | 사례 JSON이 비어 있지 않은 배열인지, 실행할 시험이 그 파일을 읽는지, Playwright 파일이 있는지, 카탈로그에 그 절이 있는지 확인합니다 |
| 스펙 · 설계 | delta에 `### Requirement:` · `#### Scenario:` · WHEN/THEN이 있고 한국어 비율이 충분한지, `openspec validate --strict`가 통과하는지, design.md에 Mermaid 그림이 두 개 이상인지 확인합니다 |
| 영상 | 완성본과 `NOTES.md`가 있는지, 유튜브 ID가 11자 형식인지, record.md 「영상」 표에 그 ID가 있는지 확인합니다 |
| 튜토리얼 | 원고 첫 줄이 `# `이고 둘째 줄이 `> `인지, 빌드 목차에 있는지, 빌드된 HTML · 영상 목록 · 사이트맵에 있는지 확인합니다 |
| 제품 페이지 | 페이지에 그 영상 ID의 카드와 링크가 있는지 확인합니다(영문판이면 영문 페이지에도) |
| CHANGELOG | `[Unreleased]` 아래에 기능 이름이나 스펙 ID가 있는지 확인합니다 |
| 메모리 | 파일이 있고 색인에 한 줄이 있는지 확인합니다 |

✗가 하나라도 있으면 실패로 끝납니다. 이 스크립트는 판단하지 않고 파일과 형식만 봅니다. 무엇을 채울지는 주 세션이 판단합니다.

### 마무리 보고

빈칸 검사 뒤 Claude가 쓰는 보고에는 change 경로와 소프트웨어 공장 단계, 영상 링크, 커밋(저장소 · 브랜치 · 해시), 시험 결과, 튜토리얼 · 제품 페이지 주소, 남은 것(권한 때문에 막힌 배포, 반영하지 않은 영문판)이 들어갑니다. 빠진 것이 있으면 「커밋 해시와 소프트웨어 공장 단계도 넣어서 다시 보고해 줘」라고 말합니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>빈칸을 사람이 아니라 스크립트로 확인하는 이유는 무엇인가요?</summary>

아홉 칸은 change 폴더와 사이트 · 메모리 등 여러 곳에 흩어져 있어서, 사람이든 모델이든 하나쯤 빠뜨리기 쉽기 때문입니다. 스크립트는 판단하지 않고 파일과 형식만 보므로 늘 같은 결과를 냅니다. 무엇으로 채울지는 그 결과를 보고 주 세션이 판단합니다.
</details>

<details class="answer" markdown="1">
<summary>하지 않을 칸을 지우지 않고 `"skip": "이유"`로 남기는 이유는 무엇인가요?</summary>

칸을 지우면 "깜빡 빠뜨린 칸"과 "일부러 하지 않은 칸"을 구분할 수 없기 때문입니다. 이유를 적어 두면 검사 결과에 건너뛴 것으로 표시되고, 보고를 읽는 사람도 왜 그 칸이 비었는지 압니다.
</details>

<details class="answer" markdown="1">
<summary>튜토리얼 장을 영상보다 먼저 쓰지 않는 이유는 무엇인가요?</summary>

튜토리얼에는 영상 ID와 녹화 프레임에서 자른 그림이 들어가고, 따라 하기의 단계도 녹화 단계와 같아야 하기 때문입니다. 영상이 나오기 전에 쓰면 그림과 단계를 다시 맞춰야 합니다.
</details>

<details class="answer" markdown="1">
<summary>실습에서 기능 한 마디만 했는데도 change · 시험 · 스펙 · 다듬기 · 검수 요청까지 이어진 까닭은 무엇인가요?</summary>

그 순서가 이미 CLAUDE.md의 규칙과 메모리에 있었기 때문입니다. 사람은 앞서 한 번씩 말해 규칙과 메모리로 남겨 두었고, 새 세션의 Claude는 그것을 읽고 따랐습니다. 기능 묶음 스킬은 같은 방식으로 회귀 · 영상 · 튜토리얼 · 제품 페이지 칸까지 넓힌 것입니다.
</details>

병합한 기능을 홍보하고, 사용자 반응을 분석해 개선하고, 효과를 측정하는 연습은 [두잎상회에서 그로스 해킹 실습하기](loop.html)에서 합니다. [17장](prompts.html)에는 이 환경을 만든 실제 지시와 다시 쓸 수 있는 프롬프트를 모았습니다.

# 요청을 change로

> 요청 하나를 저장소의 OpenSpec change 하나로 받습니다. 도구 하나가 작업 트리 · 브랜치 · `openspec/changes/<이름>/` 폴더를 한 번에 만들고, proposal.md 맨 앞 「요청」 절에 받은 말을 그대로 넣습니다. 첨부 파일은 드라이브 주소로 남기고, 만든 위치를 요청한 사람에게 알립니다. 기본은 곧바로 구현이고, 요청한 사람이 고른 경우에만 계획 검토를 거칩니다.

## 무엇을 · 왜

11월까지 유엔진은 요청을 구글 시트의 행 하나로 받았습니다(17장). 요청마다 번호를 붙이고, 훅이 커밋 · PR · 영상을 그 행에 모았습니다. 그런데 요청과 결과물이 서로 다른 곳에 있다 보니 둘을 맞추는 일이 계속 생겼습니다. 시트의 행은 「완료」인데 PR은 열려 있거나, PR은 병합됐는데 시트에는 아무 기록이 없는 식이었습니다.

12월부터는 요청을 **저장소 안의 문서**로 받습니다. 요청 하나는 OpenSpec change 하나가 되고, 요청 번호 대신 change 이름(`add-trash-bin` 같은 영문 kebab)을 씁니다. 요청 내용, 계획, 스펙, 설계, 기록이 모두 한 폴더에 있습니다.

| 파일 | 쓰는 때 | 담는 것 | 다루는 장 |
|---|---|---|---|
| `proposal.md` | 받을 때(「요청」 절) · 구현 뒤(Why · What Changes) | 받은 말 그대로, 받은 때 · 받은 곳 · 첨부, 왜 · 무엇을 바꾸는지 | 3장 |
| `specs/<기능>/spec.md` | 구현 뒤(계획 검토를 거치면 먼저) | 바뀐 요구 사항(delta) | 6장 |
| `design.md` | 구현 뒤(계획 검토를 거치면 먼저) | 이 change의 ADR · Mermaid 그림 · 결정 | 6 · 8장 |
| `tasks.md` | 계획할 때 · 하면서 | 체크 목록 — change 보드의 진행 막대 | 6장 |
| `record.md` | 하면서 · 끝날 때 | 한 일 · 커밋 · 시험 · 영상 · 맡긴 판단 · 승인 · 검수 요청 | 8 · 10 · 13장 |

이렇게 하면 세 가지가 달라집니다.

- **맞출 곳이 하나입니다.** change 폴더는 그 브랜치에 커밋되고 PR과 함께 병합됩니다. 시트는 수집기가 이 폴더를 읽어 다시 쓰는 거울일 뿐이라 따로 맞출 필요가 없습니다(11장).
- **요청이 역사에 남습니다.** 병합한 뒤에도 change는 `openspec/changes/archive/<날짜>-<이름>/`에 남습니다. 몇 달 뒤 "이 기능은 누가 왜 원했나"라는 질문에 `git log`와 그 폴더를 보고 답할 수 있습니다.
- **에이전트가 읽을 곳이 분명합니다.** 갈래를 맡은 에이전트에게 "요청은 이 change 폴더의 proposal.md에 있다"고만 쓰면 됩니다(4장).

OpenSpec에는 제안 · 적용 · 보관으로 이어지는 명령 흐름과 그것을 돕는 스킬도 있습니다. 유엔진은 그 흐름을 따르지 않고, 평소의 작업 방식(구현 · 시험 · 회귀 · 영상)을 유지하면서 **산출물의 형식**(proposal · 스펙 delta · design · tasks)과 archive만 빌려 씁니다. 형식이 같으면 도구(`openspec validate` · `archive`)와 수집기가 그대로 읽을 수 있고, 일하는 순서는 팀이 정할 수 있기 때문입니다.

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="block">**저장소에 OpenSpec을 준비합니다.** 한 번만 하면 됩니다. `--tools none`은 에디터별 명령 파일을 만들지 않고 `openspec/` 폴더만 만듭니다.

```bash
npm install -g @fission-ai/openspec
cd ~/work/notes-app
openspec init --tools none .
```

`openspec/config.yaml`에 이 저장소의 문서 규칙을 적습니다. 에이전트는 change 문서를 쓸 때마다 이 규칙을 읽습니다.

```yaml
schema: spec-driven

context: |
  모든 OpenSpec 산출물은 한국어로 쓴다. 구현 요약이 아니라 밖에 보장하는 계약을 쓴다.
  요청 하나 = change 하나. proposal.md 맨 앞 「## 요청」 절은 받은 말 그대로 두고 고치지 않는다.
  design.md 는 이 change 의 ADR 이다 — Mermaid 클래스 · 시퀀스 그림 필수, 배포가 바뀌면 배포 그림.

rules:
  specs:
    - "Requirement 본문은 한국어 문장 안에 SHALL 을 넣어 쓴다"
    - "함수명 · 클래스명 · 모듈 경로 · 라인 번호를 쓰지 않는다. 관찰 가능한 입력 · 출력 · 상태 · 오류만 쓴다"
```
</li>
<li markdown="block">**요청 글을 파일로 저장합니다.** 받은 말을 고치지 않고 그대로 담습니다. 파일로 넘기면 줄바꿈과 따옴표가 셸에서 깨지지 않습니다.

```text
$ cat ~/course-lab/seed/add-trash-bin/request.txt
노트를 지우면 바로 없어져서 실수로 지운 걸 되살릴 수가 없어요.
지운 노트는 30일 동안 휴지통에 두고, 거기서 되살릴 수 있게 해 주세요.
```
</li>
<li markdown="block">**change를 만듭니다.** 아래는 실습 저장소에서 실제로 실행한 결과입니다. 이 저장소는 원격이 없어서 `--base main`을 줬습니다. 원격이 있는 저장소라면 기본값(`origin/main`)을 그대로 씁니다.

```text
$ ~/.claude/tools/change/new-change.sh --repo ~/work/notes-app --name add-trash-bin --title "지운 노트를 30일 동안 휴지통에" --request-file ~/course-lab/seed/add-trash-bin/request.txt --source 채팅 --attach "[화면 녹화 07.47](https://drive.google.com/file/d/EXAMPLE-recording/view)" --base main
- Creating change 'add-trash-bin'...
✔ Created change 'add-trash-bin' at openspec/changes/add-trash-bin/ (schema: spec-driven)
change: ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin
작업 트리: ~/work/notes-app-add-trash-bin
브랜치: feat/add-trash-bin
검수 요청: 일을 마치면 ~/.claude/tools/change/review-request.sh ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin — 그 전에는 change 보드 「작업 중」(Accept 는 거절됨)

$ git worktree list
~/work/notes-app                d4c35f4 [main]
~/work/notes-app-add-trash-bin  d4c35f4 [feat/add-trash-bin]
```

| 인자 | 뜻 |
|---|---|
| `--repo` | 요청을 받을 저장소(공용 체크아웃) |
| `--name` | change 이름 — 영문 소문자 · 숫자 · `-`만. 브랜치는 `feat/<이름>`, 작업 트리는 `<저장소>-<이름>` |
| `--title` | 한 줄 제목 — proposal.md의 `# 제목`이 되고 change 보드 카드에 보입니다 |
| `--request-file` | 받은 말을 담은 파일 |
| `--source` | 받은 곳(`채팅` · `대시보드 · 하윤`처럼). 메일 주소는 쓰지 않습니다 |
| `--attach` | 첨부 — 파일이면 드라이브에 올린 주소, 링크면 그대로(여러 번 줄 수 있음) |
| `--base` | 작업 트리를 만들 기준(기본 `origin/main`) |
| `--review-plan` | 계획 검토 — 스펙 · 설계를 먼저 쓰고 승인을 받은 뒤 구현(12장) |
| `--no-worktree` | 작업 트리 없이 저장소 폴더에 바로(코드 없는 요청) |
| `--event-fp` | 대시보드 「새 요청」에서 온 요청이면 그 행과 연결하기(12장) |
</li>
<li markdown="block">**proposal.md를 확인합니다.** 아직 커밋하지 않은 새 폴더 하나가 생겼습니다.

```text
$ git status --short --branch
## feat/add-trash-bin
?? openspec/changes/add-trash-bin/

$ cat openspec/changes/add-trash-bin/proposal.md
# 지운 노트를 30일 동안 휴지통에

## 요청

> 노트를 지우면 바로 없어져서 실수로 지운 걸 되살릴 수가 없어요.
> 지운 노트는 30일 동안 휴지통에 두고, 거기서 되살릴 수 있게 해 주세요.

- 받은 때: 2026-12-06 14:25 · 받은 곳: 채팅
- 첨부: [화면 녹화 07.47](https://drive.google.com/file/d/EXAMPLE-recording/view)

## Why

(계획 단계에서 씀)

## What Changes

(계획 단계에서 씀)
```

「요청」 절은 이후에도 고치지 않습니다. 요약이나 윤문도 하지 않습니다(9장). 해석이 필요하면 인용 아래에 「해석:」 목록을 덧붙입니다. Why와 What Changes는 구현을 마친 뒤 실제로 바꾼 내용으로 채웁니다(6장).
</li>
<li markdown="block">**만든 위치를 알립니다.** 요청한 사람이 어디서 진행 상황을 보면 되는지 바로 알 수 있게 합니다. 주 세션은 다음 형식으로 답합니다.

```text
change 로 만들었습니다.
- 저장소: notes-app · change: add-trash-bin(「지운 노트를 30일 동안 휴지통에」)
- 작업 트리: ~/work/notes-app-add-trash-bin · 브랜치: feat/add-trash-bin
- change 보드에서는 notes/add-trash-bin 카드가 「작업 중」으로 보입니다. 끝나면 「검수 대기」로 옮깁니다.
곧바로 구현을 시작합니다.
```
</li>
<li markdown="block">**곧바로 구현할지, 계획 검토를 거칠지 정합니다.** 기본은 곧바로 구현입니다. 요청한 사람이 대시보드에서 「스펙 · 설계를 먼저 검토하고 구현」을 고르면 `--review-plan`으로 만들고, proposal.md 「받은 때」 줄 아래에 표시 줄이 들어갑니다.

```text
- 받은 때: 2026-12-06 14:25 · 받은 곳: 대시보드 · 하윤
- 계획 검토: 먼저(스펙 · 설계 승인 뒤 구현)
```

| | 곧바로 구현(기본) | 계획 검토(고를 때만) |
|---|---|---|
| 먼저 하는 일 | 작업 트리에서 구현 · 시험(4 · 5장) | proposal Why · What, spec delta, design.md를 먼저 씀 |
| 스펙 · 설계 | 구현한 뒤 실제 동작대로(6장) | 구현 전에 쓰고, 구현하면서 달라진 점을 고침 |
| change 보드 단계 | 「작업 중」 | 「계획 검토」 → 세 승인이 모이면 「작업 중」(12장) |
| 어울리는 요청 | 결함 수정, 범위가 분명한 기능 | 여러 화면 · 데이터 구조 · 다른 사람의 시스템에 걸치는 변경 |

계획 검토가 기본이 아닌 까닭은 대부분의 요청에서 구현해 보고 나서야 정확한 스펙을 쓸 수 있기 때문입니다. 먼저 쓴 스펙은 구현하면서 거의 매번 고치게 됩니다. 그래서 계획 검토는 되돌리기 어려운 결정이 있을 때만 씁니다.
</li>
</ol>

## 주 세션에게 주는 규칙

이 방식은 도구보다 규칙이 먼저입니다. 메모리(1장)에 이런 규칙 메모를 둡니다.

```text
요청 하나 = OpenSpec change 하나.
- 채팅 · 녹화 · 대시보드로 받은 요청은 먼저 ~/.claude/tools/change/new-change.sh 로 change 를 만든다(그 저장소의 새 작업 트리).
- proposal.md 「요청」 절에는 받은 말을 그대로 둔다. 고치거나 요약하지 않는다. 해석은 그 아래 「해석:」에.
- 만든 위치(저장소 · change 이름 · 작업 트리 · 브랜치)를 요청한 사람에게 알리고 곧바로 구현한다.
- 「먼저 검토」를 고른 요청만 --review-plan — proposal · spec · design 을 먼저 쓰고 세 승인을 기다린다.
- 시트에 행을 더하거나 요청 번호를 따로 매기지 않는다. 끝나면 검수 요청(review-request.sh 또는 PR).
- 요청 하나가 저장소 둘에 걸치면 저장소마다 change 하나씩.
```

## new-change.sh의 뼈대

유엔진의 도구는 공개하지 않았지만, 하는 일은 단순합니다. 아래 뼈대를 사양으로 주고 Claude Code에게 여러분의 도구를 만들게 하면 됩니다. 표시 줄(`PLAN_REVIEW_LINE`)은 change 보드의 수집기가 글자 그대로 찾는 줄이라 한 글자도 바꾸면 안 됩니다.

```bash
#!/bin/bash
# new-change.sh — 요청 하나를 OpenSpec change 하나로(줄인 뼈대)
set -euo pipefail
PLAN_REVIEW_LINE='- 계획 검토: 먼저(스펙 · 설계 승인 뒤 구현)'   # 수집기와 글자 그대로 같아야 한다
SOURCE="채팅" BASE="origin/main" REVIEW_PLAN=0 ATTACH=()
while [ $# -gt 0 ]; do
  case "$1" in
    --repo) REPO="$2"; shift 2;;          --name) NAME="$2"; shift 2;;
    --title) TITLE="$2"; shift 2;;        --request-file) REQ="$2"; shift 2;;
    --source) SOURCE="$2"; shift 2;;      --attach) ATTACH+=("$2"); shift 2;;
    --base) BASE="$2"; shift 2;;          --review-plan) REVIEW_PLAN=1; shift;;
    *) echo "모르는 인자: $1" >&2; exit 2;;
  esac
done
case "$NAME" in *[!a-z0-9-]*|-*|*-) echo "이름은 영문 소문자 · 숫자 · - 만(kebab): $NAME" >&2; exit 2;; esac

REPO="$(cd "$REPO" && pwd)"
BR="feat/$NAME"; WT="$(dirname "$REPO")/$(basename "$REPO")-$NAME"
git -C "$REPO" remote get-url origin >/dev/null 2>&1 && git -C "$REPO" fetch -q origin
git -C "$REPO" worktree add -q -b "$BR" "$WT" "$BASE"
CH="$WT/openspec/changes/$NAME"
(cd "$WT" && openspec new change "$NAME" --description "$TITLE" >/dev/null)

{
  echo "# $TITLE"; echo; echo "## 요청"; echo
  awk '{print "> " $0}' "$REQ"; echo
  echo "- 받은 때: $(date '+%Y-%m-%d %H:%M') · 받은 곳: $SOURCE"
  [ "$REVIEW_PLAN" = 1 ] && echo "$PLAN_REVIEW_LINE"
  for a in "${ATTACH[@]+"${ATTACH[@]}"}"; do echo "- 첨부: $a"; done   # 파일은 먼저 드라이브에 올려 주소로
  echo; echo "## Why"; echo; echo "(계획 단계에서 씀)"
  echo; echo "## What Changes"; echo; echo "(계획 단계에서 씀)"
} > "$CH/proposal.md"

echo "change: $CH"; echo "작업 트리: $WT"; echo "브랜치: $BR"
```

실제 도구는 여기에 몇 가지를 더합니다. 같은 이름의 작업 트리 · 브랜치 · change가 이미 있으면 멈추고, 첨부가 파일이면 드라이브에 올리며, 대시보드에서 온 요청이면 그 행과 연결합니다(12장).

## 첨부는 드라이브 주소로

화면 녹화나 그림을 받으면 파일 이름만 적어서는 안 됩니다. 「데스크톱/화면 기록 07.47.mov」라고 적어 두면 그 맥에서만 열 수 있습니다. 그렇다고 change 폴더에 넣을 수도 없습니다. change 폴더는 공개 저장소에도 커밋되기 때문입니다.

그래서 `new-change.sh`는 `--attach`에 파일이 오면 첨부 도구(`attach.py`)를 불러 구글 드라이브의 「작업 요청 첨부/<change 이름>」 폴더에 올리고, 그 주소를 「- 첨부:」 줄에 적습니다. 폴더는 회사 도메인 계정만 열 수 있게 공유하고, 같은 내용(MD5)이 이미 있으면 다시 올리지 않습니다. 올리지 못하면 경로만 적고 경고를 출력합니다. `--attach`에 링크를 주면 그대로 적습니다. 위 실습에서는 드라이브에 파일을 올리지 않도록 미리 만든 링크를 넣었습니다.

## 시트와 요청 번호를 쓰지 않는 까닭

| 11월(작업 보드) | 12월(change) | 바꾼 까닭 |
|---|---|---|
| 시트에 행을 더하고 요청 번호를 받음 | `new-change.sh`로 change 폴더를 만듦 | 요청과 결과물을 한곳에 둡니다 |
| 요청 글은 시트 칸에 | proposal.md 「요청」 절에 | 저장소 역사에 남고 PR과 함께 검토됩니다 |
| 훅이 커밋 · PR · 영상을 시트 행에 모음 | 수집기가 저장소를 읽어 시트에 비춤 | 훅이 빠뜨리거나 두 번 쓰는 일이 없어집니다 |
| 사람이 시트에서 상태를 바꿈 | 단계는 저장소 상태로 정해짐 | 시트와 실제가 어긋날 수 없습니다 |

## 자주 겪는 함정

| 함정 | 막는 법 |
|---|---|
| 원격이 없는 저장소에서 기본값 `origin/main`이 없어 작업 트리를 만들지 못합니다 | `--base main`을 줍니다 |
| 이름에 대문자 · 밑줄을 써서 멈춥니다 | `add-trash-bin`처럼 영문 소문자 kebab으로 씁니다 |
| 「요청」 절을 다듬거나 요약합니다 | 받은 말 그대로 둡니다. 해석은 아래 「해석:」에 적습니다 |
| `--source`에 메일 주소를 적습니다 | 이름(또는 계정에서 @ 앞부분)만 씁니다. 공개 저장소에 커밋됩니다 |
| 요청 하나에 저장소 두 곳의 일이 섞입니다 | 저장소마다 change 하나씩 만들고, 서로의 이름을 record.md에 적습니다 |
| change를 만들고 곧바로 「다 됐다」고 알립니다 | 위치만 알리고, 끝났다는 알림은 검수 요청(13장)으로 합니다 |

## 확인 문제

<details class="answer" markdown="1">
<summary>요청 번호를 따로 두지 않는 이유는 무엇인가요?</summary>

change 이름이 곧 요청의 이름이기 때문입니다. 번호를 따로 두면 번호와 change를 연결하는 표가 또 필요하고, 그 표가 실제와 어긋날 수 있습니다. change 보드의 key도 `<저장소 약칭>/<change 이름>`(예: `notes/add-trash-bin`)입니다.
</details>

<details class="answer" markdown="1">
<summary>「요청」 절을 받은 말 그대로 두는 이유는 무엇인가요?</summary>

요청한 사람이 실제로 무엇을 원했는지가 나중에 판단의 기준이 되기 때문입니다. 다듬거나 요약하면 작업자의 해석이 원래 말인 것처럼 남습니다. 해석은 별도 목록으로 적어 둘을 구분합니다.
</details>

<details class="answer" markdown="1">
<summary>계획 검토를 기본으로 하지 않는 이유는 무엇인가요?</summary>

대부분의 요청은 구현해 보고 나서야 정확한 스펙과 설계를 쓸 수 있기 때문입니다. 먼저 쓴 문서는 구현하면서 자주 고치게 되고, 승인을 기다리는 동안 일이 멈춥니다. 그래서 여러 화면이나 데이터 구조에 걸쳐 되돌리기 어려운 변경만 계획 검토로 받습니다.
</details>

다음 [4장](worktrees.html)에서는 change마다 생긴 작업 트리에서 에이전트들에게 일을 나눠 맡깁니다.

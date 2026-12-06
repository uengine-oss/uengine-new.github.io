# 검수 · Accept · 병합 · archive

> 일을 마치면 검수 요청을 올립니다. PR이 있으면 초안이 아닌 PR을 열고, PR이 없으면 `review-request.sh`로 record.md에 「- 검수 요청 · <시각>」 줄을 씁니다. change 보드에서 「검수 대기」가 되면 PO가 결과를 보고 Accept · 피드백 · 보류 · 버림 가운데 하나를 누릅니다. Accept는 「검수 대기」에서만 받고, 수집기가 확인 → archive → CI → 병합을 차례로 진행해 「종료」로 옮깁니다. 병합한 뒤에는 마케팅이 이어집니다.

## 무엇을 · 왜

11월까지는 시험을 통과하면 작업자가 바로 병합했습니다. 기본 브랜치 병합이 곧 운영 배포인 저장소에서는 시험을 통과한 변경 사항이 모두 운영에 배포됐습니다. 12월부터는 **병합이 곧 검수**입니다. PO가 결과(영상 · 문서 · 화면)를 보고 Accept를 누르는 것이 병합 지시입니다. 작업자는 묻지 않고 끝까지 가되, 운영으로 나가는 마지막 문은 사람이 엽니다.

| 단추 | 사건 | 누가 | 처리 결과 |
|---|---|---|---|
| Accept | `accept` | po | `진행 중 — 확인` → … → `병합됨 <짧은 sha> · archive <폴더>` |
| 피드백 보내기 | `feedback` | 아무 역할 | `피드백 받음 — record.md 에 덧붙임` |
| 보류 · 보류 풀기 | `hold` · `unhold` | po | `보류함` · `보류 풀림` |
| 버림 | `drop` | po | `버림 — PR 닫음`(브랜치 · 작업 트리는 남김) |

**Accept는 「검수 대기」에서만 받습니다.** 이 규칙은 실제로 겪은 일에서 나왔습니다. PR이 없는 change를 「record.md가 있으면 검수 대기」로 보던 때, 작업 중에 쓴 record.md 때문에 작업이 반쯤 진행된 브랜치가 검수 대기로 보였고 거기에 Accept가 눌렸습니다. 그 뒤로 두 가지를 바꿨습니다. 일을 마쳤다는 신호를 검수 요청 줄로 따로 두었고, 다른 단계에서 온 Accept는 아무것도 하지 않고 거절하게 했습니다.

## 검수 요청 올리기

<ol class="steps" markdown="1">
<li markdown="block">**올리기 전에 빈칸을 확인합니다.** 시험(5장), 스펙 delta와 design.md(6장), `openspec validate --strict`와 그림 검사, 독립 검토(7장), record.md의 한 일 · 시험 결과 · 맡긴 판단(8장), 영상 두 편의 링크(10장)가 모두 있어야 합니다. PO는 이것만 보고 판단합니다. 빈칸 확인은 15장에서 스크립트로 만듭니다.
</li>
<li markdown="block">**PR이 있는 저장소라면 PR을 엽니다.** 초안이 아닌 PR이 열려 있으면 다음 회차에 「검수 대기」가 됩니다. 아직 고칠 것이 있으면 초안으로 열어 둡니다(「작업 중」). PR 본문에는 change 폴더 경로와 영상 링크를 적습니다.

```bash
gh pr create --title "휴지통 — 지운 노트를 30일 동안 되살리기" --body-file /tmp/pr-body.md
```
</li>
<li markdown="block">**PR이 없는 change라면 검수 요청 줄을 씁니다.** 원격이 없는 저장소나 코드가 없는 change는 PR이 생기지 않습니다. 이때는 `review-request.sh`가 record.md 끝에 절과 줄을 씁니다. 도구는 커밋하지 않으므로, 작업 커밋에 함께 넣습니다.

```text
$ ~/.claude/tools/change/review-request.sh ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin
검수 요청 — - 검수 요청 · 2026-12-06 14:25 → ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin/record.md

$ tail -4 openspec/changes/add-trash-bin/record.md

## 검수 요청

- 검수 요청 · 2026-12-06 14:25

$ git commit -qam "add-trash-bin: 검수 요청"
```

줄은 늘 하나입니다. 다시 실행하면 기존 줄을 지우고 새 시각으로 씁니다. 피드백을 받아 다시 고치기 시작할 때는 `--clear`로 지웁니다. 그러면 다음 회차에 「작업 중」으로 돌아가고, 그동안 Accept는 거절됩니다.
</li>
<li markdown="block">**수집기가 「검수 대기」로 옮깁니다.**

```text
$ python3 collector/collect.py --no-sheet --print
검수 대기        notes/add-trash-bin                                      worktree
계획 검토        notes/tag-colors                                         worktree
```
</li>
</ol>

`review-request.sh`의 뼈대는 이렇습니다. 줄 앞의 `- 검수 요청 · `는 수집기가 글자 그대로 찾는 줄이므로 바꾸면 안 됩니다. 코드 울타리 안의 줄은 건드리지 않습니다. 설명에 예로 적은 줄을 검수 요청으로 보지 않게 하기 위해서입니다.

```bash
#!/bin/bash
# review-request.sh <change 폴더> [--clear] — 줄인 뼈대
set -euo pipefail
PREFIX='- 검수 요청 · '        # 수집기와 글자 그대로 같아야 한다
HEAD='## 검수 요청'
DIR="$1"; MODE="${2:-}"; AT="$(date '+%Y-%m-%d %H:%M')"
REC="$DIR/record.md"; [ -f "$REC" ] || printf '# 기록 — %s\n' "$(basename "$DIR")" > "$REC"
python3 - "$REC" "$PREFIX" "$HEAD" "$MODE" "$AT" <<'PY'
import sys
path, prefix, head, mode, at = sys.argv[1:]
out, fence = [], False
for ln in open(path, encoding="utf-8").read().splitlines():
    s = ln.strip()
    if s.startswith("```"): fence = not fence
    if not fence and (s.startswith(prefix) or s == head): continue   # 앞의 줄 · 절 머리를 지운다
    out.append(ln)
while out and not out[-1].strip(): out.pop()
if mode != "--clear": out += ["", head, "", prefix + at]
open(path, "w", encoding="utf-8").write("\n".join(out) + "\n")
PY
```

## Accept

<ol class="steps" markdown="1">
<li markdown="block">**PO가 결과를 봅니다.** 자세히 보기에서 요청 · 문서 · PR · 영상을 보고 판단합니다. Accept 단추는 「검수 대기」에서만 열리고, 다른 단계에서는 닫힌 채 까닭이 보입니다.

![아직 「작업 중」인 change — Accept가 닫혀 있고 「작업자가 검수 요청을 하면 검수 대기가 되고 그때 열려요」라는 까닭이 보임](img/cb-accept-gate.webp)
</li>
<li markdown="block">**Accept를 보냅니다.** 확인 창은 어떤 작업이 진행될지 알려 줍니다. PR이 있으면 Accept 행의 글에 PO가 본 PR 머리 커밋(`head=<sha>`)이 실립니다. 그 사이에 PR에 새 커밋이 추가되면 수집기는 병합하지 않고 멈춥니다. 검수한 커밋만 병합하기 위해서입니다.

![Accept 확인 창 — 지금 커밋을 검수 통과로 보내면 수집기가 archive하고 CI를 기다려 그 커밋을 병합한다는 설명](img/cb-confirm-accept.webp)
</li>
<li markdown="block">**수집기가 단계를 먼저 봅니다.** Accept를 받으면 보류 중인지(`거절: 보류 중`), 이미 진행 중인지(`이미 진행 중`), 그 회차의 단계가 「검수 대기」인지를 차례로 봅니다. 「검수 대기」가 아니면 git · GitHub · OpenSpec을 호출하지 않고 거절만 적습니다. 실습 저장소에서 시험 모드(`--dry-run --simulate`)로 두 change에 Accept를 보내 봤습니다.

```text
$ python3 collector/collect.py --dry-run --simulate accept notes/tag-colors
[dry-run] 스냅숏 2026-12-06T14:25:31+09:00 · change 2건 — 시트 · 저장소 · PR · 상태 파일은 바꾸지 않음
시험 사건 하나: accept notes/tag-colors
진행 중인 accept 0건 · 보류 0건
받은 사건 2행: accept notes/tag-colors
  → 거절: 아직 검수 대기가 아님(작업 중)

$ python3 collector/collect.py --dry-run --simulate accept notes/add-trash-bin
[dry-run] 스냅숏 2026-12-06T14:25:31+09:00 · change 2건 — 시트 · 저장소 · PR · 상태 파일은 바꾸지 않음
시험 사건 하나: accept notes/add-trash-bin
진행 중인 accept 0건 · 보류 0건
받은 사건 2행: accept notes/add-trash-bin
  → 진행 중 — 확인 끝 · archive 할 차례
  할 일:
    - openspec archive add-trash-bin --yes   (~/work/notes-app-add-trash-bin)
    - git add -A -- openspec/changes/add-trash-bin · openspec/changes/archive/<날짜>-add-trash-bin · openspec/specs 의 바뀐 파일만
    - git commit -m "archive: add-trash-bin"
  그다음: 다음 회차에 main 체크아웃에서 git merge --no-ff feat/add-trash-bin
```
</li>
<li markdown="block">**1분 회차마다 한 단계씩 진행합니다.** Accept는 상태 기계로 진행합니다. 각 단계에서 처리 결과를 `진행 중 — …`으로 고쳐 쓰므로 PO는 카드에서 현재 어디까지 진행됐는지 확인합니다.

| 걸음 | 하는 일 |
|---|---|
| 확인 | PR이 열려 있고 초안이 아님 · 충돌 없음 · CI 성공(또는 검사 없음) · 머리 커밋이 검수한 것과 같음 · PR이 이 change만 담음 |
| archive | 그 저장소의 OpenSpec CLI로 archive하고 「archive: <이름>」으로 커밋해 PR 브랜치에 푸시 |
| CI | 새 머리 커밋의 CI를 60분까지 기다림 |
| 병합 | `gh pr merge --merge --match-head-commit`으로 그 커밋만 병합 |

끝나면 처리 결과가 `병합됨 <짧은 sha> · archive <폴더>`가 됩니다. 어느 단계에서든 실패하면 `실패: <까닭>`(초안 · 충돌 · CI 실패 · CI 시간 초과(60분) · head가 바뀜 …)을 적고 멈춥니다. 다시 시도하지 않습니다. 고친 뒤 PO가 Accept를 새로 보내면 처음부터 다시 진행합니다. 진행 중에 보류나 버림이 오면 `실패: 보류로 멈춤` · `실패: 버림으로 멈춤`으로 멈춥니다.
</li>
<li markdown="block">**원격이 없는 저장소는 로컬에서 합칩니다.** PR이 없으므로 archive 커밋을 작업 트리 브랜치에 만들고, main 체크아웃에서 `--no-ff`로 병합합니다. 실습 저장소에서 수집기가 할 작업을 그대로 실행한 출력입니다.

```text
$ openspec archive add-trash-bin --yes
Specs to update:
  notes: update
Applying changes to openspec/specs/notes/spec.md:
  + 2 added
  ~ 1 modified
Totals: + 2, ~ 1, - 0, → 0
Specs updated successfully.
Change 'add-trash-bin' archived as '2026-12-06-add-trash-bin'.

$ git commit -q -m "archive: add-trash-bin" -- openspec

$ cd ~/work/notes-app
$ git merge --no-ff -m "Merge branch 'feat/add-trash-bin'" feat/add-trash-bin
Merge made by the 'ort' strategy.
 10 files changed, 277 insertions(+), 8 deletions(-)

$ git log --oneline --graph -6
*   ea30fa3 Merge branch 'feat/add-trash-bin'
|\  
| * b238d69 archive: add-trash-bin
| * 9210ca6 add-trash-bin: 검수 요청
| * 7d527f7 add-trash-bin: proposal Why · 스펙 delta(notes) · design.md(ADR · 그림 2) · tasks · record
| * 255f11f add-trash-bin: 지우면 휴지통에 30일 · 되살리기 · 비우기(시험 TR-U-01~04)
|/  
* d4c35f4 notes-app: 노트 만들기 · 목록 · 지우기 + openspec
```

브랜치의 커밋 네 개가 요청부터 완료까지의 과정을 그대로 보여 줍니다. 구현 · 문서 · 검수 요청 · archive입니다. 다음 회차에 수집기는 main에서 archive 폴더를 찾아 「종료」로 옮깁니다. 처리 결과는 `병합됨 <짧은 sha> · archive <폴더>`입니다.

```text
$ python3 collector/collect.py --no-sheet --print
작업 중         notes/tag-colors                                         worktree
종료           notes/add-trash-bin                                      main
```
</li>
</ol>

## 코드 없는 change

문서만 바꾸는 change처럼 PR이 생길 일이 없는 change도 있습니다. 원격이 없는 저장소라면 위와 같이 main 체크아웃에서 archive 커밋을 만들고 `archive 됨 <짧은 sha> · <폴더>`로 끝냅니다. 원격이 있는 저장소라면 main에 바로 푸시해도 되는 저장소로 표시해 둔 곳(`direct_archive`)에서만 그렇게 합니다. 그 밖의 저장소는 `실패: 코드 없는 change 는 채팅으로 — 이 저장소는 main 에 바로 올리지 않음`으로 멈춥니다. main 푸시가 곧 운영 배포인 저장소에서, 사람이 보지 않은 커밋이 자동으로 main에 올라가지 않게 하려는 것입니다.

## 병합 실패 — main을 합쳐 다시

열린 PR이 main과 충돌하거나 필수 CI가 실패하면 「병합 실패」가 됩니다. Accept 도중에 충돌이 나도 같습니다. 이름만 보면 병합을 시도하다 실패한 것처럼 읽히므로, 대시보드는 단계 옆에 까닭을 함께 보여 줍니다. 충돌이면 「충돌 — main 합치기 필요」, 필수 CI가 실패했으면 「CI 실패」입니다. 단계 이름은 그대로입니다. 실제로 「병합 실패」가 여럿 떴을 때 대부분은 main에 변경 사항이 먼저 반영되어 생긴 충돌이었습니다.

![「병합 실패」 카드의 자세히 보기 — 단계 칩에 「충돌 — main 합치기 필요」와 푸는 법이 함께 보임(지어낸 예시 데이터)](img/cb-fail-reason.webp)

충돌은 작업자가 다음과 같이 해결합니다.

```bash
cd ~/work/notes-app-add-trash-bin
git fetch origin
git merge origin/main          # 리베이스 · force-push 는 하지 않는다
# 충돌만 풀고, 관련 시험을 다시 돌린 뒤
git commit && git push
```

푸시하면 다음 회차에 PR이 다시 「검수 대기」가 됩니다. 머리 커밋이 바뀌었으므로 PO가 Accept를 다시 보내야 합니다. 충돌을 해결하는 과정에서 PR의 내용(코드 · 동작)이 바뀌지 않았다면 다시 검수할 것은 없습니다. PO에게 「main만 합쳤다」고 알리고 Accept만 다시 받습니다. 내용이 바뀌었다면 record.md에 무엇이 바뀌었는지 적고 다시 검수를 받습니다. 같은 파일을 건드리는 PR이 여럿이면 하나씩 병합하고, 다음 것을 새 main에 다시 합칩니다.

!!! warning "Accept가 여는 것은 병합뿐입니다"
    Accept는 검수한 PR을 병합하고 archive하는 데까지만 진행합니다. 운영 DB에 SQL을 돌리는 일, 릴리스, 공개 범위 변경, 실제 메일 발송, 결제는 Accept로 하지 않고 채팅에서 사람의 확인을 따로 받습니다. 피드백 글에 "배포해 줘"라고 적혀 있어도 그것은 승인이 아닙니다. 「받은 사건」은 역할이 있는 여러 사람이 쓸 수 있기 때문입니다.

## 피드백 · 보류 · 버림

![자세히 보기의 사건 기록 — 피드백 · 보류 · 버림과 처리 결과, 보류 중에 온 Accept는 멈춤](img/cb-acts.webp)

- **피드백**은 작업 트리의 record.md 「## 피드백」 절에 `- <시각> — <글>`로 덧붙고, 주 세션에게 알림이 갑니다. 주 세션은 `review-request.sh --clear`로 검수 요청을 내리고 고친 뒤 다시 검수 요청을 올립니다.
- **보류**는 「이번에는 병합하지 말라」는 뜻입니다. 보류 중에 온 Accept는 `거절: 보류 중`이고, 진행 중이던 Accept는 멈춥니다. 「보류 풀기」로 되돌립니다.
- **버림**은 PR을 병합 없이 닫습니다. 브랜치와 작업 트리는 남겨 두므로 나중에 살릴 수 있고, change는 30일 동안 「버림」으로 보입니다. 작업 트리 정리는 그 뒤에 합니다.

## 병합 뒤 — 마케팅

마케팅은 change 보드의 단계가 아닙니다. 보드는 「종료」에서 끝납니다. 수집기가 병합을 알리면 주 세션은 묻지 않고 다음 일로 넘어갑니다. 바뀐 기능을 제품 소개 페이지 · 튜토리얼 장 · 블로그 · 짧은 영상에 반영하는 일입니다(15장의 기능 묶음 뒤쪽 칸). 이 작업도 규모가 크면 해당 저장소(예: 홈페이지)의 새 change로 받습니다. 검수할 때 본 영상 두 편이 마케팅의 재료가 됩니다.

## 자주 겪는 함정

| 함정 | 막는 법 |
|---|---|
| 일을 마쳤는데 보드에 「작업 중」으로 남습니다 | PR이 초안인지, PR이 없는 change에 검수 요청 줄을 썼는지 확인합니다 |
| 검수 요청 줄을 커밋하지 않아 다른 체크아웃에서는 보이지 않습니다 | 작업 커밋에 함께 넣습니다 |
| 피드백을 받고 고치는 동안 Accept가 눌립니다 | 고치기 시작할 때 `--clear`로 검수 요청을 내립니다 |
| Accept 뒤 PR에 커밋을 더 올려 수집기가 멈춥니다 | Accept를 보낸 뒤에는 그 PR에 푸시하지 않습니다. 고칠 것이 있으면 피드백 → 다시 검수 요청 |
| 한 PR에 change 둘을 담아 Accept가 멈춥니다 | PR 하나에 change 하나. 여럿을 한꺼번에 병합해야 하면 채팅으로 합니다 |
| 작업 트리에 change 밖의 미커밋 파일이 남아 archive가 멈춥니다 | 커밋하거나 지운 뒤 Accept를 다시 받습니다 |

## 확인 문제

<details class="answer" markdown="1">
<summary>PR이 없는 change에서 record.md가 있는 것만으로 「검수 대기」로 보지 않는 이유는 무엇인가요?</summary>

record.md는 작업 중에도 쓰기 때문입니다. 실제로 작업이 반쯤 진행된 브랜치가 검수 대기로 보여 Accept가 눌린 일이 있었습니다. 그래서 일을 마쳤다는 신호를 검수 요청 줄 하나로 따로 두고, 그 줄이 있을 때만 검수 대기로 봅니다.
</details>

<details class="answer" markdown="1">
<summary>Accept 행에 PR 머리 커밋을 싣는 이유는 무엇인가요?</summary>

PO가 검수한 그 커밋만 병합하기 위해서입니다. Accept를 누른 뒤 PR에 새 커밋이 추가되면 PO가 보지 않은 코드가 병합될 수 있습니다. 수집기는 지금 머리 커밋이 실린 값과 다르면 멈추고, 병합할 때도 `--match-head-commit`으로 다시 확인합니다.
</details>

<details class="answer" markdown="1">
<summary>Accept가 실패하면 수집기가 다시 시도하지 않는 이유는 무엇인가요?</summary>

실패에는 사람이 판단해야 할 사유(충돌 · CI 실패 · 새 커밋)이 있기 때문입니다. 자동으로 다시 시도하면 고치지 않은 상태로 병합되거나 같은 실패가 반복됩니다. 작업자가 고치고, PO가 Accept를 새로 보낼 때만 처음부터 다시 진행합니다.
</details>

다음 [14장](recording-loop.html)에서는 화면 녹화 한 편을 change로 받아 고치고 검수에 올리는 한 차례의 과정을 살펴봅니다.

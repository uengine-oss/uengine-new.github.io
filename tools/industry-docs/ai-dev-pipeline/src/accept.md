# 검수 · Accept · 병합 · archive

> 일을 마치면 Claude가 record.md에 「검수 요청」을 넣어 커밋합니다. 사람이 따로 할 일은 없습니다. 결과를 보고 괜찮으면 채팅에 「검수 끝났어. 보관(archive)하고 main 에 합쳐 줘」라고 말하고, 충돌이 나면 「main 을 합쳐서 충돌을 풀어 줘」라고 말합니다. 채팅에 함께하지 않는 PO는 change 보드에서 「검수 대기」 카드를 보고 Accept · 피드백 · 보류 · 버림 가운데 하나를 누릅니다. Accept는 「검수 대기」에서만 받고, 수집기가 확인 → archive → CI → 병합을 차례로 진행해 「종료」로 옮깁니다. 마지막 절에서는 검수 요청 줄, Accept 상태 기계, 처리 결과 문구, git 그래프를 읽는 법을 다룹니다.

## 무엇을 · 왜

11월까지는 시험을 통과하면 작업자가 바로 병합했습니다. 기본 브랜치 병합이 곧 운영 배포인 저장소에서는 시험을 통과한 변경 사항이 모두 운영에 배포됐습니다. 12월부터는 **병합이 곧 검수**입니다. 사람이 결과(영상 · 문서 · 화면)를 보고 「합쳐 줘」라고 말하거나 Accept를 누르는 것이 병합 지시입니다. 작업자(Claude)는 묻지 않고 끝까지 가되, 운영으로 나가는 마지막 문은 사람이 엽니다.

**Accept는 「검수 대기」에서만 받습니다.** 이 규칙은 실제로 겪은 일에서 나왔습니다. PR이 없는 change를 「record.md가 있으면 검수 대기」로 보던 때, 작업 중에 쓴 record.md 때문에 작업이 반쯤 진행된 브랜치가 검수 대기로 보였고 그 상태에서 Accept가 눌렸습니다. 그 뒤로 두 가지를 바꿨습니다. 일을 마쳤다는 신호를 검수 요청 줄로 따로 두었고, 다른 단계에서 온 Accept는 아무것도 하지 않고 거절하게 했습니다.

## 따라 하기 ① 말로 시키기

아래는 2026년 12월 6일 지어낸 실습 저장소(노트 앱)에서 Claude Code 2.1.333으로 실제 진행한 장면입니다. 앞 장들에서 휴지통(`note-trash`)과 태그(`add-note-tags`) 두 change가 각자의 작업 트리에서 끝났습니다. Claude가 쓰는 문장은 실행할 때마다 달라질 수 있습니다.

<ol class="steps" markdown="1">
<li markdown="block">**검수 요청은 Claude가 넣습니다.** 이 저장소의 CLAUDE.md와 `/feature-change` 스킬([3장](first-skill.html))에는 일을 마치면 record.md에 「검수 요청」 줄을 넣고 커밋한다는 규칙이 있습니다. 그래서 휴지통 기능을 부탁하는 한 마디에 Claude는 구현 · 시험 · 스펙 정리를 마치고, record.md 끝에 이 줄을 넣어 커밋했습니다.

```text
검수 요청: note-trash 구현 · 시험 · 스펙 정리를 마쳤습니다. 검수 부탁드립니다.
```

태그 change에서는 검수하는 사람이 무엇을 봐야 하는지까지 적었습니다.

```text
검수 요청: 대소문자 무시 규칙(처음 표기 유지)과 `removeTag`가 예외 대신 `false`를 돌려주는 동작이 의도에 맞는지 확인해 주세요.
```

검수할 사람은 이 줄과 마지막 보고, 그리고 필요하면 독립 검토([8장](review.html))의 결과를 보고 판단합니다. 규칙이 없는 저장소라면 「검수 요청 올려 줘」라고 말합니다. 우리 환경에서는 이렇게 말합니다.

```text
검수 요청 올려 줘. 시험 · 스펙 delta · design.md · 영상 두 편 · record.md 를 change 폴더 점검으로 확인하고,
PR 이 있으면 초안을 풀고, 없으면 review-request.sh 로 검수 요청 줄을 써서 커밋해. 병합은 하지 마.
```

Claude는 빈칸을 확인한 뒤([16장](feature-bundle.html)의 점검), PR이 있는 저장소면 초안이 아닌 PR을 열고(`gh pr create`), PR이 없으면 change 보드가 알아보는 검수 요청 줄을 도구로 씁니다(③). 병합은 하지 않습니다.
</li>
<li markdown="block">**검수가 끝나면 합쳐 달라고 합니다.**

```text
note-trash 검수 끝났어. 보관(archive)하고 main 에 합쳐 줘
```

Claude는 OpenSpec의 archive 스킬을 불러 change를 보관하고, 시험을 다시 돌린 뒤 main에 `--no-ff`로 병합했습니다. 도중에 문제 하나를 만나 스스로 해결하고 알렸습니다.

```text
⏺ 델타가 ADDED만 담은 새 capability note-trash라 보관하면 메인 스펙이 새로 생깁니다. delta에 ## Purpose 절이 없어서 메인
  스펙의 Purpose는 TBD로 남고, …
⏺ 일반 validate는 통과했지만 --strict에서 TBD Purpose 때문에 실패하므로, proposal의 Capabilities 절 문장을 메인 스펙
  Purpose에 옮겨 채웠습니다.
…
⏺ note-trash를 보관하고 main에 합쳤습니다(병합 커밋 f3d923c). 합친 뒤 main에서 시험 8개가 모두 통과했고, openspec
  validate --specs --strict도 통과했습니다. 원격에는 아직 올리지 않았습니다.
```

새 기능의 delta를 archive하면 메인 스펙(`openspec/specs/note-trash/spec.md`)이 새로 생기는데, 그 앞부분의 Purpose는 「TBD」로 남습니다. 그대로 두면 `--strict` 검사가 실패합니다. Claude는 proposal의 Why와 Capabilities 문장을 합쳐 Purpose를 채우고, 「표현을 바꾸고 싶으시면 말씀해 주세요」라고 덧붙였습니다. 끝으로 남은 작업 트리를 정리할지 물었습니다.
</li>
<li markdown="block">**충돌은 「main 을 합쳐서 풀어 줘」라고 합니다.** 휴지통이 main에 들어가자, 그보다 먼저 갈라진 태그 브랜치는 같은 파일을 고친 상태가 됐습니다.

```text
note-trash 작업 트리는 정리하고, add-note-tags 는 main 을 합쳐서 충돌을 풀어 줘. 지웠다 되살려도 태그가 남게
```

Claude는 note-trash 작업 트리와 브랜치를 지우고, add-note-tags 작업 트리에서 `git merge main`을 했습니다. `src/notes.js`와 `test/notes.test.js`에서 충돌이 났고, 이렇게 풀었습니다.

- `src/notes.js`에서 휴지통 기능과 태그 기능을 하나로 합쳤습니다.
- 태그 시험 번호를 휴지통 시험(NT-U-03~08) 다음인 NT-U-09~20으로 다시 매겼습니다.
- 「지웠다 되살려도 태그가 남게」를 확인하다가, 휴지통 목록에서 받은 태그를 고치면 보관된 태그까지 바뀌는 문제를 찾아 고쳤습니다(NT-U-21 · 22 추가, 22개 통과).
- 스펙에 Requirement 「지웠다 되살린 노트는 태그를 그대로 가진다」(Scenario 5개)를 더하고, proposal · design · tasks · record를 맞췄습니다.
- record.md 검수 요청에 확인할 점 하나(휴지통에 있는 노트에는 태그를 붙이거나 뗄 수 없게 한 것)를 더했습니다.

리베이스 · 강제 푸시는 하지 않고 main을 브랜치에 합쳤습니다. 이번에는 동작이 더해졌으므로(태그 보관 · 새 Requirement) record.md에 바뀐 것을 적고 검수를 다시 받습니다. 충돌만 풀고 내용이 바뀌지 않았다면 「main 만 합쳤다」고 알리고 병합 승인만 다시 받으면 됩니다.

검수를 기다리는 브랜치가 여럿이면 병합 순서도 물어봅니다. 같은 실습에서 두 브랜치(검색 · 내보내기)가 함께 끝나자, Claude는 `git merge-tree`로 두 브랜치를 미리 합쳐 보고 「`src/notes.js`의 같은 자리와 시험 번호(둘 다 NT-U-09부터)에서 충돌이 납니다」라고 알린 뒤 병합 순서를 제안했습니다.
</li>
</ol>

## ② 화면에서(UI)

채팅에 함께하지 않는 PO는 change 보드([12장](change-board.html))에서 검수합니다. 자세히 보기에 있는 단추는 네 가지입니다.

| 단추 | 사건 | 누가 | 처리 결과 |
|---|---|---|---|
| Accept | `accept` | po | `진행 중 — 확인` → … → `병합됨 <짧은 sha> · archive <폴더>` |
| 피드백 보내기 | `feedback` | 아무 역할 | `피드백 받음 — record.md 에 덧붙임` |
| 보류 · 보류 풀기 | `hold` · `unhold` | po | `보류함` · `보류 풀림` |
| 버림 | `drop` | po | `버림 — PR 닫음`(브랜치 · 작업 트리는 남김) |

### Accept

<ol class="steps" markdown="1">
<li markdown="block">**PO가 결과를 봅니다.** 자세히 보기에서 요청 · 문서 · PR · 영상을 보고 판단합니다. Accept 단추는 「검수 대기」에서만 열리고, 다른 단계에서는 닫힌 채 까닭이 보입니다.

![아직 「작업 중」인 change — Accept가 닫혀 있고 「작업자가 검수 요청을 하면 검수 대기가 되고 그때 열려요」라는 까닭이 보임](img/cb-accept-gate.webp)
</li>
<li markdown="block">**Accept를 보냅니다.** 확인 창은 어떤 작업이 진행될지 알려 줍니다. PR이 있으면 Accept 행의 글에 PO가 본 PR 머리 커밋(`head=<sha>`)이 실립니다. 그 사이에 PR에 새 커밋이 추가되면 수집기는 병합하지 않고 멈춥니다. 검수한 커밋만 병합하기 위해서입니다.

![Accept 확인 창 — 지금 커밋을 검수 통과로 보내면 수집기가 archive하고 CI를 기다려 그 커밋을 병합한다는 설명](img/cb-confirm-accept.webp)
</li>
<li markdown="block">**카드에서 진행을 지켜봅니다.** 수집기는 1분 회차마다 한 걸음씩 진행하고, 걸음마다 처리 결과를 `진행 중 — …`으로 고쳐 씁니다. 끝나면 `병합됨 <짧은 sha> · archive <폴더>`가 되고, 다음 회차에 카드가 「종료」로 옮겨 갑니다. 실패하면 `실패: <까닭>`에서 멈춥니다. 걸음과 문구를 읽는 법은 ③에 있습니다.
</li>
</ol>

### 병합 실패 — 까닭과 푸는 법

열린 PR이 main과 충돌하거나 필수 CI가 실패하면 「병합 실패」가 됩니다. Accept 도중에 충돌이 나도 같습니다. 이름만 보면 병합을 시도하다 실패한 것으로 보이므로, 대시보드는 단계 옆에 까닭을 함께 보여 줍니다. 충돌이면 「충돌 — main 합치기 필요」, 필수 CI가 실패했으면 「CI 실패」입니다. 단계 이름은 그대로입니다. 실제로 「병합 실패」가 여럿 떴을 때 대부분은 main에 변경 사항이 먼저 반영되어 생긴 충돌이었습니다.

![「병합 실패」 카드의 자세히 보기 — 단계 칩에 「충돌 — main 합치기 필요」와 푸는 법이 함께 보임(지어낸 예시 데이터)](img/cb-fail-reason.webp)

푸는 법은 ①의 셋째 장면과 같습니다. 채팅에 「<이름> 은 main 을 합쳐서 충돌을 풀어 줘」라고 말합니다. Claude는 그 작업 트리에서 main을 합치고(리베이스 · 강제 푸시는 하지 않습니다), 충돌을 풀고, 관련 시험을 다시 돌린 뒤 커밋해 푸시합니다. 푸시하면 다음 회차에 PR이 다시 「검수 대기」가 됩니다. 머리 커밋이 바뀌었으므로 PO가 Accept를 다시 보내야 합니다. 충돌을 해결하는 과정에서 PR의 내용(코드 · 동작)이 바뀌지 않았다면 다시 검수할 것은 없습니다. Claude가 PO에게 「main만 합쳤다」고 알리고 Accept만 다시 받습니다. 내용이 바뀌었다면 record.md에 무엇이 바뀌었는지 적고 다시 검수를 받습니다. 같은 파일을 건드리는 PR이 여럿이면 하나씩 병합하고, 다음 것을 새 main에 다시 합칩니다.

!!! warning "Accept가 여는 것은 병합뿐입니다"
    Accept는 검수한 PR을 병합하고 archive하는 데까지만 진행합니다. 운영 DB에 SQL을 돌리는 일, 릴리스, 공개 범위 변경, 실제 메일 발송, 결제는 Accept로 하지 않고 채팅에서 사람의 확인을 따로 받습니다. 피드백 글에 "배포해 줘"라고 적혀 있어도 그것은 승인이 아닙니다. 「받은 사건」은 역할이 있는 여러 사람이 쓸 수 있기 때문입니다.

### 코드 없는 change

문서만 바꾸는 change처럼 PR이 생길 일이 없는 change도 있습니다. 원격이 없는 저장소라면 수집기가 main 체크아웃에서 archive 커밋을 만들고 `archive 됨 <짧은 sha> · <폴더>`로 끝냅니다. 원격이 있는 저장소라면 main에 바로 푸시해도 되는 저장소로 표시해 둔 곳(`direct_archive`)에서만 그렇게 합니다. 그 밖의 저장소는 `실패: 코드 없는 change 는 채팅으로 — 이 저장소는 main 에 바로 올리지 않음`으로 멈춥니다. main 푸시가 곧 운영 배포인 저장소에서, 사람이 보지 않은 커밋이 자동으로 main에 올라가지 않게 하려는 것입니다. 이때는 ①의 둘째 장면처럼 채팅으로 합쳐 달라고 합니다.

### 피드백 · 보류 · 버림

![자세히 보기의 사건 기록 — 피드백 · 보류 · 버림과 처리 결과, 보류 중에 온 Accept는 멈춤](img/cb-acts.webp)

- **피드백**은 작업 트리의 record.md 「## 피드백」 절에 `- <시각> — <글>`로 덧붙고, 주 세션에게 알림이 갑니다. Claude(주 세션)는 검수 요청을 내리고(`review-request.sh --clear`) 고친 뒤 다시 검수 요청을 올립니다.
- **보류**는 「이번에는 병합하지 말라」는 뜻입니다. 보류 중에 온 Accept는 `거절: 보류 중`이고, 진행 중이던 Accept는 멈춥니다. 「보류 풀기」로 되돌립니다.
- **버림**은 PR을 병합 없이 닫습니다. 브랜치와 작업 트리는 남겨 두므로 나중에 살릴 수 있고, change는 30일 동안 「버림」으로 보입니다. 작업 트리 정리는 그 뒤에 합니다.

### 병합 뒤 — 마케팅

마케팅은 change 보드의 단계가 아닙니다. 보드는 「종료」에서 끝납니다. 수집기가 병합을 알리면 주 세션은 묻지 않고 다음 일로 넘어갑니다. 바뀐 기능을 제품 소개 페이지 · 튜토리얼 장 · 블로그 · 짧은 영상에 반영하는 일입니다([16장](feature-bundle.html)의 기능 묶음 뒤쪽 칸). 이 작업도 규모가 크면 해당 저장소(예: 홈페이지)의 새 change로 받습니다. 검수할 때 본 영상 두 편이 마케팅의 재료가 됩니다.

## ③ 만들어진 것 읽기

Claude와 수집기가 남긴 줄 · 출력의 형식은 다음과 같습니다. git 그래프는 ①의 채팅 시연 저장소(`note-trash` · `add-note-tags`)의 것이고, 수집기 출력은 change 보드를 시험할 때 쓴 실습 저장소(`add-trash-bin` · `tag-colors`)의 것입니다.

### record.md의 「검수 요청」 줄

①의 실습 저장소에서 Claude가 쓴 줄은 사람이 읽기 위한 글입니다(`검수 요청: …`). 사람에게는 이것으로 충분하지만, change 보드의 수집기는 이 줄을 알아보지 못합니다. 수집기는 「## 검수 요청」 절 아래의 `- 검수 요청 · <시각>` 줄을 **글자 그대로** 찾기 때문입니다. 그래서 우리 환경에서는 Claude가 이 줄을 손으로 쓰지 않고 도구(`review-request.sh`)를 불러 씁니다. 아래는 Claude가 그 도구를 돌리고 커밋한 출력입니다.

```text
$ ~/.claude/tools/change/review-request.sh ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin
검수 요청 — - 검수 요청 · 2026-12-06 14:25 → ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin/record.md

$ tail -4 openspec/changes/add-trash-bin/record.md

## 검수 요청

- 검수 요청 · 2026-12-06 14:25

$ git commit -qam "add-trash-bin: 검수 요청"
```

줄은 늘 하나입니다. 다시 실행하면 기존 줄을 지우고 새 시각으로 씁니다. 피드백을 받아 다시 고치기 시작할 때는 `--clear`로 지웁니다. 그러면 다음 회차에 「작업 중」으로 돌아가고, 그동안 Accept는 거절됩니다. 검토할 때는 줄이 하나인지, 시각이 마지막 작업 커밋 뒤인지, 줄이 커밋되었는지를 봅니다. Claude는 사람에게 하는 말(확인할 점)을 이 줄과 별도로 record.md 본문에 적습니다.

### review-request.sh — 우리 환경에서 Claude가 부르는 도구

이 도구도 채팅에서 말로 만들게 했습니다. 뼈대는 이렇습니다. 줄 앞의 `- 검수 요청 · `는 수집기가 글자 그대로 찾는 줄이므로 바꾸면 안 됩니다. 코드 울타리 안의 줄은 건드리지 않습니다. 설명에 예로 적은 줄을 검수 요청으로 보지 않게 하기 위해서입니다.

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

### Accept 상태 기계

Accept는 1분 회차마다 한 걸음씩 진행합니다.

| 걸음 | 하는 일 |
|---|---|
| 확인 | PR이 열려 있고 초안이 아님 · 충돌 없음 · CI 성공(또는 검사 없음) · 머리 커밋이 검수한 것과 같음 · PR이 이 change만 담음 |
| archive | 그 저장소의 OpenSpec CLI로 archive하고 「archive: <이름>」으로 커밋해 PR 브랜치에 푸시 |
| CI | 새 머리 커밋의 CI를 60분까지 기다림 |
| 병합 | `gh pr merge --merge --match-head-commit`으로 그 커밋만 병합 |

끝나면 처리 결과가 `병합됨 <짧은 sha> · archive <폴더>`가 됩니다. 어느 단계에서든 실패하면 `실패: <까닭>`(초안 · 충돌 · CI 실패 · CI 시간 초과(60분) · head가 바뀜 …)을 적고 멈춥니다. 다시 시도하지 않습니다. 고친 뒤 PO가 Accept를 새로 보내면 처음부터 다시 진행합니다. 진행 중에 보류나 버림이 오면 `실패: 보류로 멈춤` · `실패: 버림으로 멈춤`으로 멈춥니다.

### 처리 결과 — 수집기가 단계를 먼저 보는 법

Accept를 받으면 수집기는 보류 중인지(`거절: 보류 중`), 이미 진행 중인지(`이미 진행 중`), 그 회차의 단계가 「검수 대기」인지를 차례로 봅니다. 「검수 대기」가 아니면 git · GitHub · OpenSpec을 호출하지 않고 거절만 적습니다. 아래는 실습 저장소에서 시험 모드(`--dry-run --simulate`)로 두 change에 Accept를 보내 본 출력입니다. 시트 · 저장소를 바꾸지 않는 모드라 사람이 직접 돌려 봐도 됩니다.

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

### 원격이 없는 저장소에서 Accept가 하는 일

PR이 없으므로 수집기는 archive 커밋을 작업 트리 브랜치에 만들고, main 체크아웃에서 `--no-ff`로 병합합니다. 위 「할 일」을 그대로 실행한 출력입니다.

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
```

`Specs to update`에서 `+ 2 added` · `~ 1 modified`는 delta의 ADDED · MODIFIED Requirement가 메인 스펙에 몇 개 반영됐는지를 나타냅니다. 다음 회차에 수집기는 main에서 archive 폴더를 찾아 「종료」로 옮깁니다.

```text
$ python3 collector/collect.py --no-sheet --print
작업 중         notes/tag-colors                                         worktree
종료           notes/add-trash-bin                                      main
```

### archive 뒤의 메인 스펙

①의 둘째 장면에서 새로 생긴 메인 스펙의 앞부분입니다. 새 기능의 delta를 archive하면 Purpose가 「TBD」로 남으므로, Claude가 proposal의 문장으로 채웠습니다.

```markdown
# note-trash Specification

## Purpose
실수로 지운 노트를 되찾을 수 있도록, 지운 노트를 30일 동안 휴지통에 보관하고 휴지통 목록 조회와 되살리기를 제공합니다.

## Requirements

### Requirement: 지운 노트는 휴지통으로 옮긴다
```

검토할 때는 Purpose가 TBD가 아닌지, Requirement · Scenario 수가 delta와 같은지 봅니다. 표현을 바꾸고 싶으면 「note-trash 메인 스펙 Purpose 를 이렇게 바꿔 줘」라고 말합니다.

### git 그래프 읽기

①의 장면들이 끝난 뒤 실습 저장소의 `git log --oneline --graph --all`입니다.

```text
* 229fcee note-export-import: 노트와 휴지통을 JSON으로 내보내고 가져오기
| * a84a7d2 note-search: 노트 제목으로 검색(대소문자 무시, 부분 일치, 휴지통 제외)
|/  
| *   348121f Merge branch 'main' into add-note-tags: 휴지통과 태그 합치기
| |\  
| |/  
|/|   
* |   f3d923c Merge branch 'note-trash': 지운 노트를 30일 동안 휴지통에 보관하고 되살리기
|\ \  
| * | c1cf545 note-trash 보관: 메인 스펙 openspec/specs/note-trash 생성, change를 archive로 이동
| * | 2382676 note-trash: 검토 반영 — NT-U-08 보강, 만료 표현을 "30일이 되면"으로 통일
| * | 91e4c9c note-trash: 지운 노트를 30일 동안 휴지통에 보관하고 되살리기
| | * 44f92db 노트 태그: 붙이기 · 떼기 · 태그로 거르기 (add-note-tags)
| |/  
|/|   
* | 5217d79 feature-change 스킬 추가, CLAUDE.md 기능 요청 규칙을 스킬 안내 한 줄로 줄임
|/  
* a00755e CLAUDE.md: 한국어 문장 다듬기 (haiku 검토)
* d699cb7 CLAUDE.md: 기능 요청 처리 규칙 추가 (change 먼저 · 작업 트리 · 검수 요청)
* 2b25767 CLAUDE.md 추가: 시험 명령 · 저장소 구조 · OpenSpec 흐름
* 6ade310 OpenSpec 초기화 (Claude Code, 한국어 산출물)
* c392b77 notes-app: 노트 만들기 · 목록 · 지우기
```

| 커밋 | 무엇인가 |
|---|---|
| `91e4c9c` | 휴지통 change의 첫 커밋 — 구현 · 시험 · 스펙 · design · record(검수 요청)를 한 번에 |
| `2382676` | 독립 검토([8장](review.html))에서 나온 지적 반영 |
| `c1cf545` | 「보관(archive)하고 합쳐 줘」 — change를 archive로 옮기고 메인 스펙 생성 |
| `f3d923c` | main에 `--no-ff` 병합. 병합 커밋이 남아 change 하나가 한 덩어리로 보입니다 |
| `44f92db` → `348121f` | 태그 change. 휴지통보다 먼저 갈라졌다가, 「main 을 합쳐서 충돌을 풀어 줘」로 main을 브랜치에 합친 병합 커밋 |
| `a84a7d2` · `229fcee` | 검색 · 내보내기 change. 서브에이전트가 각자의 작업 트리에서 만들었고, 둘 다 `f3d923c`에서 갈라졌습니다 |

검토할 때는 change마다 브랜치가 따로 있는지, main으로 들어간 change에 archive 커밋과 병합 커밋이 함께 있는지, 리베이스로 고쳐 쓴 흔적 없이 main을 합친 병합 커밋으로 충돌을 풀었는지를 봅니다.

## 자주 겪는 함정

| 함정 | 막는 법 |
|---|---|
| 일을 마쳤는데 보드에 「작업 중」으로 남습니다 | PR이 초안인지, PR이 없는 change에 도구로 쓴 검수 요청 줄이 있는지 확인합니다. 글로만 쓴 「검수 요청:」 줄은 보드가 알아보지 못합니다 |
| 검수 요청 줄을 커밋하지 않아 다른 체크아웃에서는 보이지 않습니다 | 작업 커밋에 함께 넣게 합니다 |
| 피드백을 받고 고치는 동안 Accept가 눌립니다 | 고치기 시작할 때 `--clear`로 검수 요청을 내리게 합니다 |
| Accept 뒤 PR에 커밋을 더 올려 수집기가 멈춥니다 | Accept를 보낸 뒤에는 그 PR에 푸시하지 않습니다. 고칠 것이 있으면 피드백 → 다시 검수 요청 |
| 한 PR에 change 둘을 담아 Accept가 멈춥니다 | PR 하나에 change 하나. 여럿을 한꺼번에 병합해야 하면 채팅으로 합니다 |
| 작업 트리에 change 밖의 미커밋 파일이 남아 archive가 멈춥니다 | 「미커밋 파일을 커밋하거나 지워 줘」라고 한 뒤 Accept를 다시 받습니다 |
| 새 기능을 archive했더니 메인 스펙 Purpose가 TBD로 남아 `--strict`가 실패합니다 | delta에 Purpose를 미리 두거나, archive 뒤 메인 스펙의 Purpose를 채우게 합니다 |

## 확인 문제

<details class="answer" markdown="1">
<summary>PR이 없는 change에서 record.md가 있는 것만으로 「검수 대기」로 보지 않는 이유는 무엇인가요?</summary>

record.md는 작업 중에도 쓰기 때문입니다. 실제로 작업이 반쯤 진행된 브랜치가 검수 대기로 보여 Accept가 눌린 일이 있었습니다. 그래서 일을 마쳤다는 신호를 검수 요청 줄 하나로 따로 두고, 그 줄이 있을 때만 검수 대기로 봅니다.
</details>

<details class="answer" markdown="1">
<summary>Accept 행에 PR 머리 커밋을 싣는 이유는 무엇인가요?</summary>

PO가 검수한 그 커밋만 병합하기 위해서입니다. Accept를 누른 뒤 PR에 새 커밋이 추가되면 PO가 보지 않은 코드가 병합될 수 있습니다. 수집기는 현재 머리 커밋이 행에 실린 값과 다르면 멈추고, 병합할 때도 `--match-head-commit`으로 다시 확인합니다.
</details>

<details class="answer" markdown="1">
<summary>Accept가 실패하면 수집기가 다시 시도하지 않는 이유는 무엇인가요?</summary>

실패에는 사람이 판단해야 할 사유(충돌 · CI 실패 · 새 커밋)가 있기 때문입니다. 자동으로 다시 시도하면 고치지 않은 상태로 병합되거나 같은 실패가 반복됩니다. 작업자가 고치고, PO가 Accept를 새로 보낼 때만 처음부터 다시 진행합니다.
</details>

<details class="answer" markdown="1">
<summary>change 보드를 쓰는 저장소에서 검수 요청 줄을 Claude가 직접 쓰지 않고 도구로 쓰게 하는 이유는 무엇인가요?</summary>

수집기가 그 줄을 글자 그대로 찾기 때문입니다. 모델이 쓰면 「검수 요청: …」처럼 사람이 읽기 좋은 글이 되기 쉽고, 띄어쓰기 하나만 달라도 보드가 「작업 중」에 머뭅니다. 도구가 늘 같은 줄을 쓰고, 사람에게 하는 말(확인할 점)은 본문에 따로 적습니다.
</details>

다음 [15장](recording-loop.html)에서는 화면 녹화 한 편을 change로 받아 고치고 검수에 올리는 한 차례의 과정을 살펴봅니다.

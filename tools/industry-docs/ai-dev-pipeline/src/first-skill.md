# 첫 스킬 만들기

> 한 번 끝까지 해 본 일을 말 한마디로 스킬로 만듭니다. 실습에서는 2장 끝에서 휴지통 기능을 처리한 순서를 「이 저장소의 스킬로 만들어 줘」라고 말해 `feature-change` 스킬로 남기고, 새 세션에서 `/feature-change …`로 불러 같은 순서를 따르는지 확인합니다. `SKILL.md`의 머리말(이름과 설명)은 늘 보이고, 본문은 그 일을 할 때만 읽힙니다. 끝에서는 Claude가 만든 `SKILL.md`를 읽는 법과, 절차가 커졌을 때 다른 스킬을 부르는 지휘자 스킬로 나누는 법을 살펴봅니다.

## 무엇을 · 왜

메모리가 "무엇을 지킬지"를 적는다면, 스킬은 "어떻게 할지"를 적은 절차서입니다. 2장에서 `CLAUDE.md`에 넣은 「기능 요청 처리 규칙」 네 줄은 순서는 알려 주지만, 그 순서대로 어떤 명령을 실행했는지, 어디서 막혔는지는 담지 못합니다. 스킬은 그것까지 담습니다.

스킬도 사람이 쓰지 않고 말로 만듭니다. 가장 좋은 때는 **그 일을 한 번 끝까지 해 본 직후**입니다. Claude는 방금 쓴 명령과 막혔던 곳을 대화 안에 그대로 갖고 있습니다. 그래서 "실제로 쓴 명령과 겪은 함정만 넣어"라고 말하면 머릿속으로 지어낸 절차가 아니라 실제로 해 본 절차가 남습니다. 사람은 이 스킬을 부를 때 실제로 쓰는 말만 알려 주면 됩니다. 고칠 때도 「description 에 이 말도 넣어 줘」처럼 말로 합니다.

스킬을 수십 개 두어도 평소 대화가 무거워지지 않습니다. 평소에는 이름과 설명만 보이고 본문은 쓸 때만 읽히기 때문입니다(③ 「세 단계로 읽힙니다」).

이 장의 화면도 2장과 같은 실습 저장소(`/Users/Shared/work/notes-app`, Claude Code 2.1.333)에서 얻었습니다. `❯`로 시작하는 줄은 사람이 실제로 친 말이고, `❯`가 없는 글상자는 "이렇게 말하면 된다"는 예입니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.

## 따라 하기 ① 말로 시키기

<ol class="steps" markdown="1">
<li markdown="block">**일을 한 번 끝까지 합니다.** 2장 6단계에서 「지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘」라고 말해 휴지통 기능을 끝냈습니다. Claude는 작업 트리 → change 문서 → 구현 · 시험 → 스펙 · design.md 맞추기 → haiku 다듬기 → 검수 요청 → 커밋 순서로 일했습니다. 그 사이에 막힌 곳도 있었습니다. 예를 들어 haiku가 다듬은 스펙 한 줄에 "과 함께"가 겹쳐 나와서 Claude가 다시 고쳤습니다.
</li>
<li markdown="block">**같은 대화에서 「스킬로 만들어 줘」라고 말합니다.**

```text
❯ 방금 휴지통 기능을 처리한 순서를 이 저장소의 스킬로 만들어 줘. 실제로 쓴 명령과 겪은 함정만 넣고, description 에는 내가 기능을 부탁할 때 쓰는 말을 넣어. 그리고 CLAUDE.md 의 긴 규칙은 이 스킬을 가리키는 한 줄로 줄여 줘
```

이 말에는 세 가지가 들어 있습니다. 무엇을 넣을지(실제 명령 · 함정), 언제 부를지(description에 넣을 내 말), 겹치는 곳을 어떻게 정리할지(`CLAUDE.md`는 한 줄로)입니다. Claude는 먼저 저장소에 이미 있는 스킬(OpenSpec이 설치한 `openspec-propose` 등)이 어디에 어떤 형식으로 있는지 살펴보고, 같은 방식으로 만들었습니다.

```text
⏺ feature-change 스킬을 만들었고, 이 세션에서 /feature-change로 잡히는 것까지 확인했습니다. …

  만든 것
  - 스킬 원본: .agents/skills/feature-change/SKILL.md
  - 링크: .claude/skills/feature-change가 원본을 가리킵니다. 기존 openspec 스킬과 같은 방식입니다.
  - description: 「~할 수 있게 해 줘」, 「~되게 해 줘」, 「~ 기능 넣어 줘 / 추가해 줘」, 「~ 만들어 줘」, 그리고 이번에 하신 「지운 노트를 … 되살릴 수 있게 해 줘」를 넣었습니다.
  - 본문 순서:
    a. 작업 트리를 만듭니다(git worktree add -b).
    b. 코드보다 change를 먼저 씁니다(openspec new change, openspec instructions, validate --strict).
    c. 구현하고 npm test로 시험합니다.
    d. 스펙과 design.md를 실제 구현에 맞추고 체크박스를 채웁니다.
    e. haiku로 문장을 다듬고, 「검수 요청」을 넣고, 브랜치에 커밋합니다.
  - 겪은 함정 다섯 가지:
    - 스펙이 하나도 없을 때 zsh에서 openspec/specs/*/spec.md를 쓰면 no matches found 오류가 납니다.
    - …
    - haiku가 다듬은 문장도 다시 읽어야 합니다. 이번에 「과 함께」가 두 번 겹친 문장이 나왔습니다.

  CLAUDE.md: 「기능 요청 처리 규칙」 절 전체를 OpenSpec 목록 안의 한 줄로 바꿨습니다. …

  확인할 점: 이번 일은 기능 요청이 아니라 저장소 도구 정리라서, 작업 트리를 따로 만들지 않고 메인 작업 트리에서 했습니다. haiku 결과를 반영한 뒤 main에 커밋할까요?
```

Claude는 2장의 메모리 규칙대로 스킬 문서도 haiku로 다듬었고, 「확인할 점」에서 스스로 내린 판단(이번 일은 기능 요청이 아니므로 작업 트리를 쓰지 않았다)을 밝혔습니다. 「응, main에 커밋해 줘」라고 답했습니다. `CLAUDE.md`의 네 줄은 다음 한 줄로 바뀌었습니다.

```markdown
- **기능 요청:** 사용자가 기능을 부탁하면 코드부터 고치지 말고 반드시 `/feature-change` 스킬(`.agents/skills/feature-change/SKILL.md`)의 순서를 따릅니다.
```
</li>
<li markdown="block">**새 세션에서 스킬을 불러 봅니다.** `/exit`로 대화를 닫고 다시 연 뒤, `/스킬 이름` 뒤에 요청을 이어 씁니다.

```text
❯ /feature-change 노트에 태그를 붙일 수 있게 해 줘. 이건 계획 검토로 받아 줘 — 스펙과 설계를 먼저 쓰고 내 승인을 기다려
```

Claude는 스킬 본문을 읽고 그 순서를 따랐습니다. `git worktree add -b add-note-tags .claude/worktrees/add-note-tags main`으로 작업 트리를 만들고, `openspec new change add-note-tags`로 change를 연 뒤 proposal · design · spec · tasks를 쓰고 `openspec validate --strict`로 검사했습니다. 그리고 "계획 검토"라는 말대로 코드는 건드리지 않고 멈췄습니다.

```text
⏺ 스펙과 설계를 써 두었고, 말씀대로 코드는 아직 고치지 않았습니다. 승인을 기다립니다.

  - 작업 트리: .claude/worktrees/add-note-tags (브랜치 add-note-tags)
  - 문서 4개: openspec/changes/add-note-tags/의 proposal.md · design.md · specs/note-tags/spec.md · tasks.md
  - openspec validate add-note-tags --strict는 통과했습니다. 아직 커밋하지 않았습니다.
  …
  스펙에는 이 동작들이 Requirement 6개와 Scenario 14개로 들어 있습니다. 시험은 NT-U-03부터 번호를 붙일 계획입니다.

  특히 판단이 필요한 곳은 세 가지입니다.
  1. 대소문자를 구분할지
  2. 잘못된 태그를 예외로 거절할지, 조용히 무시할지
  3. 노트를 만들 때(create) 태그를 함께 넘기는 기능을 이번에 뺄지
```

스킬에는 "계획 검토" 단계가 없습니다. 그래도 Claude는 스킬이 정한 순서를 지키면서, 사람이 덧붙인 말(승인을 기다려)도 함께 지켰습니다. 「대소문자는 무시해 줘(Work 와 work 는 같은 태그). 나머지는 승인 — 진행해」라고 답하자, 구현 · 시험(14개 통과) → 스펙 맞추기 → haiku 다듬기 → 검수 요청까지 스킬 순서대로 마쳤습니다. 계획 검토는 [13장](plan-review.html)에서 다룹니다.

`/feature-change`를 붙이지 않고 "~할 수 있게 해 줘"라고만 말해도, Claude가 description을 보고 이 스킬을 고를 수 있습니다. 실습 저장소에서는 `CLAUDE.md`의 한 줄이 이 스킬을 따르라고 한 번 더 일러 줍니다.
</li>
<li markdown="block">**스킬이 불리지 않았거나 순서가 틀리면 말로 고칩니다.** 그때 쓴 말을 description에 넣게 하거나, 겪은 일을 본문에 넣게 합니다.

```text
"태그로 거르게 바꿔 줘"라고 했는데 feature-change 스킬을 쓰지 않았어. "~게 바꿔 줘"도 feature-change 스킬 description 에 넣어 줘
```

```text
두 브랜치에서 시험 번호가 겹쳤어. 번호를 붙이기 전에 main 과 열려 있는 다른 작업 트리의 마지막 번호를 확인하라는 것을
feature-change 스킬의 「겪은 함정」 절에 넣어 줘. 다른 곳에 같은 내용을 쓰지 말고 이 스킬만 고쳐
```

두 번째 예는 실습 뒷부분에서 실제로 겪은 일입니다. 휴지통과 태그 두 갈래가 모두 `NT-U-03`부터 번호를 붙여서, 둘을 합칠 때 Claude가 번호를 다시 매겼습니다. 이런 일을 스킬에 넣어 두면 다음 갈래에서는 같은 곳에서 막히지 않습니다.
</li>
<li markdown="block">**판단이 필요 없는 일은 스크립트로 빼 달라고 말합니다.** 스킬은 절차서이고, 실제 일은 도구가 합니다. 받아쓰기 · 화면 뽑기 · 빈칸 검사처럼 같은 입력에 늘 같은 결과가 나와야 하는 일은 스크립트가 맡는 편이 낫습니다.

```text
이 스킬에서 판단이 필요 없는 단계는 scripts/ 의 스크립트로 빼 줘. 결과 파일 이름과 위치는 고정하고,
SKILL.md 에는 그 스크립트를 부르는 한 줄만 남겨
```

유엔진의 녹화 읽기가 이렇게 만들어졌습니다. 녹화 파일에서 소리를 뽑아 로컬 whisper로 받아쓰고 장면이 바뀌는 화면을 뽑는 일은 스킬의 `scripts/`에 있는 스크립트가 하고, 모델은 그 결과를 읽어 지적을 해석합니다(③에서 일부를 봅니다).
</li>
</ol>

## 우리 환경에서 실제로 만든 방식

유엔진의 스킬도 모두 이렇게 생겼습니다. 일을 한 번 끝까지 해 본 뒤 「스킬로 만들어」 또는 「스킬로도 남겨」라고 말했습니다.

| 스킬 | 어떻게 생겼나 | 눈여겨볼 점 |
|---|---|---|
| `screen-review-ship` | 11-11 녹화 한 편을 받아 고치고 운영까지 내보내는 한 바퀴를 실제로 끝낸 뒤 스킬로 만들라고 함 | 본문 첫머리에 「(2026-11-11 사용자 지시)」로 출처를 남겼고, 「이 스킬은 지휘자다 … 같은 절차를 여기 다시 적지 않는다」고 적었습니다 |
| `work-board` | 11-27 「… 칸반보드처럼 구성하여 … 훅에 의해 동작하도록 해줘. 스킬로도 남겨」 | 도구를 만드는 일과 스킬로 남기는 일을 한 번에 말했습니다 |
| `aejin-slide-video` | 가상 발표자가 슬라이드를 설명하는 영상을 한 번 만들어 본 뒤 스킬로 만들라고 함 | description 끝에 다른 스킬과 가르는 말을 넣었습니다: 「제품 기능 시연 영상은 feature-ship-studio, 튜토리얼 장 영상은 tutorial-video-studio」 |
| `feature-ship-studio` | 기능 하나를 끝까지 내보낸 묶음을 스킬로 만들라고 함 | description에 사람이 실제로 쓰는 말을 넣었습니다: 「구현하고 테스트까지」 「쭉 다 해」 「끝까지 완주」 |

description에 실제로 쓰는 말이 들어 있으면 "쭉 다 해"라고만 해도 그 스킬이 선택됩니다. 비슷한 스킬이 여럿이면 description 끝에 "이런 일은 저 스킬"이라고 갈라 두어 엉뚱한 스킬이 선택되지 않게 합니다. 이것도 「description 끝에 비슷한 스킬과 가르는 말을 넣어 줘」라고 말해서 넣게 합니다.

유엔진 환경에서 자주 쓰는 스킬과 도구는 다음과 같습니다.

| 스킬 | 언제 | 하는 일 |
|---|---|---|
| `feature-ship-studio` | 기능 하나를 끝까지 완성할 때 | 계획 · 구현 · 시험 · 회귀 · 스펙 · 영상 · 튜토리얼 · 제품 페이지 · 기록, 빈칸 검사([16장](feature-bundle.html)) |
| `screen-review-ship` | 화면 녹화를 받았을 때 | 받아쓰기 → 지적 목록 → change → 다른 스킬을 불러 검수 요청까지([15장](recording-loop.html)) |
| `tutorial-video-studio` | 튜토리얼 · 장별 영상을 만들 때 | 장 원고 → 화면 → 나레이션 → 유튜브 재생목록 |
| change 도구(`new-change.sh` · `review-request.sh`) | 요청을 받을 때 · 일을 마칠 때 | 요청을 change로 만들고, 끝나면 검수 요청 줄을 씁니다([4장](request-change.html) · [14장](accept.html)) |
| change 보드 수집기 | 언제나(1분마다) | 열린 change의 단계를 시트와 대시보드에 비춥니다([12장](change-board.html)) |
| 운영 배포 스킬 | 운영에 반영할 때 | 앱 CI → GitOps 저장소 → 운영 확인 순서로 진행합니다 |
| `video-cleanup` · `worktree-cleanup` | 정리할 때 | 7일이 지난 영상 원본을 드라이브로 옮기고, 끝난 작업 트리를 지웁니다 |

change 도구와 수집기도 Claude에게 말로 만들게 한 도구입니다. 평소에는 Claude가 스킬의 절차에 따라 이 도구를 부릅니다.

## ② 화면에서

스킬은 입력창에 `/`를 치면 나오는 목록에서 볼 수 있습니다. 실습에서는 스킬을 만든 직후 화면에 `1 skill available`이 떴고, 새 세션에서 `/feature-change`를 치자 목록에 그 스킬이 description 첫머리(「이 저장소(notes-app)에 기능을 부탁받았을 때 따르는 순서. …」)와 함께 보였습니다. 대화 중에 새로 만든 스킬도 곧 인식됩니다. 보이지 않으면 `/reload-skills`를 칩니다. 스킬이 한 일을 change 보드에서 보는 방법은 [12장](change-board.html)에서 다룹니다.

## ③ 만들어진 것 읽기

### `SKILL.md`

2단계에서 Claude가 만든 `feature-change` 스킬입니다(줄임).

````markdown
---
name: feature-change
description: 이 저장소(notes-app)에 기능을 부탁받았을 때 따르는 순서. change마다 작업 트리를 만들고, OpenSpec change를 코드보다 먼저 쓰고, 구현 · 시험 뒤 스펙과 design.md를 실제 구현에 맞추고, record.md에 「검수 요청」을 넣어 브랜치에 커밋한다. "~할 수 있게 해 줘", "~되게 해 줘", "~ 기능 넣어 줘", "~ 기능 추가해 줘", "~ 만들어 줘", "지운 노트를 … 되살릴 수 있게 해 줘" 처럼 노트 앱의 동작을 새로 넣거나 바꿔 달라는 말에 쓴다.
---

# 기능 요청 처리 (notes-app)

기능을 부탁받으면 코드부터 고치지 않는다. 아래 순서를 따른다. 예시 명령은 휴지통 기능(`note-trash`)을 만들 때 실제로 쓴 것이다.

## 1. change마다 작업 트리 만들기

```bash
git worktree add -b <change-id> .claude/worktrees/<change-id> main
cd .claude/worktrees/<change-id>
```

- `.claude/worktrees/`는 gitignore 대상이다. change 문서 · 구현 · 시험은 모두 이 안에서 하고, 메인 작업 트리는 건드리지 않는다.

## 2. 코드보다 change 먼저

```bash
openspec list --specs                                   # 기존 스펙 확인
openspec new change <change-id>
openspec instructions proposal --change <change-id>     # design / specs / tasks도 같은 식으로
```

- `proposal.md` 맨 앞에 `## 요청` 절을 두고, 사용자의 말을 고치거나 요약하지 말고 인용(`>`)으로 그대로 적는다.
- …

(3. 구현과 시험 · 4. 실제 구현에 맞추기 · 5. 문장 다듬기, 검수 요청, 커밋 — 줄임)

## 겪은 함정

- **스펙이 하나도 없을 때 glob이 실패한다:** zsh에서 `cat openspec/specs/*/spec.md`를 쓰면 `no matches found` 오류가 난다. 기존 스펙은 `openspec list --specs`로 확인한다.
- **`openspec new change`는 `.openspec.yaml`만 만든다:** …
- **delta spec이 없으면 validate가 거부한다:** 동작이 바뀌는 change라면 `specs/<capability>/spec.md`를 꼭 둔다.
- **haiku 서브에이전트는 백그라운드에서 돈다:** 완료 알림이 오기 전에 커밋하지 않는다.
- **haiku가 다듬은 문장도 다시 읽는다:** 휴지통 기능을 만들 때 "본문과 지운 시각과 함께 보인다"처럼 조사가 겹친 문장이 나왔다. 「요청」 절이 원문 그대로인지도 확인한다.
````

| 부분 | 들어 있는 것 | 검토할 때 볼 것 |
|---|---|---|
| `name` | 폴더 이름과 같은 이름. `/feature-change`로 부를 때 쓰는 이름입니다 | 짧고, 하는 일이 드러나는가 |
| `description` | 하는 일 + 부를 때 쓰는 말 | 내가 실제로 쓰는 말이 들어 있는가. 비슷한 스킬과 구별되는가 |
| 본문 첫 문단 | 늘 지킬 원칙(「코드부터 고치지 않는다」)과 예시 명령의 출처 | 왜 그렇게 하는지가 보이는가 |
| 번호 붙은 절 | 단계마다 실제로 쓴 명령 | 해 본 명령인가, 지어낸 명령은 아닌가 |
| 「겪은 함정」 | 실제로 막힌 곳과 피하는 법 | 다음 회차에 같은 곳에서 막히지 않을 만큼 구체적인가 |

본문은 Claude에게 하는 말이므로 명령형으로 짧게 쓰고, 왜 그렇게 하는지 한 줄씩 붙입니다("완료 알림이 오기 전에 커밋하지 않는다"). 까닭이 적혀 있으면 본문에 없는 상황에서도 모델이 같은 방향으로 판단합니다. 까닭이 빠진 줄이 보이면 「이 줄에 까닭을 한 줄 붙여 줘」라고 말합니다.

머리말의 항목은 모두 선택 사항이지만 `description`은 넣기를 권합니다. 그 밖에 `when_to_use` · `argument-hint` · `disable-model-invocation` · `allowed-tools` 같은 항목이 있습니다. 실습에서 OpenSpec이 설치한 스킬은 `allowed-tools: Bash(openspec:*)`처럼 쓸 수 있는 명령을 정해 두었습니다.

### 세 단계로 읽힙니다

| 단계 | 언제 | 무엇이 읽히나 |
|---|---|---|
| 1 | 언제나 | `name`과 `description`만 |
| 2 | 그 일을 할 때 | `SKILL.md` 본문 |
| 3 | 본문이 가리킬 때 | `references/`의 문서, `scripts/`의 사용법 |

그래서 `description`은 "이 스킬을 언제 쓸지"를 판단하는 유일한 근거입니다. 하는 일과 함께 **사람이 실제로 쓰는 말**이 들어 있어야 합니다.

### 스킬이 놓이는 곳

```text
<스킬 폴더>/
├── SKILL.md          머리말(name · description) + 절차 본문
├── scripts/          판단이 필요 없는 일을 하는 도구
└── references/       본문이 "필요하면 읽어라"라고 가리키는 긴 참고 문서
```

| 위치 | 범위 |
|---|---|
| 저장소의 `.claude/skills/<이름>/SKILL.md` | 이 저장소(커밋해 팀과 함께 씀) |
| `~/.claude/skills/<이름>/SKILL.md` | 나의 모든 프로젝트 |

실습 저장소는 OpenSpec이 깔아 둔 방식을 따라 원본을 `.agents/skills/`에 두고, `.claude/skills/`에는 원본을 가리키는 링크만 둡니다. 여러 에이전트 도구가 같은 스킬을 함께 쓰기 위한 방식이고, Claude Code는 `.claude/skills/`의 링크를 따라 읽습니다. 고칠 때는 원본을 고치라는 말이 `CLAUDE.md`에 있으므로, 「스킬을 고쳐 줘」라고만 해도 Claude가 원본을 고칩니다. 유엔진의 개인 스킬은 `~/.claude/skills/`에 50개 남짓 있습니다.

### `scripts/` 일부 — 녹화 읽기

유엔진 `screen-review-ship` 스킬의 `scripts/read_recording.sh` 일부입니다. 이 스크립트도 Claude가 만들었습니다.

```bash
# 화면 녹화(.mov/.mp4)를 읽는다: 길이·스트림 → 소리 → 받아쓰기(로컬 whisper) → 장면 사진.
#   read_recording.sh <녹화 파일> <작업 폴더>
# 결과: <작업 폴더>/transcript.txt(시각 붙은 말), frames/s_*.jpg(장면 바뀔 때), info.txt
…
  ffmpeg -v error -y -i "$F" -vn -ac 1 -ar 16000 "$W/audio.wav"
  python3 "$(dirname "$0")/transcribe.py" "$W/audio.wav" "$W/transcript.txt"
…
# 장면이 바뀌는 곳. 화면 녹화는 변화가 작아 0.02 정도가 알맞다. 너무 적으면 frames_at.sh 로 말한 시각을 직접 뽑는다.
ffmpeg -v error -y -i "$F" -vf "select='gt(scene,0.02)',scale=1200:-1" -vsync vfr -q:v 4 "$W/frames/s_%03d.jpg" || true
```

`SKILL.md` 본문에는 이 스크립트를 부르는 한 줄만 있습니다. 읽을 때는 맨 위 설명의 결과 파일 이름 · 위치가 `SKILL.md`와 맞는지, 키나 네트워크 없이 실행되는지, 숫자(여기서는 0.02)에 까닭이 붙어 있는지 봅니다.

### 스킬이 커지면: 지휘자 스킬

절차가 복잡해지면 스킬 하나에 모든 것을 적고 싶어집니다. 그러면 같은 절차가 여러 스킬에 복사되고, 한쪽만 고쳐져 서로 어긋납니다. 유엔진 환경에서는 큰 흐름을 **지휘자 스킬**로 만들고, 칸마다 이미 있는 스킬을 부르게 합니다. 다음은 화면 녹화를 처리하는 전체 과정을 맡는 `screen-review-ship`의 칸을 정리한 표입니다.

| 칸 | 결과물 | 부르는 스킬 · 도구 |
|---|---|---|
| 1 읽기 | 받아쓴 말, 말한 시각의 화면 | 이 스킬의 `scripts/` |
| 2 지적 목록 | 시각 · 화면 · 말 · 해석 · 고칠 곳 · 결정 | 이 스킬 |
| 2′ change | 녹화를 첨부한 change 하나, 위치 알림 | `new-change.sh`([4장](request-change.html)) |
| 3 구현 | change 브랜치 커밋 | `feature-ship-studio` 칸 2(작업 트리 · 병렬 에이전트) |
| 4 시험 · 회귀 | 단위 + Playwright | `feature-ship-studio` 칸 3 · 4 |
| 5 스펙 · 결정 | 스펙 delta · design.md · record.md | `feature-ship-studio` 칸 5 |
| 6 영상 · 튜토리얼 | 영상 두 편, 튜토리얼 장 | `tutorial-video-studio`, `feature-ship-studio` 칸 6 |
| 7 검수 · 운영 | 검수 요청 → (Accept 뒤) 배포 확인 | `review-request.sh` 또는 PR, 운영 배포 스킬 |
| 8 보고 | 결과 보고서, 빈칸 검사 | `feature-ship-studio`의 빈칸 검사 스크립트 |

지휘자 스킬 본문 첫머리에는 이렇게 적혀 있습니다. "녹화에만 있는 일만 여기서 하고, 나머지 칸은 이미 있는 스킬을 불러 그 절차를 따른다. 같은 절차를 여기 다시 적지 않는다 — 고칠 때도 원래 스킬을 고친다." 스킬을 읽다가 다른 스킬과 같은 절차가 복사되어 있으면 「이 절은 feature-ship-studio 를 부르는 한 줄로 바꿔 줘」라고 말합니다.

## 언제 스킬로 만드나

- 같은 지시를 두 번 했을 때
- 절차가 다섯 단계를 넘을 때
- 틀리면 되돌리기 어려운 일일 때(운영 배포 · 지우기 · 공개)
- 사람에게 물어야 할 것과 묻지 말아야 할 것이 정해져 있을 때

방금 끝낸 일을 그대로 스킬로 만들게 하는 것이 가장 빠릅니다. 실습의 말을 일반화하면 이렇습니다.

```text
방금 한 일을 스킬로 만들어 줘. 실제로 쓴 명령, 겪은 함정, 사람에게 물어야 하는 것만 넣고,
판단이 필요 없는 단계는 scripts/ 의 스크립트로 빼. description 에는 내가 이 일을 부탁할 때 쓰는 말을 넣어.
```

## 확인 문제

<details class="answer" markdown="1">
<summary>스킬을 만들기에 가장 좋은 때가 "일을 한 번 끝까지 해 본 직후"인 이유는 무엇인가요?</summary>

그때 Claude가 방금 쓴 명령과 막혔던 곳을 대화 안에 그대로 갖고 있기 때문입니다. 「실제로 쓴 명령과 겪은 함정만 넣어」라고 말하면 지어낸 절차가 아니라 해 본 절차가 스킬에 남습니다. 실습의 `feature-change` 스킬에 들어간 함정 다섯 가지는 모두 휴지통 기능을 만들며 실제로 겪은 일입니다.
</details>

<details class="answer" markdown="1">
<summary>`description`에 하는 일뿐 아니라 "부를 때 쓰는 말"까지 넣는 이유는 무엇인가요?</summary>

평소에는 `name`과 `description`만 보이고 본문은 그 일을 할 때만 읽히기 때문입니다. 모델은 `description`만 보고 지금 이 스킬을 쓸지 정합니다. 사람이 실제로 쓰는 말("~할 수 있게 해 줘", "쭉 다 해")이 들어 있어야 그 말을 들었을 때 스킬이 선택됩니다.
</details>

<details class="answer" markdown="1">
<summary>받아쓰기와 화면 뽑기를 모델에게 맡기지 않고 스크립트로 빼 달라고 하는 이유는 무엇인가요?</summary>

판단이 필요 없는 일이기 때문입니다. 스크립트는 같은 입력에 늘 같은 결과를 내고, 키나 네트워크 없이 실행되며, 토큰도 들지 않습니다. 모델은 그 결과(받아쓴 말과 화면)를 맞춰 읽으며 지적을 해석합니다.
</details>

<details class="answer" markdown="1">
<summary>지휘자 스킬이 다른 스킬의 절차를 복사해 두지 않는 이유는 무엇인가요?</summary>

같은 절차가 두 곳에 있으면 한쪽만 고쳐져 어긋나기 때문입니다. 지휘자 스킬은 자신에게만 해당하는 일을 하고 나머지는 원래 스킬을 부르므로, 절차를 고칠 때는 원래 스킬 한 곳만 고치면 됩니다.
</details>

다음 [4장](request-change.html)에서는 요청 하나를 OpenSpec change 하나로 받는 방법을 살펴봅니다.

# 요청을 change로

> 요청 하나를 저장소의 OpenSpec change 하나로 받습니다. 사람은 Claude Code 채팅에 한 마디로 요청하고, Claude가 작업 트리 · change 폴더 · proposal.md를 만듭니다. proposal.md 맨 앞 「요청」 절에는 받은 말을 그대로 두고, 그 아래에 「해석한 의도」 · 「범위 밖」 · 「확인할 것」을 씁니다. PO는 코드보다 먼저 이 해석을 읽고 승인하거나 말로 고칩니다. OpenSpec 설치도, 「요청은 change로 받아」라는 규칙도 말로 시킵니다. 기본적으로 해석이 승인되면 곧바로 구현하고, 「계획 검토로 받아 줘」라고 말한 요청만 스펙 · 설계를 먼저 씁니다. 대시보드 「새 요청」으로 받아도 같은 change가 생깁니다. 마지막 절에서는 Claude가 만든 change 폴더 · config.yaml · proposal.md를 읽고 검토하는 법을 살펴봅니다.

## 무엇을 · 왜

11월까지 유엔진은 요청을 구글 시트의 행 하나로 받았습니다(18장). 요청마다 번호를 붙이고, 훅이 커밋 · PR · 영상을 그 행에 모았습니다. 그런데 요청과 결과물이 서로 다른 곳에 있다 보니 둘을 맞춰야 하는 일이 계속 생겼습니다. 시트의 행은 「완료」인데 PR은 열려 있거나, PR은 병합됐는데 시트에는 아무 기록이 없는 식이었습니다.

12월부터는 요청을 **저장소 안의 문서**로 받습니다. 요청 하나는 OpenSpec change 하나가 되고, 요청 번호 대신 change 이름(`note-trash` 같은 영문 kebab)을 씁니다. 요청 내용, 계획, 스펙, 설계, 기록이 모두 한 폴더에 있습니다. 이렇게 하면 세 가지가 달라집니다.

- **맞출 곳이 하나입니다.** change 폴더는 그 브랜치에 커밋되고 PR과 함께 병합됩니다. 시트는 수집기가 이 폴더를 읽어 다시 쓰는 거울일 뿐이라 따로 맞출 필요가 없습니다(12장).
- **요청이 역사에 남습니다.** 병합한 뒤에도 change는 `openspec/changes/archive/<날짜>-<이름>/`에 남습니다. 몇 달 뒤 "이 기능은 누가 왜 원했나"라는 질문에 `git log`와 그 폴더를 보고 답할 수 있습니다.
- **에이전트가 읽을 곳이 분명합니다.** 갈래를 맡은 에이전트에게 "요청은 이 change 폴더의 proposal.md에 있다"고만 쓰면 됩니다(5장).

OpenSpec 2.3.0을 저장소에 초기화하면 제안 · 적용 · 보관으로 이어지는 스킬 일곱 개가 함께 깔립니다. 유엔진은 그 흐름을 그대로 따르지 않습니다. 일하는 순서(구현 · 시험 · 회귀 · 영상)는 CLAUDE.md 규칙과 스킬로 정하고, OpenSpec에서는 **산출물의 형식**(proposal · 스펙 delta · design · tasks)과 `validate` · `archive`만 빌려 씁니다. 형식이 같으면 도구와 수집기가 그대로 읽을 수 있고, 일하는 순서는 팀이 정할 수 있기 때문입니다.

이 장에서 하는 일은 모두 말로 시킵니다. OpenSpec 설치 명령의 플래그를 고르는 일도, change 폴더와 「요청」 절을 만드는 일도 Claude가 합니다. Claude는 저장소와 `openspec/config.yaml`을 읽어 형식을 맞추고, 사람은 무엇을 원하는지만 말합니다. 만들어진 것을 고칠 때도 말로 고쳐 달라고 합니다.

다만 한 마디로 한 요청에는 말로 드러나지 않은 빈칸이 많습니다. Claude가 그 빈칸을 어떻게 채웠는지를 「해석한 의도」로 먼저 드러내게 하면, PO는 코드를 읽지 않고도 해석이 맞는지 판단하고 승인하거나 고칠 수 있습니다.

## 따라 하기 ① 말로 시키기

아래는 2026-12-06에 Claude Code 2.1.333을 사용해 가상의 실습 저장소 notes-app(노트 만들기 · 목록 · 지우기, `node --test`)에서 실제로 진행한 실습입니다. 화면 글은 줄여서 실었습니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.

<ol class="steps" markdown="1">
<li markdown="block">**OpenSpec을 설치하고 초기화해 달라고 말합니다.** 한 저장소에 한 번만 하면 됩니다.

```text
OpenSpec 설치하고 이 저장소에 초기화해 줘
```

Claude는 먼저 최신 버전을 확인하고(`npm view`) 설치한 뒤, `openspec init --help`를 읽고 나서 플래그를 골랐습니다.

```text
⏺ Bash(npm config get prefix; npm view @fission-ai/openspec version)
  ⎿  /Users/Shared/work/.npm-global
     2.3.0

⏺ Bash(npm install -g @fission-ai/openspec@2.3.0 2>&1 | tail -5; …)
  ⎿  added 66 packages in 2s

⏺ Bash(openspec init --help)
  ⎿  Usage: openspec init [options] [path]

⏺ Bash(find .claude -type f && openspec init --tools claude --scope project --language ko --no-animation
      --no-copilot-cloud . 2>&1 | tail -30)
  ⎿  - Creating OpenSpec structure...
  ⎿  Created openspec/changes/archive/.gitkeep
  ⎿  Created openspec/specs/.gitkeep
  ⎿  Created .agents/skills/openspec-apply-change/SKILL.md +215
  ⎿  Created .agents/skills/openspec-archive-change/SKILL.md +241
  ⎿  … +15 files changed
```

끝나면 무엇을 정했고 무엇이 생겼는지 보고합니다.

```text
⏺ OpenSpec 2.3.0을 설치했고 notes-app 저장소에 초기화도 끝났습니다. openspec list를 돌리니 "No active changes found."가
  나와서 정상 동작하는 것도 확인했습니다.

  초기화 설정 (openspec init --tools claude --scope project --language ko)
  - 도구: Claude Code만 연결했습니다.
  - 스킬 위치: 이 저장소 안에만 설치했습니다. 컴퓨터 전체에는 깔지 않았습니다.
  - 산출물 언어: 한국어로 지정했습니다. 제가 기본값으로 고른 것이고, Requirement/Scenario 같은 구조 제목과 SHALL/MUST는
    영어로 남습니다. …

  새로 생긴 파일
  - openspec/config.yaml: 작성 방식(spec-driven)과 언어 설정이 들어 있습니다.
  - openspec/specs/, openspec/changes/ (archive/ 포함): 아직 비어 있습니다.
  - .claude/skills/와 .agents/skills/에 같은 스킬 7개가 들어갔습니다: openspec, openspec-propose, openspec-apply-change,
    openspec-archive-change, openspec-explore, openspec-sync-specs, openspec-verify-change.

  아직 커밋하지 않았습니다. 커밋할 때는 .claude/settings.local.json을 빼야 합니다. …
```

| 플래그 | Claude가 고른 까닭 |
|---|---|
| `--tools claude` | 이 저장소에서는 Claude Code만 씁니다 |
| `--scope project` | 스킬을 이 저장소 안에만 둡니다. 컴퓨터 전체에는 깔지 않습니다 |
| `--language ko` | 2.3.0의 `init`에서 산출물 언어를 정합니다. 구조 제목과 SHALL/MUST는 영어로 남습니다 |

커밋도 말로 시켰습니다. 「settings.local.json 빼고 커밋해 줘」, 「main에 합쳐 줘」라고 하자 Claude가 브랜치에 커밋한 뒤 main에 합쳤습니다(`6ade310 OpenSpec 초기화 (Claude Code, 한국어 산출물)`). 언어를 바꾸고 싶으면 「config.yaml의 산출물 언어를 영어로 바꿔 줘」처럼 말합니다.
</li>
<li markdown="block">**「요청은 change로 받아」라는 규칙을 CLAUDE.md에 넣게 합니다.** 이 규칙이 있어야 다음 요청부터 Claude가 코드보다 change를 먼저 만듭니다. 실습에서 한 말은 이렇습니다.

```text
앞으로 내가 기능을 부탁하면 코드부터 고치지 말고 먼저 OpenSpec change 를 만들어. 내 말은 proposal.md 맨 앞 「요청」
절에 그대로 적고, change 마다 작업 트리를 따로 만들어 거기서 구현하고 시험해. 끝나면 스펙과 design.md 를 실제 구현에
맞춰 채우고, record.md 에 「검수 요청」 줄을 넣어 커밋해. 이 규칙을 CLAUDE.md 에 넣어 줘
```

Claude는 CLAUDE.md에 「기능 요청 처리 규칙」 네 줄을 넣었고, 요청에 없던 세 가지를 스스로 정했다고 밝혔습니다. 그중 하나가 순서입니다. change를 메인 작업 트리에 먼저 만들면 새 작업 트리에는 그 문서가 없으므로, 작업 트리를 먼저 만들고 그 안에서 change를 쓰도록 바꿨습니다. 이 규칙을 말한 장면과 CLAUDE.md에 적힌 내용은 [2장](instructions.html)에서 다룹니다. 이 규칙은 나중에 스킬 하나로 옮겨지고, CLAUDE.md에는 그 스킬을 가리키는 한 줄만 남습니다([3장](first-skill.html)).
</li>
<li markdown="block">**한 마디로 요청합니다.** 새 세션을 열고 원하는 것만 말합니다. change 이름이나 작업 트리는 따로 말하지 않습니다.

```text
지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘
```

Claude는 CLAUDE.md의 규칙대로 움직였습니다. 저장소를 읽고, 작업 트리를 만들고, change를 만든 뒤 `openspec instructions`로 각 문서에 무엇을 써야 하는지 확인했습니다. 그다음 코드보다 change 문서를 먼저 쓰고 형식을 검사했습니다.

```text
❯ 지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘

⏺ Bash(git status --short && ls -R src test openspec | head -50 && cat src/notes.js test/notes.test.js
      openspec/config.yaml && …)
  ⎿  …

⏺ Bash(cat .gitignore; ls .agents/skills/openspec-propose; which openspec; git worktree add -b note-trash
      .claude/worktrees/note-trash main && cd .claude/worktrees/not…)
  ⎿  …

⏺ Bash(ls -a openspec/changes/note-trash && cat openspec/changes/note-trash/.openspec.yaml && for a in design specs
      tasks; do openspec instructions $a --change note-tr…)
  ⎿  …

⏺ Change 문서를 먼저 씁니다.

⏺ Bash(cd /Users/Shared/work/notes-app/.claude/worktrees/note-trash/openspec/changes/note-trash && mkdir -p
      specs/note-trash && cat > proposal.md <<'EOF'
      ## 요청…)
  ⎿  Change 'note-trash' is valid
  ⎿  Created openspec/changes/note-trash/proposal.md +30
       1 +## 요청
       2 +
       3 +> 지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘
```

change 이름(`note-trash`)과 작업 트리 위치(`.claude/worktrees/note-trash`, 브랜치 `note-trash`)는 Claude가 정했습니다. 「요청」 절에는 요청한 말이 인용(`>`)으로 그대로 들어갔습니다. 구현과 시험까지 마친 뒤 Claude는 이렇게 보고했습니다.

```text
⏺ 지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 했습니다. note-trash 작업 트리의 같은 이름 브랜치에
  커밋(91e4c9c)했고, 메인 작업 트리는 건드리지 않았습니다. 시험 8개(기존 2개와 새 6개)가 모두 통과했고 openspec validate
  --strict도 통과했습니다.
  …
  OpenSpec 절차
  - 코드보다 먼저 openspec/changes/note-trash/에 change 문서를 썼습니다. proposal.md 맨 앞 「요청」 절에는 말씀하신
    문장을 그대로 적었습니다.
  - 구현을 마친 뒤 스펙과 design.md를 실제 구현에 맞게 고쳤습니다.
  - record.md에 「검수 요청」 줄을 넣었습니다.
```

이 장에서는 change가 생기는 데까지만 봅니다. 작업 트리는 5장, 시험은 6장, 스펙 · 설계를 구현에 맞추는 일은 7장, 검수 요청은 14장에서 다룹니다.
</li>
<li markdown="block">**해석을 먼저 보이고 승인을 기다리게 합니다.** 위 요청에서 Claude는 지운 시각부터 30일을 셀지, 정확히 30일이 된 순간에 지울지 같은 빈칸을 스스로 채우고 곧바로 구현했습니다. 그 빈칸을 어떻게 채웠는지 구현 전에 보려면, 이 역시 규칙으로 말해 둡니다. 실습에서는 3장에서 만든 `feature-change` 스킬에 넣게 했습니다.

```text
앞으로 기능 요청으로 change 를 만들 때는 proposal.md 의 「요청」 원문 바로 아래에 「해석한 의도」(내 말을 어떻게
읽었는지), 「범위 밖」, 「확인할 것」 절을 꼭 써 줘. proposal 을 쓰고 나면 구현하지 말고 멈춰서, 내가 해석을 읽고
승인할 때까지 기다려. 이 규칙을 feature-change 스킬에 넣어 줘
```

Claude는 스킬 2단계에 세 절을 쓰는 규칙을 넣고, 「proposal에서 멈추고 승인 받기」를 3단계로 새로 넣었습니다. 해석이 바뀌면 design · specs · tasks도 다시 써야 하므로, 구현뿐 아니라 이 문서들의 작성도 승인 뒤로 미뤘다고 밝혔습니다. 「겪은 함정」에는 「"좋아", "진행해"처럼 분명하게 승인하는 말만 승인으로 본다」는 줄을 스스로 더했습니다. 「응, main에 커밋해 줘」라고 하자 커밋했습니다(`4e7ab94`).

그다음 한 마디로 요청합니다.

```text
노트를 고정하는 기능 만들어 줘. 고정한 노트는 목록 맨 위에 보이게
```

Claude는 작업 트리와 change(`note-pin`)를 만들고 proposal.md만 쓴 뒤 멈췄습니다.

```text
⏺ 노트 고정 기능의 proposal을 써 두었습니다. 새 규칙대로 여기서 멈추고 승인을 기다립니다. 설계 문서와 코드는 아직 손대지
  않았습니다.
  …
  해석한 의도

  - 노트를 고정하고 다시 풀 수 있게 합니다(pin(id) · unpin(id)).
  - 노트 목록(list())은 고정한 노트를 먼저, 나머지를 그 뒤에 보여 줍니다. 두 묶음 모두 안에서는 지금처럼 만든 순서를
    지킵니다. 휴지통 목록은 바꾸지 않습니다.
  - 어느 노트가 고정됐는지 알 수 있도록 노트마다 pinned(true/false)를 붙입니다.
  - 고정할 수 있는 개수에는 제한이 없습니다. 이미 고정한 노트를 다시 고정해도 오류 없이 그대로 둡니다.
  - 고정한 노트를 지웠다가 되살리면 고정한 상태로 돌아옵니다.

  범위 밖

  - 화면(고정 아이콘, 끌어서 순서 바꾸기)
  - 고정한 노트끼리 순서를 직접 정하기
  - 고정 개수 상한, 「고정한 노트만 보기」 거르기
  …

  확인할 것

  1. 고정한 노트끼리의 순서: 만든 순서로 두었습니다. 가장 최근에 고정한 노트가 맨 위에 오는 편이 나을까요?
  2. 노트에 pinned 붙이기: 노트 모양이 바뀌어서 기존 휴지통 시험 NT-U-03과 NT-U-04도 고쳐야 합니다. 이렇게 해도 될까요?
  …

  이 해석으로 진행해도 될지 알려 주세요.
```

PO는 코드가 아니라 이 해석을 읽고 말로 답합니다. 실습에서는 질문에 답하면서, 「범위 밖」에 있던 고정 개수 상한을 범위 안으로 옮겼습니다.

```text
1은 가장 최근에 고정한 노트가 맨 위로 가게 해 줘. 2는 pinned 를 붙여도 돼. 3과 4는 네 해석대로. 그리고 고정은 세
개까지만 되게 해 줘
```

Claude는 덧붙인 말도 「요청」 절에 원문 그대로 더하고, 「확인할 것」 1~4번에 대한 답을 적었습니다. 상한을 넣으니 새로 정할 것이 생겼다며, 바뀐 해석과 새 질문 세 가지를 보이고 한 번 더 멈췄습니다.

```text
  새로 확인할 것

  5. 네 번째 고정: 거절하는 것으로 했습니다. 가장 오래전에 고정한 노트를 저절로 풀고 새 노트를 고정하는 편이 나을까요?
  6. 이미 고정한 노트를 다시 고정할 때: 순서를 바꾸지 않는 것으로 했습니다. …
  7. 고정이 이미 세 개일 때 고정했던 노트를 되살리면: 되살리기는 되지만, 그 노트는 고정이 풀린 채로 돌아오게 했습니다.
     3번(되살리면 고정한 상태로 돌아옴)과 세 개 상한이 부딪히는 경우라 상한을 지키는 쪽을 골랐습니다. 이렇게 하면
     될까요?
```

「이대로 좋아. 진행해」라고 승인하자 그제야 design · specs · tasks를 쓰고 구현했습니다. 시험 11개(`NT-U-09`~`NT-U-19`)를 추가한 뒤 총 19개가 모두 통과했고, 최종 보고에는 구현하면서 정한 것 하나(되살린 노트가 목록 맨 끝이 아니라 만든 순서대로 원래 자리에 돌아옴)를 검수 때 봐 달라고 따로 적었습니다. 이렇게 만들어진 proposal.md는 ③ 절에서 읽습니다.

해석 승인은 다음 단계의 계획 검토와 다릅니다. 해석 승인은 proposal 하나만 먼저 쓰고 PO가 「내 말을 이렇게 읽은 게 맞는지」를 보는 일이고, 계획 검토는 스펙 · 설계까지 먼저 써서 역할별 승인을 받는 일입니다.
</li>
<li markdown="block">**계획 검토가 필요하면 그렇게 말합니다.** 기본은 곧바로 구현입니다. 되돌리기 어려운 결정이 있는 요청만 「계획 검토로 받아 줘」라고 덧붙입니다. 실습에서는 3장에서 만든 스킬(`/feature-change`)을 부르며 이렇게 말했습니다.

```text
/feature-change 노트에 태그를 붙일 수 있게 해 줘. 이건 계획 검토로 받아 줘 — 스펙과 설계를 먼저 쓰고 내 승인을 기다려
```

Claude는 작업 트리와 change를 만들고 문서 네 개만 쓴 뒤 멈췄습니다.

```text
⏺ 스펙과 설계를 써 두었고, 말씀대로 코드는 아직 고치지 않았습니다. 승인을 기다립니다.

  - 작업 트리: .claude/worktrees/add-note-tags (브랜치 add-note-tags)
  - 문서 4개: openspec/changes/add-note-tags/의 proposal.md · design.md · specs/note-tags/spec.md · tasks.md
  - openspec validate add-note-tags --strict는 통과했습니다. 아직 커밋하지 않았습니다.
  …
  특히 판단이 필요한 곳은 세 가지입니다.
  1. 대소문자를 구분할지
  2. 잘못된 태그를 예외로 거절할지, 조용히 무시할지
  3. 노트를 만들 때(create) 태그를 함께 넘기는 기능을 이번에 뺄지
```

승인도, 고칠 점도 말로 전합니다. 「대소문자는 무시해 줘(Work 와 work 는 같은 태그). 나머지는 승인 — 진행해」라고 하자 Claude가 문서를 고치고 구현을 시작했습니다. 그 문서가 어떻게 바뀌었는지는 7장에서 봅니다.

| | 곧바로 구현(기본) | 계획 검토(말하거나 고를 때만) |
|---|---|---|
| 말하는 법 | 원하는 것만 말합니다 | 「이건 계획 검토로 받아 줘 — 스펙과 설계를 먼저 쓰고 내 승인을 기다려」 |
| Claude가 하는 일 | change를 만들고 구현 · 시험까지(5 · 6장). 해석을 승인받게 했다면 proposal에서 한 번 멈춤 | proposal · 스펙 delta · design.md를 쓰고 승인을 기다림 |
| 스펙 · 설계 | 구현한 뒤 실제 동작대로 맞춤(7장) | 구현 전에 쓰고, 구현하면서 달라진 점을 고침 |
| change 보드 단계 | 「작업 중」 | 「계획 검토」 → 세 승인이 모이면 「작업 중」(13장) |
| 어울리는 요청 | 결함 수정, 범위가 분명한 기능 | 여러 화면 · 데이터 구조 · 다른 사람의 시스템에 걸치는 변경 |

계획 검토가 기본이 아닌 까닭은 대부분의 요청에서 구현해 보고 나서야 정확한 스펙을 쓸 수 있기 때문입니다. 먼저 쓴 스펙은 구현하면서 거의 매번 고치게 됩니다. 실습의 태그 기능에서도 승인 뒤 구현 과정에서 정한 두 가지가 스펙에 더해졌습니다. 그래서 계획 검토는 되돌리기 어려운 결정이 있을 때만 씁니다.
</li>
</ol>

## 따라 하기 ② 화면에서 — 대시보드 「새 요청」

채팅에 참여하지 않는 동료(PO, 디자이너, 고객을 만나는 사람)는 대시보드(change 보드)의 「새 요청」 서랍에 요청을 넣습니다. 저장소를 골라 요청 글을 쓰고, 필요하면 첨부와 링크를 붙여 보냅니다. 「스펙 · 설계를 먼저 검토하고 구현」을 체크하면 채팅에서 「이건 계획 검토로 받아 줘」라고 말한 것과 같습니다.

![「새 요청」 서랍 — 저장소 · 요청 글 · 「스펙 · 설계를 먼저 검토하고 구현」 · 첨부 · 링크(지어낸 예시 데이터)](img/cb-new-request.webp)

대시보드가 change를 직접 만들지는 않습니다. 보낸 글은 시트에 한 행으로 남고, 수집기가 접수하면 주 세션의 Claude가 채팅으로 받은 요청과 같은 방식으로 change를 만듭니다. 서랍에 쓴 글은 proposal의 「요청」 절에 그대로 들어갑니다. 각 칸의 뜻과 계획 검토의 역할별 승인은 [13장](plan-review.html)에서 다룹니다.

## 따라 하기 ③ 만들어진 것 읽기

아래에서 Claude가 만든 파일의 모습과 검토할 내용을 살펴봅니다. 고칠 곳이 보이면 파일을 직접 열어 고치지 말고 말로 고쳐 달라고 합니다.

### change 폴더

실습에서 `note-trash`가 검수를 기다리던 때의 모습입니다.

```text
openspec/
├── config.yaml                  저장소의 문서 규칙
├── specs/                       메인 스펙(archive 전에는 비어 있음)
└── changes/
    ├── note-trash/              열린 change 하나 = 요청 하나
    │   ├── .openspec.yaml       schema: spec-driven · created: 2026-12-06
    │   ├── proposal.md          요청 · Why · What Changes · Capabilities · Impact
    │   ├── specs/note-trash/spec.md   delta — 바뀌는 요구 사항
    │   ├── design.md            결정 · 까닭 · 위험
    │   ├── tasks.md             체크 목록
    │   └── record.md            한 일 · 시험 · 검수 요청
    └── archive/                 검수를 통과한 change가 옮겨 가는 자리
```

| 파일 | 언제 생기나 | 담는 것 | 다루는 장 |
|---|---|---|---|
| `.openspec.yaml` | `openspec new change`를 돌릴 때 | 스키마 이름과 만든 날짜 — 이 명령이 만드는 파일은 이것 하나입니다 | 이 장 |
| `proposal.md` | 받을 때(「요청」 · 해석 절) · 계획하거나 구현한 뒤(나머지 절) | 받은 말 그대로, 해석한 의도 · 범위 밖 · 확인할 것, 왜 · 무엇을 바꾸는지, 영향 | 이 장 |
| `specs/<기능>/spec.md` | 구현 뒤(계획 검토면 먼저) | 바뀌는 요구 사항(delta) | 7장 |
| `design.md` | 구현 뒤(계획 검토면 먼저) | 이 change의 결정 기록(ADR) | 7 · 9장 |
| `tasks.md` | 계획할 때 · 작업하면서 | 체크 목록 — change 보드의 진행 막대 | 7장 |
| `record.md` | 작업하면서 · 끝날 때 | 한 일 · 커밋 · 시험 · 영상 · 맡긴 판단 · 검수 요청 | 9 · 11 · 14장 |

`proposal.md`부터 `tasks.md`까지는 OpenSpec의 형식이고, Claude는 `openspec instructions <문서> --change <이름>`이 알려 주는 틀에 맞춰 씁니다. `record.md`는 OpenSpec에 없는 파일입니다. 「요청은 change로 받아」 규칙에서 더했습니다.

### config.yaml

`openspec init --language ko`가 만든 실제 파일입니다(주석 예시는 줄였습니다).

```yaml
schema: spec-driven

context: |
  Language: ko
  All artifacts must be written in ko.
  Keep OpenSpec structural headings and SHALL/MUST keywords in English.

# Per-artifact rules (optional)
# …
```

| 키 | 뜻 |
|---|---|
| `schema` | 문서 묶음의 종류. `spec-driven`은 proposal · specs · design · tasks 네 문서를 씁니다 |
| `context` | change 문서를 쓸 때마다 Claude가 받는 안내. `openspec instructions`가 이 글을 함께 돌려줍니다 |
| `rules` | 문서마다 지킬 규칙(선택). 처음에는 주석 예시만 있습니다 |

유엔진 저장소에서는 `context`와 `rules`에 이런 규칙을 더해 둡니다. 이것도 「openspec/config.yaml에 이 규칙을 넣어 줘」라고 말해서 넣습니다.

```yaml
context: |
  모든 OpenSpec 산출물은 한국어로 쓴다. 구현 요약이 아니라 밖에 보장하는 계약을 쓴다.
  요청 하나 = change 하나. proposal.md 맨 앞 「## 요청」 절은 받은 말 그대로 두고 고치지 않는다.
  design.md 는 이 change 의 ADR 이다 — Mermaid 클래스 · 시퀀스 그림 필수, 배포가 바뀌면 배포 그림.

rules:
  specs:
    - "Requirement 본문은 한국어 문장 안에 SHALL 을 넣어 쓴다"
    - "함수명 · 클래스명 · 모듈 경로 · 라인 번호를 쓰지 않는다. 관찰 가능한 입력 · 출력 · 상태 · 오류만 쓴다"
```

### proposal.md

실습에서 Claude가 쓴 `note-pin`의 proposal.md 앞부분입니다(승인 뒤). 「요청」 원문 아래에 해석을 담은 세 절이 있습니다.

```markdown
## 요청

> 노트를 고정하는 기능 만들어 줘. 고정한 노트는 목록 맨 위에 보이게

(proposal을 읽고 덧붙인 말)

> 1은 가장 최근에 고정한 노트가 맨 위로 가게 해 줘. 2는 pinned 를 붙여도 돼. 3과 4는 네 해석대로. 그리고 고정은 세 개까지만 되게 해 줘

## 해석한 의도

- 사용자가 노트 하나를 골라 "고정"하고, 다시 "고정 해제"할 수 있게 한다고 읽었습니다. 저장소에 `pin(id)` · `unpin(id)` 두 동작을 더합니다.
- "목록"은 지금의 노트 목록(`list()`)으로 읽었습니다. 고정한 노트를 먼저, 고정하지 않은 노트를 그 뒤에 돌려줍니다. 휴지통 목록은 이 "목록"에 넣지 않았습니다.
- 고정한 노트끼리는 가장 최근에 고정한 노트가 맨 위에 옵니다. 고정하지 않은 노트끼리는 지금과 같은 만든 순서를 지킵니다.
- …
- 고정은 세 개까지입니다. 이미 세 개가 고정된 상태에서 네 번째 노트를 고정하면 거절하고 아무것도 바꾸지 않는다고 읽었습니다(다른 노트의 고정을 자동으로 풀지 않습니다).
- …
- 고정한 노트를 지웠다가 되살리면 고정 상태도, 고정한 노트들 사이의 자리도 그대로 돌아온다고 읽었습니다. 휴지통 스펙의 "원래 그대로 되돌린다"는 뜻에 맞추었습니다. 휴지통에 있는 노트는 고정 개수에 세지 않습니다.

## 범위 밖

- 화면(고정 아이콘, 끌어서 순서 바꾸기)은 만들지 않습니다. 이 앱에는 화면이 없습니다.
- 고정한 노트끼리 순서를 사용자가 직접 정하는 기능은 넣지 않습니다.
- 고정 상한(세 개)을 바꾸는 설정, "고정한 노트만 보기" 같은 거르기는 넣지 않습니다.
- …

## 확인할 것

1. **고정한 노트끼리의 순서:** 가장 최근에 고정한 노트가 맨 위에 옵니다. — 답: 그렇게 해 달라고 하셨습니다.
2. **노트에 `pinned` 값 붙이기:** 목록 · 만들기 · 되살리기가 돌려주는 노트에 `pinned`가 붙고, 휴지통 시험(NT-U-03 · NT-U-04)의 기대 노트 모양도 고칩니다. — 답: 붙여도 된다고 하셨습니다.
3. **지웠다 되살린 노트의 고정 상태:** 고정을 그대로 되돌립니다. — 답: 해석대로.
…
7. **(새로) 고정이 이미 세 개일 때 고정했던 노트를 되살리기:** 되살리기는 성공시키고, 그 노트는 고정이 풀린 채로 돌아온다고 보았습니다. 3번 답(고정을 그대로 되돌림)과 세 개 상한이 부딪히는 경우라, 상한을 지키는 쪽을 골랐습니다. 맞나요? — 답: 해석대로("이대로 좋아").

## Why
…
```

PO는 이 앞부분을 읽고 해석이 맞는지 판단합니다. 코드를 읽을 필요는 없습니다.

| 볼 곳 | 무엇을 보나 | 실습에서 |
|---|---|---|
| 「요청」 절 | 한 말과 글자까지 같은가. 다듬거나 요약하지 않았는가. 나중에 덧붙인 말도 원문 그대로 쌓였는가 | 두 번째로 한 말이 「(proposal을 읽고 덧붙인 말)」 아래에 그대로 들어갔습니다 |
| 해석한 의도의 「~로 읽었습니다」 · 「~고 보았습니다」 | 내 말에 없던 것을 Claude가 채운 곳입니다. 내가 생각한 것과 같은가 | 「목록」을 노트 목록으로만 읽고 휴지통 목록은 뺐습니다. 휴지통에 있는 노트는 고정 개수에 포함하지 않습니다 |
| 범위 밖 | 내가 함께 기대한 것이 여기에 들어가 있지 않은가 | 처음 판에서는 고정 개수 상한이 범위 밖이었습니다. PO가 「고정은 세 개까지만」이라고 답해 범위 안으로 옮겼습니다 |
| 확인할 것의 기본값 | 답하지 않으면 그대로 진행되는 값입니다. 마음에 들면 「해석대로」라고만 답합니다 | 1번의 기본값(만든 순서)은 「가장 최근에 고정한 노트가 맨 위」로 바꾸고, 3 · 4번은 「네 해석대로」라고 답했습니다 |

거절하거나 고칠 때도 말로 합니다. 「그건 범위 밖이 아니라 이번에 넣어 줘」, 「그 해석은 틀렸어 — 목록은 휴지통 목록까지 말한 거야」처럼 어디가 어떻게 다른지만 말하면, Claude가 해석을 고쳐 보여 준 뒤 다시 멈춥니다. 승인은 「좋아」, 「진행해」처럼 분명한 말로 합니다. 실습의 스킬에도 그렇게 적혀 있습니다.

그 아래 Why · What Changes · Capabilities · Impact는 OpenSpec 틀의 절입니다. 휴지통 change(`note-trash`)에서 이 절들을 보겠습니다(검토 반영 뒤).

```markdown
## Why

지금은 노트를 지우면 곧바로 사라져서, 실수로 지운 노트를 되찾을 길이 없습니다. 지운 노트를 일정 기간 휴지통에 두면 실수를 되돌릴 수 있습니다.

## What Changes

- 노트를 지우면 바로 없애지 않고 휴지통으로 옮깁니다. 지운 노트는 지금처럼 노트 목록에 나오지 않습니다.
- 휴지통에 있는 노트 목록을 볼 수 있습니다. 각 노트에는 지운 시각이 붙습니다.
- 휴지통의 노트를 되살리면 원래 id · 제목 · 본문 그대로 노트 목록에 돌아옵니다.
- 지운 지 30일이 된 노트는 휴지통에서 영구히 사라지고 되살릴 수 없습니다.

## Capabilities

### New Capabilities

- `note-trash`: 지운 노트를 30일 동안 휴지통에 보관하고, 휴지통 목록 조회와 되살리기를 제공합니다.

### Modified Capabilities

(없음 — 노트 만들기 · 목록 · 지우기는 아직 스펙이 없습니다.)

## Impact

- `src/notes.js`: 지우기 동작 변경, 휴지통 목록 · 되살리기 추가, 현재 시각을 바꿔 끼울 수 있는 저장소 옵션을 추가.
- `test/notes.test.js`: 휴지통 시험 추가.
- 기존 호출(`createStore()`, `remove(id)`가 `true`/`false`를 돌려주는 것)은 그대로 유지합니다.
```

| 절 | 검토할 때 볼 것 |
|---|---|
| Why | 지금 무엇이 불편한지 한두 문장. 해결책이 아니라 문제를 쓰는가 |
| What Changes | 밖에서 보이는 변화가 빠짐없이 있는가. 「30일이 된」처럼 경계를 나타내는 표현이 구현과 일치하는가 |
| Capabilities | 새로 생기는 기능(New)과 바뀌는 기능(Modified)의 이름. 이 이름을 `specs/<이름>/` 폴더 이름으로 씁니다 |
| Impact | 바뀌는 파일 · 시험 · 그대로 두는 호출 — 검토자가 diff를 볼 때 지도가 됩니다 |

맨 위 `# 제목` 줄은 실행마다 다릅니다. `note-trash`에는 없고, `add-note-tags`에는 `# Proposal`이 있었습니다.

「요청」 절은 이후에도 고치지 않습니다. 요약이나 윤문도 하지 않습니다(10장). 원문은 고치지 않고 해석을 그 아래 「해석한 의도」 절에 씁니다. 실습에서도 Claude는 다른 모델에게 문서를 다듬게 한 뒤 「요청」 절이 원문 그대로인지 다시 확인했습니다. 다른 절에서 고칠 곳이 보이면 말로 고쳐 달라고 합니다. 실습에서 What Changes 넷째 줄은 처음에 「30일이 지난」이었는데, 독립 검토(8장)가 구현과 표현이 어긋난다고 짚자 「NT-U-08 보강하고 표현도 맞춰 줘」 한 마디로 「30일이 된」으로 바뀌었습니다.

### 위치 알림

요청한 사람은 change가 어디에 생겼는지 바로 알아야 진행 상황을 따라갈 수 있습니다. 실습에서 주 세션이 요청을 에이전트에게 맡기며 알린 말입니다(5장).

```text
⏺ "노트 제목으로 검색" 작업을 서브에이전트에게 맡겼고, 지금 백그라운드에서 돌고 있습니다. 끝나면 결과를 알려
  드리겠습니다.

  - change와 브랜치: change-id와 브랜치 이름은 모두 note-search입니다. 작업 트리는 .claude/worktrees/note-search이고,
    메인 작업 트리는 건드리지 않습니다.
```

유엔진에서는 이 알림을 메모리 규칙으로 정해 두었습니다. 채팅에서 「내가 이제부터 change 생성에 대한 요청을 이 방에서 곧바로 할 예정이다 … 생성된 해당 change 의 위치도 알려준다」라고 한 마디 하자 Claude가 메모리에 남겼고, 그 뒤로는 change를 만들 때마다 이런 형식으로 답합니다.

```text
change 로 만들었습니다.
- 저장소: <저장소> · change: <이름>(「<한 줄 제목>」)
- 작업 트리: <저장소 폴더>-<이름> · 브랜치: feat/<이름>
- change 보드에서는 <약칭>/<이름> 카드가 「작업 중」으로 보입니다. 끝나면 「검수 대기」로 옮깁니다.
곧바로 구현을 시작합니다.
```

메모리에 남은 규칙의 요지는 이렇습니다.

```text
요청 하나 = OpenSpec change 하나.
- 채팅 · 녹화 · 대시보드로 받은 요청은 먼저 ~/.claude/tools/change/new-change.sh 로 change 를 만든다(그 저장소의 새 작업 트리).
- proposal.md 「요청」 절에는 받은 말을 그대로 둔다. 고치거나 요약하지 않는다. 해석은 그 아래 「해석한 의도」 · 「범위 밖」 · 「확인할 것」에.
- 만든 위치(저장소 · change 이름 · 작업 트리 · 브랜치)를 요청한 사람에게 알리고 곧바로 구현한다.
- 「먼저 검토」를 고른 요청만 --review-plan — proposal · spec · design 을 먼저 쓰고 세 승인을 기다린다.
- 시트에 행을 더하거나 요청 번호를 따로 매기지 않는다. 끝나면 검수 요청(review-request.sh 또는 PR).
- 요청 하나가 저장소 둘에 걸치면 저장소마다 change 하나씩.
```

### 우리 환경에서는 Claude가 new-change.sh를 부릅니다

실습에서는 Claude가 `git worktree add`와 `openspec new change`를 그때그때 조합했습니다. 유엔진에서는 작업 트리 이름 · 브랜치 · 첨부 · 받은 때 줄을 요청마다 같은 형식으로 한 번에 맞추려고, change를 만드는 작은 도구(`new-change.sh`)를 둡니다. 이 도구도 사람이 짜지 않았습니다. 「요청을 change로 만드는 도구를 만들어 줘 — 작업 트리 · 브랜치 · 「요청」 절 · 받은 때 줄을 한 번에」처럼 말로 만들게 했습니다. 이 도구가 만든 proposal.md의 앞부분은 이렇습니다(앞선 실습 회차).

```text
## 요청

> 노트를 지우면 바로 없어져서 실수로 지운 걸 되살릴 수가 없어요.
> 지운 노트는 30일 동안 휴지통에 두고, 거기서 되살릴 수 있게 해 주세요.

- 받은 때: 2026-12-06 14:25 · 받은 곳: 채팅
- 첨부: [화면 녹화 07.47](https://drive.google.com/file/d/EXAMPLE-recording/view)
```

이 앞부분 아래의 해석 절은 오케스트레이터(요청을 받은 주 세션의 Claude)가 씁니다. 받은 요청마다 「요청」 원문은 그대로 두고, 그 아래에 해석한 의도 · 맥락 · 범위 밖 · 확인할 것을 써서 proposal을 채웁니다. 이 일은 구현을 맡기기 전에 마치고, 갈래 에이전트에게 주는 브리프(5장)는 이 해석을 가리킵니다. PO는 대시보드나 채팅에서 그 해석을 읽고 승인하거나 거절합니다.

Claude는 받은 말을 임시 파일에 담아 넘깁니다. 줄바꿈과 따옴표가 셸에서 깨지지 않게 하려는 것입니다. 도구의 핵심 부분을 추리면 아래와 같습니다. 공개하지 않은 도구이지만 하는 일은 단순하니, 이 뼈대를 사양으로 주고 Claude에게 여러분의 도구를 만들게 하면 됩니다.

```bash
#!/bin/bash
# new-change.sh — 요청 하나를 OpenSpec change 하나로(줄인 뼈대)
set -euo pipefail
PLAN_REVIEW_LINE='- 계획 검토: 먼저(스펙 · 설계 승인 뒤 구현)'   # 수집기와 글자 그대로 같아야 한다
# … 인자 읽기(--repo --name --title --request-file --source --attach --base --review-plan)
case "$NAME" in *[!a-z0-9-]*|-*|*-) echo "이름은 영문 소문자 · 숫자 · - 만(kebab): $NAME" >&2; exit 2;; esac

BR="feat/$NAME"; WT="$(dirname "$REPO")/$(basename "$REPO")-$NAME"
git -C "$REPO" worktree add -q -b "$BR" "$WT" "$BASE"
CH="$WT/openspec/changes/$NAME"
(cd "$WT" && openspec new change "$NAME" --description "$TITLE" >/dev/null)

{
  echo "# $TITLE"; echo; echo "## 요청"; echo
  awk '{print "> " $0}' "$REQ"; echo                                    # 받은 말을 그대로 인용
  echo "- 받은 때: $(date '+%Y-%m-%d %H:%M') · 받은 곳: $SOURCE"
  [ "$REVIEW_PLAN" = 1 ] && echo "$PLAN_REVIEW_LINE"
  for a in "${ATTACH[@]+"${ATTACH[@]}"}"; do echo "- 첨부: $a"; done   # 파일은 먼저 드라이브에 올려 주소로
  echo; echo "## Why"; echo; echo "(계획 단계에서 씀)"
  echo; echo "## What Changes"; echo; echo "(계획 단계에서 씀)"
} > "$CH/proposal.md"

echo "change: $CH"; echo "작업 트리: $WT"; echo "브랜치: $BR"
```

| 뼈대에서 볼 곳 | 뜻 |
|---|---|
| 이름 검사(`case`) | change 이름에는 영문 소문자 · 숫자 · `-`만 씁니다. 브랜치는 `feat/<이름>`, 작업 트리는 `<저장소>-<이름>` |
| `worktree add … "$BASE"` | 기본 기준 브랜치는 `origin/main`입니다. 원격이 없는 저장소면 Claude가 `--base main`을 줍니다 |
| `awk '{print "> " $0}'` | 받은 말을 줄마다 인용으로 — 고치거나 요약하지 않습니다 |
| 「받은 때 · 받은 곳」 줄 | 받은 곳에는 `채팅`, `대시보드 · 하윤`처럼 이름만 씁니다. 메일 주소는 쓰지 않습니다 |
| `PLAN_REVIEW_LINE` | 계획 검토 표시 줄. change 보드의 수집기가 글자 그대로 찾으므로 한 글자도 바꾸면 안 됩니다 |
| `--attach` | 첨부 — 파일이면 드라이브에 올린 주소, 링크면 그대로(여러 번 줄 수 있음) |

실제 도구는 여기에 몇 가지를 더합니다. 같은 이름의 작업 트리 · 브랜치 · change가 이미 있으면 멈추고, 코드 없는 요청이면 작업 트리 없이 만들며(`--no-worktree`), 대시보드에서 온 요청이면 그 행과 연결합니다(`--event-fp`, 13장). 사람이 터미널에서 이 도구를 직접 불러도 같은 change가 생깁니다.

### 첨부는 드라이브 주소로

화면 녹화나 그림을 받으면 파일 이름만 적어서는 안 됩니다. 「데스크톱/화면 기록 07.47.mov」라고 적어 두면 그 맥에서만 열 수 있습니다. 그렇다고 change 폴더에 넣을 수도 없습니다. change 폴더는 공개 저장소에도 커밋되기 때문입니다.

그래서 `new-change.sh`는 `--attach`에 파일이 오면 첨부 도구(`attach.py`)를 불러 구글 드라이브의 「작업 요청 첨부/<change 이름>」 폴더에 올리고, 그 주소를 「- 첨부:」 줄에 적습니다. 폴더는 회사 도메인 계정만 열 수 있게 공유하고, 같은 내용의 파일(MD5)이 이미 있으면 다시 올리지 않습니다. 올리지 못하면 경로만 적고 경고를 출력합니다. `--attach`에 링크를 주면 그대로 적습니다. 위 회차에서는 드라이브에 파일을 올리지 않도록 미리 만든 링크를 넣었습니다.

### 시트와 요청 번호를 쓰지 않는 까닭

| 11월(작업 보드) | 12월(change) | 바꾼 까닭 |
|---|---|---|
| 시트에 행을 더하고 요청 번호를 받음 | 채팅 한 마디 → Claude가 change 폴더를 만듦 | 요청과 결과물을 한곳에 둡니다 |
| 요청 글은 시트 칸에 | proposal.md 「요청」 절에 | 저장소 역사에 남고 PR과 함께 검토됩니다 |
| 훅이 커밋 · PR · 영상을 시트 행에 모음 | 수집기가 저장소를 읽어 시트에 비춤 | 훅이 빠뜨리거나 두 번 쓰는 일이 없어집니다 |
| 사람이 시트에서 상태를 바꿈 | 단계는 저장소 상태로 정해짐 | 시트와 실제가 어긋날 수 없습니다 |

### 검토할 때 볼 것

| 볼 것 | 어긋났을 때 말하는 법 |
|---|---|
| 「요청」 절이 다듬어지거나 요약됐습니다 | 「요청 절은 내 말 그대로 되돌려 줘. 해석은 그 아래 「해석한 의도」에」 |
| 해석을 보이지 않고 바로 구현을 시작합니다 | 「proposal 에 해석한 의도 · 범위 밖 · 확인할 것을 쓰고 멈춰. 이 규칙을 스킬에 넣어 줘」 |
| 「확인할 것」에 질문만 있고 기본값이 없습니다 | 「질문마다 네가 고른 기본값을 같이 적어 줘」 — 답하지 않아도 어떻게 진행될지 알 수 있어야 합니다 |
| change 문서가 메인 작업 트리에 생겼습니다 | 「작업 트리를 먼저 만들고 그 안에서 change 를 써」 — 실습에서는 Claude가 규칙을 넣을 때 스스로 이 순서로 바꿨습니다 |
| 개인 설정 파일(`.claude/settings.local.json`)이 커밋에 섞입니다 | 「settings.local.json 빼고 커밋해 줘」 — 실습에서는 Claude가 커밋 전에 먼저 알렸습니다 |
| 새로 깐 OpenSpec 스킬이 목록에 보이지 않습니다 | `/reload-skills`를 치거나 세션을 다시 시작합니다 |
| 받은 곳에 메일 주소가 적혔습니다 | 「받은 곳은 이름만 남겨 줘」 — proposal.md는 공개 저장소에 커밋됩니다 |
| 요청 하나에 저장소 두 곳의 일이 섞였습니다 | 「저장소마다 change 하나씩 나누고 서로의 이름을 record.md 에 적어 줘」 |
| change를 만들자마자 「다 됐다」고 알립니다 | 위치만 알리게 하고, 끝났다는 알림은 검수 요청(14장)으로 받습니다 |

## 확인 문제

<details class="answer" markdown="1">
<summary>OpenSpec을 설치할 때 사람이 플래그를 몰라도 되는 까닭은 무엇인가요?</summary>

Claude가 설치한 뒤 `openspec init --help`를 읽고, 저장소 상황에 맞춰 플래그를 골랐기 때문입니다. 실습에서는 `--tools claude`(Claude Code만) · `--scope project`(이 저장소 안에만) · `--language ko`(산출물 한국어)를 고르고, 고른 까닭과 새로 생긴 파일을 보고했습니다. 사람은 그 보고를 읽고 바꾸고 싶은 것만 말로 고쳐 달라고 하면 됩니다.
</details>

<details class="answer" markdown="1">
<summary>요청 번호를 따로 두지 않는 이유는 무엇인가요?</summary>

change 이름이 곧 요청의 이름이기 때문입니다. 번호를 따로 두면 번호와 change를 연결하는 표가 또 필요하고, 그 표가 실제와 어긋날 수 있습니다. change 보드의 key도 `<저장소 약칭>/<change 이름>`(예: `notes/note-trash`)입니다.
</details>

<details class="answer" markdown="1">
<summary>「요청」 절을 받은 말 그대로 두는 이유는 무엇인가요?</summary>

요청한 사람이 실제로 무엇을 원했는지가 나중에 판단의 기준이 되기 때문입니다. 다듬거나 요약하면 작업자의 해석이 원래 말인 것처럼 남습니다. 해석은 그 아래 「해석한 의도」 절에 따로 적어 둘을 구분합니다.
</details>

<details class="answer" markdown="1">
<summary>PO가 proposal에서 코드보다 먼저 읽는 곳은 어디인가요?</summary>

「요청」 원문 아래의 「해석한 의도」 · 「범위 밖」 · 「확인할 것」입니다. 해석한 의도에서는 말하지 않은 빈칸을 Claude가 어떻게 채웠는지(「~로 읽었습니다」)를, 범위 밖에서는 함께 기대한 것이 빠지지 않았는지를, 확인할 것에서는 답하지 않으면 그대로 진행되는 기본값을 봅니다. 실습에서는 범위 밖에 있던 고정 개수 상한을 PO가 말로 범위 안으로 옮겼습니다.
</details>

<details class="answer" markdown="1">
<summary>계획 검토를 기본으로 하지 않는 이유는 무엇인가요?</summary>

대부분의 요청은 구현해 보고 나서야 정확한 스펙과 설계를 쓸 수 있기 때문입니다. 먼저 쓴 문서는 구현하면서 자주 고치게 되고, 승인을 기다리는 동안 일이 멈춥니다. 그래서 여러 화면이나 데이터 구조에 걸치는 변경 중 되돌리기 어려운 것만 「계획 검토로 받아 줘」라고 말해 받습니다.
</details>

다음 [5장](worktrees.html)에서는 change마다 생긴 작업 트리에서 에이전트들에게 일을 나눠 맡깁니다.

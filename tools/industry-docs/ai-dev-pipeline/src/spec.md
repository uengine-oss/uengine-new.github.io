# 스펙 delta · design.md · archive

> change 폴더의 스펙 delta와 design.md는 Claude가 씁니다. 사람은 「구현에 맞춰 채워 줘」, 「계획 검토로 받아 줘」, 「검수 끝났어, 보관하고 합쳐 줘」라고 말하고, 만들어진 문서를 읽어 검토합니다. 요구 사항은 한국어 문장 안에 SHALL을 넣어 쓰고 시나리오는 WHEN/THEN으로 씁니다. design.md는 이 change의 결정 기록(ADR)입니다. 검수를 통과하면 archive가 delta를 메인 스펙에 합칩니다. 이 형식은 마지막 절에서 읽습니다.

## 무엇을 · 왜

코드는 "어떻게"를 담고, 스펙은 "외부에 무엇을 보장하는가"를 담습니다. 스펙은 다음에 이 기능을 고칠 사람이나 에이전트가 깨뜨리면 안 되는 계약입니다. 코드만 있으면 그 계약이 어디까지인지 알 수 없습니다.

유엔진 환경에서는 **시나리오 하나가 네 가지 결과물**이 됩니다.

| 결과물 | 시나리오가 들어가는 자리 |
|---|---|
| 시험 | 단위 · 통합 시험의 이름과 단계, Playwright 시험(6장) |
| 녹화 | 데모 영상 녹화 스크립트의 단계와 마크(11장) |
| 스펙 | `#### Scenario:`의 WHEN / THEN |
| 튜토리얼 | 「따라 하기」의 단계 |

그래서 시나리오는 처음부터 사람이 따라 할 수 있는 말로 씁니다. "노트를 지우고 정확히 30일이 된다 → 휴지통 목록에 그 노트가 없다"처럼 씁니다.

넷이 어긋나면 **실제 동작에서 더 먼 쪽**을 고칩니다. 기준은 실제 앱의 동작 > 시험 > 스펙 > 튜토리얼 순서입니다. 튜토리얼에 적힌 단계가 앱과 다르면 튜토리얼을 고치고, 스펙이 실제로 실행한 시험과 다르면 스펙을 고칩니다.

[OpenSpec](https://github.com/Fission-AI/OpenSpec)은 스펙을 저장소 안의 마크다운 파일로 관리하는 도구입니다. 스펙은 두 곳에 있습니다.

| 자리 | 담는 것 | 언제 바뀌나 |
|---|---|---|
| `openspec/specs/<기능>/spec.md` | 지금 시스템이 지키는 스펙(메인) | archive할 때 |
| `openspec/changes/<이름>/specs/<기능>/spec.md` | 이 change가 바꾸는 부분(delta) | 그 change의 작업 트리에서 |

delta로 쓰는 까닭은 두 가지입니다. 검토하는 사람은 바뀐 계약만 보면 됩니다. 그리고 여러 change가 같은 기능을 동시에 고쳐도, 메인 스펙은 Accept한 순서대로 하나씩 합쳐지므로 충돌이 적습니다.

스펙과 설계는 **구현에 맞춰 마무리하는 것**이 기본입니다. 까닭은 4장에서 설명한 것과 같습니다. 구현해 보기 전에 쓴 스펙은 거의 매번 고치게 됩니다. 계획 검토로 받은 요청만 구현 전에 써서 승인을 받고, 구현하면서 달라진 점은 그 자리에서 고칩니다.

스펙 문서를 사람이 처음부터 쓰지 않는 까닭도 여기에 있습니다. Claude는 `openspec instructions`가 알려 주는 틀과 `config.yaml`의 규칙, 그리고 방금 통과한 시험을 함께 읽고 씁니다. 사람은 그 결과가 원하는 계약과 같은지 확인하고, 다르면 말로 고쳐 달라고 합니다.

### 스펙 · 코드 · 시험을 잇는 지도

유엔진은 변경을 OpenSpec으로 관리하고, 스펙은 Spec Kit 양식으로 씁니다. 스펙의 각 요구를 구현한 코드(함수, 테이블)와 검증하는 시험(시나리오)에 연결해 온톨로지를 만듭니다. 이 연결을 단일 원천(SSOT)으로 삼아 구현하고 시험합니다.

- **요구과 코드를 서로 찾아볼 수 있습니다.** 요구에서 이를 구현한 코드와 확인할 시험을 찾습니다. 코드에서는 지켜야 할 요구을 찾습니다. 이를 바탕으로 코드를 고치기 전에 어떤 부분이 영향을 받을지 살핍니다.
- **사실과 추정을 나눕니다.** 코드나 시험에 명시된 근거와 AI의 추정을 구분해 표시합니다. 원본은 저장소의 스펙·코드·시험입니다. 저장소의 내용이 바뀌면 연결 정보를 다시 확인해 최신 상태로 바꿉니다.

이 연결 지도는 유엔진이 쓰는 판을 기준으로 설명했습니다.

## 따라 하기 ① 말로 시키기

아래는 4장과 같은 실습 저장소(notes-app, Claude Code 2.1.333, OpenSpec 2.3.0)에서 실제로 진행한 실습입니다. 화면 글은 줄여서 실었고, 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.

<ol class="steps" markdown="1">
<li markdown="block">**곧바로 구현하는 요청: 끝나면 구현에 맞춰 고칩니다.** 「지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘」(4장)를 받은 Claude는 CLAUDE.md의 규칙대로 change 문서를 먼저 쓰고 `openspec validate --strict`로 형식을 검사한 뒤 구현했습니다. 시험이 통과하자 스펙과 design.md를 실제 구현에 맞게 고쳤습니다.

```text
⏺ 8개 시험이 모두 통과했습니다. 이제 스펙과 design.md를 실제 구현에 맞추고 record.md를 씁니다.

⏺ Bash(cd …/.claude/worktrees/note-trash/openspec/changes/note-trash && python3 - <<'EOF' …)
  ⎿  Change 'note-trash' is valid
  …
  ⎿  Updated openspec/changes/note-trash/specs/note-trash/spec.md +14 -7
     …
      11 +#### Scenario: 없는 노트를 지우면 휴지통은 그대로다
      12 +- **WHEN** 없는 id로 지우기를 부른다
      13 +- **THEN** 지우기는 실패를 알린다
      14 +- **AND** 휴지통 목록은 바뀌지 않는다
     …
      27 -- **WHEN** 노트를 지우고 30일이 되기 직전에 되살린다
      28 -- **THEN** 노트가 노트 목록에 돌아온다
      33 +- **WHEN** 노트를 지우고 30일에서 1밀리초 모자라는 때에 휴지통을 보고 되살린다
      34 +- **THEN** 휴지통 목록에 그 노트가 있다
      35 +- **AND** 노트가 노트 목록에 돌아온다
```

계획 단계의 「30일이 되기 직전」이 구현 뒤에는 시험과 같은 경계(「1밀리초 모자라는 때」)가 됐고, 구현하며 정한 동작(없는 id를 지우면 실패하고 휴지통은 그대로)이 시나리오로 더해졌습니다. design.md에도 실제 API와 보관 기간 상수가 더해졌습니다. 사람은 이 일을 따로 시키지 않았습니다. 2장에서 CLAUDE.md에 넣은 규칙(「끝나면 스펙과 design.md를 실제 구현에 맞춰 채워」)을 따른 것입니다.
</li>
<li markdown="block">**계획 검토로 받은 요청: 스펙과 설계를 먼저 씁니다.** 4장에서 본 대로 「이건 계획 검토로 받아 줘 — 스펙과 설계를 먼저 쓰고 내 승인을 기다려」라고 말하면 Claude는 문서만 쓰고 멈춥니다.

```text
⏺ Bash(cd …/.claude/worktrees/add-note-tags/openspec/changes/add-note-tags && mkdir -p specs/note-tags && cat > proposal.md <<'EOF' …)
  ⎿  Change 'add-note-tags' is valid
  …
  ⎿  Created openspec/changes/add-note-tags/specs/note-tags/spec.md +98
     …
      39 +#### Scenario: 태그는 대소문자를 구분한다
      40 +- **GIVEN** 태그 'Work'가 붙은 노트가 있다
     … +58 lines (ctrl+o to expand)

⏺ 스펙과 설계를 써 두었고, 말씀대로 코드는 아직 고치지 않았습니다. 승인을 기다립니다.
  …
  스펙에는 이 동작들이 Requirement 6개와 Scenario 14개로 들어 있습니다. 시험은 NT-U-03부터 번호를 붙일 계획입니다.

  특히 판단이 필요한 곳은 세 가지입니다.
  1. 대소문자를 구분할지
  2. 잘못된 태그를 예외로 거절할지, 조용히 무시할지
  3. 노트를 만들 때(create) 태그를 함께 넘기는 기능을 이번에 뺄지
```

먼저 쓴 스펙을 읽을 때는 Claude가 스스로 정한 부분을 찾아봅니다. 이 보고는 그 부분을 「판단이 필요한 곳」으로 따로 뽑아 주었습니다.
</li>
<li markdown="block">**고칠 점과 승인을 말로 전합니다.**

```text
대소문자는 무시해 줘(Work 와 work 는 같은 태그). 나머지는 승인 — 진행해
```

Claude는 스펙을 고친 뒤 구현했습니다. 시나리오 「태그는 대소문자를 구분한다」는 이렇게 바뀌었습니다.

```markdown
#### Scenario: 대소문자만 다른 태그는 같은 태그다
- **GIVEN** 태그 'Work'가 붙은 노트가 있다
- **WHEN** 사용자가 그 노트에 태그 'work'를 붙인다
- **THEN** 돌려받은 노트의 `tags`는 처음 표기 그대로 `['Work']`이다
```

구현하면서 새로 정한 것도 스펙에 넣고, 무엇을 넣었는지 보고했습니다.

```text
  구현하면서 정해 스펙에 적은 것 두 가지:
  - 태그가 잘못됐는지를 노트가 있는지보다 먼저 확인합니다. 그래서 없는 노트에 빈 태그를 붙이면 null이 아니라 TypeError가
    납니다.
  - removeTag는 문자열이 아닌 태그를 받아도 오류를 내지 않고 false를 돌려줍니다.
```

계획 검토로 받았어도 스펙은 구현하면서 달라집니다. 달라진 점은 검수 요청(record.md)에 「이것이 의도에 맞는지 확인해 주세요」로 남습니다.
</li>
<li markdown="block">**검수가 끝나면 보관하고 합치게 합니다.**

```text
note-trash 검수 끝났어. 보관(archive)하고 main 에 합쳐 줘
```

Claude는 OpenSpec의 보관 스킬(`openspec-archive-change`)을 불러 delta를 메인 스펙으로 옮기고, change 폴더를 `archive/` 아래로 옮겼습니다. 그 과정에서 함정 하나를 만나 스스로 풀었습니다. 새 기능을 처음 만드는 delta에 `## Purpose` 절이 없어서 메인 스펙의 Purpose가 자리표시(`TBD`)로 남았고, `--strict` 검사가 실패했습니다.

```text
⏺ 델타가 ADDED만 담은 새 capability note-trash라 보관하면 메인 스펙이 새로 생깁니다. delta에 ## Purpose 절이 없어서 메인
  스펙의 Purpose는 TBD로 남고, …
  …
     ✗ spec/note-trash
       ⚠ [WARNING] overview: Purpose section is still a placeholder rather than a Purpose anyone wrote …

⏺ 일반 validate는 통과했지만 --strict에서 TBD Purpose 때문에 실패하므로, proposal의 Capabilities 절 문장을 메인 스펙
  Purpose에 옮겨 채웠습니다.
  …
     ✗ spec/note-trash
       ⚠ [WARNING] overview: Purpose section is too brief (less than 50 characters)
  …
     ✓ spec/note-trash
```

처음 채운 문장은 너무 짧아 검사에서 다시 걸렸고, Claude는 proposal의 Why 절과 Capabilities 절을 합쳐 다시 채웠습니다. 작업을 마친 뒤 이렇게 보고했습니다.

```text
⏺ note-trash를 보관하고 main에 합쳤습니다(병합 커밋 f3d923c). 합친 뒤 main에서 시험 8개가 모두 통과했고, openspec
  validate --specs --strict도 통과했습니다. …

  Archive Complete

  Change: note-trash
  Schema: spec-driven
  Archived to: openspec/changes/archive/2026-12-06-note-trash/
  Specs: ✓ 메인 스펙에 반영. openspec/specs/note-trash/spec.md가 새로 생겼습니다(Requirement 3개, Scenario 6개). …

  보관 중에 한 가지를 직접 채웠습니다. …

  ▎ 실수로 지운 노트를 되찾을 수 있도록, 지운 노트를 30일 동안 휴지통에 보관하고 휴지통 목록 조회와 되살리기를
  ▎ 제공합니다.

  표현을 바꾸고 싶으시면 말씀해 주세요.
```

사람에게 묻지 않고 내린 판단(Purpose 문장)은 보고에 그대로 보여 주고, 바꾸고 싶으면 말로 고치게 합니다.
</li>
<li markdown="block">**다음 change를 합칠 때도 스펙을 맞추게 합니다.** 이어서 「add-note-tags 는 main 을 합쳐서 충돌을 풀어 줘. 지웠다 되살려도 태그가 남게」라고 하자, Claude는 태그 스펙에 「지웠다 되살린 노트는 태그를 그대로 가진다」 요구 사항과 시나리오 다섯 개를 더했습니다. 이미 보관된 `note-trash` 스펙은 바꾸지 않았습니다. 보관된 기능과 맞물리는 동작은 새 change의 delta에 씁니다.
</li>
<li markdown="block">**우리 환경에서 덧붙이는 말.** 유엔진 제품 저장소에서는 규칙이 더 많아서, 시험이 통과한 뒤 이렇게 말하기도 합니다.

```text
<change 이름> change 문서를 채워 줘. openspec/config.yaml 규칙을 먼저 다시 읽어.
- proposal.md: 「요청」 절은 그대로, Why · What Changes · Impact 를 실제로 바꾼 대로.
- specs/<기능>/spec.md: 바뀐 요구 사항은 MODIFIED 로 통째로, 새 것은 ADDED 로. 시나리오는 이번에 통과한 시험에서.
- design.md: ADR — 클래스 · 시퀀스 그림(실패 갈래 포함), 배포는 바뀌지 않았으면 한 줄, 결정 표에 고르지 않은 안.
- tasks.md 는 한 것에 체크, record.md 에 한 일 · 시험 결과 · 맡긴 판단.
```

design.md의 Mermaid 그림은 글자 하나만 틀려도 대시보드나 GitHub에서 그려지지 않습니다. 그래서 「커밋 전에 design.md 그림을 모두 그려 봐」라고 시키면, Claude는 블록마다 헤드리스 브라우저에서 실제 Mermaid(v11)로 그려 보는 검사 도구를 돌립니다. 이 도구도 말로 만들게 한 것입니다. 앞선 실습 회차에서 돌린 결과입니다.

```text
$ node ~/.claude/tools/lite/check_mermaid.mjs --png out/mermaid openspec/changes/add-trash-bin/design.md
OK   ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin/design.md#1 (line 20) class → ~/course-lab/out/mermaid/design-1.png
OK   ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin/design.md#2 (line 44) sequence → ~/course-lab/out/mermaid/design-2.png
2/2 ok
```
</li>
</ol>

## 따라 하기 ② 화면에서 — 소프트웨어 공장의 문서 탭

소프트웨어 공장에서 카드를 열면 「문서」 탭에서 그 change의 proposal · 스펙 delta · design.md를 읽을 수 있습니다. design.md의 Mermaid 그림도 그려서 보여 줍니다. 계획 검토로 받은 change라면 문서마다 담당 역할을 맡은 사람이 이 화면에서 승인합니다([13장](plan-review.html)). 보드 자체는 [12장](change-board.html)에서 다룹니다.

![문서 탭에서 design.md를 그린 모습 — Mermaid 구조 그림](img/cb-detail-design.webp)

### 스펙 화면의 관계도

문서 탭에서는 change 하나의 문서를, 「스펙」 화면에서는 메인 스펙 전체를 봅니다. 「스펙」을 누르면 저장소가 가운데 있는 관계도가 먼저 나옵니다. 글로 훑고 싶으면 「목록」으로 바꿉니다.

이 화면에서 다음을 판단합니다.

- **무엇을 함께 살펴야 하나요?** 기능을 고치기 전에 연결된 피처 · 테이블 · 코드를 봅니다.
- **무엇을 테스트해야 하나요?** 각 유저 스토리에 연결된 테스트를 보고, 찾지 못한 곳을 확인합니다.
- **이 연결을 믿어도 되나요?** 기록된 근거인지 AI의 추정인지 선 모양으로 구분합니다.

관계도는 살펴볼 곳을 좁혀 줄 뿐, 여기 없다고 영향받지 않는다는 뜻은 아닙니다. 스펙과 코드에 적히지 않은 연결은 보이지 않습니다.

펼치고 옮기는 방법은 다음과 같습니다.

1. 에픽을 누릅니다. 그 에픽의 피처가 바로 옆에 펼쳐집니다.
2. 피처를 누릅니다. 「유저 스토리」 · 「이어진 피처」 · 「사용하는 테이블」 · 「구현한 코드」 · 「테스트」 갈래가 나옵니다.
3. 갈래를 누릅니다. 누른 갈래는 제자리에 있고, 카드가 바로 옆에 위아래로 고르게 펼쳐집니다. 다른 갈래는 위아래로 비켜납니다. 다시 누르면 접힙니다.
4. 빈 곳을 잡고 끌어 그림을 옮깁니다. 그림 위에서 휠을 굴리면 가리킨 곳을 중심으로 확대 · 축소됩니다.
5. 「전체 화면」을 누르면 그림과 오른쪽 설명이 화면을 채웁니다. 「전체 화면 끝내기」나 Esc를 누르면 보던 자리로 돌아옵니다.

![피처 하나의 관계도를 전체 화면으로 본 모습 — 왼쪽에 이어진 피처와 테이블, 오른쪽에 유저 스토리(지어낸 예시 데이터)](img/spec-map-full.webp)

| 이럴 때 | 누를 것 |
|---|---|
| 펼친 카드가 화면 밖에 있을 때 | 「펼친 5개 보기」 같은 안내 단추. 그쪽으로 이동합니다 |
| 잘못 펼쳤을 때 | 「한 단계 되돌리기」 |
| 너무 많이 펼쳤을 때 | 「처음 그림으로」 |
| 전체를 보고 싶을 때 | 「전체 맞추기」 |
| 테스트만 감추고 싶을 때 | 위쪽의 「테스트」 칩. 유저 스토리 · 코드 · 테이블도 같은 방법으로 감춥니다 |

선의 모양은 근거의 종류를 나타냅니다. 초록 실선은 「적힌 근거」, 파란 파선은 「change만 같음」, 주황 점선은 「AI 추정」입니다. 「AI 추정」은 틀릴 수 있으니 코드를 열어 확인하세요.

휴대폰에서는 한 손가락으로 옮기고 두 손가락으로 확대 · 축소합니다. 실제 트랙패드와 아이폰에서는 아직 확인하지 않았습니다. 이 관계도는 유엔진이 쓰는 버전에 있으며, 공개 설치판에는 아직 없습니다(2027년 1월 1일 기준).

## 따라 하기 ③ 만들어진 것 읽기

Claude가 만든 문서는 이렇게 생겼고, 검토할 때는 아래 내용을 봅니다. 고칠 곳이 보이면 파일을 직접 고치지 말고 말로 고쳐 달라고 합니다.

### 파일의 모양

실습에서 `note-trash`를 보관하고, `add-note-tags`에 main을 합친 뒤의 작업 트리 모습입니다.

```text
openspec/
├── config.yaml
├── specs/                                지금 시스템이 지키는 스펙(메인)
│   └── note-trash/
│       └── spec.md                       archive가 delta로 만든 메인 스펙
└── changes/
    ├── add-note-tags/                    열린 change 하나 = 요청 하나
    │   ├── proposal.md                   요청 · Why · What Changes · Capabilities · Impact
    │   ├── specs/note-tags/spec.md       delta — ADDED · MODIFIED · REMOVED · RENAMED
    │   ├── design.md                     ADR — 결정 · 까닭 · 위험
    │   ├── tasks.md                      체크 목록
    │   └── record.md                     한 일 · 시험 · 검수 요청
    └── archive/
        └── 2026-12-06-note-trash/        검수를 통과한 뒤 옮겨진 자리
```

### 스펙 delta

실습에서 Claude가 쓴 `note-trash`의 delta 일부입니다(검토 반영 뒤).

```markdown
## ADDED Requirements

### Requirement: 지운 노트는 휴지통으로 옮긴다
노트를 지우면 시스템은 그 노트를 노트 목록에서 빼고, 지운 시각과 함께 휴지통에 보관해야 SHALL 합니다.

#### Scenario: 지운 노트가 휴지통에 보인다
- **WHEN** 노트 하나를 만들고 지운다
- **THEN** 지우기는 성공을 알리고 노트 목록은 비어 있다
- **AND** 휴지통 목록에 그 노트가 id · 제목 · 본문 · 지운 시각과 함께 보인다

#### Scenario: 없는 노트를 지우면 휴지통은 그대로다
- **GIVEN** 휴지통에 지운 노트가 하나 있다
- **WHEN** 없는 id로 지우기를 부른다
- **THEN** 지우기는 실패를 알린다
- **AND** 휴지통 목록은 바뀌지 않는다

### Requirement: 30일이 되면 휴지통에서 영구 삭제한다
지운 시각부터 30일이 된 노트는 휴지통 목록에 나오지 않고 되살릴 수 없어야 MUST 합니다. 30일이 되기 전까지는 되살릴 수 있습니다.

#### Scenario: 30일 안에는 되살릴 수 있다
- **WHEN** 노트를 지우고 30일이 되기 1밀리초 전에 휴지통을 보고 되살린다
- **THEN** 휴지통 목록에 그 노트가 있다
- **AND** 노트가 노트 목록에 돌아온다
```

| 줄 | 문법 | 검토할 때 볼 것 |
|---|---|---|
| `## ADDED Requirements` | delta 머리 — 아래 표 | 새 것인지, 바뀐 것인지 맞게 골랐는가 |
| `### Requirement: <이름>` | 요구 사항 하나. 이름이 메인 스펙에서 찾는 열쇠입니다 | 화면 이름이 아니라 동작의 이름인가 |
| 본문 | 한국어 문장 안에 SHALL(꼭) 또는 MUST(반드시) | 구현 요약이 아니라 밖에서 보이는 약속인가 |
| `#### Scenario: <이름>` | 요구 사항마다 하나 이상 — `--strict`가 확인합니다 | 경계 · 실패 갈래가 있는가 |
| `- **GIVEN** / **WHEN** / **THEN** / **AND**` | 전제 · 행동 · 결과 | 결과가 관찰 가능한 동작으로 표현돼 있는가(목록 · 반환값 · 오류) |

구조 제목과 SHALL/MUST를 영어로 두는 것은 `openspec init --language ko`가 만든 config.yaml의 규칙입니다. 검사 도구가 이 낱말을 찾기 때문입니다.

| delta 머리 | archive할 때 메인 스펙에서 일어나는 일 |
|---|---|
| `## ADDED Requirements` | 새 요구 사항을 더합니다. 기능 자체가 새것이면 메인 스펙 파일이 새로 생깁니다 |
| `## MODIFIED Requirements` | 이름이 같은 요구 사항을 이 글로 **통째로** 바꿉니다 |
| `## REMOVED Requirements` | 그 요구 사항을 지웁니다 |
| `## RENAMED Requirements` | 이름만 바꿉니다 |

실습의 두 change는 모두 새 기능이라 `ADDED`만 썼습니다(proposal의 「Modified Capabilities」가 「없음」). 메인 스펙에 이미 있는 요구 사항을 바꾸면 `MODIFIED`에 머리부터 시나리오까지 통째로 써야 합니다. 바뀐 문장만 쓰면 archive 뒤 나머지 시나리오가 사라집니다. 앞선 실습 회차에서는 메인 스펙에 「노트를 지운다」가 이미 있어서 이렇게 썼습니다.

```markdown
## MODIFIED Requirements

### Requirement: 노트를 지운다

시스템은 사용자가 지운 노트를 목록에서 없애되, 바로 지우지 않고 휴지통에 30일 동안 두어야 한다(SHALL).

#### Scenario: 지운 노트는 휴지통으로

- **WHEN** 사용자가 「회의 메모」를 지운다
- **THEN** 목록에 「회의 메모」가 보이지 않는다
- **AND** 휴지통에 「회의 메모」가 보인다
```

오류 계약(403 · 404 · 409 · 429와 사람에게 보이는 문구)도 시나리오로 들어가 있는지 봅니다. 지연 · 비용 같은 측정값은 `## 성능 · 비용 제약` 같은 짧은 절에 들어갑니다.

### 쓰는 규칙 — config.yaml

규칙의 원본은 저장소의 `openspec/config.yaml`입니다. Claude는 change 문서를 쓸 때마다 이 파일의 `context`와 `rules`를 받습니다. 실습 저장소에는 언어 규칙만 있었고, 유엔진 저장소에는 이런 규칙을 더해 둡니다. 규칙을 더할 때도 「openspec/config.yaml 에 이 규칙을 넣어 줘」라고 말합니다.

```yaml
# openspec/config.yaml (일부)
context: |
  모든 OpenSpec 산출물은 한국어로 쓴다. 구현 요약이 아니라 밖에 보장하는 계약을 쓴다.
  요청 하나 = change 하나. proposal.md 맨 앞 「## 요청」 절은 받은 말 그대로 두고 고치지 않는다.
  design.md 는 이 change 의 ADR 이다 — Mermaid 클래스 · 시퀀스 그림 필수, 배포가 바뀌면 배포 그림.
rules:
  specs:
    - "Requirement 본문은 한국어 문장 안에 SHALL 을 넣어 쓴다"
    - "함수명 · 클래스명 · 모듈 경로 · 라인 번호를 쓰지 않는다. 관찰 가능한 입력 · 출력 · 상태 · 오류만 쓴다"
    - "원문으로 두는 것: Requirement/Scenario 접두어, API 경로, HTTP method, 필드명, 이벤트명, enum 값, 설정 키, 환경변수, 시험 ID"
    - "폴더 이름은 <서비스>_<기능> 또는 <기능> (lowercase kebab). ui · page · component · frontend 를 넣지 않는다"
```

폴더 이름에 화면 이름을 넣지 않는 이유는 화면이 바뀌어도 기능은 남기 때문입니다. 화면에서 시작한 변경도 그 화면이 사용하는 기능의 이름으로 씁니다. 실습의 `note-trash` · `note-tags`도 기능 이름입니다.

### design.md = 이 change의 ADR

ADR(Architecture Decision Record)은 "무엇을 왜 그렇게 정했는가"를 남기는 짧은 문서입니다. 유엔진은 ADR을 따로 모으지 않고 **그 change의 design.md**로 씁니다. 결정이 그 결정을 구현한 코드와 같은 PR에 있고, 같은 검수 과정에서 함께 승인되기 때문입니다. 계획 검토 change라면 아키텍트가 이 문서를 승인합니다(13장). 실습에서 Claude가 쓴 `note-trash`의 design.md 일부입니다.

```markdown
## Context

`createStore()`는 노트를 클로저 안의 `Map`에 메모리로만 보관합니다(배경은 proposal.md의 Why 참고). DB · 타이머가 없으므로 "30일 뒤 삭제"를 백그라운드 작업으로 돌릴 수 없습니다. …

## Goals / Non-Goals

**Goals:** 휴지통 보관 · 목록 · 되살리기와 30일 만료를 시험으로 확인할 수 있게 합니다.

**Non-Goals:** 휴지통 비우기, 휴지통에서 바로 영구 삭제하기, 보관 기간 설정은 하지 않습니다.

## Decisions

- **휴지통은 저장소 안의 두 번째 `Map`:** 노트 `Map`과 따로 `trash` `Map`(id → `{ id, title, body, deletedAt }`)을 둡니다. 노트에 `deletedAt` 플래그를 다는 방식과 달리 `list()`를 고칠 필요가 없고, 되살린 노트에 군더더기 필드가 남지 않습니다.
- **만료 정리는 읽을 때 합니다(lazy):** `listTrash()`와 `restore()`가 불릴 때마다 `purgeExpired()`로 만료 항목을 먼저 지웁니다. 타이머는 프로세스를 붙잡고 시험을 실제 시간에 묶으므로 쓰지 않았습니다.
- **시각 주입:** `createStore({ now })`로 현재 시각(ms)을 돌려주는 함수를 바꿔 끼울 수 있습니다. … 시험은 가짜 시계로 30일 경계를 확인합니다(NT-U-06 · NT-U-07).

## Risks / Trade-offs

- [만료된 항목이 다음 `listTrash()`/`restore()` 호출 전까지 메모리에 남음] → 메모리 저장소라 영향이 작고, 밖에서 보이는 결과는 항상 정리한 뒤의 상태입니다.
```

| 절 | 담는 것 | 검토할 때 볼 것 |
|---|---|---|
| Context | 지금 구조와 제약 | 설계를 묶는 제약(여기서는 "DB · 타이머가 없음")이 적혀 있는가 |
| Goals / Non-Goals | 하는 것과 하지 않는 것 | 요청에 없던 일을 슬쩍 하거나, 요청한 일을 빠뜨리지 않았는가 |
| Decisions | 고른 것 · 까닭 · 고르지 않은 안 | 고르지 않은 안이 적혀 있는가 |
| Risks / Trade-offs | 남는 위험과 받아들인 까닭 | 위험마다 받아들인 까닭이 있는가 |
| 그림(유엔진 규칙) | 구조(클래스) · 흐름(시퀀스, 실패 갈래 `alt` 포함) · 배포(바뀔 때만) | 그림이 결정과 같은 말을 하는가 |
| 맡긴 판단(유엔진 규칙) | 사람에게 묻지 않고 정한 것(9장) | 사람이 확인해야 할 것이 숨어 있지 않은가 |

스펙과 달리 design.md에는 클래스 이름과 함수 이름이 나옵니다. 스펙은 외부에 보장하는 계약이고, 설계는 내부를 어떻게 구성했는지에 대한 기록이기 때문입니다.

실습의 design.md에는 그림이 없습니다. 실습 저장소의 config.yaml에 그림 규칙이 없었기 때문입니다. 그림이 필요하면 「openspec/config.yaml 에 design.md 는 Mermaid 클래스 · 시퀀스 그림 필수라는 규칙을 넣어 줘」라고 말해 규칙을 넣습니다. 앞선 실습 회차에서는 이 규칙을 넣어 두었고, 같은 휴지통 요청에 대해 이런 그림이 나왔습니다.

````markdown
### 구조

```mermaid
classDiagram
  class NoteStore {
    +create(title, body) Note
    +list() Note[]
    +trash() Note[]
    +remove(id) bool
    +restore(id) bool
    +purge() int
  }
  class Note {
    +id: string
    +title: string
    +deletedAt: number?
  }
  class PurgeJob {
    +runDaily()
  }
  NoteStore "1" --> "*" Note : 보관한다
  PurgeJob ..> NoteStore : 30일 지난 것 비우기
```

### 지우기 · 되살리기 · 비우기 흐름

```mermaid
sequenceDiagram
  actor U as 사용자
  participant S as NoteStore
  participant J as PurgeJob
  U->>S: remove(id)
  S-->>U: true — deletedAt 에 지운 시각
  U->>S: restore(id)
  alt 휴지통에 있음
    S-->>U: true — deletedAt 비움, 목록에 다시 보임
  else 이미 목록에 있음 · 없는 노트
    S-->>U: false — 아무것도 바꾸지 않음
  end
  J->>S: purge() (하루 한 번)
  S-->>J: 지운 지 30일이 지난 노트 수
```

배포 그림: 배포 변화 없음(같은 프로세스 안의 저장소만 바뀜).
````

<img src="img/lab-design-class.webp" alt="design.md의 구조 그림 — NoteStore · Note · PurgeJob" style="max-width:300px;margin:0 auto">

![design.md의 흐름 그림 — 지우기 · 되살리기(실패 갈래 포함) · 하루 한 번 비우기](img/lab-design-seq.webp)

두 회차의 설계를 견줘 보면 결정 표를 읽는 까닭이 보입니다. 앞선 회차는 노트에 `deletedAt`을 두고 하루 한 번 비웠고, 이번 회차는 휴지통을 두 번째 `Map`으로 따로 두고 읽을 때 비웠습니다. 이번 design.md의 Decisions에는 앞선 회차의 방식(노트에 `deletedAt` 플래그를 다는 방식)과 견주어 왜 다르게 골랐는지 적혀 있습니다. 같은 요청이라도 실행마다 설계가 달라질 수 있으니, 검토할 때는 무엇을 골랐는지와 함께 무엇을 고르지 않았는지를 봅니다.

### tasks.md

```markdown
## 1. 휴지통 구현

- [x] 1.1 `createStore({ now })` 옵션과 휴지통 `Map`을 두고 `remove()`가 노트를 휴지통으로 옮기게 한다 — 확인: 기존 NT-U-01 · NT-U-02와 새 시험(지운 노트가 휴지통에 보임) 통과
- [x] 1.2 `listTrash()` · `restore(id)`와 30일 만료 정리를 넣는다 — 확인: 되살리기 · 없는 id · 30일 직전 · 정확히 30일 시험 통과
- [x] 1.3 `npm test` 전체 통과
```

일마다 「확인:」 조건이 붙어 있는지 봅니다. 체크 표시는 소프트웨어 공장의 진행 막대가 됩니다(12장). 합치는 일처럼 중간에 생긴 일도 묶음으로 더해집니다. `add-note-tags`의 tasks.md에는 main을 합친 뒤 「5. 휴지통과 태그」 묶음이 더해졌습니다.

### record.md

```markdown
# 기록: note-trash

## 2026-12-06

- 작업 트리 `.claude/worktrees/note-trash`(브랜치 `note-trash`)에서 진행했습니다.
- proposal · design · spec · tasks를 먼저 쓰고 `openspec validate note-trash --strict`로 확인했습니다.
- `src/notes.js`에 휴지통(`remove` 변경, `listTrash`, `restore`, 30일 만료, `now` 주입)을 구현했습니다.
- 시험 NT-U-03 ~ NT-U-08을 추가했고, `npm test` 결과 8개 모두 통과했습니다.
- 구현을 마친 뒤 spec과 design.md를 실제 구현에 맞게 고쳤습니다.

- 합치기 전 검토(새 에이전트)에서 나온 지적을 반영했습니다. …

검수 요청: note-trash 구현 · 시험 · 스펙 정리를 마쳤습니다. 검수 부탁드립니다.
```

record.md는 OpenSpec의 문서가 아니라 「요청은 change로 받아」 규칙에서 더한 파일입니다. 한 일 · 시험 수 · 검토 반영 · 검수 요청이 있는지 봅니다. 실습에서는 Claude가 마지막 줄의 꼴(`검수 요청: …`)을 정했습니다. 유엔진 환경에서는 검수 요청 도구가 `- 검수 요청 · <시각>` 줄을 쓰고, 소프트웨어 공장이 그 줄을 보고 「검수 대기」로 옮깁니다(14장).

### archive 결과

archive가 만든 메인 스펙의 앞부분입니다.

```markdown
# note-trash Specification

## Purpose
실수로 지운 노트를 되찾을 수 있도록, 지운 노트를 30일 동안 휴지통에 보관하고 휴지통 목록 조회와 되살리기를 제공합니다.

## Requirements

### Requirement: 지운 노트는 휴지통으로 옮긴다
노트를 지우면 시스템은 그 노트를 노트 목록에서 빼고, 지운 시각과 함께 휴지통에 보관해야 SHALL 합니다.
…
```

| 바뀐 곳 | 읽는 법 |
|---|---|
| `## Purpose` | 이 기능이 왜 있는지 한 문장. delta의 `## Purpose`는 기능을 처음 만들 때만 읽히므로, 없으면 `TBD`로 남습니다 |
| `## Requirements` | delta의 `ADDED`가 이 아래로 들어갑니다. `MODIFIED`는 같은 이름을 바꾸고 `REMOVED`는 지웁니다 |
| `changes/archive/2026-12-06-note-trash/` | change 폴더는 이름에 날짜가 붙어 옮겨집니다. 요청 · 설계 · 기록은 여기 그대로 남습니다 |

`add-note-tags`의 delta에는 처음부터 `## Purpose` 절이 있었습니다. 새 기능을 만드는 change라면 delta에 Purpose를 넣어 두게 하면 archive 때 이 함정을 피할 수 있습니다.

명령을 직접 돌려도 됩니다(`openspec archive <이름> --yes`). 앞선 실습 회차에서 `MODIFIED`가 있던 change를 보관했을 때는 이렇게 출력됐습니다. 유엔진에서는 PO가 소프트웨어 공장에서 Accept를 누르면 수집기가 이 일을 합니다(14장).

```text
$ openspec archive add-trash-bin --yes
Task status: ✓ Complete

Specs to update:
  notes: update
Applying changes to openspec/specs/notes/spec.md:
  + 2 added
  ~ 1 modified
Totals: + 2, ~ 1, - 0, → 0
Specs updated successfully.
Change 'add-trash-bin' archived as '2026-12-06-add-trash-bin'.
```

### 증거 폴더

시험 출력과 화면 사진을 오래 남겨야 하는 기능이라면 메인 스펙 옆 `e2e/README.md`에 실행 명령과 「시나리오 ↔ 시험 ↔ 증거」 표를 두게 합니다. 사람 이름 · 메일 · 키가 보이는 사진은 넣지 않습니다. 이번 change의 시험 결과 요약은 record.md에 적습니다.

```markdown
| 스펙 시나리오 | 시험 | 증거 |
|---|---|---|
| 지운 노트는 휴지통으로 | TR-U-01 · F-TR-01 | `results/trash.txt`, `results/F-TR-01-390-dark.png` |
| 30일 경계 | TR-U-03 | `results/trash.txt` |
```

### 검토할 때 볼 것

| 볼 것 | 어긋났을 때 |
|---|---|
| 스펙의 말과 구현의 경계가 같은가(「지나면」 · 「되면」) | 실습에서는 독립 검토(8장)가 짚었고, 「표현도 맞춰 줘」 한 마디로 Requirement · Scenario 제목 · proposal · tasks · 시험 이름이 함께 맞춰졌습니다 |
| `MODIFIED`에 바뀐 문장만 썼는가 | 「바뀐 요구 사항을 머리부터 시나리오까지 통째로 써 줘」 |
| 요구 사항의 제목을 조금 바꿨는가 | 메인 스펙에서 같은 요구 사항을 찾지 못합니다. 이름을 바꿀 때는 `RENAMED`를 쓰게 합니다 |
| 새 기능의 delta에 `## Purpose`가 있는가 | 없으면 archive 뒤 `TBD`로 남아 `--strict`가 실패합니다. 이때는 도구 안내대로 메인 스펙의 Purpose를 채웁니다 |
| design.md에 그림이 없거나 블록이 깨졌는가 | 커밋 전에 검사 도구로 모든 블록을 그려 보게 합니다 |
| 배포 그림이 습관처럼 들어갔는가 | 배포가 바뀔 때만 그리고, 아니면 「배포 변화 없음」 한 줄만 쓰게 합니다 |
| 작업 트리에서 메인 스펙(`openspec/specs/`)을 고쳤는가 | 메인 스펙은 archive로만 바꿉니다. 고칠 것은 delta에 씁니다 |
| 검수 전에 archive했는가 | change가 보드에서 「종료」처럼 보입니다. archive는 Accept 뒤에만 합니다(14장) |

## 확인 문제

<details class="answer" markdown="1">
<summary>스펙에 함수 이름이나 파일 경로를 쓰지 않는 이유는 무엇인가요? design.md에는 왜 써도 되나요?</summary>

함수 이름과 파일 경로는 리팩터링할 때마다 바뀌므로, 이를 적은 스펙은 동작이 그대로여도 틀린 문서가 됩니다. 스펙은 밖에서 관찰할 수 있는 입력 · 출력 · 상태 · 오류로 쓴 계약입니다. design.md는 그 change에서 내부를 어떻게 구성했는지에 대한 기록이므로 클래스와 함수 이름을 씁니다. archive된 뒤에도 그때의 결정으로 남습니다.
</details>

<details class="answer" markdown="1">
<summary>스펙을 메인 스펙에 바로 쓰지 않고 change의 delta로 쓰는 이유는 무엇인가요?</summary>

검토하는 사람이 바뀐 계약만 볼 수 있고, 여러 change가 같은 기능을 동시에 고쳐도 메인 스펙은 Accept한 순서대로 하나씩 합쳐지기 때문입니다. 아직 검수를 통과하지 않은 동작이 메인 스펙에 먼저 들어가는 일도 막습니다.
</details>

<details class="answer" markdown="1">
<summary>새 기능을 archive했더니 `--strict` 검사가 실패했습니다. 무엇을 먼저 보나요?</summary>

메인 스펙의 `## Purpose`가 `TBD` 자리표시로 남았는지 봅니다. delta의 `## Purpose`는 기능을 처음 만들 때만 읽히므로, delta에 없으면 메인 스펙에 자리표시가 남습니다. 실습에서는 Claude가 proposal의 Why 절과 Capabilities 절을 합쳐 Purpose를 채웠고, 너무 짧다는 경고가 나오자 다시 고쳤습니다. 다음 change부터는 새 기능의 delta에 Purpose를 넣게 합니다.
</details>

<details class="answer" markdown="1">
<summary>튜토리얼의 단계와 스펙의 시나리오, 시험이 서로 어긋나면 어느 쪽을 고치나요?</summary>

실제 동작에서 더 먼 쪽을 고칩니다. 기준은 실제 앱의 동작 > 시험 > 스펙 > 튜토리얼 순서입니다. 단, 실제 동작이 사용자가 원한 것과 다르다면 그것은 결함이므로 코드를 고치고, 고친 동작에 맞춰 시험 · 스펙 · 튜토리얼을 다시 맞춥니다.
</details>

다음 [8장](review.html)에서는 병합 전에 새 문맥의 에이전트에게 검토를 맡깁니다.

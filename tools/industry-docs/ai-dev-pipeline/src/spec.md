# 스펙 delta · design.md · archive

> 시험으로 확인한 동작을 그 change 폴더의 스펙 delta(ADDED · MODIFIED Requirements)로 씁니다. 요구 사항은 한국어 문장 안에 SHALL을 넣어 쓰고, 시나리오는 WHEN/THEN으로 씁니다. 같은 폴더의 design.md는 이 change의 ADR입니다. Mermaid 클래스 · 시퀀스 그림과 결정 · 근거 · 위험을 담습니다. 기본적으로 구현한 뒤에 쓰고, 계획 검토를 고른 요청이면 구현 전에 씁니다. 검수를 통과하면 archive가 delta를 메인 스펙에 합칩니다.

## 무엇을 · 왜

코드는 "어떻게"를 담고, 스펙은 "외부에 무엇을 보장하는가"를 담습니다. 스펙은 다음에 이 기능을 고칠 사람이나 에이전트가 깨뜨리면 안 되는 계약입니다. 코드만 있으면 그 계약이 어디까지인지 알 수 없습니다.

유엔진 환경에서는 **시나리오 하나가 네 가지 결과물**이 됩니다.

| 결과물 | 시나리오가 들어가는 자리 |
|---|---|
| 시험 | 통합 시험의 단계, Playwright 시험(5장) |
| 녹화 | 데모 영상 녹화 스크립트의 단계와 마크(10장) |
| 스펙 | `#### Scenario:`의 WHEN / THEN |
| 튜토리얼 | 「따라 하기」의 단계 |

그래서 시나리오는 처음부터 사람이 화면에서 따라 할 수 있는 말로 씁니다. "사용자가 휴지통에서 「회의 메모」를 되살린다 → 목록에 다시 보인다"처럼 씁니다.

넷이 어긋나면 **실제 동작에서 더 먼 쪽**을 고칩니다. 기준은 실제 앱의 동작 > 시험 > 스펙 > 튜토리얼 순서입니다. 튜토리얼에 적힌 단계가 앱과 다르면 튜토리얼을 고치고, 스펙이 실제로 실행한 시험과 다르면 스펙을 고칩니다.

[OpenSpec](https://github.com/Fission-AI/OpenSpec)은 스펙을 저장소 안의 마크다운 파일로 관리하는 도구입니다. 스펙은 두 곳에 있습니다.

| 자리 | 담는 것 | 언제 바뀌나 |
|---|---|---|
| `openspec/specs/<기능>/spec.md` | 지금 시스템이 지키는 스펙(메인) | archive할 때만 |
| `openspec/changes/<이름>/specs/<기능>/spec.md` | 이 change가 바꾸는 부분(delta) | 그 change의 작업 트리에서 |

delta로 쓰는 까닭은 두 가지입니다. 검토하는 사람은 바뀐 계약만 보면 됩니다. 그리고 여러 change가 같은 기능을 동시에 고쳐도, 메인 스펙은 Accept한 순서대로 하나씩 합쳐지므로 충돌이 적습니다.

스펙과 설계를 **구현한 뒤에** 쓰는 것이 기본인 까닭은 3장에서 설명한 것과 같습니다. 구현해 보기 전에 쓴 스펙은 거의 매번 고치게 됩니다. 계획 검토를 고른 요청만 구현 전에 쓰고, 구현하면서 달라진 점은 그 자리에서 고칩니다.

## 쓰는 규칙

규칙의 원본은 저장소의 `openspec/config.yaml`입니다. 에이전트는 change 문서를 쓰기 전에 이 파일을 다시 읽습니다.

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

폴더 이름에 화면 이름을 넣지 않는 이유는 화면이 바뀌어도 기능은 남기 때문입니다. 화면에서 시작한 변경도 그 화면이 사용하는 기능의 이름으로 씁니다.

## 파일의 모양

```text
openspec/
├── config.yaml
├── specs/                                지금 시스템이 지키는 스펙(메인)
│   └── notes/
│       ├── spec.md
│       └── e2e/                          (선택) 실행 명령 · 시나리오 ↔ 증거 표
└── changes/
    ├── add-trash-bin/                    열린 change 하나 = 요청 하나
    │   ├── proposal.md                   요청 · Why · What Changes · Impact
    │   ├── specs/notes/spec.md           delta — ADDED · MODIFIED · REMOVED
    │   ├── design.md                     ADR — 그림 · 결정 · 위험
    │   ├── tasks.md                      체크 목록
    │   └── record.md                     한 일 · 시험 · 영상 · 맡긴 판단 · 검수 요청
    └── archive/
        └── 2026-12-06-add-trash-bin/     검수를 통과한 뒤 옮겨진 자리
```

## 스펙 delta

실습 저장소의 `add-trash-bin`은 기존 요구 사항 하나를 바꾸고 둘을 더했습니다. `MODIFIED`에는 바뀐 요구 사항을 **통째로** 씁니다. archive할 때 메인 스펙에서 이름이 같은 요구 사항을 이 글로 바꾸기 때문입니다. 바뀐 문장만 쓰면 나머지 시나리오가 사라집니다.

```markdown
## MODIFIED Requirements

### Requirement: 노트를 지운다

시스템은 사용자가 지운 노트를 목록에서 없애되, 바로 지우지 않고 휴지통에 30일 동안 두어야 한다(SHALL).

#### Scenario: 지운 노트는 휴지통으로

- **WHEN** 사용자가 「회의 메모」를 지운다
- **THEN** 목록에 「회의 메모」가 보이지 않는다
- **AND** 휴지통에 「회의 메모」가 보인다

## ADDED Requirements

### Requirement: 휴지통에서 되살린다

시스템은 휴지통의 노트를 되살리면 원래 목록에 다시 보여야 한다(SHALL). 이미 목록에 있는 노트는 되살리지 않는다.

#### Scenario: 되살리기

- **WHEN** 사용자가 휴지통에서 「회의 메모」를 되살린다
- **THEN** 목록에 「회의 메모」가 다시 보이고 휴지통에서는 빠진다

### Requirement: 30일이 지난 노트는 비운다

시스템은 지운 지 30일이 지난 노트를 휴지통에서 완전히 지워야 한다(SHALL). 30일이 되지 않은 노트는 남긴다.

#### Scenario: 30일 경계

- **WHEN** 지운 지 30일이 된 노트와 29일이 된 노트가 있고 비우기가 돈다
- **THEN** 30일이 된 노트만 없어지고 29일이 된 노트는 휴지통에 남는다
```

오류 계약(403 · 404 · 409 · 429와 사람에게 보이는 문구)도 시나리오로 씁니다. 지연 · 비용 같은 측정값은 `## 성능 · 비용 제약` 같은 짧은 절에 적습니다.

## design.md = 이 change의 ADR

ADR(Architecture Decision Record)은 "무엇을 왜 그렇게 정했는가"를 남기는 짧은 문서입니다. 유엔진은 ADR을 따로 모으지 않고 **그 change의 design.md**로 씁니다. 결정이 그 결정을 구현한 코드와 같은 PR에 있고, 같은 검수 과정에서 함께 승인되기 때문입니다. 계획 검토 change라면 아키텍트가 이 문서를 승인합니다(12장).

| 절 | 담는 것 | 반드시? |
|---|---|---|
| 머리 | 상태 · 바뀌는 스펙 · 시험 ID | 예 |
| Context · Goals / Non-Goals | 왜 이 설계가 필요한지, 하지 않는 것 | 예 |
| 그림 — 구조(클래스) | 바뀌는 부품과 관계 | 예 |
| 그림 — 흐름(시퀀스) | 주요 흐름 하나 이상, 실패 갈래(`alt`) 포함 | 예 |
| 그림 — 배포 | 서비스 · 저장소 · 큐가 바뀔 때만. 아니면 「배포 그림: 배포 변화 없음」 한 줄 | 바뀔 때만 |
| Decisions | 고른 것 · 까닭 · 고르지 않은 안 | 예 |
| Risks / Trade-offs | 남는 위험과 받아들인 까닭 | 예 |
| 맡긴 판단 | 사람에게 묻지 않고 정한 것(8장) | 있으면 |

다음은 실습 저장소의 design.md에 있는 그림과 결정 부분입니다.

````markdown
## 그림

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

## Decisions

| 항목 | 고른 것 | 까닭 | 고르지 않은 안 |
|---|---|---|---|
| 지운 표시 | 노트에 `deletedAt` 시각을 둔다 | 되살리기가 값 하나만 지우면 된다 | 휴지통을 따로 두고 옮기기 — 옮기다 잃을 수 있음 |
| 보관 기간 | 30일 | 흔한 편집기와 같은 기대 | 7일 — 휴가 뒤에 찾을 수 없음 |
| 비우기 | 하루 한 번 | 부하가 작고 경계가 하루 안에서만 어긋남 | 지울 때마다 — 지우기가 느려짐 |
````

스펙과 달리 design.md에는 클래스 이름과 함수 이름이 나옵니다. 스펙은 외부에 보장하는 계약이고, 설계는 내부를 어떻게 구성했는지에 대한 기록이기 때문입니다. 아래는 같은 그림을 검사 스크립트가 실제로 그린 결과입니다.

<img src="img/lab-design-class.webp" alt="design.md의 구조 그림 — NoteStore · Note · PurgeJob" style="max-width:300px;margin:0 auto">

![design.md의 흐름 그림 — 지우기 · 되살리기(실패 갈래 포함) · 하루 한 번 비우기](img/lab-design-seq.webp)

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="block">**구현과 시험을 먼저 커밋합니다.** 실습 저장소에서는 휴지통 구현과 단위 시험 네 개를 한 커밋에 담았습니다.

```text
$ npm test --silent
✔ NT-U-01 노트를 만들면 목록에 보인다 (3.152709ms)
✔ NT-U-02 지운 노트는 목록에서 빠진다 (0.229666ms)
✔ TR-U-01 지운 노트는 목록에서 빠지고 휴지통에 보인다 (2.860625ms)
✔ TR-U-02 되살리면 목록에 다시 보이고 휴지통에서 빠진다 (0.206917ms)
✔ TR-U-03 30일이 된 노트만 비운다(29일은 남김) (0.241958ms)
✔ TR-U-04 이미 지운 노트를 또 지우거나 살아 있는 노트를 되살리면 거절 (0.111458ms)
ℹ tests 6
ℹ pass 6
ℹ fail 0

$ git log --oneline main..HEAD
255f11f add-trash-bin: 지우면 휴지통에 30일 · 되살리기 · 비우기(시험 TR-U-01~04)
```
</li>
<li markdown="block">**change 문서를 채우게 합니다.** 시험이 통과한 뒤 주 세션에게 말합니다.

```text
add-trash-bin change 문서를 채워 줘. openspec/config.yaml 규칙을 먼저 다시 읽어.
- proposal.md: 「요청」 절은 그대로, Why · What Changes · Impact 를 실제로 바꾼 대로.
- specs/notes/spec.md: 바뀐 요구 사항은 MODIFIED 로 통째로, 새 것은 ADDED 로. 시나리오는 시험 TR-U-01~04 에서.
- design.md: ADR — 클래스 · 시퀀스 그림(실패 갈래 포함), 배포는 바뀌지 않았으면 한 줄, 결정 표에 고르지 않은 안.
- tasks.md 는 한 것에 체크, record.md 에 한 일 · 시험 결과 · 맡긴 판단.
```
</li>
<li markdown="block">**그림을 검사합니다.** 마크다운의 Mermaid 블록은 글자 하나만 틀려도 대시보드나 GitHub에서 그려지지 않습니다. 유엔진은 블록마다 헤드리스 브라우저에서 실제 Mermaid(v11)로 그려 보고, 실패하면 멈추는 작은 스크립트를 씁니다. `--png`를 주면 그린 그림을 파일로 남겨 눈으로도 확인할 수 있습니다.

```text
$ node ~/.claude/tools/lite/check_mermaid.mjs --png out/mermaid openspec/changes/add-trash-bin/design.md
OK   ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin/design.md#1 (line 20) class → ~/course-lab/out/mermaid/design-1.png
OK   ~/work/notes-app-add-trash-bin/openspec/changes/add-trash-bin/design.md#2 (line 44) sequence → ~/course-lab/out/mermaid/design-2.png
2/2 ok
```
</li>
<li markdown="block">**OpenSpec으로 형식을 검사합니다.** `--strict`는 요구 사항마다 시나리오가 있는지, SHALL이 있는지, delta 머리가 맞는지 확인합니다.

```text
$ openspec validate add-trash-bin --strict
Change 'add-trash-bin' is valid

$ openspec status --change add-trash-bin
Change: add-trash-bin
Schema: spec-driven
Progress: 4/4 artifacts complete

[x] proposal
[x] design
[x] specs
[x] tasks

All artifacts complete!
```

통과하면 문서를 커밋합니다. 실습에서는 `add-trash-bin: proposal Why · 스펙 delta(notes) · design.md(ADR · 그림 2) · tasks · record`로 커밋했습니다.
</li>
<li markdown="block">**archive는 검수를 통과한 뒤에 합니다.** archive는 delta를 메인 스펙에 합치고 change 폴더를 `archive/<날짜>-<이름>/`으로 옮깁니다. 유엔진에서는 PO가 change 보드에서 Accept를 누르면 수집기가 이 일을 하므로(13장) 직접 실행하는 일은 드뭅니다. 직접 실행한다면 이렇게 합니다.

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

합친 뒤의 메인 스펙에는 「노트를 지운다」가 휴지통으로 바뀌어 있고, 「휴지통에서 되살린다」 · 「30일이 지난 노트는 비운다」가 더해져 있습니다.
</li>
<li markdown="block">**증거는 필요한 만큼만 둡니다.** 시험 출력과 화면 사진을 오래 남겨야 하는 기능이라면 메인 스펙 옆 `e2e/README.md`에 실행 명령과 「시나리오 ↔ 시험 ↔ 증거」 표를 둡니다. 사람 이름 · 메일 · 키가 보이는 사진은 넣지 않습니다. 이번 change의 시험 결과 요약은 record.md에 적습니다.

```markdown
| 스펙 시나리오 | 시험 | 증거 |
|---|---|---|
| 지운 노트는 휴지통으로 | TR-U-01 · F-TR-01 | `results/trash.txt`, `results/F-TR-01-390-dark.png` |
| 30일 경계 | TR-U-03 | `results/trash.txt` |
```
</li>
</ol>

## 자주 겪는 함정

| 함정 | 막는 법 |
|---|---|
| `MODIFIED`에 바뀐 문장만 써서 archive 뒤 다른 시나리오가 사라집니다 | 바뀐 요구 사항을 머리부터 시나리오까지 통째로 씁니다 |
| 요구 사항의 제목을 조금 바꿔 메인 스펙에서 같은 요구 사항을 찾지 못합니다 | 이름을 바꿀 때는 `RENAMED`를 쓰거나, 메인 스펙의 이름을 그대로 복사합니다 |
| design.md에 그림이 없거나, 블록이 깨져 대시보드에서 안 보입니다 | 커밋 전에 검사 스크립트로 모든 블록을 그려 봅니다 |
| 배포 그림을 습관처럼 넣어 실제 배포와 다른 그림이 남습니다 | 배포가 바뀔 때만 그리고, 아니면 「배포 변화 없음」 한 줄만 씁니다 |
| 작업 트리에서 메인 스펙(`openspec/specs/`)을 직접 고칩니다 | 메인 스펙은 archive로만 바꿉니다. 고칠 것은 delta에 씁니다 |
| 검수 전에 archive해 change가 보드에서 「종료」처럼 보입니다 | archive는 Accept 뒤에만 합니다(13장) |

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
<summary>튜토리얼의 단계와 스펙의 시나리오, 시험이 서로 어긋나면 어느 쪽을 고치나요?</summary>

실제 동작에서 더 먼 쪽을 고칩니다. 기준은 실제 앱의 동작 > 시험 > 스펙 > 튜토리얼 순서입니다. 단, 실제 동작이 사용자가 원한 것과 다르다면 그것은 결함이므로 코드를 고치고, 고친 동작에 맞춰 시험 · 스펙 · 튜토리얼을 다시 맞춥니다.
</details>

다음 [7장](review.html)에서는 병합 전에 새 문맥의 에이전트에게 검토를 맡깁니다.

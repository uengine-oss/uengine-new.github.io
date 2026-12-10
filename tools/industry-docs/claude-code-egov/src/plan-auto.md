# 계획 먼저, 그다음 자동 모드

> 계획 모드(plan mode)에서는 Claude가 코드를 읽기만 하고 고치지 않습니다. 게시판 검색 조건에 「등록자」를 더하는 계획을 받아 검토하고, 고칠 점을 말로 돌려보낸 뒤, 승인과 동시에 자동 모드로 구현을 맡깁니다.

!!! tip "이 장의 산출물"
    태그 `step-02-plan` — 파일 9개(화면 템플릿, 메시지 3종, SQL 매퍼, 시험 4개)가 바뀌었고 시험은 86건에서 89건이 되었습니다. 승인한 계획은 `~/.claude/plans/` 아래 md 파일로 남습니다.

## 무엇을 · 왜

여러 파일에 걸친 변경을 곧바로 맡기면, Claude가 처음 고른 방향이 마음에 들지 않아도 이미 파일이 바뀐 뒤에야 알게 됩니다. **계획 모드**는 Claude가 코드를 읽고 조사만 하도록 막고, 무엇을 어떻게 바꿀지 계획서로 먼저 보여 주게 합니다. 사람은 계획을 읽고 고칠 점을 말하거나 승인합니다.

| 권한 모드 | 화면 표시 | Claude가 할 수 있는 일 |
|---|---|---|
| 자동 모드 | `⏵⏵ auto mode on` | 묻지 않고 고치고 실행합니다. 분류 모델이 위험한 동작만 막습니다 |
| 수동 모드 | `⏸ manual mode on` | 파일 수정과 명령 실행을 하나씩 묻습니다 |
| 편집 수락 | `⏵⏵ accept edits on` | 파일 수정은 묻지 않고, 명령은 묻습니다 |
| 계획 모드 | `⏸ plan mode on` | 읽기와 조사만 하고, 계획서를 써서 승인을 기다립니다 |

**Shift+Tab**을 누를 때마다 자동 → 수동 → 편집 수락 → 계획 → 자동 순서로 바뀝니다(2.1.333에서 실제로 확인한 순서). 입력창 아래 줄에서 지금 모드를 확인합니다.

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="1">**Claude Code를 열고 Shift+Tab을 세 번 눌러 계획 모드로 바꿉니다.** 입력창 아래가 `⏸ plan mode on`이 되면 됩니다.

![Shift+Tab 세 번 뒤 계획 모드가 켜진 화면](img/cc-ch2-planmode.webp)
</li>
<li markdown="1">**만들 것을 말하고 계획을 부탁합니다.**

```text
게시판 목록 검색 조건에 「등록자」를 추가하고 싶어. 지금은 ID와 이름으로만 찾을 수 있어. 화면의 검색 조건 선택 상자, SQL, 시험까지 무엇을 어떻게 바꿀지 계획을 세워 줘.
```

Claude는 먼저 **Explore** 하위 에이전트에게 검색 관련 코드 조사를 맡겼습니다. 조사가 끝나자 화면 · 메시지 · SQL · 시험 네 부분으로 나눈 계획을 썼고, 보낸 지 46초 만에 승인 창이 떴습니다.

![계획 끝에 뜬 승인 창: 세 가지 선택지와 계획 파일 경로](img/cc-ch2-approve.webp)
</li>
<li markdown="1">**계획을 읽고 고칠 점을 말로 돌려보냅니다.** 계획에는 "기존 Name/ID 라벨은 범위를 넘으므로 그대로 둔다"고 적혀 있었습니다. 화면 문자열을 하드코딩하지 않는 것이 이 프로젝트의 규칙이므로, 이번에 같이 고치게 합니다. 승인 창에서 **3번(Tell Claude what to change)**을 고르고 입력합니다.

```text
기존 Name, ID 라벨도 이번에 메시지 키로 같이 바꿔 줘. 영어 메시지도 함께.
```

Claude는 계획서의 해당 줄을 고쳐 6초 만에 다시 승인 창을 띄웠습니다.
</li>
<li markdown="1">**고친 계획을 승인하며 자동 모드로 넘깁니다.** **1번(Yes, and use auto mode)**을 고릅니다. 이때부터 Claude는 계획대로 파일을 고치고 시험을 돌립니다. 승인 뒤 1분 10초 만에 구현과 관련 시험 실행까지 끝났습니다.
</li>
<li markdown="1">**결과를 확인합니다.** 터미널에서 바뀐 파일을 보고, 앱을 띄워 직접 검색해 봅니다.

```bash
git status --short
mvn spring-boot:run      # http://localhost:8080/
```

![검색 조건 선택 상자에 「등록자」가 생긴 목록 화면](img/cc-ch2-search-form.webp)

등록자에 `홍길동`을 넣어 검색하면 그 사람이 등록한 글 1건만 나옵니다.

![등록자 홍길동으로 검색한 결과 1건](img/cc-ch2-search-result.webp)
</li>
</ol>

## 승인 창의 세 가지 선택지

| 선택지 | 뜻 |
|---|---|
| 1. Yes, and use auto mode | 계획을 승인하고 **자동 모드**로 구현합니다. 이 교재의 기본 흐름입니다 |
| 2. Yes, manually approve edits | 승인하되 파일 수정을 하나씩 확인합니다. 처음 써 보는 프로젝트나 민감한 코드에 씁니다 |
| 3. Tell Claude what to change | 계획을 고치게 합니다. 고칠 점을 쓰고 Enter를 누르면 Claude가 계획을 다시 씁니다. 고칠 점을 쓰고 Shift+Tab을 누르면 그 말을 반영하는 조건으로 바로 승인합니다 |

승인 창 아래의 `ctrl+g to edit in Vim`은 계획 파일을 편집기로 열어 직접 고치는 방법입니다. 이 교재에서는 말로 고치는 3번을 씁니다. 계획 파일은 `~/.claude/plans/<이름>.md`에 남아, 구현 중에도 Claude가 다시 읽을 수 있습니다.

## 산출물: 계획서와 바뀐 파일

계획서는 「Context → 변경 사항 → 검증」 순서였습니다. 다음은 고친 뒤의 계획서 일부입니다.

```markdown
## Context
목록(`/egovSampleList.do`)은 검색 조건 `searchCondition` 값이 `0`=ID, `1`=이름일 때만 필터링한다.
등록자(`SAMPLE.REG_USER` 컬럼)로도 검색할 수 있도록 값 `2`를 추가한다.
VO·컨트롤러·서비스는 값을 그대로 전달만 하므로 변경이 필요 없다.

### 1. 화면 — egovSampleList.html (48~64행)
- 기존 "Name"/"ID" 하드코딩 라벨도 이번에 함께 메시지 키로 변경   ← 피드백으로 바뀐 줄

### 3. SQL — EgovSample_Sample_SQL.xml (sampleFromWhere)
<when test="searchCondition == '2'.toString()">
    AND REG_USER LIKE '%' || #{searchKeyword} || '%'
</when>
```

| 부분 | 바뀐 파일 |
|---|---|
| 화면 | `egovSampleList.html` — 「등록자」(값 2) 추가, Name · ID 라벨을 `#{search.name}` · `#{search.id}`로 |
| 메시지 | `message-common.properties` · `_ko` · `_en` — `search.regUser`(등록자 / Registrant) |
| SQL | `EgovSample_Sample_SQL.xml` — 목록과 건수가 함께 쓰는 조건 조각에 `REG_USER LIKE`, `#{}` 바인딩 |
| 시험 | Mapper 목록 · 건수 시험, Controller 목록 시험에 등록자 검색 추가, 보안 시험의 「잘못된 값」 목록에서 `2`를 `3`으로 |

!!! warning "Claude가 「전체 시험은 돌리지 않았다」고 말했습니다"
    구현을 마친 Claude는 "관련 시험 클래스 4개만 돌렸고, 전체 시험(`mvn test`)은 돌리지 않았습니다"라고 보고했습니다. 정직한 보고지만, 매번 사람이 "전체 시험도 돌려 줘"라고 말해야 한다면 빠뜨리기 쉽습니다. 5장(준비 중)에서 **훅**으로 이 확인을 자동으로 만듭니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>계획 모드에서 Claude는 파일을 고칠 수 있나요?</summary>

고칠 수 없습니다. 계획 모드에서는 코드를 읽고 조사하는 도구만 쓰고, 계획서를 써서 승인 창을 띄웁니다. 승인한 뒤에야 파일을 고칩니다(계획 파일 자체는 예외로 씁니다).
</details>

<details class="answer" markdown="1">
<summary>계획을 한 번 고치게 한 뒤, 고친 내용을 보지 않고 바로 구현을 시작하려면?</summary>

승인 창에서 3번을 고르고 고칠 점을 쓴 다음 Enter 대신 **Shift+Tab**을 누릅니다. 그 피드백을 반영하는 조건으로 승인됩니다. 고친 계획을 한 번 더 보고 싶으면 Enter를 누릅니다.
</details>

<details class="answer" markdown="1">
<summary>「Yes, manually approve edits」는 언제 고르나요?</summary>

계획은 마음에 들지만 Claude가 고치는 파일을 하나씩 직접 보고 싶을 때입니다. 처음 다루는 저장소, 보안 설정, 운영 설정처럼 실수 비용이 큰 곳에 씁니다.
</details>

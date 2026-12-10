# 스킬: 반복하는 일을 명령 하나로

> 전자정부 표준프레임워크로 업무 하나(테이블부터 화면 · 테스트까지)를 만드는 절차를 `.claude/skills/egov-crud/SKILL.md`로 만들고, `/egov-crud` 한 줄로 공지사항 업무를 만듭니다. 결과를 검토해 오류를 고치고, 개선 사항을 스킬에도 반영합니다.

!!! tip "이 장의 산출물"
    태그 `step-07-skills`

    - `.claude/skills/egov-crud/SKILL.md` — 새 업무 CRUD 절차(143줄, 커밋해서 팀이 같이 씀)
    - 공지사항 업무 — DDL(DBMS 9종) · `NoticeVO` · `NoticeMapper` · SQL XML · `EgovNoticeService(Impl)` · `EgovNoticeController` · 화면 2개 · 메시지 3종
    - 테스트 95건 → 132건(37건 추가)

## 무엇을 · 왜

업무 화면 하나를 추가하려면 표준프레임워크 규칙에 따라 열 개가 넘는 파일을 정해진 순서로 만들어야 합니다. 매번 긴 프롬프트로 설명하면 누락이 생기고, 사람마다 결과가 달라집니다.

**스킬**은 이런 절차를 문서 하나에 정리하고 `/이름`으로 호출하는 기능입니다. 4장에서 다룬 설정 위치와 비교하면 다음과 같습니다.

| 설정 위치 | 읽는 시점 | 담을 내용 |
|---|---|---|
| `CLAUDE.md` | 세션 시작 때마다 전부 | 늘 지킬 규칙 |
| `.claude/rules/*.md` | 경로가 일치하는 파일을 작업할 때 | 파일 종류별 규칙 |
| `.claude/skills/<이름>/SKILL.md` | 평소에는 이름 · 설명만, `/이름`으로 호출하거나 Claude가 필요하다고 판단할 때 본문 | 여러 단계로 된 **절차** |

스킬 폴더를 `.claude/skills/` 아래에 두고 커밋하면 저장소를 받은 팀원 모두가 같은 `/egov-crud`를 사용합니다.

## 따라 하기 ① 스킬 만들기

<ol class="steps" markdown="1">
<li markdown="1">**절차 · 저장 위치 · 인자를 지정해 요청합니다.**

```text
전자정부 표준프레임워크 규칙대로 업무 하나를 새로 만드는 절차를 이 프로젝트의 스킬로 만들어 줘. 이름은 egov-crud, 위치는 .claude/skills/egov-crud/SKILL.md. 테이블 DDL, VO, Mapper 인터페이스와 XML, Service, ServiceImpl, Controller, 목록 화면, 메시지, 시험까지 지금 게시판 코드를 본보기로 삼아 순서대로 적고, 업무 이름과 컬럼은 인자로 받게 해 줘.
```

Claude는 게시판 코드를 읽고 1분 48초 만에 142줄의 스킬을 작성했습니다. 단계마다 「게시판의 해당 파일을 먼저 읽고 같은 모양으로 만든다」고 적었고, 예제 코드를 그대로 복사할 때 생길 문제 다섯 가지를 찾아 스킬에 반영했습니다.

- 트랜잭션 pointcut이 `sample` 패키지만 지정해 새 업무가 트랜잭션에서 제외됩니다 → 적용 범위를 넓힙니다
- ID 채번 빈이 게시판용 하나뿐입니다 → 업무마다 만듭니다
- 메시지 키가 중복됩니다 → 키에 업무 이름을 넣습니다
- 예제 목록 화면이 `th:utext`를 사용합니다 → CLAUDE.md에서 금지하므로 사용하지 않습니다
- `GET /`은 게시판에서 사용합니다 → 새 업무의 진입 경로는 사용자에게 확인합니다

![SKILL.md 142줄 — 본보기를 읽으며 찾은 문제를 스킬에 반영](img/cc-ch7-skill.webp)
</li>
<li markdown="1">**새 세션에서 `/skills`로 확인합니다.** `egov-crud`가 `project · ~60 tokens`로 보입니다. 평소에는 이름과 설명(약 60토큰)만 읽히고, 본문 142줄은 호출할 때 읽힙니다.

![/skills — ✔ egov-crud  project · ~60 tokens](img/cc-ch7-list.webp)
</li>
</ol>

## 따라 하기 ② 스킬로 공지사항 업무 만들기

<ol class="steps" markdown="1">
<li markdown="1">**스킬을 호출합니다.** 인자 형식은 스킬의 `argument-hint`에 적힌 대로 `업무영문명 업무한글명 컬럼…`이고, 컬럼은 `이름:한글명:타입:필수여부[:검색]`입니다.

```text
/egov-crud notice 공지사항 title:제목:VARCHAR(100):필수:검색 content:내용:VARCHAR(2000):필수 start_date:게시시작일:DATE:필수 end_date:게시종료일:DATE:필수
```

Claude는 CLAUDE.md의 안내대로 설계 가이드(`docs/architecture/egov-design-guide.md`)부터 읽고, 7분 20초 동안 스킬에 정리한 순서대로 구현했습니다.

- DB: `NOTICE` 테이블을 HSQLDB부터 만들고 나머지 DBMS 8종의 폴더에도 같은 방식으로 추가했습니다.
- 자바: `notice` 패키지에 VO · Mapper · Service · ServiceImpl · Controller를 만들었습니다. SQL XML, 화면 2개, 메시지 3종도 추가했습니다.
- 설정: ID 채번 빈을 추가하고 트랜잭션 pointcut의 적용 범위를 넓혔습니다.
- 테스트 30건을 추가했습니다. 서로 다른 테스트 컨텍스트가 같은 내장 DB를 다시 초기화하면서 기존 게시판 테스트 2건이 실패했습니다. Claude는 컨텍스트마다 테스트 DB를 분리해 해결했습니다. 이 변경은 스킬 절차에 없던 작업이라고 별도로 설명했습니다.

작업이 끝나자 5장의 Stop 훅이 `mvn test 통과 (테스트 125건)`을 보여 주었습니다. Claude는 「결정이 필요한 것」으로 공지사항 목록의 진입 경로와 날짜 순서 검사 여부를 물었습니다.

![7분 20초 뒤 — 결정이 필요한 것 두 가지, 그리고 Stop says: mvn test 통과 (테스트 125건)](img/cc-ch7-run.webp)
</li>
<li markdown="1">**확인이 필요한 사항에 답합니다.**

```text
게시판 목록 화면 위쪽에 공지사항 목록으로 가는 버튼을 달고, 공지사항 등록 · 수정 · 삭제 뒤에는 공지사항 목록으로 돌아오게 해 줘. 게시 종료일이 시작일보다 앞서면 막아 줘. 그다음 [게시판] 형식으로 커밋해 줘.
```

1분 30초 뒤 테스트 132건이 통과하고 변경 사항이 커밋되었습니다. 앱을 실행하면 게시판 목록의 「공지사항」 버튼으로 공지사항 목록에 이동합니다. 종료일이 시작일보다 앞서면 「게시종료일은 게시시작일보다 앞설 수 없습니다.」라는 메시지가 표시됩니다.

![공지사항 목록 — 등록한 「연말 휴무 안내」](img/cc-ch7-notice.webp)
</li>
</ol>

## 따라 하기 ③ 결과를 검토하고 스킬도 고치기

이전 단계의 보고에 다음 문장이 있었습니다. "이를 위해 `EgovSampleController`가 `EgovNoticeController`를 주입받아 호출합니다." 그리고 `.claude/skills/`는 "이번 작업물이 아니라서" 커밋하지 않았습니다.

<ol class="steps" markdown="1">
<li markdown="1">**규칙 준수 여부를 확인하도록 요청합니다.**

```text
컨트롤러가 다른 컨트롤러를 주입받는 건 계층 규칙에 어긋나 보여. 규칙에 맞는지 확인해서 고치고, 스킬은 팀이 같이 쓰도록 .claude/skills 까지 커밋해 줘.
```

Claude는 4장에서 만든 경로 규칙 `java-layers.md`의 "@Controller는 주입된 Service 인터페이스만 쓴다"를 근거로 규칙 위반을 인정했습니다. 목록 조립 로직을 정적 유틸리티로 옮겨 Controller 간 주입을 제거했습니다. 스킬의 Controller 단계와 마지막 점검 단계에 **「Controller는 다른 Controller를 주입받지 않는다」와 점검 명령**을 더한 뒤 스킬까지 커밋했습니다.

![규칙을 근거로 위반 인정 → 고침 → 스킬에 한 줄 추가 → 커밋 두 개](img/cc-ch7-layer.webp)
</li>
</ol>

!!! note "스킬은 키워 가는 문서입니다"
    스킬로 만든 결과에서 오류를 찾으면 코드를 수정하고 **스킬에도 개선 사항을 반영**합니다. 다음에 `/egov-crud`를 사용하는 사람이 같은 실수를 반복하지 않도록 합니다.

## 산출물: SKILL.md의 형식

맨 위 YAML 머리말의 `name`이 `/이름`이 되고, `description`은 평소에 읽히는 설명입니다. Claude는 이 설명을 보고 스킬을 쓸지 판단하므로 어떤 작업에 언제 사용하는지 구체적으로 적습니다. `argument-hint`는 입력할 때 보이는 인자 안내이고, 본문의 `$ARGUMENTS` 자리에 호출할 때 입력한 인자가 들어갑니다.

```markdown
---
name: egov-crud
description: 이 프로젝트(eGovFrame 5.1.0 게시판)에 새 업무(목록·등록·수정·삭제) 하나를 표준프레임워크 규칙대로 세로 슬라이스로 추가한다. DDL → VO → Mapper → SQL XML → Service → ServiceImpl → Controller → 화면 → 메시지 → 시험 순서. 본보기는 `sample` 업무.
argument-hint: <업무영문명> <업무한글명> <컬럼정의>...  예) notice 공지사항 title:제목:VARCHAR(100):필수:검색 …
---

# egov-crud — 새 업무 CRUD 추가

인자: `$ARGUMENTS`

본보기는 `sample` 업무다. **각 단계는 해당 `sample` 파일을 먼저 읽고 같은 모양으로 만든다.** …

## 0. 인자 해석          (이름 규칙 표: 패키지 · 테이블 · VO · URL · 템플릿)
## 1. 테이블 DDL — `DATABASE/*`
## 2. VO
…
## 7. Controller          (- **Controller는 다른 Controller를 주입받지 않는다.**)
…
## 10. 시험
## 11. 검증과 마무리
```

본문은 「업무 이름이나 컬럼이 없으면 만들기 전에 묻는다」, 「같은 패키지가 이미 있으면 멈춘다」처럼 **멈출 조건**도 담고 있습니다.

!!! warning "막히면"
    - **`/egov-crud`가 목록에 없음** — 폴더 구조가 `.claude/skills/egov-crud/SKILL.md`인지, 머리말의 `---` 두 줄이 있는지 확인합니다. 새 세션에서 `/skills`로 확인합니다.
    - **팀원에게 스킬이 없음** — `.claude/skills/`가 커밋되었는지 확인합니다. 이 실습에서도 Claude가 처음에는 커밋에서 뺐습니다.
    - **Bash 호출이 `no verdict`로 막힘** — 6장의 RTK 훅이 명령을 바꿔 생기는 일입니다. 이 실습에서 Claude는 다시 시도하지 않고 Read 도구로 대신 읽었습니다. 결과에는 문제가 없었습니다.
    - **스킬 실행 결과가 규칙을 위반함** — 이 장처럼 규칙 파일을 근거로 검토하도록 요청하고, 개선 사항을 스킬에도 반영합니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>스킬 본문 142줄은 언제 토큰을 쓰나요?</summary>

평소에는 이름과 설명(약 60토큰)만 읽히고, `/egov-crud`로 호출하거나 Claude가 필요하다고 판단할 때 본문이 읽힙니다. 같은 내용을 CLAUDE.md에 넣었다면 모든 세션에서 매번 읽혔을 것입니다.
</details>

<details class="answer" markdown="1">
<summary>스킬을 만들 때 Claude가 「본보기를 그대로 베끼면 생길 문제」를 찾은 것은 왜 중요한가요?</summary>

스킬은 예제 코드를 바탕으로 구현하는 절차이므로, 예제의 한계(트랜잭션 범위, `th:utext` 같은 규칙 위반)도 반복될 수 있습니다. 스킬에 그대로 적용하면 안 되는 부분을 명시해야 새 업무에서 같은 문제를 예방할 수 있습니다.
</details>

<details class="answer" markdown="1">
<summary>스킬로 만든 결과에서 규칙 위반을 찾았을 때 두 가지를 고쳤습니다. 무엇인가요?</summary>

코드에서 Controller 간 주입을 제거했습니다. 스킬의 Controller 단계와 점검 단계에는 「Controller는 다른 Controller를 주입받지 않는다」를 추가했습니다.
</details>

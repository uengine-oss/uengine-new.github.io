# 메모리 문서: 필요할 때만 읽히게

> 전자정부 표준프레임워크 공식 가이드와 적용점검 기준을 Claude에게 찾아 읽히고, 그 결과를 세 곳에 나눠 둡니다. 설계 가이드 전문은 설계할 때만 읽는 문서로, 자바 · SQL 수정 규칙은 그 파일을 만질 때만 붙는 경로 규칙(`.claude/rules`)으로, 팀 습관은 자동 메모리로 둡니다. CLAUDE.md에는 「설계할 때 이 문서를 읽어라」 한 줄만 늘립니다.

!!! tip "이 장의 산출물"
    태그 `step-04-memory`

    - `docs/architecture/egov-design-guide.md` — 설계 · 아키텍처 가이드(127줄)
    - `.claude/rules/java-layers.md` — 자바 소스를 고칠 때만 붙는 규칙(20줄)
    - `.claude/rules/sql-mapper.md` — SQL 매퍼 · DDL을 고칠 때만 붙는 규칙(21줄)
    - `CLAUDE.md` — 「설계」 · 「커밋」 절 추가(55줄 → 63줄)
    - 자동 메모리 `~/.claude/projects/<프로젝트>/memory/` — 커밋 메시지 습관(저장소 밖, 커밋하지 않음)

## 무엇을 · 왜

3장에서 CLAUDE.md를 60줄 안으로 줄였습니다. 하지만 표준프레임워크에는 적어 둘 것이 훨씬 많습니다. 실행환경 계층 구조, 적용점검 항목, SQL 작성 규칙, 설계 판단 원칙까지 모두 CLAUDE.md에 넣으면 수백 줄이 되고, 버튼 문구 하나를 고칠 때도 그 전부를 읽게 됩니다.

Claude Code에는 **필요할 때만 읽히는** 자리가 있습니다.

| 자리 | 언제 읽히나 | 무엇을 두나 | 팀 공유 |
|---|---|---|---|
| `CLAUDE.md` | 세션 시작 때마다 전부 | 늘 지킬 규칙, 명령, 다른 문서로 가는 길 안내 한 줄 | 커밋 |
| `.claude/rules/*.md` + `paths:` | 경로가 맞는 파일을 읽거나 고칠 때 | 특정 파일 종류에만 필요한 세부 규칙 | 커밋 |
| `docs/architecture/*.md` 같은 일반 문서 | Claude가 필요하다고 판단해 읽을 때(CLAUDE.md의 안내를 따라) | 설계 가이드 전문, 배경과 근거 | 커밋 |
| 자동 메모리 `~/.claude/projects/<프로젝트>/memory/` | 시작 때 색인(`MEMORY.md`), 주제 파일은 필요할 때 | Claude가 대화에서 배운 나의 습관 | 하지 않음(내 PC에만) |

!!! note "`@경로` 가져오기는 줄여 주지 않습니다"
    CLAUDE.md 안에 `@docs/architecture/egov-design-guide.md`라고 쓰면 그 문서가 **시작할 때 함께** 읽힙니다. 파일이 나뉠 뿐 토큰은 그대로 듭니다. 필요할 때만 읽히게 하려면 위 표의 경로 규칙이나 일반 문서를 씁니다.

## 따라 하기 ① 공식 가이드로 설계 문서와 규칙 만들기

<ol class="steps" markdown="1">
<li markdown="1">**어디에 무엇을 둘지까지 말해서 맡깁니다.**

```text
전자정부 표준프레임워크 공식 개발 가이드와 적용점검 기준을 찾아 읽고, 설계와 아키텍처를 잡을 때 참고할 가이드를 만들어 줘. CLAUDE.md 는 키우지 말고, 자바 소스나 SQL 매퍼를 고칠 때만 필요한 규칙은 .claude/rules 에 paths 로 걸어 두고, 설계 가이드 전문은 docs/architecture 아래에 둔 뒤 CLAUDE.md 에는 「설계할 때 이 문서를 읽어라」는 한 줄만 넣어 줘.
```

Claude는 웹을 검색한 뒤 공식 가이드 저장소 [egovframe-docs](https://github.com/eGovFramework/egovframe-docs)를 받아 원문을 읽었습니다. 이 저장소에는 AI 에이전트용 색인 `llms.txt`가 있어, 실행환경 소개 · 예외 처리 · AOP · MyBatis · SQL 작성 규칙 문서를 바로 찾아 읽을 수 있었습니다. 포털이 명령줄 접근을 막아 PDF는 하위 에이전트로 받아 `pdftotext`로 읽었습니다. 약 2분 40초 뒤 파일 세 개가 생기고 CLAUDE.md는 55줄에서 59줄이 되었습니다.
</li>
<li markdown="1">**만든 결과를 검토합니다. AI가 쓴 가이드도 근거를 확인해야 합니다.** Claude는 「한계와 확인할 점」에서 이렇게 밝혔습니다.

> 행정안전부 공식 "적용점검" 항목표는 찾지 못했습니다. 가이드 §5의 규칙 7종은 **호환성 확인 가이드** 기준입니다. … 호환성 규칙 6은 rte 클래스를 상속한 클래스의 이름이 `Egov`로 시작하면 안 된다고 합니다. 이 프로젝트의 `EgovSampleServiceImpl`은 … 점검에서 지적받을 수 있습니다.

**호환성 확인**은 민간 상용 솔루션을 위한 유료 제도이고, 공공 사업이 받는 것은 **적용점검**입니다. 기준 문서가 다르니 그대로 두면 틀린 규칙이 경로 규칙으로 매번 적용됩니다.
</li>
<li markdown="1">**공식 문서를 짚어 주며 고치게 합니다.**

```text
적용점검 기준 문서는 따로 있어: https://maven.egovframe.go.kr/publist/HDD1/public/documents/표준프레임워크_적용점검_가이드.pdf 이 문서를 읽고 §5 근거를 바꿔 줘. 호환성 확인(민간 솔루션 대상)과 적용점검(공공 사업 대상)은 구분해서 쓰고, pom.xml 에 필수 4종이 다 있는지도 확인해 줘.
```

Claude는 18쪽짜리 적용점검 가이드를 읽고 1분 30초 만에 고쳤습니다.

- §0에 두 제도의 비교표를 넣었습니다(적용점검: 공공정보화사업 · 무료 · 표준프레임워크센터 / 호환성 확인: 민간 솔루션 · 유료 · 오픈플랫폼).
- §5를 적용점검 가이드의 점검 사항(라이브러리 · Controller · Service · DAO)으로 다시 쓰고, 이 프로젝트의 현황을 항목마다 적었습니다.
- 「`Egov` 접두사 충돌」은 **틀린 지적이었다고 스스로 정정**했습니다. 적용점검 가이드는 오히려 `EgovTestServiceImpl extends EgovAbstractServiceImpl`을 바른 예로 듭니다.
- 필수 라이브러리 4종(`ptl-mvc`, `fdl-cmmn`, `fdl-logging`, `psl-dataaccess`)이 모두 있고, 그중 둘은 다른 라이브러리를 통해 들어온다는 것을 의존 관계로 확인했습니다.
- 가이드 문구와 다른 곳 하나(Mapper를 `MapperConfigurer` 빈이 아니라 `@MapperScan`으로 등록)는 판정하지 않고 「확인 필요」로 남겼고, 설정은 임의로 바꾸지 않았습니다.

![적용점검 가이드로 고친 뒤 Claude의 요약](img/cc-ch4-fix.webp)
</li>
</ol>

## 따라 하기 ② 경로 규칙이 붙는 순간 보기

<ol class="steps" markdown="1">
<li markdown="1">**새 세션을 열고 `/context`를 봅니다.** Memory files에는 `CLAUDE.md` 1.9k 하나뿐이고 전체는 34.6k입니다. 경로 규칙은 아직 읽히지 않았습니다.
</li>
<li markdown="1">**자바 파일 하나를 읽게 합니다.**

```text
EgovSampleServiceImpl.java 를 읽고, 이 클래스가 어떤 규칙을 지키고 있는지 세 줄로 요약해 줘. 지금 적용된 규칙 파일이 있으면 그 이름도 알려 줘.
```

파일을 읽는 순간 화면에 `⎿ Loaded java-layers.md`가 나타납니다. Claude도 "현재 적용된 규칙 파일은 CLAUDE.md와 `.claude/rules/java-layers.md`(paths가 `src/main/java/**/*.java`라서 해당)이고, `sql-mapper.md`는 대상 경로가 달라 적용되지 않는다"고 답했습니다.

![자바 파일을 읽자 java-layers.md가 불려 온 화면](img/cc-ch4-rule-loaded.webp)
</li>
</ol>

!!! note "/context에는 어떻게 보이나"
    경로 규칙은 대화 중에 붙기 때문에 `/context`의 **Memory files 목록에는 여전히 CLAUDE.md만** 나옵니다(2.1.333 실측). 규칙이 붙었는지는 대화의 `Loaded …` 표시로 확인합니다. 자바 파일과 규칙을 읽은 뒤 전체 토큰은 34.6k에서 41.8k로 늘었습니다.

## 따라 하기 ③ 자동 메모리

<ol class="steps" markdown="1">
<li markdown="1">**습관을 기억하게 합니다.**

```text
기억해 둬: 이 팀은 커밋 메시지를 「[게시판] 무엇을 바꿨는지」처럼 한국어로 쓴다.
```

Claude는 `~/.claude/projects/<프로젝트>/memory/`에 주제 파일 `commit-message-style.md`를 만들고 색인 `MEMORY.md`에 한 줄을 달았습니다. 그리고 "이 메모리는 사용자 홈의 프로젝트별 폴더에 있어서 저장소에는 커밋되지 않습니다. 팀원 모두에게 적용하려면 CLAUDE.md에 규칙으로 넣는 쪽이 맞습니다"라고 덧붙였습니다.
</li>
<li markdown="1">**`/memory`로 메모리 자리를 확인합니다.**

![/memory 화면 — 자동 메모리 켜짐, 프로젝트 · 사용자 지침, 자동 메모리 폴더 열기](img/cc-ch4-memory.webp)
</li>
<li markdown="1">**팀 규칙으로 올리고 커밋합니다.**

```text
좋아. 이건 팀 규칙이니 CLAUDE.md 에도 한 줄로 넣고, 지금까지 바뀐 것(규칙 파일, 설계 가이드, CLAUDE.md)을 커밋해 줘.
```

커밋 메시지가 `[게시판] 규칙 파일·설계 가이드 추가 및 CLAUDE.md에 커밋 규칙 반영`으로 바로 그 형식을 따랐습니다. 개인 설정 파일 `.claude/settings.local.json`은 커밋하지 않았습니다.
</li>
</ol>

## 산출물: 경로 규칙과 설계 가이드의 형식

경로 규칙은 맨 위에 YAML 머리말을 둡니다. `paths:`에 glob 패턴을 적으면 그 패턴에 맞는 파일을 읽거나 고칠 때만 붙습니다. `paths:`가 없으면 시작할 때 늘 읽힙니다.

```markdown
---
description: 자바 소스 수정 시 적용할 표준프레임워크 적용점검(공공사업) 규칙
paths:
  - "src/main/java/**/*.java"
---

# 자바 소스 규칙 (표준프레임워크 적용점검 기준)

- **Controller**: 파일명 `*Controller.java` + `@Controller` … `@Controller`에서 `*Mapper`·DAO를 호출하지 않는다.
- **Service 구현체**: `@Service`, `EgovAbstractServiceImpl`(직접/간접) 확장 + 개별 Service 인터페이스 구현.
- **Mapper**: `@EgovMapper` + 표준 `MapperConfigurer` 빈, 또는 `EgovAbstractMapper` 상속. JPA/iBatis 혼용 금지.
- 컴파일 오류가 남은 상태로 두지 않는다(적용점검은 소스 오류가 있으면 점검 불가).
- 업무 오류는 `processException("메시지키")`. 예외 삼키기·`printStackTrace`·`System.out` 금지.
```

`sql-mapper.md`는 `paths:`에 `src/main/resources/egovframework/sqlmap/**/*.xml`과 `DATABASE/**/*.sql` 두 개를 걸고, 공식 SQL 작성 규칙(`SELECT *` 금지, `UPDATE`/`DELETE`의 `WHERE` 필수, 주석은 `/* */`만, FROM 테이블 4개 이하 등)을 담았습니다.

설계 가이드는 형식 제약이 없는 일반 문서입니다. 이 실습의 목차는 다음과 같습니다.

| 절 | 내용 |
|---|---|
| 0 | 출처, 적용점검과 호환성 확인의 차이 |
| 1~2 | 실행환경 계층(화면 · 업무 · 데이터 · 공통기반)과 계층별 책임 |
| 3~4 | 예외 · 트랜잭션 · ID 채번, MyBatis · SQL |
| 5 | 적용점검 기준 체크리스트와 이 프로젝트 현황, 점검 전 자체 확인 순서 |
| 6 | 설계 판단 원칙(표준 기능이 있으면 만들지 않는다, 실행환경은 고치지 않고 확장한다 …) |
| 7 | 큰 변경 때 설계 문서에 남길 것 |

!!! warning "막히면"
    - **규칙 파일을 만들었는데 붙지 않음** — `paths:`의 패턴이 실제 경로와 맞는지 확인합니다. 패턴은 프로젝트 루트 기준이고, 규칙은 Claude가 그 경로의 파일을 **읽거나 고칠 때** 붙습니다.
    - **공식 포털 PDF를 못 읽음** — 포털이 명령줄 내려받기를 막는 경우가 있습니다. 이 실습에서는 Claude가 하위 에이전트로 받아 `pdftotext`로 읽었습니다. 안 되면 브라우저로 받은 PDF 경로를 알려 주세요.
    - **AI가 엉뚱한 기준 문서를 썼음** — 이 장의 사례처럼 정확한 문서 주소를 주고 다시 쓰게 합니다. 가이드는 경로 규칙으로 매번 적용되므로, 커밋하기 전에 근거를 꼭 확인합니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>버튼 문구 하나만 고치는 작업에서 java-layers.md는 읽히나요?</summary>

템플릿(`.html`)과 메시지 파일(`.properties`)만 고친다면 읽히지 않습니다. `paths:`가 `src/main/java/**/*.java`이기 때문입니다. 자바 파일을 하나라도 읽거나 고치면 그때 붙습니다.
</details>

<details class="answer" markdown="1">
<summary>자동 메모리에 저장한 커밋 습관을 팀원도 쓰게 하려면?</summary>

자동 메모리는 내 PC의 `~/.claude/projects/` 아래에 있어 공유되지 않습니다. 팀 규칙은 CLAUDE.md에 넣고 커밋합니다. 이 실습에서도 Claude의 안내에 따라 CLAUDE.md의 「커밋」 절로 옮겼습니다.
</details>

<details class="answer" markdown="1">
<summary>적용점검과 호환성 확인은 무엇이 다른가요?</summary>

적용점검은 공공정보화사업에 표준프레임워크가 제대로 적용되었는지 표준프레임워크센터가 무료로 확인하는 제도입니다. 호환성 확인은 민간 상용 솔루션이 표준프레임워크와 연동되는지 오픈플랫폼(OPDC)이 유료로 확인하는 제도입니다. 기준 문서도 다릅니다.
</details>

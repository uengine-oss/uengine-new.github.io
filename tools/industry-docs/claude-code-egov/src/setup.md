# 준비

> 전자정부 표준프레임워크 심플 게시판을 받아 테스트 86건을 통과시킨 뒤, 그 폴더에서 Claude Code를 처음 실행해 프로젝트 구조를 물어봅니다. 마지막으로 `/context`로 아무 설정이 없을 때 Claude가 무엇을 읽고 시작하는지 확인해 둡니다.

!!! tip "이 장의 산출물"
    이 장에서는 파일을 바꾸지 않습니다. 받은 예제를 git 저장소로 만들고 첫 커밋에 태그 `step-01-setup`을 붙여, 이후 장에서 바뀐 점을 비교하는 기준으로 씁니다.

## 무엇을 · 왜

Claude Code는 **실행한 폴더**를 프로젝트로 보고 일합니다. 그 폴더의 코드를 읽고, 그 폴더에서 명령을 실행합니다. 그래서 먼저 예제가 내 PC에서 빌드되고 테스트가 통과하는지 확인합니다. 시작 상태가 깨끗해야 나중에 Claude가 고친 뒤에 생긴 실패를 구별할 수 있습니다.

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="1">**도구 버전을 확인합니다.** JDK 17과 Maven 3.9, Claude Code가 필요합니다.

```bash
java -version
mvn -v | head -1
claude --version
```

이 교재는 Zulu JDK 17.0.17, Maven 3.9.12, Claude Code 2.1.333에서 실행했습니다.
</li>
<li markdown="1">**예제를 받아 git 저장소로 만듭니다.**

```bash
git clone https://github.com/eGovFramework/egovframe-boot-sample-java-config.git egov-board
cd egov-board
rm -rf .git && git init && git add -A && git commit -m "예제 원본"
git tag step-01-setup
```

원래 저장소의 이력을 지우고 새로 시작하는 이유는, 이후 장마다 Claude가 바꾼 것만 `git diff`로 깔끔하게 보기 위해서입니다.
</li>
<li markdown="1">**테스트를 돌립니다.**

```bash
mvn test
```

처음에는 의존 라이브러리를 내려받느라 몇 분 걸립니다. `Tests run: 86, Failures: 0, Errors: 0`과 `BUILD SUCCESS`가 나오면 준비가 끝난 것입니다.
</li>
<li markdown="1">**같은 폴더에서 Claude Code를 실행하고 프로젝트를 물어봅니다.**

```bash
claude
```

```text
이 프로젝트가 무엇인지, 어떤 계층으로 나뉘어 있고 처음 보는 사람은 어디부터 읽으면 되는지 다섯 줄로 알려 줘.
```

Claude는 README와 폴더 구조, Controller · Service · Mapper 파일 이름을 직접 찾아 읽은 뒤 8초 만에 답했습니다(화면의 `Worked for 8s`).

![Claude가 프로젝트를 다섯 줄로 설명한 화면](img/cc-ch1-answer.webp)
</li>
<li markdown="1">**`/context`로 Claude가 무엇을 들고 시작하는지 봅니다.**

```text
/context
```

입력창에 `/`로 시작하는 말을 넣으면 Claude에게 보내는 질문이 아니라 Claude Code의 명령으로 실행됩니다. `/context`는 지금 대화가 차지하는 토큰을 항목별로 보여 줍니다.
</li>
</ol>

## 결과: 답변과 컨텍스트

Claude의 답은 다음과 같았습니다(요약).

| 줄 | 내용 |
|---|---|
| 무엇인가 | 전자정부 표준프레임워크 5.1.0 기반 Spring Boot 3.5 / Java 17 심플 게시판, Thymeleaf · KRDS 화면, 내장 HSQLDB |
| 계층 | `web`(`EgovSampleController`) → `service`(`EgovSampleService`, `impl/EgovSampleServiceImpl`) → `impl/SampleMapper` + MyBatis SQL XML |
| 횡단 관심사 | `config/`의 Java Config(데이터소스 · 트랜잭션 · 매퍼 · AOP · 검증 · 보안 헤더), `exception/`, `pagination/` |
| 읽는 순서 | README → `EgovBootApplication` → `application.properties` → `config/` → Controller → Service → Mapper · SQL → 템플릿 |
| 부가 자료 | `DATABASE/`의 DBMS별 DDL, Docker · k8s 배포 파일, `src/test`의 시험 |

`/context`의 결과에서 눈여겨볼 곳은 **Memory files**입니다. 아직 CLAUDE.md가 없어서 이 항목이 비어 있습니다.

| 항목 | 토큰 |
|---|---|
| System prompt | 3k |
| System tools | 25.5k |
| Skills | 3.4k |
| Messages(질문과 답) | 7.9k |
| **합계** | **39.8k / 1m** |

Claude는 매번 이 정도를 들고 시작하고, 대화가 길어질수록 Messages가 늘어납니다. 3장에서 CLAUDE.md를 만들면 Memory files 항목이 생기고, 그만큼이 **모든 대화에 더해진다**는 것을 숫자로 확인합니다.

!!! note "권한 모드는 자동 모드로 시작합니다"
    Claude Code 2.1.333은 새 세션을 **자동 모드**(`⏵⏵ auto mode on`)로 시작합니다. 자동 모드에서는 파일 수정과 명령 실행을 하나하나 묻지 않고, 별도의 분류 모델이 위험해 보이는 동작만 막습니다. 다음 장에서 이 모드를 바꿔 가며 계획부터 세우는 방법을 익힙니다.

!!! warning "막히면"
    - **`mvn test`가 라이브러리를 받지 못함** — 회사 망에서 `maven.egovframe.go.kr` 또는 Maven 중앙 저장소가 막혀 있는 경우입니다. 프록시를 `~/.m2/settings.xml`에 설정하거나 사내 미러를 쓰세요.
    - **`java -version`이 17이 아님** — `JAVA_HOME`을 JDK 17로 맞춥니다. 예제는 Java 17 문법과 Spring Boot 3.5를 씁니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>Claude Code는 어느 폴더의 코드를 읽나요?</summary>

`claude`를 실행한 폴더(작업 폴더)입니다. 그 폴더가 git 저장소면 저장소 전체가 프로젝트가 됩니다. 다른 폴더의 예제를 다루려면 그 폴더로 이동해서 실행합니다.
</details>

<details class="answer" markdown="1">
<summary>/context의 Memory files 항목은 왜 비어 있었나요?</summary>

프로젝트에 CLAUDE.md도, 자동 메모리도 아직 없기 때문입니다. 3장에서 CLAUDE.md를 만든 뒤 새 세션을 열면 이 항목에 CLAUDE.md와 그 토큰 수가 나타납니다.
</details>

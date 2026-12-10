# 부록 · 문제 해결

> 이 교재를 만들며 실제로 겪은 문제와 해결 방법을 단계별로 정리합니다. 오류 문구는 검색할 수 있도록 화면에 나온 그대로 표기합니다. 각 장의 「막히면」 상자에 있는 내용을 한곳에서 확인할 수 있습니다.

## 쓰는 법

오류 문구로 이 페이지를 검색합니다(Ctrl+F 또는 ⌘+F). 각 항목은 **증상 → 원인 → 조치** 순서로 정리합니다. 조치의 효과를 검증했는지는 「확인」 열에 표시합니다.

## 계획 · 자동 모드 (2장)

| 증상 | 원인 | 조치 | 확인 |
|---|---|---|---|
| Claude가 「관련 시험 클래스 4개만 돌렸고 전체 시험(`mvn test`)은 돌리지 않았습니다」라고 보고합니다 | 시간을 아끼려고 관련 시험만 실행했습니다 | 「전체 시험도 돌려 줘」라고 다시 요청하거나, 5장의 Stop 훅으로 작업을 마치기 전에 전체 시험을 실행하게 합니다 | 확인 |
| Shift+Tab을 눌러도 계획 모드가 나오지 않습니다 | 모드는 auto → manual → accept edits → plan 순서로 전환됩니다 | 화면 아래 표시가 `plan mode on`이 될 때까지 누릅니다 | 확인 |

## CLAUDE.md · 메모리 (3~4장)

| 증상 | 원인 | 조치 | 확인 |
|---|---|---|---|
| `/init` 직후 `/context`의 Memory files에 CLAUDE.md가 없습니다 | CLAUDE.md는 세션을 시작할 때 읽습니다 | `/exit` 후 다시 `claude`를 실행합니다. 새 세션에서는 1.8k 토큰으로 표시됐습니다 | 확인 |
| 자바 파일을 읽어 `java-layers.md`가 로드됐지만 `/context`의 Memory files에는 CLAUDE.md만 있습니다 | 경로 규칙은 대화 중에 로드되므로 이 목록에 표시되지 않습니다(2.1.333 실측) | 대화에 나타나는 `⎿ Loaded java-layers.md` 표시로 확인합니다 | 확인 |
| 적용점검 기준을 찾아 달라고 했더니 민간 솔루션용 「호환성 확인 가이드」 규칙으로 작성했습니다 | 검색으로 공식 적용점검 항목표를 찾지 못했습니다(Claude가 「한계」로 명시했습니다) | 적용점검 가이드 PDF 주소를 알려 주고 다시 작성하도록 요청합니다. Claude가 근거를 바꾸고 잘못 지적한 내용을 스스로 수정했습니다 | 확인 |
| 명령줄에서 포털 PDF를 다운로드하지 못합니다 | 포털이 자동 다운로드를 차단합니다 | Claude가 하위 에이전트로 다운로드해 `pdftotext`로 읽었습니다. 실패하면 브라우저로 다운로드한 PDF의 경로를 알려 줍니다 | 확인 |
| `mvn -o dependency:tree`가 `Cannot access central in offline mode … maven-dependency-plugin`으로 실패합니다 | 오프라인 상태라 플러그인을 다운로드하지 못했습니다 | 온라인에서 `mvn dependency:tree`를 한 번 실행합니다. Claude는 `~/.m2`의 POM을 읽어 대신 확인했습니다 | 확인 |
| 「wrote 2 memories · 1 failed」 | 처음 실행할 때 `MEMORY.md`가 없어 읽기에 실패했습니다 | 무시해도 됩니다. 두 파일은 정상적으로 저장됐습니다 | 확인 |

## 훅: 끝내기 전에 시험 (5장)

| 증상 | 원인 | 조치 | 확인 |
|---|---|---|---|
| `/hooks`에는 `[Project]` Stop 훅이 보이는데 작업을 마쳐도 훅이 실행되지 않습니다. `claude --debug hooks` 로그에 `Skipping SessionStart:startup hook execution - workspace trust not accepted`가 표시됩니다 | 해당 폴더를 신뢰하도록 설정하지 않았습니다. 대화형 세션에서는 신뢰하지 않은 폴더의 훅을 건너뜁니다 | 처음 실행할 때 나오는 신뢰 확인 창에서 「Yes, I trust this folder」를 선택합니다. 창이 뜨지 않으면 아래 상자를 확인합니다 | 확인 |
| Stop 훅의 테스트가 통과하면 화면에 아무것도 표시되지 않아 실행 여부를 알 수 없습니다 | 종료 코드가 0이고 출력이 없으면 별도 표시 없이 통과합니다 | 통과할 때도 `{"systemMessage": "mvn test 통과 (테스트 N건)"}`을 출력하도록 요청합니다. 화면에 `⎿ Stop says: …`로 표시됩니다 | 확인 |
| `src/main/java`만 고쳤는데 훅이 「테스트부터」라는 안내 없이 통과시킵니다 | 훅은 HEAD와 비교해 시험의 변경 여부를 확인합니다. 앞 작업의 시험 파일이 커밋되지 않고 남아 있었습니다 | 작업 하나가 끝날 때마다 커밋합니다. `git status`로 남은 파일을 확인합니다 | 확인 |
| 훅 스크립트가 `jq: command not found`로 실패합니다 | Claude가 만든 셸 훅이 입력 JSON을 `jq`로 읽습니다 | macOS에서는 `brew install jq`, Ubuntu에서는 `sudo apt install jq`를 실행합니다. Windows는 Git Bash에 jq를 설치하거나 훅을 Python으로 작성하도록 요청합니다 | 확인 못 함 |
| 화면의 오류 메시지를 검사하는 시험에서 영어 메시지를 받습니다 | MockMvc 요청에 로케일이 없으면 기본 메시지(영어)를 사용합니다 | 시험 요청에 한국어 로케일을 지정합니다(Claude가 스스로 고쳤습니다) | 확인 |

!!! warning "신뢰 확인 창이 뜨지 않을 때"
    이 교재 제작에 사용한 맥에서는 Claude Code 2.1.333이 처음 여는 폴더에서도 신뢰 확인 창을 띄우지 않았습니다(2.1.323 때는 떴습니다). 그런데도 폴더를 신뢰하지 않았다는 이유로 훅 실행을 건너뛰었습니다. `claude -p`(대화 없는 실행)는 신뢰 확인을 거치지 않아 같은 훅이 실행됐습니다.

    이때는 사용자 설정 파일 `~/.claude.json`을 백업한 뒤, `projects` 아래 **실습 폴더 한 곳**의 `hasTrustDialogAccepted`를 `true`로 바꿨습니다. 새 세션에서는 로그의 신뢰 경고가 사라지고, 작업을 마칠 때 `Stop says: mvn test 통과 (테스트 92건)`이 표시됐습니다. 사용자 전체 설정이므로 Claude에게 맡기지 말고 해당 폴더의 설정만 직접 변경합니다.

## 훅: RTK (6장)

| 증상 | 원인 | 조치 | 확인 |
|---|---|---|---|
| 프로젝트에서 `rtk init`을 실행했더니 훅은 생기지 않고 CLAUDE.md가 137줄 늘었습니다 | RTK 0.42.0의 `rtk init`(`-g` 없이)은 CLAUDE.md에 안내를 추가하고 `.rtk/filters.toml`의 기본 틀만 만듭니다. 훅은 `-g`(사용자 전체 설정)를 지정할 때만 설치합니다 | 프로젝트에만 적용하려면 `.claude/settings.json`에 PreToolUse(Bash) → `rtk hook claude`를 넣어 달라고 요청합니다(6장 프롬프트) | 확인 |
| `.rtk/filters.toml`에 필터를 넣고 `rtk trust`까지 했는데 `mvn test`가 그대로 실행됩니다(`rtk hook check "mvn test"` → `No rewrite`) | RTK 훅은 인식하는 명령만 변환합니다. 프로젝트 필터는 `rtk mvn test`처럼 rtk를 거쳐 실행할 때만 적용됩니다 | `mvn … test`를 `rtk mvn … test`로 변환하는 PreToolUse 훅을 추가합니다(6장에서 Claude가 스스로 만들었습니다) | 확인 |
| `mvn test`의 출력이 줄지 않고 원본 그대로 189KB가 표시됩니다 | 실제 명령이 `cd <폴더>; mvn test`였고, 훅은 `mvn`으로 시작하는 명령만 바꿨습니다 | 「추정하지 말고 확인해」라고 요청해 실제 명령을 확인합니다. `;`, `&&`, `\|\|` 뒤의 `mvn … test`도 변환하도록 수정합니다 | 확인 |
| 자동 모드에서 `classifier gave no verdict … a hook changed this call's input`으로 명령이 거절됩니다 | PreToolUse 훅이 명령을 수정해서 자동 모드 분류기가 판정하지 않았습니다 | 작업은 계속됩니다. 이 실습에서 Claude는 같은 명령을 다시 시도하지 않고 Read 같은 다른 도구로 작업을 마쳤습니다. 해당 명령이 꼭 필요하면 다시 실행하도록 요청합니다. 이때는 변경된 입력으로 판정됩니다 | 확인 |
| `rtk gain --history`에 이 프로젝트와 관계없는 명령이 섞여 보입니다 | RTK 기록은 사용자 단위로 통합됩니다 | 프로젝트 기록만 보려면 `rtk gain --project`를 실행합니다 | 확인 |
| 팀원 PC에서 프로젝트 필터가 적용되지 않습니다 | `rtk trust`는 RTK 사용자 설정에 저장되어 커밋되지 않습니다 | README에 `rtk trust` 한 줄을 적어 두고 팀원이 각자 실행합니다 | 확인 |

## 스킬 (7장)

| 증상 | 원인 | 조치 | 확인 |
|---|---|---|---|
| 스킬로 만든 기능은 커밋됐는데 `.claude/skills`는 커밋되지 않았습니다 | Claude가 스킬 파일을 「이번 작업물이 아니라서」 커밋에서 뺐습니다 | 「스킬도 커밋해 줘」라고 요청합니다. `git status`로 `.claude/`의 미커밋 파일을 확인합니다 | 확인 |
| `/egov-crud`로 만든 뒤 게시판 Controller가 공지사항 Controller를 주입받습니다 | 스킬에 Controller 사이 주입 금지가 없었습니다 | 규칙(`java-layers.md`)과 대조해 수정을 요청하고, 수정 사항을 스킬 단계에도 반영하도록 합니다 | 확인 |
| 공지사항 시험을 추가한 뒤 SAMPLE 기본 키 중복으로 기존 시험 2건이 실패합니다 | 여러 스프링 컨텍스트가 같은 내장 DB(testdb)를 공유해 초기 데이터가 두 번 들어갔습니다 | 시험 DB의 `generateUniqueName`을 활성화합니다(Claude가 스스로 고쳤습니다) | 확인 |

## graphify (8장)

| 증상 | 원인 | 조치 | 확인 |
|---|---|---|---|
| `graphify: command not found` | 프로젝트의 `.venv-graphify`에 설치해 PATH에 등록되지 않았습니다 | `.venv-graphify/bin/graphify`처럼 경로를 지정해 실행합니다. 사용법은 `docs/graphify.md`에 두고 CLAUDE.md에는 한 줄만 남깁니다 | 확인 |
| `graphify claude install` 뒤 CLAUDE.md가 11줄 늘었습니다 | 이 명령은 훅을 설치하면서 CLAUDE.md에 안내를 추가합니다 | 훅만 원하면 `.claude/settings.json`에 PreToolUse 훅 두 개(`hook-guard search` · `read`)를 넣어 달라고 요청합니다 | 확인 |
| 그래프를 먼저 보라는 훅 안내가 표시됐는데 Claude가 grep으로 찾습니다 | graphify의 Claude 훅은 안내(`additionalContext`)만 하며 실행을 막지 않습니다 | 「그래프부터 봐」라고 말하거나 엄격 모드(`graphify install --project --strict`)를 검토합니다 | 안내형 동작은 확인, 엄격 모드는 확인 못 함 |
| 그래프에서 SQL과 화면을 찾을 수 없습니다 | MyBatis 매퍼 XML, Thymeleaf 템플릿, 메서드 본문은 그래프에 들어가지 않습니다 | 호출 흐름은 그래프로 파악하고 SQL과 화면은 grep이나 파일 읽기로 확인합니다 | 확인 |
| 새 세션의 Claude가 CLAUDE.md에 도구 안내 11줄을 덧붙였습니다 | 「CLAUDE.md를 늘리지 마」는 이전 세션의 대화에서만 전달한 요청입니다 | 긴 안내는 `docs/`로 옮기고 CLAUDE.md에는 한 줄만 남깁니다. 팀의 결정은 파일에 기록합니다 | 확인 |

## 예외 상황

이 실습에서 직접 겪지는 않았지만, 환경에 따라 발생할 수 있는 문제를 정리합니다.

| 상황 | 증상 | 조치 |
|---|---|---|
| JDK 버전 | `mvn test`가 `release version 17 not supported`로 실패합니다 | `java -version`으로 확인하고 `JAVA_HOME`을 JDK 17로 지정합니다 |
| 첫 빌드 | 첫 `mvn test` 실행이 오래 걸립니다 | 의존 라이브러리를 처음 다운로드하는 중입니다. 사내망이면 Maven 미러 설정(`~/.m2/settings.xml`)을 먼저 확인합니다 |
| 사내망 · 프록시 | Claude Code 로그인, `mvn`, 웹 검색에서 시간 초과가 발생합니다 | `HTTPS_PROXY` 환경 변수와 Maven 미러를 설정합니다. Claude의 웹 검색이 막히면 공식 문서 PDF를 다운로드해 경로를 알려 줍니다 |
| 사용량 한도 | 사용량 한도에 도달했다는 안내가 나오고 멈춥니다 | 안내된 시각까지 기다리거나 `/model`로 더 작은 모델을 선택합니다. 긴 시험 출력은 6장 RTK로 줄입니다 |
| Windows | 셸 훅에서 경로 · 줄 끝 문제가 발생합니다 | WSL 또는 Git Bash에서 실습하거나, 훅을 Python으로 작성하도록 요청합니다. 훅 명령은 `"$CLAUDE_PROJECT_DIR"`로 시작하게 합니다 |
| 한글 입력 | 터미널에 따라 한글의 마지막 글자가 누락됩니다 | 입력을 마친 뒤 한 번 더 확정(스페이스 등)하고 Enter를 누릅니다. 긴 프롬프트는 붙여 넣습니다 |
| 오래 걸리는 시험 | Stop 훅이 끝나지 않습니다 | 훅의 `timeout`(초)을 시험 시간보다 넉넉하게 설정합니다. 이 실습에서는 600초로 설정했습니다 |

## 알려진 제약

- 모델이 작성하는 문장과 작업 결과는 실행할 때마다 다릅니다. 같은 단계에서 같은 종류의 파일이 생성되는지 비교합니다.
- 예제의 `main` 브랜치는 실행환경 5.1.0 Beta를 사용합니다. 실제 사업에서는 발주 기관이 정한 버전을 따릅니다.
- `/context`의 Memory files 목록에는 경로 규칙이 표시되지 않습니다(2.1.333).
- 훅은 Claude가 아니라 Claude Code가 실행합니다. 훅은 프롬프트의 「끝나면 테스트해」라는 요청과 달리 실행을 건너뛰지 않습니다. 다만 폴더를 신뢰하도록 설정해야 실행됩니다.
- graphify의 Claude 훅은 안내만 합니다. Claude가 따르지 않을 수 있습니다.
- graphify 그래프에는 MyBatis XML과 화면 템플릿이 들어가지 않습니다.

## 이 교재를 찍은 환경

- macOS, Claude Code 2.1.333(Sonnet 5.5), Zulu JDK 17.0.17, Maven 3.9.12 환경에서 2026년 12월 10일에 실습했습니다.
- 실습 폴더는 `/Users/Shared/cc-egov/egov-board`에 두었습니다. 화면 녹화를 위해 tmux에서 Claude Code를 실행했습니다.
- 녹화하는 동안 사용자 전체 설정(`~/.claude/`)은 바꾸지 않았습니다. RTK와 graphify는 실습 프로젝트에만 설정했습니다. 예외로 5장에서 실습 폴더 한 곳의 신뢰 설정(`~/.claude.json`)을 변경했습니다.
- 실습 폴더의 `.claude/settings.local.json`에는 사용자 전체 설정을 변경할 수 있는 명령(`rtk init -g`, `graphify install`)과 `~/.claude/` 파일 편집을 막는 거부 규칙을 두었습니다. `graphify claude install`도 막아 두었지만, 8장의 Claude는 이 규칙에 걸리기 전에 「CLAUDE.md를 늘리지 마」라는 요청에 따라 해당 명령을 사용하지 않았습니다.

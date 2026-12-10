# CLAUDE.md: 늘 지킬 규칙만 짧게

> CLAUDE.md는 Claude Code가 세션을 시작할 때마다 읽는 프로젝트 안내서입니다. `/init`으로 초안을 받은 뒤, 전자정부 표준프레임워크에서 늘 지켜야 할 규칙(계층 · 이름 · 주입 · 예외 · SQL · 하지 말 것)만 넣어 60줄 안으로 다듬고, 이 파일이 모든 대화에 얼마를 더하는지 `/context`로 잽니다.

!!! tip "이 장의 산출물"
    태그 `step-03-claude-md` — 프로젝트 루트의 `CLAUDE.md`(55줄, 약 1.8k 토큰).

## 무엇을 · 왜

2장에서 Claude는 계획서에 "기존 Name/ID 라벨은 그대로 둔다"고 썼고, 사람이 "화면 문자열은 메시지 키로"라고 고쳐 주어야 했습니다. 이런 **프로젝트 규칙**을 대화마다 말하지 않으려면 CLAUDE.md에 적어 둡니다.

다만 CLAUDE.md는 **세션을 시작할 때마다 통째로** 읽힙니다. 길어질수록 모든 대화에서 토큰을 쓰고, 규칙이 많을수록 정작 중요한 규칙이 묻힙니다. 공식 문서도 파일 하나를 200줄 아래로 두라고 권합니다. 그래서 이 장에서는 **늘 지켜야 하는 것만** 넣고, 설계할 때만 필요한 긴 가이드는 4장에서 따로 둡니다.

| CLAUDE.md 위치 | 누구에게 적용되나 |
|---|---|
| `./CLAUDE.md` 또는 `./.claude/CLAUDE.md` | 이 프로젝트를 여는 모든 사람(git에 커밋해 팀이 공유) |
| `./CLAUDE.local.md` | 이 PC의 나에게만(커밋하지 않음) |
| `~/.claude/CLAUDE.md` | 내가 여는 모든 프로젝트 |
| 하위 폴더의 `CLAUDE.md` | 그 폴더의 파일을 다룰 때만 |

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="1">**`/init`으로 초안을 받습니다.**

```text
/init
```

Claude는 README, `.claude/` 설정, 대표 Controller, `application.properties`, 직전 커밋을 읽고 17초 만에 33줄짜리 영어 CLAUDE.md를 만들었습니다. 명령(실행 · 빌드 · 단일 시험 · Docker), 아키텍처(Java Config · 계층 · URL 정책 · 예외 · 페이징), 실무 메모(새 화면 문구는 메시지 파일 세 개에, 검색 조건 변경 시 바꿀 파일 목록)가 들어 있습니다. 2장의 커밋을 읽고 「검색 조건을 바꿀 때 함께 바꿀 파일」을 메모로 넣은 것이 눈에 띕니다.

![/init이 만든 CLAUDE.md 요약](img/cc-ch3-init.webp)
</li>
<li markdown="1">**한국어로 바꾸고 전자정부 규칙을 더하게 합니다.** 길이 제한과 이유를 함께 말합니다.

```text
CLAUDE.md 를 한국어로 바꾸고, 이 프로젝트에서 늘 지켜야 할 전자정부 표준프레임워크 규칙(계층 구조, 클래스 · 메서드 이름, 의존성 주입, 예외 처리, SQL)과 하지 말 것을 더해 줘. 이 파일은 매번 읽히니까 60줄을 넘기지 말고, 자세한 설계 가이드는 다음 단계에서 따로 문서로 만들 거야.
```

Claude는 규칙을 지어내지 않고 `EgovSampleServiceImpl`, `SampleMapper`, `EgovConfigAspect`, 매퍼 XML을 먼저 읽은 뒤, 지금 코드의 패턴에서 규칙을 뽑아 55줄로 다시 썼습니다. 코드에서 확인하지 못한 규칙 하나(`th:utext` 금지)는 README 문구가 근거라고 따로 밝혔습니다.
</li>
<li markdown="1">**새 세션을 열어 `/context`로 비용을 잽니다.** CLAUDE.md는 세션을 시작할 때 읽히므로, 같은 세션에서는 아직 반영되지 않습니다.

```text
/exit
claude
/context
```

**Memory files** 항목에 `CLAUDE.md: 1.8k tokens`가 생겼습니다.

```text
34.5k/1m tokens (3%)
⛁ System prompt: 3.1k (0.3%)
⛁ System tools: 24.6k (2%)
⛁ Memory files: 1.8k (0.2%)
⛁ Skills: 3.3k (0.3%)
⛁ Messages: 1.6k (0.2%)

Memory files · /memory
└ CLAUDE.md: 1.8k tokens
```

1.8k는 이 대화 한 번의 비용이 아니라 **이 프로젝트에서 여는 모든 세션**에 더해지는 비용입니다. 55줄에 1.8k이니, 수백 줄짜리 설계 가이드를 그대로 넣으면 매번 수천~수만 토큰이 늘어납니다.
</li>
<li markdown="1">**커밋합니다.** CLAUDE.md는 팀이 함께 쓰는 파일이므로 git에 넣습니다.
</li>
</ol>

## 산출물: CLAUDE.md의 형식

특별한 문법은 없습니다. 마크다운 제목과 짧은 목록이면 충분합니다. Claude가 바로 따를 수 있게 **구체적인 이름과 금지 사항**으로 씁니다.

```markdown
## 계층 구조 (Controller → Service → Mapper)

- 패키지: `egovframework.example.sample.web` (Controller) → `.service` (인터페이스, VO) → `.service.impl` (`*Impl`, `*Mapper`).
  계층을 건너뛰지 않는다 (Controller가 Mapper 직접 호출 금지).
- 설정은 `config/EgovConfig*` Java Config. XML Context를 새로 만들지 않는다.

## 의존성 주입

- 생성자 주입: `@RequiredArgsConstructor` + `private final` 필드. `@Autowired`/`@Resource` 필드 주입 금지.
- Service 구현체는 `EgovAbstractServiceImpl` 상속 + `@Service`, 로깅은 `@Slf4j`.

## SQL

- 파라미터는 항상 `#{}` 바인딩. `${}` 문자열 치환 금지 (SQL 인젝션).

## 하지 말 것

- 화면 문자열 하드코딩 금지: `message-common{,_ko,_en}.properties` 세 파일에 모두 추가.
- 템플릿에서 `th:utext` 사용 금지 (XSS). `th:text` 사용.
- 기능 변경 시 테스트 누락 금지 (예: 검색조건 추가 = Mapper XML + 템플릿 + 메시지 3종 + Mapper 목록/총건수 테스트 + Controller 테스트).
```

| 절 | 넣은 것 |
|---|---|
| 개요 · 명령어 | 한 줄 개요, 실행 · 빌드 · 단일 시험 · Docker 명령 |
| 계층 구조 | 패키지와 호출 방향, SQL 파일 위치, Java Config |
| 네이밍 | `Egov{도메인}Controller` 등 클래스 이름, `selectXxxList` 등 메서드 이름, `*.do` URL |
| 의존성 주입 | 생성자 주입, `EgovAbstractServiceImpl`, `EgovIdGnrService` |
| 예외 처리 | `BaseRuntimeException`, `processException("info.nodata.msg")`, AOP 후처리 |
| SQL | `#{}`만, 조건 조각 공유, DBMS별 DDL 함께 반영 |
| 하지 말 것 | GET URL 추가, 문자열 하드코딩, `th:utext`, 보안 설정 약화, 시험 누락 |

!!! tip "무엇을 넣고 무엇을 뺄까"
    넣을 것: Claude가 코드만 봐서는 알 수 없는 것(팀의 결정, 금지 사항), 자주 쓰는 명령, 어기면 바로 문제가 되는 규칙. 뺄 것: 코드를 읽으면 알 수 있는 설명, 가끔만 필요한 긴 설계 가이드, 특정 파일에만 해당하는 세부 규칙. 뺀 것들은 4장에서 **필요할 때만 읽히는 곳**으로 옮깁니다.

!!! warning "막히면"
    - **CLAUDE.md를 고쳤는데 Claude가 모르는 것 같음** — CLAUDE.md는 세션을 시작할 때 읽힙니다. `/exit` 후 다시 `claude`를 실행하거나, 지금 세션에서 "CLAUDE.md를 다시 읽어 줘"라고 말합니다.
    - **`@경로`로 다른 문서를 불러오면 작아지지 않나?** — `@docs/guide.md` 같은 가져오기는 시작할 때 함께 읽혀 토큰이 그대로 듭니다. 줄이는 효과가 없습니다(4장 참고).

## 확인 문제

<details class="answer" markdown="1">
<summary>/init 직후 같은 세션의 /context에는 왜 Memory files가 없었나요?</summary>

CLAUDE.md는 세션을 시작할 때 읽히기 때문입니다. `/init`이 파일을 만든 세션에는 아직 들어 있지 않고, 새 세션을 열어야 Memory files에 나타납니다. 이 실습에서는 새 세션에서 1.8k 토큰으로 측정되었습니다.
</details>

<details class="answer" markdown="1">
<summary>팀원 모두에게 적용할 규칙과 나에게만 적용할 습관은 각각 어디에 두나요?</summary>

팀 규칙은 프로젝트의 `CLAUDE.md`에 두고 커밋합니다. 나만의 습관은 `CLAUDE.local.md`(이 프로젝트에서 나만) 또는 `~/.claude/CLAUDE.md`(모든 프로젝트에서 나만)에 둡니다. 4장의 자동 메모리도 나에게만 적용됩니다.
</details>

# 기존 동작을 OpenSpec 명세로

> 원본이 **지금 하는 일**을 OpenSpec 명세로 옮깁니다. 지킬 동작은 기능별 요구사항과 Given/When/Then 시나리오로 적고, 보안 취약점과 원본 결함은 「고칠 것」으로, 코드만으로 확정할 수 없는 규칙은 「질문」으로 나눕니다. 마지막으로 엄격 검증을 통과시키고, 코드만 보고 판단한 결함은 실제 요청으로 확인합니다.

## 1. OpenSpec을 이 프로젝트 안에만 설치하기

새 세션을 열고 요청합니다.

```text
이 프로젝트에 OpenSpec을 설치하고 Claude Code에서 쓸 수 있게 초기화해 줘.
스킬과 설정은 이 프로젝트 안에만 두고, 내 컴퓨터 전역에는 아무것도 설치하지 마.
설치한 버전과 만들어진 파일도 알려 줘.
```

!!! warning "OpenSpec 2.3의 기본 설치 범위는 전역입니다"
    `openspec init --tools claude`를 그대로 실행하면 홈 폴더의 `~/.agents/skills`와 `~/.claude/skills`에 스킬이 설치되어, 이 컴퓨터의 **모든 프로젝트**에 영향을 줍니다. 이 교재의 첫 시도에서도 실제로 전역에 설치되어 이를 되돌렸습니다. 요청에 「이 프로젝트 안에만」을 꼭 넣으세요.

### Claude가 한 일 (31초)

| 순서 | 한 일 |
|---|---|
| 1 | Node 버전, 기존 전역 설치를 확인 — 이미 전역 `openspec`이 있지만 건드리지 않기로 함 |
| 2 | `npm`으로 **프로젝트에** `@fission-ai/openspec` 2.3.0 설치(`package.json`에 버전 고정), `.gitignore`에 `node_modules/` |
| 3 | `openspec init --tools claude --scope project` |
| 4 | 홈 폴더 설정을 바꿀 수 있는 `openspec config profile`은 일부러 실행하지 않음 |

생성된 항목: `openspec/`(config.yaml, specs/, changes/), `.agents/skills/`(스킬 실체), `.claude/skills/`(링크), `package.json`.

## 2. 원본의 동작을 명세로 옮기기

```text
이제 PHP 원본(lib, www, cron, db)이 지금 실제로 하는 일을 OpenSpec 명세로 옮겨 줘.
java-naive 폴더는 보지 마. 기능별로 나눠 openspec/specs 아래에 두고, 요구사항마다
Given/When/Then 시나리오를 적어 고유 ID를 붙여 줘. 화면과 HTTP 응답뿐 아니라 DB 상태,
로그 파일, 메일, 배치 같은 부수 효과도 담아 줘. 보안 취약점이나 원본 결함은 지킬 동작으로
쓰지 말고 '고칠 것' 목록으로 따로 분리해 줘. 확실하지 않은 규칙은 추측하지 말고 코드 위치와
질문으로 남겨 줘. 끝나면 openspec 검증을 돌리고 설치분과 함께 커밋해 줘.
```

### Claude가 한 일 (15분 45초)

| 시간 | 한 일 |
|---|---|
| 0:00 ~ 5:30 | OpenSpec 명세 형식 확인 → `lib` · `db` · `cron` → 공개 화면 → 관리자 영역 순서로 원본 전체를 읽음(출력이 잘리면 나눠 다시 읽음) |
| 5:30 ~ 12:40 | 기능별 명세 19개 작성 — 공통 규칙 · 데이터 기준 · 회원 · 상품 · 장바구니 · 금액과 배송비 · 포인트 · 주문 · 메일 · 주문 상태 · 정산 배치 · 리뷰 · 공지 · 관리자 6개 |
| 12:40 ~ 15:00 | 「고칠 것」과 「질문」 문서에 넣을 코드 줄 번호 재확인 → `FIX-LIST.md` · `OPEN-QUESTIONS.md` 작성 |
| 15:00 ~ 15:45 | `openspec validate` 실행 — 오류 0, 경고 21건(요구사항 본문 500자 초과) → 커밋 `9c94706` |

### 만들어진 것 읽기

[GitHub에서 기능별 명세 19개와 결함·질문 목록 보기](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/openspec)

**명세** — [`openspec/specs/pricing-and-shipping/spec.md`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/openspec/specs/pricing-and-shipping/spec.md)의 첫 요구사항입니다.

```markdown
### Requirement: PRC-001 등급 할인
시스템은 상품 합계에 회원 등급별 할인율을 적용하되 10원 미만을 버려야 한다(SHALL).
- 할인율: `VIP` 5%, `GOLD` 3%, `SILVER`와 그 외 값 0%
- 코드: `lib/price.php:10-32`

#### Scenario: PRC-001-S1 골드 3%
- **GIVEN** 골드 회원, 상품 합계 129,000원이다
- **WHEN** 등급할인을 계산한다
- **THEN** 3,870원이다
```

읽을 때는 **고유 ID**(테스트 이름과 연결됨), **원본 코드 위치**(근거), **구체적인 값**(1장 화면의 −3,870원과 같은 값)의 세 가지를 확인합니다.

**고칠 것** — [`openspec/legacy-baseline/FIX-LIST.md`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/openspec/legacy-baseline/FIX-LIST.md). 항목마다 위치 · 현재 동작 · 영향 · 고칠 방향 · 관련 명세가 있습니다. 예를 들어 `FIX-SEC-01`(무염 MD5 비밀번호)은 「적응형 해시로 바꾸되 기존 계정은 로그인할 때 다시 해시하는 이행 방식 필요」라고 적었고, `FIX-BUG-01`은 1장에서 본 화면 주문 불가입니다.

**질문** — [`openspec/legacy-baseline/OPEN-QUESTIONS.md`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/openspec/legacy-baseline/OPEN-QUESTIONS.md). 명세에는 코드가 실제로 하는 일만 적고, 의도를 알 수 없는 것은 이 문서에 남겼습니다. `Q-01 주문 접수는 어떤 경로가 정답인가`처럼 **사람이 답해야 하는 질문**들입니다.

## 3. 엄격 검증과 결함 실제 확인

Claude가 정리 끝에 「경고 21건이 남았다」, 「일부 결함은 코드만 읽고 판단했다」고 밝혔습니다. 이어서 요청합니다.

```text
경고 21건도 해결해서 strict 검증을 통과시켜 줘. 코드만 읽고 판단한 결함은 원본 서버에
실제로 요청해서 맞는지 확인하고, 확인 결과를 '고칠 것' 목록에 적어 줘. 끝나면 명세 수,
시나리오 수, 지킬 동작과 고칠 것이 각각 몇 개인지 표로 알려 주고 커밋해 줘.
```

### Claude가 한 일

1. OpenSpec 검증기 소스를 열어 경고 기준(요구사항 본문 500자 초과)을 확인했습니다.
2. 실제 요청을 보내기 전에 DB를 덤프하고 `mail.log`를 백업했습니다.
3. 결함을 하나씩 실제 요청으로 확인하고, 요청마다 데이터를 시드 상태로 되돌렸습니다.
4. 확인 중에 **자신이 작성한 명세의 오류**를 찾았습니다. 관리자 화면에서 저장하면 「이동한다」고 적었지만, 실제로는 출력이 이미 시작된 뒤라 `headers already sent` 경고가 화면에 표시된 채 200으로 응답이 끝났습니다. 관련 명세 4개를 실제 동작에 맞게 고쳤습니다.
5. 요구사항 본문을 줄여 엄격 검증을 통과시키고 커밋했습니다(`89e55ab`).

!!! warning "실습에서 실제로 생긴 일: 보안 확인이 안전 장치에 걸렸습니다"
    Claude가 경로 조작으로 설정 파일 읽기 · 비로그인으로 남의 주문 보기 · 인증 없는 내보내기를 **한 번에 묶어** 요청하자, Sonnet 5.5의 안전 장치가 이를 공격 체인으로 판단했습니다. 이후 이 세션은 Sonnet 5가 이어서 답했습니다. Claude는 같은 요청을 다시 보내지 않고 결함마다 응답 코드만 하나씩 확인했습니다.

    보안 결함 확인을 요청할 때는 **공격을 재현하게 하지 말고, 「막혀야 할 요청이 막히는지」를 응답으로 확인하게** 요청하세요. 8장의 보안 시험도 이 방식으로 만듭니다.

!!! note "사용 한도에 걸렸을 때"
    이 작업 중 사용 한도에 걸려 세션이 멈췄습니다. 한도가 풀린 뒤 같은 세션에 「사용 한도 때문에 멈췄던 작업을 이어서 해 줘. git 상태를 먼저 보고 하다 만 엄격 검증 정리부터 끝내 줘」라고 요청해 이어 갔습니다. 작업이 커밋 전에 멈췄다면 **git 상태부터 확인하게** 하면 Claude가 작업이 어디까지 진행됐는지 스스로 파악합니다.

## 결과

[엄격 검증을 통과한 OpenSpec 전체 결과](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/openspec)에서 기능별 요구사항과 시나리오 수를 확인할 수 있습니다.

| 구분 | 수 |
|---|---:|
| 명세 | 19 |
| 지킬 동작(요구사항) | 110 |
| 시나리오 | 240 |
| 고칠 것 — 보안(FIX-SEC) | 16 |
| 고칠 것 — 기능 결함(FIX-BUG) | 10 |
| 질문(Q) | 22 |

`openspec validate --specs --strict` — 19개 모두 오류 0, 경고 0.

## 확인 문제

1. 명세에 「코드가 실제로 하는 일」만 적고 의도를 알 수 없는 것을 질문으로 남긴 이유는 무엇인가요?
2. 화면 주문이 안 되는 동작을 「지킬 동작」으로 적었다면 이후 테스트와 Java 전환에 어떤 일이 생길까요?
3. 엄격 검증 통과가 「명세가 원본과 같다」는 뜻이 아닌 이유는 무엇인가요?

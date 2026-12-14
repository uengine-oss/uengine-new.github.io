# 지킬 동작 공통 테스트

`openspec/specs/` 의 시나리오 240개를 Gherkin(`features/`)과 playwright-bdd 로 실행한다.
테스트 이름 앞의 `CRT-001-S1` 같은 값이 명세의 시나리오 ID 다.

## 교재에서 가져온 파일로 실행하기

[공통 테스트 튜토리얼](https://www.uengine.org/docs/php-java-spec-migration/php-tests.html)의 실습 커밋 `502ad29`에 있는 테스트입니다. [시나리오](features/pricing-and-shipping.feature#L3-L9) → [주문 단계](steps/actions.js#L11) → [주문 요청](support/world.js#L77-L81) → [DB 검증](steps/data.js#L38) 순서로 골드 회원 할인 예시를 읽을 수 있습니다.

**시나리오마다 DB를 초기화합니다.** 데이터가 없는 전용 로컬 실습 환경에서만 실행하세요.

1. [가나상사 PHP 원본](https://github.com/uengine-oss/ganashop-php-legacy)을 새 폴더에 복제합니다.
2. 이 교재의 `tests/`와 [openspec/](../openspec/)을 PHP 원본의 `compose.yaml`과 같은 위치에 복사합니다. 앞 장의 명세에는 공지 조회수와 리뷰 평점 수정 전의 문장이 남아 있지만 시나리오 ID는 같습니다.
3. PHP 원본 폴더에서 아래 명령을 실행합니다. Java 비교는 Java 서버를 별도로 준비한 경우에만 실행하세요.

## 실행

```bash
docker compose up -d                     # 저장소 루트: PHP(18080) + DB(13316)
cd tests
npm install && npx playwright install chromium
npm test                                 # PHP (기본 BASE_URL=http://127.0.0.1:18080)
BASE_URL=http://127.0.0.1:18090 npm test # Java (java-naive/ 에서 jar 를 먼저 띄운다)
npm run coverage                         # 명세 ID 와 테스트 ID 가 맞는지 확인
```

특정 시나리오만: `npm run gen && npx playwright test -g CHK-008`

**DB를 지운다.** 시나리오마다 `db/schema.sql` + `db/02_seed.sql` 을 다시 적용하고, 끝나면 시드 상태로 둔다.
개발용 DB에서만 실행한다. 원격 DB는 `ALLOW_REMOTE_DB_RESET=1` 없이는 거부한다.
`logs/mail.log` 는 실행 전 내용을 보관했다가 끝나면 되돌린다(실행을 강제로 중단하면 되돌리지 못한다).

## 구조

- `features/*.feature` — 명세 capability 마다 하나
- `steps/` — 단계 정의
- `support/` — DB 리셋, 대상 감지(`target.js`), 공통 동작(`world.js`)

대상이 PHP 인지 Java 인지, 메일 로그와 업로드 파일을 어디에 쓰는지는 시작할 때 실제 주문·업로드로 알아낸다.
기본 위치가 아니면 `MAIL_LOG`, `UPLOAD_DIR` 로 지정한다. DB는 `DB_HOST`, `DB_PORT` 등(`support/env.js`).

## 검사 범위

- 화면, HTTP 상태·헤더·본문, DB 상태, 메일 로그, 업로드 파일.
- `openspec/legacy-baseline/FIX-LIST.md` 항목은 검사하지 않는다. 명세 시나리오 안의
  "200 + `headers already sent` 경고"(FIX-BUG-06) 줄도 빼고 DB 결과만 본다.
- 세션 내부 값은 대상 밖에서 볼 수 없어 이후 요청의 동작(로그인 유지, 배지 수 등)으로 확인한다.
- 적립 예정 포인트(PRC-005, PRC-006)는 접수 때 저장되지 않아 구매확정 후 `save_point` 로 확인한다.
- `DAT-*` 의 일부는 스키마·시드만 보므로 대상 서버와 무관하게 같은 결과다.
- 동시 요청 시나리오는 테스트가 DB 행을 잠가 요청들을 한 지점에 모은 뒤 풀어서 재현한다.
- `@php-only` (STL-004-S1~S3): cron 스크립트 전용. PHP 가 아니면 건너뛴다.
  S1·S3 의 실행 명령은 `CRON_COMMAND` 로 바꿀 수 있고, S2·장애 주입 확인은 docker compose 를 쓴다.

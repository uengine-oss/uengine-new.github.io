# settlement-batch Specification

## Purpose
배송완료 후 7일이 지난 주문을 자동으로 구매확정하고 적립 포인트를 지급하는 정산 배치와, 같은 로직을 쓰는 관리자 수동 실행 화면, cron 진입점의 동작을 정의한다. (ID 접두사 `STL`)

- 원본: `lib/settle.php`, `cron/daily_settle.php`, `www/admin/settle.php`
- 관련 질문: Q-06, Q-08, Q-20
- 고객·관리자의 개별 구매확정도 같은 확정 처리(STL-002)를 공유한다.

## Requirements

### Requirement: STL-001 자동 구매확정 대상
시스템은 상태가 `DELIVERED`이고 `dlv_date`가 현재 시각보다 7일(168시간) 초과로 과거인 주문을 자동 구매확정 대상으로 삼아야 한다(SHALL). 대상은 `ord_id` 오름차순으로 처리한다.
- 정확히 7일 전 시각은 대상이 아니다(`dlv_date < NOW() − 7일`).
- 코드: `lib/settle.php:13-26`

#### Scenario: STL-001-S1 시드의 경계
- **GIVEN** 시드 직후이다 (주문 1: 배송완료 8일 전, 주문 3: 배송완료 6일 전)
- **WHEN** 대상을 조회한다
- **THEN** 주문 1만 대상이다

#### Scenario: STL-001-S2 상태가 다르면 제외
- **GIVEN** 배송일이 10일 전이지만 상태가 `SHIPPING`이거나 `CONFIRMED`인 주문이 있다
- **WHEN** 대상을 조회한다
- **THEN** 그 주문들은 대상이 아니다

### Requirement: STL-002 구매확정 처리 조건
시스템은 구매확정 대상 주문 하나를 하나의 트랜잭션으로 확정하고 적립 포인트를 지급해야 한다(SHALL). (고객 확정 ORD-005, 관리자 상태 변경 AOR-002, 자동 배치가 모두 공유한다.)
1. 주문이 없거나 상태가 `DELIVERED`가 아니면 아무 것도 하지 않고 실패(false)로 반환한다.
2. 적립 포인트 = `floor((결제금액 − 총배송비) / 100)` (기준이 0 이하이면 0, PRC-006)
- 코드: `lib/settle.php:28-52`

#### Scenario: STL-002-S1 확정 불가 상태
- **GIVEN** `PAID` 주문이다
- **WHEN** 확정을 시도한다
- **THEN** 실패(false)이고 DB는 변하지 않는다

### Requirement: STL-003 배치 일괄 실행과 건수
시스템은 자동 구매확정 배치가 대상 주문을 순서대로 확정 처리하고 성공한 건수를 반환해야 한다(SHALL). 개별 주문의 실패(이미 변경됨 등)는 건너뛰고 건수에 포함하지 않으며 나머지 처리를 계속한다.
- 코드: `lib/settle.php:13-26`

#### Scenario: STL-003-S1 반복 실행(멱등)
- **GIVEN** 대상이 1건이다
- **WHEN** 배치를 연달아 두 번 실행한다
- **THEN** 첫 실행은 1건, 두 번째 실행은 0건을 반환한다
- **AND** 포인트는 한 번만 적립된다

#### Scenario: STL-003-S2 일부 건너뜀
- **GIVEN** 대상 3건 중 1건이 실행 중에 다른 곳에서 먼저 확정되었다
- **WHEN** 배치를 실행한다
- **THEN** 2건이 반환된다

### Requirement: STL-004 cron 실행과 로그 출력
시스템은 `cron/daily_settle.php`를 CLI에서 실행하면 자동 구매확정 배치를 수행하고 진행 상황을 표준 출력에 남겨야 한다(SHALL).
- CLI가 아닌 환경(웹)에서 실행하면 `cli only`만 출력하고 종료한다.
- 시간대는 `Asia/Seoul`로 설정하고 DB에 연결한다(연결 실패 시 `DB 접속 오류 : ...` 출력 후 종료).
- 출력은 3줄이며 각 줄은 `[YYYY-MM-DD HH:MM:SS] `로 시작한다: `daily_settle start`, `자동 구매확정 {N}건`, `daily_settle end`
- 파일 소스상의 실행 주기는 주석의 crontab 예시(`0 3 * * *`, 매일 03:00, 출력은 `logs/cron.log`에 추가 리다이렉트)이며, 스크립트 자체는 로그 파일을 쓰지 않는다. 실제 스케줄 등록은 이 저장소에 없다(Q-08).
- 코드: `cron/daily_settle.php:1-23`

#### Scenario: STL-004-S1 시드 상태 실행
- **GIVEN** 시드 상태이다
- **WHEN** `php cron/daily_settle.php`를 실행한다
- **THEN** 표준 출력은 `[…] daily_settle start`, `[…] 자동 구매확정 1건`, `[…] daily_settle end` 순서의 세 줄이다
- **AND** 주문 1이 확정되고 회원 1에게 1,290점이 적립된다

#### Scenario: STL-004-S2 웹에서 호출
- **GIVEN** 웹 서버를 통해 실행된다
- **WHEN** 스크립트가 시작된다
- **THEN** `cli only`만 출력되고 DB는 변하지 않는다

#### Scenario: STL-004-S3 대상이 없는 날
- **GIVEN** 대상 주문이 없다
- **WHEN** 배치를 실행한다
- **THEN** `자동 구매확정 0건` 줄이 출력된다

### Requirement: STL-005 관리자 정산 배치 화면
시스템은 `/admin/settle.php`에서 정산 대기 주문 목록을 보여주고, 실행 버튼(POST)으로 같은 자동 구매확정 배치를 수행해야 한다(SHALL). 관리자 인증이 필요하다(AAU-002).
- 대기 목록: STL-001과 같은 조건의 주문을 `ord_id` 순으로 표시(주문번호, 회원명, 배송완료일, 경과일 = 내림한 일수, 결제금액). 없으면 `정산 대기 주문이 없습니다.`
- POST 실행 시 상단에 `정산 배치 완료: {N}건 자동 구매확정 처리`를 표시하고, 대기 목록은 실행 후 상태로 다시 조회한다.
- GET으로는 배치를 실행하지 않는다. 대시보드·통계 화면의 `정산 배치 실행`/`지금 실행` 링크는 이 화면으로 이동할 뿐 실행하지 않는다.
- 안내 문구: 배송완료 후 7일이 지난 주문이 자동 구매확정되며 관리자 정산과 cron 배치는 같은 함수를 사용한다.
- 코드: `www/admin/settle.php:6-50`

#### Scenario: STL-005-S1 대기 목록 조회
- **GIVEN** 시드 상태에서 관리자가 로그인했다
- **WHEN** `GET /admin/settle.php`를 요청한다
- **THEN** 주문 1이 경과일 `8일`로 표시되고 DB는 변하지 않는다

#### Scenario: STL-005-S2 수동 실행
- **GIVEN** 같은 상태이다
- **WHEN** `POST /admin/settle.php`를 보낸다
- **THEN** `정산 배치 완료: 1건 자동 구매확정 처리`가 표시되고 대기 목록은 비어 `정산 대기 주문이 없습니다.`가 된다
- **AND** `admin_log`에 이 POST가 기록된다 (AAU-004)

### Requirement: STL-006 구매확정 DB 반영과 적립
시스템은 확정 대상 주문의 상태를 갱신하고 적립 포인트를 지급해야 한다(SHALL).
3. `DELIVERED` 조건을 다시 건 UPDATE로 `ord_stat='CONFIRMED'`, `conf_date=NOW()`, `save_point={적립 포인트}`를 반영한다. 영향 행이 1이 아니면 롤백하고 실패로 반환한다(동시 처리 방지).
4. 적립 포인트가 0보다 크면 회원에게 적립한다(사유 `구매확정 적립 ({주문번호})`, 관련 주문 있음, PNT-001).
5. 커밋하고 성공(true)을 반환한다. 메일은 보내지 않는다.
- 코드: `lib/settle.php:28-52`

#### Scenario: STL-006-S1 시드 주문 1의 자동 확정
- **GIVEN** 시드 상태이다 (주문 1: 실버 회원 1, 결제 129,000원, 배송비 0, 회원 포인트 15,000)
- **WHEN** 자동 구매확정 배치를 실행한다
- **THEN** 주문 1은 `CONFIRMED`, `conf_date=NOW()`, `save_point=1290`이 된다
- **AND** 회원 1의 포인트는 16,290이 되고 `point_log`에 (+1290, `구매확정 적립 ({주문 1의 번호})`, 주문 1)이 추가된다
- **AND** 주문 3은 변하지 않는다 (6일 경과)

#### Scenario: STL-006-S2 적립이 0인 확정
- **GIVEN** 결제금액이 총배송비 이하인 `DELIVERED` 주문이다
- **WHEN** 확정한다
- **THEN** 주문은 `CONFIRMED`, `save_point=0`이 되고 포인트 변동과 `point_log` 행은 생기지 않는다

#### Scenario: STL-006-S3 동시 확정
- **GIVEN** 같은 `DELIVERED` 주문을 두 프로세스가 동시에 확정한다
- **WHEN** 둘 다 UPDATE를 시도한다
- **THEN** 하나만 영향 행 1로 성공하고 다른 하나는 롤백·실패한다
- **AND** 포인트는 한 번만 적립된다

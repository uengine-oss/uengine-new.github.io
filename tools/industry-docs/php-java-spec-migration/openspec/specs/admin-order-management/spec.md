# admin-order-management Specification

## Purpose
관리자의 주문 조회, 주문 상태 변경, 주문 CSV 내보내기 동작을 정의한다. (ID 접두사 `AOR`)

- 원본: `www/admin/orders.php`, `www/admin/export_orders.php`
- 관련 고칠 것: FIX-BUG-05, FIX-BUG-06, FIX-SEC-07, FIX-SEC-10, FIX-SEC-15 / 관련 질문: Q-05, Q-06, Q-07
- 참고: 주문 상태 변경 POST는 DB 변경 커밋 후 `go()`로 `/admin/orders.php?ord_id={ord_id}`로 이동시키려 하지만, 이 시점에 이미 `inc/head.php`가 HTML 출력을 시작한 뒤라 리다이렉트가 실패한다. 응답은 200으로 끝나고 본문에 `headers already sent` PHP 경고가 그대로 보인다(FIX-BUG-06, 모든 AOR-002 시나리오에 공통으로 적용).

## Requirements

### Requirement: AOR-001 주문 목록과 상세 조회
시스템은 `/admin/orders.php`에서 전체 회원의 주문을 20건씩 보여주고, `?ord_id=N`이면 해당 주문의 상세 패널을 함께 보여줘야 한다(SHALL).
- 정렬 `ord_date DESC, ord_id DESC`, 상태 탭(전체 + 여섯 상태, `stat`이 상태 코드일 때만 필터)
- 목록 행: 주문번호, 주문일, 회원명, 대표 상품명(`외 N건`), 결제금액, 상태, 상세 링크. 없으면 `주문이 없습니다.`
- 상세 패널: 주문번호, 상태, 주문일시, 회원(이름·등급·이메일), 결제금액, 배송지, 상품 행(이름·단가·수량·합계), 상태 변경 폼(여섯 상태 라디오)
- 코드: `www/admin/orders.php:9-19`, `www/admin/orders.php:47-131`

#### Scenario: AOR-001-S1 시드 상태
- **GIVEN** 시드 상태에서 관리자이다
- **WHEN** `GET /admin/orders.php`를 요청한다
- **THEN** 주문 6건이 `ord_date` 최신순으로 표시된다

#### Scenario: AOR-001-S2 상세 패널
- **GIVEN** 시드 상태이다
- **WHEN** `GET /admin/orders.php?ord_id=6`을 요청한다
- **THEN** 이 주문의 회원(`이VIP (VIP) / vip@example.test`), 결제금액 `239,550원`, 배송지 `(63010) 제주 실습로1`이 표시된다

### Requirement: AOR-002 주문 상태 변경 요청 처리
시스템은 `POST /admin/orders.php`(`ord_id`, `ord_stat`)로 주문 상태를 변경해야 한다(SHALL). 응답 동작은 위 참고(FIX-BUG-06)를 따른다.
- 주문이 없으면 `주문을 찾을 수 없습니다.`, 상태값이 여섯 상태가 아니면 `잘못된 주문 상태입니다.`로 처리하고 변경하지 않는다.
- 어떤 전이를 허용해야 하는지, 4번이 취소·확정을 우회하는 문제는 Q-05, FIX-BUG-05
- 처리 결과 메시지(`주문 상태를 {상태명}(으)로 변경했습니다.` 등)는 만들어지지만 리다이렉트 때문에 표시되지 않는다(FIX-BUG-06).
- 코드: `www/admin/orders.php:21-45`

#### Scenario: AOR-002-S1 준비중으로 변경
- **GIVEN** 시드의 주문 5(`PAID`)이다
- **WHEN** `ord_stat=PREPARING`으로 변경한다
- **THEN** `ord_stat='PREPARING'`이 되고 다른 컬럼은 변하지 않는다
- **AND** 응답은 200이고 본문에 `headers already sent` PHP 경고가 포함된다
- **AND** `admin_log`에 이 POST가 기록된다

#### Scenario: AOR-002-S2 잘못된 입력
- **GIVEN** 관리자이다
- **WHEN** 없는 `ord_id` 또는 `ord_stat=FOO`로 POST한다
- **THEN** DB는 변하지 않고 응답은 200이며 본문에 같은 PHP 경고가 포함된다

### Requirement: AOR-003 주문 CSV 파일 형식
시스템은 `GET /admin/export_orders.php`로 전체 주문을 CSV 파일로 내려줘야 한다(SHALL).
- 헤더: `Content-Type: text/csv; charset=CP949`, `Content-Disposition: attachment; filename="orders_{YYYYMMDD_HHMMSS}.csv"`
- 본문 인코딩은 CP949(변환 불가 문자는 근사 변환), 구분자 `,`, 인용 `"`, BOM 없음
- 이 응답은 부수 효과로 DB를 변경하지 않으며 `admin_log`에도 기록되지 않는다(GET).
- 코드: `www/admin/export_orders.php:5-43`
- 접근 통제 부재는 FIX-SEC-07, 수식 주입은 FIX-SEC-15 (이 명세의 대상이 아님)

#### Scenario: AOR-003-S1 파일 헤더
- **GIVEN** 2026-12-11 18:20:05에 요청한다
- **WHEN** 응답을 받는다
- **THEN** `filename="orders_20261211_182005.csv"`, `Content-Type: text/csv; charset=CP949`이다

### Requirement: AOR-004 주문 상태별 부수 효과
시스템은 변경할 상태에 따라 다음 처리를 해야 한다(SHALL).
- 새 상태별 처리:
  1. `DELIVERED`이고 주문의 `dlv_date`가 비어 있음: `ord_stat='DELIVERED'`, `dlv_date=NOW()`
  2. `CONFIRMED`이고 현재 `DELIVERED`: 구매확정 공통 처리(STL-002) — 확정, 적립 포인트 지급
  3. `CANCELLED`이고 현재 `PAID`: 고객 취소와 같은 취소 처리(ORD-004) — 재고 복구, 사용 포인트 환원(사유 `관리자 취소 포인트 환원 ({주문번호})`), `cncl_date=NOW()`
  4. 그 외: `ord_stat`만 지정한 값으로 갱신 (예: `PAID → PREPARING → SHIPPING`)
- 코드: `www/admin/orders.php:21-45`

#### Scenario: AOR-004-S1 배송완료 처리
- **GIVEN** 시드의 주문 6(`SHIPPING`, `dlv_date` 없음)이다
- **WHEN** `ord_stat=DELIVERED`로 변경한다
- **THEN** `ord_stat='DELIVERED'`, `dlv_date=NOW()`가 된다
- **AND** 이 시점부터 7일이 지나면 자동 구매확정 대상이다 (STL-001)

#### Scenario: AOR-004-S2 구매확정 처리
- **GIVEN** 시드의 주문 3(`DELIVERED`)이다
- **WHEN** `ord_stat=CONFIRMED`로 변경한다
- **THEN** 주문은 `CONFIRMED`, `conf_date=NOW()`, `save_point=2365`가 되고 회원 3에게 2,365점이 적립된다

#### Scenario: AOR-004-S3 관리자 취소
- **GIVEN** 시드의 주문 5(`PAID`, 사용 포인트 0)이다
- **WHEN** `ord_stat=CANCELLED`로 변경한다
- **THEN** 주문은 `CANCELLED`, `cncl_date=NOW()`가 된다
- **AND** 상품 1의 재고가 1 늘고 판매수량이 1 줄어든다

### Requirement: AOR-005 주문 CSV 행과 열
시스템은 주문 CSV의 첫 줄에 한글 헤더를, 이후 주문 한 건당 한 줄을 출력해야 한다(SHALL).
- 첫 줄 한글 헤더: `주문번호,주문일,회원,등급,상태,상품금액,등급할인,쿠폰할인,포인트사용,배송비,결제금액,주문상품`
- 주문은 `ord_date DESC, ord_id DESC`, 전 기간·전 상태(취소 포함)
- 값: 주문번호, 주문일 `YYYY.MM.DD`, 회원 이름, 등급명(한글), 상태명(한글), 상품금액, 등급할인, 쿠폰할인, 포인트사용, 배송비(기본+추가), 결제금액(모두 정수), 주문상품은 `상품명x수량`을 ` / `로 연결(주문 시점 상품명, `item_id` 순)
- 코드: `www/admin/export_orders.php:5-43`

#### Scenario: AOR-005-S1 시드 CSV
- **GIVEN** 시드 상태이다
- **WHEN** 내보낸다
- **THEN** 헤더 1줄 + 주문 6줄이 출력된다
- **AND** 주문 6의 줄은 `…,이VIP,VIP,배송중,249000,12450,0,0,3000,239550,{상품명}x1` 형태이다

#### Scenario: AOR-005-S2 여러 상품
- **GIVEN** 한 주문에 상품 A×2, 상품 B×1이 있다
- **WHEN** 내보낸다
- **THEN** 주문상품 칸은 `A상품명x2 / B상품명x1`이다

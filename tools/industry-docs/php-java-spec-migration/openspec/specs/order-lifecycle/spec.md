# order-lifecycle Specification

## Purpose
주문 상태 모델과, 고객이 하는 주문 조회·취소·구매확정의 동작 및 부수 효과(재고, 포인트, 상태/일시)를 정의한다. 관리자 상태 변경은 `admin-order-management`, 자동 구매확정은 `settlement-batch` 명세를 따른다. (ID 접두사 `ORD`)

- 원본: `www/order/*.php`, `lib/order.php`, `lib/settle.php:28-52`
- 관련 고칠 것: FIX-SEC-05, FIX-SEC-10 / 관련 질문: Q-05, Q-06, Q-07

## Requirements

### Requirement: ORD-001 주문 상태 모델
시스템은 주문 상태를 `PAID`(결제완료), `PREPARING`(상품준비중), `SHIPPING`(배송중), `DELIVERED`(배송완료), `CONFIRMED`(구매확정), `CANCELLED`(주문취소) 여섯 가지로 관리해야 한다(SHALL).
- 접수 직후 상태는 `PAID`이다.
- 고객·시스템이 일으키는 전이는 두 가지뿐이다: `PAID → CANCELLED`(고객/관리자), `DELIVERED → CONFIRMED`(고객/배치/관리자). 그 외 전이는 관리자 화면에서만 발생한다.
- 상태별 일시: `ord_date`·`pay_date`(접수), `dlv_date`(`DELIVERED` 전이), `conf_date`(확정), `cncl_date`(취소)
- 코드: `lib/config.php:41-49`, `www/checkout/place.php:63`, `lib/order.php:58-83`, `lib/settle.php:28-52`

#### Scenario: ORD-001-S1 상태 표시
- **GIVEN** 주문 상태 코드가 `SHIPPING`이다
- **WHEN** 주문 목록·상세에 표시한다
- **THEN** `배송중`으로 표시된다

### Requirement: ORD-002 내 주문 목록
시스템은 로그인한 회원에게 본인 주문만 최신순으로 10건씩 보여줘야 한다(SHALL).
- 정렬: `ord_date DESC, ord_id DESC`
- 상태 필터 `stat`: 여섯 상태 코드 중 하나일 때만 적용하고, 그 외 값은 무시한다(전체). 탭: `전체` + 여섯 상태
- 각 행: 주문번호, 주문일(`YYYY.MM.DD`), 대표 상품명(`첫 상품명`, 2건 이상이면 `{첫 상품명} 외 {N-1}건`), 결제금액, 상태 배지, 상세 링크
- 상단 `총 N건의 주문`, 없으면 `주문 내역이 없습니다.`, 페이지 이동 시 `stat` 유지
- 코드: `www/order/list.php:4-67`, `lib/order.php:42-53`

#### Scenario: ORD-002-S1 시드 회원의 목록
- **GIVEN** 시드 상태에서 `gold@example.test`로 로그인했다
- **WHEN** `GET /order/list.php`를 요청한다
- **THEN** `총 2건의 주문`이 표시되고 주문 5(결제완료), 주문 2(주문취소) 순서이다

#### Scenario: ORD-002-S2 상태 필터
- **GIVEN** 같은 회원이다
- **WHEN** `GET /order/list.php?stat=CANCELLED`를 요청한다
- **THEN** 주문 2만 표시된다

#### Scenario: ORD-002-S3 알 수 없는 상태값
- **GIVEN** 같은 회원이다
- **WHEN** `GET /order/list.php?stat=FOO`를 요청한다
- **THEN** 필터 없이 전체 주문이 표시된다

### Requirement: ORD-003 주문 상세 조회
시스템은 `GET /order/view.php?id=N`에서 주문의 상세를 보여줘야 한다(SHALL). 로그인이 필요하다.
- 주문이 없으면 `alert('주문을 찾을 수 없습니다.')` 후 `/order/list.php`로 이동한다.
- 표시: 주문번호, 상태, 주문일시, 결제일시, 배송일시(`dlv_date` 있을 때), 구매확정 일시(있을 때), 취소 일시(있을 때), 수취인/연락처, 배송지 `(우편번호) 주소1 주소2`, 배송메모(있을 때), 상품 행, 금액 요약(상품합계, 등급할인·쿠폰·포인트 사용은 0보다 클 때만, 배송비 기본+추가, 결제금액)
- 코드: `www/order/view.php:5-81`
- 다른 회원의 주문도 조회되는 점은 FIX-SEC-05 (이 명세는 본인 주문 조회를 정의)

#### Scenario: ORD-003-S1 없는 주문
- **GIVEN** 로그인했다
- **WHEN** `GET /order/view.php?id=9999`를 요청한다
- **THEN** `주문을 찾을 수 없습니다.` 후 `/order/list.php`로 이동한다

### Requirement: ORD-004 고객 주문 취소 요청 검증
시스템은 회원이 본인의 `PAID` 주문을 `POST /order/cancel.php`로 취소하면 재고와 사용 포인트를 복구해야 한다(SHALL).
- POST가 아니면 `/order/list.php`로 이동, 로그인이 필요하다.
- 주문이 없거나 다른 회원의 것이면 `alert_back('처리할 수 없는 주문입니다.')`
- 상태가 `PAID`가 아니면 `alert_back('취소할 수 없는 주문입니다.')` (DB 변경 없음)
- 코드: `www/order/cancel.php:5-20`, `lib/order.php:55-83`

#### Scenario: ORD-004-S1 취소 불가 상태
- **GIVEN** 시드의 주문 6(`SHIPPING`)의 소유자이다
- **WHEN** 취소를 요청한다
- **THEN** `취소할 수 없는 주문입니다.` 경고 후 이전 화면으로 돌아가고 DB는 변하지 않는다

#### Scenario: ORD-004-S2 남의 주문
- **GIVEN** 회원 1이 로그인했고 주문 5는 회원 2의 것이다
- **WHEN** `POST /order/cancel.php`로 `ord_id=5`를 보낸다
- **THEN** `처리할 수 없는 주문입니다.`가 표시되고 DB는 변하지 않는다

### Requirement: ORD-005 고객 구매확정
시스템은 회원이 본인의 `DELIVERED` 주문을 `POST /order/confirm.php`로 구매확정하면 주문을 확정하고 적립 포인트를 지급해야 한다(SHALL). 7일 경과 여부와 관계없이 배송완료 직후에도 가능하다.
- POST가 아니면 `/order/list.php`로 이동, 로그인이 필요하다.
- 주문이 없거나 다른 회원의 것이면 `alert_back('처리할 수 없는 주문입니다.')`
- 확정할 수 없는 상태이면 `alert_back('구매확정할 수 없는 주문입니다.')`
- 성공 시 구매확정 공통 처리(STL-002)를 수행하고 `alert('구매가 확정되었습니다.')` 후 `/order/view.php?id={주문 id}`로 이동한다.
- 코드: `www/order/confirm.php:6-21`, `lib/settle.php:28-52`

#### Scenario: ORD-005-S1 배송완료 직후 확정
- **GIVEN** 시드의 주문 3(VIP, `DELIVERED`, 배송완료 6일 전, 결제 236,550원, 배송비 0)의 소유자이다
- **WHEN** 구매확정한다
- **THEN** 주문은 `CONFIRMED`, `conf_date=NOW()`, `save_point=2365`가 된다
- **AND** 회원 3의 포인트가 128,000에서 130,365로 늘고 `point_log`에 (+2365, `구매확정 적립 ({주문번호})`, 해당 주문)이 추가된다
- **AND** `구매가 확정되었습니다.` 후 주문 상세로 이동한다

#### Scenario: ORD-005-S2 확정 불가 상태
- **GIVEN** 시드의 주문 5(`PAID`)의 소유자이다
- **WHEN** 구매확정을 요청한다
- **THEN** `구매확정할 수 없는 주문입니다.`가 표시되고 DB는 변하지 않는다

#### Scenario: ORD-005-S3 이중 확정 방지
- **GIVEN** 같은 `DELIVERED` 주문에 확정 요청이 두 번 도착한다
- **WHEN** 두 요청이 처리된다
- **THEN** 포인트는 한 번만 적립되고 두 번째는 `구매확정할 수 없는 주문입니다.`로 거절된다

### Requirement: ORD-006 주문 상세의 삭제 상품과 버튼
시스템은 주문 상세에서 삭제된 상품 표시와 상태별 버튼을 제공해야 한다(SHALL).
- 삭제된 상품이 포함된 행은 취소선과 `(삭제된 상품)`을 표시하고 링크를 걸지 않는다.
- 버튼: 상태가 `PAID`이면 `주문 취소`(확인창 `주문을 취소하시겠습니까?`), `DELIVERED`이면 `구매 확정`, 항상 `목록으로`
- 코드: `www/order/view.php:5-81`

#### Scenario: ORD-006-S1 배송완료 주문
- **GIVEN** 시드의 주문 1(`DELIVERED`)의 소유자가 로그인했다
- **WHEN** 주문 상세를 본다
- **THEN** 배송일시가 표시되고 `구매 확정` 버튼이 있으며 `주문 취소` 버튼은 없다

#### Scenario: ORD-006-S2 결제완료 주문
- **GIVEN** 시드의 주문 5(`PAID`)의 소유자가 로그인했다
- **WHEN** 주문 상세를 본다
- **THEN** `주문 취소` 버튼이 있고 `구매 확정` 버튼은 없다

#### Scenario: ORD-006-S3 삭제된 상품 포함
- **GIVEN** 주문 상품이 이후 소프트 삭제되었다
- **WHEN** 주문 상세를 본다
- **THEN** 해당 행은 취소선과 `(삭제된 상품)`으로 표시된다

### Requirement: ORD-007 주문 취소 처리와 복구
시스템은 취소가 허용되면 다음 순서로 재고와 포인트를 복구해야 한다(SHALL).
- 성공 시 트랜잭션에서: 주문 행을 잠그고 상태를 다시 확인 → 각 주문상품의 `product.stock += 수량`, `product.sale_cnt = max(sale_cnt − 수량, 0)` → 사용 포인트가 있으면 같은 수만큼 환원(사유 `주문취소 포인트 환원 ({주문번호})`, 관련 주문 있음) → `ord_stat='CANCELLED'`, `cncl_date=NOW()` → 커밋
- 완료 시 `alert('주문이 취소되었습니다. 재고와 사용 포인트는 복구되었습니다.')` 후 `/order/view.php?id={주문 id}`로 이동한다.
- 첫구매 쿠폰, 배송비는 별도 환급 처리가 없다. 메일은 발송하지 않는다.
- 코드: `www/order/cancel.php:5-20`, `lib/order.php:55-83`

#### Scenario: ORD-007-S1 포인트를 쓴 주문 취소
- **GIVEN** 회원이 상품 1×1(재고 17, 판매수량 421)과 포인트 10,000점 사용으로 주문했고 회원 포인트는 32,000이다
- **WHEN** 그 주문을 취소한다
- **THEN** 주문은 `CANCELLED`, `cncl_date=NOW()`가 된다
- **AND** 상품 1의 재고는 18, 판매수량은 420이 된다
- **AND** 회원 포인트는 42,000이 되고 `point_log`에 (+10000, `주문취소 포인트 환원 ({주문번호})`, 해당 주문) 행이 추가된다

#### Scenario: ORD-007-S2 판매수량은 0 아래로 내려가지 않음
- **GIVEN** 상품의 `sale_cnt`가 1인데 주문 수량이 3이다 (수동 조정 등으로 불일치)
- **WHEN** 주문을 취소한다
- **THEN** `sale_cnt`는 0이 된다

#### Scenario: ORD-007-S3 중복 취소 요청
- **GIVEN** 같은 주문에 대해 취소 요청이 두 번 도착한다
- **WHEN** 두 요청이 처리된다
- **THEN** 한 번만 재고·포인트가 복구되고 두 번째는 `취소할 수 없는 주문입니다.`로 거절된다

# checkout-and-order-placement Specification

## Purpose
결제 화면 조회·입력 검증, 주문 접수(재고·포인트·주문번호·금액 스냅샷), 주문 완료 화면의 동작과 그 부수 효과(DB 상태, 메일 기록, 장바구니 정리)를 정의한다. (ID 접두사 `CHK`)

- 원본: `www/checkout/index.php`, `www/checkout/place.php`, `www/checkout/confirm.php`, `lib/order.php:8-20`, `lib/price.php`, `lib/point.php`
- 관련 고칠 것: FIX-BUG-01, FIX-BUG-07, FIX-SEC-03, FIX-SEC-06, FIX-SEC-10 / 관련 질문: Q-01, Q-02, Q-09
- 금액 산식은 `pricing-and-shipping`, 포인트 규칙은 `loyalty-points`, 메일은 `order-notification-mail` 명세를 따른다.

## Requirements

### Requirement: CHK-001 결제 화면 조회
시스템은 로그인한 회원이 `GET /checkout/index.php`로 접근하면 장바구니 내용과 배송지·결제 예정 금액을 보여줘야 한다(SHALL).
- 비로그인은 로그인 화면으로 이동(PLT-002). 장바구니가 비어 있으면 `alert('장바구니에 담긴 상품이 없습니다.')` 후 `/cart/index.php`로 이동한다.
- 배송지 입력란은 회원 정보(우편번호, 주소1, 주소2, 수취인=회원 이름, 연락처=회원 전화)로 채우고, 배송 메모와 사용 포인트는 비어 있다(0).
- 코드: `www/checkout/index.php:5-19`, `www/checkout/index.php:42-110`

#### Scenario: CHK-001-S1 빈 장바구니
- **GIVEN** 로그인했으나 장바구니가 비어 있다
- **WHEN** `GET /checkout/index.php`를 요청한다
- **THEN** `장바구니에 담긴 상품이 없습니다.` 후 `/cart/index.php`로 이동한다

#### Scenario: CHK-001-S2 비로그인
- **GIVEN** 비회원이 장바구니에 상품을 담았다
- **WHEN** `GET /checkout/index.php`를 요청한다
- **THEN** `/member/login.php?return_url=%2Fcheckout%2Findex.php`로 이동한다

### Requirement: CHK-002 결제 화면 입력 검증
시스템은 `POST /checkout/index.php`로 받은 배송·포인트 입력을 검증하고 오류를 화면 상단에 표시해야 한다(SHALL).
- 오류 문구는 이어 붙여 한 줄로 표시한다: `우편번호는 5자리 숫자입니다. `(비었거나 숫자 5자리가 아님), `주소를 입력해 주세요. `, `수취인을 입력해 주세요. `, `연락처를 입력해 주세요. `
- 위 검증에 오류가 없고 사용 포인트가 0보다 크면 포인트 사용 조건(PNT-002)을 검사하고 그 메시지를 덧붙인다.
- 입력값은 유지된 채 금액이 입력 우편번호·사용 포인트 기준으로 다시 계산되어 표시된다.
- 코드: `www/checkout/index.php:21-43`
- 이 화면의 폼이 주문 접수(`place.php`)와 연결되지 않은 문제는 FIX-BUG-01 / Q-01

#### Scenario: CHK-002-S1 우편번호 형식 오류
- **GIVEN** 결제 화면이다
- **WHEN** 우편번호 `1234`로 POST한다
- **THEN** `우편번호는 5자리 숫자입니다.`가 표시되고 입력값이 유지된다

#### Scenario: CHK-002-S2 여러 오류 이어 붙임
- **GIVEN** 결제 화면이다
- **WHEN** 우편번호 `1234`, 주소1·수취인·연락처가 빈 값으로 POST한다
- **THEN** 네 문구가 공백으로 이어져 한 줄로 표시된다
- **AND** 포인트 검사는 수행되지 않는다

#### Scenario: CHK-002-S3 포인트 조건 위반
- **GIVEN** 배송 정보는 올바르고 보유 포인트가 900이다
- **WHEN** 사용 포인트 100으로 POST한다
- **THEN** `포인트는 1,000점 이상 보유 시 사용할 수 있습니다.`가 표시된다

### Requirement: CHK-003 주문 접수 사전 검사
시스템은 로그인한 회원이 `POST /checkout/place.php`로 주문을 접수하면 하나의 트랜잭션에서 재고·포인트·주문 데이터를 처리해야 한다(SHALL). 어느 단계든 실패하면 아무 것도 반영하지 않는다(SHALL).
사전 검사(트랜잭션 전):
- POST가 아니면 `/checkout/index.php`로 이동, 장바구니가 비면 `alert('장바구니에 담긴 상품이 없습니다.')` 후 `/cart/index.php`
- 우편번호·주소1·수취인·연락처 중 하나라도 비면 `alert_back('배송 정보를 올바르게 입력해 주세요.')` (우편번호 5자리 검사는 하지 않음, FIX-BUG-07)
- 포인트 사용 조건 위반이면 해당 메시지로 `alert_back`
- 코드: `www/checkout/place.php:6-95`

#### Scenario: CHK-003-S1 배송 정보 누락
- **GIVEN** 로그인했고 장바구니가 있다
- **WHEN** 수취인을 비워 접수한다
- **THEN** `배송 정보를 올바르게 입력해 주세요.` 경고 후 이전 화면으로 돌아가고 DB는 변하지 않는다

#### Scenario: CHK-003-S2 비로그인·GET
- **GIVEN** 비로그인 상태이다
- **WHEN** `POST /checkout/place.php`를 요청한다
- **THEN** 로그인 화면으로 이동한다
- **AND** 로그인 상태에서 GET으로 요청하면 `/checkout/index.php`로 이동한다

#### Scenario: CHK-003-S3 요청 전에 삭제된 상품
- **GIVEN** 회원 장바구니의 상품 중 하나가 요청 전에 소프트 삭제되었다
- **WHEN** 주문을 접수한다
- **THEN** 삭제된 상품은 장바구니 조회에서 제외되므로 나머지 상품만 주문된다
- **AND** 모두 삭제되었다면 `장바구니에 담긴 상품이 없습니다.` 후 `/cart/index.php`로 이동한다

### Requirement: CHK-004 주문번호 채번
시스템은 주문번호를 `{YYYYMMDD}-{4자리 일련번호}`로 채번해야 한다(SHALL).
- 일련번호는 날짜별로 1부터 시작해 `order_seq`의 `last_seq`를 1씩 올려 발급한다(없으면 1로 생성). 주문 접수 트랜잭션 안에서 수행되어 실패 시 롤백된다.
- 날짜는 서버(PHP) 현재 날짜 기준이다.
- 코드: `lib/order.php:8-20`
- 4자리를 넘는 경우의 처리는 Q-09

#### Scenario: CHK-004-S1 하루 안의 연속 주문
- **GIVEN** 오늘 주문이 아직 없다
- **WHEN** 주문을 두 번 접수한다
- **THEN** 번호는 `YYYYMMDD-0001`, `YYYYMMDD-0002`이다

#### Scenario: CHK-004-S2 날짜가 바뀌면 초기화
- **GIVEN** 어제 `...-0007`까지 발급되었다
- **WHEN** 오늘 첫 주문을 접수한다
- **THEN** 번호는 오늘 날짜의 `-0001`이다

#### Scenario: CHK-004-S3 실패한 접수는 번호를 소모하지 않음
- **GIVEN** 재고 부족으로 접수가 실패했다
- **WHEN** 이후 정상 주문을 접수한다
- **THEN** 실패한 시도는 번호를 소모하지 않았다 (재고 검사가 채번보다 앞서고, 채번도 롤백 대상이다)

### Requirement: CHK-005 주문 금액·상품 스냅샷 저장
시스템은 주문 접수 시 주문 금액 구성요소와 배송 정보를 `orders`에, 상품명·단가·수량을 `order_item`에 저장해야 한다(SHALL).
- `orders`: 회원, 상태 `PAID`, 상품합계, 등급할인, 쿠폰, 사용포인트, 기본배송비, 추가배송비, 결제금액, `save_point=0`, 수취인명·전화·우편번호·주소1·주소2·배송메모(앞뒤 공백 제거), `ord_date`·`pay_date`=현재 시각
- `order_item`: 주문 시점의 상품명·단가를 복사 저장하여 이후 상품 가격·이름 변경이나 삭제와 무관하게 유지
- 코드: `www/checkout/place.php:62-76`

#### Scenario: CHK-005-S1 이후 가격 변경과 무관
- **GIVEN** 주문 후 관리자가 해당 상품의 가격과 이름을 바꿨다
- **WHEN** 고객이 주문 상세를 본다
- **THEN** `order_item`의 주문 당시 상품명·단가가 표시된다

#### Scenario: CHK-005-S2 제주 주문
- **GIVEN** 우편번호 `63010`으로 접수한다
- **WHEN** 주문이 저장된다
- **THEN** `add_dlv_fee=3000`이고 `rcv_zip='63010'`이다

### Requirement: CHK-006 주문 완료 화면
시스템은 `GET /checkout/confirm.php?no={주문번호}`에서 해당 주문의 접수 결과를 보여줘야 한다(SHALL).
- 주문번호로 주문을 찾지 못하면 `alert('주문을 찾을 수 없습니다.')` 후 `/`로 이동한다.
- 표시: 안내 문구 `주문을 접수해 주셔서 감사합니다.`, 주문번호, 상품 행(이미지·상품명·단가·수량·합계), 상품 합계, 등급할인·쿠폰·포인트 사용(0보다 클 때만 행 표시), 배송비(기본+추가), 결제 금액, `주문 내역 보기` 링크
- 코드: `www/checkout/confirm.php:5-52`
- 소유자 확인이 없는 점은 FIX-SEC-06

#### Scenario: CHK-006-S1 접수 직후
- **GIVEN** 주문 `20261211-0001`을 접수했다
- **WHEN** 리다이렉트된 화면을 본다
- **THEN** 주문번호, 상품, 금액 요약이 표시된다

#### Scenario: CHK-006-S2 없는 주문번호
- **GIVEN** 존재하지 않는 번호이다
- **WHEN** `GET /checkout/confirm.php?no=19990101-0001`을 요청한다
- **THEN** `주문을 찾을 수 없습니다.` 후 `/`로 이동한다

### Requirement: CHK-007 결제 화면의 금액 내역
시스템은 결제 화면에 결제 내역과 금액 실시간 갱신을 제공해야 한다(SHALL).
- 결제 내역: 상품 합계, 등급할인(있을 때, 등급명 표시), 첫구매 쿠폰(있을 때), 포인트 사용 입력(보유 포인트 표시, 100 단위), 배송비(기본+추가), 지역 추가배송비(있을 때 별도 행), 결제 예정 금액. 금액은 PRC-005 산식을 따른다.
- 우편번호나 포인트 입력이 바뀌면 `/api/shipping_fee.php`로 배송비·결제금액을 갱신한다(PRC-007).
- 코드: `www/checkout/index.php:5-19`, `www/checkout/index.php:42-110`

#### Scenario: CHK-007-S1 시드 회원의 결제 화면
- **GIVEN** 시드 상태에서 골드 회원(id 2)이 상품 1을 장바구니에 담았다
- **WHEN** `GET /checkout/index.php`를 요청한다
- **THEN** 상품 합계 129,000원, 등급할인(골드) -3,870원, 배송비 0원, 결제 예정 금액 125,130원이 표시된다 (회원 2는 주문 이력이 있어 쿠폰 없음)
- **AND** 수취인 `박골드`, 우편번호 `04524`가 채워져 있다

### Requirement: CHK-008 주문 접수 트랜잭션: 잠금과 재고 확인
시스템은 주문 접수를 하나의 트랜잭션으로 처리하고 어느 단계든 실패하면 아무 것도 반영하지 않아야 한다(SHALL). 먼저 회원과 상품 행을 잠그고 포인트와 재고를 확인한다.
트랜잭션:
1. 회원 행을 잠그고(`FOR UPDATE`) 최신 포인트로 포인트 조건을 다시 검사한다. 위반이면 롤백 후 `alert_back`.
2. 장바구니의 각 상품 행을 잠그고(`FOR UPDATE`) 확인한다. 없거나 삭제된 상품이면 `존재하지 않는 상품입니다.`, 재고가 수량보다 적으면 `재고가 부족합니다: {상품명}` — 롤백 후 `alert_back`. 한 상품이라도 부족하면 전체 주문이 실패한다.
3. 잠금 후 최신 회원 정보로 금액을 재계산한다(PRC-005).

#### Scenario: CHK-008-S1 재고 부족 시 전체 롤백
- **GIVEN** 장바구니에 상품 1×1(재고 충분)과 상품 31×10(재고 5)이 있다
- **WHEN** 주문을 접수한다
- **THEN** `재고가 부족합니다: 가나 마사지 볼 피라미드` 경고 후 이전 화면으로 돌아간다
- **AND** `orders`, `order_item`, `order_seq`, 재고, 포인트, 장바구니, `mail.log`는 모두 변하지 않는다

#### Scenario: CHK-008-S2 처리 중에 삭제된 상품
- **GIVEN** 장바구니 조회 직후, 재고 잠금 전에 상품이 소프트 삭제되었다
- **WHEN** 주문 접수 트랜잭션이 그 상품을 잠금 조회한다
- **THEN** `존재하지 않는 상품입니다.` 경고 후 전체가 롤백된다

#### Scenario: CHK-008-S3 마지막 재고 동시 구매
- **GIVEN** 상품 재고가 1이고 회원 A, B가 동시에 1개씩 주문한다
- **WHEN** 두 요청이 동시에 처리된다
- **THEN** 먼저 잠금을 얻은 쪽만 성공하고 나머지는 `재고가 부족합니다: {상품명}`으로 실패한다
- **AND** 재고는 음수가 되지 않는다

### Requirement: CHK-009 주문 접수 트랜잭션: 주문 기록과 차감
시스템은 확인을 통과한 주문을 다음 순서로 기록하고 커밋해야 한다(SHALL).
4. 주문번호를 채번한다(CHK-004).
5. `orders` 행을 INSERT한다(CHK-005).
6. 각 장바구니 행마다 `order_item`을 INSERT하고 `product.stock -= 수량`, `product.sale_cnt += 수량`을 갱신한다.
7. 사용 포인트가 있으면 `-사용포인트`를 반영한다(PNT-001, 사유 `포인트 사용 ({주문번호})`).
8. 커밋한다.
- 코드: `www/checkout/place.php:6-95`

#### Scenario: CHK-009-S1 포인트 사용
- **GIVEN** 골드 회원(보유 42,000점)이 129,000원 상품을 담고 10,000점 사용을 입력한다
- **WHEN** 주문을 접수한다
- **THEN** `orders.use_point=10000`, `pay_amt=115130`이다
- **AND** 회원 포인트는 32,000이 되고 `point_log`에 (-10000, `포인트 사용 (20261211-0001)`, 해당 주문) 행이 추가된다

### Requirement: CHK-010 주문 접수 후처리
시스템은 커밋 후에 다음 후처리를 수행해야 한다(SHALL).
커밋 후:
9. 회원의 장바구니(`cart` 행)를 모두 삭제한다.
10. 주문 완료 메일을 기록한다(MAL-001).
11. `/checkout/confirm.php?no={주문번호}`로 302 이동한다.
- 코드: `www/checkout/place.php:6-95`

#### Scenario: CHK-010-S1 정상 접수(골드, 포인트 미사용)
- **GIVEN** 골드 회원(id 2, 주문 이력 있음)이 상품 1(129,000원, 재고 18)×1을 담았고 오늘 첫 주문번호가 `20261211-0001` 이다
- **WHEN** 올바른 배송 정보로 `POST /checkout/place.php`를 보낸다
- **THEN** `orders`에 `ord_no=20261211-0001`, `ord_stat=PAID`, `tot_prd_amt=129000`, `grade_dc_amt=3870`, `coupon_amt=0`, `use_point=0`, `dlv_fee=0`, `add_dlv_fee=0`, `pay_amt=125130`, `save_point=0`, `ord_date=pay_date=NOW()` 행이 추가된다
- **AND** `order_item`에 (상품 1, 이름·단가 스냅샷, qty 1, review_yn=N) 행이 추가된다
- **AND** 상품 1의 재고는 17, 판매수량은 1 늘어난다
- **AND** 회원 2의 `cart` 행은 모두 삭제된다
- **AND** `logs/mail.log`에 주문 완료 메일 블록이 추가된다
- **AND** `/checkout/confirm.php?no=20261211-0001`로 302 이동한다

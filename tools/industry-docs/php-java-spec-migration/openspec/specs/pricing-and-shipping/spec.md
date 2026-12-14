# pricing-and-shipping Specification

## Purpose
주문 금액 산식(등급할인, 배송비, 지역 추가배송비, 첫구매 쿠폰, 포인트 사용, 적립 예정 포인트)과 배송비 계산 API를 정의한다. 모든 금액은 원 단위 정수이다. (ID 접두사 `PRC`)

- 원본: `lib/price.php`, `lib/point.php:6-14`, `www/api/shipping_fee.php`, `lib/config.php:29-31`
- 관련 고칠 것: FIX-BUG-04 / 관련 질문: Q-03, Q-04, Q-21

## Requirements

### Requirement: PRC-001 등급 할인
시스템은 상품 합계에 회원 등급별 할인율을 적용하되 10원 미만을 버려야 한다(SHALL).
- 할인율: `VIP` 5%, `GOLD` 3%, `SILVER`와 그 외 값 0%
- 할인액 = `floor(상품합계 × 율(%) / 1000) × 10`
- 비회원은 `SILVER`로 취급한다.
- 코드: `lib/price.php:10-32`

#### Scenario: PRC-001-S1 골드 3%
- **GIVEN** 골드 회원, 상품 합계 129,000원이다
- **WHEN** 등급할인을 계산한다
- **THEN** 3,870원이다

#### Scenario: PRC-001-S2 VIP 5%
- **GIVEN** VIP 회원, 상품 합계 249,000원이다
- **WHEN** 등급할인을 계산한다
- **THEN** 12,450원이다

#### Scenario: PRC-001-S3 10원 미만 버림
- **GIVEN** 골드 회원, 상품 합계 12,345원이다
- **WHEN** 등급할인을 계산한다
- **THEN** `floor(12345×3/1000)=37`이므로 370원이다 (정확한 3% 370.35원에서 10원 미만 버림)

#### Scenario: PRC-001-S4 실버
- **GIVEN** 실버 회원이다
- **WHEN** 등급할인을 계산한다
- **THEN** 0원이다

### Requirement: PRC-002 기본 배송비
시스템은 등급할인 적용 후 상품금액이 50,000원 이상이면 기본 배송비를 0원, 미만이면 3,000원으로 계산해야 한다(SHALL).
- 코드: `lib/price.php:52-61`, `lib/config.php:29-31`, `lib/price.php:96-98`

#### Scenario: PRC-002-S1 경계값
- **GIVEN** 실버 회원이다
- **WHEN** 상품 합계가 49,999원, 50,000원인 주문을 각각 계산한다
- **THEN** 기본 배송비는 각각 3,000원, 0원이다

#### Scenario: PRC-002-S2 등급할인 후 기준
- **GIVEN** 골드 회원, 상품 합계 51,000원이다
- **WHEN** 계산한다
- **THEN** 등급할인 1,530원 → 할인 후 49,470원이므로 기본 배송비는 3,000원이다

### Requirement: PRC-003 지역 추가 배송비
시스템은 배송지 우편번호로 지역을 구분해 추가 배송비를 더해야 한다(SHALL).
- 우편번호에서 숫자가 아닌 문자를 제거한 정수로 판정한다. 비었거나 숫자가 없으면 0으로 보아 일반 지역이다.
- 제주 63000~63644: +3,000원
- 도서산간 23100~23116, 40200~40240, 59766~59790: +5,000원
- 그 외 일반 지역: 0원
- 코드: `lib/price.php:34-73`

#### Scenario: PRC-003-S1 제주
- **GIVEN** 우편번호 `63010`이다
- **WHEN** 추가 배송비를 계산한다
- **THEN** 3,000원이다

#### Scenario: PRC-003-S2 도서산간 경계
- **GIVEN** 우편번호 `23116`, `23117`, `40240`, `40241`, `59766`, `59790`이다
- **WHEN** 각각 계산한다
- **THEN** 각각 5,000, 0, 5,000, 0, 5,000, 5,000원이다

#### Scenario: PRC-003-S3 비정상 입력
- **GIVEN** 우편번호가 빈 값 또는 `abc`이다
- **WHEN** 계산한다
- **THEN** 0원이다

### Requirement: PRC-004 첫구매 쿠폰
시스템은 회원에게 주문 이력이 전혀 없고(취소된 주문 포함) 쿠폰 적용 전 결제금액이 10,000원 이상이면 2,000원을 할인해야 한다(SHALL).
- 쿠폰 적용 전 결제금액 = 상품합계 − 등급할인 + 기본배송비 + 추가배송비 − 사용포인트
- 쿠폰은 별도 쿠폰 테이블 없이 주문 시점에 자동 계산되며, 주문의 `coupon_amt`로만 남는다.
- 코드: `lib/price.php:75-79`, `lib/price.php:102-107`
- 판정 기준(취소 주문 포함 여부, 배송비·포인트 반영)은 Q-03

#### Scenario: PRC-004-S1 첫 주문 적용
- **GIVEN** 주문 이력이 없는 실버 회원, 상품 합계 18,000원, 일반 지역이다
- **WHEN** 계산한다
- **THEN** 쿠폰 적용 전 결제금액은 21,000원(배송비 3,000 포함)이므로 쿠폰 2,000원이 적용된다

#### Scenario: PRC-004-S2 최소 금액 미달
- **GIVEN** 주문 이력이 없는 실버 회원, 상품 합계 6,000원이다
- **WHEN** 계산한다
- **THEN** 쿠폰 적용 전 결제금액은 9,000원이므로 쿠폰은 0원이다

#### Scenario: PRC-004-S3 이력이 있으면 미적용
- **GIVEN** 회원에게 `CANCELLED` 주문 1건만 있다
- **WHEN** 상품 합계 30,000원 주문을 계산한다
- **THEN** 쿠폰은 0원이다

### Requirement: PRC-005 주문 금액 산식
시스템은 주문 금액을 다음 순서로 계산해야 한다(SHALL).
1. `tot_prd_amt` = Σ(현재 단가 × 수량)
2. `grade_dc_amt` = 등급할인(PRC-001)
3. `dlv_fee` = 기본 배송비(PRC-002, 입력은 `tot_prd_amt − grade_dc_amt`)
4. `add_dlv_fee` = 지역 추가 배송비(PRC-003)
5. `use_point` = 사용 포인트(정수)
6. `coupon_amt` = 첫구매 쿠폰(PRC-004)
7. `pay_amt` = `tot_prd_amt − grade_dc_amt + dlv_fee + add_dlv_fee − use_point − coupon_amt`
8. `save_point` = 적립 예정 포인트(PRC-006)
- 코드: `lib/price.php:85-112`

#### Scenario: PRC-005-S1 첫 주문 + 쿠폰
- **GIVEN** 주문 이력 없는 실버 회원, 상품 합계 18,000원, 일반 지역, 포인트 미사용이다
- **WHEN** 계산한다
- **THEN** 등급할인 0, 기본배송비 3,000, 추가배송비 0, 쿠폰 2,000, 결제금액 19,000원, 적립 예정 160점이다

#### Scenario: PRC-005-S2 골드 일반 주문
- **GIVEN** 주문 이력 있는 골드 회원, 상품 합계 129,000원, 일반 지역이다
- **WHEN** 계산한다
- **THEN** 등급할인 3,870, 배송비 0, 쿠폰 0, 결제금액 125,130원, 적립 예정 1,251점이다

#### Scenario: PRC-005-S3 VIP 제주 배송
- **GIVEN** 주문 이력 있는 VIP 회원, 상품 합계 249,000원, 우편번호 `63010`이다
- **WHEN** 계산한다
- **THEN** 등급할인 12,450, 기본배송비 0, 추가배송비 3,000, 결제금액 239,550원, 적립 예정 2,365점이다

#### Scenario: PRC-005-S4 포인트 사용
- **GIVEN** 주문 이력 있는 실버 회원, 상품 합계 40,000원, 일반 지역, 사용 포인트 2,000이다
- **WHEN** 계산한다
- **THEN** 기본배송비 3,000, 결제금액 `40,000+3,000−2,000=41,000`원, 적립 예정 `floor((41,000−3,000)/100)=380`점이다

### Requirement: PRC-006 적립 예정 포인트
시스템은 적립 예정 포인트를 `floor((결제금액 − 총배송비) / 100)`으로 계산하되, 기준이 0 이하이면 0으로 해야 한다(SHALL). 총배송비는 기본배송비와 추가배송비의 합이다.
- 코드: `lib/point.php:6-14`
- 실제 지급은 구매확정 시점이다(STL-002, ORD-005).

#### Scenario: PRC-006-S1 내림
- **GIVEN** 결제금액 19,990원, 총배송비 3,000원이다
- **WHEN** 계산한다
- **THEN** `floor(16,990/100)=169`점이다

#### Scenario: PRC-006-S2 기준이 0 이하
- **GIVEN** 결제금액 3,000원, 총배송비 3,000원이다
- **WHEN** 계산한다
- **THEN** 0점이다

### Requirement: PRC-007 배송비 계산 API 입출력
시스템은 `GET /api/shipping_fee.php`로 입력 금액에 대한 배송비 견적을 JSON으로 돌려줘야 한다(SHALL). 로그인 없이 호출할 수 있다.
- 입력: `zip`(우편번호), `amount`(정수, 기본 0), `grade`(기본 `SILVER`, 로그인 상태면 무시하고 회원 등급 사용), `use_point`(정수, 기본 0)
- 응답: `Content-Type: application/json; charset=UTF-8`, 키 `amount, grade_dc, prd_pay, dlv_fee, add_dlv_fee, total_dlv, use_point, pay_amt` (`total_dlv`=`dlv_fee + add_dlv_fee`)
- 코드: `www/api/shipping_fee.php:7-31`, `www/js/common.js:33-50`

#### Scenario: PRC-007-S1 로그인 회원의 등급 우선
- **GIVEN** 골드 회원이 로그인했다
- **WHEN** `GET /api/shipping_fee.php?amount=100000&grade=VIP`를 요청한다
- **THEN** 골드 기준 `grade_dc=3000`이 계산된다 (쿼리의 `grade`는 무시)

#### Scenario: PRC-007-S2 입력 생략
- **GIVEN** 비로그인 상태이다
- **WHEN** 파라미터 없이 요청한다
- **THEN** `amount=0`, `dlv_fee=3000`, `add_dlv_fee=0`, `pay_amt=3000`이 응답된다

### Requirement: PRC-008 배송비 계산 API 계산식
시스템은 배송비 API가 다음 계산식으로 견적을 만들어야 한다(SHALL).
- 계산: `grade_dc`=등급할인(`amount`), `prd_pay`=`amount − grade_dc`, `dlv_fee`=기본배송비(`prd_pay`), `add_dlv_fee`=추가배송비(`zip`), `pay_amt`=`prd_pay + dlv_fee + add_dlv_fee − use_point`
- 첫구매 쿠폰은 반영하지 않는다.
- 코드: `www/api/shipping_fee.php:7-31`, `www/js/common.js:33-50`
- 결제 화면이 이 API에 이미 할인된 금액을 넘기는 문제는 FIX-BUG-04

#### Scenario: PRC-008-S1 비회원 견적
- **GIVEN** 비로그인 상태이다
- **WHEN** `GET /api/shipping_fee.php?zip=63010&amount=40000&use_point=0`을 요청한다
- **THEN** `{"amount":40000,"grade_dc":0,"prd_pay":40000,"dlv_fee":3000,"add_dlv_fee":3000,"total_dlv":6000,"use_point":0,"pay_amt":46000}` 이 응답된다

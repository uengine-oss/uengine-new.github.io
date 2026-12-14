# shopping-cart Specification

## Purpose
비회원(세션)과 회원(DB)의 장바구니 담기·수량 변경·삭제·조회·병합 동작을 정의한다. (ID 접두사 `CRT`)

- 원본: `lib/cart.php`, `www/cart/*.php`
- 관련 고칠 것: FIX-SEC-10 (삭제가 GET) / 관련 질문: Q-02, Q-15, Q-17
- 저장소: 비회원은 세션 `cart[상품번호]=수량`, 회원은 `cart` 테이블
- 수량 상한은 상품당 99 (`CART_MAX_QTY`)

## Requirements

### Requirement: CRT-001 장바구니 담기
시스템은 `POST /cart/add.php`로 상품을 장바구니에 담을 수 있게 해야 한다(SHALL).
- POST가 아니면 `/product/list.php`로 이동한다.
- 수량은 정수로 변환해 1 미만이면 1, 99 초과면 99로 보정한다. 수량이 없으면 1이다.
- 상품이 없거나 삭제되었으면 `alert_back('상품을 찾을 수 없습니다.')`, 재고가 0 이하이면 `alert_back('품절된 상품입니다.')`
- 담기 성공 시 `alert('장바구니에 담았습니다.')` 후 `/cart/index.php`로 이동한다.
- 코드: `www/cart/add.php:4-22`, `lib/cart.php:10-45`

#### Scenario: CRT-001-S1 품절·삭제·비정상 요청
- **GIVEN** 상품 4(재고 0)와 삭제된 상품이 있다
- **WHEN** 각각 담기를 요청한다
- **THEN** 각각 `품절된 상품입니다.`, `상품을 찾을 수 없습니다.`가 표시되고 장바구니는 변하지 않는다
- **AND** GET으로 요청하면 `/product/list.php`로 이동한다

#### Scenario: CRT-001-S2 수량 보정
- **GIVEN** 재고가 충분한 상품이다
- **WHEN** `qty=0`, `qty=500`으로 각각 담는다
- **THEN** 각각 수량 1, 99로 담긴다

### Requirement: CRT-002 수량 변경
시스템은 `POST /cart/update.php`로 `qty[상품번호]` 배열의 수량을 일괄 변경해야 한다(SHALL).
- 각 수량은 1 미만이면 1, 99 초과면 99로 보정한다.
- 회원은 본인 `cart`의 해당 상품 행만 갱신하고(없는 행은 만들지 않음), 비회원은 세션에 이미 있는 상품만 갱신한다.
- 완료 시 `alert('수량이 수정되었습니다.')` 후 `/cart/index.php`로 이동한다. POST가 아니면 `/cart/index.php`로 이동한다.
- 코드: `www/cart/update.php:4-16`, `lib/cart.php:47-67`

#### Scenario: CRT-002-S1 수량 일괄 변경
- **GIVEN** 회원 1의 장바구니에 상품 6(수량 3), 상품 9(수량 1)이 있다
- **WHEN** `qty[6]=5&qty[9]=0`을 보낸다
- **THEN** 상품 6은 5, 상품 9는 1이 된다
- **AND** `수량이 수정되었습니다.` 후 장바구니로 이동한다

#### Scenario: CRT-002-S2 장바구니에 없는 상품
- **GIVEN** 회원 1의 장바구니에 상품 12가 없다
- **WHEN** `qty[12]=2`를 보낸다
- **THEN** `cart`에 행이 생기지 않는다

### Requirement: CRT-003 장바구니 삭제
시스템은 `GET /cart/remove.php?prd_id=N`으로 장바구니에서 해당 상품을 제거해야 한다(SHALL).
- `prd_id`가 1 이상일 때만 제거를 시도한다. 회원은 `cart` 행 삭제, 비회원은 세션 항목 제거.
- 제거 여부와 관계없이 `alert('삭제되었습니다.')` 후 `/cart/index.php`로 이동한다.
- 코드: `www/cart/remove.php:4-8`, `lib/cart.php:69-79`
- 상태 변경이 GET이라는 점은 FIX-SEC-10

#### Scenario: CRT-003-S1 삭제
- **GIVEN** 회원 1의 장바구니에 상품 6이 있다
- **WHEN** `GET /cart/remove.php?prd_id=6`을 요청한다
- **THEN** 해당 `cart` 행이 삭제되고 `삭제되었습니다.` 후 장바구니로 이동한다

#### Scenario: CRT-003-S2 잘못된 번호
- **GIVEN** 장바구니가 있다
- **WHEN** `GET /cart/remove.php?prd_id=0`을 요청한다
- **THEN** 아무 것도 삭제되지 않지만 `삭제되었습니다.` 후 장바구니로 이동한다

### Requirement: CRT-004 장바구니 조회
시스템은 `GET /cart/index.php`에서 현재 사용자의 장바구니 행과 합계를 보여줘야 한다(SHALL).
- 각 행: 번호, 이미지, 상품명(상세 링크), 현재 단가, 수량 입력(1~99), `단가×수량`, 삭제 링크
- 회원은 `cart_id` 순, 비회원은 세션 저장 순서. 삭제된 상품은 목록에서 제외한다.
- 합계는 `현재 단가×수량`의 합이며 배송비 칸에는 안내 문구 `5만원 이상 무료배송`만 표시한다(실제 배송비는 계산하지 않는다).
- 비어 있으면 `장바구니에 담긴 상품이 없습니다.`와 `상품 둘러보기` 링크를 표시한다.
- 품절이 된 상품도 목록에 남는다(주문 접수에서 막힌다).
- 코드: `www/cart/index.php:4-62`, `lib/cart.php:89-126`

#### Scenario: CRT-004-S1 합계 계산
- **GIVEN** 회원 1의 장바구니에 상품 1(129,000원)×1, 상품 6(29,000원)×2가 있다
- **WHEN** `GET /cart/index.php`를 요청한다
- **THEN** 행 합계 `129,000원`, `58,000원`, 상품 합계 `187,000원`이 표시된다

#### Scenario: CRT-004-S2 삭제된 상품 제외
- **GIVEN** 회원의 장바구니에 담긴 상품이 소프트 삭제되었다
- **WHEN** `GET /cart/index.php`를 요청한다
- **THEN** 그 상품은 표시되지 않고 합계에도 포함되지 않는다

#### Scenario: CRT-004-S3 빈 장바구니
- **GIVEN** 장바구니가 비어 있다
- **WHEN** `GET /cart/index.php`를 요청한다
- **THEN** `장바구니에 담긴 상품이 없습니다.`가 표시된다

### Requirement: CRT-005 로그인·가입 시 장바구니 병합
시스템은 로그인 또는 회원가입에 성공하면 세션 장바구니를 회원 `cart`로 합치고 세션 장바구니를 비워야 한다(SHALL).
- 같은 상품이 이미 회원 장바구니에 있으면 수량을 더하고 99로 제한한다. 없으면 새 행을 INSERT한다(수량 99 제한).
- 세션 장바구니가 비어 있으면 아무 것도 하지 않는다.
- 상품의 판매 가능 여부(삭제·품절)는 이 시점에 확인하지 않는다.
- 코드: `lib/cart.php:140-164`, `www/member/login.php:22`, `www/member/join.php:41`

#### Scenario: CRT-005-S1 병합 합산
- **GIVEN** 세션 장바구니에 상품 6×2, 상품 9×1, 회원 1의 `cart`에 상품 6×3이 있다
- **WHEN** 회원 1이 로그인한다
- **THEN** `cart`의 상품 6은 5, 상품 9는 1이 된다
- **AND** 세션 `cart`는 제거된다

#### Scenario: CRT-005-S2 상한
- **GIVEN** 세션의 상품 6이 60, 회원 `cart`의 상품 6이 50이다
- **WHEN** 로그인한다
- **THEN** 상품 6의 수량은 99이다

### Requirement: CRT-006 장바구니 개수 표시
시스템은 모든 고객 화면 상단의 장바구니 배지에 담긴 상품 종류 수를 표시해야 한다(SHALL).
- 회원: 삭제되지 않은 상품만 센 `cart` 행 수
- 비회원: 세션 `cart`의 항목 수(삭제된 상품도 포함, Q-17)
- 코드: `lib/cart.php:128-135`, `www/inc/header.php:7`, `www/inc/header.php:32`

#### Scenario: CRT-006-S1 회원 배지
- **GIVEN** 회원 1의 `cart`에 삭제되지 않은 상품 2종, 삭제된 상품 1종이 있다
- **WHEN** 임의의 화면을 요청한다
- **THEN** 배지는 `2`이다

#### Scenario: CRT-006-S2 비회원 배지
- **GIVEN** 세션 `cart`에 상품 2종이 있다
- **WHEN** 임의의 화면을 요청한다
- **THEN** 배지는 `2`이다

### Requirement: CRT-007 장바구니 담기 시 수량 누적
시스템은 이미 담긴 상품을 다시 담으면 수량을 누적하고 상한을 적용해야 한다(SHALL).
- 같은 상품이 이미 있으면 수량을 더하고 합계가 99를 넘으면 99로 제한한다. 회원은 `cart`에 INSERT(`regdate=NOW()`) 또는 UPDATE, 비회원은 세션 값을 갱신한다.
- 요청 수량이 재고를 넘는지는 이 단계에서 확인하지 않는다(주문 접수에서 확인, CHK-003).
- 코드: `www/cart/add.php:4-22`, `lib/cart.php:10-45`

#### Scenario: CRT-007-S1 회원이 새 상품 담기
- **GIVEN** 회원 1의 장바구니가 비어 있고 상품 6의 재고가 40이다
- **WHEN** `POST /cart/add.php`로 `prd_id=6&qty=3`을 보낸다
- **THEN** `cart`에 (mem_id=1, prd_id=6, qty=3, regdate=NOW()) 행이 추가된다
- **AND** `장바구니에 담았습니다.` 후 `/cart/index.php`로 이동한다

#### Scenario: CRT-007-S2 같은 상품 누적과 상한
- **GIVEN** 회원 1의 장바구니에 상품 6이 수량 98로 있다
- **WHEN** `qty=5`로 다시 담는다
- **THEN** 수량은 99가 된다 (행은 늘지 않는다)

#### Scenario: CRT-007-S3 비회원 담기
- **GIVEN** 비로그인 상태이다
- **WHEN** `prd_id=6&qty=2`로 담는다
- **THEN** 세션 `cart[6]=2`가 되고 DB는 변경되지 않는다

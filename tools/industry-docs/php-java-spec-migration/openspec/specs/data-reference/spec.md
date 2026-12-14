# data-reference Specification

## Purpose
DB 스키마의 업무 제약과 초기(시드) 데이터가 보장하는 상태를 정의한다. 다른 명세의 시나리오가 "시드 상태"를 전제로 할 때 이 명세를 기준으로 삼는다. (ID 접두사 `DAT`)

- 원본: `db/schema.sql`, `db/02_seed.sql`, `scripts/reset.sh`
- 관련 고칠 것: FIX-SEC-01, FIX-SEC-14 / 관련 질문: Q-09, Q-22

## Requirements

### Requirement: DAT-001 업무 제약을 갖는 핵심 테이블
시스템의 DB는 다음 제약을 만족해야 한다(SHALL).
- `member.email` 유일(탈퇴 회원 포함). `member.grade` 기본 `SILVER`, `point` 기본 0, `admin_yn`·`del_yn` 기본 `N`, `fail_cnt` 기본 0
- `cart (mem_id, prd_id)` 유일 — 회원당 상품 1행
- `orders.ord_no` 유일, 길이 13(`YYYYMMDD-NNNN`). `ord_stat` 기본 `PAID`
- 코드: `db/schema.sql:6-167`

#### Scenario: DAT-001-S1 같은 회원·상품의 장바구니 중복 방지
- **GIVEN** 회원 1의 장바구니에 상품 1이 있다
- **WHEN** 같은 (회원, 상품) 행을 한 번 더 INSERT한다
- **THEN** 유일키 위반으로 거부된다

#### Scenario: DAT-001-S2 탈퇴 회원의 이메일 유일성
- **GIVEN** 탈퇴한 회원의 이메일이 `out_{id}_del@none.test` 형태로 바뀌어 있다
- **WHEN** 이전 이메일로 신규 회원이 INSERT된다
- **THEN** 유일키 위반 없이 새 행이 만들어진다

### Requirement: DAT-002 초기 데이터: 분류와 상품
시스템은 시드 적용 직후 다음 상태를 보장해야 한다(SHALL).
- 분류 8개(C10 오피스 가구, C20 데스크 소품, C30 문구 스테이션, C40 전기/가전, C50 식품/디저트, C60 생활용품, C70 스포츠/건강, C80 기타), 모두 사용 중
- 상품 36개(id 1~36), 모두 미삭제. 품절(재고 0) 7개: id 4, 7, 10, 19, 23, 28, 33. 저재고(1~5) 1개: id 31(재고 5)
- 코드: `db/02_seed.sql:21-111`
- `scripts/reset.sh`는 스키마와 시드를 다시 적용하고 상품·회원·주문·공지 건수를 출력한다 (`scripts/reset.sh:6-17`)

#### Scenario: DAT-002-S1 시드 직후 건수
- **GIVEN** 시드가 적용되었다
- **WHEN** 각 테이블 건수를 센다
- **THEN** 분류 8, 상품 36, 회원 4, 주문 6, 공지 4이다

### Requirement: DAT-003 주문 부속·이력 테이블 제약
시스템의 DB는 주문 부속·이력 테이블이 다음 제약을 만족해야 한다(SHALL).
- `order_item`은 주문 시점의 상품명·단가를 보관하는 스냅샷이며 `review_yn` 기본 `N`
- `order_seq (seq_dt)` 일자별 마지막 일련번호
- `product.del_yn` 기본 `N`(소프트 삭제), `notice.del_yn` 기본 `N`
- `point_log`는 변동 포인트(부호 있음)·사유·관련 주문(nullable)을 기록한다
- `admin_log`는 관리자 POST 이력(관리자 id nullable, URI, POST JSON, IP, 일시)을 기록한다
- 모든 테이블은 InnoDB, `utf8mb4`
- 코드: `db/schema.sql:6-167`

#### Scenario: DAT-003-S1 주문 상품 스냅샷 보존
- **GIVEN** `order_item`에 단가 129,000원으로 저장된 행이 있다
- **WHEN** 해당 상품의 가격이 변경된다
- **THEN** `order_item.unit_price`는 129,000원 그대로이다

### Requirement: DAT-004 초기 데이터: 회원과 공지
시스템은 시드 적용 직후 회원과 공지 데이터를 보장해야 한다(SHALL).
- 회원 4명: silver(id 1, SILVER, 15,000점), gold(id 2, GOLD, 42,000점), vip(id 3, VIP, 128,000점), admin(id 4, 관리자, 0점). 이메일은 `{silver|gold|vip|admin}@example.test`, 비밀번호는 모두 `demo1234`
- 공지 4개(첫 번째만 고정 공지)
- 코드: `db/02_seed.sql:21-111`

#### Scenario: DAT-004-S1 시드 계정으로 로그인
- **GIVEN** 시드가 적용되었다
- **WHEN** `silver@example.test`/`demo1234`로 회원 로그인하고 `admin@example.test`/`demo1234`로 관리자 로그인한다
- **THEN** 두 로그인 모두 성공한다
- **AND** 실버 회원의 보유 포인트는 15,000이다

### Requirement: DAT-005 초기 데이터: 주문
시스템은 시드 적용 직후 다음 주문 6건과 주문번호 일련번호를 보장해야 한다(SHALL).
- 주문 6개(상대 일자 기준 생성): 
  1. 회원 1, 상품 1, `DELIVERED`, 배송완료일 = 8일 전
  2. 회원 2, 상품 1, `CANCELLED`
  3. 회원 3, 상품 5, `DELIVERED`, 배송완료일 = 6일 전
  4. 회원 1, 상품 13, `CONFIRMED`, 적립예정 180점
  5. 회원 2, 상품 1, `PAID`
  6. 회원 3, 상품 5, `SHIPPING`, 우편번호 `63010`(제주), 추가배송비 3,000원
- `order_seq`는 시드 주문번호의 일자별 최대 일련번호로 채워진다
- 코드: `db/02_seed.sql:21-111`

#### Scenario: DAT-005-S1 자동 구매확정 경계
- **GIVEN** 시드가 적용되었다
- **WHEN** 주문 1과 주문 3의 배송완료 경과일을 비교한다
- **THEN** 주문 1은 7일을 넘겼고 주문 3은 넘기지 않았다

#### Scenario: DAT-005-S2 시드 금액
- **GIVEN** 시드가 적용되었다
- **WHEN** 주문 3(VIP, 249,000원)과 주문 6(VIP, 제주)의 금액을 본다
- **THEN** 두 주문의 등급할인은 12,450원이다
- **AND** 주문 3의 결제금액은 236,550원, 주문 6의 결제금액은 239,550원(배송비 0 + 추가배송비 3,000)이다

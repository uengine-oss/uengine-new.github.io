# reviews Specification

## Purpose
상품 상세의 리뷰 표시, 리뷰 작성 자격, 리뷰 작성 처리와 100점 적립 부수 효과를 정의한다. (ID 접두사 `RVW`)

- 원본: `www/product/view.php:18-40`, `www/product/view.php:95-145`, `www/product/review_write.php`
- 관련 고칠 것: FIX-BUG-02, FIX-BUG-08, FIX-SEC-03, FIX-SEC-10 / 관련 질문: Q-13

## Requirements

### Requirement: RVW-001 리뷰 목록과 평점
시스템은 상품 상세에서 해당 상품의 리뷰 수, 평균 평점과 최근 리뷰 10건을 보여줘야 한다(SHALL).
- 제목에 `상품리뷰 ({건수})`, 평점은 `AVG(score)`를 소수 첫째 자리까지 반올림(리뷰가 없으면 0)하여 `★` 표시와 `({값})`으로 보여준다.
- 리뷰 행: 별점, 작성자 이름 마스킹(PLT-005), 작성일시(`YYYY-MM-DD HH:MM`), 본문
- 정렬: `regdate DESC, rv_id DESC`, 최대 10건. 작성자가 탈퇴해도 리뷰는 남는다.
- 리뷰가 없으면 `아직 리뷰가 없습니다.`
- 본문 출력 방식(HTML 이스케이프 부재)은 FIX-SEC-03
- 코드: `www/product/view.php:19-26`, `www/product/view.php:95-113`

#### Scenario: RVW-001-S1 평점 계산
- **GIVEN** 상품에 점수 5, 4, 4인 리뷰가 있다
- **WHEN** 상품 상세를 본다
- **THEN** `상품리뷰 (3)`과 평균 `4.3`이 표시된다

#### Scenario: RVW-001-S2 리뷰 없음
- **GIVEN** 상품에 리뷰가 없다
- **WHEN** 상품 상세를 본다
- **THEN** `아직 리뷰가 없습니다.`와 평점 `0`(☆☆☆☆☆)이 표시된다

#### Scenario: RVW-001-S3 작성자 마스킹
- **GIVEN** 작성자 이름이 `김실버`이다
- **WHEN** 리뷰를 표시한다
- **THEN** 작성자는 `김*버`로 표시된다

### Requirement: RVW-002 리뷰 작성 폼 노출
시스템은 로그인 회원이 상품 상세를 볼 때, 그 상품의 구매확정 주문 항목 중 가장 최근 항목(`item_id` 최대)이 아직 리뷰되지 않았다면(`review_yn='N'`) 리뷰 작성 폼을 보여줘야 한다(SHALL).
- 폼 안내: `구매확정된 상품에 한 해 리뷰를 작성할 수 있습니다. 리뷰를 작성하면 적립금 100점이 지급됩니다.`
- 폼 입력: 평점 5~1(기본 5), 내용(필수), 숨은 값 `item_id`
- 로그인했지만 자격이 없으면 `구매확정 후 이 상품을 리뷰하실 수 있습니다.` 문구만 보여주고, 비회원에게는 아무 것도 보여주지 않는다.
- 자격 대상은 본인의 `CONFIRMED` 주문에 포함된 해당 상품 항목이다.
- 코드: `www/product/view.php:28-40`, `www/product/view.php:115-144`
- 폼이 상품번호를 본문에 담지 않는 문제는 FIX-BUG-02

#### Scenario: RVW-002-S1 자격 있음
- **GIVEN** 회원 1이 상품 13을 구매확정했고 해당 항목의 `review_yn='N'`이다 (시드의 주문 4)
- **WHEN** `GET /product/view.php?id=13`을 요청한다
- **THEN** 리뷰 작성 폼이 표시된다

#### Scenario: RVW-002-S2 이미 리뷰함
- **GIVEN** 같은 항목의 `review_yn='Y'`이다
- **WHEN** 상품 상세를 본다
- **THEN** 폼 대신 `구매확정 후 이 상품을 리뷰하실 수 있습니다.`가 표시된다

#### Scenario: RVW-002-S3 확정 전
- **GIVEN** 회원이 상품을 주문했으나 상태가 `DELIVERED`이다
- **WHEN** 상품 상세를 본다
- **THEN** 폼이 없고 안내 문구만 표시된다

#### Scenario: RVW-002-S4 비회원
- **GIVEN** 비로그인 상태이다
- **WHEN** 상품 상세를 본다
- **THEN** 리뷰 작성 폼도 안내 문구도 표시되지 않는다

### Requirement: RVW-003 리뷰 작성 요청 처리
시스템은 `POST /product/review_write.php`로 요청이 오면 검증 후 리뷰를 저장하고 100점을 적립해야 한다(SHALL).
- POST가 아니면 `alert('잘못된 접근입니다.')` 후 `/product/list.php`로 이동한다. POST는 로그인이 필요하다.
- 입력: `prd_id`, `item_id`, `score`(기본 5), `content`(앞뒤 공백 제거). `score`가 1~5 밖이면 5로 보정한다.
- 코드: `www/product/review_write.php:5-45`

#### Scenario: RVW-003-S1 점수 보정
- **GIVEN** 작성 자격이 있다
- **WHEN** `score=9`로 POST한다
- **THEN** 저장되는 점수는 5이다

#### Scenario: RVW-003-S2 GET 접근
- **GIVEN** 임의의 사용자이다
- **WHEN** `GET /product/review_write.php`를 요청한다
- **THEN** `잘못된 접근입니다.` 후 `/product/list.php`로 이동한다

### Requirement: RVW-004 리뷰 작성 검증
시스템은 리뷰 작성 시 다음 순서로 검증하고 해당 메시지를 돌려줘야 한다(SHALL).
- 검증 순서와 메시지(모두 `alert_back`):
  1. 내용이 비어 있음: `리뷰 내용을 입력해 주세요.`
  2. 항목이 본인 주문의 `CONFIRMED` 항목이 아님: `리뷰를 작성할 수 없는 주문입니다.`
  3. 항목의 상품번호가 `prd_id`와 다름: `상품 정보가 일치하지 않습니다.`
  4. 같은 항목·회원의 리뷰가 이미 있음: `이미 작성한 리뷰입니다.`
- 코드: `www/product/review_write.php:5-45`

#### Scenario: RVW-004-S1 빈 내용
- **GIVEN** 작성 자격이 있다
- **WHEN** 내용을 공백만 담아 POST한다
- **THEN** `리뷰 내용을 입력해 주세요.` 경고 후 이전 화면으로 돌아가고 DB는 변하지 않는다

#### Scenario: RVW-004-S2 남의 항목 또는 미확정 항목
- **GIVEN** `item_id`가 다른 회원의 항목이거나 `CONFIRMED`가 아닌 주문의 항목이다
- **WHEN** POST한다
- **THEN** `리뷰를 작성할 수 없는 주문입니다.`가 표시된다

#### Scenario: RVW-004-S3 상품 불일치
- **GIVEN** 항목의 상품이 13이다
- **WHEN** `prd_id=5`로 POST한다
- **THEN** `상품 정보가 일치하지 않습니다.`가 표시된다

#### Scenario: RVW-004-S4 중복 작성
- **GIVEN** 이미 리뷰가 있는 항목이다
- **WHEN** 다시 POST한다
- **THEN** `이미 작성한 리뷰입니다.`가 표시되고 포인트는 추가 적립되지 않는다

### Requirement: RVW-005 리뷰 저장과 포인트 적립
시스템은 검증을 통과한 리뷰를 저장하고 100점을 적립해야 한다(SHALL).
- 성공 시: `review` INSERT(`prd_id`, `mem_id`, `item_id`, `score`, `content`, `regdate=NOW()`) → `order_item.review_yn='Y'` → 포인트 +100(사유 `리뷰 작성 적립`, 관련 주문 없음) → `alert('리뷰를 작성해 주셔서 감사합니다.')` 후 `/product/view.php?id={prd_id}`로 이동
- 위 세 쓰기는 하나의 트랜잭션이 아니다(FIX-BUG-08). 메일은 보내지 않는다.
- 코드: `www/product/review_write.php:5-45`

#### Scenario: RVW-005-S1 정상 작성
- **GIVEN** 회원 1이 구매확정된 상품 13의 항목(시드 주문 4의 항목)을 리뷰할 수 있다
- **WHEN** `prd_id=13`, `item_id={해당 항목}`, `score=4`, `content=좋아요`를 POST한다
- **THEN** `review`에 행이 추가된다
- **AND** 해당 `order_item.review_yn='Y'`가 된다
- **AND** 회원 1의 포인트가 15,000에서 15,100이 되고 `point_log`에 (+100, `리뷰 작성 적립`, ord_id NULL)이 추가된다
- **AND** `리뷰를 작성해 주셔서 감사합니다.` 후 상품 13 상세로 이동한다

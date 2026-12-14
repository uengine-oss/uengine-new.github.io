Feature: checkout-and-order-placement - 결제 화면과 주문 접수

  Scenario: CHK-001-S1 빈 장바구니
    Given "실버" 회원으로 로그인했다
    When GET "/checkout/index.php" 을 요청한다
    Then "장바구니에 담긴 상품이 없습니다." 경고 후 "/cart/index.php" 로 이동한다

  Scenario: CHK-001-S2 비로그인
    Given 장바구니에 "1x1" 를 담았다
    When GET "/checkout/index.php" 을 요청한다
    Then "/member/login.php?return_url=%2Fcheckout%2Findex.php" 로 302 이동한다

  Scenario: CHK-002-S1 우편번호 형식 오류
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When POST "/checkout/index.php" 에 "rcv_zip=1234&rcv_addr1=주소 하나&rcv_name=받는이&rcv_tel=010-9" 을 보낸다
    Then ".err" 영역에 "우편번호는 5자리 숫자입니다." 가 보인다
    And 입력란 "input[name=rcv_zip]" 의 값은 "1234" 이다
    And 입력란 "input[name=rcv_addr1]" 의 값은 "주소 하나" 이다
    And 입력란 "input[name=rcv_name]" 의 값은 "받는이" 이다
    And 입력란 "input[name=rcv_tel]" 의 값은 "010-9" 이다

  Scenario: CHK-002-S2 여러 오류 이어 붙임
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When POST "/checkout/index.php" 에 "rcv_zip=1234&rcv_addr1=&rcv_name=&rcv_tel=&use_point=150" 을 보낸다
    Then ".err" 영역의 텍스트는 "우편번호는 5자리 숫자입니다. 주소를 입력해 주세요. 수취인을 입력해 주세요. 연락처를 입력해 주세요." 이다
    And 화면에 "포인트는 100점 단위" 가 보이지 않는다

  Scenario: CHK-002-S3 포인트 조건 위반
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET point = 900 WHERE mem_id = 1
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When POST "/checkout/index.php" 에 "rcv_zip=04524&rcv_addr1=a&rcv_name=b&rcv_tel=c&use_point=100" 을 보낸다
    Then ".err" 영역에 "포인트는 1,000점 이상 보유 시 사용할 수 있습니다." 가 보인다

  Scenario: CHK-003-S1 배송 정보 누락
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When "rcv_name=" 값으로 주문을 접수한다
    Then "배송 정보를 올바르게 입력해 주세요." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: CHK-003-S2 비로그인·GET
    When POST "/checkout/place.php" 을 빈 본문으로 보낸다
    Then "/member/login.php?return_url=%2Fcheckout%2Fplace.php" 로 302 이동한다
    Given "실버" 회원으로 로그인했다
    When GET "/checkout/place.php" 을 요청한다
    Then "/checkout/index.php" 로 302 이동한다

  Scenario: CHK-003-S3 요청 전에 삭제된 상품
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1, 6x1" 가 담겨 있다
    And DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 1
      """
    When 주문을 접수한다
    Then DB에서 "SELECT GROUP_CONCAT(prd_id) FROM order_item WHERE ord_id = 7" 의 값은 "6" 이다
    Given 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then "장바구니에 담긴 상품이 없습니다." 경고 후 "/cart/index.php" 로 이동한다
    And DB의 "orders" 행은 7 개다

  Scenario: CHK-004-S1 하루 안의 연속 주문
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 주문을 접수해 두었다
    And 회원 1 의 장바구니에 "9x1" 가 담겨 있다
    And 주문을 접수해 두었다
    Then DB에서 "SELECT GROUP_CONCAT(ord_no ORDER BY ord_id) FROM orders WHERE ord_id > 6" 의 값은 "{today}-0001,{today}-0002" 이다

  Scenario: CHK-004-S2 날짜가 바뀌면 초기화
    Given DB에 다음을 반영했다:
      """
      INSERT INTO order_seq (seq_dt, last_seq) VALUES (DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 1 DAY), '%Y%m%d'), 7)
      ON DUPLICATE KEY UPDATE last_seq = 7
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB에서 "SELECT ord_no FROM orders WHERE ord_id = 7" 의 값은 "{today}-0001" 이다

  Scenario: CHK-004-S3 실패한 접수는 번호를 소모하지 않음
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "31x10" 가 담겨 있다
    When 주문을 접수한다
    Then "재고가 부족합니다: 가나 마사지 볼 피라미드" 경고 후 이전 화면으로 돌아간다
    Given DB에 다음을 반영했다:
      """
      UPDATE cart SET qty = 1 WHERE mem_id = 1
      """
    When 주문을 접수한다
    Then DB에서 "SELECT ord_no FROM orders ORDER BY ord_id DESC LIMIT 1" 의 값은 "{today}-0001" 이다

  Scenario: CHK-005-S1 이후 가격 변경과 무관
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 주문을 접수해 두었다
    And 관리자로 로그인했다
    When POST "/admin/products.php" 에 "act=mod&prd_id=6&cate_cd=C20&prd_nm=바뀐 이름&price=99000&stock=10&prd_desc=" 을 보낸다
    Then DB의 "product WHERE prd_id = 6" 행은 다음과 같다:
      | prd_nm | 바뀐 이름 |
      | price  | 99000     |
    When GET "/order/view.php?id=7" 을 요청한다
    Then ".cart_list tbody" 영역에 "가나 데스크 트레이 3단" 가 보인다
    And ".cart_list tbody" 영역에 "29,000원" 가 보인다
    And ".cart_list tbody" 영역에 "바뀐 이름" 가 보이지 않는다

  Scenario: CHK-005-S2 제주 주문
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    When "rcv_zip=63010" 값으로 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | add_dlv_fee | 3000  |
      | rcv_zip     | 63010 |

  Scenario: CHK-006-S1 접수 직후
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then "/checkout/confirm.php?no={today}-0001" 로 302 이동한다
    When GET "/checkout/confirm.php?no={today}-0001" 을 요청한다
    Then 화면에 "주문을 접수해 주셔서 감사합니다." 가 보인다
    And 화면에 "주문번호 {today}-0001" 가 보인다
    And ".cart_list tbody" 영역에 "가나 회전형 사무용 의자" 가 보인다
    And ".order_summary .row" 목록은 순서대로 다음을 담고 있다:
      | 상품 합계 129,000원 |
      | 등급할인 -3,870원   |
      | 배송비 0원          |
      | 결제 금액 125,130원 |
    And "a[href='/order/list.php'].btn" 영역의 텍스트는 "주문 내역 보기" 이다

  Scenario: CHK-006-S2 없는 주문번호
    When GET "/checkout/confirm.php?no=19990101-0001" 을 요청한다
    Then "주문을 찾을 수 없습니다." 경고 후 "/" 로 이동한다

  Scenario: CHK-007-S1 시드 회원의 결제 화면
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When GET "/checkout/index.php" 을 요청한다
    Then ".order_summary .row" 목록은 순서대로 다음을 담고 있다:
      | 상품 합계 129,000원        |
      | 등급할인 (골드) -3,870원   |
      | 포인트 사용                |
      | 배송비 0원                 |
      | 결제 예정 금액 125,130원   |
    And ".order_summary" 영역에 "(보유 42,000점)" 가 보인다
    And 입력란 "input[name=rcv_name]" 의 값은 "박골드" 이다
    And 입력란 "input[name=rcv_zip]" 의 값은 "04524" 이다
    And 입력란 "input[name=rcv_addr1]" 의 값은 "서울 마포구 가나로 1" 이다
    And 입력란 "input[name=rcv_addr2]" 의 값은 "동 202" 이다
    And 입력란 "input[name=rcv_tel]" 의 값은 "010-1111-0002" 이다
    And 입력란 "input[name=dlv_memo]" 의 값은 "" 이다
    And 입력란 "input[name=use_point]" 의 값은 "0" 이다

  Scenario: CHK-008-S1 재고 부족 시 전체 롤백
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1, 31x10" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When 주문을 접수한다
    Then "재고가 부족합니다: 가나 마사지 볼 피라미드" 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다
    And 메일 로그에는 아무 것도 추가되지 않는다

  Scenario: CHK-008-S2 처리 중에 삭제된 상품
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    # 회원 행을 잠가 두면 요청은 장바구니를 읽은 뒤 트랜잭션 첫 단계에서 멈춘다
    And 테스트가 다음 조회로 행을 잠갔다:
      """
      SELECT * FROM member WHERE mem_id = 1 FOR UPDATE
      """
    When 다음 POST 요청들을 보내 잠금 대기 상태로 만든다:
      | 브라우저 | URL                 | 본문                                              |
      | 기본     | /checkout/place.php | rcv_zip=04524&rcv_addr1=a&rcv_name=b&rcv_tel=c    |
    And 잠금을 쥔 쪽에서 다음을 반영하고 푼다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 6
      """
    Then "존재하지 않는 상품입니다." 경고 후 이전 화면으로 돌아간다
    And DB의 "orders" 행은 6 개다
    And DB의 "product WHERE prd_id = 6" 행은 다음과 같다:
      | stock | 40 |
    And DB의 "cart WHERE mem_id = 1" 행은 1 개다

  Scenario: CHK-008-S3 마지막 재고 동시 구매
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET stock = 1 WHERE prd_id = 31
      """
    And "A" 브라우저에서 "실버" 회원으로 로그인했다
    And "B" 브라우저에서 "골드" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "31x1" 가 담겨 있다
    And 회원 2 의 장바구니에 "31x1" 가 담겨 있다
    And 테스트가 다음 조회로 행을 잠갔다:
      """
      SELECT * FROM product WHERE prd_id = 31 FOR UPDATE
      """
    When 다음 POST 요청들을 보내 잠금 대기 상태로 만든다:
      | 브라우저 | URL                 | 본문                                           |
      | A        | /checkout/place.php | rcv_zip=04524&rcv_addr1=a&rcv_name=b&rcv_tel=c |
      | B        | /checkout/place.php | rcv_zip=04524&rcv_addr1=a&rcv_name=b&rcv_tel=c |
    And 잠금을 푼다
    Then 응답 중 1 건에 "/checkout/confirm.php?no=" 가 있다
    And 응답 중 1 건에 "재고가 부족합니다: 가나 마사지 볼 피라미드" 가 있다
    And DB의 "orders" 행은 7 개다
    And DB의 "product WHERE prd_id = 31" 행은 다음과 같다:
      | stock | 0 |

  Scenario: CHK-009-S1 포인트 사용
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When "use_point=10000" 값으로 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | use_point | 10000  |
      | pay_amt   | 115130 |
    And DB의 "member WHERE mem_id = 2" 행은 다음과 같다:
      | point | 32000 |
    And DB의 "point_log" 행은 다음과 같다:
      | mem_id | 2                            |
      | point  | -10000                       |
      | memo   | 포인트 사용 ({today}-0001)   |
      | ord_id | 7                            |

  Scenario: CHK-010-S1 정상 접수(골드, 포인트 미사용)
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then "/checkout/confirm.php?no={today}-0001" 로 302 이동한다
    And DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | ord_no       | {today}-0001 |
      | mem_id       | 2            |
      | ord_stat     | PAID         |
      | tot_prd_amt  | 129000       |
      | grade_dc_amt | 3870         |
      | coupon_amt   | 0            |
      | use_point    | 0            |
      | dlv_fee      | 0            |
      | add_dlv_fee  | 0            |
      | pay_amt      | 125130       |
      | save_point   | 0            |
      | ord_date     | 지금         |
      | pay_date     | 지금         |
    And DB의 "order_item WHERE ord_id = 7" 행은 다음과 같다:
      | prd_id     | 1                       |
      | prd_nm     | 가나 회전형 사무용 의자 |
      | unit_price | 129000                  |
      | qty        | 1                       |
      | review_yn  | N                       |
    And DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | stock    | 17  |
      | sale_cnt | 421 |
    And DB의 "cart WHERE mem_id = 2" 행은 0 개다
    And 메일 로그에 메일이 1 통 기록된다

Feature: data-reference - 스키마 제약과 시드 상태

  Scenario: DAT-001-S1 같은 회원·상품의 장바구니 중복 방지
    Given 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    Then 다음 SQL은 유일키 위반으로 거부된다:
      """
      INSERT INTO cart (mem_id, prd_id, qty, regdate) VALUES (1, 1, 1, NOW())
      """

  Scenario: DAT-001-S2 탈퇴 회원의 이메일 유일성
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET del_yn = 'Y', email = 'out_1_del@none.test' WHERE mem_id = 1
      """
    When DB에 다음을 반영한다:
      """
      INSERT INTO member (email, passwd, name) VALUES ('silver@example.test', 'x', '새 회원')
      """
    Then DB의 "member WHERE email = 'silver@example.test'" 행은 1 개다

  Scenario: DAT-002-S1 시드 직후 건수
    Then DB의 "category" 행은 8 개다
    And DB의 "product" 행은 36 개다
    And DB의 "member" 행은 4 개다
    And DB의 "orders" 행은 6 개다
    And DB의 "notice" 행은 4 개다
    And DB의 "category WHERE use_yn = 'Y'" 행은 8 개다
    And DB의 "product WHERE del_yn = 'N'" 행은 36 개다
    And DB에서 "SELECT GROUP_CONCAT(prd_id ORDER BY prd_id) FROM product WHERE stock = 0" 의 값은 "4,7,10,19,23,28,33" 이다
    And DB에서 "SELECT GROUP_CONCAT(CONCAT(prd_id, ':', stock)) FROM product WHERE stock BETWEEN 1 AND 5" 의 값은 "31:5" 이다

  Scenario: DAT-003-S1 주문 상품 스냅샷 보존
    Given DB의 "order_item WHERE ord_id = 1" 행은 다음과 같다:
      | unit_price | 129000 |
    When DB에 다음을 반영한다:
      """
      UPDATE product SET price = 99000 WHERE prd_id = 1
      """
    Then DB의 "order_item WHERE ord_id = 1" 행은 다음과 같다:
      | unit_price | 129000 |

  Scenario: DAT-004-S1 시드 계정으로 로그인
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then "/" 로 302 이동한다
    When POST "/admin/login.php" 에 "email=admin@example.test&passwd=demo1234" 을 보낸다
    Then "/admin/dashboard.php" 로 302 이동한다
    When GET "/member/mypage.php" 을 요청한다
    Then 화면에 "보유 적립금 15,000원" 가 보인다

  Scenario: DAT-005-S1 자동 구매확정 경계
    Then DB에서 "SELECT dlv_date < DATE_SUB(NOW(), INTERVAL 7 DAY) FROM orders WHERE ord_id = 1" 의 값은 "1" 이다
    And DB에서 "SELECT dlv_date < DATE_SUB(NOW(), INTERVAL 7 DAY) FROM orders WHERE ord_id = 3" 의 값은 "0" 이다

  Scenario: DAT-005-S2 시드 금액
    Then DB의 "orders WHERE ord_id = 3" 행은 다음과 같다:
      | grade_dc_amt | 12450  |
      | pay_amt      | 236550 |
    And DB의 "orders WHERE ord_id = 6" 행은 다음과 같다:
      | grade_dc_amt | 12450  |
      | dlv_fee      | 0      |
      | add_dlv_fee  | 3000   |
      | pay_amt      | 239550 |

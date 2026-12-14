Feature: loyalty-points - 포인트 원장과 사용 조건

  Scenario: PNT-001-S1 적립
    Given "실버" 회원으로 로그인했다
    When POST "/order/confirm.php" 에 "ord_id=1" 을 보낸다
    Then DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 16290 |
    And DB의 "point_log" 행은 다음과 같다:
      | mem_id  | 1                         |
      | point   | 1290                      |
      | memo    | 구매확정 적립 ({ordno:1}) |
      | ord_id  | 1                         |
      | regdate | 지금                      |

  Scenario: PNT-001-S2 차감
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    When "use_point=2000" 값으로 주문을 접수한다
    Then DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 13000 |
    And DB의 "point_log" 행은 다음과 같다:
      | point | -2000 |

  Scenario: PNT-001-S3 0점
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET pay_amt = 3000, dlv_fee = 3000 WHERE ord_id = 1
      """
    And "실버" 회원으로 로그인했다
    When POST "/order/confirm.php" 에 "ord_id=1" 을 보낸다
    Then "구매가 확정되었습니다." 경고 후 "/order/view.php?id=1" 로 이동한다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 15000 |
    And DB의 "point_log" 행은 0 개다

  Scenario: PNT-002-S1 보유 1,000점 미만
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET point = 900 WHERE mem_id = 1;
      UPDATE product SET price = 50000 WHERE prd_id = 6
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When "use_point=100" 값으로 주문을 접수한다
    Then "포인트는 1,000점 이상 보유 시 사용할 수 있습니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: PNT-002-S2 단위
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When "use_point=150" 값으로 주문을 접수한다
    Then "포인트는 100점 단위로 사용할 수 있습니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: PNT-002-S3 보유 초과
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET point = 1500 WHERE mem_id = 1;
      UPDATE product SET price = 100000 WHERE prd_id = 6
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When "use_point=2000" 값으로 주문을 접수한다
    Then "보유 포인트를 초과하였습니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: PNT-002-S4 50% 한도
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET price = 20000 WHERE prd_id = 6
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When "use_point=10100" 값으로 주문을 접수한다
    Then "포인트는 상품금액의 50%까지 사용할 수 있습니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다
    When "use_point=10000" 값으로 주문을 접수한다
    Then 응답 상태는 302 이다
    And DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | use_point | 10000 |

  Scenario: PNT-002-S5 음수
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When "use_point=-100" 값으로 주문을 접수한다
    Then "사용 포인트를 올바르게 입력하세요." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: PNT-003-S1 각 사유별 기록
    # 주문 사용 → 고객 취소 → 주문 사용 → 관리자 취소 → 구매확정 → 리뷰
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    And "use_point=1000" 값으로 주문을 접수해 두었다
    When POST "/order/cancel.php" 에 "ord_id=7" 을 보낸다
    Given 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    And "use_point=2000" 값으로 주문을 접수해 두었다
    And 관리자로 로그인했다
    When POST "/admin/orders.php" 에 "ord_id=8&ord_stat=CANCELLED" 을 보낸다
    Given "실버" 브라우저에서 "실버" 회원으로 로그인했다
    And "실버" 브라우저를 사용한다
    When POST "/order/confirm.php" 에 "ord_id=1" 을 보낸다
    Given "SELECT item_id FROM order_item WHERE ord_id = 4" 값을 "item" 이름으로 기억한다
    When POST "/product/review_write.php" 에 "prd_id=13&item_id={var:item}&score=5&content=좋음" 을 보낸다
    Then DB에서 "SELECT GROUP_CONCAT(CONCAT_WS('|', mem_id, point, memo, IFNULL(ord_id, 'NULL')) ORDER BY log_id SEPARATOR ' / ') FROM point_log" 의 값은 "2|-1000|포인트 사용 ({ordno:7})|7 / 2|1000|주문취소 포인트 환원 ({ordno:7})|7 / 2|-2000|포인트 사용 ({ordno:8})|8 / 2|2000|관리자 취소 포인트 환원 ({ordno:8})|8 / 1|1290|구매확정 적립 ({ordno:1})|1 / 1|100|리뷰 작성 적립|NULL" 이다

  Scenario: PNT-004-S1 주문 접수 직후
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | save_point | 0 |
    And DB의 "member WHERE mem_id = 2" 행은 다음과 같다:
      | point | 42000 |
    And DB의 "point_log" 행은 0 개다

  Scenario: PNT-004-S2 구매확정 시 지급
    Given "실버" 회원으로 로그인했다
    When POST "/order/confirm.php" 에 "ord_id=1" 을 보낸다
    Then DB의 "orders WHERE ord_id = 1" 행은 다음과 같다:
      | save_point | 1290 |
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 16290 |

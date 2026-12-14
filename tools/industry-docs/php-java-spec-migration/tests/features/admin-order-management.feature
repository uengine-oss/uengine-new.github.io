Feature: admin-order-management - 주문 관리와 CSV

  # 상태 변경 후 응답(200 + PHP 경고)은 FIX-BUG-06 이므로 검사하지 않고 DB 결과만 본다.
  Background:
    Given 관리자로 로그인했다

  Scenario: AOR-001-S1 시드 상태
    When GET "/admin/orders.php" 을 요청한다
    Then ".admin_main table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:6} |
      | {ordno:5} |
      | {ordno:4} |
      | {ordno:3} |
      | {ordno:2} |
      | {ordno:1} |

  Scenario: AOR-001-S2 상세 패널
    When GET "/admin/orders.php?ord_id=6" 을 요청한다
    Then 화면에 "이VIP (VIP) / vip@example.test" 가 보인다
    And "tr:has(th:text-is('회원')) td >> nth=1" 영역의 텍스트는 "239,550원" 이다
    And "tr:has(th:text-is('배송지')) td" 영역에 "(63010) 제주 실습로1" 가 보인다
    And "input[type=radio][name=ord_stat]" 요소는 6 개다

  Scenario: AOR-002-S1 준비중으로 변경
    Given "orders WHERE ord_id = 5" 행을 기억한다
    When POST "/admin/orders.php" 에 "ord_id=5&ord_stat=PREPARING" 을 보낸다
    Then "orders WHERE ord_id = 5" 행은 "ord_stat" 컬럼만 "PREPARING" 로 바뀌었다
    And DB의 "admin_log WHERE req_uri = '/admin/orders.php'" 행은 1 개다

  Scenario: AOR-002-S2 잘못된 입력
    Given 현재 DB 상태를 기억한다
    When POST "/admin/orders.php" 에 "ord_id=9999&ord_stat=PREPARING" 을 보낸다
    And POST "/admin/orders.php" 에 "ord_id=5&ord_stat=FOO" 을 보낸다
    Then admin_log 를 제외한 DB는 변하지 않았다

  Scenario: AOR-003-S1 파일 헤더
    Given 현재 DB 상태를 기억한다
    When GET "/admin/export_orders.php" 을 요청한다
    Then 응답 헤더 "Content-Type" 는 "text/csv; charset=CP949" 이다
    And CSV 파일명은 요청 시각의 "orders_YYYYMMDD_HHMMSS.csv" 형식이다
    And DB는 변하지 않았다

  Scenario: AOR-004-S1 배송완료 처리
    When POST "/admin/orders.php" 에 "ord_id=6&ord_stat=DELIVERED" 을 보낸다
    Then DB의 "orders WHERE ord_id = 6" 행은 다음과 같다:
      | ord_stat | DELIVERED |
      | dlv_date | 지금      |

  Scenario: AOR-004-S2 구매확정 처리
    When POST "/admin/orders.php" 에 "ord_id=3&ord_stat=CONFIRMED" 을 보낸다
    Then DB의 "orders WHERE ord_id = 3" 행은 다음과 같다:
      | ord_stat   | CONFIRMED |
      | conf_date  | 지금      |
      | save_point | 2365      |
    And DB의 "member WHERE mem_id = 3" 행은 다음과 같다:
      | point | 130365 |
    And DB의 "point_log" 행은 다음과 같다:
      | point  | 2365 |
      | ord_id | 3    |

  Scenario: AOR-004-S3 관리자 취소
    When POST "/admin/orders.php" 에 "ord_id=5&ord_stat=CANCELLED" 을 보낸다
    Then DB의 "orders WHERE ord_id = 5" 행은 다음과 같다:
      | ord_stat  | CANCELLED |
      | cncl_date | 지금      |
    And DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | stock    | 19  |
      | sale_cnt | 419 |

  Scenario: AOR-005-S1 시드 CSV
    When GET "/admin/export_orders.php" 을 요청한다
    Then CSV 첫 줄은 "주문번호,주문일,회원,등급,상태,상품금액,등급할인,쿠폰할인,포인트사용,배송비,결제금액,주문상품" 이다
    And CSV 는 헤더를 빼고 6 줄이다
    And CSV 에 다음 줄이 있다:
      """
      {ordno:6},{orddate:6},이VIP,VIP,배송중,249000,12450,0,0,3000,239550,가나 인체공학 사무 의자 PROx1
      """

  Scenario: AOR-005-S2 여러 상품
    Given DB에 다음을 반영했다:
      """
      UPDATE order_item SET qty = 2 WHERE ord_id = 5;
      INSERT INTO order_item (ord_id, prd_id, prd_nm, unit_price, qty) VALUES (5, 2, '가나 책상 1200W', 289000, 1)
      """
    When GET "/admin/export_orders.php" 을 요청한다
    Then CSV 에 다음 줄이 있다:
      """
      {ordno:5},{orddate:5},박골드,골드,결제완료,129000,3870,0,0,0,125130,가나 회전형 사무용 의자x2 / 가나 책상 1200Wx1
      """

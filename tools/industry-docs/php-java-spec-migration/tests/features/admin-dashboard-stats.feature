Feature: admin-dashboard-stats - 대시보드와 통계

  Background:
    Given 관리자로 로그인했다

  Scenario: ADS-001-S1 시드 상태 지표
    When GET "/admin/dashboard.php" 을 요청한다
    Then ".stat_card" 목록은 순서대로 다음을 담고 있다:
      | 36 상품 수 |
      | 4 회원 수  |
      | 5 주문 수  |
      | 오늘 매출  |
    And "div:has(> h3:has-text('재고 부족 상품')) tbody tr" 목록은 순서대로 다음을 담고 있다:
      | 가나 마사지 볼 피라미드 5 |
    And 화면에 "품절 7개" 가 보인다

  Scenario: ADS-001-S2 오늘 매출 계산
    Given "골드" 브라우저에서 "골드" 회원으로 로그인했다
    And "골드" 브라우저를 사용한다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    And 주문을 접수해 두었다
    And 회원 2 의 장바구니에 "6x1" 가 담겨 있다
    And 주문을 접수해 두었다
    When POST "/order/cancel.php" 에 "ord_id=8" 을 보낸다
    Given "기본" 브라우저를 사용한다
    When GET "/admin/dashboard.php" 을 요청한다
    Then ".stat_card >> nth=3" 영역의 텍스트는 "125,130원 오늘 매출" 이다

  Scenario: ADS-001-S3 배송비 제외
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_date = NOW(), pay_amt = 21000, dlv_fee = 3000, add_dlv_fee = 0 WHERE ord_id = 5
      """
    When GET "/admin/dashboard.php" 을 요청한다
    Then ".stat_card >> nth=3" 영역의 텍스트는 "18,000원 오늘 매출" 이다

  Scenario: ADS-002-S1 등급별 회원
    When GET "/admin/stats.php" 을 요청한다
    Then "div:has(> h3:has-text('등급별 회원')) tbody tr" 요소는 3 개다
    And "div:has(> h3:has-text('등급별 회원')) tr:has-text('실버')" 영역의 텍스트는 "실버 2" 이다
    And "div:has(> h3:has-text('등급별 회원')) tr:has-text('골드')" 영역의 텍스트는 "골드 1" 이다
    And "div:has(> h3:has-text('등급별 회원')) tr:has-text('VIP')" 영역의 텍스트는 "VIP 1" 이다

  Scenario: ADS-002-S2 대기 정산
    When GET "/admin/stats.php" 을 요청한다
    Then ".stat_card >> nth=0" 영역의 텍스트는 "1 대기 정산(자동확정)" 이다
    And ".stat_card >> nth=1" 영역의 텍스트는 "7 품절 상품" 이다
    And ".stat_card >> nth=2" 영역의 텍스트는 "1 저재고 상품" 이다

  Scenario: ADS-003-S1 시드 상태의 최근 주문과 재고 현황
    When GET "/admin/dashboard.php" 을 요청한다
    Then "div:has(> h3:has-text('최근 주문')) tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:6} 이VIP 239,550원 배송중    |
      | {ordno:5} 박골드 125,130원 결제완료 |
      | {ordno:4} 김실버 21,000원 구매확정  |
      | {ordno:3} 이VIP 236,550원 배송완료  |
      | {ordno:2} 박골드 125,130원 주문취소 |
      | {ordno:1} 김실버 129,000원 배송완료 |
    And "div:has(> h3:has-text('최근 주문')) tbody a >> nth=0" 의 "href" 속성은 "/admin/orders.php?ord_id=6" 이다
    And "div:has(> h3:has-text('재고 부족 상품')) tbody tr" 목록은 순서대로 다음을 담고 있다:
      | 가나 마사지 볼 피라미드 5 |
    And 화면에 "품절 7개" 가 보인다
    And "a.btn:text-is('정산 배치 실행')" 의 "href" 속성은 "/admin/settle.php" 이다

  Scenario: ADS-004-S1 월별 매출
    Given DB에 다음을 반영했다:
      """
      DELETE FROM orders WHERE ord_id NOT IN (4, 5);
      UPDATE orders SET ord_date = NOW(), ord_stat = 'PAID', pay_amt = 125130, dlv_fee = 0, add_dlv_fee = 0 WHERE ord_id = 5;
      UPDATE orders SET ord_date = NOW(), ord_stat = 'PAID', pay_amt = 19000, dlv_fee = 3000, add_dlv_fee = 0 WHERE ord_id = 4
      """
    When GET "/admin/stats.php" 을 요청한다
    Then "div:has(> h3:has-text('월별 매출')) tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {month} 2 141,130원 |
    And "a.btn:text-is('지금 실행')" 의 "href" 속성은 "/admin/settle.php" 이다
    And "a.btn:text-is('CSV 내보내기')" 의 "href" 속성은 "/admin/export_orders.php" 이다

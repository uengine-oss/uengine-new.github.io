Feature: settlement-batch - 자동 구매확정

  Scenario: STL-001-S1 시드의 경계
    Given 관리자로 로그인했다
    When GET "/admin/settle.php" 을 요청한다
    Then "table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:1} |

  Scenario: STL-001-S2 상태가 다르면 제외
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET dlv_date = DATE_SUB(NOW(), INTERVAL 10 DAY) WHERE ord_id IN (4, 6)
      """
    And 관리자로 로그인했다
    When GET "/admin/settle.php" 을 요청한다
    Then "table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:1} |
    When POST "/admin/settle.php" 을 빈 본문으로 보낸다
    Then 화면에 "정산 배치 완료: 1건 자동 구매확정 처리" 가 보인다
    And DB의 "orders WHERE ord_id = 6" 행은 다음과 같다:
      | ord_stat | SHIPPING |

  Scenario: STL-002-S1 확정 불가 상태
    Given "골드" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/order/confirm.php" 에 "ord_id=5" 을 보낸다
    Then "구매확정할 수 없는 주문입니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: STL-003-S1 반복 실행(멱등)
    Given 관리자로 로그인했다
    When POST "/admin/settle.php" 을 빈 본문으로 보낸다
    Then 화면에 "정산 배치 완료: 1건 자동 구매확정 처리" 가 보인다
    When POST "/admin/settle.php" 을 빈 본문으로 보낸다
    Then 화면에 "정산 배치 완료: 0건 자동 구매확정 처리" 가 보인다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 16290 |
    And DB의 "point_log" 행은 1 개다

  Scenario: STL-003-S2 일부 건너뜀
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'DELIVERED', dlv_date = DATE_SUB(NOW(), INTERVAL 8 DAY) WHERE ord_id IN (3, 4)
      """
    And 관리자로 로그인했다
    And 테스트가 다음 조회로 행을 잠갔다:
      """
      SELECT * FROM orders FORCE INDEX (idx_orders_stat) WHERE ord_stat = 'DELIVERED' AND ord_id = 3 FOR UPDATE
      """
    When 다음 POST 요청들을 보내 잠금 대기 상태로 만든다:
      | 브라우저 | URL               | 본문 |
      | 기본     | /admin/settle.php |      |
    And 잠금을 쥔 쪽에서 다음을 반영하고 푼다:
      """
      UPDATE orders SET ord_stat = 'CONFIRMED' WHERE ord_id = 3
      """
    Then 화면에 "정산 배치 완료: 2건 자동 구매확정 처리" 가 보인다
    And DB의 "orders WHERE ord_id IN (1, 4) AND ord_stat = 'CONFIRMED'" 행은 2 개다
    And DB의 "point_log WHERE ord_id = 3" 행은 0 개다

  @php-only
  Scenario: STL-004-S1 시드 상태 실행
    When 자동 구매확정 cron 을 CLI 로 실행한다
    Then 표준 출력은 다음 줄들이다:
      | daily_settle start |
      | 자동 구매확정 1건  |
      | daily_settle end   |
    And DB의 "orders WHERE ord_id = 1" 행은 다음과 같다:
      | ord_stat | CONFIRMED |
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 16290 |

  @php-only
  Scenario: STL-004-S2 웹에서 호출
    Given 현재 DB 상태를 기억한다
    When cron 스크립트를 웹 서버(php-fpm)를 통해 실행한다
    Then 표준 출력은 "cli only" 뿐이다
    And DB는 변하지 않았다

  @php-only
  Scenario: STL-004-S3 대상이 없는 날
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'CONFIRMED' WHERE ord_id = 1
      """
    When 자동 구매확정 cron 을 CLI 로 실행한다
    Then 표준 출력에 "자동 구매확정 0건" 가 있다

  Scenario: STL-005-S1 대기 목록 조회
    Given 관리자로 로그인했다
    And 현재 DB 상태를 기억한다
    When GET "/admin/settle.php" 을 요청한다
    Then "table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:1} 김실버 |
    And "table.tbl tbody tr" 영역에 "8일" 가 보인다
    And "table.tbl tbody tr" 영역에 "129,000원" 가 보인다
    And DB는 변하지 않았다

  Scenario: STL-005-S2 수동 실행
    Given 관리자로 로그인했다
    When POST "/admin/settle.php" 을 빈 본문으로 보낸다
    Then 화면에 "정산 배치 완료: 1건 자동 구매확정 처리" 가 보인다
    And 화면에 "정산 대기 주문이 없습니다." 가 보인다
    And DB의 "admin_log WHERE req_uri = '/admin/settle.php'" 행은 1 개다

  Scenario: STL-006-S1 시드 주문 1의 자동 확정
    Given 관리자로 로그인했다
    And "orders WHERE ord_id = 3" 행을 기억한다
    When POST "/admin/settle.php" 을 빈 본문으로 보낸다
    Then DB의 "orders WHERE ord_id = 1" 행은 다음과 같다:
      | ord_stat   | CONFIRMED |
      | conf_date  | 지금      |
      | save_point | 1290      |
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 16290 |
    And DB의 "point_log" 행은 다음과 같다:
      | point  | 1290                      |
      | memo   | 구매확정 적립 ({ordno:1}) |
      | ord_id | 1                         |
    And "orders WHERE ord_id = 3" 행은 "ord_stat" 컬럼만 "DELIVERED" 로 바뀌었다

  Scenario: STL-006-S2 적립이 0인 확정
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET pay_amt = 3000, dlv_fee = 3000 WHERE ord_id = 1
      """
    And 관리자로 로그인했다
    When POST "/admin/settle.php" 을 빈 본문으로 보낸다
    Then DB의 "orders WHERE ord_id = 1" 행은 다음과 같다:
      | ord_stat   | CONFIRMED |
      | save_point | 0         |
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 15000 |
    And DB의 "point_log" 행은 0 개다

  Scenario: STL-006-S3 동시 확정
    Given "A" 브라우저에서 관리자로 로그인했다
    And "B" 브라우저에서 관리자로 로그인했다
    And 테스트가 다음 조회로 행을 잠갔다:
      """
      SELECT * FROM orders WHERE ord_id = 1 FOR UPDATE
      """
    When 다음 POST 요청들을 보내 잠금 대기 상태로 만든다:
      | 브라우저 | URL               | 본문 |
      | A        | /admin/settle.php |      |
      | B        | /admin/settle.php |      |
    And 잠금을 푼다
    Then 응답 중 1 건에 "정산 배치 완료: 1건" 가 있다
    And 응답 중 1 건에 "정산 배치 완료: 0건" 가 있다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 16290 |
    And DB의 "point_log" 행은 1 개다

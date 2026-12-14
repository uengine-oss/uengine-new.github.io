Feature: reviews - 상품 리뷰

  Background:
    # 시드의 주문 4(실버 회원, 상품 13, 구매확정)의 주문 항목
    Given "SELECT item_id FROM order_item WHERE ord_id = 4" 값을 "item" 이름으로 기억한다

  Scenario: RVW-001-S1 평점 계산
    Given DB에 다음을 반영했다:
      """
      INSERT INTO review (prd_id, mem_id, item_id, score, content, regdate) VALUES
        (2, 1, 101, 5, 'a', NOW()), (2, 2, 102, 4, 'b', NOW()), (2, 3, 103, 4, 'c', NOW())
      """
    When GET "/product/view.php?id=2" 을 요청한다
    Then ".sec_tit" 영역에 "상품리뷰 (3)" 가 보인다
    And ".sec_tit" 영역에 "(4.3)" 가 보인다

  Scenario: RVW-001-S2 리뷰 없음
    When GET "/product/view.php?id=2" 을 요청한다
    Then 화면에 "아직 리뷰가 없습니다." 가 보인다
    And ".sec_tit" 영역에 "평점 ☆☆☆☆☆ (0.0)" 가 보인다

  Scenario: RVW-001-S3 작성자 마스킹
    Given DB에 다음을 반영했다:
      """
      INSERT INTO review (prd_id, mem_id, item_id, score, content, regdate) VALUES (2, 1, 101, 3, '보통', '2026-12-01 13:45:00')
      """
    When GET "/product/view.php?id=2" 을 요청한다
    Then ".review_item b" 영역의 텍스트는 "김*버" 이다
    And ".review_item" 영역에 "★★★☆☆" 가 보인다
    And ".review_item" 영역에 "2026-12-01 13:45" 가 보인다
    And ".review_item" 영역에 "보통" 가 보인다

  Scenario: RVW-002-S1 자격 있음
    Given "실버" 회원으로 로그인했다
    When GET "/product/view.php?id=13" 을 요청한다
    Then "form[action^='/product/review_write.php']" 요소는 1 개다
    And 화면에 "구매확정된 상품에 한 해 리뷰를 작성할 수 있습니다. 리뷰를 작성하면 적립금 100점이 지급됩니다." 가 보인다
    And 입력란 "select[name=score]" 의 값은 "5" 이다
    And "select[name=score] option" 요소는 5 개다
    And "textarea[name=content]" 의 "required" 속성은 "" 이다
    And 입력란 "input[name=item_id]" 의 값은 "{var:item}" 이다

  Scenario: RVW-002-S2 이미 리뷰함
    Given DB에 다음을 반영했다:
      """
      UPDATE order_item SET review_yn = 'Y' WHERE ord_id = 4
      """
    And "실버" 회원으로 로그인했다
    When GET "/product/view.php?id=13" 을 요청한다
    Then "textarea[name=content]" 요소는 0 개다
    And 화면에 "구매확정 후 이 상품을 리뷰하실 수 있습니다." 가 보인다

  Scenario: RVW-002-S3 확정 전
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'DELIVERED' WHERE ord_id = 4
      """
    And "실버" 회원으로 로그인했다
    When GET "/product/view.php?id=13" 을 요청한다
    Then "textarea[name=content]" 요소는 0 개다
    And 화면에 "구매확정 후 이 상품을 리뷰하실 수 있습니다." 가 보인다

  Scenario: RVW-002-S4 비회원
    When GET "/product/view.php?id=13" 을 요청한다
    Then "textarea[name=content]" 요소는 0 개다
    And 화면에 "구매확정 후 이 상품을 리뷰" 가 보이지 않는다

  Scenario: RVW-003-S1 점수 보정
    Given "실버" 회원으로 로그인했다
    When POST "/product/review_write.php" 에 "prd_id=13&item_id={var:item}&score=9&content=좋아요" 을 보낸다
    Then DB의 "review" 행은 다음과 같다:
      | score | 5 |

  Scenario: RVW-003-S2 GET 접근
    When GET "/product/review_write.php" 을 요청한다
    Then "잘못된 접근입니다." 경고 후 "/product/list.php" 로 이동한다

  Scenario: RVW-004-S1 빈 내용
    Given "실버" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/product/review_write.php" 에 "prd_id=13&item_id={var:item}&score=5&content=   " 을 보낸다
    Then "리뷰 내용을 입력해 주세요." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: RVW-004-S2 남의 항목 또는 미확정 항목
    Given "실버" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    # 남의 확정 항목
    And DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'CONFIRMED' WHERE ord_id = 3
      """
    And "SELECT item_id FROM order_item WHERE ord_id = 3" 값을 "others" 이름으로 기억한다
    When POST "/product/review_write.php" 에 "prd_id=5&item_id={var:others}&content=a" 을 보낸다
    Then "리뷰를 작성할 수 없는 주문입니다." 경고 후 이전 화면으로 돌아간다
    # 본인의 미확정 항목
    Given "SELECT item_id FROM order_item WHERE ord_id = 1" 값을 "delivered" 이름으로 기억한다
    When POST "/product/review_write.php" 에 "prd_id=1&item_id={var:delivered}&content=a" 을 보낸다
    Then "리뷰를 작성할 수 없는 주문입니다." 경고 후 이전 화면으로 돌아간다
    And DB의 "review" 행은 0 개다
    And DB의 "point_log" 행은 0 개다

  Scenario: RVW-004-S3 상품 불일치
    Given "실버" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/product/review_write.php" 에 "prd_id=5&item_id={var:item}&content=a" 을 보낸다
    Then "상품 정보가 일치하지 않습니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: RVW-004-S4 중복 작성
    Given "실버" 회원으로 로그인했다
    When POST "/product/review_write.php" 에 "prd_id=13&item_id={var:item}&content=처음" 을 보낸다
    And POST "/product/review_write.php" 에 "prd_id=13&item_id={var:item}&content=다시" 을 보낸다
    Then "이미 작성한 리뷰입니다." 경고 후 이전 화면으로 돌아간다
    And DB의 "review" 행은 1 개다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 15100 |

  Scenario: RVW-005-S1 정상 작성
    Given "실버" 회원으로 로그인했다
    When POST "/product/review_write.php" 에 "prd_id=13&item_id={var:item}&score=4&content=좋아요" 을 보낸다
    Then "리뷰를 작성해 주셔서 감사합니다." 경고 후 "/product/view.php?id=13" 로 이동한다
    And DB의 "review" 행은 다음과 같다:
      | prd_id  | 13         |
      | mem_id  | 1          |
      | item_id | {var:item} |
      | score   | 4          |
      | content | 좋아요     |
      | regdate | 지금       |
    And DB의 "order_item WHERE ord_id = 4" 행은 다음과 같다:
      | review_yn | Y |
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 15100 |
    And DB의 "point_log" 행은 다음과 같다:
      | point  | 100            |
      | memo   | 리뷰 작성 적립 |
      | ord_id | NULL           |
    And 메일 로그에는 아무 것도 추가되지 않는다

Feature: order-lifecycle - 주문 조회·취소·구매확정

  Scenario: ORD-001-S1 상태 표시
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'SHIPPING' WHERE ord_id = 5
      """
    And "골드" 회원으로 로그인했다
    When GET "/order/list.php?stat=SHIPPING" 을 요청한다
    Then "table.tbl tbody .badge_st" 영역의 텍스트는 "배송중" 이다
    When GET "/order/view.php?id=5" 을 요청한다
    Then "table.tbl .badge_st" 영역의 텍스트는 "배송중" 이다

  Scenario: ORD-002-S1 시드 회원의 목록
    Given "골드" 회원으로 로그인했다
    When GET "/order/list.php" 을 요청한다
    Then 화면에 "총 2건의 주문" 가 보인다
    And "table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:5} {orddate:5} 가나 회전형 사무용 의자 125,130원 결제완료 |
      | {ordno:2} {orddate:2} 가나 회전형 사무용 의자 125,130원 주문취소 |

  Scenario: ORD-002-S2 상태 필터
    Given "골드" 회원으로 로그인했다
    When GET "/order/list.php?stat=CANCELLED" 을 요청한다
    Then "table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:2} |

  Scenario: ORD-002-S3 알 수 없는 상태값
    Given "골드" 회원으로 로그인했다
    When GET "/order/list.php?stat=FOO" 을 요청한다
    Then "table.tbl tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:5} |
      | {ordno:2} |

  Scenario: ORD-003-S1 없는 주문
    Given "실버" 회원으로 로그인했다
    When GET "/order/view.php?id=9999" 을 요청한다
    Then "주문을 찾을 수 없습니다." 경고 후 "/order/list.php" 로 이동한다

  Scenario: ORD-004-S1 취소 불가 상태
    Given "VIP" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/order/cancel.php" 에 "ord_id=6" 을 보낸다
    Then "취소할 수 없는 주문입니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: ORD-004-S2 남의 주문
    Given "실버" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/order/cancel.php" 에 "ord_id=5" 을 보낸다
    Then "처리할 수 없는 주문입니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: ORD-005-S1 배송완료 직후 확정
    Given "VIP" 회원으로 로그인했다
    When POST "/order/confirm.php" 에 "ord_id=3" 을 보낸다
    Then "구매가 확정되었습니다." 경고 후 "/order/view.php?id=3" 로 이동한다
    And DB의 "orders WHERE ord_id = 3" 행은 다음과 같다:
      | ord_stat   | CONFIRMED |
      | conf_date  | 지금      |
      | save_point | 2365      |
    And DB의 "member WHERE mem_id = 3" 행은 다음과 같다:
      | point | 130365 |
    And DB의 "point_log" 행은 다음과 같다:
      | mem_id | 3                          |
      | point  | 2365                       |
      | memo   | 구매확정 적립 ({ordno:3})  |
      | ord_id | 3                          |

  Scenario: ORD-005-S2 확정 불가 상태
    Given "골드" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/order/confirm.php" 에 "ord_id=5" 을 보낸다
    Then "구매확정할 수 없는 주문입니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다

  Scenario: ORD-005-S3 이중 확정 방지
    Given "A" 브라우저에서 "VIP" 회원으로 로그인했다
    And "B" 브라우저에서 "VIP" 회원으로 로그인했다
    And 테스트가 다음 조회로 행을 잠갔다:
      """
      SELECT * FROM orders WHERE ord_id = 3 FOR UPDATE
      """
    When 다음 POST 요청들을 보내 잠금 대기 상태로 만든다:
      | 브라우저 | URL                | 본문     |
      | A        | /order/confirm.php | ord_id=3 |
      | B        | /order/confirm.php | ord_id=3 |
    And 잠금을 푼다
    Then 응답 중 1 건에 "구매가 확정되었습니다." 가 있다
    And 응답 중 1 건에 "구매확정할 수 없는 주문입니다." 가 있다
    And DB의 "member WHERE mem_id = 3" 행은 다음과 같다:
      | point | 130365 |
    And DB의 "point_log" 행은 1 개다

  Scenario: ORD-006-S1 배송완료 주문
    Given "실버" 회원으로 로그인했다
    When GET "/order/view.php?id=1" 을 요청한다
    Then "table.tbl >> nth=0" 영역에 "배송일시" 가 보인다
    And "#container button" 영역의 텍스트는 "구매 확정" 이다

  Scenario: ORD-006-S2 결제완료 주문
    Given "골드" 회원으로 로그인했다
    When GET "/order/view.php?id=5" 을 요청한다
    Then "#container button" 영역의 텍스트는 "주문 취소" 이다
    And "form[action='/order/cancel.php']" 의 "onsubmit" 속성은 "return confirm('주문을 취소하시겠습니까?');" 이다

  Scenario: ORD-006-S3 삭제된 상품 포함
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 1
      """
    And "골드" 회원으로 로그인했다
    When GET "/order/view.php?id=5" 을 요청한다
    Then ".cart_list tbody span" 영역의 텍스트는 "가나 회전형 사무용 의자" 이다
    And ".cart_list tbody span" 요소에 취소선이 있다
    And ".cart_list tbody" 영역에 "(삭제된 상품)" 가 보인다
    And ".cart_list tbody a" 요소는 0 개다

  Scenario: ORD-007-S1 포인트를 쓴 주문 취소
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    And "use_point=10000" 값으로 주문을 접수해 두었다
    Then DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | stock    | 17  |
      | sale_cnt | 421 |
    And DB의 "member WHERE mem_id = 2" 행은 다음과 같다:
      | point | 32000 |
    When POST "/order/cancel.php" 에 "ord_id=7" 을 보낸다
    Then "주문이 취소되었습니다. 재고와 사용 포인트는 복구되었습니다." 경고 후 "/order/view.php?id=7" 로 이동한다
    And DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | ord_stat  | CANCELLED |
      | cncl_date | 지금      |
    And DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | stock    | 18  |
      | sale_cnt | 420 |
    And DB의 "member WHERE mem_id = 2" 행은 다음과 같다:
      | point | 42000 |
    And DB의 "point_log WHERE point > 0" 행은 다음과 같다:
      | point  | 10000                                |
      | memo   | 주문취소 포인트 환원 ({ordno:7})     |
      | ord_id | 7                                    |

  Scenario: ORD-007-S2 판매수량은 0 아래로 내려가지 않음
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET sale_cnt = 1 WHERE prd_id = 1;
      UPDATE order_item SET qty = 3 WHERE ord_id = 5
      """
    And "골드" 회원으로 로그인했다
    When POST "/order/cancel.php" 에 "ord_id=5" 을 보낸다
    Then DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | sale_cnt | 0  |
      | stock    | 21 |

  Scenario: ORD-007-S3 중복 취소 요청
    Given "A" 브라우저에서 "골드" 회원으로 로그인했다
    And "B" 브라우저에서 "골드" 회원으로 로그인했다
    And DB에 다음을 반영했다:
      """
      UPDATE orders SET use_point = 1000 WHERE ord_id = 5
      """
    And 테스트가 다음 조회로 행을 잠갔다:
      """
      SELECT * FROM orders WHERE ord_id = 5 FOR UPDATE
      """
    When 다음 POST 요청들을 보내 잠금 대기 상태로 만든다:
      | 브라우저 | URL               | 본문     |
      | A        | /order/cancel.php | ord_id=5 |
      | B        | /order/cancel.php | ord_id=5 |
    And 잠금을 푼다
    Then 응답 중 1 건에 "주문이 취소되었습니다." 가 있다
    And 응답 중 1 건에 "취소할 수 없는 주문입니다." 가 있다
    And DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | stock    | 19  |
      | sale_cnt | 419 |
    And DB의 "member WHERE mem_id = 2" 행은 다음과 같다:
      | point | 43000 |
    And DB의 "point_log" 행은 1 개다

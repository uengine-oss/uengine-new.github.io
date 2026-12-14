Feature: shopping-cart - 장바구니

  Scenario: CRT-001-S1 품절·삭제·비정상 요청
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 2
      """
    And "실버" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When POST "/cart/add.php" 에 "prd_id=4&qty=1" 을 보낸다
    Then "품절된 상품입니다." 경고 후 이전 화면으로 돌아간다
    When POST "/cart/add.php" 에 "prd_id=2&qty=1" 을 보낸다
    Then "상품을 찾을 수 없습니다." 경고 후 이전 화면으로 돌아간다
    And DB는 변하지 않았다
    When GET "/cart/add.php" 을 요청한다
    Then "/product/list.php" 로 302 이동한다

  Scenario: CRT-001-S2 수량 보정
    Given "실버" 회원으로 로그인했다
    When POST "/cart/add.php" 에 "prd_id=6&qty=0" 을 보낸다
    And POST "/cart/add.php" 에 "prd_id=9&qty=500" 을 보낸다
    Then DB의 "cart WHERE mem_id = 1 AND prd_id = 6" 행은 다음과 같다:
      | qty | 1 |
    And DB의 "cart WHERE mem_id = 1 AND prd_id = 9" 행은 다음과 같다:
      | qty | 99 |

  Scenario: CRT-002-S1 수량 일괄 변경
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x3, 9x1" 가 담겨 있다
    When POST "/cart/update.php" 에 "qty[6]=5&qty[9]=0" 을 보낸다
    Then "수량이 수정되었습니다." 경고 후 "/cart/index.php" 로 이동한다
    And DB의 "cart WHERE mem_id = 1 AND prd_id = 6" 행은 다음과 같다:
      | qty | 5 |
    And DB의 "cart WHERE mem_id = 1 AND prd_id = 9" 행은 다음과 같다:
      | qty | 1 |

  Scenario: CRT-002-S2 장바구니에 없는 상품
    Given "실버" 회원으로 로그인했다
    When POST "/cart/update.php" 에 "qty[12]=2" 을 보낸다
    Then DB의 "cart" 행은 0 개다

  Scenario: CRT-003-S1 삭제
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1, 9x1" 가 담겨 있다
    When GET "/cart/remove.php?prd_id=6" 을 요청한다
    Then "삭제되었습니다." 경고 후 "/cart/index.php" 로 이동한다
    And DB의 "cart WHERE mem_id = 1 AND prd_id = 6" 행은 0 개다
    And DB의 "cart WHERE mem_id = 1" 행은 1 개다

  Scenario: CRT-003-S2 잘못된 번호
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 현재 DB 상태를 기억한다
    When GET "/cart/remove.php?prd_id=0" 을 요청한다
    Then "삭제되었습니다." 경고 후 "/cart/index.php" 로 이동한다
    And DB는 변하지 않았다

  Scenario: CRT-004-S1 합계 계산
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1, 6x2" 가 담겨 있다
    When GET "/cart/index.php" 을 요청한다
    Then ".cart_list tbody tr" 목록은 순서대로 다음을 담고 있다:
      | 129,000원 |
      | 58,000원  |
    And ".order_summary" 영역에 "상품 합계 187,000원" 가 보인다

  Scenario: CRT-004-S2 삭제된 상품 제외
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1, 6x2" 가 담겨 있다
    And DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 1
      """
    When GET "/cart/index.php" 을 요청한다
    Then 화면에 "가나 회전형 사무용 의자" 가 보이지 않는다
    And ".cart_list tbody tr" 요소는 1 개다
    And ".order_summary" 영역에 "상품 합계 58,000원" 가 보인다

  Scenario: CRT-004-S3 빈 장바구니
    When GET "/cart/index.php" 을 요청한다
    Then 화면에 "장바구니에 담긴 상품이 없습니다." 가 보인다
    And 화면에 "상품 둘러보기" 가 보인다

  Scenario: CRT-005-S1 병합 합산
    Given 장바구니에 "6x2, 9x1" 를 담았다
    And 회원 1 의 장바구니에 "6x3" 가 담겨 있다
    And "실버" 회원으로 로그인했다
    Then DB의 "cart WHERE mem_id = 1 AND prd_id = 6" 행은 다음과 같다:
      | qty | 5 |
    And DB의 "cart WHERE mem_id = 1 AND prd_id = 9" 행은 다음과 같다:
      | qty | 1 |
    # 세션 장바구니가 비워졌다면 로그아웃 후 배지는 0
    When GET "/member/logout.php" 을 요청한다
    And GET "/cart/index.php" 을 요청한다
    Then "#cart_cnt" 영역의 텍스트는 "0" 이다

  Scenario: CRT-005-S2 상한
    Given 장바구니에 "6x60" 를 담았다
    And 회원 1 의 장바구니에 "6x50" 가 담겨 있다
    And "실버" 회원으로 로그인했다
    Then DB의 "cart WHERE mem_id = 1 AND prd_id = 6" 행은 다음과 같다:
      | qty | 99 |

  Scenario: CRT-006-S1 회원 배지
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x5, 6x2, 9x1" 가 담겨 있다
    And DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 9
      """
    When GET "/" 을 요청한다
    Then "#cart_cnt" 영역의 텍스트는 "2" 이다

  Scenario: CRT-006-S2 비회원 배지
    Given 장바구니에 "6x3, 9x1" 를 담았다
    When GET "/" 을 요청한다
    Then "#cart_cnt" 영역의 텍스트는 "2" 이다

  Scenario: CRT-007-S1 회원이 새 상품 담기
    Given "실버" 회원으로 로그인했다
    When POST "/cart/add.php" 에 "prd_id=6&qty=3" 을 보낸다
    Then "장바구니에 담았습니다." 경고 후 "/cart/index.php" 로 이동한다
    And DB의 "cart" 행은 다음과 같다:
      | mem_id  | 1    |
      | prd_id  | 6    |
      | qty     | 3    |
      | regdate | 지금 |

  Scenario: CRT-007-S2 같은 상품 누적과 상한
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x98" 가 담겨 있다
    When POST "/cart/add.php" 에 "prd_id=6&qty=5" 을 보낸다
    Then DB의 "cart" 행은 다음과 같다:
      | prd_id | 6  |
      | qty    | 99 |

  Scenario: CRT-007-S3 비회원 담기
    Given 현재 DB 상태를 기억한다
    When POST "/cart/add.php" 에 "prd_id=6&qty=2" 을 보낸다
    Then DB는 변하지 않았다
    When GET "/cart/index.php" 을 요청한다
    Then 입력란 "input[name='qty[6]']" 의 값은 "2" 이다

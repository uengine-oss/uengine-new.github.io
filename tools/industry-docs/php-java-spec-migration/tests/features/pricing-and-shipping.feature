Feature: pricing-and-shipping - 금액 산식과 배송비 API

  Scenario: PRC-001-S1 골드 3%
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | tot_prd_amt  | 129000 |
      | grade_dc_amt | 3870   |

  Scenario: PRC-001-S2 VIP 5%
    Given "VIP" 회원으로 로그인했다
    And 회원 3 의 장바구니에 "5x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | tot_prd_amt  | 249000 |
      | grade_dc_amt | 12450  |

  Scenario: PRC-001-S3 10원 미만 버림
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET price = 12345 WHERE prd_id = 6
      """
    And "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "6x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 370 |

  Scenario: PRC-001-S4 실버
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 0 |

  Scenario: PRC-002-S1 경계값
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET price = 49999 WHERE prd_id = 6;
      UPDATE product SET price = 50000 WHERE prd_id = 9
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 주문을 접수해 두었다
    And 회원 1 의 장바구니에 "9x1" 가 담겨 있다
    And 주문을 접수해 두었다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | tot_prd_amt | 49999 |
      | dlv_fee     | 3000  |
    And DB의 "orders WHERE ord_id = 8" 행은 다음과 같다:
      | tot_prd_amt | 50000 |
      | dlv_fee     | 0     |

  Scenario: PRC-002-S2 등급할인 후 기준
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET price = 51000 WHERE prd_id = 6
      """
    And "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "6x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 1530 |
      | dlv_fee      | 3000 |

  Scenario: PRC-003-S1 제주
    Then 우편번호별 배송비 API의 추가 배송비는 다음과 같다:
      | 63010 | 3000 |

  Scenario: PRC-003-S2 도서산간 경계
    Then 우편번호별 배송비 API의 추가 배송비는 다음과 같다:
      | 23116 | 5000 |
      | 23117 | 0    |
      | 40240 | 5000 |
      | 40241 | 0    |
      | 59766 | 5000 |
      | 59790 | 5000 |

  Scenario: PRC-003-S3 비정상 입력
    Then 우편번호별 배송비 API의 추가 배송비는 다음과 같다:
      | (빈 값) | 0 |
      | abc     | 0 |

  Scenario: PRC-004-S1 첫 주문 적용
    Given DB에 다음을 반영했다:
      """
      DELETE FROM orders WHERE mem_id = 1
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "13x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | tot_prd_amt | 18000 |
      | dlv_fee     | 3000  |
      | coupon_amt  | 2000  |

  Scenario: PRC-004-S2 최소 금액 미달
    Given DB에 다음을 반영했다:
      """
      DELETE FROM orders WHERE mem_id = 1;
      UPDATE product SET price = 6000 WHERE prd_id = 13
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "13x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | coupon_amt | 0    |
      | pay_amt    | 9000 |

  Scenario: PRC-004-S3 이력이 있으면 미적용
    Given DB에 다음을 반영했다:
      """
      DELETE FROM orders WHERE mem_id = 2 AND ord_stat <> 'CANCELLED';
      UPDATE product SET price = 30000 WHERE prd_id = 6
      """
    And "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "6x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | tot_prd_amt | 30000 |
      | coupon_amt  | 0     |

  # 적립 예정 포인트는 접수 시점에는 저장되지 않으므로(PNT-004) 구매확정으로 확인한다.
  Scenario: PRC-005-S1 첫 주문 + 쿠폰
    Given DB에 다음을 반영했다:
      """
      DELETE FROM orders WHERE mem_id = 1
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "13x1" 가 담겨 있다
    And 주문을 접수해 두었다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 0     |
      | dlv_fee      | 3000  |
      | add_dlv_fee  | 0     |
      | coupon_amt   | 2000  |
      | pay_amt      | 19000 |
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'DELIVERED', dlv_date = NOW() WHERE ord_id = 7
      """
    When POST "/order/confirm.php" 에 "ord_id=7" 을 보낸다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | save_point | 160 |

  Scenario: PRC-005-S2 골드 일반 주문
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    And 주문을 접수해 두었다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 3870   |
      | dlv_fee      | 0      |
      | coupon_amt   | 0      |
      | pay_amt      | 125130 |
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'DELIVERED', dlv_date = NOW() WHERE ord_id = 7
      """
    When POST "/order/confirm.php" 에 "ord_id=7" 을 보낸다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | save_point | 1251 |

  Scenario: PRC-005-S3 VIP 제주 배송
    Given "VIP" 회원으로 로그인했다
    And 회원 3 의 장바구니에 "5x1" 가 담겨 있다
    And "rcv_zip=63010" 값으로 주문을 접수해 두었다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 12450  |
      | dlv_fee      | 0      |
      | add_dlv_fee  | 3000   |
      | pay_amt      | 239550 |
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'DELIVERED', dlv_date = NOW() WHERE ord_id = 7
      """
    When POST "/order/confirm.php" 에 "ord_id=7" 을 보낸다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | save_point | 2365 |

  Scenario: PRC-005-S4 포인트 사용
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET price = 40000 WHERE prd_id = 6
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And "use_point=2000" 값으로 주문을 접수해 두었다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | dlv_fee | 3000  |
      | pay_amt | 41000 |
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_stat = 'DELIVERED', dlv_date = NOW() WHERE ord_id = 7
      """
    When POST "/order/confirm.php" 에 "ord_id=7" 을 보낸다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | save_point | 380 |

  Scenario: PRC-006-S1 내림
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET pay_amt = 19990, dlv_fee = 3000 WHERE ord_id = 1
      """
    And "실버" 회원으로 로그인했다
    When POST "/order/confirm.php" 에 "ord_id=1" 을 보낸다
    Then DB의 "orders WHERE ord_id = 1" 행은 다음과 같다:
      | save_point | 169 |

  Scenario: PRC-006-S2 기준이 0 이하
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET pay_amt = 3000, dlv_fee = 3000 WHERE ord_id = 1
      """
    And "실버" 회원으로 로그인했다
    When POST "/order/confirm.php" 에 "ord_id=1" 을 보낸다
    Then DB의 "orders WHERE ord_id = 1" 행은 다음과 같다:
      | ord_stat   | CONFIRMED |
      | save_point | 0         |
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | point | 15000 |

  Scenario: PRC-007-S1 로그인 회원의 등급 우선
    Given "골드" 회원으로 로그인했다
    When GET "/api/shipping_fee.php?amount=100000&grade=VIP" 을 요청한다
    Then JSON 응답의 "grade_dc" 값은 3000 이다

  Scenario: PRC-007-S2 입력 생략
    When GET "/api/shipping_fee.php" 을 요청한다
    Then JSON 응답의 "amount" 값은 0 이다
    And JSON 응답의 "dlv_fee" 값은 3000 이다
    And JSON 응답의 "add_dlv_fee" 값은 0 이다
    And JSON 응답의 "pay_amt" 값은 3000 이다

  Scenario: PRC-008-S1 비회원 견적
    When GET "/api/shipping_fee.php?zip=63010&amount=40000&use_point=0" 을 요청한다
    Then 응답 상태는 200 이다
    And 응답 헤더 "Content-Type" 는 "application/json; charset=UTF-8" 이다
    And JSON 응답은 다음과 같다:
      """
      {"amount":40000,"grade_dc":0,"prd_pay":40000,"dlv_fee":3000,"add_dlv_fee":3000,"total_dlv":6000,"use_point":0,"pay_amt":46000}
      """

Feature: order-notification-mail - 주문 완료 메일 로그

  Scenario: MAL-001-S1 로그 파일 쓰기 불가
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    And 메일 로그 파일을 열 수 없게 만들었다
    When 주문을 접수한다
    Then "/checkout/confirm.php?no={today}-0001" 로 302 이동한다
    And DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | ord_stat | PAID |
    And 메일 로그에는 아무 것도 추가되지 않는다

  Scenario: MAL-001-S2 롤백된 주문은 메일 없음
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "31x10" 가 담겨 있다
    When 주문을 접수한다
    Then "재고가 부족합니다: 가나 마사지 볼 피라미드" 경고 후 이전 화면으로 돌아간다
    And 메일 로그에는 아무 것도 추가되지 않는다

  Scenario: MAL-002-S1 취소와 구매확정
    Given "골드" 회원으로 로그인했다
    When POST "/order/cancel.php" 에 "ord_id=5" 을 보낸다
    Given "VIP" 브라우저에서 "VIP" 회원으로 로그인했다
    And "VIP" 브라우저를 사용한다
    When POST "/order/confirm.php" 에 "ord_id=3" 을 보낸다
    Then DB의 "orders WHERE ord_id = 5" 행은 다음과 같다:
      | ord_stat | CANCELLED |
    And DB의 "orders WHERE ord_id = 3" 행은 다음과 같다:
      | ord_stat | CONFIRMED |
    And 메일 로그에는 아무 것도 추가되지 않는다

  Scenario: MAL-003-S1 블록 구성 순서
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then 메일 로그에 메일이 1 통 기록된다
    And 메일 로그의 마지막 블록은 정해진 순서와 구분선을 따른다

  Scenario: MAL-004-S1 골드 회원 주문 메일
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then 메일 로그에 "From: 가나상사 쇼핑몰 <shop@ganasangsa.test>" 가 있다
    And 메일 로그에 "To: gold@example.test" 가 있다
    And 메일 로그에 "Subject: [가나상사 쇼핑몰] 주문이 완료되었습니다 ({today}-0001)" 가 있다
    And 메일 본문은 다음과 같다:
      """
      박골드님, 가나상사 쇼핑몰을 이용해 주셔서 감사합니다.
      주문하신 내역은 다음과 같습니다.

      주문번호 : {today}-0001
      주문일시 : {datetime}

       - 가나 회전형 사무용 의자 x 1 : 129,000원

      상품금액 : 129,000원
      등급할인 : -3,870원
      배송비 : 0원
      결제금액 : 125,130원

      받는분 : 홍길동 / 010-1234-5678
      배송지 : (04524) 서울 마포구 가나로 1 101호
      """

  Scenario: MAL-004-S2 쿠폰·포인트가 있는 주문
    Given DB에 다음을 반영했다:
      """
      DELETE FROM orders WHERE mem_id = 1
      """
    And "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When "use_point=1000" 값으로 주문을 접수한다
    Then 메일 로그에 "쿠폰할인 : -2,000원" 가 있다
    And 메일 로그에 "포인트사용 : -1,000원" 가 있다
    And 메일 로그에 "결제금액 : 126,000원" 가 있다
    And 메일 로그에 "등급할인" 로 시작하는 줄이 없다

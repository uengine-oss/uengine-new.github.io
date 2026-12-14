Feature: member-account - 가입·로그인·로그아웃·탈퇴·마이페이지

  Scenario: MEM-001-S1 가입 성공
    Given 장바구니에 "6x2" 를 담았다
    When POST "/member/join.php" 에 "email=new@example.test&passwd=secret12&passwd2=secret12&name= 새회원 &phone=010-2222-3333&zipcode=04524&addr1=서울 새주소&addr2=2층" 을 보낸다
    Then "회원가입이 완료되었습니다." 경고 후 "/member/mypage.php" 로 이동한다
    And DB의 "member WHERE email = 'new@example.test'" 행은 다음과 같다:
      | name      | 새회원 |
      | grade     | SILVER |
      | point     | 0      |
      | admin_yn  | N      |
      | fail_cnt  | 0      |
      | del_yn    | N      |
      | join_date | 지금   |
      | passwd    | 있음   |
    And DB의 "member WHERE email = 'new@example.test' AND passwd = 'secret12'" 행은 0 개다
    And DB의 "cart WHERE mem_id = 5" 행은 다음과 같다:
      | prd_id | 6 |
      | qty    | 2 |
    And DB의 "point_log" 행은 0 개다
    And 메일 로그에는 아무 것도 추가되지 않는다
    When GET "/member/mypage.php" 을 요청한다
    Then 응답 상태는 200 이다
    And "#top_bar" 영역에 "새회원님 (실버)" 가 보인다

  Scenario: MEM-001-S2 탈퇴 회원의 이메일 재사용
    Given "실버" 회원으로 로그인했다
    When POST "/member/withdraw.php" 을 빈 본문으로 보낸다
    And POST "/member/join.php" 에 "email=silver@example.test&passwd=secret12&passwd2=secret12&name=다시&phone=010&zipcode=04524&addr1=주소" 을 보낸다
    Then "회원가입이 완료되었습니다." 경고 후 "/member/mypage.php" 로 이동한다
    And DB의 "member WHERE email = 'silver@example.test'" 행은 다음과 같다:
      | mem_id | 5    |
      | name   | 다시 |
      | del_yn | N    |

  Scenario: MEM-001-S3 이미 로그인한 사용자
    Given "실버" 회원으로 로그인했다
    When GET "/member/join.php" 을 요청한다
    Then "/member/mypage.php" 로 302 이동한다

  Scenario: MEM-002-S1 로그인 성공
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET fail_cnt = 2 WHERE mem_id = 1
      """
    When POST "/member/login.php?return_url=/order/list.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then "/order/list.php" 로 302 이동한다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | fail_cnt   | 0    |
      | lock_until | NULL |
      | last_login | 지금 |
    When GET "/order/list.php" 을 요청한다
    Then "#top_bar" 영역에 "김실버님 (실버)" 가 보인다

  Scenario: MEM-002-S2 빈 입력
    Given 현재 DB 상태를 기억한다
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=" 을 보낸다
    Then ".err" 영역의 텍스트는 "이메일과 비밀번호를 입력해 주세요." 이다
    And DB는 변하지 않았다

  Scenario: MEM-002-S3 로그인 시 비회원 장바구니 병합
    Given 장바구니에 "1x2" 를 담았다
    And "실버" 회원으로 로그인했다
    Then DB의 "cart WHERE mem_id = 1" 행은 다음과 같다:
      | prd_id | 1 |
      | qty    | 2 |
    When GET "/member/logout.php" 을 요청한다
    And GET "/cart/index.php" 을 요청한다
    Then "#cart_cnt" 영역의 텍스트는 "0" 이다

  Scenario: MEM-003-S1 4번째 실패
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET fail_cnt = 3 WHERE mem_id = 1
      """
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=wrong" 을 보낸다
    Then ".err" 영역의 텍스트는 "아이디 또는 비밀번호가 일치하지 않습니다. (4회 실패)" 이다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | fail_cnt | 4 |

  Scenario: MEM-003-S2 5번째 실패로 잠금
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET fail_cnt = 4 WHERE mem_id = 1
      """
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=wrong" 을 보낸다
    Then ".err" 영역의 텍스트는 "로그인 5회 실패로 계정이 잠겼습니다. 30분 후 다시 시도해 주세요." 이다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | fail_cnt | 0 |
    And DB에서 "SELECT lock_until BETWEEN DATE_ADD(NOW(), INTERVAL 29 MINUTE) AND DATE_ADD(NOW(), INTERVAL 30 MINUTE) FROM member WHERE mem_id = 1" 의 값은 "1" 이다

  Scenario: MEM-003-S3 잠금 중 올바른 비밀번호
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET fail_cnt = 2, lock_until = DATE_ADD(NOW(), INTERVAL 10 MINUTE) WHERE mem_id = 1
      """
    And 현재 DB 상태를 기억한다
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then ".err" 영역의 텍스트는 "로그인 5회 실패로 계정이 잠겼습니다. 30분 후 다시 시도해 주세요." 이다
    And DB는 변하지 않았다
    When GET "/member/mypage.php" 을 요청한다
    Then 응답 상태는 302 이다

  Scenario: MEM-003-S4 잠금 시간 경과 후 로그인
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET fail_cnt = 2, lock_until = DATE_SUB(NOW(), INTERVAL 1 MINUTE) WHERE mem_id = 1
      """
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then "/" 로 302 이동한다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | fail_cnt   | 0    |
      | lock_until | NULL |

  Scenario: MEM-003-S5 없는 이메일
    Given 현재 DB 상태를 기억한다
    When POST "/member/login.php" 에 "email=nobody@example.test&passwd=wrong" 을 보낸다
    Then ".err" 영역의 텍스트는 "아이디 또는 비밀번호가 일치하지 않습니다." 이다
    And DB는 변하지 않았다

  Scenario: MEM-004-S1 로그아웃
    Given "실버" 회원으로 로그인했다
    And 관리자로 로그인했다
    When GET "/member/logout.php" 을 요청한다
    Then "로그아웃되었습니다." 경고 후 "/" 로 이동한다
    When GET "/member/mypage.php" 을 요청한다
    Then 응답 상태는 302 이다
    When GET "/admin/dashboard.php" 을 요청한다
    Then 응답 상태는 200 이다

  Scenario: MEM-005-S1 시드 회원의 마이페이지
    Given "실버" 회원으로 로그인했다
    When GET "/member/mypage.php" 을 요청한다
    Then 화면에 "보유 적립금 15,000원" 가 보인다
    And "div:has(> h3:has-text('최근 주문')) tbody tr" 목록은 순서대로 다음을 담고 있다:
      | {ordno:4} |
      | {ordno:1} |
    And 화면에 "적립금 이력이 없습니다." 가 보인다

  Scenario: MEM-005-S2 비로그인
    When GET "/member/mypage.php" 을 요청한다
    Then "/member/login.php?return_url=%2Fmember%2Fmypage.php" 로 302 이동한다

  Scenario: MEM-006-S1 탈퇴 처리
    Given "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1, 6x1" 가 담겨 있다
    When POST "/member/withdraw.php" 을 빈 본문으로 보낸다
    Then "회원 탈퇴가 완료되었습니다." 경고 후 "/" 로 이동한다
    And DB의 "cart WHERE mem_id = 1" 행은 0 개다
    And DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | del_yn   | Y                   |
      | out_date | 지금                |
      | email    | out_1_del@none.test |
      | point    | 15000               |
    And DB의 "orders WHERE mem_id = 1" 행은 2 개다
    When POST "/member/login.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then ".err" 영역의 텍스트는 "아이디 또는 비밀번호가 일치하지 않습니다." 이다

  Scenario: MEM-006-S2 안내 화면
    Given "실버" 회원으로 로그인했다
    And 현재 DB 상태를 기억한다
    When GET "/member/withdraw.php" 을 요청한다
    Then ".login_box" 영역에 "주문내역 및 적립금은 유지되지만 계정은 비활성화됩니다." 가 보인다
    And ".login_box" 영역에 "이메일은 가명으로 처리되어 같은 이메일로 다시 가입할 수 있습니다." 가 보인다
    And ".login_box" 영역에 "이 작업은 되돌릴 수 없습니다." 가 보인다
    And ".login_box button" 영역의 텍스트는 "탈퇴하기" 이다
    And DB는 변하지 않았다

  Scenario: MEM-007-S1 여러 오류 동시 표시
    Given 현재 DB 상태를 기억한다
    When POST "/member/join.php" 에 "email=abc&passwd=123&passwd2=124&name=&phone=&zipcode=&addr1=" 을 보낸다
    Then ".err" 영역에 "올바른 이메일을 입력해 주세요." 가 보인다
    And ".err" 영역에 "비밀번호는 6자 이상입니다." 가 보인다
    And ".err" 영역에 "비밀번호가 일치하지 않습니다." 가 보인다
    And ".err" 영역에 "이름을 입력해 주세요." 가 보인다
    And ".err" 영역에 "연락처를 입력해 주세요." 가 보인다
    And ".err" 영역에 "주소를 입력해 주세요." 가 보인다
    And 입력란 "input[name=email]" 의 값은 "abc" 이다
    And 입력란 "input[name=passwd]" 의 값은 "" 이다
    And DB는 변하지 않았다

  Scenario: MEM-007-S2 이메일 중복
    Given 현재 DB 상태를 기억한다
    When POST "/member/join.php" 에 "email=silver@example.test&passwd=secret12&passwd2=secret12&name=a&phone=1&zipcode=04524&addr1=b" 을 보낸다
    Then ".err" 영역의 텍스트는 "이미 가입된 이메일입니다." 이다
    And DB는 변하지 않았다

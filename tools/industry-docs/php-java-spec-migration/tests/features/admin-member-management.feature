Feature: admin-member-management - 회원 관리

  # 처리 후 응답(200 + PHP 경고)은 FIX-BUG-06 이므로 검사하지 않고 DB 결과만 본다.
  Background:
    Given 관리자로 로그인했다

  Scenario: AME-001-S1 시드 상태
    When GET "/admin/members.php" 을 요청한다
    Then ".admin_main tbody tr" 목록은 순서대로 다음을 담고 있다:
      | admin@example.test  |
      | vip@example.test    |
      | gold@example.test   |
      | silver@example.test |

  Scenario: AME-001-S2 이름·이메일 검색
    When GET "/admin/members.php?q=gold" 을 요청한다
    Then ".admin_main tbody tr" 목록은 순서대로 다음을 담고 있다:
      | gold@example.test |

  Scenario: AME-002-S1 골드로 승급
    When POST "/admin/members.php" 에 "act=grade&mem_id=1&grade=GOLD" 을 보낸다
    Then DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | grade | GOLD |
    Given "회원" 브라우저에서 "실버" 회원으로 로그인했다
    And "회원" 브라우저를 사용한다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When 주문을 접수한다
    Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
      | grade_dc_amt | 3870 |

  Scenario: AME-002-S2 잘못된 등급
    Given 현재 DB 상태를 기억한다
    When POST "/admin/members.php" 에 "act=grade&mem_id=1&grade=PLATINUM" 을 보낸다
    Then admin_log 를 제외한 DB는 변하지 않았다

  Scenario: AME-003-S1 권한 부여
    When POST "/admin/members.php" 에 "act=admin&mem_id=1&admin_yn=Y" 을 보낸다
    Then DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | admin_yn | Y |
    Given "새관리자" 브라우저를 사용한다
    When POST "/admin/login.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then "/admin/dashboard.php" 로 302 이동한다

  Scenario: AME-003-S2 자기 자신
    When POST "/admin/members.php" 에 "act=admin&mem_id=4&admin_yn=N" 을 보낸다
    Then DB의 "member WHERE mem_id = 4" 행은 다음과 같다:
      | admin_yn | Y |

  Scenario: AME-004-S1 탈퇴 처리
    Given "회원" 브라우저에서 "실버" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "6x1" 가 담겨 있다
    When POST "/admin/members.php" 에 "act=del&mem_id=1" 을 보낸다
    Then DB의 "member WHERE mem_id = 1" 행은 다음과 같다:
      | del_yn   | Y                   |
      | out_date | 지금                |
      | email    | out_1_del@none.test |
      | point    | 15000               |
    And DB의 "orders WHERE mem_id = 1" 행은 2 개다
    And DB의 "cart WHERE mem_id = 1" 행은 1 개다
    Given "회원" 브라우저를 사용한다
    When GET "/" 을 요청한다
    Then "#top_bar" 영역에 "로그인" 가 보인다
    And "#top_bar" 영역에 "김실버" 가 보이지 않는다

  Scenario: AME-004-S2 자기 자신
    Given 현재 DB 상태를 기억한다
    When POST "/admin/members.php" 에 "act=del&mem_id=4" 을 보낸다
    Then admin_log 를 제외한 DB는 변하지 않았다

Feature: admin-access-audit - 관리자 로그인·접근 통제·작업 이력

  Scenario: AAU-001-S1 관리자 로그인 성공
    When POST "/admin/login.php" 에 "email=admin@example.test&passwd=demo1234" 을 보낸다
    Then "/admin/dashboard.php" 로 302 이동한다
    When GET "/member/mypage.php" 을 요청한다
    Then 응답 상태는 302 이다
    # 세션의 adm_id 는 다음 작업 이력의 admin_id 로 확인한다
    When POST "/admin/members.php" 에 "act=none" 을 보낸다
    Then DB의 "admin_log WHERE req_uri = '/admin/members.php'" 행은 다음과 같다:
      | admin_id | 4 |

  Scenario: AAU-001-S2 일반 회원 계정
    When POST "/admin/login.php" 에 "email=silver@example.test&passwd=demo1234" 을 보낸다
    Then ".err" 영역의 텍스트는 "관리자 정보가 일치하지 않습니다." 이다

  Scenario: AAU-001-S3 이미 로그인한 관리자
    Given 관리자로 로그인했다
    When GET "/admin/login.php" 을 요청한다
    Then "/admin/dashboard.php" 로 302 이동한다

  Scenario: AAU-002-S1 비로그인 접근
    When GET "/admin/orders.php" 을 요청한다
    Then "/admin/login.php" 로 302 이동한다

  Scenario: AAU-002-S2 권한 회수 즉시 반영
    Given 관리자로 로그인했다
    And DB에 다음을 반영했다:
      """
      UPDATE member SET admin_yn = 'N' WHERE mem_id = 4
      """
    When GET "/admin/dashboard.php" 을 요청한다
    Then "/admin/login.php" 로 302 이동한다
    # adm_id 가 세션에서 제거됐다면 권한을 돌려줘도 다시 로그인해야 한다
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET admin_yn = 'Y' WHERE mem_id = 4
      """
    When GET "/admin/dashboard.php" 을 요청한다
    Then "/admin/login.php" 로 302 이동한다

  Scenario: AAU-002-S3 탈퇴 처리된 관리자
    Given 관리자로 로그인했다
    And DB에 다음을 반영했다:
      """
      UPDATE member SET del_yn = 'Y' WHERE mem_id = 4
      """
    When GET "/admin/dashboard.php" 을 요청한다
    Then "/admin/login.php" 로 302 이동한다

  Scenario: AAU-003-S1 로그아웃
    Given "실버" 회원으로 로그인했다
    And 관리자로 로그인했다
    When GET "/admin/logout.php" 을 요청한다
    Then "/admin/login.php" 로 302 이동한다
    When GET "/member/mypage.php" 을 요청한다
    Then 응답 상태는 200 이다
    When GET "/admin/dashboard.php" 을 요청한다
    Then "/admin/login.php" 로 302 이동한다

  Scenario: AAU-004-S1 등급 변경 기록
    Given 관리자로 로그인했다
    When POST "/admin/members.php" 에 "act=grade&mem_id=1&grade=GOLD" 을 보낸다
    Then DB의 "admin_log WHERE req_uri = '/admin/members.php'" 행은 다음과 같다:
      | admin_id  | 4                                             |
      | post_data | {"act":"grade","mem_id":"1","grade":"GOLD"}   |
      | ip_addr   | 있음                                          |
      | log_date  | 지금                                          |

  Scenario: AAU-004-S2 로그인 시도의 비밀번호 마스킹
    When POST "/admin/login.php" 에 "email=admin@example.test&passwd=secret" 을 보낸다
    Then DB의 "admin_log" 행은 다음과 같다:
      | admin_id  | NULL                                                |
      | post_data | {"email":"admin@example.test","passwd":"****"}      |

  Scenario: AAU-004-S3 GET은 기록하지 않음
    Given 관리자로 로그인했다
    And 현재 DB 상태를 기억한다
    When GET "/admin/orders.php" 을 요청한다
    Then 응답 상태는 200 이다
    And DB는 변하지 않았다

Feature: admin-notice-management - 공지 관리

  # 등록·수정 후 응답(200 + PHP 경고)은 FIX-BUG-06 이므로 검사하지 않고 DB 결과만 본다.
  Background:
    Given 관리자로 로그인했다

  Scenario: ANT-001-S1 시드 상태
    When GET "/admin/notices.php" 을 요청한다
    Then ".admin_main tbody tr" 요소는 4 개다
    And ".admin_main tbody tr >> nth=0" 영역에 "[공지] 가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내" 가 보인다

  Scenario: ANT-002-S1 등록 성공
    When POST "/admin/notices.php" 에 "act=reg&ntc_id=0&subject=점검 안내&content=서버 점검&fix_yn=Y&writer=가나상사" 을 보낸다
    Then DB의 "notice WHERE subject = '점검 안내'" 행은 다음과 같다:
      | content | 서버 점검 |
      | hit     | 0         |
      | fix_yn  | Y         |
      | del_yn  | N         |
      | regdate | 지금      |
    And DB에서 "SELECT CONCAT('[', file_name, '|', file_save, ']') FROM notice WHERE subject = '점검 안내'" 의 값은 "[|]" 이다
    And DB의 "admin_log WHERE req_uri = '/admin/notices.php'" 행은 1 개다
    When GET "/board/notice_list.php" 을 요청한다
    Then ".notice_list li >> nth=0" 영역에 "[공지] 점검 안내" 가 보인다

  Scenario: ANT-002-S2 제목 누락
    Given 현재 DB 상태를 기억한다
    When POST "/admin/notices.php" 에 "act=reg&ntc_id=0&subject=&content=내용" 을 보낸다
    Then 화면에 "제목을 입력해 주세요." 가 보인다
    And admin_log 를 제외한 DB는 변하지 않았다

  Scenario: ANT-003-S1 고정 해제
    When POST "/admin/notices.php" 에 "act=mod&ntc_id=1&subject=가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내&content=내용&writer=가나상사" 을 보낸다
    Then DB의 "notice WHERE ntc_id = 1" 행은 다음과 같다:
      | fix_yn  | N                   |
      | hit     | 1520                |
      | regdate | 2026-10-01 09:00:00 |
    When GET "/board/notice_list.php" 을 요청한다
    Then ".notice_list li >> nth=0" 영역에 "고객센터 운영시간 변경 안내" 가 보인다
    And ".notice_list li >> nth=3" 영역에 "웰컴 쿠폰 안내" 가 보인다

  Scenario: ANT-003-S2 첨부 유지
    Given DB에 다음을 반영했다:
      """
      UPDATE notice SET file_name = 'a.pdf', file_save = 'saved_a.pdf' WHERE ntc_id = 2
      """
    When POST "/admin/notices.php" 에 "act=mod&ntc_id=2&subject=수정한 제목&content=내용&writer=가나상사" 을 보낸다
    Then DB의 "notice WHERE ntc_id = 2" 행은 다음과 같다:
      | subject   | 수정한 제목 |
      | file_name | a.pdf       |
      | file_save | saved_a.pdf |

  Scenario: ANT-004-S1 삭제
    When POST "/admin/notices.php" 에 "act=del&ntc_id=2" 을 보낸다
    Then 화면에 "공지를 삭제했습니다." 가 보인다
    And DB의 "notice WHERE ntc_id = 2" 행은 다음과 같다:
      | del_yn | Y |
    When GET "/board/notice_list.php" 을 요청한다
    Then 화면에 "총 3개의 공지" 가 보인다
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Then "공지사항을 찾을 수 없습니다." 경고 후 "/board/notice_list.php" 로 이동한다

  Scenario: ANT-005-S1 첨부 등록
    When POST "/admin/notices.php" 에 파일 "안내.pdf" 을 "file" 필드로 첨부하고 "act=reg&ntc_id=0&subject=첨부 공지&content=내용&writer=가나상사" 을 보낸다
    Then DB의 "notice WHERE subject = '첨부 공지'" 행은 다음과 같다:
      | file_name | 안내.pdf |
    And DB의 "notice WHERE subject = '첨부 공지' AND file_save NOT LIKE '%/%'" 행은 1 개다
    And "SELECT file_save FROM notice WHERE subject = '첨부 공지'" 의 파일명은 올린 시각과 원본명 "안내.pdf" 로 만들어졌다
    When GET "/board/notice_list.php" 을 요청한다
    Then ".notice_list li:has-text('첨부 공지')" 영역에 "[첨부]" 가 보인다

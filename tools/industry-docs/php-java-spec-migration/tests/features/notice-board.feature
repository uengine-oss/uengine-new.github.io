Feature: notice-board - 고객 공지와 첨부

  Scenario: NTC-001-S1 시드 상태
    When GET "/board/notice_list.php" 을 요청한다
    Then 화면에 "총 4개의 공지" 가 보인다
    And ".notice_list li" 목록은 순서대로 다음을 담고 있다:
      | [공지] 가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내 2026.10.01 |
      | 고객센터 운영시간 변경 안내 2026.12.01                      |
      | 배송 및 교환/반품 안내 2026.11.15                           |
      | 11월 신규 상품 입고 안내 2026.11.01                         |

  Scenario: NTC-001-S2 삭제된 공지 제외
    Given DB에 다음을 반영했다:
      """
      UPDATE notice SET del_yn = 'Y' WHERE ntc_id = 2
      """
    When GET "/board/notice_list.php" 을 요청한다
    Then 화면에 "총 3개의 공지" 가 보인다
    And 화면에 "11월 신규 상품 입고 안내" 가 보이지 않는다

  Scenario: NTC-001-S3 첨부 표시
    Given DB에 다음을 반영했다:
      """
      UPDATE notice SET file_name = 'a.pdf', file_save = 'files/a.pdf' WHERE ntc_id = 2
      """
    When GET "/board/notice_list.php" 을 요청한다
    Then ".notice_list li:has(a[href$='id=2'])" 영역에 "11월 신규 상품 입고 안내 [첨부]" 가 보인다
    And ".notice_list li:has(a[href$='id=3'])" 영역에 "[첨부]" 가 보이지 않는다

  Scenario: NTC-002-S1 조회수 세션당 1회
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Then "tr:has(th:text-is('조회')) td" 영역의 텍스트는 "830" 이다
    And DB의 "notice WHERE ntc_id = 2" 행은 다음과 같다:
      | hit | 831 |
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Then "tr:has(th:text-is('조회')) td" 영역의 텍스트는 "831" 이다
    And DB의 "notice WHERE ntc_id = 2" 행은 다음과 같다:
      | hit | 831 |

  Scenario: NTC-002-S2 다른 세션
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Given "다른" 브라우저를 사용한다
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Then DB의 "notice WHERE ntc_id = 2" 행은 다음과 같다:
      | hit | 832 |

  Scenario: NTC-002-S3 이전/다음
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Then "a.btn:text-is('이전')" 의 "href" 속성은 "/board/notice_view.php?id=1" 이다
    And "a.btn:text-is('다음')" 의 "href" 속성은 "/board/notice_view.php?id=3" 이다
    And "a.btn:text-is('목록')" 의 "href" 속성은 "/board/notice_list.php" 이다

  Scenario: NTC-002-S4 없는 공지
    When GET "/board/notice_view.php?id=9999" 을 요청한다
    Then "공지사항을 찾을 수 없습니다." 경고 후 "/board/notice_list.php" 로 이동한다
    Given DB에 다음을 반영했다:
      """
      UPDATE notice SET del_yn = 'Y' WHERE ntc_id = 2
      """
    When GET "/board/notice_view.php?id=2" 을 요청한다
    Then "공지사항을 찾을 수 없습니다." 경고 후 "/board/notice_list.php" 로 이동한다

  Scenario: NTC-003-S1 첨부 없음
    When GET "/board/download.php?id=2" 을 요청한다
    Then "파일을 찾을 수 없습니다." 경고 후 "/board/notice_list.php" 로 이동한다

  Scenario: NTC-003-S2 파일 유실
    Given 업로드 폴더에 "files/missing.pdf" 파일이 없다
    And DB에 다음을 반영했다:
      """
      UPDATE notice SET file_name = 'a.pdf', file_save = 'files/missing.pdf' WHERE ntc_id = 2
      """
    When GET "/board/download.php?id=2" 을 요청한다
    Then "파일이 존재하지 않습니다." 경고 후 "/board/notice_view.php?id=2" 로 이동한다

  Scenario: NTC-004-S1 정상 다운로드
    Given 업로드 폴더에 "files/x.pdf" 파일이 "PDF-CONTENT-1234" 내용으로 있다
    And DB에 다음을 반영했다:
      """
      UPDATE notice SET file_name = '안내.pdf', file_save = 'files/x.pdf' WHERE ntc_id = 2
      """
    When GET "/board/download.php?id=2" 을 요청한다
    Then 응답 상태는 200 이다
    And 응답 헤더 "Content-Type" 는 "application/octet-stream" 이다
    And 응답 헤더 "Content-Disposition" 는 'attachment; filename="%EC%95%88%EB%82%B4.pdf"' 이다
    And 응답 헤더 "Content-Length" 는 "16" 이다
    And 응답 본문은 "PDF-CONTENT-1234" 이다

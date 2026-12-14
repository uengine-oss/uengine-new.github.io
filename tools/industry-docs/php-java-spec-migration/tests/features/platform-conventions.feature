Feature: platform-conventions - 세션·응답·페이징·표시 형식·DB 규약

  Scenario: PLT-001-S1 유효한 세션 회원
    Given "실버" 회원으로 로그인했다
    When GET "/" 을 요청한다
    Then "#top_bar" 영역에 "김실버님 (실버)" 가 보인다

  Scenario: PLT-001-S2 탈퇴한 회원의 세션
    Given "실버" 회원으로 로그인했다
    And DB에 다음을 반영했다:
      """
      UPDATE member SET del_yn = 'Y' WHERE mem_id = 1
      """
    When GET "/" 을 요청한다
    Then "#top_bar" 영역에 "로그인" 가 보인다
    And "#top_bar" 영역에 "회원가입" 가 보인다
    # 세션에서 제거됐다면 회원을 되살려도 로그인 상태가 돌아오지 않는다
    When DB에 다음을 반영한다:
      """
      UPDATE member SET del_yn = 'N' WHERE mem_id = 1
      """
    And GET "/" 을 요청한다
    Then "#top_bar" 영역에 "김실버" 가 보이지 않는다

  Scenario: PLT-002-S1 비로그인으로 주문 목록 접근
    When GET "/order/list.php?stat=PAID" 을 요청한다
    Then "/member/login.php?return_url=%2Forder%2Flist.php%3Fstat%3DPAID" 로 302 이동한다

  Scenario: PLT-003-S1 메시지 후 이동
    When GET "/product/view.php?id=9999" 을 요청한다
    Then "상품을 찾을 수 없습니다." 경고 후 "/product/list.php" 로 이동한다
    When 브라우저에서 "/product/view.php?id=9999" 을 연다
    Then 브라우저 주소는 "/product/list.php" 이다
    And 알림창에 "상품을 찾을 수 없습니다." 가 떴다

  Scenario: PLT-003-S2 메시지 후 뒤로
    When POST "/cart/add.php" 에 "prd_id=4&qty=1" 을 보낸다
    Then "품절된 상품입니다." 경고 후 이전 화면으로 돌아간다

  Scenario: PLT-004-S1 첫 블록
    When GET "/product/list.php?page=2" 을 요청한다
    Then ".paging > *" 목록은 순서대로 다음을 담고 있다:
      | 1 |
      | 2 |
      | 3 |
    And ".paging strong" 영역의 텍스트는 "2" 이다
    And ".paging .first, .paging .prev, .paging .next, .paging .last" 요소는 0 개다

  Scenario: PLT-004-S2 둘째 블록
    Given DB에 다음을 반영했다:
      """
      INSERT INTO notice (subject, content, regdate, del_yn)
      WITH RECURSIVE s(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 241)
      SELECT CONCAT('공지 ', n), '', NOW(), 'N' FROM s
      """
    When GET "/board/notice_list.php?page=12" 을 요청한다
    Then ".paging > *" 목록은 순서대로 다음을 담고 있다:
      | 처음 |
      | 이전 |
      | 11   |
      | 12   |
      | 13   |
      | 14   |
      | 15   |
      | 16   |
      | 17   |
      | 18   |
      | 19   |
      | 20   |
      | 다음 |
      | 끝   |
    And ".paging .first" 의 "href" 속성은 "/board/notice_list.php?page=1" 이다
    And ".paging .prev" 의 "href" 속성은 "/board/notice_list.php?page=10" 이다
    And ".paging .next" 의 "href" 속성은 "/board/notice_list.php?page=21" 이다
    And ".paging .last" 의 "href" 속성은 "/board/notice_list.php?page=25" 이다

  Scenario: PLT-004-S3 결과 없음
    When GET "/product/list.php?q=존재하지않는상품" 을 요청한다
    Then ".paging" 요소는 0 개다

  Scenario: PLT-005-S1 이름 마스킹
    Given DB에 다음을 반영했다:
      """
      UPDATE member SET name = '홍길동' WHERE mem_id = 1;
      UPDATE member SET name = '이순' WHERE mem_id = 2;
      UPDATE member SET name = '김' WHERE mem_id = 3;
      INSERT INTO review (prd_id, mem_id, item_id, score, content, regdate) VALUES
        (2, 1, 101, 5, 'a', '2026-12-03 10:00:00'), (2, 2, 102, 5, 'b', '2026-12-02 10:00:00'), (2, 3, 103, 5, 'c', '2026-12-01 10:00:00')
      """
    When GET "/product/view.php?id=2" 을 요청한다
    Then ".review_item b" 목록은 순서대로 다음을 담고 있다:
      | 홍*동 |
      | 이*   |
      | 김    |

  Scenario: PLT-005-S2 날짜 형식
    Given DB에 다음을 반영했다:
      """
      UPDATE orders SET ord_date = '2026-12-01 09:00:00' WHERE ord_id = 5
      """
    And "골드" 회원으로 로그인했다
    When GET "/order/list.php?stat=PAID" 을 요청한다
    Then "table.tbl tbody" 영역에 "2026.12.01" 가 보인다
    When GET "/order/view.php?id=5" 을 요청한다
    Then 화면에 "2026-12-01 09:00" 가 보인다

  Scenario: PLT-006-S1 DB 접속 실패
    Given 애플리케이션이 DB에 접속할 수 없게 만들었다
    When GET "/" 을 요청한다
    Then 응답 본문에 "<p>DB 접속 오류 : " 가 있다
    And "#wrap, #header, #container" 요소는 0 개다

  Scenario: PLT-006-S2 쿼리 실패 시 롤백
    Given "골드" 회원으로 로그인했다
    And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
    And point_log 에 기록할 때 SQL 오류가 나도록 만들었다
    And 현재 DB 상태를 기억한다
    When "use_point=1000" 값으로 주문을 접수한다
    Then 응답은 이동이나 알림 없이 중단된다
    And DB는 변하지 않았다
    And 메일 로그에는 아무 것도 추가되지 않는다

  Scenario: PLT-007-S1 저장 파일명
    Given 관리자로 로그인했다
    When POST "/admin/products.php" 에 파일 "a.png" 을 "img" 필드로 첨부하고 "act=reg&prd_id=0&cate_cd=C10&prd_nm=파일 상품&price=1000&stock=1&prd_desc=" 을 보낸다
    Then "SELECT img_file FROM product WHERE prd_nm = '파일 상품'" 의 파일명은 올린 시각과 원본명 "a.png" 로 만들어졌다

  Scenario: PLT-007-S2 저장된 이미지 제공
    Given 업로드 폴더에 "files/20261211_182005_x_a.png" 파일이 "image-bytes" 내용으로 있다
    And DB에 다음을 반영했다:
      """
      UPDATE product SET img_file = 'files/20261211_182005_x_a.png' WHERE prd_id = 1
      """
    When GET "/product/view.php?id=1" 을 요청한다
    Then ".prd_view .img img" 의 "src" 속성은 "/upload/files/20261211_182005_x_a.png" 이다
    When GET "/upload/files/20261211_182005_x_a.png" 을 요청한다
    Then 응답 상태는 200 이다
    And 응답 본문은 "image-bytes" 이다

  Scenario: PLT-008-S1 이미지 대체
    Then DB에서 "SELECT img_file FROM product WHERE prd_id = 1" 의 값은 "NULL" 이다
    When GET "/product/view.php?id=1" 을 요청한다
    Then ".prd_view .img img" 의 "src" 속성은 "/images/noimg.png" 이다

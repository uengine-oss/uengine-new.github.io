Feature: admin-product-management - 상품 관리

  # 등록·수정 후 응답(200 + PHP 경고)은 FIX-BUG-06 이므로 검사하지 않고 DB 결과만 본다.
  Background:
    Given 관리자로 로그인했다

  Scenario: APR-001-S1 시드 상태 목록
    When GET "/admin/products.php" 을 요청한다
    Then ".admin_main tbody tr" 요소는 20 개다
    And ".admin_main tbody tr >> nth=0 >> td >> nth=0" 영역의 텍스트는 "36" 이다
    And ".admin_main tbody tr >> nth=19 >> td >> nth=0" 영역의 텍스트는 "17" 이다
    And ".paging > *" 목록은 순서대로 다음을 담고 있다:
      | 1 |
      | 2 |
    When GET "/admin/products.php?page=2" 을 요청한다
    Then ".admin_main tbody tr" 요소는 16 개다

  Scenario: APR-001-S2 삭제 상품도 표시
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 36
      """
    When GET "/admin/products.php" 을 요청한다
    Then ".admin_main tbody tr >> nth=0" 영역에 "삭제" 가 보인다
    And ".admin_main tbody tr >> nth=0 >> button" 요소는 0 개다
    And ".admin_main tbody tr >> nth=0" 의 "style" 속성은 "opacity:.5;" 이다

  Scenario: APR-001-S3 수정 폼
    When GET "/admin/products.php?edit=1" 을 요청한다
    Then ".admin_main h3" 영역의 텍스트는 "상품 수정" 이다
    And 입력란 "input[name=prd_nm]" 의 값은 "가나 회전형 사무용 의자" 이다
    And 입력란 "input[name=price]" 의 값은 "129000" 이다
    And 입력란 "input[name=stock]" 의 값은 "18" 이다
    And 입력란 "select[name=cate_cd]" 의 값은 "C10" 이다

  Scenario: APR-002-S1 등록 성공
    When POST "/admin/products.php" 에 "act=reg&prd_id=0&cate_cd=C10&prd_nm= 가나 신상품 &price=10000&stock=5&prd_desc=설명" 을 보낸다
    Then DB의 "product WHERE prd_nm = '가나 신상품'" 행은 다음과 같다:
      | cate_cd  | C10   |
      | price    | 10000 |
      | stock    | 5     |
      | img_file | NULL  |
      | sale_cnt | 0     |
      | del_yn   | N     |
      | regdate  | 지금  |
      | moddate  | 지금  |
    And DB의 "admin_log WHERE req_uri = '/admin/products.php'" 행은 1 개다
    When GET "/" 을 요청한다
    Then ".main_section >> nth=0 >> .name >> nth=0" 영역의 텍스트는 "가나 신상품" 이다
    When GET "/product/list.php?cate=C10" 을 요청한다
    Then 화면에 "가나 신상품" 가 보인다

  Scenario: APR-002-S2 필수값 누락
    Given 현재 DB 상태를 기억한다
    When POST "/admin/products.php" 에 "act=reg&prd_id=0&cate_cd=C10&prd_nm=&price=10000&stock=5" 을 보낸다
    Then 화면에 "상품명과 가격을 올바르게 입력해 주세요." 가 보인다
    And admin_log 를 제외한 DB는 변하지 않았다

  Scenario: APR-002-S3 음수 가격
    Given 현재 DB 상태를 기억한다
    When POST "/admin/products.php" 에 "act=reg&prd_id=0&cate_cd=C10&prd_nm=음수&price=-1&stock=5" 을 보낸다
    Then 화면에 "상품명과 가격을 올바르게 입력해 주세요." 가 보인다
    And admin_log 를 제외한 DB는 변하지 않았다

  Scenario: APR-003-S1 가격과 재고 수정
    Given DB에 다음을 반영했다:
      """
      INSERT INTO order_item (ord_id, prd_id, prd_nm, unit_price, qty) VALUES (5, 6, '가나 데스크 트레이 3단', 29000, 1)
      """
    When POST "/admin/products.php" 에 "act=mod&prd_id=6&cate_cd=C20&prd_nm=가나 데스크 트레이 3단&price=31000&stock=10&prd_desc=설명" 을 보낸다
    Then DB의 "product WHERE prd_id = 6" 행은 다음과 같다:
      | price    | 31000 |
      | stock    | 10    |
      | moddate  | 지금  |
      | sale_cnt | 330   |
    And DB의 "order_item WHERE prd_id = 6" 행은 다음과 같다:
      | unit_price | 29000 |

  Scenario: APR-003-S2 이미지 유지
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET img_file = 'files/keep.png' WHERE prd_id = 6
      """
    When POST "/admin/products.php" 에 "act=mod&prd_id=6&cate_cd=C20&prd_nm=이름 변경&price=29000&stock=40&prd_desc=" 을 보낸다
    Then DB의 "product WHERE prd_id = 6" 행은 다음과 같다:
      | prd_nm   | 이름 변경      |
      | img_file | files/keep.png |

  Scenario: APR-004-S1 삭제 효과
    Given "실버" 브라우저에서 "실버" 회원으로 로그인했다
    And "골드" 브라우저에서 "골드" 회원으로 로그인했다
    And 회원 1 의 장바구니에 "1x1" 가 담겨 있다
    When POST "/admin/products.php" 에 "act=del&prd_id=1" 을 보낸다
    Then 화면에 "상품을 삭제했습니다(주문 내역은 유지)." 가 보인다
    And DB의 "product WHERE prd_id = 1" 행은 다음과 같다:
      | del_yn  | Y    |
      | moddate | 지금 |
    Given "실버" 브라우저를 사용한다
    When GET "/product/list.php?q=회전형" 을 요청한다
    Then 화면에 "등록된 상품이 없습니다." 가 보인다
    When GET "/product/view.php?id=1" 을 요청한다
    Then "상품을 찾을 수 없습니다." 경고 후 "/product/list.php" 로 이동한다
    When GET "/cart/index.php" 을 요청한다
    Then 화면에 "장바구니에 담긴 상품이 없습니다." 가 보인다
    Given "골드" 브라우저를 사용한다
    When GET "/order/view.php?id=5" 을 요청한다
    Then 화면에 "(삭제된 상품)" 가 보인다
    And DB의 "cart WHERE mem_id = 1 AND prd_id = 1" 행은 1 개다

  Scenario: APR-004-S2 재삭제 불가
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 36
      """
    When GET "/admin/products.php" 을 요청한다
    Then ".admin_main tbody tr >> nth=0 >> button" 요소는 0 개다
    And ".admin_main tbody tr >> nth=1 >> button" 요소는 1 개다

  Scenario: APR-005-S1 이미지 포함 등록
    When POST "/admin/products.php" 에 파일 "a.png" 을 "img" 필드로 첨부하고 "act=reg&prd_id=0&cate_cd=C10&prd_nm=이미지 상품&price=1000&stock=1&prd_desc=" 을 보낸다
    Then DB의 "product WHERE prd_nm = '이미지 상품' AND img_file LIKE 'files/%'" 행은 1 개다
    And "SELECT img_file FROM product WHERE prd_nm = '이미지 상품'" 의 파일명은 올린 시각과 원본명 "a.png" 로 만들어졌다

  Scenario: APR-005-S2 저장 실패
    Given 업로드 저장 위치에 쓸 수 없게 만들었다
    When POST "/admin/products.php" 에 파일 "a.png" 을 "img" 필드로 첨부하고 "act=reg&prd_id=0&cate_cd=C10&prd_nm=저장 실패&price=1000&stock=1&prd_desc=" 을 보낸다
    Then DB의 "product WHERE prd_nm = '저장 실패'" 행은 다음과 같다:
      | img_file | NULL |

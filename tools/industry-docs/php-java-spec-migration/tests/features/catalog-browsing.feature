Feature: catalog-browsing - 메인·머리글·상품 목록·검색·상세

  Scenario: CAT-001-S1 시드 상태의 메인
    When GET "/" 을 요청한다
    Then ".main_section >> nth=0 >> .name" 목록은 순서대로 다음을 담고 있다:
      | 가나 멀티 콘센트 5구          |
      | 가나 문서 정리 바스켓         |
      | 가나 데스크 오거나이저        |
      | 가나 필라테스 링              |
      | 가나 접이식 운동 매트         |
      | 가나 마사지 볼 피라미드       |
      | 가나 스트레치 밴드 세트       |
      | 가나 텀블러 스테인리스 350ml  |
    And ".main_section >> nth=1 >> .name" 목록은 순서대로 다음을 담고 있다:
      | 가나 스테플러 대형 12매       |
      | 가나 커피원두 콜롬비아 1kg    |
      | 가나 문구 수납 바구니         |
      | 가나 텀블러 스테인리스 350ml  |
      | 가나 인체공학 사무 의자 PRO   |
      | 가나 블랙티 티백 30입         |
      | 가나 스테디컬러 볼펜 10색     |
      | 가나 세제 리필 2L             |
    And ".main_section >> nth=1 >> .rank" 목록은 순서대로 다음을 담고 있다:
      | 1 |
      | 2 |
      | 3 |
      | 4 |
      | 5 |
      | 6 |
      | 7 |
      | 8 |
    And ".main_notice li" 요소는 4 개다
    And ".main_notice li >> nth=0" 영역에 "[공지] 가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내" 가 보인다
    And ".main_section >> nth=0 >> .more" 의 "href" 속성은 "/product/list.php?sort=new" 이다
    And ".main_section >> nth=1 >> .more" 의 "href" 속성은 "/product/list.php?sort=best" 이다

  Scenario: CAT-001-S2 삭제 상품 제외
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 12
      """
    When GET "/" 을 요청한다
    Then 화면에 "가나 스테플러 대형 12매" 가 보이지 않는다

  Scenario: CAT-002-S1 분류 메뉴
    When GET "/" 을 요청한다
    Then "#gnb li" 목록은 순서대로 다음을 담고 있다:
      | 전체상품      |
      | 오피스 가구   |
      | 데스크 소품   |
      | 문구 스테이션 |
      | 전기/가전     |
      | 식품/디저트   |
      | 생활용품      |
      | 스포츠/건강   |
      | 기타          |
    And "#gnb li >> nth=1 >> a" 의 "href" 속성은 "/product/list.php?cate=C10" 이다

  Scenario: CAT-002-S2 미사용 분류
    Given DB에 다음을 반영했다:
      """
      UPDATE category SET use_yn = 'N' WHERE cate_cd = 'C80'
      """
    When GET "/" 을 요청한다
    Then "#gnb" 영역에 "기타" 가 보이지 않는다
    And "#gnb li" 요소는 8 개다

  Scenario: CAT-003-S1 가격 오름차순
    When GET "/product/list.php?sort=price_asc" 을 요청한다
    Then ".prd_list > li >> nth=0" 영역에 "가나 바인더 A4 15볼트" 가 보인다
    And ".prd_list > li >> nth=0" 영역에 "7,500원" 가 보인다
    And "/product/list.php?sort=price_asc" 의 전체 페이지는 판매 가능 상품, 품절 상품 순이고 각각 가격 오름차순이다

  Scenario: CAT-003-S2 분류 필터
    When GET "/product/list.php?cate=C10" 을 요청한다
    Then ".page_tit" 영역의 텍스트는 "오피스 가구" 이다
    And 화면에 "총 5개의 상품" 가 보인다

  Scenario: CAT-003-S3 알 수 없는 정렬값
    When GET "/product/list.php?sort=foo" 을 요청한다
    Then ".sort_tab li.on" 영역의 텍스트는 "신상품순" 이다
    And ".prd_list > li >> nth=0" 영역에 "가나 멀티 콘센트 5구" 가 보인다

  Scenario: CAT-004-S1 단어 AND 검색
    When GET "/product/list.php?q=데스크 조명" 을 요청한다
    Then ".prd_list .name" 목록은 순서대로 다음을 담고 있다:
      | 가나 데스크 조명 LED |
    And 화면에 "'데스크 조명' 검색결과 1건" 가 보인다

  Scenario: CAT-004-S2 한 글자 검색어
    When GET "/product/list.php?q=가" 을 요청한다
    Then "검색어는 2글자 이상 입력하세요" 경고 후 이전 화면으로 돌아간다
    And ".prd_list, .sort_tab" 요소는 0 개다
    When 브라우저에서 "/" 을 연다
    And 같은 탭에서 "/product/list.php?q=가" 로 이동한다
    Then 브라우저 주소는 "/" 이다
    And 알림창에 "검색어는 2글자 이상 입력하세요" 가 떴다

  Scenario: CAT-004-S3 검색 결과 없음
    When GET "/product/list.php?q=존재하지않는상품" 을 요청한다
    Then 화면에 "등록된 상품이 없습니다." 가 보인다

  Scenario: CAT-005-S1 삭제된 상품
    Given DB에 다음을 반영했다:
      """
      UPDATE product SET del_yn = 'Y' WHERE prd_id = 1
      """
    When GET "/product/view.php?id=1" 을 요청한다
    Then "상품을 찾을 수 없습니다." 경고 후 "/product/list.php" 로 이동한다

  Scenario: CAT-006-S1 공지 5개 제한과 제목 자르기
    Given DB에 다음을 반영했다:
      """
      INSERT INTO notice (subject, content, regdate, del_yn) VALUES
        ('일이삼사오육칠팔구십일이삼사오육칠팔구십일이삼사오육칠팔구십일이삼사오', '', '2026-12-05 09:00:00', 'N'),
        ('추가 공지', '', '2026-12-03 09:00:00', 'N')
      """
    When GET "/" 을 요청한다
    Then ".main_notice li" 목록은 순서대로 다음을 담고 있다:
      | [공지] 가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내                  |
      | 일이삼사오육칠팔구십일이삼사오육칠팔구십일이삼사오육칠팔구십... 2026.12.05 |
      | 추가 공지                                                        |
      | 고객센터 운영시간 변경 안내                                      |
      | 배송 및 교환/반품 안내                                           |
    And 화면에 "5만원 이상 구매 시 무료배송" 가 보인다
    And ".main_cs" 영역에 "02-000-0000" 가 보인다
    And ".main_cs" 영역에 "평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)" 가 보인다
    And ".main_cs" 영역에 "주말, 공휴일 휴무" 가 보인다

  Scenario: CAT-007-S1 시드 상태 기본 목록
    When GET "/product/list.php" 을 요청한다
    Then 화면에 "총 36개의 상품" 가 보인다
    And ".prd_list > li" 요소는 12 개다
    And ".paging > *" 목록은 순서대로 다음을 담고 있다:
      | 1 |
      | 2 |
      | 3 |
    And "/product/list.php" 의 전체 페이지에서 상품 "4,7,10,19,23,28,33" 은 모두 판매 가능 상품 뒤에 있다

  Scenario: CAT-007-S2 없는 분류
    When GET "/product/list.php?cate=ZZZ" 을 요청한다
    Then 화면에 "등록된 상품이 없습니다." 가 보인다
    And 화면에 "총 0개의 상품" 가 보인다
    And ".page_tit" 영역의 텍스트는 "전체상품" 이다

  Scenario: CAT-008-S1 골드 회원이 보는 가격
    Given "골드" 회원으로 로그인했다
    When GET "/product/view.php?id=1" 을 요청한다
    Then ".prd_view .price span >> nth=0" 영역의 텍스트는 "129,000원" 이다
    And ".prd_view .price span >> nth=0" 요소에 취소선이 있다
    And ".prd_view .price" 영역에 "(골드 3% 3,870원 할인)" 가 보인다
    And ".prd_view .price" 영역에 "125,130원" 가 보인다

  Scenario: CAT-008-S2 비회원이 보는 가격
    When GET "/product/view.php?id=1" 을 요청한다
    Then ".prd_view .price" 영역의 텍스트는 "129,000원" 이다
    And ".prd_view" 영역에 "할인" 가 보이지 않는다

  Scenario: CAT-008-S3 품절 임박
    When GET "/product/view.php?id=31" 을 요청한다
    Then 화면에 "품절임박 · 재고 5개 남음" 가 보인다
    And "form[action='/cart/add.php']" 요소는 1 개다

  Scenario: CAT-008-S4 품절
    When GET "/product/view.php?id=4" 을 요청한다
    Then 화면에 "품절 - 현재 구매할 수 없습니다" 가 보인다
    And "form[action='/cart/add.php']" 요소는 0 개다

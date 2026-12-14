# catalog-browsing Specification

## Purpose
고객이 보는 메인·공통 머리글·상품 목록·검색·상품 상세의 조회 동작을 정의한다. (ID 접두사 `CAT`)

- 원본: `www/index.php`, `www/inc/header.php`, `www/product/list.php`, `www/product/view.php`, `lib/common.php:100-103`
- 관련 고칠 것: FIX-SEC-02, FIX-SEC-03 / 관련 질문: Q-16
- 리뷰 표시·작성은 `reviews` 명세, 가격 산식은 `pricing-and-shipping` 명세를 따른다.

## Requirements

### Requirement: CAT-001 메인 신상품과 베스트
시스템은 메인(`/`)에 신상품 8개, 베스트 8개, 공지 5개와 고정 안내를 보여줘야 한다(SHALL).
- 대상 상품은 `del_yn='N'`만. 재고 0 이하이면 `품절` 표시
- 신상품: `regdate DESC, prd_id DESC` 상위 8개, `더보기`는 `/product/list.php?sort=new`
- 베스트: `sale_cnt DESC, prd_id DESC` 상위 8개, 1부터 순위 번호 표시, `더보기`는 `/product/list.php?sort=best`
- 코드: `www/index.php:4-88`

#### Scenario: CAT-001-S1 시드 상태의 메인
- **GIVEN** 시드 상태이다
- **WHEN** `GET /`를 요청한다
- **THEN** 신상품 8개(등록일이 가장 늦은 상품부터), 베스트 8개(판매수량 많은 순), 공지 4개가 표시된다
- **AND** 고정 공지(`가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내`)가 맨 앞에 `[공지]`와 함께 표시된다

#### Scenario: CAT-001-S2 삭제 상품 제외
- **GIVEN** 판매수량이 가장 많은 상품이 소프트 삭제되었다
- **WHEN** `GET /`를 요청한다
- **THEN** 그 상품은 신상품·베스트에 나타나지 않는다

### Requirement: CAT-002 공통 머리글과 분류 메뉴
시스템은 모든 고객 화면 상단에 로그인 상태별 메뉴와 장바구니 개수, 검색창, 분류 메뉴를 보여줘야 한다(SHALL).
- 회원: `{이름}님 ({등급명})`, 마이페이지, 주문조회, 로그아웃 / 비회원: 로그인, 회원가입
- 공통: 장바구니(개수 배지), 공지사항
- 분류 메뉴: `전체상품` + `use_yn='Y'` 분류를 `sort_ord, cate_cd` 순으로 `/product/list.php?cate={코드}` 링크로 표시
- 검색창은 현재 `q` 값을 유지해 표시한다.
- 화면 제목은 `{페이지 제목} - 가나상사 쇼핑몰`(페이지 제목이 없으면 `가나상사 쇼핑몰`)
- 코드: `www/inc/header.php:2-55`, `lib/common.php:100-103`

#### Scenario: CAT-002-S1 분류 메뉴
- **GIVEN** 시드 분류 8개가 모두 사용 중이다
- **WHEN** 임의의 고객 화면을 요청한다
- **THEN** `전체상품`, `오피스 가구`, `데스크 소품`, ..., `기타` 순으로 표시된다

#### Scenario: CAT-002-S2 미사용 분류
- **GIVEN** 분류 `C80`의 `use_yn='N'`이다
- **WHEN** 임의의 고객 화면을 요청한다
- **THEN** `기타`는 메뉴에 표시되지 않는다

### Requirement: CAT-003 상품 목록 필터와 정렬
시스템은 `GET /product/list.php`에서 미삭제 상품을 조건에 맞게 12개씩 보여줘야 한다(SHALL).
- 필터: `cate`(분류 코드), `q`(검색어)
- 정렬 `sort`: `new`(등록일 최신순, 기본·알 수 없는 값), `best`(판매수량 많은 순), `price_asc`, `price_desc`, `name`(상품명 오름차순). 표시명은 신상품순·인기순·낮은가격순·높은가격순·상품명순
- 공통 정렬 규칙: **재고 0 이하 상품은 항상 맨 뒤**, 그 안에서 선택한 정렬, 마지막 타이브레이커는 `prd_id DESC`
- 코드: `www/product/list.php:4-122`

#### Scenario: CAT-003-S1 가격 오름차순
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?sort=price_asc`를 요청한다
- **THEN** 재고가 있는 상품이 가격 낮은 순(`바인더 A4 15볼트` 7,500원이 첫 번째)으로, 그 뒤에 품절 상품이 가격 낮은 순으로 표시된다

#### Scenario: CAT-003-S2 분류 필터
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?cate=C10`를 요청한다
- **THEN** 페이지 제목은 `오피스 가구`, `총 5개의 상품`이 표시된다

#### Scenario: CAT-003-S3 알 수 없는 정렬값
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?sort=foo`를 요청한다
- **THEN** `new`(신상품순)로 정렬되고 신상품순 탭이 선택 상태이다

### Requirement: CAT-004 상품 검색
시스템은 검색어 `q`가 있으면 공백으로 나눈 모든 단어를 상품명에 포함하는 상품만 보여줘야 한다(SHALL).
- 검색어는 앞뒤 공백 제거 후 2글자(문자 수) 이상이어야 한다. 미만이면 `alert('검색어는 2글자 이상 입력하세요')` 후 뒤로 이동한다. (브라우저 측 검사는 문구 끝에 `.`가 붙는다: `www/js/common.js:4-10`)
- 각 단어는 `prd_nm LIKE '%단어%'` AND 조건이다.
- 결과 머리에 `'{검색어}' 검색결과 N건`을 표시한다.
- 정렬·분류·페이지 이동 링크는 `q`를 유지한다.
- 코드: `www/product/list.php:12-31`, `www/product/list.php:86-90`
- 검색어를 이스케이프하지 않는 문제는 FIX-SEC-02, FIX-SEC-03

#### Scenario: CAT-004-S1 단어 AND 검색
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?q=데스크 조명`을 요청한다
- **THEN** 상품명에 `데스크`와 `조명`이 모두 들어간 `가나 데스크 조명 LED`만 표시된다
- **AND** `'데스크 조명' 검색결과 1건`이 표시된다

#### Scenario: CAT-004-S2 한 글자 검색어
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?q=가`를 요청한다
- **THEN** `검색어는 2글자 이상 입력하세요` 경고 후 이전 화면으로 돌아간다
- **AND** 목록은 렌더링되지 않는다

#### Scenario: CAT-004-S3 검색 결과 없음
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?q=존재하지않는상품`을 요청한다
- **THEN** `등록된 상품이 없습니다.`가 표시된다

### Requirement: CAT-005 상품 상세 조회
시스템은 `GET /product/view.php?id=N`에서 미삭제 상품의 상세를 보여줘야 한다(SHALL).
- 없거나 삭제된 상품이면 `alert('상품을 찾을 수 없습니다.')` 후 `/product/list.php`로 이동한다.
- 표시: 이미지, 분류명, 상품명, `판매수량 N개`, 가격, 재고 상태, 장바구니 폼, 상품설명(HTML 이스케이프 후 줄바꿈 유지)
- 하단에 리뷰 영역(REVIEWS 명세)
- 코드: `www/product/view.php:5-93`

#### Scenario: CAT-005-S1 삭제된 상품
- **GIVEN** 상품 1이 소프트 삭제되었다
- **WHEN** `GET /product/view.php?id=1`을 요청한다
- **THEN** `상품을 찾을 수 없습니다.` 경고 후 `/product/list.php`로 이동한다

### Requirement: CAT-006 메인 공지와 고정 안내
시스템은 메인에 공지 목록과 고정 안내 문구를 보여줘야 한다(SHALL).
- 공지: 삭제되지 않은 공지를 `fix_yn DESC, regdate DESC, ntc_id DESC` 상위 5개, 고정 공지는 `[공지]` 표시, 제목은 30자까지(초과 시 `...`), 날짜는 `YYYY.MM.DD`
- 배너 문구 `5만원 이상 구매 시 무료배송`, 고객센터 `02-000-0000`, 운영시간 `평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)`, `주말, 공휴일 휴무`
- 코드: `www/index.php:4-88`

#### Scenario: CAT-006-S1 공지 5개 제한과 제목 자르기
- **GIVEN** 삭제되지 않은 공지가 6개이고 그중 하나의 제목이 35자이다
- **WHEN** `GET /`을 요청한다
- **THEN** 정렬 기준 상위 5개 공지만 표시된다
- **AND** 35자 제목은 앞 30자 뒤에 `...`가 붙어 표시된다

### Requirement: CAT-007 상품 목록 표시와 빈 결과
시스템은 상품 목록 화면에 항목·건수·정렬 탭·페이지 이동을 표시해야 한다(SHALL).
- 각 항목: 이미지(품절이면 `SOLD OUT` 덮개), 분류명, 상품명, 가격. 상품 상세 링크
- 상단에 `총 N개의 상품`(필터 적용 건수), 정렬 탭, 페이지 이동(`cate`, `q`, `sort` 유지)
- 결과가 없으면 `등록된 상품이 없습니다.`
- 존재하지 않는 `cate`이면 결과는 비게 되고 페이지 제목은 `전체상품`이다. 분류가 있으면 페이지 제목은 분류명
- 코드: `www/product/list.php:4-122`

#### Scenario: CAT-007-S1 시드 상태 기본 목록
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php`를 요청한다
- **THEN** `총 36개의 상품`, 1페이지에 12개, 총 3페이지가 표시된다
- **AND** 품절 상품(id 4, 7, 10, 19, 23, 28, 33)은 모든 판매 가능 상품보다 뒤에 놓인다

#### Scenario: CAT-007-S2 없는 분류
- **GIVEN** 시드 상태이다
- **WHEN** `GET /product/list.php?cate=ZZZ`를 요청한다
- **THEN** `등록된 상품이 없습니다.`와 `총 0개의 상품`이 표시된다
- **AND** 페이지 제목은 `전체상품`이다

### Requirement: CAT-008 상품 상세의 가격과 재고 표시
시스템은 상품 상세에 회원 등급별 가격, 재고 상태, 장바구니 폼을 표시해야 한다(SHALL).
- 가격: 로그인 회원은 본인 등급, 비회원은 `SILVER`로 등급할인을 계산한다. 할인이 있으면 정가를 취소선으로, `({등급명} {율}% {할인액} 할인)`을, 할인 적용 가격을 표시한다. 할인이 없으면 정가만 표시한다.
- 재고 상태: 0 이하 → `품절 - 현재 구매할 수 없습니다`(장바구니 폼 없음), 1~5 → `품절임박 · 재고 N개 남음`, 6 이상 → 상태 문구 없음
- 장바구니 폼(재고 > 0): 수량(기본 1, 1~99), `장바구니 담기` → `POST /cart/add.php`
- 코드: `www/product/view.php:5-93`

#### Scenario: CAT-008-S1 골드 회원이 보는 가격
- **GIVEN** 골드 회원(시드 id 2)이 로그인했고 상품 1(129,000원)이다
- **WHEN** `GET /product/view.php?id=1`을 요청한다
- **THEN** 정가 `129,000원`이 취소선으로, `(골드 3% 3,870원 할인)`과 `125,130원`이 표시된다

#### Scenario: CAT-008-S2 비회원이 보는 가격
- **GIVEN** 비로그인 상태이다
- **WHEN** `GET /product/view.php?id=1`을 요청한다
- **THEN** `129,000원`만 표시되고 할인 문구는 없다

#### Scenario: CAT-008-S3 품절 임박
- **GIVEN** 시드 상태에서 상품 31(재고 5)이다
- **WHEN** `GET /product/view.php?id=31`을 요청한다
- **THEN** `품절임박 · 재고 5개 남음`이 표시되고 장바구니 폼이 있다

#### Scenario: CAT-008-S4 품절
- **GIVEN** 시드 상태에서 상품 4(재고 0)이다
- **WHEN** `GET /product/view.php?id=4`를 요청한다
- **THEN** `품절 - 현재 구매할 수 없습니다`가 표시되고 장바구니 폼은 없다

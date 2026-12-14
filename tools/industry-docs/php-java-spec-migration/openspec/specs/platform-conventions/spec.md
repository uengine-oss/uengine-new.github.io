# platform-conventions Specification

## Purpose
모든 화면이 공통으로 따르는 세션·응답·페이징·표시 형식·DB/시간대 규약을 정의한다.
기능별 명세는 이 규약을 전제로 한다. (ID 접두사 `PLT`)

- 원본: `lib/common.php`, `lib/db.php`, `lib/paging.php`, `lib/format.php`, `www/inc/*`, `docker/nginx/nginx.conf`
- 관련 고칠 것: FIX-SEC-10, FIX-SEC-11, FIX-SEC-13 / 관련 질문: Q-16, Q-20
- 고칠 것·질문 전체 목록: `openspec/legacy-baseline/FIX-LIST.md`, `openspec/legacy-baseline/OPEN-QUESTIONS.md`

## Requirements

### Requirement: PLT-001 로그인 회원 식별
시스템은 모든 요청에서 세션의 `mem_id`로 탈퇴하지 않은(`del_yn='N'`) 회원을 조회해 현재 회원으로 취급해야 한다(SHALL).
세션의 회원이 없거나 탈퇴 상태이면 세션의 `mem_id`, `mem_name`을 제거하고 비로그인으로 취급해야 한다(SHALL).
- 코드: `lib/common.php:8`, `lib/common.php:20-28`

#### Scenario: PLT-001-S1 유효한 세션 회원
- **GIVEN** 세션에 `mem_id=1`이 있고 회원 1이 `del_yn='N'`이다
- **WHEN** 임의의 화면을 요청한다
- **THEN** 해당 회원이 로그인 상태로 취급되고 상단 메뉴에 `{이름}님 ({등급명})`이 표시된다

#### Scenario: PLT-001-S2 탈퇴한 회원의 세션
- **GIVEN** 세션에 `mem_id=1`이 있으나 회원 1이 `del_yn='Y'`로 바뀌었다
- **WHEN** 임의의 화면을 요청한다
- **THEN** 세션의 `mem_id`, `mem_name`이 제거된다
- **AND** 상단 메뉴에 `로그인`, `회원가입`이 표시된다

### Requirement: PLT-002 로그인 필요 화면의 접근 제어
시스템은 로그인이 필요한 화면을 비로그인 상태로 요청하면 `/member/login.php?return_url={요청 URI를 URL 인코딩한 값}`으로 302 이동해야 한다(SHALL).
- 코드: `lib/common.php:76-86`
- 적용 화면: 마이페이지, 회원 탈퇴, 결제 화면, 주문 접수, 주문 목록·상세, 주문 취소·구매확정, 리뷰 작성(POST)

#### Scenario: PLT-002-S1 비로그인으로 주문 목록 접근
- **GIVEN** 비로그인 상태이다
- **WHEN** `GET /order/list.php?stat=PAID`를 요청한다
- **THEN** `Location: /member/login.php?return_url=%2Forder%2Flist.php%3Fstat%3DPAID` 로 302 응답한다

### Requirement: PLT-003 메시지·이동 응답 형식
시스템은 처리 결과를 알릴 때 다음 세 가지 형식 중 하나를 사용해야 한다(SHALL).
1. 메시지 후 이동(`alert`): `<script>alert('메시지'); location.href='URL';</script>`를 담은 HTML 문서와 `<noscript>` 대체 문구(HTML 이스케이프된 메시지)
2. 메시지 후 뒤로(`alert_back`): `alert('메시지'); history.back();`
3. 즉시 이동(`go`): `Location` 헤더 302
세 형식 모두 출력 후 요청 처리를 종료해야 한다(SHALL).
- 코드: `lib/common.php:48-74`
- 메시지 문구가 곧 사용자에게 보이는 계약이므로 각 기능 명세에 문구를 그대로 적는다. (스크립트 삽입 위험은 FIX-SEC-03)

#### Scenario: PLT-003-S1 메시지 후 이동
- **GIVEN** 상품 상세에 존재하지 않는 `id`가 주어졌다
- **WHEN** `GET /product/view.php?id=9999`를 요청한다
- **THEN** 본문에 `alert('상품을 찾을 수 없습니다.')`와 `location.href='/product/list.php'`가 포함된 200 HTML이 응답된다

#### Scenario: PLT-003-S2 메시지 후 뒤로
- **GIVEN** 품절 상품(재고 0)이다
- **WHEN** 해당 상품을 장바구니에 담으려 `POST /cart/add.php`를 요청한다
- **THEN** 본문에 `alert('품절된 상품입니다.')`와 `history.back()`이 포함된 HTML이 응답된다

### Requirement: PLT-004 목록 페이징
시스템은 목록 화면에 블록당 10페이지의 페이지 이동 링크를 제공해야 한다(SHALL).
- 총 페이지 수는 `ceil(전체건수 / 페이지당건수)`이며 1 미만(건수 0)이면 페이지 이동 영역을 출력하지 않는다.
- 현재 페이지는 1 이상, 총 페이지 이하로 보정해 표시한다. 현재 페이지는 링크 없는 `<strong>`으로 표시한다.
- 블록 시작은 `floor((page-1)/10)*10 + 1`이다. 시작이 1보다 크면 `처음`(1페이지), `이전`(시작-1)을 표시하고, 블록 끝이 총 페이지보다 작으면 `다음`(끝+1), `끝`(마지막)을 표시한다.
- 링크는 `{스크립트 경로}?{기존 쿼리}&page={N}` 형태이다.
- 조회 오프셋은 `(max(page,1)-1) * 페이지당건수`이다.
- 코드: `lib/paging.php:7-59`
- 페이지당 건수: 상품 12, 주문 10, 공지 10, 관리자 목록 20 (`lib/config.php:34-39`)

#### Scenario: PLT-004-S1 첫 블록
- **GIVEN** 전체 36건, 페이지당 12건(총 3페이지)이다
- **WHEN** 2페이지를 요청한다
- **THEN** `1`, `<strong>2</strong>`, `3` 링크만 표시되고 `처음`, `이전`, `다음`, `끝`은 없다

#### Scenario: PLT-004-S2 둘째 블록
- **GIVEN** 총 25페이지이다
- **WHEN** 12페이지를 요청한다
- **THEN** 11~20 링크가 표시된다
- **AND** `처음`(page=1), `이전`(page=10), `다음`(page=21), `끝`(page=25) 링크가 표시된다

#### Scenario: PLT-004-S3 결과 없음
- **GIVEN** 조회 결과가 0건이다
- **WHEN** 목록을 요청한다
- **THEN** 페이지 이동 영역은 출력되지 않는다

### Requirement: PLT-005 표시 형식: 금액·날짜·이름
시스템은 값을 다음 형식으로 표시해야 한다(SHALL).
- 금액 `won`: 정수로 변환해 천 단위 쉼표 + `원` (예: `129000` → `129,000원`)
- 목록 날짜 `fdate`: `YYYY.MM.DD`, 비었거나 `0000`으로 시작하면 빈 문자열
- 상세 날짜 `fdatetime`: `YYYY-MM-DD HH:MM`, 비었거나 `0000`으로 시작하면 `-`
- 이름 마스킹 `mask_name`: 1자는 그대로, 2자는 `홍*`, 3자 이상은 첫 글자 + `*`(길이-2개) + 마지막 글자
- 코드: `lib/format.php:7-81`, `lib/config.php:41-56`

#### Scenario: PLT-005-S1 이름 마스킹
- **GIVEN** 이름이 `홍길동`, `이순`, `김`이다
- **WHEN** 각각 마스킹한다
- **THEN** `홍*동`, `이*`, `김`이 된다

#### Scenario: PLT-005-S2 날짜 형식
- **GIVEN** `2026-12-01 09:00:00` 값이 있다
- **WHEN** 목록과 상세에 각각 표시한다
- **THEN** 목록에는 `2026.12.01`, 상세에는 `2026-12-01 09:00`이 표시된다

### Requirement: PLT-006 DB 연결·문자셋·시간대
시스템은 요청마다 DB에 연결하고 연결 문자셋을 `utf8mb4`, 세션 시간대를 `+09:00`으로 설정해야 한다(SHALL). 응답은 `Content-Type: text/html; charset=UTF-8`이다.
연결에 실패하면 `DB 접속 오류 : {사유}` 문단을 출력하고 처리를 종료해야 한다(SHALL).
SQL 실행에 실패하면 열려 있는 트랜잭션을 롤백하고 처리를 종료해야 한다(SHALL).
- 코드: `lib/db.php:9-43`, `lib/common.php:5-18`, `docker/php/lab.ini:1`
- 오류 화면에 SQL 원문을 노출하는 동작은 계승하지 않는다 (FIX-SEC-13)

#### Scenario: PLT-006-S1 DB 접속 실패
- **GIVEN** DB에 접속할 수 없다
- **WHEN** 임의의 화면을 요청한다
- **THEN** `DB 접속 오류 : ...` 문단만 출력되고 이후 화면은 렌더링되지 않는다

#### Scenario: PLT-006-S2 쿼리 실패 시 롤백
- **GIVEN** 주문 접수 트랜잭션 중에 SQL 오류가 발생한다
- **WHEN** 오류가 발생한다
- **THEN** 해당 트랜잭션의 변경(주문, 재고, 포인트)이 모두 반영되지 않는다
- **AND** 요청 처리는 중단된다

### Requirement: PLT-007 업로드 파일 저장 위치와 서빙
시스템은 관리자가 올린 파일(상품 이미지, 공지 첨부)을 `www/upload/files/` 아래에 `{YYYYMMDD_HHMMSS}_{uniqid}_{원본파일명}` 이름으로 저장해야 한다(SHALL). 디렉터리가 없으면 만들어야 한다(SHALL).
저장된 상품 이미지는 `/upload/files/{저장명}` 정적 경로로 제공되어야 한다(SHALL).
- 코드: `www/admin/products.php:25-34`, `www/admin/notices.php:20-30`
- 파일 검증 부재와 `/upload/*.php` 차단 규칙이 실제로는 적용되지 않는 문제는 FIX-SEC-09

#### Scenario: PLT-007-S1 저장 파일명
- **GIVEN** 관리자가 2026-12-11 18:20:05에 `a.png`를 올린다
- **WHEN** 저장한다
- **THEN** `www/upload/files/20261211_182005_{uniqid}_a.png`로 저장된다

#### Scenario: PLT-007-S2 저장된 이미지 제공
- **GIVEN** 상품의 `img_file`이 `files/20261211_182005_x_a.png`이고 해당 파일이 존재한다
- **WHEN** 상품 이미지를 표시한다
- **THEN** 이미지 경로는 `/upload/files/20261211_182005_x_a.png`이다

### Requirement: PLT-008 표시 형식: 문자열·별점·이미지·상태명
시스템은 문자열 자르기, 별점, 상품 이미지, 상태명·등급명을 다음과 같이 표시해야 한다(SHALL).
- 문자열 자르기 `cut_str`: 길이 이하면 그대로, 초과하면 앞 N자 + `...`
- 별점 `stars`: 정수 점수만큼 `★`, 나머지는 `☆` (총 5개)
- 상품 이미지 `prd_img`: 파일명이 비었거나 `www/upload/{파일명}`이 없으면 `/images/noimg.png`, 있으면 `/upload/{파일명}`
- 주문 상태명·회원 등급명은 설정표의 한글명(PAID=결제완료, PREPARING=상품준비중, SHIPPING=배송중, DELIVERED=배송완료, CONFIRMED=구매확정, CANCELLED=주문취소 / SILVER=실버, GOLD=골드, VIP=VIP)을 쓰고, 표에 없는 값은 원문을 그대로 쓴다
- 코드: `lib/format.php:7-81`, `lib/config.php:41-56`

#### Scenario: PLT-008-S1 이미지 대체
- **GIVEN** 상품의 `img_file`이 NULL이다
- **WHEN** 상품 이미지를 표시한다
- **THEN** `/images/noimg.png`가 사용된다

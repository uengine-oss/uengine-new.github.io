# admin-product-management Specification

## Purpose
관리자의 상품 목록·검색·등록·수정·삭제(소프트)와 이미지 업로드 동작을 정의한다. 모든 화면은 관리자 인증이 필요하고(AAU-002) 모든 POST는 작업 이력에 기록된다(AAU-004). (ID 접두사 `APR`)

- 원본: `www/admin/products.php`
- 관련 고칠 것: FIX-SEC-02, FIX-SEC-09, FIX-SEC-10, FIX-BUG-06 / 관련 질문: Q-12, Q-15
- 참고: 등록·수정(`act=reg`/`act=mod`) POST는 DB 변경 커밋 후 `go()`로 `/admin/products.php`로 이동시키려 하지만, 이 시점에 이미 `inc/head.php`가 HTML 출력을 시작한 뒤라 리다이렉트가 실패한다. 응답은 200으로 끝나고 본문에 `headers already sent` PHP 경고가 그대로 보인다(FIX-BUG-06, APR-002·APR-003 공통). 삭제(`act=del`)는 `go()`를 호출하지 않아 이 문제가 없다.

## Requirements

### Requirement: APR-001 상품 목록과 검색
시스템은 `/admin/products.php`에서 삭제된 상품을 포함한 전체 상품을 20건씩 `prd_id DESC`로 보여줘야 한다(SHALL).
- 검색어 `q`가 있으면 `prd_nm LIKE '%q%'`로 필터링한다(앞뒤 공백 제거).
- 각 행: 번호, 분류명, 상품명, 가격(쉼표), 재고(0 이하 빨강, 1~5 주황, 그 외 초록), 판매수량, 상태(`정상`/`삭제`, 삭제 행은 흐리게), `수정` 링크, 정상 상품에만 `삭제` 버튼(확인창 `삭제하시겠습니까?`)
- `?edit={prd_id}`이면 그 상품 값이 폼에 채워지고 제목이 `상품 수정`이 된다. 아니면 `상품 등록`.
- 폼 분류 선택지는 사용 중(`use_yn='Y'`) 분류이다.
- 코드: `www/admin/products.php:59-144`

#### Scenario: APR-001-S1 시드 상태 목록
- **GIVEN** 시드 상태에서 관리자이다
- **WHEN** `GET /admin/products.php`를 요청한다
- **THEN** 36건이 `prd_id` 내림차순으로 20건/페이지(2페이지)로 표시된다

#### Scenario: APR-001-S2 삭제 상품도 표시
- **GIVEN** 상품 하나가 소프트 삭제되었다
- **WHEN** 목록을 본다
- **THEN** 해당 행이 `삭제` 상태로 흐리게 표시되고 `삭제` 버튼은 없다

#### Scenario: APR-001-S3 수정 폼
- **GIVEN** 상품 1이 있다
- **WHEN** `GET /admin/products.php?edit=1`을 요청한다
- **THEN** 폼 제목은 `상품 수정`이고 값이 채워진다

### Requirement: APR-002 상품 등록
시스템은 `POST /admin/products.php`의 `act=reg`로 상품을 등록해야 한다(SHALL).
- 상품명이 비었거나 가격이 음수이면 `상품명과 가격을 올바르게 입력해 주세요.`를 화면에 표시하고 등록하지 않는다(같은 화면에 머묾).
- 성공 시 `product`에 INSERT: 분류·상품명·설명(앞뒤 공백 제거), 가격·재고(정수 변환), 이미지(없으면 NULL), `sale_cnt=0`, `del_yn='N'`, `regdate=moddate=NOW()`. 응답 동작은 위 참고(FIX-BUG-06)를 따른다.
- 코드: `www/admin/products.php:12-40`, `www/admin/products.php:49`
- 분류 코드·재고 값은 검증하지 않는다(Q-12)

#### Scenario: APR-002-S1 등록 성공
- **GIVEN** 관리자이다
- **WHEN** 분류 `C10`, 상품명 `가나 신상품`, 가격 10000, 재고 5로 등록한다
- **THEN** `product`에 `sale_cnt=0`, `del_yn='N'`인 행이 추가되고 고객 목록·메인(신상품)에 노출된다
- **AND** 응답은 200이고 본문에 `headers already sent` PHP 경고가 포함된다(FIX-BUG-06)
- **AND** `admin_log`에 이 POST가 기록된다

#### Scenario: APR-002-S2 필수값 누락
- **GIVEN** 관리자이다
- **WHEN** 상품명을 비워 등록한다
- **THEN** `상품명과 가격을 올바르게 입력해 주세요.`가 표시되고 DB는 변하지 않는다

#### Scenario: APR-002-S3 음수 가격
- **GIVEN** 관리자이다
- **WHEN** 가격 -1로 등록한다
- **THEN** 위 오류 문구가 표시되고 등록되지 않는다

### Requirement: APR-003 상품 수정
시스템은 `act=mod`로 지정한 상품의 분류·이름·가격·재고·설명을 갱신하고 `moddate=NOW()`로 해야 한다(SHALL).
- 새 이미지를 올린 경우에만 `img_file`을 바꾼다. 올리지 않으면 기존 이미지를 유지한다. 이전 이미지 파일은 삭제하지 않는다.
- `sale_cnt`, `del_yn`, `regdate`는 바꾸지 않는다.
- 필수값 검증은 등록과 같고, 응답 동작은 위 참고(FIX-BUG-06)를 따른다. 존재하지 않는 `prd_id`는 변경 없이 같은 결과이다.
- 코드: `www/admin/products.php:41-49`

#### Scenario: APR-003-S1 가격과 재고 수정
- **GIVEN** 상품 6이다
- **WHEN** 가격 31000, 재고 10으로 수정한다
- **THEN** 상품 6의 가격·재고·`moddate`가 바뀌고 `sale_cnt`는 그대로이다
- **AND** 이전 주문의 `order_item` 단가는 바뀌지 않는다

#### Scenario: APR-003-S2 이미지 유지
- **GIVEN** 이미지가 있는 상품이다
- **WHEN** 이미지 없이 수정한다
- **THEN** `img_file`은 유지된다

### Requirement: APR-004 상품 삭제(소프트)
시스템은 `act=del`로 상품을 소프트 삭제(`del_yn='Y'`, `moddate=NOW()`)해야 한다(SHALL). 행·주문 이력은 남긴다.
- 완료 후 같은 화면에 `상품을 삭제했습니다(주문 내역은 유지).`를 표시한다(리다이렉트 없음).
- 삭제된 상품은 메인·목록·검색·상세에서 보이지 않고 장바구니 조회와 개수에서 제외되며, 주문 상세에서는 `(삭제된 상품)`으로 표시된다. 장바구니 행은 삭제하지 않는다(Q-15).
- 코드: `www/admin/products.php:51-56`

#### Scenario: APR-004-S1 삭제 효과
- **GIVEN** 상품 1이 회원 장바구니와 과거 주문에 있다
- **WHEN** 관리자가 상품 1을 삭제한다
- **THEN** `product.del_yn='Y'`가 된다
- **AND** 고객 목록·상세에서 보이지 않고, 장바구니 화면에서 제외된다
- **AND** 과거 주문 상세에는 `(삭제된 상품)`이 표시된다
- **AND** `cart` 테이블의 행은 남아 있다

#### Scenario: APR-004-S2 재삭제 불가
- **GIVEN** 이미 삭제된 상품이다
- **WHEN** 목록을 본다
- **THEN** `삭제` 버튼이 없다

### Requirement: APR-005 상품 이미지 업로드
시스템은 등록·수정 시 이미지 파일이 첨부되면 PLT-007 규칙으로 저장하고 `img_file='files/{저장명}'`을 기록해야 한다(SHALL).
- 저장에 실패하면 이미지 없이 처리를 계속한다(오류 표시 없음).
- 이미지가 없거나 파일이 사라지면 고객 화면은 `/images/noimg.png`를 보여준다(PLT-005).
- 코드: `www/admin/products.php:23-34`
- 파일 종류·크기·이름 검증이 없는 점은 FIX-SEC-09

#### Scenario: APR-005-S1 이미지 포함 등록
- **GIVEN** 관리자가 `a.png`를 첨부한다
- **WHEN** 상품을 등록한다
- **THEN** 파일이 `www/upload/files/{Ymd_His}_{uniqid}_a.png`로 저장되고 `img_file='files/{Ymd_His}_{uniqid}_a.png'`가 기록된다

#### Scenario: APR-005-S2 저장 실패
- **GIVEN** 업로드 저장 위치에 쓸 수 없다
- **WHEN** 이미지를 포함해 등록한다
- **THEN** 상품은 이미지 없이(NULL) 등록된다

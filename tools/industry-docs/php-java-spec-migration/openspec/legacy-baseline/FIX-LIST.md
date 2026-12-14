# 고칠 것 목록 (Fix List)

PHP 원본(`lib`, `www`, `cron`, `db`, 실행 설정)에서 발견한 **보안 취약점과 원본 결함**이다.
이 항목들은 `openspec/specs/`의 "지킬 동작"에 포함하지 않았다. 이전·재작성 시 그대로 계승하지 말고, 아래 "고칠 방향"을 기준으로 별도 변경(change)으로 다룬다.

- 각 항목은 고유 ID(`FIX-SEC-nn` 보안, `FIX-BUG-nn` 기능 결함)와 코드 위치, 현재 동작, 영향, 고칠 방향, 관련 명세를 적는다.
- 확신하지 못하는 규칙은 여기가 아니라 `OPEN-QUESTIONS.md`에 둔다.
- 우선순위 표기: **높음**(데이터 노출·권한 상승·원격 실행 가능), **중간**, **낮음**
- **검증:** 줄이 있는 항목은 2026-12-11에 로컬 docker 원본(127.0.0.1:18080, `ganashop-db`)에 직접 요청을 보내 실제로 재현했다(검증 전 DB를 덤프해 두고, 검증 후 추가된 행·세션을 정리해 시드 상태로 되돌렸다). 그 줄이 없는 항목은 코드 분석만으로 판단했다(이유를 함께 적었다).

## 보안 (FIX-SEC)

### FIX-SEC-01 비밀번호를 무염 MD5로 저장 · 높음
- 위치: `lib/auth.php:6-9`, `www/member/join.php:36`, `www/admin/login.php:19`, `db/02_seed.sql:76-81`
- 현재: `md5($passwd)`를 그대로 저장·비교한다. 솔트·작업량 조절이 없다. 시드 4계정은 모두 같은 해시(`demo1234`)다.
- 영향: DB 유출 시 즉시 역산 가능.
- 고칠 방향: 적응형 해시(bcrypt/argon2 등)로 저장. 기존 MD5 계정은 로그인 성공 시 재해시하는 이행 방식 필요(Q-22).
- 관련 명세: member-account(MEM-001, MEM-002), admin-access-audit(AAU-001), data-reference(DAT-002)

### FIX-SEC-02 SQL 인젝션(입력을 이스케이프 없이 SQL에 연결) · 높음
- 위치:
  - 회원 로그인 이메일: `lib/auth.php:20-22`, `lib/auth.php:32`
  - 관리자 로그인 이메일: `www/admin/login.php:17-20`
  - 상품 검색어: `www/product/list.php:26-30`
  - 관리자 상품 검색어: `www/admin/products.php:65`
- 현재: 위 값은 `trim`만 하고 문자열로 SQL에 이어 붙인다. 같은 코드베이스의 다른 곳은 `esc()`나 정수 변환을 쓴다.
- 영향: 인증 우회, 데이터 열람·변조. 관리자 로그인 우회가 가능하다.
- 고칠 방향: 모든 SQL 입력을 바인딩 파라미터로 전달.
- 관련 명세: member-account(MEM-002/003), admin-access-audit(AAU-001), catalog-browsing(CAT-004), admin-product-management(APR-001)
- 참고(확인 결과 안전): `www/order/list.php:12-13`, `www/admin/orders.php:29,53`, `www/admin/members.php:12`는 설정표 키로 화이트리스트 검증 후 사용한다.
- **검증:** 코드 분석만으로 판단했다. 로그인 폼의 인젝션을 실제로 흘려보내는 것은 인증 우회를 직접 실행하는 셈이라 실행하지 않았고, 대신 영향이 같은 계열인 상품 검색어(`q`)에 HTML 태그(`ab<tag>cd`)를 넣어 응답에 그대로 반사되는 것을 확인했다(FIX-SEC-03 참고). `lib/auth.php:20-22,32`와 `www/admin/login.php:17-20`은 이메일 값을 `esc()`나 플레이스홀더 없이 그대로 SQL 문자열에 연결하는 코드가 그대로 남아 있어, 작은따옴표를 포함한 이메일 값이 쿼리 구조를 바꿀 수 있다는 점은 코드 구조상 명백하다.

### FIX-SEC-03 XSS(저장형·반사형) · 높음
- 위치:
  - 검색어 반사: `www/product/list.php:88` (`echo $q` 이스케이프 없음)
  - 리뷰 본문 저장형: `www/product/view.php:107-110` (`echo $rv['content']`, 작성 시 `esc()`는 SQL용일 뿐 HTML 이스케이프가 아님)
  - 스크립트 안에 메시지/URL 삽입: `lib/common.php:48-58` (`addslashes`만 사용, `</script>` 등 차단 안 됨, URL은 미이스케이프). 메시지에 상품명이 들어가는 곳: `www/checkout/place.php:54`
- 영향: 임의 스크립트 실행, 세션 탈취. 리뷰는 모든 방문자에게 노출된다.
- 고칠 방향: 출력 시 컨텍스트별 이스케이프(HTML·JS). 리뷰 본문은 텍스트로 출력.
- 관련 명세: catalog-browsing(CAT-004), reviews(RVW-001), platform-conventions(PLT-003)
- **검증:** 반사형을 확인했다. `GET /product/list.php?q=ab<tag>cd`에 `ab<tag>cd`가 이스케이프 없이 그대로 응답 본문에 포함됐다. 저장형(리뷰 본문)과 메시지창 삽입은 DB에 흔적을 남기므로 실행하지 않고 코드 분석(위 위치 인용)으로 판단했다.

### FIX-SEC-04 오픈 리다이렉트 · 중간
- 위치: `www/member/login.php:9`, `www/member/login.php:23`
- 현재: `return_url`을 검증 없이 `Location`으로 사용한다.
- 영향: 로그인 직후 외부 피싱 사이트로 이동시킬 수 있다.
- 고칠 방향: 사이트 내부 경로(`/`로 시작, `//`·스킴 없음)만 허용하고 나머지는 `/`로 대체.
- 관련 명세: member-account(MEM-002), platform-conventions(PLT-002)
- **검증:** `return_url=https://example.net/elsewhere`로 올바른 비밀번호를 POST했다. 응답 헤더가 `Location: https://example.net/elsewhere`로 그 외부 주소를 그대로 반환했다.

### FIX-SEC-05 주문 상세 소유자 검증 없음(IDOR) · 높음
- 위치: `www/order/view.php:7-12`
- 현재: 로그인만 하면 `id`만 바꿔 다른 회원의 주문(수취인·전화·주소·금액)을 볼 수 있다. 같은 영역의 `order/cancel.php:13`, `order/confirm.php:14`는 소유자를 확인한다.
- 고칠 방향: 본인 주문이 아니면 `주문을 찾을 수 없습니다.`와 동일하게 처리.
- 관련 명세: order-lifecycle(ORD-003)
- **검증:** 실버 회원(id 1)으로 로그인한 세션에서 `GET /order/view.php?id=5`(골드 회원의 주문)를 요청하자 200 응답에 그 주문의 수취인명(`박골드`)이 그대로 표시됐다.

### FIX-SEC-06 주문 완료 화면의 비인증·비소유자 조회 · 높음
- 위치: `www/checkout/confirm.php:5-9`, 주문번호 규칙 `lib/order.php:12-20`
- 현재: 로그인·소유자 확인 없이 주문번호만으로 조회된다. 번호가 `YYYYMMDD-NNNN`이라 추측이 쉽다.
- 고칠 방향: 로그인한 주문자 본인만 허용.
- 관련 명세: checkout-and-order-placement(CHK-006)
- **검증:** 비로그인 상태로 `GET /checkout/confirm.php?no=20261210-0001`(시드 주문 5, 골드 회원)을 요청하자 200 응답으로 주문번호·결제금액·상품명이 그대로 표시됐다.

### FIX-SEC-07 주문 CSV 내보내기에 관리자 인증 없음 · 높음
- 위치: `www/admin/export_orders.php:2` (`common.php`만 포함하고 `admin_check()` 미호출. 다른 관리자 화면은 `inc/head.php`에서 호출)
- 영향: 비로그인 사용자가 전체 주문(회원명, 등급, 금액, 상품)을 내려받을 수 있다.
- 고칠 방향: 다른 관리자 화면과 동일한 인증 적용. 내보내기 행위도 이력에 기록할지 검토(Q-10).
- 관련 명세: admin-access-audit(AAU-002), admin-order-management(AOR-003)
- **검증:** 비로그인 상태로 `GET /admin/export_orders.php`를 요청하자 `/admin/login.php`로 이동하지 않고 200으로 전체 주문 6건이 담긴 CSV가 그대로 응답됐다(회원명·등급·금액·상품 포함).

### FIX-SEC-08 경로 조작(파일 다운로드) · 높음
- 위치: `www/download.php:3-10`
- 현재: `file` 값을 `www/upload/files/` 뒤에 그대로 붙인다. `../`로 상위 경로 파일을 읽을 수 있다. 사이트 안 어디에서도 이 주소를 링크하지 않는다(Q-19).
- 고칠 방향: 제거하거나 파일 id 기반 조회로 교체하고 `basename`/허용 목록으로 제한.
- 관련 명세: notice-board(NTC-003)
- **검증:** `GET /download.php?file=../../../lib/config.php`를 요청하자 `www/upload/files/` 바깥의 `lib/config.php` 내용(`DB_HOST` 등 설정값)이 그대로 응답됐다(DB 비밀번호 등 값은 기록하지 않았다).

### FIX-SEC-09 업로드 파일 검증 없음 + PHP 실행 차단 규칙 무효 · 높음
- 위치: `www/admin/products.php:25-34`, `www/admin/notices.php:20-30`, `docker/nginx/nginx.conf:32`, `docker/nginx/nginx.conf:42-44`
- 현재:
  - 확장자·MIME·크기·내용을 확인하지 않고, 원본 파일명을 저장 이름에 그대로 포함한다.
  - `/upload/*.php` 접근을 막는 `location`(42행)이 일반 `.php` 처리 `location`(32행)보다 뒤에 있다. nginx는 정규식 location을 위에서부터 평가해 처음 맞는 것을 쓰므로 차단 규칙이 적용되지 않을 가능성이 높다.
- 영향: 관리자 계정 탈취 시, 또는 관리자 권한 부여 시 서버에서 임의 코드 실행으로 이어질 수 있다.
- 고칠 방향: 허용 확장자·MIME·크기 검증, 서버 생성 이름 사용, 업로드 디렉터리에서 스크립트 실행 금지(규칙 순서 포함).
- 관련 명세: platform-conventions(PLT-007), admin-product-management(APR-005), admin-notice-management(ANT-005)
- **검증:** 실제로 PHP 코드를 실행시켜 보지는 않았다(원격 코드 실행을 직접 시연하는 것은 피했다). 대신 `GET /upload/files/nonexistent_probe.php`(존재하지 않는 파일)를 요청해 간접 확인했다: `deny all`이 먼저 매칭됐다면 403이어야 하는데 실제로는 404가 나왔다. 이는 nginx가 `location ~ \.php$ { try_files $uri =404; ... }` 쪽을 먼저 매칭해 "파일 없음"으로 404를 낸 것과 일치하므로, 42행의 차단 규칙이 적용되지 않는다는 분석이 맞다는 근거가 된다.

### FIX-SEC-10 CSRF 방어 없음, GET으로 상태 변경 · 중간
- 위치: 모든 POST 폼(토큰 없음, 코드 전체에 `csrf`/`token` 없음). 특히 `www/cart/remove.php:4-8`(GET 삭제), `www/member/logout.php`(GET 로그아웃), 관리자 화면 전체(상품·주문·회원·공지 변경), `www/member/withdraw.php:5-16`(탈퇴)
- 영향: 로그인한 사용자(특히 관리자)를 다른 사이트에서 유도해 상태를 바꿀 수 있다.
- 고칠 방향: 요청별 CSRF 토큰, 상태 변경은 POST로 한정, 쿠키 SameSite 설정.
- 관련 명세: shopping-cart(CRT-003), member-account, admin-* 전반
- **검증:** 코드 분석만으로 판단했다(모든 폼에 토큰 필드가 없고, GET으로 상태를 바꾸는 `cart/remove.php`·`member/logout.php`의 요청 방식 자체가 구조적 사실이라 실행 확인이 필요하지 않다).

### FIX-SEC-11 세션 고정·세션 쿠키 설정 부재 · 중간
- 위치: `www/member/login.php:20`, `www/member/join.php:40`, `www/admin/login.php:25` (로그인 후 `session_regenerate_id` 호출 없음), `lib/common.php:8` (쿠키 옵션 설정 없음)
- 고칠 방향: 로그인 성공 시 세션 ID 재발급, `HttpOnly`/`SameSite`/`Secure` 쿠키 설정.
- 관련 명세: member-account(MEM-002), admin-access-audit(AAU-001)
- **검증:** 로그인 전 발급된 `PHPSESSID`와 로그인 성공 후의 `PHPSESSID`를 비교했다. 같은 값(`e02417ab...`)이 유지됐다(세션 고정 가능). 쿠키 응답 헤더에 `HttpOnly`/`SameSite`/`Secure` 속성이 없는 것도 같은 응답에서 확인했다.

### FIX-SEC-12 관리자 로그인 시도 제한 없음, 계정 존재 노출 · 중간
- 위치: `www/admin/login.php:17-28`, `lib/auth.php:24-42`
- 현재: 관리자 로그인은 실패 횟수 제한·지연이 없어 무차별 대입이 가능하다(회원 로그인은 5회 잠금이 있음). 회원 로그인은 존재하지 않는 이메일과 틀린 비밀번호의 메시지가 달라(`(N회 실패)` 문구, 잠금 문구) 계정 존재 여부를 알 수 있다.
- 고칠 방향: 관리자 로그인에도 제한 적용, 실패 메시지 일원화.
- 관련 명세: admin-access-audit(AAU-001), member-account(MEM-003)
- **검증:** 존재하지 않는 이메일로 로그인하면 `아이디 또는 비밀번호가 일치하지 않습니다.`만 나오고, 존재하는 이메일(vip@example.test)에 틀린 비밀번호를 넣으면 `...(1회 실패)`가 붙어 메시지로 계정 존재 여부가 구분됨을 확인했다(확인 후 해당 계정의 `fail_cnt`를 0으로 되돌렸다). 관리자 로그인의 시도 제한 없음은 반복 실패를 실제로 만들지 않고 코드(`lib/auth.php:24-42`에 있는 잠금 로직이 `www/admin/login.php`에는 없음)로만 확인했다.

### FIX-SEC-13 오류 시 SQL·내부 정보 화면 노출 · 중간
- 위치: `lib/db.php:19`, `lib/db.php:33-40`
- 현재: SQL 실패 시 오류 메시지와 SQL 원문을 사용자 화면에 출력한다. DB 접속 실패 시 접속 오류 문자열을 출력한다.
- 고칠 방향: 사용자에게는 일반 오류 화면, 상세는 서버 로그에만 기록. 롤백·요청 중단 동작(PLT-006)은 유지.
- 관련 명세: platform-conventions(PLT-006)
- **검증:** `GET /product/list.php?q=a'b`(짝이 맞지 않는 따옴표 하나)를 요청하자 `Query Error`와 SQL 원문이 포함된 오류 패널이 그대로 응답됐다. DB 상태는 변하지 않았다(SELECT 오류).

### FIX-SEC-14 자격증명 하드코딩·공통 시드 비밀번호 · 중간
- 위치: `lib/config.php:14-16`(DB 계정), `compose.yaml:11,13`(DB 루트/앱 비밀번호), `db/02_seed.sql:76-81`(모든 계정 `demo1234`)
- 고칠 방향: 환경변수/비밀 저장소로 분리. 실습용 시드 계정이 운영에 남지 않도록 분리.
- 관련 명세: data-reference(DAT-002)
- **검증:** 코드/설정 파일을 읽어 확인했다(요청으로 재현할 성격의 문제가 아니라 파일에 값이 평문으로 있는지 보는 것만으로 충분하다). 추가로 FIX-SEC-08 검증 중 `download.php`의 경로 조작으로 `lib/config.php`가 실제로 그대로 읽힌다는 것도 확인해, 평문 자격증명이 파일 유출 경로를 통해서도 노출됨을 함께 확인했다.

### FIX-SEC-15 CSV 수식 주입 · 낮음
- 위치: `www/admin/export_orders.php:24-37`
- 현재: 회원 이름·상품명이 `=`, `+`, `-`, `@`로 시작해도 그대로 출력된다(회원 이름은 가입자가 정한다).
- 고칠 방향: 위험 접두 문자에 따옴표 접두 처리.
- 관련 명세: admin-order-management(AOR-003)
- **검증:** 코드 분석만으로 판단했다(재현하려면 `=`로 시작하는 이름의 회원을 만들어야 해서 시드를 더 건드리게 되므로 실행하지 않았다). `www/admin/export_orders.php:24-37`에 접두 문자 검사·이스케이프 코드가 없다는 점은 코드로 확인했다. 실제로 받은 CSV(FIX-SEC-07 검증 시)의 셀 값(`박골드`, `가나 회전형 사무용 의자x1` 등)은 모두 위험 접두문자로 시작하지 않아 이 문제가 드러나지 않았다.

### FIX-SEC-16 회원 탈퇴 시 재인증 없음 · 낮음
- 위치: `www/member/withdraw.php:5-16`
- 현재: 세션만 있으면 POST 한 번으로 탈퇴된다(CSRF·세션 탈취와 결합 시 위험).
- 고칠 방향: 비밀번호 재확인(정책은 Q-11에서 결정).
- 관련 명세: member-account(MEM-006)
- **검증:** 코드 분석만으로 판단했다(실제 탈퇴는 시드 회원을 비가역적으로 바꾸므로 실행하지 않았다). `www/member/withdraw.php:5-16`의 POST 처리 전체를 봐도 비밀번호·재인증 입력을 읽는 코드가 없고, 폼(`withdraw.php:31`)에도 비밀번호 입력란이 없다.

## 기능 결함 (FIX-BUG)

### FIX-BUG-01 결제 화면의 폼이 주문 접수와 연결되지 않음 · 높음
- 위치: `www/checkout/index.php:54` (`action="/checkout/index.php"`), 주문 생성 코드는 `www/checkout/place.php`
- 현재: UI의 `주문 접수` 버튼은 같은 화면에 POST되어 검증·재계산만 하고 주문을 만들지 않는다. `place.php`는 어떤 화면에서도 호출되지 않는다.
- 영향: 화면만으로는 주문이 완료되지 않는다.
- 고칠 방향: 검증 통과 시 주문 접수 처리로 연결(의도 확인은 Q-01).
- 관련 명세: checkout-and-order-placement(CHK-002, CHK-003)
- **검증:** 실버 회원으로 로그인해 장바구니에 상품을 담고 결제 화면의 폼이 보내는 것과 같은 방식으로 `POST /checkout/index.php`를 보냈다. 응답은 200(같은 화면)이었고 `/checkout/confirm.php`로의 리다이렉트는 없었다. 요청 전후 `orders` 테이블 건수가 6건 그대로였다(주문이 생성되지 않음). 테스트로 담은 장바구니 항목은 정리했다.

### FIX-BUG-02 리뷰 작성 폼이 상품번호를 본문에 보내지 않음 · 높음
- 위치: `www/product/view.php:121-122`(폼은 `?prd_id=`를 쿼리에만 담고 본문 숨은 값은 `item_id`뿐), `www/product/review_write.php:8`(`$_POST['prd_id']`를 읽음), `www/product/review_write.php:27-29`
- 현재: 정상 폼으로 제출하면 `prd_id`가 0이어서 항상 `상품 정보가 일치하지 않습니다.`로 거절된다. 결과적으로 UI로는 리뷰를 쓸 수 없고 100점 적립도 불가능하다.
- 고칠 방향: `prd_id`를 본문에 포함하거나 `item_id`에서 상품을 도출.
- 관련 명세: reviews(RVW-002, RVW-003)
- **검증:** 시드 주문 4(실버 회원, 구매확정, 상품 13, `item_id=2`, 미리뷰)로 자격이 있는 상태에서, 폼이 실제로 보내는 그대로(`prd_id`는 URL 쿼리에만, 본문엔 `item_id`만) `POST /product/review_write.php?prd_id=13`을 보냈다. `상품 정보가 일치하지 않습니다.`로 거절됐고 `review` 테이블과 회원 포인트(15,000 그대로)에 변화가 없었다.

### FIX-BUG-03 통계의 `전체 회원` 카드가 항상 0 · 낮음
- 위치: `www/admin/stats.php:33`
- 현재: `$grades`는 행 목록인데 `$grades['cnt']`로 접근해 항상 비어 있어 0을 표시한다.
- 고칠 방향: 탈퇴하지 않은 회원 수 합계를 표시.
- 관련 명세: admin-dashboard-stats(ADS-002)
- **검증:** 관리자로 로그인해 `GET /admin/stats.php`를 요청했다. 탈퇴하지 않은 회원이 4명(시드)인데도 `전체 회원` 카드는 `0`으로 표시됐다.

### FIX-BUG-04 결제 화면의 실시간 견적이 서버 계산과 어긋남 · 중간
- 위치: `www/checkout/index.php:107-109`(`__prdPayAmt`는 이미 등급할인을 뺀 금액), `www/js/common.js:33-50`, `www/api/shipping_fee.php:15-20`
- 현재: 화면 JS가 이미 할인된 금액을 `amount`로 보내고 API가 등급할인을 다시 적용한다(골드/VIP 이중 할인). 또 API는 첫구매 쿠폰을 반영하지 않는다. 예: VIP, 상품합계 52,632원 → 서버는 할인 후 50,002원이라 배송비 0원이지만, 화면 재계산은 47,502원 기준이라 배송비 3,000원으로 표시된다.
- 영향: 사용자에게 보이는 결제 예정 금액이 실제 접수 금액과 다르다.
- 고칠 방향: 화면과 서버가 같은 산식(`calc_order` 동등)을 쓰도록 통일.
- 관련 명세: pricing-and-shipping(PRC-005, PRC-007), checkout-and-order-placement(CHK-001)
- **검증:** `GET /api/shipping_fee.php?amount=52632&grade=VIP`(등급할인 전 금액, 서버가 실제로 쓰는 기준)는 `grade_dc=2630`, `prd_pay=50002`, `dlv_fee=0`을 반환했다. 반면 화면 JS가 실제로 보내는 값인 등급할인 후 금액 `amount=50001`로 호출하면 `grade_dc=2500`이 한 번 더 빠져 `prd_pay=47501`, `dlv_fee=3000`이 된다. 같은 주문인데 화면에는 배송비가 3,000원으로 보이고 실제 접수 시에는 0원이 되는 차이를 수치로 확인했다. (GET 호출만 했으므로 DB 변화는 없다.)

### FIX-BUG-05 관리자 주문 상태 변경이 취소·확정 규칙을 우회할 수 있음 · 높음
- 위치: `www/admin/orders.php:33-41`
- 현재: `PAID → CANCELLED`, `DELIVERED → CONFIRMED`만 전용 처리를 하고, 나머지 모든 전이는 상태값만 덮어쓴다. 예: `SHIPPING → CANCELLED`는 재고·포인트 복구와 `cncl_date` 없이 상태만 바뀌고, `PAID → CONFIRMED`는 `conf_date`·적립 없이 상태만 바뀐다. `CANCELLED → PAID` 같은 되돌림도 가능하다. 이미 `dlv_date`가 있는 주문을 `DELIVERED`로 다시 바꿔도 날짜는 갱신되지 않는다.
- 고칠 방향: 허용 전이를 정의하고 각 전이의 부수 효과(재고·포인트·일시)를 일관 적용(허용 범위는 Q-05).
- 관련 명세: admin-order-management(AOR-002), order-lifecycle(ORD-001)
- **검증:** 코드 분석만으로 판단했다. 실제로 재현하려면 시드 주문의 상태를 `SHIPPING → CANCELLED`처럼 재고·포인트 복구 없이 바꿔야 하는데, 이는 시드 데이터의 재고·판매수량·포인트 값을 계산대로 복구하기 어렵게 틀어뜨릴 수 있어 실행하지 않았다. `www/admin/orders.php:33-41`의 분기 조건(해당 두 케이스만 전용 처리, 그 외는 `UPDATE orders SET ord_stat=... WHERE ord_id=...`만 실행)은 코드에서 바로 확인된다.

### FIX-BUG-06 관리자 POST 처리 후 리다이렉트가 "headers already sent" 경고로 깨짐 · 중간
- 위치: `www/admin/members.php:2`(POST 처리 전에 `inc/head.php` include), `www/admin/inc/head.php:14-23`(여기서 이미 `<!DOCTYPE html>`부터 출력 시작), `www/admin/members.php:33`(`go('/admin/members.php')`가 출력이 시작된 뒤에 호출됨, `go()`는 `lib/common.php:70-74`에 정의), 같은 구조가 `www/admin/orders.php:2,44`, `www/admin/products.php:2,49`, `www/admin/notices.php:2,45`에도 있음
- 현재: 처음 가정은 "메시지를 만든 뒤 바로 `go()`로 이동해 메시지가 안 보인다"였으나, 실제로는 `go()`의 `header('Location: ...')` 호출 시점에 `inc/head.php`가 이미 HTML 출력을 시작한 뒤라 **리다이렉트 자체가 실패**한다. PHP가 `Cannot modify header information - headers already sent by (output started at /var/www/www/admin/inc/head.php:14) in /var/www/lib/common.php on line 72`라는 경고를 응답 본문에 그대로 출력하고, 응답 상태는 302가 아닌 200으로 끝난다. `exit()`는 경고와 무관하게 실행되므로 그 뒤의 `$msg` 표시 코드는 전혀 실행되지 않아 결과적으로 메시지는 보이지 않는다(최초 가정과 같은 결과지만 원인과 증상이 다르다: 리다이렉트 실패 경고가 관리자 화면에 노출된다). DB 변경(등급 변경 등)은 경고 이전에 이미 커밋되어 있다. `order_confirm` 반환값을 무시하는 점(`www/admin/orders.php:35-36`)은 별개로 남는다.
- 영향: 관리자가 작업 결과(성공/실패)를 전혀 보지 못하고, 매 작업마다 서버 내부 경로가 담긴 PHP 경고를 보게 된다.
- 고칠 방향: POST 처리를 `head.php`(출력 시작) 포함보다 먼저 수행하거나, 출력 버퍼링(`ob_start`)을 쓰거나, 결과를 세션 플래시로 넘기고 303/302로 정상 리다이렉트한 뒤 다음 요청에서 표시한다.
- 관련 명세: admin-order-management(AOR-002), admin-member-management(AME-003), admin-product-management(APR-002/003), admin-notice-management(ANT-002/003)
- **검증:** 관리자로 로그인해 `POST /admin/members.php`(`act=grade`, `mem_id=1`, `grade=GOLD`)를 보내자 응답은 200이었고 본문에 `Cannot modify header information - headers already sent by (output started at /var/www/www/admin/inc/head.php:14) in /var/www/lib/common.php on line 72` 경고가 그대로 노출됐다. DB는 변경됐다(`member.grade`가 `GOLD`로 바뀜). 메시지(`회원을 ... 등급으로 변경했습니다.`) 표시 영역은 응답에 없었다. 같은 패턴을 `POST /admin/orders.php`(`ord_id=5`, `ord_stat=FOO`, 잘못된 값이라 DB는 변경되지 않음)에서도 같은 경고로 확인했다. 검증 후 회원 1의 등급을 `SILVER`로, `admin_yn`을 `N`으로 되돌리고 `admin_log`를 비워 시드 상태로 복구했다.

### FIX-BUG-07 주문 접수의 우편번호 검증이 결제 화면보다 약함 · 중간
- 위치: `www/checkout/place.php:25`(비어 있는지만 확인) vs `www/checkout/index.php:30`(5자리 숫자)
- 영향: `place.php`를 직접 호출하면 형식이 틀린 우편번호가 저장되고 배송비 지역 판정도 부정확해질 수 있다(`rcv_zip`는 최대 5자).
- 고칠 방향: 서버 측 검증을 한 곳으로 통일.
- 관련 명세: checkout-and-order-placement(CHK-003)

### FIX-BUG-08 리뷰 작성의 쓰기가 원자적이지 않음 · 낮음
- 위치: `www/product/review_write.php:32-42`
- 현재: 중복 확인, `review` INSERT, `review_yn` 갱신, 포인트 적립이 트랜잭션·유일 제약 없이 이어진다. 동시 요청 시 중복 리뷰·중복 적립 가능, 중간 실패 시 일부만 반영된다. `review`에 (item_id, mem_id) 유일 제약이 없다(`db/schema.sql:118-129`).
- 고칠 방향: 트랜잭션 + 유일 제약.
- 관련 명세: reviews(RVW-003), loyalty-points(PNT-001)

### FIX-BUG-09 관리자가 올린 공지 첨부를 고객이 내려받을 수 없음 · 중간
- 위치: `www/admin/notices.php:23-29`(`file_save`에 `files/` 없이 저장명만 기록, 파일은 `upload/files/`에 저장) vs `www/board/download.php:11`(`upload/{file_save}`에서 읽음)
- 현재: 관리자 화면으로 등록한 첨부는 `파일이 존재하지 않습니다.`가 된다. (시드 공지에는 첨부가 없어 드러나지 않는다.)
- 고칠 방향: 저장 위치와 조회 경로를 일치시킨다.
- 관련 명세: notice-board(NTC-003), admin-notice-management(ANT-005)

### FIX-BUG-10 관리자 권한 해제 버튼이 해제하지 못함 · 중간
- 위치: `www/admin/members.php:17`(`isset($_POST['admin_yn'])`만 확인), `www/admin/members.php:83`(권한 해제 버튼도 `admin_yn=N` 값을 보냄)
- 현재: 값이 `N`이어도 필드가 존재하면 `Y`로 판정되어 권한 해제가 동작하지 않는다.
- 고칠 방향: 전송된 값(`Y`/`N`) 기준으로 판정.
- 관련 명세: admin-member-management(AME-003)

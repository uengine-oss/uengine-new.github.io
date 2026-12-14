# admin-access-audit Specification

## Purpose
관리자 로그인·로그아웃·접근 통제와 관리자 작업 이력(`admin_log`) 기록을 정의한다. (ID 접두사 `AAU`)

- 원본: `www/admin/login.php`, `www/admin/logout.php`, `www/admin/inc/head.php`, `lib/auth.php:63-75`, `lib/common.php:30-41`
- 관련 고칠 것: FIX-SEC-01, FIX-SEC-02, FIX-SEC-07, FIX-SEC-10, FIX-SEC-11, FIX-SEC-12 / 관련 질문: Q-10

## Requirements

### Requirement: AAU-001 관리자 로그인
시스템은 `admin_yn='Y'`이고 탈퇴하지 않은 회원의 이메일·비밀번호가 일치하면 관리자 세션을 만들고 `/admin/dashboard.php`로 이동시켜야 한다(SHALL).
- 이미 관리자 세션이 있으면 `/admin/dashboard.php`로 이동한다.
- 입력이 비었으면 `이메일과 비밀번호를 입력해 주세요.`, 일치하는 관리자가 없으면 `관리자 정보가 일치하지 않습니다.`를 표시한다.
- 관리자 세션 키(`adm_id`, `adm_name`)는 회원 세션 키(`mem_id`)와 별개이며, 관리자 로그인은 회원 로그인 상태를 만들지 않는다.
- 로그인 실패 횟수 누적·잠금, `last_login` 갱신은 하지 않는다.
- 코드: `www/admin/login.php:4-30`

#### Scenario: AAU-001-S1 관리자 로그인 성공
- **GIVEN** 시드의 `admin@example.test`/`demo1234`이다
- **WHEN** `POST /admin/login.php`를 요청한다
- **THEN** 세션 `adm_id=4`, `adm_name='가나관리자'`가 설정된다
- **AND** `/admin/dashboard.php`로 302 이동한다
- **AND** 회원 로그인 상태(`mem_id`)는 생기지 않는다

#### Scenario: AAU-001-S2 일반 회원 계정
- **GIVEN** `silver@example.test`(관리자 아님)이다
- **WHEN** 올바른 비밀번호로 `POST /admin/login.php`를 요청한다
- **THEN** `관리자 정보가 일치하지 않습니다.`가 표시된다

#### Scenario: AAU-001-S3 이미 로그인한 관리자
- **GIVEN** 관리자 세션이 있다
- **WHEN** `GET /admin/login.php`를 요청한다
- **THEN** `/admin/dashboard.php`로 302 이동한다

### Requirement: AAU-002 관리자 화면 접근 통제
시스템은 관리자 화면(대시보드·상품·주문·통계/정산·정산 배치·공지·회원 관리)을 요청마다 관리자 자격을 다시 확인해야 한다(SHALL).
- 세션에 `adm_id`가 없거나, 그 회원이 더 이상 `admin_yn='Y'`·`del_yn='N'`이 아니면 `/admin/login.php`로 302 이동한다. 자격을 잃은 경우 세션의 `adm_id`를 제거한다.
- 관리자 화면 공통 메뉴: 대시보드, 상품 관리, 주문 관리, 통계/정산, 공지 관리, 회원 관리, 사이트 보기, 로그아웃
- 코드: `lib/auth.php:63-75`, `www/admin/inc/head.php:2-35`
- 관리자 CSV 내보내기에 이 통제가 빠져 있는 점은 FIX-SEC-07 (이 명세의 대상이 아님)

#### Scenario: AAU-002-S1 비로그인 접근
- **GIVEN** 관리자 세션이 없다
- **WHEN** `GET /admin/orders.php`를 요청한다
- **THEN** `/admin/login.php`로 302 이동한다

#### Scenario: AAU-002-S2 권한 회수 즉시 반영
- **GIVEN** 관리자 세션이 있고, 이 회원의 `admin_yn`이 DB에서 `N`으로 바뀌었다
- **WHEN** 이 회원이 `GET /admin/dashboard.php`를 요청한다
- **THEN** 세션 `adm_id`가 제거되고 `/admin/login.php`로 이동한다

#### Scenario: AAU-002-S3 탈퇴 처리된 관리자
- **GIVEN** 관리자 세션이 있고 해당 회원이 `del_yn='Y'`가 되었다
- **WHEN** 관리자 화면을 요청한다
- **THEN** `/admin/login.php`로 이동한다

### Requirement: AAU-003 관리자 로그아웃
시스템은 관리자 로그아웃 요청 시 세션의 `adm_id`, `adm_name`을 제거하고 `/admin/login.php`로 이동해야 한다(SHALL). 회원 세션은 유지한다.
- 코드: `www/admin/logout.php`

#### Scenario: AAU-003-S1 로그아웃
- **GIVEN** 관리자와 회원이 동시에 로그인되어 있다
- **WHEN** `/admin/logout.php`를 요청한다
- **THEN** 관리자 세션만 제거되고 `/admin/login.php`로 302 이동한다

### Requirement: AAU-004 관리자 작업 이력 기록
시스템은 `/admin/`으로 시작하는 스크립트에 대한 모든 POST 요청마다 `admin_log`에 한 행을 추가해야 한다(SHALL). 기록은 해당 화면의 본 처리보다 먼저 수행한다.
- `admin_id`: 관리자 세션이 있으면 그 id, 없으면 NULL
- `req_uri`: 요청 URI(쿼리 포함)
- `post_data`: POST 값을 한글을 이스케이프하지 않은 JSON으로 저장. 키 이름에 `passwd`가 포함된 값(대소문자 무시)은 `****`로 대체
- `ip_addr`: 접속 IP, `log_date`: 현재 시각
- GET 요청과 파일 업로드 내용은 기록하지 않는다.
- 코드: `lib/common.php:30-41`
- 범위(비인증 POST 포함)와 보존 정책은 Q-10

#### Scenario: AAU-004-S1 등급 변경 기록
- **GIVEN** 관리자(id 4)가 로그인했다
- **WHEN** `POST /admin/members.php`로 `act=grade&mem_id=1&grade=GOLD`를 보낸다
- **THEN** `admin_log`에 `admin_id=4`, `req_uri='/admin/members.php'`, `post_data={"act":"grade","mem_id":"1","grade":"GOLD"}`, 접속 IP, 현재 시각의 행이 추가된다

#### Scenario: AAU-004-S2 로그인 시도의 비밀번호 마스킹
- **GIVEN** 관리자 세션이 없다
- **WHEN** `POST /admin/login.php`로 `email=admin@example.test&passwd=secret`을 보낸다
- **THEN** `admin_log`에 `admin_id=NULL`, `post_data={"email":"admin@example.test","passwd":"****"}` 행이 추가된다

#### Scenario: AAU-004-S3 GET은 기록하지 않음
- **GIVEN** 관리자가 로그인했다
- **WHEN** `GET /admin/orders.php`를 요청한다
- **THEN** `admin_log`에 행이 추가되지 않는다

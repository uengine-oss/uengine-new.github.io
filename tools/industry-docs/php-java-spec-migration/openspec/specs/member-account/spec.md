# member-account Specification

## Purpose
일반 회원의 가입·로그인·로그아웃·탈퇴·마이페이지 동작을 정의한다. (ID 접두사 `MEM`)

- 원본: `www/member/*.php`, `lib/auth.php`
- 관련 고칠 것: FIX-SEC-01, FIX-SEC-02, FIX-SEC-04, FIX-SEC-10, FIX-SEC-11, FIX-SEC-12, FIX-SEC-16
- 관련 질문: Q-04, Q-11, Q-18, Q-22

## Requirements

### Requirement: MEM-001 회원 가입
시스템은 비로그인 사용자가 이메일·비밀번호·이름·연락처·우편번호·주소로 가입할 수 있게 해야 한다(SHALL).
- 이미 로그인한 사용자가 접근하면 `/member/mypage.php`로 이동한다.
- 검증은 모두 수행한 뒤 오류를 한 화면에 줄바꿈으로 함께 표시하고, 비밀번호를 제외한 입력값은 유지한다.
- 모든 문자열 입력은 앞뒤 공백을 제거한다.
- 코드: `www/member/join.php:4-44`

#### Scenario: MEM-001-S1 가입 성공
- **GIVEN** 비로그인 상태이고 `new@example.test`로 가입한 회원이 없다
- **WHEN** 유효한 정보로 `POST /member/join.php`를 요청한다
- **THEN** `member`에 행이 추가된다: `grade=SILVER`, `point=0`, `admin_yn=N`, `fail_cnt=0`, `del_yn=N`, `join_date=NOW()`, 비밀번호는 평문이 아닌 해시값
- **AND** 세션에 `mem_id`, `mem_name`, `login_time`이 설정되어 즉시 로그인된다
- **AND** 비회원 장바구니가 있으면 회원 장바구니로 병합된다 (CRT-005)
- **AND** `alert('회원가입이 완료되었습니다.')` 후 `/member/mypage.php`로 이동한다
- **AND** 가입 시 포인트 지급·메일 발송은 없다

#### Scenario: MEM-001-S2 탈퇴 회원의 이메일 재사용
- **GIVEN** 같은 이메일의 회원이 탈퇴해 이메일이 가명 처리되었다
- **WHEN** 그 이메일로 가입을 요청한다
- **THEN** 새 회원으로 가입된다

#### Scenario: MEM-001-S3 이미 로그인한 사용자
- **GIVEN** 로그인 상태이다
- **WHEN** `GET /member/join.php`를 요청한다
- **THEN** `/member/mypage.php`로 302 이동한다

### Requirement: MEM-002 로그인
시스템은 이메일과 비밀번호가 일치하는 탈퇴하지 않은 회원을 로그인시켜야 한다(SHALL).
- 이미 로그인한 사용자가 접근하면 `/`로 이동한다.
- 이메일 또는 비밀번호가 비어 있으면 `이메일과 비밀번호를 입력해 주세요.`를 표시한다.
- 성공하면 세션에 `mem_id`, `mem_name`, `login_time`을 설정하고, 비회원 장바구니를 병합하며, `return_url`(없으면 `/`)로 302 이동한다. (임의 URL 허용은 FIX-SEC-04)
- 성공 시 `fail_cnt=0`, `lock_until=NULL`, `last_login=NOW()`로 갱신한다.
- 코드: `www/member/login.php:4-28`, `lib/auth.php:15-48`, `lib/auth.php:51-56`

#### Scenario: MEM-002-S1 로그인 성공
- **GIVEN** `silver@example.test`/`demo1234` 계정이 있고 `fail_cnt=2`이다
- **WHEN** 올바른 정보로 `POST /member/login.php?return_url=/order/list.php`를 요청한다
- **THEN** `fail_cnt=0`, `lock_until=NULL`, `last_login`이 현재 시각으로 갱신된다
- **AND** `/order/list.php`로 302 이동한다
- **AND** 상단 메뉴에 `김실버님 (실버)`가 표시된다

#### Scenario: MEM-002-S2 빈 입력
- **GIVEN** 비로그인 상태이다
- **WHEN** 이메일만 입력하고 요청한다
- **THEN** `이메일과 비밀번호를 입력해 주세요.`가 표시된다
- **AND** DB는 변경되지 않는다

#### Scenario: MEM-002-S3 로그인 시 비회원 장바구니 병합
- **GIVEN** 세션 장바구니에 상품 1×2가 있다
- **WHEN** 로그인에 성공한다
- **THEN** 장바구니 병합 규칙(CRT-005)이 적용되고 세션 장바구니는 비워진다

### Requirement: MEM-003 로그인 실패와 계정 잠금
시스템은 비밀번호가 틀리면 실패 횟수를 누적하고, 5회째 실패에서 30분간 계정을 잠가야 한다(SHALL).
- 존재하지 않거나 탈퇴한 이메일: `아이디 또는 비밀번호가 일치하지 않습니다.` (카운트·변경 없음)
- 잠금 중(`lock_until > NOW()`): 비밀번호가 맞아도 `로그인 5회 실패로 계정이 잠겼습니다. 30분 후 다시 시도해 주세요.` 표시, 카운터·잠금 시각 변경 없음
- 비밀번호 불일치 1~4회: `fail_cnt += 1`, `아이디 또는 비밀번호가 일치하지 않습니다. ({N}회 실패)`
- 비밀번호 불일치 5회째: `fail_cnt=0`, `lock_until=NOW()+30분`, 위 잠금 메시지 표시
- 잠금 시각이 지나면 정상 로그인이 가능하다.
- 코드: `lib/auth.php:15-48`
- 계정 존재 여부가 메시지로 드러나는 점은 FIX-SEC-12

#### Scenario: MEM-003-S1 4번째 실패
- **GIVEN** 회원의 `fail_cnt=3`이다
- **WHEN** 틀린 비밀번호로 로그인한다
- **THEN** `fail_cnt=4`가 되고 `... (4회 실패)`가 표시된다

#### Scenario: MEM-003-S2 5번째 실패로 잠금
- **GIVEN** 회원의 `fail_cnt=4`이다
- **WHEN** 틀린 비밀번호로 로그인한다
- **THEN** `fail_cnt=0`, `lock_until`이 현재 시각 + 30분으로 설정된다
- **AND** `로그인 5회 실패로 계정이 잠겼습니다. 30분 후 다시 시도해 주세요.`가 표시된다

#### Scenario: MEM-003-S3 잠금 중 올바른 비밀번호
- **GIVEN** 회원의 `lock_until`이 현재보다 미래이다
- **WHEN** 올바른 비밀번호로 로그인한다
- **THEN** 잠금 메시지가 표시되고 로그인되지 않는다
- **AND** `fail_cnt`, `lock_until`은 변하지 않는다

#### Scenario: MEM-003-S4 잠금 시간 경과 후 로그인
- **GIVEN** 회원의 `lock_until`이 과거이다
- **WHEN** 올바른 비밀번호로 로그인한다
- **THEN** 로그인되고 `lock_until=NULL`, `fail_cnt=0`이 된다

#### Scenario: MEM-003-S5 없는 이메일
- **GIVEN** 해당 이메일의 회원이 없다
- **WHEN** 로그인을 시도한다
- **THEN** `아이디 또는 비밀번호가 일치하지 않습니다.`만 표시된다 (실패 횟수 문구 없음)

### Requirement: MEM-004 로그아웃
시스템은 로그아웃 요청 시 세션의 `mem_id`, `mem_name`, `login_time`을 제거하고 `alert('로그아웃되었습니다.')` 후 `/`로 이동해야 한다(SHALL).
- 관리자 세션(`adm_id`)과 세션 장바구니는 변경하지 않는다.
- 코드: `www/member/logout.php`, `lib/auth.php:58-61`

#### Scenario: MEM-004-S1 로그아웃
- **GIVEN** 회원 로그인 상태이고 관리자 로그인도 되어 있다
- **WHEN** `/member/logout.php`를 요청한다
- **THEN** 회원 세션만 제거되고 관리자 세션은 유지된다
- **AND** `로그아웃되었습니다.` 후 `/`로 이동한다

### Requirement: MEM-005 마이페이지
시스템은 로그인한 회원에게 본인의 회원정보, 보유 포인트와 최근 포인트 이력, 최근 주문을 보여줘야 한다(SHALL).
- 회원정보: 이메일, 이름, 연락처, 우편번호, 주소(주소1 주소2), 등급명, 가입일시, 마지막 로그인(없으면 `-`)
- 포인트 이력: 최근 30건, 일시 `regdate DESC, log_id DESC`, 금액은 양수에 `+` 부호, 사유. 없으면 `적립금 이력이 없습니다.`
- 최근 주문: 10건, `ord_date DESC, ord_id DESC`, 주문번호(상세 링크)·주문일·대표 상품명(`첫상품 외 N건`)·결제금액·상태. 없으면 `주문이 없습니다.`
- 회원 탈퇴와 로그아웃 링크를 제공한다.
- 코드: `www/member/mypage.php:4-73`, `lib/order.php:42-53`

#### Scenario: MEM-005-S1 시드 회원의 마이페이지
- **GIVEN** 시드 상태에서 `silver@example.test`로 로그인했다
- **WHEN** `/member/mypage.php`를 요청한다
- **THEN** 보유 적립금 `15,000원`, 주문 2건(주문 4, 주문 1 순서)이 표시된다
- **AND** 포인트 이력은 `적립금 이력이 없습니다.`이다 (시드에 `point_log`가 없음)

#### Scenario: MEM-005-S2 비로그인
- **GIVEN** 비로그인 상태이다
- **WHEN** `/member/mypage.php`를 요청한다
- **THEN** 로그인 화면으로 이동한다 (PLT-002)

### Requirement: MEM-006 회원 탈퇴
시스템은 로그인한 회원이 탈퇴를 확정(POST)하면 계정을 소프트 삭제하고 장바구니를 비우며 이메일을 가명 처리해야 한다(SHALL).
- GET은 탈퇴 안내 화면(주문내역·적립금은 유지되나 계정은 비활성화, 이메일은 가명 처리되어 재가입 가능, 되돌릴 수 없음)을 보여준다.
- POST: `cart` 행 삭제 → `member.del_yn='Y'`, `out_date=NOW()`, `email='out_{mem_id}_del@none.test'` → 로그아웃 → `alert('회원 탈퇴가 완료되었습니다.')` 후 `/`로 이동
- 주문, 주문상품, 포인트 잔액과 `point_log`, 리뷰는 삭제하지 않는다.
- 코드: `www/member/withdraw.php:5-17`, `lib/cart.php:81-84`

#### Scenario: MEM-006-S1 탈퇴 처리
- **GIVEN** 회원 1이 로그인했고 장바구니에 2행, 주문 2건, 포인트 15,000점이 있다
- **WHEN** `POST /member/withdraw.php`를 요청한다
- **THEN** 회원 1의 `cart` 행이 모두 삭제된다
- **AND** `del_yn='Y'`, `out_date`가 설정되고 `email='out_1_del@none.test'`가 된다
- **AND** 주문 2건과 포인트 15,000점은 그대로이다
- **AND** 이후 같은 이메일/비밀번호로 로그인하면 실패한다

#### Scenario: MEM-006-S2 안내 화면
- **GIVEN** 로그인 상태이다
- **WHEN** `GET /member/withdraw.php`를 요청한다
- **THEN** 안내 문구와 `탈퇴하기` 버튼이 표시되고 DB는 변경되지 않는다

### Requirement: MEM-007 회원 가입 검증 메시지
시스템은 회원가입 입력 오류마다 다음 문구를 표시해야 한다(SHALL).
  - `올바른 이메일을 입력해 주세요.`: 비었거나 `^[^@\s]+@[^@\s]+\.[^@\s]+$`에 맞지 않음
  - `비밀번호는 6자 이상입니다.`: 비었거나 6자 미만(문자 수 기준)
  - `비밀번호가 일치하지 않습니다.`: 비밀번호와 확인 값이 다름
  - `이름을 입력해 주세요.`, `연락처를 입력해 주세요.`: 비어 있음
  - `주소를 입력해 주세요.`: 우편번호 또는 주소1이 비어 있음 (주소2는 선택)
  - `이미 가입된 이메일입니다.`: 탈퇴하지 않은(`del_yn='N'`) 회원 중에 같은 이메일이 있음
- 코드: `www/member/join.php:4-44`

#### Scenario: MEM-007-S1 여러 오류 동시 표시
- **GIVEN** 비로그인 상태이다
- **WHEN** 이메일 `abc`, 비밀번호 `123`, 확인 `124`, 나머지 빈 값으로 요청한다
- **THEN** 이메일·비밀번호 길이·비밀번호 불일치·이름·연락처·주소 오류가 모두 표시된다
- **AND** `member`에는 아무 행도 추가되지 않는다

#### Scenario: MEM-007-S2 이메일 중복
- **GIVEN** `silver@example.test` 회원이 가입 상태(`del_yn='N'`)이다
- **WHEN** 같은 이메일로 가입을 요청한다
- **THEN** `이미 가입된 이메일입니다.`가 표시되고 가입되지 않는다

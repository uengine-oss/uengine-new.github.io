# admin-member-management Specification

## Purpose
관리자의 회원 조회·검색, 등급 변경, 관리자 권한 부여/해제, 회원 탈퇴 처리 동작을 정의한다. 모든 POST는 DB 변경 후 `/admin/members.php`로 이동시키는 `go()`를 호출하지만, 이 시점에는 이미 HTML 출력이 시작되어 있어 리다이렉트가 실패하고 응답은 200에 PHP 경고가 포함된 채로 끝난다(FIX-BUG-06). (ID 접두사 `AME`)

- 원본: `www/admin/members.php`
- 관련 고칠 것: FIX-SEC-10, FIX-BUG-06, FIX-BUG-10 / 관련 질문: Q-04, Q-11

## Requirements

### Requirement: AME-001 회원 목록과 검색
시스템은 `/admin/members.php`에서 탈퇴 회원을 포함한 전체 회원을 `mem_id DESC`로 20건씩 보여줘야 한다(SHALL).
- 검색어 `q`(앞뒤 공백 제거)가 있으면 이름 또는 이메일에 부분 일치하는 회원만 보여준다(입력은 이스케이프됨). 페이지 이동 시 `q` 유지
- 각 행: 번호, 이메일, 이름, 등급명, 포인트, 관리자 여부(`관리자`/`-`), 가입일, 상태(`정상`/`탈퇴`, 탈퇴 행은 흐리게), 등급 변경·관리자 권한 버튼(`관리자` 또는 `권한해제`)·탈퇴 폼. 탈퇴 버튼은 정상 회원에게만 보인다.
- 없으면 `회원이 없습니다.`
- 코드: `www/admin/members.php:36-98`

#### Scenario: AME-001-S1 시드 상태
- **GIVEN** 시드 상태에서 관리자이다
- **WHEN** `GET /admin/members.php`를 요청한다
- **THEN** 회원 4명이 `mem_id` 내림차순(admin, vip, gold, silver)으로 표시된다

#### Scenario: AME-001-S2 이름·이메일 검색
- **GIVEN** 시드 상태이다
- **WHEN** `GET /admin/members.php?q=gold`를 요청한다
- **THEN** `gold@example.test` 회원만 표시된다

### Requirement: AME-002 등급 변경
시스템은 `act=grade`로 회원의 등급을 `SILVER`, `GOLD`, `VIP` 중 하나로 바꿔야 한다(SHALL).
- 등급 코드가 목록에 없으면 아무 것도 변경하지 않는다.
- 변경은 즉시 가격 계산(PRC-001)에 반영된다. 등급 변경 이력 테이블은 없다(작업 이력 `admin_log`만 남음).
- 자동 승급·강등 로직은 없다(Q-04).
- 코드: `www/admin/members.php:10-15`

#### Scenario: AME-002-S1 골드로 승급
- **GIVEN** 실버 회원 1이다
- **WHEN** `act=grade&mem_id=1&grade=GOLD`로 POST한다
- **THEN** 회원 1의 등급이 `GOLD`가 되고 이후 주문에 3% 할인이 적용된다
- **AND** 응답은 200이고 본문에 `headers already sent` PHP 경고가 포함된다(FIX-BUG-06)

#### Scenario: AME-002-S2 잘못된 등급
- **GIVEN** 회원 1이다
- **WHEN** `grade=PLATINUM`으로 POST한다
- **THEN** 등급은 변하지 않는다

### Requirement: AME-003 관리자 권한 부여
시스템은 `act=admin`으로 일반 회원에게 관리자 권한(`admin_yn='Y'`)을 부여할 수 있어야 한다(SHALL). 자기 자신의 권한은 바꿀 수 없다.
- 대상이 현재 로그인한 관리자 본인이면 변경하지 않는다(메시지 `자기 자신의 관리자 권한은 변경할 수 없습니다.`는 만들어지나 표시되지 않음, FIX-BUG-06).
- 권한 해제(`admin_yn='N'`)는 의도된 기능이지만 원본 화면의 `권한해제` 버튼은 실제로 해제하지 못한다. 해제 동작은 이 명세가 아니라 FIX-BUG-10에서 정의한다.
- 코드: `www/admin/members.php:16-23`, `www/admin/members.php:83-84`

#### Scenario: AME-003-S1 권한 부여
- **GIVEN** 일반 회원 1이다
- **WHEN** `act=admin&mem_id=1&admin_yn=Y`로 POST한다
- **THEN** 회원 1의 `admin_yn='Y'`가 되어 관리자 로그인이 가능해진다
- **AND** 응답은 200이고 본문에 `headers already sent` PHP 경고가 포함된다(FIX-BUG-06)

#### Scenario: AME-003-S2 자기 자신
- **GIVEN** 관리자(id 4)가 로그인했다
- **WHEN** `mem_id=4`로 권한 해제를 POST한다
- **THEN** `admin_yn`은 `Y` 그대로이다

### Requirement: AME-004 관리자에 의한 회원 탈퇴 처리
시스템은 `act=del`로 회원을 탈퇴 처리(`del_yn='Y'`, `out_date=NOW()`, `email='out_{mem_id}_del@none.test'`)해야 한다(SHALL). 자기 자신은 처리할 수 없다.
- 본인 탈퇴(MEM-006)와 달리 장바구니는 삭제하지 않는다. 주문·포인트·리뷰는 유지한다(Q-11).
- 탈퇴된 회원의 세션은 다음 요청에서 해제된다(PLT-001).
- 코드: `www/admin/members.php:24-32`

#### Scenario: AME-004-S1 탈퇴 처리
- **GIVEN** 회원 1이 로그인해 있고 장바구니와 주문이 있다
- **WHEN** 관리자가 `act=del&mem_id=1`을 POST한다
- **THEN** 회원 1은 `del_yn='Y'`, 이메일 `out_1_del@none.test`가 된다
- **AND** 회원 1의 주문·포인트·`cart` 행은 그대로 남는다
- **AND** 회원 1의 다음 요청은 비로그인으로 취급된다

#### Scenario: AME-004-S2 자기 자신
- **GIVEN** 관리자(id 4)가 로그인했다
- **WHEN** `mem_id=4`로 탈퇴 처리를 POST한다
- **THEN** 변경되지 않는다

# admin-notice-management Specification

## Purpose
관리자의 공지 목록·등록·수정·삭제(소프트)와 첨부파일 저장 동작을 정의한다. (ID 접두사 `ANT`)

- 원본: `www/admin/notices.php`
- 관련 고칠 것: FIX-SEC-09, FIX-SEC-10, FIX-BUG-06, FIX-BUG-09

## Requirements

### Requirement: ANT-001 공지 관리 목록
시스템은 `/admin/notices.php`에서 삭제되지 않은 모든 공지를 페이지 나눔 없이 `fix_yn DESC, regdate DESC, ntc_id DESC`로 보여줘야 한다(SHALL).
- 각 행: 번호, 제목(40자까지, 고정이면 `[공지]`), 고정 여부, 조회수, 작성일, `보기`(새 창, 고객 공지 상세), `수정`, `삭제`(확인창 `삭제하시겠습니까?`). 없으면 `공지가 없습니다.`
- `?edit={ntc_id}`이면 폼이 `공지 수정`이 되고 값이 채워진다(삭제된 공지도 편집 폼에는 로드된다).
- 코드: `www/admin/notices.php:54-108`

#### Scenario: ANT-001-S1 시드 상태
- **GIVEN** 시드 상태에서 관리자이다
- **WHEN** `GET /admin/notices.php`를 요청한다
- **THEN** 공지 4건이 표시되고 첫 행은 고정 공지이다

### Requirement: ANT-002 공지 등록
시스템은 `act=reg`로 공지를 등록해야 한다(SHALL).
- 제목이 비면 `제목을 입력해 주세요.`를 표시하고 등록하지 않는다(같은 화면).
- 성공 시 `notice` INSERT: 제목·내용(앞뒤 공백 제거), 고정(`fix_yn` 체크박스가 있으면 `Y`, 없으면 `N`), 글쓴이(폼 값, 필드가 없으면 `가나상사`), `hit=0`, `regdate=NOW()`, `del_yn='N'`, 첨부가 없으면 `file_name`·`file_save`는 빈 문자열이 커밋된 뒤 `go()`가 `/admin/notices.php`로 이동시키려 하지만, 이미 HTML 출력이 시작된 뒤라 리다이렉트는 실패한다: 응답은 200에 `headers already sent` PHP 경고가 포함된 채로 끝난다(FIX-BUG-06)
- 코드: `www/admin/notices.php:6-36`, `www/admin/notices.php:45`

#### Scenario: ANT-002-S1 등록 성공
- **GIVEN** 관리자이다
- **WHEN** 제목 `점검 안내`, 내용, 고정 체크로 등록한다
- **THEN** `hit=0`, `fix_yn='Y'`, `del_yn='N'`인 공지가 추가되고 고객 목록 맨 앞에 노출된다
- **AND** 응답은 200이고 본문에 `headers already sent` PHP 경고가 포함된다(FIX-BUG-06)
- **AND** `admin_log`에 이 POST가 기록된다

#### Scenario: ANT-002-S2 제목 누락
- **GIVEN** 관리자이다
- **WHEN** 제목을 비워 등록한다
- **THEN** `제목을 입력해 주세요.`가 표시되고 DB는 변하지 않는다

### Requirement: ANT-003 공지 수정
시스템은 `act=mod`로 지정한 공지의 제목·내용·고정·글쓴이를 갱신해야 한다(SHALL).
- 새 첨부파일을 올린 경우에만 `file_name`, `file_save`를 바꾼다. 올리지 않으면 기존 첨부를 유지한다.
- `hit`, `regdate`, `del_yn`은 바꾸지 않는다. 제목 검증은 등록과 같고 성공 시 등록과 같은 방식으로 `go()`가 실패해 200에 PHP 경고가 포함된 응답이 된다(FIX-BUG-06).
- 코드: `www/admin/notices.php:37-45`

#### Scenario: ANT-003-S1 고정 해제
- **GIVEN** 고정 공지 1이다
- **WHEN** 고정 체크를 빼고 수정한다
- **THEN** `fix_yn='N'`이 되고 고객 목록의 정렬 위치가 날짜순으로 바뀐다
- **AND** 조회수와 등록일은 그대로이다

#### Scenario: ANT-003-S2 첨부 유지
- **GIVEN** 첨부가 있는 공지이다
- **WHEN** 파일 없이 수정한다
- **THEN** 기존 `file_name`·`file_save`가 유지된다

### Requirement: ANT-004 공지 삭제(소프트)
시스템은 `act=del`로 공지를 소프트 삭제(`del_yn='Y'`)하고 같은 화면에 `공지를 삭제했습니다.`를 표시해야 한다(SHALL). 삭제된 공지는 고객 목록·상세·메인에서 사라진다.
- 코드: `www/admin/notices.php:47-51`

#### Scenario: ANT-004-S1 삭제
- **GIVEN** 공지 2이다
- **WHEN** 삭제한다
- **THEN** `del_yn='Y'`가 되고 고객 목록 총 개수가 1 줄며 상세 접근 시 `공지사항을 찾을 수 없습니다.`가 표시된다

### Requirement: ANT-005 첨부파일 저장
시스템은 공지 등록·수정 시 첨부파일이 있으면 PLT-007 규칙으로 `www/upload/files/`에 저장하고 `file_name`(원본명), `file_save`(저장명, `files/` 접두사 없이 `{Ymd_His}_{uniqid}_{원본명}`)를 기록해야 한다(SHALL).
- 저장에 실패하면 첨부 없이 계속한다(오류 표시 없음).
- 코드: `www/admin/notices.php:18-30`
- 고객 다운로드 경로(`www/upload/{file_save}`)와 어긋나는 문제는 FIX-BUG-09

#### Scenario: ANT-005-S1 첨부 등록
- **GIVEN** 관리자가 `안내.pdf`를 첨부해 공지를 등록한다
- **WHEN** 저장한다
- **THEN** `file_name='안내.pdf'`, `file_save='{Ymd_His}_{uniqid}_안내.pdf'`가 기록되고 파일은 `www/upload/files/`에 저장된다
- **AND** 고객 공지 목록에 `[첨부]`가 표시된다

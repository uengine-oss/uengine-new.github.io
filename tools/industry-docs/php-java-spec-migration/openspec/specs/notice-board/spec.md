# notice-board Specification

## Purpose
고객에게 공개되는 공지사항 목록·상세·첨부파일 다운로드를 정의한다. (ID 접두사 `NTC`)

- 원본: `www/board/notice_list.php`, `www/board/notice_view.php`, `www/board/download.php`
- 관련 고칠 것: FIX-BUG-09, FIX-SEC-08 / 관련 질문: Q-19

## Requirements

### Requirement: NTC-001 공지 목록
시스템은 `GET /board/notice_list.php`에서 삭제되지 않은 공지를 10건씩 보여줘야 한다(SHALL).
- 정렬: 고정 공지(`fix_yn='Y'`) 먼저, 이어서 `regdate DESC, ntc_id DESC`
- 각 행: 고정 공지는 `[공지]`, 제목(40자까지, 초과 시 `...`), 첨부파일명이 있으면 `[첨부]`, 날짜(`YYYY.MM.DD`), 상세 링크
- 상단 `총 N개의 공지`, 없으면 `공지사항이 없습니다.`, 페이지 이동
- 코드: `www/board/notice_list.php:4-41`

#### Scenario: NTC-001-S1 시드 상태
- **GIVEN** 시드 상태이다
- **WHEN** 목록을 본다
- **THEN** `총 4개의 공지`가 표시된다
- **AND** 첫 행은 고정 공지 `가나상사 쇼핑몰 신규 회원 웰컴 쿠폰 안내`이고 나머지는 최신 등록일순(`고객센터 운영시간 변경 안내`, `배송 및 교환/반품 안내`, `11월 신규 상품 입고 안내`)이다

#### Scenario: NTC-001-S2 삭제된 공지 제외
- **GIVEN** 공지 하나가 소프트 삭제되었다
- **WHEN** 목록을 본다
- **THEN** 해당 공지는 표시·집계되지 않는다

#### Scenario: NTC-001-S3 첨부 표시
- **GIVEN** 첨부파일명이 있는 공지가 있다
- **WHEN** 목록을 본다
- **THEN** 해당 제목 뒤에 `[첨부]`가 표시된다

### Requirement: NTC-002 공지 상세와 조회수
시스템은 `GET /board/notice_view.php?id=N`에서 공지의 상세를 보여줘야 한다(SHALL).
- 없거나 삭제된 공지는 `alert('공지사항을 찾을 수 없습니다.')` 후 `/board/notice_list.php`로 이동한다.
- 조회수는 한 세션에서 같은 공지를 처음 열 때만 1 증가한다(세션의 열람 기록 기준). 화면에는 증가된 값이 표시된다.
- 표시: 제목(고정이면 `[공지]`), 게시일시(`YYYY-MM-DD HH:MM`), 글쓴이, 조회수, 내용(HTML 이스케이프, 줄바꿈 보존), 첨부파일이 있으면 `첨부파일: {원본 파일명}` 다운로드 링크
- 이전/다음 버튼: `이전`은 삭제되지 않은 공지 중 `ntc_id`가 더 작은 것 중 가장 큰 것, `다음`은 더 큰 것 중 가장 작은 것. 없으면 버튼을 숨기고 `목록` 버튼은 항상 표시한다.
- 코드: `www/board/notice_view.php:4-48`

#### Scenario: NTC-002-S1 조회수 세션당 1회
- **GIVEN** 시드의 공지 2(조회수 830)이다
- **WHEN** 같은 세션에서 두 번 연다
- **THEN** 조회수는 831이 되고 두 번째 열람에서는 증가하지 않는다

#### Scenario: NTC-002-S2 다른 세션
- **GIVEN** 다른 세션(다른 브라우저)이다
- **WHEN** 같은 공지를 연다
- **THEN** 조회수가 한 번 더 증가한다

#### Scenario: NTC-002-S3 이전/다음
- **GIVEN** 시드 상태에서 공지 2를 연다
- **WHEN** 상세를 본다
- **THEN** `이전`(공지 1)과 `다음`(공지 3) 버튼이 표시된다

#### Scenario: NTC-002-S4 없는 공지
- **GIVEN** 존재하지 않거나 삭제된 번호이다
- **WHEN** 상세를 요청한다
- **THEN** `공지사항을 찾을 수 없습니다.` 후 목록으로 이동한다

### Requirement: NTC-003 첨부파일 다운로드 조회
시스템은 `GET /board/download.php?id=N`으로 공지의 첨부파일을 내려줘야 한다(SHALL).
- 공지가 없거나 삭제되었거나 저장 파일명(`file_save`)이 비어 있으면 `alert('파일을 찾을 수 없습니다.')` 후 `/board/notice_list.php`로 이동한다.
- 파일은 `www/upload/{file_save}` 경로에서 읽으며, 없으면 `alert('파일이 존재하지 않습니다.')` 후 해당 공지 상세로 이동한다.
- 코드: `www/board/download.php:4-22`
- 관리자 화면이 저장하는 파일 위치(`www/upload/files/`)와 이 경로가 달라 관리자 등록 첨부는 내려받을 수 없는 문제는 FIX-BUG-09. 이 명세는 `www/upload/{file_save}`에 파일이 있을 때의 동작만 정의한다.

#### Scenario: NTC-003-S1 첨부 없음
- **GIVEN** `file_save`가 비어 있는 공지이다
- **WHEN** 다운로드를 요청한다
- **THEN** `파일을 찾을 수 없습니다.` 후 목록으로 이동한다

#### Scenario: NTC-003-S2 파일 유실
- **GIVEN** `file_save`는 있으나 실제 파일이 없다
- **WHEN** 다운로드를 요청한다
- **THEN** `파일이 존재하지 않습니다.` 후 해당 공지 상세로 이동한다

### Requirement: NTC-004 첨부파일 다운로드 응답
시스템은 첨부파일이 있으면 다음 헤더로 내용을 전송해야 한다(SHALL).
- 있으면 `Content-Type: application/octet-stream`, `Content-Disposition: attachment; filename="{원본 파일명을 URL 인코딩}"`, `Content-Length`를 설정해 내용을 전송한다.
- 코드: `www/board/download.php:4-22`

#### Scenario: NTC-004-S1 정상 다운로드
- **GIVEN** 공지의 `file_save='files/x.pdf'`, 원본명 `안내.pdf`이고 `www/upload/files/x.pdf`가 존재한다
- **WHEN** 다운로드를 요청한다
- **THEN** `attachment; filename="%EC%95%88%EB%82%B4.pdf"`로 파일 내용이 전송된다

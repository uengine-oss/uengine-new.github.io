# admin-dashboard-stats Specification

## Purpose
관리자 대시보드와 통계 화면이 보여주는 지표의 정의(집계 조건)를 정의한다. 모든 화면은 읽기 전용이다. (ID 접두사 `ADS`)

- 원본: `www/admin/dashboard.php`, `www/admin/stats.php`
- 관련 고칠 것: FIX-BUG-03

## Requirements

### Requirement: ADS-001 대시보드 요약 지표
시스템은 `/admin/dashboard.php`에서 다음 지표를 보여줘야 한다(SHALL).
- 상품 수: `del_yn='N'` 상품 수
- 회원 수: `del_yn='N'` 회원 수(관리자 포함)
- 주문 수: 상태가 `CANCELLED`가 아닌 주문 수
- 오늘 매출: 오늘(`DATE(ord_date)=CURDATE()`) 주문 중 `CANCELLED`가 아닌 주문의 `pay_amt − dlv_fee − add_dlv_fee` 합계 (배송비 제외, 없으면 0), `won` 형식
- 코드: `www/admin/dashboard.php:5-69`

#### Scenario: ADS-001-S1 시드 상태 지표
- **GIVEN** 시드 상태에서 관리자이다
- **WHEN** `GET /admin/dashboard.php`를 요청한다
- **THEN** 상품 수 36, 회원 수 4, 주문 수 5(취소 1건 제외)가 표시된다
- **AND** 재고 부족 상품은 `가나 마사지 볼 피라미드`(재고 5) 1건, `품절 7개`가 표시된다

#### Scenario: ADS-001-S2 오늘 매출 계산
- **GIVEN** 오늘 접수된 `PAID` 주문(결제 125,130원, 배송비 0)과 오늘 접수 후 취소된 주문이 있다
- **WHEN** 대시보드를 본다
- **THEN** 오늘 매출은 `125,130원`이다 (취소 주문 제외, 배송비 제외)

#### Scenario: ADS-001-S3 배송비 제외
- **GIVEN** 오늘 접수된 주문의 결제금액이 21,000원이고 배송비가 3,000원이다
- **WHEN** 대시보드를 본다
- **THEN** 이 주문은 오늘 매출에 18,000원으로 합산된다

### Requirement: ADS-002 통계 요약 카드와 등급별 회원
시스템은 `/admin/stats.php`에서 다음 지표를 보여줘야 한다(SHALL).
- 상단 카드: 대기 정산(자동확정) 건수(STL-001 조건의 주문 수), 품절 상품 수, 저재고 상품 수(재고 1~5). 네 번째 `전체 회원` 카드는 FIX-BUG-03 참조
- 등급별 회원 수: 탈퇴하지 않은 회원을 등급별로 집계(등급명 표시)
- 코드: `www/admin/stats.php:5-71`
- `전체 회원` 카드는 현재 항상 0으로 표시되는 결함이 있어 이 명세의 대상에서 제외한다 (FIX-BUG-03)

#### Scenario: ADS-002-S1 등급별 회원
- **GIVEN** 시드 상태이다
- **WHEN** 통계를 본다
- **THEN** 실버 2(silver, admin), 골드 1, VIP 1이 표시된다

#### Scenario: ADS-002-S2 대기 정산
- **GIVEN** 시드 상태이다
- **WHEN** 통계를 본다
- **THEN** 대기 정산 1건, 품절 7, 저재고 1이 표시된다

### Requirement: ADS-003 대시보드 최근 주문과 재고 현황
시스템은 대시보드에 최근 주문, 재고 부족 상품, 정산 배치 링크를 보여줘야 한다(SHALL).
- 최근 주문 10건: 주문번호(관리자 주문 상세 링크), 회원명, 결제금액, 상태 (`ord_date DESC, ord_id DESC`)
- 재고 부족 상품: 재고 1~5개인 미삭제 상품을 재고 오름차순으로 최대 10개. 없으면 `재고 부족 상품 없음`. 하단에 `품절 {N}개`(재고 0 이하 미삭제 상품 수)
- `정산 배치 실행` 버튼은 `/admin/settle.php`로의 링크이다(STL-005).
- 코드: `www/admin/dashboard.php:5-69`

#### Scenario: ADS-003-S1 시드 상태의 최근 주문과 재고 현황
- **GIVEN** 시드 상태에서 관리자이다
- **WHEN** `GET /admin/dashboard.php`를 요청한다
- **THEN** 최근 주문 6건이 `ord_date` 최신순으로 표시된다
- **AND** 재고 부족 상품은 `가나 마사지 볼 피라미드`(재고 5) 1건이고 `품절 7개`가 표시된다
- **AND** `정산 배치 실행` 버튼은 `/admin/settle.php`로 이동하는 링크이다

### Requirement: ADS-004 월별 매출과 통계 링크
시스템은 통계 화면에 최근 6개월 월별 매출과 관련 링크를 보여줘야 한다(SHALL).
- 월별 매출(최근 6개월): `ord_date >= 오늘 − 6개월`이고 `CANCELLED`가 아닌 주문을 `YYYY-MM`으로 묶어 최신 월부터 주문 수와 매출(`pay_amt − dlv_fee − add_dlv_fee` 합계). 없으면 `데이터 없음`
- 정산 배치 `지금 실행` 링크(`/admin/settle.php`)와 CSV 내보내기 링크(`/admin/export_orders.php`, AOR-003)
- 코드: `www/admin/stats.php:5-71`

#### Scenario: ADS-004-S1 월별 매출
- **GIVEN** 이번 달에 취소되지 않은 주문 2건(결제 125,130원+배송비 0, 19,000원+배송비 3,000원)이 있다
- **WHEN** 통계를 본다
- **THEN** 해당 월 행에 주문 수 2, 매출 `141,130원`이 표시된다

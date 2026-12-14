# 확실하지 않은 규칙과 질문 (Open Questions)

코드만으로 의도를 단정할 수 없는 규칙이다. 명세(`openspec/specs/`)에는 코드가 **실제로 하는 일**만 적었고, 아래 항목은 추측하지 않고 코드 위치와 질문으로 남겼다.
답이 정해지면 해당 명세를 갱신하거나 변경(change)으로 반영하고, 이 항목은 `결정:` 줄을 채워 닫는다.

- 형식: ID / 코드 위치 / 현재 코드가 하는 일 / 질문 / 영향받는 명세

## 주문·결제

### Q-01 주문 접수는 어떤 경로가 정답인가
- 위치: `www/checkout/index.php:54`, `www/checkout/place.php:1-95`
- 현재: 결제 화면 폼은 자기 자신(`/checkout/index.php`)으로 POST하고, 주문을 만드는 `place.php`는 어디서도 호출되지 않는다. (FIX-BUG-01)
- 질문: 결제 화면의 의도된 동작은 "검증 후 `place.php`로 접수"인가? 또는 `index.php`가 직접 접수해야 하는가? 접수 전 별도 결제(PG) 단계가 있었는가?
- 영향: checkout-and-order-placement

### Q-02 비회원 주문을 허용하는가
- 위치: `lib/cart.php:35-43,102-119`(비회원 세션 장바구니 지원), `www/checkout/index.php:5`, `www/checkout/place.php:6`(로그인 필수), `www/checkout/place.php:86-90`(회원이 없을 때 세션 장바구니를 비우는 분기, 도달 불가)
- 질문: 비회원 구매는 의도적으로 막는가(담기만 허용)? 막는다면 `place.php:86-90`의 비회원 분기는 제거 대상인가?
- 영향: shopping-cart, checkout-and-order-placement

### Q-03 첫구매 쿠폰의 정확한 자격 규칙
- 위치: `lib/price.php:75-79`(주문 이력이 하나라도 있으면 제외, 취소 포함), `lib/price.php:102-107`(쿠폰 적용 전 결제금액이 10,000원 이상), `db/02_seed.sql:87`(공지 문구: "첫 주문 시 2,000원 웰컴 쿠폰이 자동으로 적용됩니다. (결제금액 1만원 이상 시)")
- 현재: 첫 주문을 취소하면 다시는 쿠폰을 받을 수 없다. 최소 금액 기준에는 배송비가 포함되고 사용 포인트가 빠진다.
- 질문: 취소한 첫 주문은 "첫 주문"으로 쳐야 하는가? 1만원 기준은 상품금액·배송비 포함 결제금액 중 무엇인가? 쿠폰이 취소 시 복구되어야 하는가?
- 영향: pricing-and-shipping(PRC-004)

### Q-21 무료배송·포인트 한도의 기준 금액
- 위치: `lib/price.php:96-98`(무료배송은 등급할인 후 금액 ≥ 50,000), `lib/point.php:37`(포인트는 등급할인 전 상품금액의 50%까지), `www/cart/index.php:55`, `www/index.php:29`("5만원 이상 구매 시 무료배송")
- 질문: 두 기준을 각각 이 금액으로 두는 것이 의도인가(문구는 "구매"금액으로만 안내)? 
- 영향: pricing-and-shipping(PRC-002), loyalty-points(PNT-002)

### Q-09 하루 주문번호 9,999건을 넘으면
- 위치: `lib/order.php:19`(`%04d`), `db/schema.sql:69`(`ord_no VARCHAR(13)`)
- 현재: 10,000번째부터 번호가 14자가 되어 컬럼 길이를 넘는다. 엄격 모드에서는 INSERT 오류, 아니면 잘림 가능성(동작은 DB 설정에 따라 다르며 코드로는 확정 불가).
- 질문: 일일 주문 상한을 가정하는가, 자릿수를 늘려야 하는가?
- 영향: checkout-and-order-placement(CHK-004), data-reference(DAT-001)

## 회원·포인트

### Q-04 회원 등급 승급·강등 규칙
- 위치: `www/admin/members.php:10-15`(관리자 수동 변경만 있음), `www/member/join.php:36`(가입 시 `SILVER`)
- 현재: 구매액·횟수에 따른 자동 승급 코드가 없다.
- 질문: 자동 승급 규칙이 별도 운영 절차(수작업·다른 시스템)로 존재하는가? 새 시스템에서 구현해야 하는가?
- 영향: member-account, admin-member-management(AME-002), pricing-and-shipping(PRC-001)

### Q-07 구매확정 이후의 환불·적립 회수
- 위치: `lib/order.php:62-63`(취소는 `PAID`만), `lib/settle.php:28-52`, `www/admin/orders.php:33-41`
- 현재: 배송 이후(`SHIPPING`~`CONFIRMED`) 반품·환불·적립 포인트 회수 기능이 없다.
- 질문: 반품/환불은 운영에서 어떻게 처리하는가(수작업 DB 수정?)? 새 시스템 범위에 포함되는가?
- 영향: order-lifecycle, loyalty-points(PNT-004), admin-order-management

### Q-06 구매확정 시점과 적립 기준
- 위치: `www/order/confirm.php:17`(배송완료 직후 고객이 즉시 확정 가능), `lib/settle.php:36`(적립 = 결제금액에서 배송비를 뺀 금액의 1%, 쿠폰·포인트 사용분이 이미 빠진 금액)
- 질문: 7일 대기 없이 고객이 즉시 확정하는 것이 의도인가? 쿠폰·포인트 사용분을 뺀 금액에 적립하는 것이 맞는가(주문 접수 시 계산한 `save_point`가 아닌 확정 시점 재계산을 쓰는 것도 의도인가)?
- 영향: order-lifecycle(ORD-005), settlement-batch(STL-002), pricing-and-shipping(PRC-006)

### Q-11 회원 탈퇴 정책
- 위치: `www/member/withdraw.php:5-16`(본인 탈퇴: 장바구니 삭제), `www/admin/members.php:24-31`(관리자 탈퇴: 장바구니 유지), 포인트 잔액·진행 중 주문은 어느 쪽도 처리하지 않음
- 질문: 진행 중 주문(`PAID`~`DELIVERED`)이 있어도 탈퇴할 수 있어야 하는가? 남은 포인트는 소멸·보존 중 무엇인가? 두 경로의 차이(장바구니)는 의도인가? 탈퇴 이메일 가명(`out_{id}_del@none.test`)은 유지해야 하는 형식인가?
- 영향: member-account(MEM-006), admin-member-management(AME-004)

### Q-18 회원가입 입력 규칙의 범위
- 위치: `www/member/join.php:23-28`(이메일 형식, 비밀번호 6자 이상만 검사), `db/schema.sql:39`(`zipcode VARCHAR(5)`)
- 현재: 우편번호 5자리·전화 형식·비밀번호 복잡도는 검사하지 않는다(우편번호가 5자를 넘으면 DB 설정에 따라 오류/잘림 가능).
- 질문: 이를 규칙으로 계승해야 하는가, 검증을 강화해도 되는가?
- 영향: member-account(MEM-001)

### Q-22 기존 MD5 계정의 이행 방식
- 위치: `lib/auth.php:6-9`, `db/02_seed.sql:76-81`
- 질문: 해시 알고리즘을 바꿀 때 기존 회원 비밀번호를 로그인 시 재해시로 이행할지, 비밀번호 재설정을 강제할지?
- 영향: member-account, admin-access-audit (FIX-SEC-01)

## 관리자

### Q-05 관리자가 바꿀 수 있는 주문 상태 전이
- 위치: `www/admin/orders.php:29-41`
- 현재: 취소와 확정만 전용 처리가 있고 나머지는 어떤 상태로든 변경된다(FIX-BUG-05).
- 질문: 허용 전이 표(예: PAID→PREPARING→SHIPPING→DELIVERED, 취소 가능 상태)는 무엇인가? `PAID` 외 상태에서의 취소는 재고·포인트를 복구해야 하는가?
- 영향: admin-order-management(AOR-002), order-lifecycle(ORD-001)

### Q-10 관리자 작업 이력의 범위·보존
- 위치: `lib/common.php:30-41`
- 현재: `/admin/` 아래 모든 POST(인증 전 로그인 시도 포함)를 기록한다. GET(CSV 내보내기 포함)은 기록하지 않고, 보존 기간·삭제 정책이 없다. 파일 업로드 내용과 이전 값은 남기지 않는다.
- 질문: 미인증 시도 기록과 `post_data` 전문 저장(공지 본문 등)은 의도인가? CSV 내보내기도 감사 대상인가? 보존 기간은? (2019.11 감사 대응 주석: `lib/common.php:30`)
- 영향: admin-access-audit(AAU-004)

### Q-12 관리자 상품 입력값의 허용 범위
- 위치: `www/admin/products.php:16-20`
- 현재: 가격은 음수만 거절하고(0원 허용), 재고는 음수도 허용하며, 분류 코드는 존재 여부를 확인하지 않는다.
- 질문: 0원 상품·음수 재고·미등록 분류를 허용해야 하는가?
- 영향: admin-product-management(APR-002)

### Q-15 삭제된 상품의 장바구니 행
- 위치: `www/admin/products.php:51-56`, `lib/cart.php:99,105,132`
- 현재: 상품 삭제 시 장바구니 행은 남고 조회에서만 제외된다. 비회원 세션 장바구니의 개수에는 삭제 상품이 포함된다.
- 질문: 삭제 시 장바구니를 정리해야 하는가? (같은 맥락: Q-17)
- 영향: shopping-cart, admin-product-management(APR-004)

## 화면·운영

### Q-13 리뷰 작성 자격 범위
- 위치: `www/product/view.php:31-39`(구매확정 항목 중 **가장 최근 항목 하나**만 후보), `www/product/review_write.php:19-35`
- 현재: 같은 상품을 여러 번 구매하고 최근 항목을 이미 리뷰했다면 이전 항목이 미리뷰여도 폼이 나타나지 않는다(요청을 직접 보내면 검증은 항목별로 통과한다). 수정·삭제 기능이 없다.
- 질문: 구매 항목마다 1회 리뷰가 의도인가, 상품당 1회가 의도인가? 리뷰 수정·삭제 요구가 있는가?
- 영향: reviews(RVW-002, RVW-003)

### Q-14 메일 발송의 실제 요구
- 위치: `lib/mail.php:3-6`(주석: 개발/스테이징은 파일 기록, 운영 sendmail은 2021년 서버 이전 후 사용 안 함), `lib/mail.php:39-60`(본문에 이름·전화·주소 평문)
- 현재: 실제 메일은 보내지 않고 `logs/mail.log`에만 기록한다.
- 질문: 새 시스템에서 실제 발송이 필요한가? 필요하다면 발송 대상 이벤트는 주문 완료뿐인가(현재 코드는 이것뿐)? 로그 보존·개인정보 마스킹 정책은?
- 영향: order-notification-mail

### Q-08 정산 배치는 실제로 어떻게 스케줄되는가
- 위치: `cron/daily_settle.php:3-4`(주석의 `0 3 * * * php /var/www/cron/daily_settle.php >> /var/www/logs/cron.log 2>&1`), `Dockerfile`·`compose.yaml`에는 cron 설정 없음
- 현재: 스케줄은 주석에만 있고 이 저장소는 어떤 스케줄러도 설치하지 않는다. 관리자 화면의 수동 실행(`/admin/settle.php`)은 있다.
- 질문: 운영에서는 어떤 방식(호스트 crontab, 별도 컨테이너 등)으로 돌렸는가? 새 시스템은 스케줄러를 포함해야 하는가? 실패 알림·`cron.log` 보존 요구가 있는가?
- 영향: settlement-batch(STL-004)

### Q-20 시간대 설정의 책임 위치
- 위치: `lib/db.php:23`(DB 세션 `+09:00`), `docker/php/lab.ini:1`(`date.timezone=Asia/Seoul`), `cron/daily_settle.php:15`(CLI는 코드에서 설정), `lib/common.php`(웹은 코드에서 설정하지 않음)
- 현재: 웹의 PHP 시간대는 실행 환경 설정에 의존한다(주문번호 날짜, 메일 일시, CSV 파일명이 PHP 시간을 사용).
- 질문: 모든 시각을 Asia/Seoul로 고정하는 것이 요구사항인가?
- 영향: checkout-and-order-placement(CHK-004), order-notification-mail, settlement-batch

### Q-16 범위를 넘는 페이지 번호
- 위치: `www/product/list.php:54`, `lib/paging.php:15-20`
- 현재: 총 페이지보다 큰 `page`를 요청하면 목록은 비어 있고(`등록된 상품이 없습니다.`) 페이지 이동 영역만 마지막 페이지로 보정된다.
- 질문: 마지막 페이지로 보정해야 하는가, 현재처럼 빈 화면이 맞는가?
- 영향: platform-conventions(PLT-004), catalog-browsing(CAT-003)

### Q-17 비회원 장바구니 개수에 삭제 상품 포함
- 위치: `lib/cart.php:132`(회원: 삭제 상품 제외) vs `lib/cart.php:134`(비회원: 세션 항목 수 그대로)
- 질문: 두 경우의 표시 기준을 통일해야 하는가?
- 영향: shopping-cart(CRT-006)

### Q-19 루트 `download.php`의 용도
- 위치: `www/download.php:1-11`
- 현재: 사이트 어디에서도 링크되지 않고, `upload/files/` 아래 파일을 이름만으로 내려준다(FIX-SEC-08). 관리자 공지 첨부의 저장명(`upload/files/{저장명}`)과는 경로가 맞는다.
- 질문: 과거 외부에서 링크하던 주소인가(하위 호환 필요)? 아니면 제거해도 되는가?
- 영향: notice-board(NTC-003)

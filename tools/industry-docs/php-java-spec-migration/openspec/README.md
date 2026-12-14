# 가나상사 쇼핑몰 PHP 동작 명세

[튜토리얼](https://www.uengine.org/docs/php-java-spec-migration/capture-spec.html)에서 [실습용 PHP 원본](https://github.com/uengine-oss/ganashop-php-legacy)을 분석한 결과입니다. 실습 저장소의 커밋 `89e55ab`에서 엄격 검증을 마친 시점의 파일을 가져왔습니다.

- [고칠 것](legacy-baseline/FIX-LIST.md)에는 보안 문제 16건과 기능 결함 10건을 정리했습니다.
- [열린 질문](legacy-baseline/OPEN-QUESTIONS.md)에는 코드만으로 의도를 판단하기 어려운 규칙 22건을 모았습니다.

교재의 골드 회원 할인 예시는 [등급 할인과 배송비](specs/pricing-and-shipping/spec.md)의 첫 요구사항 `PRC-001`에서 확인할 수 있습니다.

## 지킬 동작

| 기능 | 요구사항 | 시나리오 |
|---|---:|---:|
| [관리자 접근 권한과 감사 기록](specs/admin-access-audit/spec.md) | 4 | 10 |
| [관리자 대시보드와 통계](specs/admin-dashboard-stats/spec.md) | 4 | 7 |
| [회원 관리](specs/admin-member-management/spec.md) | 4 | 8 |
| [공지 관리](specs/admin-notice-management/spec.md) | 5 | 7 |
| [주문 관리](specs/admin-order-management/spec.md) | 5 | 10 |
| [상품 관리](specs/admin-product-management/spec.md) | 5 | 12 |
| [상품 탐색](specs/catalog-browsing/spec.md) | 8 | 18 |
| [주문서와 주문 접수](specs/checkout-and-order-placement/spec.md) | 10 | 21 |
| [데이터 참조](specs/data-reference/spec.md) | 5 | 7 |
| [포인트](specs/loyalty-points/spec.md) | 4 | 11 |
| [회원 계정](specs/member-account/spec.md) | 7 | 18 |
| [공지 게시판](specs/notice-board/spec.md) | 4 | 10 |
| [주문 상태와 취소](specs/order-lifecycle/spec.md) | 7 | 16 |
| [주문 알림 메일](specs/order-notification-mail/spec.md) | 4 | 6 |
| [공통 동작](specs/platform-conventions/spec.md) | 8 | 15 |
| [등급 할인과 배송비](specs/pricing-and-shipping/spec.md) | 8 | 21 |
| [상품 후기](specs/reviews/spec.md) | 5 | 14 |
| [정산 배치](specs/settlement-batch/spec.md) | 6 | 13 |
| [장바구니](specs/shopping-cart/spec.md) | 7 | 16 |
| **합계 (19개 명세)** | **110** | **240** |

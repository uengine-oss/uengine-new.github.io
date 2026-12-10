# AX School PHP 공개 실습 샘플

가나상사 쇼핑몰의 상품 목록·상세·배송비 계산을 로컬에서 실행하는 읽기 전용 샘플입니다. PHP 코드와 샘플 상품 36개를 포함합니다. Docker Compose가 필요합니다.

```sh
docker compose up -d
```

- 상품 목록: http://127.0.0.1:18082/product/list.php
- 상품 상세: http://127.0.0.1:18082/product/view.php?id=1
- 제주 배송비: http://127.0.0.1:18082/api/shipping_fee.php?amount=50000&zip=63000

배송비 응답에 `dlv_fee: 0`, `add_dlv_fee: 3000`이 있는지 확인합니다. 종료할 때는 `docker compose down`을 실행합니다.

이 샘플은 PHP 8.4와 JSON 상품 데이터로 실행합니다. 교재 영상과 전환 시험에 사용한 PHP 7.4·MariaDB 전체 원본에는 회원·주문·관리자·정산 등이 포함되어 있습니다. 공개 샘플에는 해당 기능과 전체 비교 시험이 포함되지 않습니다.

[AX School 준비 장](https://www.uengine.org/docs/php-java-spec-migration/setup.html)

# 5-1. PHPUnit으로 할인 경계값 검증하기

> 12,999원과 13,000원. 상품 금액은 1원 차이인데 골드 회원 할인액은 10원 차이가 납니다. 주문을 만들지 않고 PHP 함수를 직접 불러 두 결과를 확인합니다.

## 1. 코드에서 갈림길 찾기

[5장의 주문 테스트](php-tests.html)는 주문 저장 후 할인액을 확인했습니다. 할인액이 다르면 회원 등급을 잘못 읽었는지, 계산이 틀렸는지, 저장하면서 값이 바뀌었는지 더 살펴야 합니다. 이번에는 [원본 가격 함수](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/unit/php/lib/price.php#L10-L32)만 호출해 원인을 좁힙니다.

```php
$rate = get_grade_rate($grade);
if ($rate == 0) {
    return 0;
}
return (int)(floor($prd_amt * $rate / 1000) * 10);
```

등급을 고르는 분기, 할인율이 0인 조기 반환, 10원 단위 절삭을 보고 입력을 고릅니다. 이렇게 내부 구조를 근거로 사례를 고르는 것이 **화이트박스 테스트 설계**입니다. 기대값은 [할인 명세](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/openspec/specs/pricing-and-shipping/spec.md)에서 구합니다.

| 사례 | 입력 | 할인 계산 | 기대값 |
|---|---|---|---|
| PRC-001-S1 | GOLD · 129,000원 | 3% | 3,870원 |
| D02 | GOLD · 12,999원 | 389.97원에서 10원 미만 버림 | 380원 |
| D03 | GOLD · 13,000원 | 390원 | 390원 |
| D07 | 미등록 등급 · 129,000원 | 할인율 0% | 0원 |

## 2. 같은 입력을 두 언어에서 읽기

[실습 폴더와 실행 안내](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/unit)에서 시작합니다. 기존 녹화 이후에 추가한 보충 실습입니다. 아래 요청은 직접 재현할 때 쓸 수 있습니다.

```text
unit 폴더에서 cases의 CSV와 php/PricingTest.php를 읽고 D02와 D03의 기대값을 설명해 줘.
원본과 기대값을 바꾸지 말고 sh run-php.sh를 실행해 줘.
실패하면 사례 ID, 입력, 기대값, 실제값을 비교해 줘. DB와 쇼핑몰 서버는 쓰지 마.
```

[PHPUnit 코드](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/unit/php/PricingTest.php)는 CSV 한 줄을 한 테스트로 실행합니다. [공통 사례](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/unit/cases)는 등급 할인 8건, 지역 추가배송비 20건, 포인트 적립 5건, 사용 8건입니다. 우편번호는 앞자리 0을 보존하고 금액은 정수로 읽습니다.

## 3. 결과 해석하기

PHP 7.4에서 **41건 모두 통과**했습니다. 줄 측정과 분기 측정에 같은 사례를 두 번 사용합니다. [6장](coverage.html)에서는 이 결과와 전체 앱의 줄 커버리지를 구분합니다.

직접 확인하려면 실습용 사본에서만 할인 계산의 `floor`를 `round`로 바꿔 보세요. D02는 390원이 되어 실패하고 D03은 여전히 통과할 것으로 예상됩니다. 확인 후 원래 함수로 복구합니다.

같은 41건을 [8-1장 JUnit 실습](java-unit.html)에서 다시 사용합니다.

# 8-1. JUnit으로 PHP와 같은 기대값 검증하기

> PHP에서 통과한 CSV 41행을 Java 전환본에도 적용합니다. 먼저 같은 사례 ID가 실패하는지 보고, 그다음 언어별 반환값과 계산식의 차이를 살핍니다.

## 1. 비교 기준 고정하기

[5-1장의 CSV](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/unit/cases)를 그대로 사용합니다. [실습 폴더](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/unit)에는 8장 전환본에서 가져온 [Pricing.java](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/unit/src/main/java/com/ganashop/service/Pricing.java)가 들어 있습니다. 자신의 전환본을 채점하려면 이 파일을 본인의 구현으로 교체하고 메서드 이름이 다르면 테스트 호출부를 맞춥니다.

```java
@ParameterizedTest(name = "{0}")
@CsvFileSource(files = "cases/discount.csv", numLinesToSkip = 1)
void discount(String id, long amount, String grade, long expected) {
    assertEquals(expected, Pricing.gradeDiscount(amount, grade), id);
}
```

[JUnit 전체 코드](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/unit/src/test/java/com/ganashop/service/PricingTest.java)에서 첫 열은 실패한 사례를 찾는 ID입니다. PHP와 Java가 같은 오류를 내도 검출할 수 있도록 두 구현 모두 미리 정한 기대값과 비교합니다.

## 2. 포인트 사용 조건 비교하기

| ID | 잔액 | 사용 | 상품금액 | 결과 |
|---|---:|---:|---:|---|
| U06 | 1,000 | 1,000 | 1,999원 | 50% 한도 초과 |
| U07 | 1,000 | 1,000 | 2,000원 | 허용 |

두 사례의 차이는 상품금액 1원입니다. Java 조건식 `usePoint * 2 > totPrdAmt`에서 등호를 포함하면 U07이 실패합니다. 허용을 PHP는 빈 문자열, Java는 null로 표현하므로 테스트에서만 두 값을 `OK`로 읽습니다. 오류 문구는 그대로 비교합니다.

## 3. 실행하고 남은 범위 확인하기

```text
unit 폴더에서 JDK 17로 mvn clean test를 실행해 줘. 공통 CSV는 수정하지 마.
실패한 ID가 있으면 PHP와 Java의 조건식을 대조해 줘.
target/site/jacoco/index.html에서 Pricing.java의 미실행 분기를 찾아 줘.
```

| 규칙 | PHP | Java |
|---|---:|---:|
| 등급 할인 | 8/8 | 8/8 |
| 지역 추가배송비 | 20/20 | 20/20 |
| 포인트 적립 | 5/5 | 5/5 |
| 포인트 사용 | 8/8 | 8/8 |

**두 구현에서 각각 41건이 통과**했습니다. JaCoCo로 측정한 Pricing.java 전체는 내부 레코드를 포함해 23/32줄, 36/42분기입니다. 남은 6개 분기는 주문 금액을 합산하는 `quote`에 있습니다. 다음 사례를 추가한다면 할인 후 49,999원과 50,000원에서 기본 배송비가 바뀌는지, 첫 주문 쿠폰 적용 전 금액이 9,999원과 10,000원일 때 결과가 달라지는지 확인합니다.

이 결과만으로 주문 저장과 메일 발송까지 확인할 수는 없습니다. [8장의 공통 테스트](java-spec.html) 결과와 함께 읽으세요.

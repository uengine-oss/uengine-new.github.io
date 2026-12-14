# 가나상사 가격·포인트 유닛 테스트

[PHP 실습](https://www.uengine.org/docs/php-java-spec-migration/php-unit.html) · [Java 실습](https://www.uengine.org/docs/php-java-spec-migration/java-unit.html)

이 폴더만 복사해 실행할 수 있습니다. 서버와 DB는 사용하지 않습니다. PHP는 실습 커밋 `502ad29`의 [price.php](php/lib/price.php)와 [point.php](php/lib/point.php), Java는 `7f34319`의 [Pricing.java](src/main/java/com/ganashop/service/Pricing.java)를 그대로 사용합니다. 본인 전환본을 검증할 때는 해당 파일을 본인 구현으로 교체하세요.

| 공통 입력과 기대값 | 건수 | 확인할 경계 |
|---|---:|---|
| [등급 할인](cases/discount.csv) | 8 | 10원 미만 버림, 미등록 등급 |
| [지역 추가배송비](cases/delivery.csv) | 20 | 네 구간의 시작·끝과 바로 바깥, 우편번호 정규화 |
| [포인트 적립](cases/save.csv) | 5 | 배송비 차감 뒤 0원, 99원, 100원 |
| [포인트 사용](cases/use.csv) | 8 | 잔액, 단위, 상품금액의 절반, 오류 문구 |

## 실행

저장소의 `tools/industry-docs/php-java-spec-migration/unit`에서 실행합니다.

```sh
sh run-php.sh
mvn clean test
```

- [PHPUnit](php/PricingTest.php)은 Docker, curl, shasum을 사용합니다. [스크립트](run-php.sh)가 PHPUnit 9.6.39와 Xdebug 3.1.6의 해시를 확인하고 네트워크가 차단된 PHP 7.4 컨테이너에서 같은 41건을 두 번 실행합니다. 첫 실행은 줄, 두 번째는 [분기 계측](php/branches.php)용입니다. 레거시 버전은 로컬 실습 전용입니다.
- [JUnit](src/test/java/com/ganashop/service/PricingTest.java)은 JDK 17과 Maven을 사용합니다. JaCoCo 결과는 `target/site/jacoco/index.html`에 있습니다.
- 포인트 사용 성공은 PHP의 빈 문자열과 Java의 null을 각각 OK로 바꿉니다. 그 외 결과는 CSV 값과 비교합니다. 기대값은 실행 결과로 덮어쓰지 않습니다.

## 결과 읽기

각 언어에서 41건 통과. PHP 두 파일은 41/71줄, 조건 분기 출구 43/61개를 실행했습니다. Xdebug의 각 코드 블록에서 출구가 둘 이상이면 각 출구의 실행 여부를 한 번씩 셉니다. Java는 Pricing.java 전체(내부 레코드 포함) 23/32줄, JaCoCo 분기 36/42개를 실행했습니다. 두 도구는 분기를 세는 방식과 대상 코드가 다릅니다. PHP의 DB 연동 함수와 Java의 주문 합산 등은 이 실습 범위 밖입니다.

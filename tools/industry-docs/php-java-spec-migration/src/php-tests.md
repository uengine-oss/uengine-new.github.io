# 스펙에서 공통 테스트로: 먼저 PHP에서 전부 통과

> 명세의 시나리오를 실행할 수 있는 공통 테스트로 만듭니다. 주소(`BASE_URL`)만 바꾸면 PHP와 Java에서 같은 테스트를 실행할 수 있고, 화면 · HTTP 응답 · DB · 메일 로그까지 확인합니다. 먼저 PHP에서 전부 통과시켜, 테스트에 적은 조건에서 명세와 원본 동작이 일치하는지 확인합니다.

<!-- theory -->

## 어떤 테스트를 실행하나

주문 시나리오의 중심은 **HTTP 통합 테스트**입니다. [요청 코드](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/world.js#L51-L81)는 Playwright로 폼 데이터를 PHP 주소에 보냅니다. 로그인 세션을 유지하며 응답과 DB, 메일 로그를 확인합니다. [배송비 API](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/features/pricing-and-shipping.feature#L223-L231)처럼 JSON을 검사하는 사례도 있습니다.

[화면 검사 코드](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/world.js#L83-L115)는 응답 HTML을 스크립트 없이 그려 문구를 읽거나, 실제 브라우저로 열어 경고창과 이동을 확인합니다. 주문 접수는 버튼을 거치지 않으므로 240건을 통과해도 고객이 화면에서 주문을 끝낼 수 있는지는 별도로 검증해야 합니다.

할인 계산만 떼어 확인하는 방법은 [5-1장](php-unit.html)에서 실습합니다.

## 요청

새 세션에서 요청합니다.

```text
openspec/specs의 지킬 동작 시나리오를 실행할 수 있는 공통 테스트로 만들어 줘.
Gherkin(.feature)과 Playwright(playwright-bdd)를 써서 tests/ 폴더에 두고, BASE_URL만 바꾸면
PHP와 Java에 같은 테스트를 돌릴 수 있게 해 줘. 화면과 HTTP 응답뿐 아니라 DB 상태와 메일 로그
같은 부수 효과도 확인하고, 시나리오마다 데이터를 시드 상태로 되돌려서 서로 영향을 주지 않게 해 줘.
테스트 이름에는 명세의 시나리오 ID를 붙여 줘. 고칠 것 목록(FIX-LIST)은 이번 테스트에 넣지 마.
먼저 PHP에 돌려서 전부 통과시켜 줘. 실패하면 테스트를 원본에 억지로 맞추지 말고, 명세가 틀렸는지
테스트가 틀렸는지 원본이 실제로 그렇게 동작하는지 가려서 알려 줘. 끝나면 결과를 표로 알려 주고 커밋해 줘.
```

!!! note "고칠 것을 빼는 이유"
    고칠 것(FIX-LIST)은 「지금 동작을 지킨다」는 테스트의 대상이 아닙니다. 또 4장에서 보았듯 보안 결함 확인을 공격처럼 요청하면 안전 장치에 걸릴 수 있습니다. 보안 시험은 8장에서 「막혀야 할 요청이 막히는지」 방식으로 따로 만듭니다.

## Claude가 한 일 (16분 51초)

| 시간 | 한 일 |
|---|---|
| 0:00 ~ 1:40 | 명세 19개 · 고칠 것 · 질문 · 실행 설정 · 원본 코드 · 스키마 · 시드를 모두 읽음. Java 실행 환경 확인. **DB와 메일 로그를 먼저 백업** |
| 1:40 ~ 10:20 | `tests/` 작성 — 패키지 · Playwright 설정 · 시드 복원 지원 코드 · 단계 정의 · 명세 19개와 1:1인 기능 파일 |
| 10:20 ~ 13:30 | PHP에서 실행 → 실패 원인을 하나씩 구분해 테스트의 오류는 고치고, 명세와 원본이 다른 것은 표시 |
| 13:30 | **242개 모두 기대대로**(전체 실행 21초) |
| 14:00 ~ 15:30 | (시키지 않았지만) 같은 테스트를 Java에서 실행해 봄 — Java는 고치지 않음 |
| 16:00 | README 작성, `test/spec-scenarios` 가지에 커밋, 결과 정리 |

## 만들어진 것 읽기

[GitHub에서 공통 테스트 전체와 실행 방법 보기](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/tests)

아래 골드 회원 예시를 따라가려면 [할인 명세](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/openspec/specs/pricing-and-shipping/spec.md#L18)와 [Gherkin 시나리오 원문](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/features/pricing-and-shipping.feature#L3-L9)을 비교해 보세요.

```gherkin
Scenario: PRC-001-S1 골드 3%
  Given "골드" 회원으로 로그인했다
  And 회원 2 의 장바구니에 "1x1" 가 담겨 있다
  When 주문을 접수한다
  Then DB의 "orders WHERE ord_id = 7" 행은 다음과 같다:
    | tot_prd_amt  | 129000 |
    | grade_dc_amt | 3870   |
```

- 시나리오 이름 = 명세의 시나리오 ID(`PRC-001-S1`). 실패하면 해당하는 명세 문장을 바로 찾을 수 있습니다.
- 화면이 아니라 [DB 행을 검증하는 코드](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/steps/data.js#L38)에서 할인액을 확인합니다.
- 화면에서는 주문이 안 되므로(FIX-BUG-01) [「주문을 접수한다」 단계](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/steps/actions.js#L11)에서는 [주문 요청 코드](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/world.js#L77-L81)가 `/checkout/place.php`에 직접 요청합니다.

| 위치 | 역할 |
|---|---|
| [`features/`](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/tests/features) | 명세 19개와 1:1, 시나리오 240개 |
| [`steps/`](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/tests/steps) | 로그인 · 장바구니 · 주문 접수 · DB 행 · 메일 로그 확인 단계 |
| [`support/db.js`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/db.js) | 시나리오마다 스키마와 시드를 다시 적용합니다. **원격 DB면 거부** |
| [`support/target.js`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/target.js) | 대상 서버와 메일 로그가 실제로 쌓이는 곳을 요청으로 알아냄(추측하지 않음) |
| [`support/fcgi.php`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/fcgi.php) | 정산 배치를 웹 SAPI로 실행 |
| [`support/coverage.js`](https://github.com/uengine-oss/uengine-new.github.io/blob/main/tools/industry-docs/php-java-spec-migration/tests/support/coverage.js) | 명세의 시나리오 ID가 테스트에 하나씩 있는지 확인 — **명세 커버리지**(`npm run coverage`) |

!!! warning "테스트는 DB를 지웁니다"
    시나리오마다 스키마와 시드를 다시 적용합니다. 개발용 로컬 DB에서만 돌리세요.

## 실패 원인을 어떻게 구분했나

| 원인 | 건수 | 예 |
|---|---:|---|
| 명세가 틀림 | 2 | `NTC-002` 공지를 처음 열면 **증가 전** 조회수가 보임 · `RVW-001` 리뷰가 없을 때 평점은 `0`이 아니라 `0.0` |
| 테스트가 틀림 | 9 | CSS 없이 읽어 항목명과 금액이 붙음 · 변수 치환 누락 · 행 잠금 순서로 교착 · Content-Type의 `;` 뒤 공백 비교 |

명세가 틀린 2건은 기대값을 원본에 맞추지 않고 `@spec-mismatch`(실패해야 정상)로 남긴 뒤 처리 방향을 물었습니다.

## Java에서 먼저 실행한 결과(참고)

| 결과 | 통과 235 · 명세 불일치 2 · 실패 2 · 건너뜀 3(PHP 배치 전용) |
|---|---|
| `PLT-006-S1` DB 접속 실패 | PHP는 「DB 접속 오류」 문단, Java는 500과 예외 메시지 노출 |
| `APR-005-S2` 이미지 저장 실패 | PHP는 이미지 없이 등록, Java는 등록 안 됨 |

자세한 채점은 7장에서 합니다.

## 이어서 결정을 알려 주기

```text
두 문장 모두 명세를 PHP 실제 동작에 맞게 고치고 @spec-mismatch 표시를 없애 줘.
NTC-002가 의도한 동작인지는 판단하지 말고 질문 목록에 올려 줘. 다시 PHP에 전부 돌려서
통과를 확인한 뒤, 테스트 브랜치를 main에 합쳐 줘.
```

명세는 원본이 **지금 하는 일**을 기록하는 문서이므로 명세를 수정했습니다. 해당 동작이 의도된 것인지는 사람이 답할 질문(Q-23)으로 남겼습니다. Claude는 고친 문장 때문에 요구사항이 500자를 넘어 엄격 검증에 걸리자 문장을 줄여 다시 통과시키고 `main`에 합쳤습니다(`502ad29`).

## 결과

[기능별 테스트 19개 파일에서 시나리오 240개 보기](https://github.com/uengine-oss/uengine-new.github.io/tree/main/tools/industry-docs/php-java-spec-migration/tests/features)

| 대상 | 시나리오 | 통과 |
|---|---:|---:|
| PHP | 240 | **240** |

## 확인 문제

1. 테스트가 PHP에서 실패했을 때 기대값을 바로 원본에 맞추면 무엇을 잃나요?
2. 명세 커버리지(시나리오 ID가 모두 테스트에 있음)와 6장의 코드 줄 커버리지는 무엇이 다른가요?
3. 「주문을 접수한다」 단계가 화면이 아니라 `place.php`에 직접 요청하는 이유는 무엇인가요?

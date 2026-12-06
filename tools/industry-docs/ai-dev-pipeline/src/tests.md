# 시험과 회귀: 단위 · 통합 · Playwright · 시험 카탈로그

> 시험을 세 겹(단위 · 통합 · 화면)으로 쌓고, 판단이 들어가는 로직은 사례 JSON으로 회귀 묶음을 만듭니다. 시나리오마다 `F-XX-NN` 같은 ID를 붙이고, 저장소의 시험 카탈로그에 기능마다 절 하나를 더합니다. 작은 결함도 고칠 때마다 시험과 카탈로그에 남겨, 한 번 고친 기능에 다시 문제가 생기지 않게 합니다.

## 무엇을 · 왜

에이전트는 코드를 빨리 고치는 만큼 다른 곳도 빨리 깨뜨립니다. 사람이 매번 화면을 눌러 확인할 수는 없으므로, 고칠 때마다 시험을 남기고 그 시험을 계속 돌려야 합니다. 유엔진 환경에 이 규칙이 생긴 계기는 사용자의 다음 말이었습니다.

> 「이런 간단하고 사소한 오류들 이제 많아질거니 spec 을 정리하여 회귀테스트에 잘 넣어서 관리해」

그 뒤로 결함 하나를 고칠 때마다 그 규모와 상관없이 세 가지를 **같은 change에** 넣습니다. ① 그 change의 스펙 delta에 시나리오(6장), ② 회귀 시험과 그 ID, ③ 시험 카탈로그의 절입니다. 작은 결함도 change 하나로 받기 때문에(3장) 셋이 한 브랜치, 한 PR에 함께 들어갑니다. 시험 결과의 요약(통과 수 · 새 시험 ID)은 그 change의 record.md에 적습니다.

시험은 세 겹입니다.

| 겹 | 무엇을 | 어떻게 | 예 |
|---|---|---|---|
| 단위 | 판단 로직(분류 · 계산 · 상태 전이) | DB 없이, 빠르게 | `node --test test/hitlResume.test.js` |
| 통합 | 실제 서버 + 실제 DB에서 시나리오 단계를 API로 실행하기 | 시험마다 별도 서버 | `node --test test/projectPlan.integration.test.js` |
| 화면 | 사람이 누르는 순서 그대로 | Playwright, 시험마다 별도 서버와 화면 | `npx playwright test tests/feature/hitl-resume.spec.js` |

모델의 판단이 들어간 기능은 두 번 시험합니다. 가짜 판정 서버로 결과를 고정해 모델 없이 한 번, 실제 모델로 한 번입니다. 앞의 시험은 회귀용이고, 뒤의 시험은 실제로 그 기준(예: 확신 0.8)을 넘는지 측정하는 시험입니다.

## 시험 카탈로그의 모양

저장소의 `e2e/README.md`에 「테스트 카탈로그」를 두고 기능마다 절 하나를 씁니다. 절에는 무엇이 문제였는지, 실행 명령, 요건과 시험을 연결하는 표가 들어갑니다.

````markdown
### 83. 에이전트의 질문에 답하면 멈춘 자리부터 이어 간다 (스펙 `turn-plan` 「질문에 답하면 이어 간다」)

2026-11-29 녹화 07:47: 프로젝트 방에서 에이전트의 질문에 답했더니 그 말이 계획에만 들어가고 작업이 멈췄다.
원인: 방 판정이 「계획에 넣기」이면 질문이 기다리고 있어도 턴을 끝냈다.

```bash
cd server && node --test test/hitlResume.test.js                                       # HR-U-01~11
cd server && node --test --test-concurrency=1 test/projectPlan.integration.test.js     # PP-I-26
cd e2e && npx playwright test --project=feature tests/feature/hitl-resume.spec.js      # F-HR-01
```

| 기능 요건 | 근거 | 시험 | 단계 | |
|---|---|---|---|---|
| 질문 카드의 답 단추로 답하면 같은 대화에서 멈춘 실행을 이어 간다 | 사용자 지시 11-29 | F-HR-01 · HR-I-01 | 통합 · feature | ✅ |
| 답한 말을 계획에 넣더라도 질문이 기다리고 있으면 에이전트에게 보낸다 | 녹화 07:47 | PP-I-26 | 통합 | ✅ |
| 다른 대화 · 24시간 지난 질문 · 지난 카드의 단추로는 이어 가지 않는다 | 독립 검토 | HR-I-02~09 | 통합 | ✅ |
| 운영 모델이 막힌 상황에서 실제로 도구로 묻는지 | 운영 확인 | — | 운영 로그 | ◐ |
````

| 칸 | 적는 것 |
|---|---|
| 기능 요건 | 관찰할 수 있는 동작 한 줄(스펙의 시나리오와 같은 말) |
| 근거 | 녹화 시각, 사용자 지시, 독립 검토 — 이 요건이 생긴 이유 |
| 시험 | 시험 ID. 단위는 `HR-U-NN`, 통합은 `HR-I-NN`, 화면은 `F-HR-NN`처럼 겹을 구분합니다 |
| 마지막 칸 | ✅ 덮음 · ◐ 일부 · ✗ 공백 |

✗는 지우지 않습니다. 그 줄이 카탈로그 끝의 「남은 공백」이 되고, 다음 작업의 할 일 목록이 됩니다. 카탈로그 끝의 「단계별 시험 수」 표(파일 수 · 시험 수)도 절을 더할 때마다 고칩니다.

## 사례 JSON: 데이터만 더해 늘리는 회귀

정책 판정이나 금액 계산처럼 입력에 따라 결정이 바뀌는 로직은 사례 파일 하나와 그 파일을 읽는 시험 하나로 회귀 묶음을 만듭니다.

```json
[
 {"name": "결제 10만 원 (경계)", "kind": "payment", "facts": {"amount": 100000}, "expect": "allow"},
 {"name": "결제 10.5만 원 (허용 오차 안)", "kind": "payment", "facts": {"amount": 105000}, "expect": "allow_audit"},
 {"name": "결제 11만 원 (허용 오차 끝)", "kind": "payment", "facts": {"amount": 110000}, "expect": "allow_audit"},
 {"name": "결제 11.1만 원 (바로 위)", "kind": "payment", "facts": {"amount": 111000}, "expect": "require_approval", "approver": "팀장"},
 {"name": "정책이 없는 행위", "kind": "unknown", "facts": {}, "expect": "allow"}
]
```

```js
// policy-regression.test.js — 깨끗한 테넌트에 카탈로그만 시드하고 사례마다 test() 하나
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import CASES from './policy-cases.json' with { type: 'json' }

const TENANT = 'policy-regression'
after(async () => { await cleanup(TENANT) })                     // 회귀용 테넌트는 끝나면 지운다
test('카탈로그를 시드한다', async () => {
  await seedCatalog(TENANT)
  assert.equal((await policiesOf(TENANT)).length, CATALOG.length) // 숫자로 박지 않는다
})
for (const c of CASES) test(c.name, async () => {
  const r = await evaluate({ tenant: TENANT, kind: c.kind, facts: c.facts })
  assert.equal(r.decision, c.expect, `${c.name}: ${JSON.stringify(r.matched)}`)
})
```

- 경계값은 네 개를 넣습니다. 경계, 허용 오차 안, 허용 오차 끝, 바로 위입니다. "해당 정책이 없는 경우"도 하나 넣습니다.
- 사례 수나 카탈로그 수를 고정된 숫자로 적지 않습니다. 카탈로그를 하나 더하면 관련 없는 시험이 실패합니다.
- 회귀용 테넌트를 따로 쓰고 끝나면 지웁니다. 시연용 데이터는 시연 중에 바뀔 수 있어서, 그 데이터를 읽는 시험의 결과도 달라집니다.
- 사람이 시나리오를 보다가 새 질문을 하면("중간에 요금제를 바꾸면?") 답과 함께 사례 한 줄을 바로 더합니다.

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="block">**고치기 전에 실패하는 시험부터 씁니다.** 결함을 재현하는 시험이 먼저 실패해야 고친 뒤에 통과한 결과가 의미를 갖습니다. PR #146에서는 `PP-I-26`의 "고치기 전 실패 · 고친 뒤 통과"를 PR 본문에 그대로 적었습니다.

```text
이 결함을 재현하는 통합 시험을 먼저 써서, 고치기 전에 실패하는 출력을 보여 줘. 그다음 고치고
같은 시험이 통과하는 출력을 보여 줘. 시험 이름은 시나리오 문장으로.
```
</li>
<li markdown="block">**통합 시험은 시나리오 문장으로 단계를 나눕니다.** `step('관리자가 한도를 올린다', …)`처럼 이름을 쓰고, 실패하면 그 단계의 응답 본문을 출력하게 합니다. 실제 모델을 호출하는 단계는 답이 매번 다르므로 응답의 내용이 아니라 **구조**(카드 종류, 상태 전이, 기록된 행)로 단언합니다. 퍼센트처럼 정확한 수치가 필요하면 그 단계만 가짜 모델로 돌립니다.
</li>
<li markdown="block">**화면 회귀를 Playwright로 만듭니다.** 시나리오마다 ID를 붙입니다.

```js
// e2e/tests/feature/hitl-resume.spec.js
test('F-HR-01 질문 카드의 답 단추로 답하면 멈춘 자리부터 이어 간다', async ({ page }) => {
  const stack = await startStack()          // 이 시험만 쓰는 서버와 화면을 빈 포트에 띄운다
  // … 질문 카드가 보일 때까지 → 답 단추 → 같은 대화에서 이어진 답이 보인다
  await page.screenshot({ path: 'results/F-HR-01-390-dark.png' })
  await stack.stop()                        // 끝나면 지운다
})
```

시험마다 별도 서버와 화면을 띄우면 다른 시험이나 다른 갈래의 실행 환경과 섞이지 않습니다. 오래 걸리는 시험과 녹화는 공용 잠금을 걸어 하나씩 돌립니다. 화면 사진은 휴대폰 폭(390, 밝은 · 어두운 테마)과 PC 폭으로 남기고, **사람이 아니라 주 세션이 직접 열어 봅니다.** 시험이 통과해도 글자가 잘리거나 화면이 비어 있을 수 있기 때문입니다.
</li>
<li markdown="block">**카탈로그에 절을 더합니다.** 위 형식대로 절 하나를 쓰고 「단계별 시험 수」 표를 고칩니다. 여러 PR이 같은 카탈로그에 절을 더하면 병합할 때 표가 줄 단위로 섞일 수 있으니, 병합 뒤에 각 절을 한 번 읽고 온전한지 확인합니다.
</li>
<li markdown="block">**시험 출력을 증거로 남깁니다.** 출력은 바로 파일로 남겨 6장의 스펙 증거 폴더에 두고, 통과 수는 change의 record.md 「시험」 절에 적습니다.

```bash
cd server && node --test test/hitlResume.test.js 2>&1 | tee ../openspec/specs/turn-plan/e2e/results/hitl-resume.txt
```
</li>
<li markdown="block">**돌리는 범위를 정합니다.** 전체 시험을 병렬로 돌리면 오래 걸리는 시험 하나 때문에 전체가 멈출 수 있습니다. 이번 기능의 시험과 인접한 시험 묶음만 이름을 지정해 돌리고, 전체 시험이 필요하면 하나씩(`--test-concurrency=1`) 백그라운드에서 돌린 뒤 결과 파일의 `# pass` · `# fail` 줄로 판단합니다.
</li>
</ol>

## 보고하는 법

- 통과 수를 숫자로 적습니다. "대부분 통과"라고 쓰지 않습니다.
- 실패가 있으면 출력을 그대로 붙입니다.
- 원래 있던 실패와 이번에 생긴 실패를 구분합니다. PR #142는 "통합 1건은 시험 환경의 모델 키 만료로 기존과 같은 실패"라고 밝혔습니다.
- 시험하지 않은 것도 적습니다. 예: "실제 Google Drive에서는 시험하지 않았습니다."

## 확인 문제

<details class="answer" markdown="1">
<summary>사례 수나 카탈로그 수를 시험에 고정된 숫자로 적지 않는 이유는 무엇인가요?</summary>

정책이나 사례를 하나 더할 때마다 관련 없는 시험이 실패하기 때문입니다. 숫자 대신 카탈로그 배열의 길이와 비교하면, 데이터를 늘려도 시험은 그대로 둔 채 사례만 더할 수 있습니다.
</details>

<details class="answer" markdown="1">
<summary>실제 모델을 호출하는 시험에서 답의 내용 대신 구조로 단언하는 이유는 무엇인가요?</summary>

모델이 쓰는 문장은 실행할 때마다 다르기 때문입니다. 카드의 종류, 상태 변화 여부, 기록 유무처럼 기능이 보장해야 하는 구조로 단언하면 시험 결과가 흔들리지 않습니다. 정확한 수치가 필요한 단계만 가짜 모델로 고정합니다.
</details>

<details class="answer" markdown="1">
<summary>카탈로그에서 ✗ 줄을 지우지 않고 남기는 이유는 무엇인가요?</summary>

아직 시험하지 못한 요건을 숨기지 않기 위해서입니다. ✗ 줄은 「남은 공백」 절에 모여 다음 작업의 할 일 목록이 되고, 검토자와 운영 담당자가 무엇이 확인되지 않았는지 알 수 있습니다.
</details>

다음 [6장](spec.html)에서는 같은 시나리오를 change의 스펙 delta로 옮기고, 설계를 design.md에 남깁니다.

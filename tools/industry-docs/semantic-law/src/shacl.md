# SHACL 검증

> 5장에서 OWL이 잡지 못한 「조는 소속 법령이 정확히 하나」 같은 규칙을 SHACL 셰이프로 적어, 닫힌 세계에서 검사합니다. 적재한 데이터 전체와 일부러 틀린 자료를 검증해 위반 보고서를 읽고, Fuseki의 SHACL 서비스와 pySHACL을 견줍니다.

!!! tip "이 장의 산출물"
    `shapes/law-shapes.ttl`(셰이프) · `shapes/README.md` · `tests/bad-*.ttl`(일부러 틀린 자료) · 위반 보고서(`sh:ValidationReport`) · Fuseki의 `/law/shacl` 엔드포인트

## 무엇을 · 왜

OWL과 SHACL은 둘 다 「조는 소속 법령이 하나」라는 규칙을 표현할 수 있지만 하는 일은 다릅니다.

| | OWL | SHACL |
|---|---|---|
| 가정 | 열린 세계 — 적히지 않은 것은 「모른다」 | 닫힌 세계 — 지금 데이터만 본다 |
| 규칙을 어긴 데이터를 만나면 | 규칙이 참이 되도록 **새 사실을 추론**(빈 노드 법령, `sameAs`) | 데이터를 고치지 않고 **위반 보고서**를 냄 |
| 쓰는 곳 | 숨은 사실 끌어내기(5장) | 데이터가 약속을 지키는지 검사, 쓰기 전 문지기(8장) |

5장의 열린 세계 시험이 보여 준 대로, 「없으면 위반」 「둘이면 위반」은 OWL로 잡을 수 없습니다. SHACL은 W3C 권고안(2017)으로, 셰이프(shape)라는 단위로 「이 대상은 이런 모양이어야 한다」는 규칙을 표현합니다.

## 따라 하기 ① 셰이프를 쓰고 데이터 전체를 검증하기

<ol class="steps" markdown="1">
<li markdown="block">**새 세션에서 SHACL 검증을 시킵니다.**

```text
이번엔 SHACL 로 검증하자. 5장에서 OWL 로는 잡히지 않던 규칙을 SHACL 로 적으면 잡히는지 보고 싶어.
1. shapes/law-shapes.ttl 을 만들어. 최소한 이 규칙들:
   - 조는 소속 법령이 정확히 하나(5장의 열린 세계 시험과 같은 규칙)
   - 항 · 호 · 목은 반드시 상위 조문 아래에 있다
   - law:implements · law:penalizes 의 대상은 실제로 있는 조문(타입이 있는 조문)이어야 한다
   - 현행 조문은 본문 글이나 하위 조문 중 하나는 있어야 한다
2. 지금 적재한 데이터 전체를 검증해서 위반이 있으면 몇 건인지, 어떤 모양인지 보여 줘(진짜 데이터 문제인지 shape 문제인지 가려서).
3. 일부러 틀린 데이터 tests/bad-*.ttl(5장 open-world 시험 데이터 포함)을 만들어 위반 보고서(sh:ValidationReport)가 무엇을 잡는지 그대로 보여 줘.
4. 검증은 Fuseki 의 SHACL 서비스와 pySHACL 중 되는 것으로 하고, 둘 다 되면 결과가 같은지도.
shapes/README.md 에 정리하고 커밋해.
비밀번호가 든 파일(.env, shiro.ini 같은 설정 파일)은 화면에 출력하지 마.
```

마지막 줄은 꼭 넣습니다. 교재 준비 회차에서는 Claude가 Fuseki 인증 설정을 확인하려고 `shiro.ini`를 출력하면서 관리자 비밀번호가 화면과 기록에 그대로 드러났습니다. 이 이미지에서는 비밀번호를 그 파일에 평문으로 저장합니다. 이 회차에서는 Claude가 「비밀번호가 든 파일은 출력하거나 커밋하지 않았다」고 확인했습니다.
</li>
<li markdown="block">**셰이프를 검토합니다.** 이 프롬프트를 실행하는 데 **8분 43초**가 걸렸습니다(커밋 `9a7844c`). 다음은 Claude가 만든 규칙입니다.

| 규칙 | 셰이프 | 대상(개수) | 제약 |
|---|---|---|---|
| 1. 조는 소속 법령이 정확히 하나 | `lsh:Article` | 기준 판본의 조(695) | `eli:is_part_of` 정확히 1개, 값은 법령 노드 |
| 1. (시점 판본) | `lsh:VersionArticle` | `dcterms:replaces`가 있는 조(3) | `eli:is_part_of` 0개, 대신하는 조가 정확히 1개 |
| 2. 항 · 호 · 목은 상위 조문 아래 | `lsh:Paragraph` 등 | 항 1,571 · 호 2,694 · 목 539 | 부모가 정확히 1개, 실제로 있는 조문, 단계가 맞아야(목 ⊂ 호 ⊂ 조 · 항) |
| 3. 위임 · 처벌의 대상은 실제로 있는 조문 | `lsh:Reference` | 관계의 주어(1,317) | 값이 모두 「실제로 있는 조문」 |
| 4. 현행 조문은 글이나 하위 조문이 있다 | `lsh:CurrentProvision` | 삭제되지 않은 조문(5,310) | `law:text`나 `eli:has_part` 중 하나 이상(`sh:or`), 빈 글 안 됨 |

`law:implements`는 3장 설계에서 `eli:based_on`과 `law:delegatesPowerUnder`로 옮겨 데이터에는 없지만, 누군가 사용하면 검증할 수 있도록 대상에 넣어 두었다고 밝혔습니다.

**대상을 고르는 방법**이 이 장의 숨은 함정입니다. Claude는 `rdf:type`이 아니라 `eli:type_subdivision`의 값을 기준으로 대상을 골랐습니다(SPARQL 타깃). 5장에서 만든 OWL 클래스를 `sh:targetClass`로 쓰면, 5장 시험 자료의 조에는 `rdf:type`이 없어서 **대상이 0개가 되고 그대로 통과**합니다. 두 엔진에서 모두 같은 결과가 나왔습니다. **SHACL도 대상을 고를 때는 추론하지 않습니다.**
</li>
<li markdown="block">**데이터 전체의 결과를 가려 읽습니다.** 72,543 트리플(RDF 1.2 triple term은 rdflib가 읽지 못해 뺌)을 검증했습니다.

- 요청한 규칙을 글자 그대로 옮긴 첫 셰이프: **위반 3건.** 셋 다 시점 판본의 조(폐기물관리법 제68조 · 제13조의2, 시행규칙 제10조)였습니다. 이 조들은 3장 설계에서 일부러 법령에 연결하지 않고 대신하는 조를 가리키게 했으므로, Claude는 **데이터가 아니라 셰이프 문제**로 판정했습니다.
- 고친 셰이프: **위반 0건.** 기준 판본의 조와 시점 판본의 조를 나눠 적었습니다. 규칙을 느슨하게 한 것은 아니므로, 이제 시점 판본의 조를 법령에 연결하면 위반이 됩니다.
- 검사 대상이 없어서 「0건」이 나온 것은 아니라는 점도 함께 보여 주었습니다. 기준 판본 조 695개, 항 · 호 · 목 4,804개, 관계 주어 1,317개, 현행 조문 5,310개를 검사했습니다.
</li>
</ol>

## 따라 하기 ② 일부러 틀린 자료 넣기

<ol class="steps" markdown="1">
<li markdown="block">**5장의 열린 세계 시험 자료를 SHACL에 넣은 결과를 봅니다.** OWL은 소속 법령이 없는 조에 이름을 알 수 없는 법령을 만들어 연결하고, 소속 법령이 둘인 조에는 두 법령이 같다는 결론을 내렸습니다. SHACL은 데이터를 고치지 않고 그대로 위반으로 보고합니다.

```turtle
[] a sh:ValidationReport ;
    sh:conforms false ;
    sh:result [ sh:focusNode ex:art_twin ;
            sh:resultMessage "조의 소속 법령(eli:is_part_of)이 정확히 하나의 법령 노드가 아니다"@ko ;
            sh:sourceConstraintComponent sh:MaxCountConstraintComponent ; … ] ,
        [ sh:focusNode ex:art_orphan ;
            sh:resultMessage "조의 소속 법령(eli:is_part_of)이 정확히 하나의 법령 노드가 아니다"@ko ;
            sh:sourceConstraintComponent sh:MinCountConstraintComponent ; … ] , … .
```

소속 법령이 없는 조는 최소 개수(`MinCount`) 위반, 둘인 조는 최대 개수(`MaxCount`) 위반입니다. 5장에서 OWL은 `differentFrom`을 더해야 모순을 드러냈지만, SHACL은 바로 위반을 잡았습니다. 나머지 3건은 규칙 4 위반입니다. 5장 시험 자료에는 본문 글이 없어 정상인 조까지 위반으로 잡혔습니다.

| 5장 시험 자료 | OWL 추론기 | SHACL |
|---|---|---|
| 소속 법령이 없는 조 | 오류 없음, 빈 노드 법령을 지어 붙임(Jena Full) | `MinCount` 위반 |
| 소속 법령이 둘인 조 | 오류 없음, 두 법령이 같다고 결론(owlrl) | `MaxCount` 위반 |
</li>
<li markdown="block">**규칙마다 틀린 자료를 봅니다.** 다음은 Claude가 만든 `tests/bad-*.ttl`과 검증에서 잡힌 위반 수입니다. 원래 들어 있던 정상 노드는 모두 통과했습니다.

| 파일 | 위반 | 내용 |
|---|---|---|
| `bad-open-world`(5장 자료 그대로) | 5 | 위의 `MinCount` · `MaxCount` 두 건과 규칙 4 세 건 |
| `bad-article` | 4 | 조 아래 매단 조, 시점 판본의 잘못된 모양 |
| `bad-structure` | 5 | 부모 없는 항, 법령에 바로 매단 항, 목 아래 호, 부모가 둘인 목, 없는 조문 아래 목 |
| `bad-references` | 6 | 없는 조문 · 법령 노드를 처벌, 타입 없는 노드에 위임, 말뭉치 밖 조 등 |
| `bad-current` | 3 | 글도 하위 조문도 없는 조, 빈 글, 빈 항 |
</li>
</ol>

## 따라 하기 ③ 두 엔진 견주기

Fuseki의 SHACL 서비스는 처음에는 켜져 있지 않습니다(`/law/shacl` → 405). Claude는 본 서버를 건드리지 않으려고 같은 이미지로 임시 컨테이너를 띄워 검증한 뒤 삭제했습니다. 본 서버에서 켜는 방법(설정 파일의 서비스에 `fuseki:endpoint [ fuseki:operation fuseki:shacl ; fuseki:name "shacl" ]`을 더하고 다시 시작)은 README에 적었습니다.

| | pySHACL 0.40.2 | Fuseki 6.4.0(Jena SHACL) |
|---|---|---|
| 결과 | 입력 6개 모두 Fuseki와 같음 | 입력 6개 모두 pySHACL과 같음 |
| SPARQL 타깃 | `advanced=True`일 때만 읽음 | 그대로 읽음 |
| `sh:detail`(실패한 까닭) | 붙임 — 「왜 실제로 있는 조문이 아닌가」 | 붙이지 않음 |
| 72,543 트리플 검증 | 4.1초(rdflib 파싱 포함) | 0.6초 |

처음에는 Claude의 비교 스크립트가 `sh:detail` 안의 결과까지 세어 「다르다」는 결과가 나왔습니다. 이후 최상위 결과만 비교하도록 고쳤습니다. 사람이 데이터를 고칠 때는 위반 이유를 알려 주는 pySHACL 보고서가 더 친절하고, 검증 속도는 Fuseki가 더 빠릅니다.

!!! warning "막히면"
    - **`/law/shacl`이 405** — Fuseki에서 SHACL 서비스는 기본으로 켜져 있지 않습니다. 설정 파일에 SHACL 엔드포인트를 더하고 다시 시작하게 하거나, 이 회차처럼 임시 서버에서 검증하게 합니다.
    - **틀린 자료인데 `Conforms: True`** — ① `sh:targetClass`의 클래스가 데이터에 `rdf:type`으로 적혀 있지 않으면 대상이 0개가 되어 통과합니다(SHACL은 대상을 고를 때 추론하지 않음). ② pySHACL은 `advanced=True`(명령줄 `-a`) 없이 돌리면 SPARQL 타깃을 경고 없이 건너뜁니다. 「검사한 대상 수」도 함께 보여 달라고 요청합니다.
    - **한 graph만 검증했더니 위반이 수천 건** — 관계의 대상이 다른 graph에 있으면 「없는 조문」으로 보입니다. 모든 graph를 합쳐(Union default graph) 검증하게 합니다(준비 회차에서 `graph/links`만 검증해 3,098건이 나왔습니다).
    - **Claude가 설정 파일을 출력해 비밀번호가 화면에 나왔다** — 프롬프트에 「비밀번호가 든 파일은 출력하지 마」를 넣습니다. 이미 나왔다면 비밀번호를 바꿉니다.

## 이 교재를 찍은 환경

- 영상: 2026년 12월 19일, Claude Code 2.1.341 · Opus 5.5(노력 수준 medium) · 자동 모드, 새 세션. 녹화 회차 8분 43초 · API 요금 환산 $2.61. 비교용 임시 Fuseki는 3043번 포트에 띄웠다가 삭제했습니다.
- 교재 준비 회차(헤드리스): 16분 48초 · $2.94. 그 회차에서는 본 서버의 설정을 고쳐 SHACL 엔드포인트를 켰습니다(다시 시작 두 번). 데이터 전체에서 Violation 0 · Warning 1(폐기물관리법 시행규칙 제19조가 받는 법 조항이 원문에서 「삭제」된 것 — 원문 문제라 Warning으로 둠)이 나왔으며, 전체 데이터 검증에는 Fuseki 0.6~7.7초 · pySHACL 34~168초가 걸렸습니다. 셰이프가 다르므로 이 회차의 위반 수와 직접 비교할 수는 없습니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>1. 5장에서 OWL로 적은 「조는 소속 법령이 정확히 하나」가 SHACL에서는 위반으로 잡힌 까닭은 무엇인가요?</summary>

SHACL은 닫힌 세계에서 지금 데이터만 보고 개수를 셉니다. 소속 법령 트리플이 0개면 최소 개수 위반, 2개면 최대 개수 위반입니다. OWL은 열린 세계를 가정하므로 0개면 「모른다」고 보고, 2개면 두 이름이 같은 법령을 가리킨다고 결론을 내려 위반으로 보고하지 않습니다. 또 SHACL은 데이터를 고치지 않고 보고서만 냅니다.
</details>

<details class="answer" markdown="1">
<summary>2. 첫 셰이프에서 나온 위반 3건을 「데이터 문제가 아니라 셰이프 문제」로 판정한 까닭은 무엇인가요?</summary>

세 건 모두 3장 설계에서 일부러 법령에 연결하지 않은 시점 판본의 조였습니다. 규칙에 설계 의도가 반영되지 않았으므로, 기준 판본 조와 시점 판본 조의 규칙을 나눠 적었습니다. 규칙을 느슨하게 한 것은 아니므로 시점 판본 조를 법령에 연결하면 이제 위반이 됩니다.
</details>

<details class="answer" markdown="1">
<summary>3. 틀린 자료를 넣었는데 `sh:conforms true`가 나오는 경우 두 가지는 무엇인가요?</summary>

첫째, `sh:targetClass`로 고른 클래스가 데이터에 `rdf:type`으로 적혀 있지 않아 대상이 0개인 경우입니다. SHACL은 대상을 고를 때 추론하지 않습니다. 둘째, pySHACL을 `advanced=True` 없이 돌려 SPARQL 타깃을 건너뛴 경우입니다. 그래서 「몇 개를 검사했는지」를 함께 확인해야 합니다.
</details>

# 법령을 RDF로 옮기기

> 프롬프트 두 개로 법령 9종을 RDF로 옮깁니다. 먼저 코드 없이 설계 문서만 쓰게 해서 IRI · 어휘(ELI · SKOS · PROV-O) · named graph · 골든 퀘스천 경로를 정하고, 그 설계대로 변환 코드를 만들어 Fuseki에 올린 뒤 원문과 글자 단위로 대조합니다.

!!! tip "이 장의 산출물"
    `ontology/DESIGN.md`(설계 문서) · `ontology/law.ttl`(우리 어휘) · `to_rdf.py`(변환) · `out/law.trig`(결과, git 제외) · Fuseki `law` 데이터셋의 named graph들

## 무엇을 · 왜

출발 자료 `data/*.json`은 앞 교재에서 PDF를 조 · 항 · 호 · 목으로 파싱한 결과입니다. 이 자료를 트리플로 옮기려면 먼저 네 가지를 정해야 합니다.

| 정할 것 | 묻는 질문 | 이 장에서 쓰는 표준 |
|---|---|---|
| 이름(IRI) | 조문 하나를 어떤 주소로 부를까. 개정되면 바뀌나 | ELI(유럽연합 법령 식별자) · Akoma Ntoso의 이름 규칙 |
| 어휘 | 「법령」「조문」「인용」「위임」을 어떤 IRI로 적을까 | ELI 온톨로지, 모자란 것만 우리 어휘 `law:` |
| 용어 | 정의 조항의 「제조소등」「관계인」을 어떻게 담을까 | SKOS |
| 출처 · 판본 | 어느 PDF에서 언제 어떤 프로그램으로 만들었나, 시행예정 조문은 | PROV-O, named graph |

한 번에 「변환해 줘」라고 하지 않고 **설계 문서를 먼저** 쓰게 하는 까닭은 IRI와 어휘를 한 번 정하면 질의 · 추론 · 검증이 모두 이를 바탕으로 이루어지기 때문입니다. 설계 문서를 사람이 읽고 고친 뒤에 코드를 만들면 되돌릴 일이 줄어듭니다.

## 따라 하기 ① 설계 문서부터

<ol class="steps" markdown="1">
<li markdown="block">**새 세션에서 설계만 시킵니다.** 2장에서 쓰던 Claude Code를 닫고(`/exit`) 같은 폴더에서 `claude`를 다시 엽니다. 장마다 새 세션으로 시작하면 앞 장의 긴 대화가 문맥에 남지 않습니다.

```text
이제 법령을 RDF 로 옮길 설계를 하자. 출발 자료는 data/*.json(앞 교재에서 PDF 를 조·항·호·목으로 파싱한 결과)과 extract.py(조문 인용 · 위임 · 벌칙 관계를 뽑는 코드), data/extract/(LLM 으로 뽑은 의무 관계)야. 골든 퀘스천은 golden-questions.md 에 있어.
아직 변환 코드는 만들지 말고, 먼저 data/*.json 과 extract.py 를 읽어서 아래를 정한 설계 문서 ontology/DESIGN.md 를 써 줘.
1. IRI 설계: 법령 · 조 · 항 · 호 · 목 각각의 IRI 모양. ELI(European Legislation Identifier)와 Akoma Ntoso 의 이름 붙이는 법을 참고하되 단순하게. 국가법령정보센터의 법령ID 를 IRI 에 넣을 수 있는지 확인해서 정하고, 그 법령의 국가법령정보센터 쪽 주소는 rdfs:seeAlso 로 걸어.
2. 어휘: 법령 구조는 ELI 온톨로지(eli:LegalResource, eli:LegalResourceSubdivision, eli:is_part_of, eli:has_part, eli:cites 등)를 쓰고, 모자란 것만 우리 어휘(law:)로 최소한 만들어. 하위법령 조문이 「법 제N조에 따라」로 상위 조항을 받는 위임 관계와, 벌칙 · 과태료 호가 위반 조항을 가리키는 관계도 속성으로.
3. 정의 조항(제2조의 「"…"이라 함은」, 「이하 "…"라 한다」 약칭)의 용어는 SKOS 개념(prefLabel · altLabel · definition)으로. 용어 사이 상하 관계(예: 제조소등 ⊃ 제조소 · 저장소 · 취급소)가 조문에 있으면 skos:broader 로.
4. 출처는 PROV-O 로(어느 PDF 에서, 언제, 어떤 프로그램으로 만들었는지).
5. 같은 조 번호가 두 번 나오는 시행예정 판본(effectiveFrom 이 있는 것)은 named graph 로 나눠. 나머지 현행 데이터는 어느 graph 에 두는지도.
6. 골든 퀘스천 1~5 마다 이 설계로 SPARQL 이 어떤 경로를 타는지 한두 줄씩.
설계 문서에는 Turtle 예시(법 제15조제2항 하나를 끝까지)도 넣어 줘.
```
</li>
<li markdown="block">**Claude가 한 일을 봅니다.** 이 회차에서 Claude는 자료를 훑은 뒤 국가법령정보센터를 직접 열어 확인하고 설계 문서를 썼습니다. 이어서 문서 안의 예시와 질의를 Fuseki 컨테이너의 Jena로 실제로 실행해 봤습니다.

1. **자료 세기** — 조 698 · 항 1,571 · 호 2,694 · 목 539, 모두 5,502개 조문이고 그중 114개가 시행예정 판본입니다. `extract.py`가 뽑는 관계는 인용 2,432 · 위임 1,282 · 벌칙 332 · 용어 214 · 언급 6,653개입니다.
2. **법령ID 확인** — `data/*.json`과 PDF에는 법령ID가 없습니다. Claude는 9개 법령 모두 국가법령정보센터 화면에 숨어 있는 법령ID(`lsId`) · 법령일련번호(`lsiSeq`) · 공포번호 · 공포일을 읽었습니다. 공포번호와 공포일이 우리 JSON과 일치하는 것을 보고 **같은 판본**임을 확인했습니다.
3. **예시 검증** — 문서의 TriG 예시는 Jena `riot --validate`로 문법을 확인했고(181 quads), 골든 퀘스천 질의 5개는 임시 TDB2에 예시와 최소 데이터를 넣어 실제로 돌려 기대한 답이 나오는지 본 뒤 지웠습니다. 데이터셋 `law`는 비어 있는 그대로입니다.

이 프롬프트를 실행한 화면의 시계에는 「2시간 0분」이 표시되었습니다. 그러나 세션 기록을 보면 그중 약 1시간 36분은 API 요청 여섯 번이 각각 12~17분씩 응답 없이 멈췄다가 재전송되는 데 걸린 시간입니다. 나머지 약 24분이 실제 작업 시간입니다(준비 회차 헤드리스 실행은 9분 43초). 녹화 영상에서는 멈춘 구간을 빨리 감았습니다.
</li>
<li markdown="block">**설계 문서를 읽고 검토합니다.** 직접 고치지 말고, 읽다가 바꾸고 싶은 곳이 있으면 말로 수정을 요청합니다. 이 회차의 핵심 결정은 다음과 같습니다.

**IRI** — 법령ID를 넣습니다. 법령 이름에는 띄어쓰기가 있고 제명도 바뀝니다. 공포번호와 `lsiSeq`는 개정할 때마다 바뀌지만, 법령ID는 개정해도 그대로이기 때문입니다. 조문 단계는 Akoma Ntoso의 eId처럼 `__`로 잇습니다.

```text
기준 IRI   https://semantic-law.example/           (.example 은 예약 도메인 — 공개할 때 바꿀 자리표시)
법령       …/eli/kr/ls/009502                         위험물안전관리법
조         …/eli/kr/ls/009502/art_15                  제15조 (제13조의2 → art_13-2)
항         …/eli/kr/ls/009502/art_15__para_2          제15조제2항
호         …/eli/kr/ls/009502/art_39__para_1__subpara_7-2
목         …/eli/kr/ls/009732/art_10__subpara_1-2__item_a   (가목 → item_a)
시점 판본  …/eli/kr/ls/001771/2027-07-08/art_13-2__para_2
```

국가법령정보센터 주소는 판본이 고정되는 `lsInfoP.do?lsiSeq=259933`을 `rdfs:seeAlso`로 연결합니다. `owl:sameAs`를 쓰지 않는 까닭은 그 주소가 사람이 보는 화면을 가리키며 IRI와 「같은 것」이 아니기 때문입니다.

**어휘** — 법령 구조는 ELI 1.5를 씁니다. 하위법령이 「법 제N조에 따라」로 상위 조항을 받는 위임은 `eli:based_on`으로 적습니다(ELI의 `eli:implements`는 폐기 예정이라 쓰지 않음). 권한 위임은 둘로 나눴습니다. 시행령 제21조가 「법 제30조제1항에 따라」로 가리키는 것은 **수권 근거**라 `eli:based_on`이고, 각 호가 「법 제18조제2항에 따른 … 수리」로 가리키는 것은 **위임되는 권한**이라 `law:delegatesPowerUnder`입니다. Claude는 「이 구분이 있어야 골든 퀘스천 1 · 3의 『누구에게』에 바르게 답할 수 있다」고 짚었습니다. 법은 시·도지사라고 하지만 시행령 제21조가 그 권한을 소방서장에게 위임하기 때문입니다.

| 우리 어휘 `law:` | 뜻 |
|---|---|
| `law:Article` · `law:Paragraph` · `law:Subparagraph` · `law:Item` | 조 · 항 · 호 · 목(`eli:type_subdivision`의 값) |
| `law:text` · `law:fullText` · `law:sortKey` | 조문 자기 글 · 조 전체 글 · 정렬 열쇠 |
| `law:penalizes` | 벌칙 · 과태료 조문 → 위반 대상 조문(`eli:cites`의 하위 속성) |
| `law:delegatesPowerUnder` | 권한 위임 조문 → 위임되는 권한의 근거 조문(`eli:cites`의 하위 속성) |
| `law:sanctionKind` · `law:sanctionText` · `law:maxFineWon` · `law:maxPrisonMonths` | 형량 |
| `law:citationKind` · `law:citationText` | 관계의 종류와 근거 글자(아래 주석) |
| `law:Norm`과 `law:modality` · `law:subject` · `law:recipient` · `law:action` · `law:deadline` … | LLM이 뽑은 규범 문장 하나와 그 칸 |

**관계의 근거 글자** — 관계마다 조문의 어느 글자에서 나왔는지를 RDF 1.2의 **주석 문법**(`{| … |}`)으로 달았습니다. Claude는 Fuseki 6.4가 이 문법을 지원하는지 먼저 확인했습니다. 1장에서 「관계에 붙는 속성」은 RDF 1.1에서 따로 노드를 만들어야 한다고 했는데, 1.2 초안의 이 문법이 그 일을 합니다.

```trig
wl:art_36__subpara_6 law:penalizes
    wl:art_15__para_1 {| law:citationText "제15조제1항"@ko |} ,
    wl:art_15__para_2 {| law:citationText "제2항"@ko |} .
wd:art_21__subpara_11 law:delegatesPowerUnder wl:art_18__para_2 {| law:citationText "법 제18조제2항"@ko |} .
```

**용어** — `extract.py`가 뽑은 용어 214개를 법령 묶음마다 SKOS 개념 체계 하나에 담습니다. 약칭이면 약칭을 `skos:prefLabel`로(본문이 그 말을 쓰므로), 원래 표현은 `skos:altLabel`로 둡니다. 정의에 나열된 항목이 같은 체계 안의 개념이면 `skos:broader`로 연결합니다. 이 데이터에서는 16쌍이 나옵니다(제조소 · 저장소 · 취급소 → 제조소등 등). 「부과권자 ⊃ 시·도지사」 같은 역할 묶음도 그대로 올립니다. `skos:broader`는 일반-특수 관계와 역할 묶음을 구분하지 않는 느슨한 관계이기 때문입니다.

**LLM 의무 관계** — 골든 퀘스천 1~4는 「언제까지 · 누구에게 · 누가」를 묻습니다. 구조 데이터만으로는 조문 전체를 돌려줄 수밖에 없으므로, `data/extract/relations.jsonl` 한 줄을 `law:Norm` 노드 하나로 옮기기로 했습니다. 요청에 없던 결정이지만 까닭을 밝혔습니다. LLM 산출물은 신뢰도가 다르므로 **별도 graph**에 둡니다.

**출처와 graph** — 현행 데이터는 기본 graph가 아니라 **법령마다 named graph 하나**(9개)에 둡니다. graph 하나가 PDF 하나에서 나오므로 PROV-O의 출처(어느 PDF · sha256 · 어느 프로그램 · 언제)를 graph IRI에 그대로 연결할 수 있습니다. 법령 하나를 새 판본으로 바꿀 때는 그 graph만 교체하면 됩니다. 시행예정 판본은 `graph/{법령ID}/{시행일}`에 따로 두고, 용어 · LLM 규범 · 출처 · 어휘도 graph를 나눕니다. 질의할 때마다 `GRAPH`를 쓰지 않도록 Fuseki의 Union default graph(모든 named graph의 합을 기본 graph로)를 켜자고 제안했습니다.

| graph | 담는 것 | 개수 |
|---|---|---|
| `graph/{법령ID}` | 현행 조문과 그 조문에서 나가는 관계 | 9 |
| `graph/{법령ID}/{시행일}` | 시행예정 판본 | 3 |
| `graph/{법령ID}/terms` | SKOS 용어 | 3 |
| `graph/009502/norms` | LLM이 뽑은 규범 문장 | 1 |
| `graph/meta` · `graph/ontology` | 출처(PROV-O) · 우리 어휘 | 2 |

**골든 퀘스천 경로** — 예를 들어 2번(재선임 기한과 그 뒤 절차)은 제15조제2항의 규범에서 「해임하거나 퇴직한 날부터 30일 이내」를 읽고, 제2항을 인용하는 제15조제3항의 규범에서 「선임한 날부터 14일 이내 · 소방본부장 또는 소방서장에게 신고」를 읽은 뒤, 제3항을 `eli:based_on`으로 받는 시행규칙 제53조제1항으로 내려가는 경로입니다.

**Claude가 짚은 자료 문제** — 폐기물관리법 시행규칙 제10조의 「시행예정」 판본(2026-12-10)은 실습일(12월 19일)에 이미 시행 중입니다. PDF를 받은 날 기준으로 「시행예정」이었을 뿐입니다. Claude는 날짜 필터 질의를 문서에 적고, 근본적인 해결책은 PDF를 다시 받는 것이라고 썼습니다. 또 LLM 추출의 모델 · 프롬프트 · 시각은 자료에 남아 있지 않아 출처 칸을 **지어내지 않고 비워** 두었습니다.
</li>
</ol>

!!! note "준비 회차와 다른 설계"
    교재 준비 때 같은 프롬프트를 실행한 회차에서는 IRI를 `…/009502/art_15/para_2`처럼 경로로 나누고, 위임에 `law:implements`를 새로 만들고, 현행 데이터를 graph 하나에 모았습니다. 모델이 작성하는 설계는 실행할 때마다 달라집니다. 어느 쪽이 맞는지를 따지기보다 **까닭이 적혀 있는지, 골든 퀘스천 질의가 실제로 실행되는지**를 검토 기준으로 삼으세요.

## 따라 하기 ② 변환 · 적재 · 원문 대조

<ol class="steps" markdown="1">
<li markdown="block">**같은 세션에서 변환을 시킵니다.** 설계를 읽은 문맥을 유지해야 하므로 세션을 닫지 않습니다.

```text
좋아, ontology/DESIGN.md 대로 변환을 만들자.
- 파이썬은 uv 로(python 3.12), rdflib 를 써. 인용 · 위임 · 벌칙 관계는 extract.py 의 build_graph 를 그대로 불러 써(새로 짜지 마).
- ontology/law.ttl(우리 어휘 law: 정의), to_rdf.py(data/*.json → out/law.trig, named graph 포함)를 만들어.
- 만든 다음 Fuseki 의 law 데이터셋에 올려(Graph Store Protocol, 비밀번호는 .env 의 FUSEKI_ADMIN_PASSWORD, 화면에 쓰지 마). 올리기 전에 데이터셋을 비워서 다시 돌려도 중복이 없게.
- 끝나면 graph 별 트리플 수, 클래스별 인스턴스 수, 속성별 사용 수, 변환 · 적재에 걸린 시간을 보여 줘.
- 법 제15조제2항 · 시행령 제21조 · 시행규칙 제53조를 SPARQL 로 꺼내서 data/*.json 원문과 글자가 같은지 대조해 줘.
- 커밋해 줘(out/ 은 커밋하지 말고 .gitignore 에).
```

「`extract.py`의 `build_graph`를 그대로 불러 써(새로 짜지 마)」는 중요한 말입니다. 관계 추출 코드는 앞 교재에서 이미 원문과 대조해 검증했습니다. 코드를 새로 짜게 하면 같은 작업을 다른 방식으로 처리해 앞 교재의 그래프와 비교할 수 없게 됩니다.
</li>
<li markdown="block">**Claude가 한 일을 봅니다.** 이 프롬프트는 **5분 33초**가 걸렸습니다.

1. `uv`로 프로젝트를 만들고(rdflib · pymupdf), `ontology/law.ttl`과 `to_rdf.py`를 썼습니다. 실행은 `uv run to_rdf.py --upload` 한 줄입니다. `out/law.trig`를 만들고, 데이터셋을 `DROP ALL`로 비운 뒤 Graph Store Protocol로 올립니다. 비밀번호는 스크립트가 `.env`에서 직접 읽습니다.
2. **rdflib의 한계를 만나 길을 바꿨습니다.** 「rdflib 7.6은 RDF 1.2 주석을 읽거나 쓸 수 없어서, 구조는 rdflib로 만들고 근거 주석만 TriG로 덧붙인 뒤 Jena riot으로 검증하겠습니다.」 결과 파일은 Jena `riot` 검증을 통과했습니다.
3. 설계 6.2절에 따라 Fuseki 설정 파일에 `tdb2:unionDefaultGraph true`를 넣고 컨테이너를 다시 시작했습니다. 바꾸기 전 설정 파일은 백업해 두었고, `fuseki/README.md`에 설정과 적재 명령을 더했습니다.
4. 말뭉치 밖 법령 이름에 든 가운뎃점 `ㆍ`(U+318D)가 IRI에서 퍼센트 인코딩되는 것을 보고, 용어 IRI와 같은 `·`로 통일했습니다.
5. 세 번 다시 돌려도 quad 수가 **77,236개**로 같았습니다(중복 없음). 커밋은 `65fe586`이고, 출처(PROV-O)에는 프로그램 버전으로 이 커밋 ID가 들어갑니다.
</li>
<li markdown="block">**결과 숫자를 읽습니다.** 변환과 적재에는 총 약 3.3초가 걸렸습니다(build_graph 0.38초 · RDF 만들기 0.66초 · TriG 쓰기 0.99초 · 비우기 0.55초 · 올리기 0.72초). `out/law.trig`는 7.5MB입니다.

| graph | 트리플 | graph | 트리플 |
|---|---|---|---|
| 폐기물관리법 시행규칙(008567) | 18,314 | 위험물안전관리법 시행규칙(009732) | 5,614 |
| 폐기물관리법(001771) | 12,960 | 위험물 LLM 규범(009502/norms) | 3,531 |
| 화학물질관리법 시행규칙(007845) | 10,524 | 위험물안전관리법(009502) | 3,358 |
| 화학물질관리법(000162) | 8,617 | 화학물질관리법 시행령(004390) | 3,183 |
| 폐기물관리법 시행령(005353) | 5,893 | 위험물안전관리법 시행령(009707) | 2,373 |
| 시점 판본 3개 | 876 · 143 · 432 | 용어 3개 | 245 · 485 · 324 |
| 출처(meta) | 234 | 어휘(ontology) | 130 |

합계 77,236개 가운데 64,544개가 사실을 주장하는 트리플이고 12,692개가 RDF 1.2 주석(근거 글자)입니다. 클래스는 조문(`eli:LegalResourceSubdivision`) 5,502 · 법령(`eli:LegalResource`) 528(법령 9 + 별표 · 서식 349 + 말뭉치 밖 법령 170) · `law:Norm` 410 · `skos:Concept` 305개입니다. 속성은 `eli:is_about` 6,653 · `eli:has_part`와 `eli:is_part_of` 각 5,499 · `law:text` 5,099 · `eli:cites` 3,454 · `eli:based_on` 1,090 · `law:penalizes` 332 · `law:delegatesPowerUnder` 198 · `skos:broader` 16개입니다.
</li>
<li markdown="block">**원문 대조를 확인합니다.** Claude는 세 조문을 SPARQL로 꺼내 `law:text` · `law:fullText` · `rdfs:label` · `dcterms:title`을 JSON 원문과 글자 단위로 비교했습니다.

| 조문 | 조문 수 | 비교한 칸 | 불일치 |
|---|---|---|---|
| 법 제15조제2항 | 1 | 2(105자) | 0 |
| 시행령 제21조(조 + 호 14) | 15 | 32(646자) | 0 |
| 시행규칙 제53조(조 + 항 · 호) | 9 | 19(779자) | 0 |

요청하지 않았지만 설계 문서 부록의 골든 퀘스천 질의 다섯 개도 실제 데이터로 실행해 봤고, 설계에 적은 답이 나왔다고 보고했습니다. 다만 1번에는 행이 하나 더 나왔습니다. LLM이 과태료 조항인 제39조제1항제3호를 「기간 이내」 의무로도 뽑아 두었기 때문입니다. **LLM이 뽑은 관계를 별도 graph에 둔 까닭**이 여기서 드러납니다. 4장에서 이 질의를 다시 다룹니다.
</li>
<li markdown="block">**Fuseki 화면에서 graph별 트리플 수를 봅니다.** `info` 탭의 `count triples in all graphs` 단추를 누르면 graph마다 트리플 수가 나옵니다.

![Fuseki info 탭에서 count triples in all graphs를 누른 결과: 법령별 graph와 용어 · 규범 · 출처 · 어휘 graph의 트리플 수](img/sl-03-counts.webp)

맨 위 `default graph`는 77,032개입니다. Union default graph가 모든 named graph를 합쳐 보여 주는데, 여러 graph에 같이 들어 있는 트리플은 한 번만 세므로 quad 합계(77,236)보다 조금 적습니다.
</li>
</ol>

!!! warning "막히면"
    - **rdflib가 `{| … |}`를 읽지 못한다** — rdflib 7.6은 RDF 1.2 주석 문법을 지원하지 않습니다. 이 회차처럼 주석 부분만 TriG 텍스트로 덧붙이고 Jena `riot --validate`로 검사하게 하거나, 주석을 빼고 RDF 1.1로만 쓰게 합니다.
    - **IRI에 `%E3%86%8D` 같은 글자가 섞인다** — 법령 이름의 가운뎃점 `ㆍ`(U+318D)가 퍼센트 인코딩된 것입니다. 이름을 IRI에 넣는다면 가운뎃점을 한 가지로 통일하게 합니다.
    - **같은 법을 다시 올렸더니 트리플이 두 배** — 올리기 전에 데이터셋을 비우라고(`DROP ALL` 또는 graph별 `PUT`) 시킵니다.
    - **「시행예정」 조문이 이미 시행 중** — 받아 둔 PDF는 시간이 지나면 낡습니다. 날짜 필터로 거르거나 국가법령정보센터에서 그날 판본을 다시 받습니다.

## 이 교재를 찍은 환경

- 영상: 2026년 12월 19일, Claude Code 2.1.341 · Opus 5.5(노력 수준 medium) · 자동 모드. 2장에서 띄운 `slrec-fuseki`(3040)를 그대로 씁니다.
- 녹화 회차: 설계 화면 시계 2시간 0분(그중 API 멈춤 약 1시간 36분) · 변환 5분 33초. API 요금 환산은 설계 $4.64 · 변환 $1.84(세션 기록의 토큰 수로 계산).
- 교재 준비 회차(헤드리스): 설계 9분 43초 · $2.69, 변환 7분 48초 · $4.99, 트리플 82,311개. 그 회차는 IRI · 어휘 · graph 나누기가 달랐고(위의 「준비 회차와 다른 설계」), 원문 대조 25노드가 모두 일치했습니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>1. IRI에 법령 이름이나 공포번호 대신 법령ID를 넣은 까닭은 무엇인가요?</summary>

법령 이름에는 띄어쓰기가 있고, 제명이 개정되면 이름도 바뀝니다. 공포번호와 법령일련번호는 개정할 때마다 바뀝니다. 법령ID는 개정해도 그대로이므로, 같은 법령을 가리키는 이름이 판본마다 바뀌지 않습니다. 판본이 고정되는 국가법령정보센터 주소는 `rdfs:seeAlso`로 따로 연결합니다.
</details>

<details class="answer" markdown="1">
<summary>2. 현행 데이터를 법령마다 named graph 하나에 나눠 둔 장점 두 가지는 무엇인가요?</summary>

첫째, graph 하나가 PDF 하나에서 나오므로 「어느 PDF에서 · 언제 · 어떤 프로그램으로」라는 출처(PROV-O)를 graph IRI에 그대로 연결할 수 있습니다. 둘째, 법령 하나가 개정되면 그 graph만 통째로 교체하면 됩니다. 매번 `GRAPH`를 쓰지 않도록 Fuseki의 Union default graph를 켰습니다.
</details>

<details class="answer" markdown="1">
<summary>3. LLM이 뽑은 의무 관계를 별도 graph에 둔 까닭을 이 장에서 실제로 본 예로 설명해 보세요.</summary>

LLM 산출물은 규칙으로 뽑은 구조보다 신뢰도가 낮습니다. 실제로 골든 퀘스천 1번 질의에 과태료 조항(제39조제1항제3호)이 「기간 이내」 의무로 잘못 뽑힌 행이 하나 더 나왔습니다. 별도 graph에 두면 질의 결과에서 출처를 구분해 볼 수 있고, LLM 추출 결과만 다시 만들어 해당 graph만 바꿀 수 있습니다.
</details>

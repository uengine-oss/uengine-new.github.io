# 골든 퀘스천 다섯 개로 그래프 검증하기

> 먼저 Claude Code에 자연어로 묻고, 실행한 쿼리를 읽은 뒤 예상 결과와 대조합니다. 결과가 같아도 근거와 집계 기준이 다르면 다시 확인합니다.

## 질문 1. 보병부대는 몇 개인가요?

```text
/ontology-answer 육군 전 부대 중 보병부대는 총 몇 개인가? 부대 편제 관리
훈령 제7조 본문을 먼저 읽고 포함·제외 조건과 집계 쿼리를 보여 줘.
```

**30개**입니다. 기계화보병을 포함하고 본부와 직할대, 비활성 코드를 제외합니다. 제7조의 원문은 아래와 같이 읽습니다.

```cypher
MATCH (a:Rule {id:'01-7'}) RETURN a.source,a.body
```

## 질문 2. 어느 부대가 보고 대상인가요?

```text
/ontology-answer 가장 최근 기준일에 충원율 90% 미만과 80% 미만인 부대를
각각 표시해 줘. 정원 관리 규정 제2조와 제5조를 적용하고 분자와 분모도 적어 줘.
```

2026-11-30 기준 **90% 미만 5개 중 80% 미만 2개**입니다. 하늬사단 41연대 1대대는 132 ÷ 174 = 75.9%, 푸른여단 전차대대는 85 ÷ 108 = 78.7%입니다. 두 집단을 더하면 중복됩니다.

```cypher
MATCH (s:Staff) WITH max(s.day) AS latest
MATCH (u:Unit)-[:HAS_QUOTA]->(q:Quota)-[:GRADE]->(g:Rank)
OPTIONAL MATCH (u)-[:HAS_STAFF]->(v:Staff {day:latest})-[:GRADE]->(g)
WITH u,sum(q.authorized) AS quota,sum(coalesce(v.actual,0)) AS actual
WHERE quota > 0 AND actual*100 < quota*90
RETURN u.uname,quota,actual,round(100.0*actual/quota,1) AS rate
ORDER BY rate
```

같은 g를 두 번 쓰는 이유를 설명해 보세요. 현원이 없는 계급도 분모에 남겨야 하므로 OPTIONAL MATCH로 연결합니다. 표시용 반올림은 판정이 끝난 뒤에 합니다.

## 질문 3~5. 직접 물어보세요

아래 문장을 한 줄씩 실행합니다.

```text
/ontology-answer 편제 심의로 계급 기준이 상향된 직위, 심의 번호와 근거는?
/ontology-answer 2027년 시행 예정 개편 계획의 정원 증감과 연간 소요 예산은?
/ontology-answer 정보장교에 소령을 배정할 수 있는가? 대위와 비교하고 조항을 제시해 줘.
```

|질문|기대 결과|반례와 판단 기준|
|---|---|---|
|3|편심-2026-007 작전과장, 013 작전장교·행정보급관, 021 군의관|훈령 제15조 제3항. 021의 통신과장은 하향이다. 같은 심의 번호로 묶어 일괄 판정하면 틀린다.|
|4|BP26-0014·0017·0019, 순증 17명, 증감 절댓값 합 51명, 연간 1,389.7백만원|철회된 BP26-0009 제외. 계급별 증감에 연간 단가 cost10을 곱한 합계를 10으로 나눈다. 월할 계산은 하지 않는다.|
|5|P231은 중위~대위다. 소령 불가, 대위 가능|훈령 제15조 제2항. priority가 작은 쪽이 상위다.|

이 예제의 심의 이력은 직위당 한 번입니다. 여러 번 개정된 자료로 확장할 때는 각 심의 직전과 직후의 범위를 함께 저장해야 합니다.

## 정답을 자동 대조하기

터미널에서 `uv run lab.py verify`를 실행합니다. [질문 원문](https://github.com/uengine-oss/ontological-studio-skills/blob/main/data/questions.txt) 순서대로 [참조 Cypher와 JSON](https://github.com/uengine-oss/ontological-studio-skills/tree/main/questions)을 대조합니다. 이 검사는 고정 쿼리를 공식 MCP로 실행합니다. Claude가 작성한 쿼리는 별도로 비교하세요.

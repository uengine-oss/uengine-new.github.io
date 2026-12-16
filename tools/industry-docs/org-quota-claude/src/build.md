# 골든 퀘스천과 골든 커맨드로 설계하기

> 반복해서 정확히 답해야 하는 질문을 골든 퀘스천으로, 실행 전후를 검증할 업무 요청을 골든 커맨드로 정합니다. 둘을 함께 보면 조회에 필요한 관계와 변경 시 지켜야 할 조건이 드러납니다.

## 설계 회의부터 시작합니다

Claude Code에서 아래 문장을 입력합니다. [업무 의도](https://github.com/uengine-oss/ontological-studio-skills/blob/main/data/intent.txt)의 Oracle, PostgreSQL, MySQL은 원래 시스템 설명입니다. 이번에는 각 원천의 필요한 열만 가상 CSV로 가져왔습니다.

```text
/ontology-brief-draft data의 질문 5개와 명령 3개를 읽어 줘. 정원과 현원을
부대코드 하나로 연결하면 어떤 문제가 생길까? 승인 책임자와 취소할 수 있는
대상까지 표로 정리하고 아직 적재하지 마.
```

예를 들어 정원 2행과 현원 2행을 부대 하나로만 묶으면 4쌍이 생깁니다. 계급까지 맞춰야 두 쌍이 됩니다. 현원에는 날짜가 하나 더 있으므로 기준일도 골라야 합니다.

## 문서에서 규칙을 찾습니다

|문서 원본|읽을 부분|설계에 남길 것|
|---|---|---|
|[부대 편제 관리 훈령](https://github.com/uengine-oss/ontological-studio-skills/blob/main/data/01-부대편제관리훈령.md)|제7·12·15조|분류 예외, 계획 근거, 계급 상하한|
|[정원 관리 규정](https://github.com/uengine-oss/ontological-studio-skills/blob/main/data/02-정원관리규정.md)|제2·5·8조|복합 키, 최신일, 승인 경계|
|[부대계획 업무 지침](https://github.com/uengine-oss/ontological-studio-skills/blob/main/data/03-부대계획업무지침.md)|4·5절|작업지 검증, 상신 전 검토|

문서 번호와 조 번호를 합쳐 Rule 키를 만듭니다. 예를 들어 02-8은 정원 관리 규정 제8조입니다. lab.py가 제목을 기준으로 본문을 나눕니다. 조항을 적용하는 조건식은 사람이 검토할 수 있게 Cypher 파일에 따로 적었습니다.

```text
Unit ─CURRENT→ Roster ─INCLUDES→ Position ←CHANGED─ Review
Unit ─HAS_QUOTA→ Quota ─GRADE→ Rank ←GRADE─ Staff ←HAS_STAFF─ Unit
Plan ─FOR_UNIT→ Unit       Plan ─CHANGE {delta}→ Rank
Plan ─GOVERNED_BY→ Rule    Draft ─REQUESTS→ Position
```

## Claude와 구축하고 직접 확인합니다

```text
/ontology-build 이 스냅샷의 설계를 승인합니다. build 폴더의 매핑과 위 키를
비교하고 로컬 실습 DB에 적재해 줘. A1110에서 현행 편제표를 거쳐
통신부사관과 의무부사관까지 실제로 탐색해 줘.
```

[적재 쿼리](https://github.com/uengine-oss/ontological-studio-skills/tree/main/build)는 MindsDB에서 조회한 행을 $rows로 받습니다. 실행기를 직접 돌리려면 별도 터미널에서 `uv run lab.py build`를 실행합니다. 이 명령은 전용 Neo4j 드라이버로 유일성 제약을 만들고 데이터 적재를 한 트랜잭션으로 묶습니다. 같은 스냅샷을 다시 넣으면 동일한 업무 키를 찾습니다.

다음 쿼리를 read-cypher로 실행해 보세요.

```cypher
MATCH (:Unit {id:'A1110'})-[:CURRENT]->(t)-[x:INCLUDES]->(p)
WHERE p.id IN ['P410','P412']
RETURN t.id,p.pname,x.slots ORDER BY p.id
```

TE10039에서 통신부사관 2자리, 의무부사관 2자리가 나옵니다. 이 값은 편제표의 직위 수입니다. 앞에서 확인한 계급별 정원 11명과 9명은 그 부대의 같은 계급 전체를 센 값입니다.

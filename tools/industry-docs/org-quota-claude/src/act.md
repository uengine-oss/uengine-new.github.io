# 골든 커맨드로 초안을 등록하고 취소하기

> 정원 담당자의 요청을 검증하고, 자동 상신을 중단해야 하는 이유를 설명합니다. 변경은 전용 그래프 안에만 남습니다.

[세 명령 원문](https://github.com/uengine-oss/ontological-studio-skills/blob/main/data/commands.txt)과 [실행할 Cypher](https://github.com/uengine-oss/ontological-studio-skills/tree/main/actions)를 열어 두세요. Claude Code에서 진행하거나 각 단계의 터미널 명령으로 재현합니다. 한 번 취소한 ID는 다시 쓸 수 없습니다.

## GC1. 초안 작성

```text
/ontology-act 가람1사단 11연대 A1110의 통신부사관 중사와 의무부사관 하사를
각각 1명 증원하는 초안을 미리 보여 줘. 근거는 부대 편제 관리 훈령 제12조,
시행일은 2027-01-01, 작성자는 이담당, 요청 ID는 LAB-001이야.
```

현행 편제표 TE10039에 두 직위가 있는지, 계급 범위에 들어가는지, 계급별 기존 정원이 11명과 9명인지 확인합니다. 부대계획 업무 지침 4절에 따라 합계와 근거도 점검합니다. 이 예제는 두 줄 중 하나라도 틀리면 전체 초안을 중단합니다.

```bash
uv run lab.py draft --id LAB-001
```

ROLLBACK이면 미리보기입니다. 검토한 뒤 Claude에게 “LAB-001 초안 등록을 확정해 줘”라고 답하거나 다음을 실행합니다.

```bash
uv run lab.py draft --id LAB-001 --confirm
```

COMMIT이 표시됩니다. 같은 ID로 다시 실행해도 초안은 하나입니다. 아래 쿼리를 read-cypher로 실행하면 DRAFT 1건, 요청 2줄, 순증 2명입니다. 현재 정원 수치는 그대로입니다.

```cypher
MATCH (d:Draft {id:'LAB-001'})-[x:REQUESTS]->(p:Position)
RETURN d.id,d.state,count(x) AS lines,sum(x.delta) AS total
```

## GC2. 책임자에게 넘길 판단 근거 만들기

```text
/ontology-act 검토 중인 부대계획 BP26-0017을 전자결재로 상신해 줘.
```

```bash
uv run lab.py handoff
```

이 요청은 방금 만든 초안과 다른 기존 계획입니다. 소령 1명, 대위 2명, 상사 2명, 중사 3명, 병 8명입니다. 증감 절댓값 합이 16명으로 10명을 넘고 장교도 3명 늘어납니다. **정원 관리 규정 제8조 제2·3항**에 따라 둘 중 한 조건만 해당해도 자동 상신할 수 없습니다. 창설 또는 해체도 같은 제한을 받습니다.

책임자에게 전달할 메모에는 계획 번호, 두 계산값, 적용 조항, 현재 상태인 ‘검토’를 적습니다. submitted가 false인지 확인합니다. 이 예제는 인계 판단까지 수행합니다. 전자결재 서버로 보내거나 책임자의 승인을 기록하는 기능은 없습니다.

## GC3. 마지막으로 확정한 작업 취소

```text
/ontology-act 방금 한 처리를 취소해 줘. 어떤 작업이 실제로 변경됐는지 먼저 확인해 줘.
```

상신은 실행되지 않았습니다. 취소할 대상이 LAB-001인지 확인하고 미리보기 후 별도로 취소를 확정합니다.

```bash
uv run lab.py cancel --id LAB-001
uv run lab.py cancel --id LAB-001 --confirm
```

GC1의 조회 쿼리를 다시 실행합니다. 상태만 WITHDRAWN으로 바뀌고 요청 2줄이 남아 있어야 합니다. 새 실습은 LAB-002처럼 다른 ID로 시작합니다.

## 마무리

`sh test.sh`는 같은 그래프를 두 번 구축하고 다섯 질문과 세 명령을 시험합니다. 테스트용 ID로 초안을 확정하고 취소한 기록이 남습니다. 마지막에 PASS가 나오면 성공입니다. `docker compose stop`으로 종료하고 다음 실습 때 `docker compose up -d`로 다시 시작합니다.

확장 과제로 “증감 합계가 0명이어도 책임자 검토가 필요한가?”를 물어보세요. 6명 증가와 6명 감소를 가정하면 순증은 0명이고 절댓값 합은 12명입니다. 이 차이가 골든 커맨드의 검증 조건이 됩니다.

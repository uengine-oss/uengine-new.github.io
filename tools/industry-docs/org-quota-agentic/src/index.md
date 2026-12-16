# 조직·정원 관리 AI 실습 — Ontological Studio × Process GPT

> 흩어진 조직 · 편제 · 정원 데이터(Oracle · PostgreSQL · MySQL)와 훈령 문서 위에 온톨로지를 구축하고, 이를 바탕으로 AI 에이전트와 사람이 함께 부대계획 업무를 처리하는 시스템을 처음부터 만드는 실습서입니다. 데이터 패브릭 → 골든 퀘스천 · 골든 커맨드로 스키마 설계 → 질의 · 액션 · 앱 → MCP 로 Process GPT 연동 → 에이전틱 AI 환경 설계 · 실행까지, 모든 작업은 말(프롬프트)로 지시합니다.

[Claude Code로 국방정원관리체계 온톨로지 만들기](../org-quota-claude/)에서는 MindsDB와 Neo4j를 사용해 골든 퀘스천 5개와 골든 커맨드 3개를 실습합니다.

## 이 실습에서 만드는 것

가상의 군 조직에서 정원 담당자가 수행하는 업무를 **5계층 참조 아키텍처**로 구현합니다. 예하부대가 보낸 정원 조정 소요(엑셀)를 취합 · 검증해 부대계획 초안을 만들고, 필요하면 책임자 승인을 받아 전자결재로 상신하는 업무입니다.

![5계층 참조 아키텍처 — 이 교재에서 만드는 것](img/layers.webp)

| 계층 | 이 교재에서 | 도구 |
|---|---|---|
| ⑤ 비즈니스 프로세스 | 「부대계획 수립(정원 조정)」 프로세스, 할 일 목록, 책임자 승인 | Process GPT |
| ④ 에이전트 | 정원 검증 에이전트 · 부대계획 기안 에이전트 | Process GPT · Ontological Studio |
| ③ 툴 (MCP) | 온톨로지 MCP · 연계 API MCP(승인 기준 강제) · 액션 | Ontological Studio · Claude Code |
| ② 시맨틱 · 온톨로지 | 카탈로그 복원, 지식그래프, 조항 근거, 골든 퀘스천 · 커맨드 | Ontological Studio |
| ① 피지컬 데이터 | Oracle · PostgreSQL · MySQL 9개 스키마를 옮기지 않고 연결 | 데이터 패브릭 |

## 학습 순서

<div class="cards" markdown="0">
<a href="architecture.html"><b>1 · 시나리오와 5계층</b><span>왜 계층으로 나누는가</span></a>
<a href="setup.html"><b>2 · 실습 환경</b><span>실습 원천 · Studio · Process GPT</span></a>
<a href="fabric.html"><b>3 · 데이터 패브릭</b><span>세 DB 를 옮기지 않고 연결</span></a>
<a href="catalog.html"><b>4 · 카탈로그 복원과 문서</b><span>코드와 훈령에서 의미 찾기</span></a>
<a href="golden.html"><b>5 · 골든 퀘스천 · 커맨드</b><span>무엇에 답하고 무엇을 하나</span></a>
<a href="build.html"><b>6 · 구축 · 발행</b><span>에이전트가 설계하고 검증한다</span></a>
<a href="ask.html"><b>7 · 질의</b><span>근거 있는 답</span></a>
<a href="actions.html"><b>8 · 액션</b><span>승인 · 실행 · 되돌리기</span></a>
<a href="apps.html"><b>9 · 애플리케이션</b><span>말로 만드는 검토 보드</span></a>
<a href="mcp.html"><b>10 · 툴 레이어 (MCP)</b><span>도구는 한 번 만들고 함께</span></a>
<a><b>11 · 프로세스 만들기</b><span>Process GPT 와 MCP 로 잇기 — 준비 중</span></a>
<a><b>12 · 에이전틱 AI 환경</b><span>배분 · 에이전트 · 가드레일 — 준비 중</span></a>
<a><b>13 · 실행과 관측</b><span>사람 승인까지 한 바퀴 — 준비 중</span></a>
<a><b>14 · 마무리</b><span>실제 사업에 옮길 때 — 준비 중</span></a>
</div>

각 장은 **무엇을 · 왜 → 따라 하기(프롬프트 → 화면 → 산출물 읽기) → 막히면 → 확인 문제** 순서로 구성했습니다. 장마다 실제 세션을 녹화한 영상이 있습니다.

## 누구를 위한 실습인가

- 공공 · 기업의 업무 시스템에 AI 에이전트를 도입하려는 기획자 · 아키텍트 · 개발자를 위한 실습입니다.
- SQL 을 읽을 수 있으면 충분합니다. 그래프 데이터베이스 · Cypher · BPMN 은 몰라도 됩니다. 에이전트가 작성하면 여러분은 결과를 읽고 판단합니다.
- 먼저 [Ontological Studio 튜토리얼](../ontological-studio/index.html)과 [Process GPT 튜토리얼](../process-gpt/index.html)의 1 ~ 2장을 훑어 두면 화면에 익숙해지는 데 도움이 됩니다.

## 실습 자료 한 번에 받기 {#materials}

[실습 전체 ZIP](materials/org-quota-lab.zip)을 풀면 DB 초기 데이터, 샘플 서버, 문서와 작업지가 들어 있습니다. 5장의 입력문은 `brief/`에 따로 모았습니다. [GitHub 원본](https://github.com/uengine-oss/org-quota-lab)은 실습 버전 `3535b8c`을 기준으로 했습니다.

| 실습 순서 | 필요한 자료 |
|---|---|
| [2장 설치](setup.html#lab-start) | [Docker Compose](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/docker-compose.yml) · [실행 안내](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/README.md) |
| [3장 데이터 패브릭](fabric.html) | [Oracle](https://github.com/uengine-oss/org-quota-lab/tree/3535b8c66567f25242e7ff09c222981235191551/oracle/init) · [PostgreSQL](https://github.com/uengine-oss/org-quota-lab/tree/3535b8c66567f25242e7ff09c222981235191551/postgres/init) · [MySQL](https://github.com/uengine-oss/org-quota-lab/tree/3535b8c66567f25242e7ff09c222981235191551/mysql/init) |
| [4장 문서 업로드](catalog.html#documents) | [부대 편제 관리 훈령](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/01-%EB%B6%80%EB%8C%80%ED%8E%B8%EC%A0%9C%EA%B4%80%EB%A6%AC%ED%9B%88%EB%A0%B9.pdf) · [정원 관리 규정](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/02-%EC%A0%95%EC%9B%90%EA%B4%80%EB%A6%AC%EA%B7%9C%EC%A0%95.pdf) · [부대계획 업무 지침](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/03-%EB%B6%80%EB%8C%80%EA%B3%84%ED%9A%8D%EC%97%85%EB%AC%B4%EC%A7%80%EC%B9%A8.pdf) · [원천 DDL과 코드 SQL](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/export/source-ddl-and-code.sql) |
| [5장 시스템 등록](golden.html#systems) | [부대계획 API](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/services/plan_svc/main.py) · [전자결재 API](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/services/approval_svc/main.py) |
| [5장 구축 입력](golden.html#brief) | [구축 의도](materials/intent.txt) · [골든 퀘스천 5개](materials/questions.txt) · [골든 커맨드 3개](materials/commands.txt) |
| [6장 검증](build.html#check-golden) · [7장 질의](ask.html) | [질문 1~4의 정답과 SQL](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/answers/README.md) · [질문 5의 판정](ask.html#position) |
| [8장 액션](actions.html) · [9장 앱](apps.html) | [정원 관리 규정 제8조](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/02-%EC%A0%95%EC%9B%90%EA%B4%80%EB%A6%AC%EA%B7%9C%EC%A0%95.pdf) · [결재 테이블](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/mysql/init/20-tables.sql) |
| [10장 MCP](mcp.html) | [연계 MCP](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/services/integration_mcp/server.py) · [점검 코드](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/tools/verify.py) |
| 후속 업무 실습용 엑셀 | [가람1사단](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/worksheets/%EA%B0%80%EB%9E%8C1%EC%82%AC%EB%8B%A8_%EC%A0%95%EC%9B%90%EC%A1%B0%EC%A0%95_%EC%86%8C%EC%9A%94%EC%A0%9C%EA%B8%B0_2026Q4.xlsx) · [다솜7사단](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/worksheets/%EB%8B%A4%EC%86%9C7%EC%82%AC%EB%8B%A8_%EC%A0%95%EC%9B%90%EC%A1%B0%EC%A0%95_%EC%86%8C%EC%9A%94%EC%A0%9C%EA%B8%B0_2026Q4.xlsx) · [새솔사단](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/worksheets/%EC%83%88%EC%86%94%EC%82%AC%EB%8B%A8_%EC%A0%95%EC%9B%90%EC%A1%B0%EC%A0%95_%EC%86%8C%EC%9A%94%EC%A0%9C%EA%B8%B0_2026Q4.xlsx) |

정답지는 검증할 때만 여세요. 온톨로지 구축 단계에는 PDF 3개와 SQL 파일만 올리고, 작업지와 정답지는 제외합니다.

별도 녹화 자료는 [4장 SQL 분석 예시](materials/catalog-example.txt)와 [10장 직접 만든 MCP 서버 ZIP](materials/my-integration-mcp.zip)에서 받습니다.

## 준비물

| 항목 | 내용 |
|---|---|
| 컴퓨터 | macOS(Apple Silicon) 또는 Windows(WSL2), 메모리 16GB 이상 권장 |
| Docker Desktop | 실습 원천(Oracle · PostgreSQL · MySQL · 업무 시스템)과 Process GPT 를 띄움 |
| Claude Code | 모든 프롬프트를 받는 코딩 에이전트이자, Ontological Studio 의 구축 · 질의 에이전트 |
| 실습 원천 | [github.com/uengine-oss/org-quota-lab](https://github.com/uengine-oss/org-quota-lab) (2장에서 Claude Code 로 받음) |

!!! note "모든 데이터는 가상입니다"
    부대 · 편제 · 정원 · 현원 · 훈령 · 규정 · 사람 이름은 교육용으로 지어낸 것이며, 실제 기관 · 부대 · 사업과 관계가 없습니다. 숫자는 모두 이 가상 데이터로 실습을 실제 실행해 얻은 값입니다.

# 조직·정원 관리 AI 실습 — Ontological Studio × Process GPT

> 흩어진 조직 · 편제 · 정원 데이터(Oracle · PostgreSQL · MySQL)와 훈령 문서 위에 온톨로지를 구축하고, 이를 바탕으로 AI 에이전트와 사람이 함께 부대계획 업무를 처리하는 시스템을 처음부터 만드는 실습서입니다. 데이터 패브릭 → 골든 퀘스천 · 골든 커맨드로 스키마 설계 → 질의 · 액션 · 앱 → MCP 로 Process GPT 연동 → 에이전틱 AI 환경 설계 · 실행까지, 모든 작업은 말(프롬프트)로 지시합니다.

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

## 준비물

| 항목 | 내용 |
|---|---|
| 컴퓨터 | macOS(Apple Silicon) 또는 Windows(WSL2), 메모리 16GB 이상 권장 |
| Docker Desktop | 실습 원천(Oracle · PostgreSQL · MySQL · 업무 시스템)과 Process GPT 를 띄움 |
| Claude Code | 모든 프롬프트를 받는 코딩 에이전트이자, Ontological Studio 의 구축 · 질의 에이전트 |
| 실습 원천 | [github.com/uengine-oss/org-quota-lab](https://github.com/uengine-oss/org-quota-lab) (2장에서 Claude Code 로 받음) |

!!! note "모든 데이터는 가상입니다"
    부대 · 편제 · 정원 · 현원 · 훈령 · 규정 · 사람 이름은 교육용으로 지어낸 것이며, 실제 기관 · 부대 · 사업과 관계가 없습니다. 숫자는 모두 이 가상 데이터로 실습을 실제 실행해 얻은 값입니다.

#!/usr/bin/env python3
"""산업별 솔루션·교육 튜토리얼 빌드 (uEngine MES · uEngine WMS · AI 기획·설계 도구 실습).

    python3 tools/industry-docs/build.py mes
    python3 tools/industry-docs/build.py wms
    python3 tools/industry-docs/build.py ai-planning
    python3 tools/industry-docs/build.py erp
    python3 tools/industry-docs/build.py aidlc-handson
    python3 tools/industry-docs/build.py pdm
    python3 tools/industry-docs/build.py pdm-kang
    python3 tools/industry-docs/build.py pdm-kang-process
    python3 tools/industry-docs/build.py graphrag-law
    python3 tools/industry-docs/build.py semantic-law
    python3 tools/industry-docs/build.py nvidia-auto-ontology
    python3 tools/industry-docs/build.py speckit-handson
    python3 tools/industry-docs/build.py ai-dev-pipeline
    python3 tools/industry-docs/build.py claude-code-egov
    python3 tools/industry-docs/build.py org-quota-agentic
    python3 tools/industry-docs/build.py sales-multi-agent
    python3 tools/industry-docs/build.py robotics-plugin

<제품>/src/*.md (장마다 하나) → docs/<제품>/*.html. 목차·순서는 아래 PRODUCTS 가 정한다.
이미지는 docs/<제품>/img/ 에 두고 본문에서 img/<이름>.webp 로 부른다.
<제품>/videos.json 에 장의 유튜브 영상({"<slug>": {"id": …, "len": "2:51"}})이 있으면 장 요약 아래에 넣는다.
id 가 빈 항목은 아직 올리지 않은 영상의 자리표시다(HTML 주석만 남긴다).
영문판은 아직 없다. 영문 메뉴는 이 한국어 튜토리얼로 연결된다.
"""
import html
import json
import re
import sys
from pathlib import Path

import markdown
from markdown.extensions.toc import TocExtension
from pygments.formatters import HtmlFormatter

HERE = Path(__file__).resolve().parent
PRODUCTS = {
    "erp": dict(name="uEngine ERP", page="erp.html", og="whatif-policy.webp", search="튜토리얼 검색 (예: 재고 켜기, 되돌리기, what-if)",
                foot="이 튜토리얼의 화면과 수치는 실제 앱을 가상 회사 데이터로 실행해 얻었습니다. 실제 회사의 성능이 아닙니다.",
                chapters=[("index", "시작하기"), ("modules", "모듈 더하기"), ("buy-books", "모듈 더하기"), ("history", "이력과 되돌리기"), ("whatif", "예측과 what-if"), ("connect", "연동"), ("voucher-tax", "세금과 장부"), ("books-assets", "세금과 장부"), ("people", "인사와 급여"), ("payroll", "인사와 급여"), ("mrp", "제조"), ("expense", "경비"), ("crm-project", "영업과 프로젝트"), ("lite", "Process GPT Lite"), ("read-models", "이벤트 활용"), ("process-log", "이벤트 활용"), ("analytic", "관리회계와 구독"), ("subscription", "관리회계와 구독"), ("maintenance-quality", "설비와 품질"), ("helpdesk", "고객 지원")]),
    "mes": dict(name="uEngine MES", page="mes.html", og="anomaly-monitor.webp", search="튜토리얼 검색 (예: 설비 정지, 시점 조회, 시맨틱 레이어)",
                foot="이 튜토리얼의 화면과 결과는 시연용 참조 구현을 합성 데이터로 실제 실행해 얻었습니다.",
                chapters=[("index", "시작하기"), ("anomaly", "현장 대응"), ("events", "이력과 추적"), ("semantic", "AI 연결"), ("agent", "AI 연결")]),
    "wms": dict(name="uEngine WMS", page="wms.html", og="inbound-po.webp", search="튜토리얼 검색 (예: RFQ, 입고 검수, WCS 설비)",
                foot="이 튜토리얼의 화면과 결과는 공개 저장소의 샘플 앱(커밋 fc82ea2)을 실제 실행해 얻었습니다.",
                chapters=[("index", "시작하기"), ("inbound", "입고와 재고"), ("automation", "창고 자동화"), ("ops", "창고 자동화"), ("agent", "AI 연결")]),
    "bpm": dict(name="uEngine6 BPM", page="uengine6bpm.html", og="erp-process.webp", search="튜토리얼 검색 (예: 선점, 게이트웨이, 이벤트로 끝내기)",
                foot="이 튜토리얼의 화면과 결과는 uEngine6 (bmt/sds-process-test 브랜치)을 로컬에서 실제로 실행해 얻었습니다. 회사와 사람은 가상입니다.",
                chapters=[("index", "시작하기"), ("install-local", "시작하기"), ("quickstart", "시작하기"), ("quickstart-api", "시작하기"), ("modeler-tour", "모델링"), ("process-data", "모델링"), ("lanes-and-roles", "모델링"), ("arguments-and-mapping", "모델링"), ("forms", "사람 작업"), ("tasklist", "사람 작업"), ("return-and-skip", "사람 작업"), ("external-task-screen", "사람 작업"), ("exclusive-gateway", "흐름 제어"), ("parallel-inclusive-gateway", "흐름 제어"), ("script-task", "흐름 제어"), ("business-rule-dmn", "흐름 제어"), ("call-activity", "흐름 제어"), ("multi-instance", "흐름 제어"), ("message-start", "이벤트"), ("event-completion", "이벤트"), ("error-and-compensation", "이벤트"), ("rest-service-task", "시스템 연동"), ("sql-task", "시스템 연동"), ("event-integration-kafka", "시스템 연동"), ("instance-monitoring", "운영"), ("fix-variables", "운영"), ("back-to-here", "운영"), ("test-before-deploy", "운영"), ("versions-and-deploy", "운영"), ("analytics-kpi", "운영"), ("rest-api", "API·보안"), ("security-keycloak", "API·보안"), ("industry-banking-sor", "산업 예제"), ("industry-erp-purchase", "산업 예제"), ("bpmn-coverage", "참고"), ("extend-engine", "참고")]),
    "aidlc-handson": dict(name="Claude Code × AI-DLC 핸즈온", page="axschool.html", pagelabel="AX School", og="run-done.webp", search="검색 (예: aidlc config, 후속 질문, 402, 감사 기록)",
                foot="이 튜토리얼의 화면과 결과는 2026년 11월 5~8일 Claude Code 2.1.318(Sonnet 5.5)과 AI-DLC 2.11.2로 실제로 실행해 얻었습니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("theory-paradigm", "이론"), ("theory-spec", "이론"), ("theory-team", "이론"), ("theory-adoption", "이론"), ("setup", "실습 레벨 1 · poc"), ("requirements", "실습 레벨 1 · poc"), ("construction", "실습 레벨 1 · poc"), ("run", "실습 레벨 1 · poc"), ("l2-overview", "실습 레벨 2 · classic"), ("l2-requirements", "실습 레벨 2 · classic"), ("l2-stories", "실습 레벨 2 · classic"), ("l2-domain", "실습 레벨 2 · classic"), ("l2-units", "실습 레벨 2 · classic"), ("l2-bolts", "실습 레벨 2 · classic"), ("l2-build", "실습 레벨 2 · classic"), ("l2-build-services", "실습 레벨 2 · classic"), ("l2-build-ui-run", "실습 레벨 2 · classic"), ("l2-test", "실습 레벨 2 · classic"), ("tools-team", "프로젝트 관리와 툴 지원"), ("tools-review", "프로젝트 관리와 툴 지원"), ("tools-bolts", "프로젝트 관리와 툴 지원"), ("tools-intake", "프로젝트 관리와 툴 지원"), ("artifacts", "참고")]),
    "pdm": dict(name="설비 예지보전 PBL", page=None, og="agentic-w12.webp", search="교재 검색 (예: 오토인코더, BPFO, 섀도, 승격 규칙)",
                foot="이 교재의 그림과 수치는 2026년 11월 9일 공개 데이터(NASA IMS·SKAB·CWRU)와 합성 데이터로 실제 실행해 얻었습니다. 교반기 M-201 은 가상 설비이고 비용은 가정입니다.",
                chapters=[("index", "시작하기"), ("landscape", "1부 데이터와 모델"), ("vibration", "2부 진동으로 이상 찾기"), ("pattern", "2부 진동으로 이상 찾기"),
                          ("mixer", "3부 교반기 PBL 과 에이전트 운영"), ("agentic", "3부 교반기 PBL 과 에이전트 운영"), ("assignments", "4부 과제")]),
    "pdm-kang": dict(name="예지보전 실습 · KANG 판", page=None, og="labels-rows.webp", search="교재 검색 (예: 수동 이상, 팝업, failure_label, 재학습)",
                foot="이 교재의 화면과 수치는 2026년 11월 10일 KANG 설비 고장 예측 시스템 v0.5.1 배포본을 고치지 않고 실제로 실행해 얻었습니다. 가상 RTU와 고장 시나리오는 합성 데이터이며 현장 성능이 아닙니다.",
                chapters=[("index", "시작하기"), ("background", "1부 배경"), ("setup", "2부 KANG 돌려 보기"), ("anomaly", "2부 KANG 돌려 보기"),
                          ("labels", "3부 고장 기록과 고장 재생"), ("replay", "3부 고장 기록과 고장 재생"), ("assignments", "4부 과제")]),
    "pdm-kang-process": dict(name="예지보전 실습 · KANG 공정판", page=None, og="anomaly-danger.webp", search="교재 검색 (예: PCA, T², 수동 이상, 재학습, PLC_DATA)",
                foot="이 교재의 화면과 수치는 2026년 11월 11일 KANG 공정 PDM v0.1.0 배포본을 고치지 않고 실제로 실행해 얻었습니다. RTU 데이터는 잡음 없는 합성 데이터이며 현장 성능이 아닙니다. 화면 제목의 고객사 이름은 가렸습니다.",
                chapters=[("index", "시작하기"), ("background", "1부 배경"), ("setup", "2부 돌려 보기"), ("anomaly", "2부 돌려 보기"),
                          ("models", "3부 모델과 학습"), ("operation", "3부 모델과 학습"), ("plcdata", "4부 현장 데이터와 과제"), ("assignments", "4부 현장 데이터와 과제")]),
    "ai-planning": dict(name="디자인 → MVP → 실제 구현", page="axschool.html", pagelabel="AX School", og="d2c-hifi.webp", search="검색 (예: 와이어프레임, 댓글, 계획 모드, 동시 예약)",
                foot="이 교재의 화면과 결과는 2026년 11월 7일 claude.ai 유료 계정(Claude Design·Artifacts, Opus 5.5)과 Claude Code 2.1.319(Sonnet 5.5)로 실제로 실행해 얻었습니다(OpenPencil 장과 배포 장은 2026년 11월 13일, OpenPencil 웹 앱·사내 Frentis 모델과 Claude Code로 실행). 회사와 데이터는 가상이며 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("flow", "실습"), ("design", "실습"), ("openpencil", "실습"), ("mvp", "실습"), ("code", "실습"), ("try", "실습"), ("deploy", "배포")]),
    "speckit-handson": dict(name="Claude Code × Spec Kit 핸즈온", page="axschool.html", pagelabel="AX School", og="sk-app.webp", search="검색 (예: clarify, [P], converge, 랄프 루프)",
                foot="이 튜토리얼의 화면과 결과는 2026년 11월 13일 Spec Kit 1.4.0과 Claude Code 2.1.323(Sonnet 5.5)으로 실제로 실행해 얻었습니다. 회사와 데이터는 가상이며 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("concepts", "이론"), ("setup", "실습 · 사양까지"), ("constitution", "실습 · 사양까지"), ("specify", "실습 · 사양까지"), ("clarify", "실습 · 사양까지"), ("plan", "실습 · 계획과 작업"), ("checklist", "실습 · 계획과 작업"), ("tasks", "실습 · 계획과 작업"), ("implement", "실습 · 구현과 수렴"), ("converge", "실습 · 구현과 수렴"), ("tdd-loop", "실습 · 구현과 수렴"), ("extension", "확장")]),
    "graphrag-law": dict(name="법령 GraphRAG 실습 · Neo4j × Claude Code", page="axschool.html", pagelabel="AX School", og="article15-graph.webp", search="검색 (예: MERGE, 중의성 해소, read-cypher, 재현율)",
                foot="이 교재의 화면과 수치는 2026년 11월 24일 Neo4j 5.26 Community(Docker), Claude Code 2.1.331, Neo4j MCP 서버 2.1.2로 국가법령정보센터의 법령 PDF 9종을 실제로 적재·질의해 얻었습니다. 모델이 쓰는 문장과 Cypher는 실행할 때마다 달라질 수 있고, 법령 해석은 반드시 원문으로 확인해야 합니다.",
                chapters=[("index", "시작하기"), ("why-graph", "이론"), ("how-graphrag", "이론"), ("neo4j-docker", "준비"), ("cypher-basics", "준비"), ("schema", "구축"), ("ingest", "구축"), ("disambiguation", "구축"), ("mcp", "질의"), ("questions", "질의"), ("vector-vs-graph", "비교"), ("wrap-up", "마무리"), ("troubleshooting", "부록")]),
    "semantic-law": dict(name="법령 온톨로지 실습 · RDF · OWL · SPARQL · SHACL × Claude Code", page="axschool.html", pagelabel="AX School", og="og-semantic-law.webp", search="검색 (예: IRI, 트리플, owlrl, 속성 경로, 열린 세계, 지정수량, SHACL)",
                foot="이 교재의 화면과 수치는 2026년 12월 19일 Apache Jena Fuseki 6.4.0(Docker), Claude Code 2.1.341(Opus 5.5)로 국가법령정보센터의 위험물 법령 PDF 9종을 실제로 변환 · 적재 · 질의 · 추론 · 검증해 얻었습니다. 모델이 쓰는 문장 · 질의 · 코드와 걸리는 시간은 실행할 때마다 달라질 수 있고, 법령 해석은 반드시 원문으로 확인해야 합니다. 영상 나레이션은 AI 음성입니다.",
                chapters=[("index", "시작하기"), ("why-semantic", "이론"), ("fuseki", "준비"), ("to-rdf", "구축"), ("sparql", "질의"), ("owl", "추론과 검증"), ("shacl", "추론과 검증"), ("agent-ask", "에이전트"), ("agent-act", "에이전트"), ("lpg", "비교"), ("typedb", "비교"), ("compare", "비교"), ("troubleshooting", "부록", "번호 없음")]),
    "nvidia-auto-ontology": dict(name="AX School · NVIDIA Auto Ontology", page="axschool.html", pagelabel="AX School", og="nv-graph.webp", search="검색 (예: 의미 컴파일, check_answerable, API 토큰, 588.80)",
                foot="이 교재의 화면과 수치는 2026년 11월 15일 NVIDIA Auto Ontology 1.2.0(커밋 c447003)을 Docker 없이 실행하고 OpenAI gpt-6.1-sol 모델을 연결해 얻었습니다. uEngine의 독립 교육 자료이며, NVIDIA와 제휴하거나 NVIDIA의 승인을 받은 자료가 아닙니다. NVIDIA는 NVIDIA Corporation의 상표이며, 그 밖의 제품 이름과 상표는 각 소유자에게 있습니다. 모델이 쓰는 SQL과 답은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("setup", "시작하기"), ("connect", "온톨로지 만들기"), ("compile", "온톨로지 만들기"), ("explore", "온톨로지 만들기"), ("ask", "질문하기"), ("mcp", "다른 도구와 잇기"), ("api", "다른 도구와 잇기"), ("studio", "마무리"), ("troubleshooting", "부록")]),
    "ai-dev-pipeline": dict(name="유엔진 소프트웨어 공장", page="axschool.html", pagelabel="AX School", og="overview.webp", search="검색 (예: 소프트웨어 공장 설치해 줘, 기억해 둬, 스킬로 만들어 줘, 오케스트레이터, 검수 대기, design.md)",
                foot="이 교재의 절차와 수치는 2026년 11~12월 uEngine이 Process GPT Lite와 소프트웨어 공장을 개발하며 실제로 쓴 Claude Code 환경을 바탕으로 했습니다. Claude Code 채팅 장면은 2026년 12월 6일 Claude Code 2.1.333(Opus 5.5)에게 지어낸 실습 저장소(example-org/notes-app)에서 실제로 말로 시켜 얻은 것이고(「한 번에 설치하기」 장은 2026년 12월 14일 빈 폴더에서 이식 템플릿을 한 줄로 받아 Claude Code 2.1.341(Opus 5.5)로 설치한 회차, 「두잎상회에서 그로스 해킹 실습하기」 장은 2027년 1월 2일 새 폴더에 설치한 공개판에서 Claude Code 2.1.358(Sonnet 5.6 · Opus 5.6)로 진행한 두 회차이며, 방문자 2,400명의 수와 비율은 연습용 기록), 일부 명령 출력은 같은 실습의 앞선 회차에서 얻었습니다. 대시보드 화면은 지어낸 예시 데이터로 찍었습니다. 경로 · 계정 · 주소는 일반적인 예로 바꿨고, 사람 이름은 역할이나 지어낸 이름으로 바꿨습니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("bootstrap", "시작하기", "번호 없음"), ("evolution", "시작하기"), ("instructions", "1부 혼자 시작하기"), ("first-skill", "1부 혼자 시작하기"),
                          ("request-change", "2부 요청에서 구현까지"), ("worktrees", "2부 요청에서 구현까지"), ("tests", "2부 요청에서 구현까지"), ("spec", "2부 요청에서 구현까지"), ("review", "2부 요청에서 구현까지"),
                          ("decisions", "3부 남기고 알리기"), ("polish", "3부 남기고 알리기"), ("videos", "3부 남기고 알리기"),
                          ("change-board", "4부 소프트웨어 공장으로 묶기"), ("plan-review", "4부 소프트웨어 공장으로 묶기"), ("accept", "4부 소프트웨어 공장으로 묶기"), ("recording-loop", "4부 소프트웨어 공장으로 묶기"), ("feature-bundle", "4부 소프트웨어 공장으로 묶기"), ("loop", "4부 소프트웨어 공장으로 묶기", "번호 없음"),
                          ("prompts", "부록"), ("work-board", "부록")]),
    "rag-impl": dict(name="RAG 구현 실습 · 파싱에서 에이전트까지", page="axschool.html", pagelabel="AX School", og="rag-ch3-answer-sources.webp", search="검색 (예: Docling, BM25, 리랭커, RRF, SSE, RAGAS, MCP, tool calling)",
                foot="이 교재의 화면과 수치는 2026년 12월 16일 Python 3.12, Chroma 1.5, Docling, BAAI/bge-m3(임베딩), BAAI/bge-reranker-v2-m3, RAGAS 0.4.4, LangGraph, mcp 1.30으로 가상 회사 「한빛전자」의 규정 PDF 5종을 실제로 처리해 얻었습니다. 채팅 모델은 사내 OpenAI 호환 게이트웨이의 추론 모델이며, 모델이 쓰는 문장과 점수는 실행할 때마다 달라질 수 있습니다. 회사와 규정 내용은 모두 가상입니다.",
                chapters=[("index", "시작하기"), ("first-rag", "실습"), ("better-search", "실습"), ("service", "실습"), ("ragas", "실습"), ("agentic", "실습"), ("troubleshooting", "부록", "번호 없음")]),
    "agent-orchestration": dict(name="에이전트 오케스트레이션 실습 · 고정 그래프에서 Deep Agent · SKILL.md까지", page="axschool.html", pagelabel="AX School", og="ao-hybrid.webp", search="검색 (예: LangGraph, deepagents, write_todos, 내려놓기, 서브 에이전트, SKILL.md, interrupt, 토큰)",
                foot="이 교재의 화면과 수치는 2026년 12월 17일 Claude Code 2.1.341(Sonnet 5.5)에 말로만 요청해, Python 3.12, deepagents 0.7.53, LangGraph 1.3.4, LangChain 1.7로 가상 회사 「한빛전자」의 규정 5종을 실제로 처리해 얻었습니다. 채팅 모델은 사내 OpenAI 호환 게이트웨이의 추론 모델이며, 모델이 쓰는 문장 · 호출 수 · 토큰 · 시간은 실행할 때마다 달라질 수 있습니다. 회사 · 사람 · 규정은 모두 가상입니다. 영상 나레이션은 AI 음성입니다.",
                chapters=[("index", "시작하기"), ("fixed-graph", "실습"), ("deep-agent", "실습"), ("context", "실습"), ("skills", "실습"), ("hybrid", "실습"), ("troubleshooting", "부록", "번호 없음")]),
    "claude-code-egov": dict(name="Claude Code 실무 핸즈온 · 전자정부 표준프레임워크", page="axschool.html", pagelabel="AX School", og="cc-ch2-approve.webp", search="검색 (예: 계획 모드, CLAUDE.md, Stop 훅, rtk, /egov-crud, graphify, no verdict)",
                foot="이 교재의 화면과 결과는 2026년 12월 10일 Claude Code 2.1.333(Sonnet 5.5)과 전자정부 표준프레임워크 심플 게시판 예제(실행환경 5.1.0)로 실제로 실행해 얻었습니다. 모델이 쓰는 문장과 결과는 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("setup", "시작하기"), ("plan-auto", "실습 · 계획과 자동 모드"), ("claude-md", "실습 · 메모리"), ("memory", "실습 · 메모리"),
                          ("hooks-test", "실습 · 훅"), ("hooks-rtk", "실습 · 훅"), ("skills", "실습 · 스킬과 그래프"), ("graphify", "실습 · 스킬과 그래프"), ("wrap-up", "마무리"),
                          ("troubleshooting", "부록", "번호 없음")]),
    "php-java-spec-migration": dict(name="PHP → Java 전환 · OpenSpec BDD 검증", page="axschool.html", pagelabel="AX School", og="shop.webp", search="검색 (예: 배송비, 원본 검증, PCOV, 보안, 성능)",
                foot="가상 PHP 레거시를 사용한 로컬 실습입니다. 녹화 실습은 Claude Code에 말로 요청했고, 본문의 수치는 실제 실행 결과입니다. 줄 커버리지 100%는 지정한 범위의 줄을 모두 실행했다는 뜻이며 업무 요구사항의 완전성을 증명하지 않습니다.",
                chapters=[("index", "시작하기"), ("setup", "원본 실행과 이해"), ("explore", "원본 실행과 이해"), ("naive", "그냥 전환"), ("capture-spec", "명세와 테스트"), ("php-tests", "명세와 테스트"), ("php-unit", "명세와 테스트", "번호 없음"), ("coverage", "명세와 테스트"), ("grade-naive", "전환과 채점"), ("java-spec", "전환과 채점"), ("java-unit", "전환과 채점", "번호 없음"), ("performance", "측정"), ("wrap-up", "마무리"), ("troubleshooting", "부록", "번호 없음")]),
    "sales-multi-agent": dict(name="영업 멀티에이전트 실습 · 구글 시트 × Claude Code", page="axschool.html", pagelabel="AX School", og="index-app-today.webp", search="검색 (예: 무상 유지보수, 감사로그, 청구 규칙, 제안서, 무전기)",
                foot="이 교재의 화면과 수치는 2026년 12월 13일 Claude Code 2.1.341(Sonnet 5.5)에 말로만 요청해 실제로 실행해 얻었습니다. 회사 · 고객 · 사람 이름과 금액은 모두 교육용으로 지어낸 것입니다. 모델이 쓰는 문장과 걸리는 시간은 실행할 때마다 달라질 수 있습니다. 영상 나레이션은 AI 음성입니다.",
                chapters=[("index", "시작하기"), ("plan", "시작하기"), ("setup", "1부 장부 세우기"), ("import", "1부 장부 세우기"),
                          ("team", "2부 에이전트 팀"), ("ask", "2부 에이전트 팀"), ("improve", "2부 에이전트 팀"), ("documents", "2부 에이전트 팀"),
                          ("app", "3부 휴대폰으로"), ("worker", "3부 휴대폰으로"), ("wrap-up", "마무리")]),
    "robotics-plugin": dict(name="로봇 없이 배우는 로봇 시뮬레이션 · 딥마인드 로봇 플러그인 × Claude Code", page="axschool.html", pagelabel="AX School", og="pelican-after-push.webp", search="검색 (예: MuJoCo, 제어기, 빙판, 충돌, 공 트랙, 스킬)",
                foot="이 교재의 화면과 수치는 2026년 12월 30일 Claude Code 2.1.358(Sonnet 5.6)에 말로만 요청해 맥(Apple Silicon)에서 Python 3.12, MuJoCo 4.2.0과 구글 딥마인드 로봇 플러그인(커밋 d4a1de7)으로 실제로 실행해 얻은 결과입니다. 모두 시뮬레이션 결과이며 실제 로봇의 성능이나 안전을 뜻하지 않습니다. 모델이 쓰는 문장과 새로 만드는 코드는 실행할 때마다 달라질 수 있습니다. 유엔진의 독립 교육 자료로, 구글과 제휴하거나 구글의 승인을 받은 자료가 아닙니다. 영상 나레이션은 AI 음성입니다.",
                chapters=[("index", "시작하기"), ("setup", "시작하기"), ("pole", "실습 · 제어"), ("pelican", "실습 · 제어"), ("soap", "실습 · 로봇 팔"), ("ball-track", "실습 · 부품 설계"), ("wrap-up", "마무리"), ("troubleshooting", "부록", "번호 없음")]),
    "sales-assistant": dict(name="영업 비서 · 구글 시트 하나로", page="axschool.html", pagelabel="AX School", og="index-chat.webp", search="검색 (예: 회의 녹음, 질문 탭, 폴링, 엑셀 옮기기)",
                foot="이 교재의 화면과 수치는 2026년 12월 13일 Claude Code 2.1.341(만들기는 Opus 5.5, 에이전트 창은 Sonnet 5.5)로 실제로 실행해 얻었습니다. 회사 · 고객 · 사람 이름과 금액, 회의 녹음(합성 음성)은 모두 교육용으로 지어낸 것입니다. 모델이 쓰는 문장과 걸리는 시간은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("build", "만들기"), ("anatomy", "만들기"), ("setup", "쓰기"), ("extend", "확장")]),
    "org-quota-claude": dict(name="국방정원관리체계 온톨로지 · Claude Code × Neo4j × MindsDB", page="axschool.html", pagelabel="AX School", og="quota.png", search="검색 (예: 골든 커맨드, 충원율, MCP)",
                foot="이 교재의 화면과 수치는 2026년 12월 16일 Claude Code 2.1.341(Sonnet 5.5)로 실제로 실행해 얻었습니다. 부대 · 편제 · 정원 · 현원 · 훈령 · 사람 이름은 모두 교육용으로 지어낸 것이며 실제 기관 · 부대와 관계가 없습니다. 외부 전자결재 전송은 포함하지 않습니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("setup", "시작하기"), ("build", "온톨로지 구축"), ("ask", "검증과 실행"), ("act", "검증과 실행")]),
    "org-quota-agentic": dict(name="조직·정원 관리 AI 실습 · Ontological Studio × Process GPT", page="axschool.html", pagelabel="AX School", og="layers.webp", search="검색 (예: 충원율, 제8조, 골든 퀘스천, 가상 클래스, MCP)",
                foot="이 교재의 화면과 수치는 2026년 12월 12~13일 Ontological Studio 0.1.4와 Claude Code 2.1.341(Sonnet 5.5)로 실제로 실행해 얻었습니다. 부대 · 편제 · 정원 · 현원 · 훈령 · 사람 이름은 모두 교육용으로 지어낸 것이며 실제 기관 · 부대 · 사업과 관계가 없습니다. 모델이 쓰는 문장과 결과는 실행할 때마다 달라질 수 있습니다.",
                chapters=[("index", "시작하기"), ("architecture", "시작하기"), ("setup", "시작하기"),
                          ("fabric", "1부 온톨로지 세우기"), ("catalog", "1부 온톨로지 세우기"), ("golden", "1부 온톨로지 세우기"), ("build", "1부 온톨로지 세우기"),
                          ("ask", "2부 쓰고 잇기"), ("actions", "2부 쓰고 잇기"), ("apps", "2부 쓰고 잇기"), ("mcp", "2부 쓰고 잇기")]),
}
KEY = sys.argv[1] if sys.argv[1:] and sys.argv[1] in PRODUCTS else sys.exit(__doc__)
P = PRODUCTS[KEY]
FIRST = 1 if KEY == "erp" else 0
SRC = HERE / KEY / "src"
OUT = HERE.parents[1] / "docs" / KEY
VIDEOS = HERE / KEY / "videos.json"
SITE = f"https://www.uengine.org/docs/{KEY}/"


def page_name(slug):
    return "index.html" if slug == "index" else f"{slug}.html"


def slug_ko(value, separator):
    value = re.sub(r"[^\w\s가-힣-]", "", value).strip().lower()
    return re.sub(r"[\s]+", separator, value)


def steps_items(md_text):
    # <ol class="steps" markdown="1"> 안에서 「1. 첫 줄 + 네 칸 들여 쓴 이어지는 내용」으로 쓴 단계는 md_in_html 이
    # 첫 줄만 <li> 로 만들고 나머지를 들여 쓴 코드 블록으로 바꾼다. <li markdown="block"> 으로 옮긴다(aidlc-handson 의 <li> 방식).
    def items(m):
        inner = m.group(2)
        if "<li" in inner:
            return m.group(0)
        out = []
        for it in re.split(r"(?m)^(?=\d+\. )", inner):
            if not re.match(r"\d+\. ", it):
                continue
            first, _, rest = it.partition("\n")
            first = re.sub(r"^\d+\. ", "", first)
            rest = "\n".join(l[4:] if l.startswith("    ") else l for l in rest.split("\n"))
            out.append(f'<li markdown="block">{first}\n{rest.rstrip()}\n</li>')
        return m.group(1) + "\n" + "\n".join(out) + "\n" + m.group(3)
    return re.sub(r'(<ol class="steps" markdown="1">)(.*?)(</ol>)', items, md_text, flags=re.S)


def render(md_text):
    md_text = steps_items(md_text)
    md = markdown.Markdown(extensions=[
        "fenced_code", "tables", "attr_list", "admonition", "def_list", "md_in_html",
        TocExtension(permalink="#", permalink_class="anchor", toc_depth="2-3", slugify=slug_ko),
        "codehilite",
    ], extension_configs={"codehilite": {"guess_lang": False, "css_class": "hl"}})
    body = md.convert(md_text)
    return body, md.toc_tokens


def figures(body):
    # 문단 하나에 이미지만 있으면 figure 로 — alt 가 캡션이 된다.
    def fig(m):
        attrs = m.group(1)
        alt = re.search(r'alt="([^"]*)"', attrs)
        src = re.search(r'src="([^"]*)"', attrs).group(1)
        cap = alt.group(1) if alt else ""
        return (f'<figure><a href="{src}" target="_blank" rel="noopener" title="크게 보기">'
                f'<img{attrs} loading="lazy" decoding="async"></a>'
                + (f"<figcaption>{cap}</figcaption>" if cap else "") + "</figure>")
    # 목록 항목 안의 그림은 markdown 이 <p> 없이 내보낸다. 둘 다 figure 로.
    return re.sub(r"(?:<p>)?<img([^>]*?)\s*/?>(?:</p>)?", fig, body)


def video(body, v, title):
    # 장 요약(첫 인용문) 바로 아래, 없으면 맨 위
    if v.get("file"):
        def media_path(key, extension):
            path = v[key]
            if not re.fullmatch(r"media/[a-z0-9-]+\." + extension, path) or not (OUT / path).is_file():
                raise ValueError(f"Missing or invalid tutorial media: {path}")
            return html.escape(path, quote=True)

        source = media_path("file", "mp4")
        poster = media_path("poster", "jpg")
        captions = media_path("captions", "vtt")
        label = html.escape(f'{title} — 영상 {v.get("len", "")}')
        frame = (
            f'<div class="video"><video controls playsinline preload="metadata" '
            f'width="1920" height="1080" style="display:block;width:100%;height:100%" '
            f'aria-label="{label}" poster="{poster}">'
            f'<source src="{source}" type="video/mp4">'
            f'<track kind="captions" src="{captions}" srclang="ko" label="한국어">'
            f'<a href="{source}">영상 파일 열기</a></video></div>'
        )
    else:
        frame = (f'<div class="video"><iframe src="https://www.youtube.com/embed/{v["id"]}" '
             f'title="{html.escape(title)} — 영상 {v.get("len", "")}" loading="lazy" allow="accelerometer; clipboard-write; '
             f'encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" '
             f'allowfullscreen></iframe></div>')
    i = body.find("</blockquote>")
    return body[:i + 13] + "\n" + frame + body[i + 13:] if i >= 0 else frame + body


def text_of(body):
    t = re.sub(r"<pre.*?</pre>", " ", body, flags=re.S)
    t = re.sub(r'<a class="anchor"[^>]*>.*?</a>', "", t)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def main():
    tpl = (HERE / "template.html").read_text(encoding="utf-8")
    OUT.mkdir(parents=True, exist_ok=True)
    videos = json.loads(VIDEOS.read_text(encoding="utf-8")) if VIDEOS.exists() else {}
    pages = []
    # 장 하나는 (slug, 부) 또는 (slug, 부, "번호 없음") — 번호 없는 장은 사이드바에 「·」, 머리에 장 번호를 달지 않고
    # 뒤 장들의 번호를 밀지 않는다(이미 찍은 영상이 「제 N 장」으로 부르는 번호를 지키려고 중간에 끼워 넣는 장).
    for slug, part, *opt in P["chapters"]:
        if not (SRC / f"{slug}.md").exists():
            sys.exit(f"원고가 없다: {SRC / (slug + '.md')}")
        raw = (SRC / f"{slug}.md").read_text(encoding="utf-8")
        first, rest = raw.split("\n", 1)
        assert first.startswith("# "), slug
        title = first[2:].strip()
        m = re.match(r"\s*>\s*(.+?)\n\n", rest)  # 첫 인용문 = 장 요약(설명 메타)
        summary = m.group(1).strip() if m else ""
        body, toc = render(rest)
        body = figures(body)
        if slug in videos and (videos[slug].get("id") or videos[slug].get("file")):
            body = video(body, videos[slug], title)
        elif slug in videos:  # 아직 올리지 않은 영상: 자리만 표시(화면에는 안 보임) — 업로드 뒤 id 를 채우고 다시 빌드
            body = f"<!-- video:{slug} pending ({videos[slug].get('len', '')}) -->\n" + body
        pages.append(dict(slug=slug, part=part, title=title, summary=summary, body=body, toc=toc, nonum="번호 없음" in opt))
    n = FIRST
    for p in pages:  # 장 번호 — index 를 0(erp 는 1)으로, 번호 없는 장은 건너뛴다
        p["num"] = 0 if p["nonum"] else n
        n += 0 if p["nonum"] else 1

    # 사이드바 — 파트별, 장 번호는 index 를 0 으로.
    def sidebar(cur):
        out, last = [], None
        for i, p in enumerate(pages):
            if p["part"] != last:
                if last is not None:
                    out.append("</ul>")
                out.append(f'<div class="nav-part">{html.escape(p["part"])}</div><ul>')
                last = p["part"]
            on = ' class="on" aria-current="page"' if p["slug"] == cur else ""
            num = f'<span class="n">{p["num"]:02d}</span>' if p["num"] else '<span class="n">·</span>'
            out.append(f'<li><a href="{page_name(p["slug"])}"{on}>{num}{html.escape(p["title"])}</a></li>')
        out.append("</ul>")
        return "\n".join(out)

    def toc_html(tokens):
        items = []
        for t in tokens:
            items.append(f'<li><a href="#{t["id"]}">{html.escape(html.unescape(t["name"]))}</a>')
            if t["children"]:
                items.append("<ul>" + "".join(
                    f'<li><a href="#{c["id"]}">{html.escape(html.unescape(c["name"]))}</a></li>' for c in t["children"]) + "</ul>")
            items.append("</li>")
        return "<ul>" + "".join(items) + "</ul>" if items else ""

    index = []
    for i, p in enumerate(pages):
        prev = pages[i - 1] if i else None
        nxt = pages[i + 1] if i + 1 < len(pages) else None
        pager = '<nav class="pager">'
        pager += (f'<a class="prev" href="{page_name(prev["slug"])}"><span>이전</span>{html.escape(prev["title"])}</a>' if prev else "<span></span>")
        pager += (f'<a class="next" href="{page_name(nxt["slug"])}"><span>다음</span>{html.escape(nxt["title"])}</a>' if nxt else "<span></span>")
        pager += "</nav>"
        chap = str(p["num"]) if p["num"] else ""
        # page=None 이면 머리 메뉴에 소개 페이지 링크를 두지 않는다(예지보전 교재: AX School 과 무관, 미완성)
        base = tpl if P["page"] else re.sub(r'\n\s*<a class="up" href="\.\./\.\./contents/\{\{page\}\}">\{\{pagelabel\}\}</a>', "", tpl)
        # 휴대폰에서는 머리 메뉴의 링크가 숨으므로 목차 서랍 맨 아래에도 소개 페이지로 돌아가는 단추를 둔다
        sideup = (f'<a class="side-up" href="../../contents/{P["page"]}"><span>돌아가기</span>'
                  f'{P.get("pagelabel", "제품 소개")}</a>') if P["page"] else ""
        note = SRC / (p["slug"] + ".aside.html")
        if note.exists():
            aside = note.read_text(encoding="utf-8")
            style = (SRC.parent / "test-note.css").read_text(encoding="utf-8")
            base = base.replace("</head>", f"<style>{style}</style>\n</head>")
            base = base.replace('<div class="toc-head">', aside + '<div class="toc-head">')
            p["body"] = p["body"].replace("<!-- theory -->", aside)
        out = (base.replace("{{title}}", html.escape(p["title"]))
               .replace("{{product}}", P["name"])
               .replace("{{key}}", KEY)
               .replace("{{page}}", P["page"] or "")
               .replace("{{pagelabel}}", P.get("pagelabel", "제품 소개"))
               .replace("{{og}}", P["og"])
               .replace("{{search}}", P["search"])
               .replace("{{footnote}}", P["foot"])
               .replace("{{desc}}", html.escape(p["summary"] or f'{P["name"]} 튜토리얼'))
               .replace("{{canonical}}", SITE + ("" if p["slug"] == "index" else page_name(p["slug"])))
               .replace("{{part}}", html.escape(p["part"]))
               .replace("{{chap}}", chap)
               .replace("{{sidebar}}", sidebar(p["slug"]))
               .replace("{{sideup}}", sideup)
               .replace("{{toc}}", toc_html(p["toc"]))
               .replace("{{body}}", p["body"])
               .replace("{{pager}}", pager))
        (OUT / page_name(p["slug"])).write_text(out, encoding="utf-8")
        index.append({"u": page_name(p["slug"]), "t": p["title"], "p": p["part"],
                      "h": [html.unescape(t["name"]) for t in p["toc"]], "x": text_of(p["body"])[:4000]})

    (OUT / "assets").mkdir(parents=True, exist_ok=True)
    (OUT / "assets" / "search.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
    light = HtmlFormatter(style="friendly").get_style_defs(".hl")
    dark = HtmlFormatter(style="monokai").get_style_defs("[data-theme=dark] .hl")
    (OUT / "assets" / "code.css").write_text(light + "\n" + dark, encoding="utf-8")
    for f in ("docs.css", "docs.js"):
        (OUT / "assets" / f).write_text((HERE / f).read_text(encoding="utf-8"), encoding="utf-8")
    print(f"{len(pages)} pages → {OUT}")


if __name__ == "__main__":
    main()

# 문제 해결

> 이 교재를 만들면서 실제로 막혔던 부분과 해결 방법을 단계별로 모았습니다. 오류 문구는 검색할 수 있도록 그대로 적었습니다.

## 설치 · 실행

| 증상 | 원인 | 조치 |
|---|---|---|
| 시스템 `python3 --version`이 3.9 | 최신 패키지(Docling, LangGraph, RAGAS)가 3.10~3.11 이상을 요구하는 경우가 많습니다 | `uv venv --python 3.12 .venv`로 새로 받아 씁니다. 이후 `uv pip install --python .venv/bin/python …` |
| 첫 실행이 한참 멈춘 것처럼 보임, `Loading weights`·`unauthenticated requests to the HF Hub` 경고 | 임베딩(bge-m3)·리랭커 모델을 처음 내려받는 중(각 약 2GB). 경고는 무시해도 됩니다 | 기다립니다. 자주 내려받는다면 `HF_TOKEN`을 설정해 속도를 높일 수 있습니다. 사내망이면 프록시나 미러가 필요할 수 있습니다 |
| Docling 변환이 오래 걸림 | 첫 실행에 모델을 받고, 쪽 수에 비례해 오래 걸립니다 | 변환한 마크다운을 저장해 두고 다시 씁니다 |
| `KeyError: 'LLM_BASE_URL'` | 환경 변수를 불러오지 않음 | `set -a; . ./.env; set +a` |

## 연결 · 모델

| 증상 | 원인 | 조치 |
|---|---|---|
| 임베딩 API가 `502 Bad Gateway` | 사내 게이트웨이가 채팅(`/chat/completions`)만 열고 `/embeddings`는 열지 않았습니다(우리 환경) | 이 교재처럼 임베딩은 로컬 모델(sentence-transformers)로 합니다 |
| 첫 글자가 한참 뒤에 나옴 | 추론 모델은 답하기 전에 먼저 생각합니다(`reasoning_content`). 스트림의 `delta.content`는 그 뒤에 옵니다 | 화면에 「검색어」 이벤트를 먼저 보여 줍니다(3장). 빠른 응답이 중요하면 추론이 없는 모델을 씁니다 |
| 401 `Incorrect API key` | 키 만료 또는 오타 | `curl -H "Authorization: Bearer $LLM_API_KEY" $LLM_BASE_URL/models`로 먼저 확인합니다(키를 화면에 출력하지 않습니다) |

## 구축 · 서비스(3장)

| 증상 | 원인 | 조치 |
|---|---|---|
| `RuntimeError: Form data requires "python-multipart" to be installed.` | FastAPI의 파일 업로드가 이 패키지를 씁니다 | `pip install python-multipart` |
| 서버를 띄웠는데 브라우저에 `Not Found` | 그 포트를 이미 다른 프로그램이 쓰고 있어 서버가 뜨지 못했습니다 | `lsof -i :<포트>`로 확인하고 다른 포트로 띄웁니다. 내가 띄우지 않은 프로그램은 끄지 않습니다 |
| 답이 한꺼번에 나옴 | 프록시가 응답을 모아서 보냅니다 | nginx는 `proxy_buffering off` |
| 서버를 다시 켜면 대화 기록이 사라짐 | 이 실습에서는 대화 기록을 서버 메모리에 둡니다 | 운영에서는 DB나 Redis에 저장합니다 |

## 평가(4장)

| 증상 | 원인 | 조치 |
|---|---|---|
| `LLM returned 1 generations instead of requested 3. Proceeding with 1 generations.` | 모델 서버가 한 번에 여러 후보를 생성하는 기능(`n=3`)을 지원하지 않습니다 | 무시해도 됩니다. 점수는 1개 후보로 계산됩니다(분산이 조금 커질 수 있음) |
| 평가가 몹시 느림(질문 20개 × 4지표 ≈ 5분) | 지표마다 LLM을 여러 번 부르고, 추론 모델은 한 번 호출할 때마다 오래 걸립니다 | 먼저 `limit`으로 3개만 돌려 확인하고, 전체는 백그라운드로 돌립니다 |
| `answer_relevancy`가 유독 낮음 | 짧은 답(「1일입니다.」)에서 되짚은 질문이 원래 질문과 멀어집니다 | 질문을 반복하는 한 문장으로 답을 쓰게 합니다(4장) |

## 에이전트 · MCP(5장)

| 증상 | 원인 | 조치 |
|---|---|---|
| `ModuleNotFoundError: No module named 'mcp.server.fastmcp'` | `mcp` 2.x는 `FastMCP`를 `MCPServer`로 이름을 바꿨습니다 | `pip install "mcp<2"`로 1.x를 쓰거나, 2.x 안내에 따라 `MCPServer`로 고칩니다 |
| 클라이언트가 `MCPError: Connection closed` | 서버 프로세스가 시작 직후 종료되었습니다(위 오류 등). 클라이언트에는 서버의 오류 문구가 보이지 않습니다 | 서버를 터미널에서 직접 `python 2_mcp_server.py`로 실행해 오류를 확인합니다 |
| 도구 호출이 일어나지 않음 | 모델이 function calling을 지원하지 않음 | 지원하는 모델로 바꿉니다 |

## 예외 상황

- **네트워크 · 프록시**: 모델 내려받기와 API 호출이 프록시를 거치면 `HTTPS_PROXY`와 `HF_ENDPOINT`를 설정합니다.
- **API 키 만료 · 한도**: 평가(4장)는 호출이 수백 번이므로 한도와 요금을 먼저 확인합니다.
- **메모리 · 디스크**: 임베딩 + 리랭커 + Docling을 함께 올리면 메모리를 많이 씁니다(8GB 이하 환경은 시험하지 않았으므로 부족하면 더 작은 모델로 바꿉니다). 모델 파일만 5GB 안팎입니다.
- **칩 · OS**: 이 교재는 Apple Silicon Mac에서 실행했고 Windows·Linux는 시험하지 않았습니다. Windows에서는 경로 구분자와 `set -a`(bash 전용) 대신 환경 변수를 직접 설정합니다.
- **한글**: PDF에 글꼴이 포함되지 않았거나 스캔본(그림)이면 글자가 나오지 않습니다. 스캔본은 OCR 단계가 필요합니다(이 교재에서는 다루지 않음).

## 알려진 제약

- 실습 문서는 짧고 깨끗한 가상 문서 5개입니다. 하이브리드 · 리랭커의 효과는 문서가 많고 지저분할 때 달라질 수 있습니다.
- RAGAS 점수는 모델이 채점하므로 같은 입력도 실행할 때마다 조금 달라집니다. 작은 차이는 개선으로 보지 마세요.
- Open WebUI, Deepagents, 쿠버네티스 배포, LiteLLM, LangSmith는 이 교재에서 실행하지 않았습니다.

## 이 교재를 찍은 환경

공식 설치법과 다르게 진행한 점이 있습니다. 채팅 모델은 사내 OpenAI 호환 게이트웨이(추론 모델)를 썼습니다. 이 게이트웨이에는 임베딩 API가 없어 임베딩에는 로컬 모델을 썼습니다. 화면은 헤드리스 Chromium(Playwright)으로 찍었습니다.

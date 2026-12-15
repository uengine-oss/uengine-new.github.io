# 실습 환경 세우기

> 이 교재에서 사용할 실습 원천(Oracle · PostgreSQL · MySQL · 업무 시스템 둘 · 연계 MCP), Ontological Studio, Process GPT 를 준비합니다. 실습 원천은 흩어진 원천을 재현한 환경이며, Claude Code 에 한 문장으로 요청해 내려받고 실행합니다.

## 무엇을 준비하나

| 준비물 | 하는 일 | 어디서 |
|---|---|---|
| **실습 원천** `org-quota-lab` | 가상의 정원관리 체계(Oracle), 부대계획 시스템(PostgreSQL), 인사 연계 · 전자결재(MySQL), 부대계획 · 전자결재 업무 시스템(REST), 연계 API MCP, 훈령 · 규정 · 지침 PDF, 예하부대 작업지 | [github.com/uengine-oss/org-quota-lab](https://github.com/uengine-oss/org-quota-lab) — 이 장에서 Claude Code 로 받습니다 |
| **Ontological Studio** 0.1.4 이상 | 데이터 패브릭 · 온톨로지 구축 · 질의 · 액션 · 앱 (3 ~ 10장) | [Ontological Studio 튜토리얼 1장 「설치」](../ontological-studio/install.html) |
| **Process GPT** | 프로세스 · 에이전트 · 할 일 목록 (11 ~ 13장) | [Process GPT 튜토리얼 1장 「설치」](../process-gpt/install.html) |
| **Claude Code** | 이 교재의 모든 「프롬프트」를 받는 코딩 에이전트. Ontological Studio 의 구축 에이전트로도 쓰입니다 | [claude.com/claude-code](https://claude.com/claude-code) |
| Docker Desktop | 실습 원천의 DB 세 개와 업무 시스템을 띄움 | 메모리 여유 3GB 이상 |

!!! note "모든 데이터는 가상입니다"
    부대 이름(가람군단 · 새솔사단 · 푸른여단 …), 편제 · 정원 · 현원, 훈령 · 규정 · 지침, 사람 이름은 교육용으로 지어낸 것이며 실제 기관 · 부대 · 사업과 관계가 없습니다.

## 따라 하기 ① — 실습 원천을 Claude Code 로 받아 띄우기

### ZIP으로 직접 실행하기 {#lab-start}

[실습 전체 ZIP](materials/org-quota-lab.zip)을 풀거나 [GitHub 저장소](https://github.com/uengine-oss/org-quota-lab)를 복제하세요. 두 방법 중 하나만 선택합니다. Docker Desktop을 켜고 macOS 또는 WSL2 터미널에서 압축을 푼 상위 폴더로 이동하세요. Python 3.10 이상이 필요합니다.

```bash
cd org-quota-lab
bash tools/init-env.sh
docker compose up -d
docker compose ps
```

세 DB가 모두 healthy가 되면 최초 설치 때만 `docker restart oql-oracle`을 실행합니다. Oracle이 다시 healthy가 된 뒤 아래 명령으로 확인하세요.

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements-tools.txt
bash verify.sh
```

[초기 설정](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/tools/init-env.sh) · [컨테이너 구성](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/docker-compose.yml) · [점검 스크립트](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/verify.sh) · [실습 자료 목록](index.html#materials)

### 코딩 에이전트로 설치하기

위에서 직접 실행했다면 이 프롬프트는 건너뜁니다.

빈 폴더(예: `~/oqt`)에서 터미널을 열고 `claude` 를 실행합니다. 처음 여는 폴더여서 「이 폴더를 믿느냐」고 물으면 **Yes, I trust this folder** 를 고릅니다. 그다음 이렇게 말합니다.

```text
https://github.com/uengine-oss/org-quota-lab 저장소를 받아서 실습 원천을 띄워 줘. 다 뜨면 점검까지 돌리고, 어떤 데이터베이스 · 업무 시스템 · MCP 가 어느 포트에서 돌고 있는지와 읽기 전용 계정을 표로 정리해 줘.
```

Claude Code 는 다음 작업을 스스로 수행합니다(녹화에서는 1분 남짓 걸렸습니다).

1. 저장소를 받고 README 를 읽어 시작 순서를 파악합니다.
2. `tools/init-env.sh` 로 비밀 값 파일(`.env`)을 만듭니다. 관리자 비밀번호와 키는 무작위로 생성하며 화면에 표시하지 않습니다.
3. `docker compose up -d` 로 DB 세 개와 업무 시스템 둘, 연계 MCP 를 띄우고, 처음 한 번 Oracle 을 다시 시작해 줄인 메모리 설정을 적용합니다.
4. 점검 도구를 실행할 파이썬 가상 환경을 만듭니다. 녹화한 맥에서는 기본 파이썬 3.14 로 가상 환경을 만드는 데 실패해, Claude 가 스스로 3.12 로 바꿔 만들었습니다.
5. `verify.sh` 로 세 DB 의 행 수 · 프로시저 상태, 업무 시스템의 「초안 → 검토 → 상신 → 회수 → 철회」 왕복, 연계 MCP 의 도구 호출까지 확인하고, 점검 중 만든 데이터는 삭제해 원래 상태로 되돌립니다.

### 확인할 것 — 무엇이 어디서 도나

| 구분 | 무엇 | 주소 | 컨테이너 |
|---|---|---|---|
| DB | Oracle Free 23 — 정원관리 체계 | `127.0.0.1:15211`, 서비스 `FREEPDB1` | `oql-oracle` |
| DB | PostgreSQL 16 — 부대계획 시스템 DB | `127.0.0.1:15432`, DB `unitplan` | `oql-postgres` |
| DB | MySQL 8.0 — 인사 연계 · 전자결재 DB | `127.0.0.1:13311` | `oql-mysql` |
| 업무 시스템 | 부대계획 시스템 | `http://127.0.0.1:18101` (`/openapi.json`) | `oql-plan-svc` |
| 업무 시스템 | 전자결재(가상) | `http://127.0.0.1:18102` (`/openapi.json`) | `oql-approval-svc` |
| MCP | 연계 API MCP — 도구 7개 | `http://127.0.0.1:18103/mcp` | `oql-integration-mcp` |

읽기 전용 계정은 세 DB 모두 비밀번호가 `FabricRo2026` 입니다(실습용 고정값, 이 컴퓨터 안에서만 접근할 수 있습니다).

| DB | 계정 | 읽을 수 있는 범위 |
|---|---|---|
| Oracle | `FABRIC_RO` | 스키마 5개(ORG · TOE · QUOTA · CODE · HIST)의 모든 테이블 · 뷰, 읽기만 하는 프로시저 |
| PostgreSQL | `fabric_ro` | `plan` · `budget` 의 모든 테이블, 예산 계산 함수 |
| MySQL | `fabric_ro` | `pers` · `eapv` 의 모든 테이블 |

![점검이 끝난 뒤 Claude Code 의 보고 — 세 원천 · 업무 시스템 · 연계 MCP 가 모두 통과](img/setup-verify.webp)


!!! warning "막히면"
    - **`docker compose` 가 오래 멈춰 있습니다** — 처음에는 Oracle 이미지(약 1.5GB)를 받고 초기화 스크립트를 돌리느라 몇 분 걸립니다. Claude 에게 「오라클 로그 보면서 기다려 줘」라고 하면 준비 문구(`DATABASE IS READY TO USE`)를 보고 이어 갑니다.
    - **포트가 이미 쓰이고 있습니다** — 15211 · 15432 · 13311 · 18101 ~ 18103 중 하나를 다른 프로그램이 쓰면 그 컨테이너가 뜨지 않습니다. 「어떤 프로그램이 그 포트를 쓰는지 보고, 겹치지 않는 포트로 바꿔 줘」라고 요청합니다. 바꾼 포트는 3장부터 그대로 써야 합니다.
    - **파이썬 가상 환경 만들기 실패** — 녹화처럼 Claude 가 다른 버전으로 다시 만듭니다. 직접 하려면 파이썬 3.10 ~ 3.13 이 필요합니다.

## 따라 하기 ② — Ontological Studio 에 실습 프로젝트 만들기

Ontological Studio 를 설치해 처음 열면 홈에 카드 여덟 개(온톨로지 구축 · 질의·액션 · 데이터소스 · Ontological Portal · 앱 빌더 · 품질 검수 · 시스템 등록 · 설정)가 보이고, 왼쪽 아래에 **에이전트 Claude Code** 가 표시됩니다. 이 컴퓨터의 Claude Code 가 Studio 의 구축 · 질의 에이전트로 동작한다는 뜻입니다.

<ol class="steps" markdown="1">
<li>왼쪽 위 <b>프로젝트</b>(처음엔 「기본 프로젝트」)를 누르고 <b>새 프로젝트</b>를 고릅니다.</li>
<li>이름 <code>조직·정원 관리</code>, 설명 <code>부대 · 편제 · 정원 · 현원 · 부대계획 (실습용 가상 데이터)</code> 을 적습니다.</li>
<li><b>예제 포함</b>은 끈 채로 둡니다 — 이 교재는 빈 프로젝트에서 시작합니다. 예제(공급망 운영)의 클래스 이름과 섞이지 않게 하려는 것입니다.</li>
<li><b>만들고 열기</b>를 누릅니다. 열려 있던 탭은 닫힌다고 물으면 확인합니다.</li>
</ol>

프로젝트마다 데이터소스 · 온톨로지 · 대화 · 앱 · 시스템 등록 · 실행 기록이 따로 저장됩니다.

![「조직·정원 관리」 프로젝트를 만든 Ontological Studio 홈](img/setup-studio-home.webp)


## 따라 하기 ③ — Process GPT 준비

Process GPT 는 [Process GPT 튜토리얼 1장](../process-gpt/install.html)대로 설치하고, 관리자로 로그인할 수 있으면 됩니다. 11장에서 정원 담당자 · 정원 관리 책임자 계정을 동료로 등록하고, 12장에서 AI 에이전트 둘을 만듭니다.

!!! note "이 교재를 찍은 환경"
    Ontological Studio 0.1.4(맥 Apple Silicon), Claude Code 2.1.341(Sonnet 5.5), Process GPT 는 공개 저장소의 main 버전을 개발 모드로 실행했습니다(Supabase · LiteLLM · MCP 허브는 Docker). 실습 원천은 공개 저장소의 첫 버전입니다.

!!! exercise "확인 문제"
    1. 실습 원천의 정원(Quota)과 현원(Strength)은 각각 어느 DB 에 있나요?
    2. 읽기 전용 계정만 쓰는데도 3장에서 데이터를 「연결」할 수 있는 까닭은 무엇일까요?

<details class="answer" markdown="1"><summary>정답</summary>

1. 정원은 Oracle 의 `QUOTA.TB09`, 현원은 MySQL 의 `pers.tb33` 입니다. 서로 다른 회사의 DB 에 나뉘어 있으므로, 두 데이터를 연결하는 조회는 데이터 패브릭이 맡습니다.
2. 데이터 패브릭은 원천을 읽기만 하며, 행을 복사하거나 쓰지 않습니다. 원천에 쓰는 일(부대계획 등록 · 결재 상신)은 업무 시스템의 API 가 맡습니다(8장).
</details>

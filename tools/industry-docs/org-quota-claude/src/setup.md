# 두 서비스를 띄우고 원천 확인하기

> 터미널에서는 `claude`만 직접 실행합니다. 저장소 받기, 암호 만들기, Docker 실행, 표 대조는 모두 Claude Code에 말로 맡깁니다. Docker, uv, Git이 설치된 macOS·Linux·WSL에서 진행합니다.

## 준비물

[Docker](https://docs.docker.com/get-started/get-docker/)와 [uv](https://docs.astral.sh/uv/getting-started/installation/), [Claude Code](https://code.claude.com/docs/en/quickstart)를 설치하고 Claude Code에 로그인합니다. 실습용 빈 폴더를 하나 만들어 그 안에서 `claude`를 실행합니다. 처음 여는 폴더에서는 신뢰 확인 창이 뜹니다. **Yes, I trust this folder**를 고릅니다.

![처음 여는 폴더의 신뢰 확인 창](img/setup-trust.webp)

## 1. 저장소를 받고 환경을 세우게 합니다

```text
https://github.com/uengine-oss/ontological-studio-skills 저장소를 하위 폴더 없이 지금 폴더에 바로 받아 줘. 그다음 README와 tutorial/setup.md 를 읽고 환경을 준비해 줘. 처음 설치라 .env 의 Neo4j 암호는 네가 만들어 저장하되 내게 보이거나 채팅에 출력하지는 마. Docker 로 Neo4j 와 MindsDB 를 띄워 정상 기동을 확인하고, CSV 8개가 MindsDB 표로 올라가 행 수가 맞는지까지 확인해 표로 알려 줘.
```

녹화에서는 약 1분 만에 끝났습니다. Claude는 저장소를 받고 `.env`를 만든 뒤 `docker compose up -d`로 두 서비스를 올립니다. Neo4j의 Started 로그와 MindsDB의 HTTP 응답을 기다린 다음 `uv run lab.py load`로 [CSV 원본](https://github.com/uengine-oss/ontological-studio-skills/tree/main/data)을 files에 등록하고 SQL로 다시 읽어 모든 행을 대조합니다. 마지막 답변에 아래 표가 나오면 됩니다. A1110의 K11은 11명, K12는 9명입니다. 이 두 값은 이후 초안의 변경 전 정원이 됩니다.

![8개 표 행수 대조 — 합계 3,557](img/setup-table.webp)

|표 이름에서 oq_ 뒤의 부분|행 수|한 행의 의미|
|---|---:|---|
|units / ranks / positions|86 / 13 / 48|부대 / 계급과 단가 / 직위와 계급 범위|
|roster / reviews|1,197 / 5|현행 편제표의 직위 / 심의 이력|
|quotas / staff|719 / 1,444|부대·계급별 정원 / 기준일별 현원|
|plans|45|계획별 계급 증감 한 줄|

Claude가 암호를 화면에 내보내지 않았는지도 확인하세요. `.env`는 저장소에 올라가지 않도록 `.gitignore`에 들어 있고 기존 볼륨을 쓰는 동안 그대로 두어야 합니다.

## 2. Claude Code를 다시 열고 Neo4j MCP를 연결합니다

저장소가 생겼으니 Claude Code를 한 번 종료하고(`/exit`) 같은 폴더에서 다시 `claude`를 실행합니다. 이제 [프로젝트 MCP 설정](https://github.com/uengine-oss/ontological-studio-skills/blob/main/.mcp.json)과 스킬 네 개를 불러옵니다. **New MCP server found in this project: neo4j** 창이 뜨면 **Use this MCP server**를 고릅니다. 
![새 MCP 서버 허용 창](img/setup-mcp-dialog.webp)

MCP 설정은 `.env`를 직접 읽으므로 환경 변수를 따로 내보낼 필요가 없습니다.

```text
neo4j 도구로 RETURN 1 AS connected 를 실행해 연결을 확인하고, 이 서버에 쓰기 도구가 있는지도 알려 줘.
```

![neo4j 연결 확인 — 1, 읽기 도구 둘](img/setup-mcp.webp)

1이 나오고 `get-schema`와 `read-cypher` 두 도구만 있으면 됩니다. 아직 데이터가 없어도 정상입니다. 쓰기 도구도 의도적으로 제공하지 않습니다. 그래프 적재와 초안 변경은 저장소의 실행기(`lab.py`)가 맡고 MCP는 읽기만 합니다.

## 막히면

!!! warning "막히면"
    증상, 원인, 조치를 Claude에게 그대로 말해도 됩니다. 자주 발생하는 사례는 다음과 같습니다.

    - **서브넷 충돌(`Pool overlaps with other one on this address space`)**: 이미 사용 중인 사설 대역입니다. Claude에게 "compose.yaml의 서브넷을 쓰지 않는 대역으로 바꿔 줘"라고 합니다.
    - **포트 사용 중(47334, 17687, 17474)**: "그 포트를 쓰는 프로세스를 알려 주고, 내가 시작하지 않은 것은 건드리지 마"라고 요청합니다.
    - **Neo4j 인증 오류**: `.env`를 만든 폴더인지 확인하고 "Neo4j 컨테이너가 .env 암호로 시작됐는지 확인해 줘"라고 합니다. 볼륨이 예전 암호로 만들어진 경우 새 프로젝트 이름으로 시험합니다. 암호를 채팅에 붙여 넣지 마세요.
    - **표 대조 실패**: 예제는 고정 스냅샷 전용입니다. 같은 이름의 다른 파일이 있는지 Claude에게 비교하게 하세요. 변경 실험은 다른 포트와 새 Compose 프로젝트에서 합니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>Q1. 표 8개의 행 수를 합하면 몇 행인가요? (정답 보기)</summary>

86+13+48+1,197+5+719+1,444+45 = 3,557행입니다. 인계서의 "CSV 3,557행"과 같습니다.
</details>

<details class="answer" markdown="1">
<summary>Q2. Claude Code를 다시 열지 않고 같은 창에서 계속하면 어떤 일이 생기나요?</summary>

세션 시작 시 읽은 프로젝트 MCP와 스킬만 쓸 수 있어, 저장소를 받아도 neo4j 도구가 보이지 않습니다. 다시 여는 것이 가장 빠릅니다.
</details>

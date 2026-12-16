# 두 서비스를 띄우고 원천 확인하기

> Docker Compose, Git, uv와 Claude Code가 설치된 macOS·Linux 또는 WSL 터미널에서 진행합니다. 다음 명령은 복제한 저장소 루트에서 실행합니다.

## 전용 환경 만들기

[Docker](https://docs.docker.com/get-started/get-docker/)와 [uv](https://docs.astral.sh/uv/getting-started/installation/), [Claude Code](https://code.claude.com/docs/en/quickstart)를 준비합니다. 설치한 뒤 Claude Code에 로그인합니다.

```bash
git clone https://github.com/uengine-oss/ontological-studio-skills.git
cd ontological-studio-skills
umask 077
test -f .env || echo "NEO4J_PASSWORD=$(openssl rand -hex 16)" > .env
set -a
. ./.env
set +a
docker compose up -d
docker compose ps
docker compose logs --tail 8
```

Neo4j의 Started와 MindsDB의 HTTP 시작 로그를 기다립니다. 새 터미널에서는 저장소로 이동해 set -a부터 set +a까지 다시 실행하세요. 기존 볼륨을 유지하는 동안 .env 암호도 그대로 둡니다. 두 서비스는 로컬 주소에만 연결합니다.

## MindsDB로 데이터 읽기

```bash
uv run lab.py load
curl -sS http://127.0.0.1:47334/api/sql/query -H 'Content-Type: application/json' -d '{"query":"SELECT * FROM files.oq_quotas WHERE uid = \u0027A1110\u0027"}'
```

첫 명령은 [CSV 원본](https://github.com/uengine-oss/ontological-studio-skills/tree/main/data)을 files에 등록하고 SQL로 다시 읽어 모든 행을 대조합니다. 두 번째 명령에서 A1110의 K11은 11명, K12는 9명입니다. 이 두 값이 나중에 초안의 변경 전 정원이 됩니다.

|표 이름에서 oq_ 뒤의 부분|행 수|한 행의 의미|
|---|---:|---|
|units / ranks / positions|86 / 13 / 48|부대 / 계급과 단가 / 직위와 계급 범위|
|roster / reviews|1,197 / 5|현행 편제표의 직위 / 심의 이력|
|quotas / staff|719 / 1,444|부대·계급별 정원 / 기준일별 현원|
|plans|45|계획별 계급 증감 한 줄|

## Claude Code 연결

```bash
claude
```

[프로젝트 MCP 설정](https://github.com/uengine-oss/ontological-studio-skills/blob/main/.mcp.json)을 검토해 neo4j 사용을 허용합니다. Claude Code에서 /mcp 로 연결을 확인하고 다음을 입력합니다.

```text
neo4j의 read-cypher로 RETURN 1 AS connected 를 실행해 줘.
현재 서버에 쓰기 도구가 있는지도 알려 줘.
```

1이 나오고 get-schema와 read-cypher가 보이면 됩니다. 아직 데이터가 없어도 정상입니다. GDS 버전 탐색 경고는 이 실습의 질의에 영향을 주지 않습니다.

## 연결이 되지 않을 때

- 포트 47334, 17687, 17474가 비어 있는지 확인합니다. 서브넷 충돌이면 compose.yaml의 10.241.217.0/28을 환경에서 쓰지 않는 사설 대역으로 변경합니다.
- 인증 오류가 나면 .env를 만든 터미널에서 환경 변수를 다시 불러오고 Claude Code를 재시작합니다. 비밀번호를 채팅에 붙여 넣지 마세요.
- 표 대조가 실패하면 기존 파일과 같은 이름으로 다른 데이터가 들어 있는지 확인합니다. 예제는 고정 스냅샷 전용입니다. 변경 실험은 다른 포트와 새 Compose 프로젝트, 별도 볼륨에서 진행하세요.

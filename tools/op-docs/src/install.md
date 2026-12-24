# 설치

> Linux 서버에 Ontologic Platform을 설치하고 서비스로 등록합니다. 사용자라면 [4장](tour.html)부터 읽어도 됩니다.

## 요구 사항

| 항목 | 내용 |
|---|---|
| 운영체제 | Linux. Ubuntu에서 개발하고 운영합니다 |
| Node.js | 22.13 이상 |
| Ontological Studio 저장소 | 실행부(`runtime/`)와 프런트엔드를 미리 빌드해 둡니다 |
| Supabase | 계정 연동과 발행본 저장소로 씁니다. 이미 쓰는 계정 시스템이 있으면 [3장](accounts.html)을 먼저 보세요 |
| 메모리 | 열려 있는 프로젝트마다 약 510MB |
| 선택 | HashiCorp Vault(계정 정보 보관), bubblewrap(질의 에이전트 격리), uv(Python 도구 시험) |

!!! note "저장소 접근"
    Platform 저장소는 현재 공개되어 있지 않습니다. 설치하려면 [문의하기](../../contents/contactus.html)로 접근 권한을 요청하세요. 아래 명령은 저장소를 받아 `ontological-platform` 폴더에 들어온 상태에서 시작합니다.

## 1. 발행본 저장소 만들기

Studio가 올린 발행본은 계정 연동에 쓰는 Supabase의 Storage에 저장됩니다. 저장소의 `supabase/` 폴더에 있는 SQL 두 개를 그 Supabase의 데이터베이스에 순서대로 한 번씩 적용하세요.

| 파일 | 하는 일 |
|---|---|
| `001_ontologic_projects_bucket.sql` | 비공개 버킷 `ontologic-projects`를 만들고 접근 정책을 겁니다. 파일 하나의 크기는 50MB까지입니다 |
| `002_ontologic_projects_shared_layout.sql` | Studio 앱이 올린 발행본을 Platform 관리자가 볼 수 있게 정책을 바꿉니다 |

두 번째 파일을 빠뜨리면 Studio에서는 발행이 끝났는데 Platform 목록에는 보이지 않습니다.

## 2. 의존성과 설정 파일

```bash
npm ci && npm --prefix web ci

mkdir -p ~/.local/share/ontologic-platform
chmod 700 ~/.local/share/ontologic-platform
cp server/platform.env.example ~/.local/share/ontologic-platform/platform.env
```

`platform.env`를 열어 다음 값을 넣습니다.

| 설정 | 넣을 값 |
|---|---|
| `SUPABASE_URL` | 계정 시스템의 Supabase 주소 |
| `SUPABASE_PUBLISHABLE_KEY` | 그 Supabase의 공개용(publishable·anon) 키 |
| `OGP_AUTH_TENANTS` | 접속을 허용할 조직. 여러 개면 쉼표로 구분 |
| `PROCESS_GPT_LOGIN_URL` | 계정 시스템의 로그인 화면 주소 |

계정 시스템이 갖춰야 할 조건과 확인 방법은 [3장](accounts.html)에서 설명합니다. 나머지 설정은 [20장](reference.html)에 있습니다.

!!! warning "여기에는 service_role 키를 넣지 않습니다"
    `SUPABASE_PUBLISHABLE_KEY`에는 공개용 키를 넣습니다. service_role 키는 Studio의 발행 창과 **관리 › 데이터 갱신**에서만 씁니다.

## 3. 실행부 고정과 화면 요소 복사

```bash
export OGP_STUDIO_SRC=~/ontological-studio   # 빌드해 둔 Studio 저장소
bash scripts/pin-runtime.sh                   # 실행부를 복사해 버전을 고정
bash scripts/sync-studio-ui.sh                # 화면 요소를 복사
```

`sync-studio-ui.sh`는 Studio 저장소가 `sources/SOURCES.md`에 적힌 커밋일 때만 복사합니다. 다른 커밋에서 복사하려면 `OGP_SYNC_ANY_COMMIT=1`을 지정하세요.

## 4. 시험 실행

```bash
bash scripts/dev.sh
```

게이트웨이가 `29080`, 개발용 화면이 `29173` 포트에서 시작합니다. 계정을 연동하기 전에 먼저 확인하려면 로그인을 끄고 시작할 수 있습니다.

```bash
OGP_AUTH=off OGP_DEV_USER=dev-admin:admin@example.com:admin bash scripts/dev.sh
```

!!! warning "로그인을 끈 채로 운영하지 마세요"
    `OGP_AUTH=off`이면 접속한 모든 사람을 관리자 한 명으로 봅니다. 개발용 PC에서만 쓰세요. 이 상태에서는 Storage의 발행본 목록도 볼 수 없습니다.

## 5. 서비스로 등록

유닛 파일 `scripts/ontologic-platform.service`에는 개발 서버의 사용자 이름과 경로가 적혀 있습니다. 먼저 자기 서버에 맞게 고친 뒤 실행하세요.

```bash
npm run build:web
bash scripts/install-systemd.sh --dry-run    # 포트, Node.js, 빌드 상태만 점검
bash scripts/install-systemd.sh              # 설치하고 시작
```

끝나면 상태를 확인합니다.

```bash
curl -s http://127.0.0.1:29080/healthz
```

브라우저에서 `http://<서버>:29080`을 열어 로그인 화면이 나오면 설치가 끝났습니다.

## 6. 계정 정보를 Vault에 보관하기 (선택)

데이터 소스 비밀번호와 API 키는 기본 설정에서 서버의 비밀 파일(권한 `0600`)에 저장됩니다. HashiCorp Vault에 보관하려면 다음 순서로 바꿉니다.

<ol class="steps" markdown="1">
<li markdown="1">`bash scripts/install-vault.sh`를 실행합니다. Vault는 서버 안(`127.0.0.1:29599`)에서만 열립니다.</li>
<li markdown="1">`platform.env`에 `OGP_SECRET_STORE=vault`를 넣습니다.</li>
<li markdown="1">Platform을 다시 시작합니다: `sudo systemctl restart ontologic-platform`</li>
<li markdown="1">`curl -s http://127.0.0.1:29080/healthz | jq .secrets`로 연결 상태를 확인합니다.</li>
</ol>

## 네트워크

| 포트 | 용도 | 공개 범위 |
|---|---|---|
| 29080 | 화면, API, MCP | 사용자에게 공개 |
| 29400~29599 | 프로젝트별 워커. Vault는 29599 | 서버 안에서만 |

Platform 자체는 HTTP로 응답합니다. 사내망 밖에서 접속하게 하려면 앞에 HTTPS 프록시를 두세요.

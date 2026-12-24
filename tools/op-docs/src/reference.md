# 설정과 명령 모음

> 설정 이름, 명령, 포트를 한곳에 모았습니다. 설치와 운영을 하면서 찾아보세요.

## 설정 파일

설정은 `~/.local/share/ontologic-platform/platform.env`에 씁니다. 같은 이름의 환경변수가 있으면 환경변수를 먼저 씁니다. 바꾼 뒤에는 서비스를 다시 시작하세요.

### 기본

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `OGP_DATA_DIR` | `~/.local/share/ontologic-platform` | 데이터 폴더 |
| `OGP_PORT` | `29080` | 밖으로 여는 포트 |
| `OGP_BIND` | `0.0.0.0` | 접속을 받을 주소 |
| `OGP_INTERNAL_PORT_RANGE` | `29400-29599` | 서버 안에서만 쓰는 포트 범위 |

### 로그인

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `SUPABASE_URL` | — | 계정 시스템의 Supabase 주소 |
| `SUPABASE_PUBLISHABLE_KEY` | — | 공개용(anon) 키 |
| `SUPABASE_JWT_SECRET` | — | HS256으로 서명하는 Supabase일 때만 |
| `OGP_AUTH` | `supabase` | `off`는 개발용 |
| `OGP_AUTH_TENANTS` | — | 접속을 허용할 조직. 비우면 가리지 않음 |
| `OGP_SESSION_HOURS` | `12` | 로그인 유지 시간 |
| `PROCESS_GPT_LOGIN_URL` | 같은 호스트의 `:8088/auth/login` | 계정 시스템의 로그인 화면 주소 |

### 발행본과 버전

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `OGP_PACKAGES_BUCKET` | `ontologic-projects` | 발행본 버킷 이름 |
| `OGP_KEEP_VERSIONS` | `3` | 보관하는 버전 수 |
| `OGP_FABRIC_TIMEZONE` | `UTC` | 데이터 소스 SQL의 날짜 기준 시간대 |

### 계정 정보와 LLM

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `OGP_SECRET_STORE` | `file` | 계정 정보 저장소. `file` 또는 `vault` |
| `OGP_VAULT_ADDR` | `http://127.0.0.1:29599` | Vault 주소 |
| `OGP_LLM_KEY_REQUIRED` | `on` | 프로젝트마다 LLM 키를 요구 |

### 워커와 실행부

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `OGP_MAX_WORKERS` | `4` | 동시에 열어 두는 프로젝트 수 |
| `OGP_WORKER_IDLE_MINUTES` | `30` | 쉬는 워커를 끄기까지의 시간(분) |
| `OGP_RUNTIME_REPO` | Studio 저장소 | 실행부 업데이트를 받는 저장소 |

### 데이터 갱신과 감사

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `OGP_DATA_JOBS` | `on` | `off`면 주기 실행을 멈춤. 수동 실행은 가능 |
| `OGP_DATA_JOBS_TZ` | 서버 시간대 | 「매일」 실행 시각의 시간대 |
| `OGP_DATA_JOB_RUN_MINUTES` | `20` | 작업 한 번의 시간 한도(분) |
| `OGP_DATA_JOB_WEB` | `on` | `off`면 외부 자료 조회를 끔 |
| `OGP_AUDIT_RETENTION_DAYS` | `0` | 감사 로그 보존 일수. `0`이면 계속 보관 |

## 명령

Platform 저장소 폴더에서 실행합니다.

| 하고 싶은 일 | 명령 |
|---|---|
| 개발용으로 실행 | `bash scripts/dev.sh` |
| 화면 빌드 | `npm run build:web` |
| 설치 점검 | `bash scripts/install-systemd.sh --dry-run` |
| 서비스 설치 | `bash scripts/install-systemd.sh` |
| 서비스 다시 시작 | `sudo systemctl restart ontologic-platform` |
| 상태 확인 | `curl -s http://127.0.0.1:29080/healthz` |
| 실행부 고정 | `bash scripts/pin-runtime.sh` |
| 받아 둔 실행부 목록 | `bash scripts/pin-runtime.sh --list` |
| Vault 설치 | `bash scripts/install-vault.sh` |
| 명령으로 발행 | `tools/run ogp_publish --project <Studio 프로젝트 id> --email <관리자 계정>` |

## 제한 값

| 항목 | 값 |
|---|---|
| Storage에 올리는 발행본 파일 | 50MB |
| 액션 계획의 유효 시간 | 10분 |
| Agent 실행 시간 | 3분 |
| 한 사람이 동시에 실행하는 Agent | 프로젝트마다 2개 |
| MCP 결과 | 5,000행 |
| 감사 로그 CSV | 10,000행 |
| 데이터 이력 수집 주기 | 최소 5분 |
| 데이터 갱신 간격 | 최소 15분 |

## 라이선스

Ontologic Platform은 [유엔진솔루션즈](https://www.uengine.org)가 개발합니다. GNU AGPL v3와 제7조에 따른 추가 조건이 적용됩니다. 화이트 라벨, OEM, AGPL 의무가 없는 사용에는 상용 라이선스가 필요합니다. 자세한 내용은 [문의하기](../../contents/contactus.html)로 알려 주세요.

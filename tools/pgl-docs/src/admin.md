# 운영과 보안

> 사내에 Process GPT Lite를 설치해 운영하는 담당자를 위한 장입니다. 팀원과 역할, 관리자, 키가 있는 곳, 데모 로그인 끄기, 보관함 암호화와 키 교체, 백업과 업그레이드, 업그레이드 전 회귀 테스트, 개인정보를 지키는 기본값을 차례로 봅니다.

앞 장에서 본 구성 요소를 사내에서 실제로 운영할 때 챙길 것을 모았습니다. 설치 자체는 [1장](install.html)에서 했으니, 여기서는 설치 뒤의 일 — 사람과 권한, 비밀 값, 백업과 업그레이드 — 을 다룹니다.

## 팀원과 역할

「설정 › 팀·역할」에서 두 가지를 정합니다.

| 항목 | 내용 |
|---|---|
| **팀원** | 관리자가 이름과 이메일로 추가합니다. 아직 한 번도 로그인하지 않은 사람도 계정이 먼저 만들어져, 첫 방문 전부터 일을 받을 수 있습니다. 로그인한 사람은 팀 목록을 처음 열 때 스스로 팀에 들어갑니다. 관리자가 뺀 사람은 다시 로그인해도 저절로 들어오지 않고, 관리자가 다시 추가해야 합니다 |
| **역할 담당** | 프로세스 단계는 그 역할을 맡은 팀원에게 가고, 그 사람의 홈에 알림이 갑니다. 비워 두면 일을 시작한 사람(예약을 건 사람)이 맡습니다. 정하는 순서는 **프로세스별 지정 → 전체 기본 → 시작한 사람**입니다([19장](process-run.html)) |

스킬 쪽에는 **에이전트 담당자**가 따로 있습니다. 공유된 스킬의 개선 제안은 스킬을 만든 사람과 그 스킬을 가진 에이전트의 담당자만 반영할 수 있습니다([10장](skills.html)).

### 누가 바꿀 수 있나

| 바꾸는 것 | 할 수 있는 사람 |
|---|---|
| 팀원 추가·빼기 (`POST`·`DELETE /api/team`) | 관리자 |
| 역할 담당 — 전체 기본값 (`PUT /api/roles`, 모든 프로세스에 걸림) | 관리자 |
| 역할 담당 — 한 프로세스만 (`PUT /api/roles`에 `defId`) | 그 프로세스의 담당자(소유자, `proc_def.owner`)와 관리자. 담당자가 정해지지 않은 프로세스는 Process GPT와 같이 누구나 |

관리자가 아니면 「설정 › 팀·역할」이 읽기 전용으로 열립니다(“팀원 추가·빼기와 역할 담당 지정은 관리자만 할 수 있어요…”, [19장](process-run.html)의 사진). 서버도 같은 규칙으로 확인하므로 API로 직접 불러도 “관리자만 바꿀 수 있어요.”로 거절됩니다. 프로세스별 담당은 현재 버전의 Lite 화면에 칸이 없으므로, 위 API에 `{"defId": "<프로세스 id>", "role": "<역할 이름>", "userId": "<사용자 id>"}`를 보내 정합니다. 팀에서 뺀 사람은 맡던 역할 담당에서도 빠집니다.

## 관리자

관리자는 Process GPT의 사용자 표(`users.is_admin`)와 테넌트의 소유자(`tenants.owner`)로 정합니다. 설치 번들은 설치할 때 입력한 **첫 관리자 이메일**(`ADMIN_EMAIL`)을 관리자로 만듭니다. 관리자가 한 명도 없는 테넌트(소스에서 직접 띄운 개발 설치 등)에서는 **처음 로그인한 사람**이 관리자가 됩니다. 그러니 개발 설치를 여럿이 쓰게 하기 전에 운영 담당자가 먼저 로그인해 두세요.

| 관리자만 할 수 있는 것 | 장 |
|---|---|
| 팀원 추가·빼기, 회사 전체 역할 담당 지정 | 이 장 위, [19장](process-run.html) |
| 프로세스 마이닝 추천 보기, 정식 등록, 보류 | [20장](mining.html) |
| 모든 프로세스 인스턴스와 그 산출물 보기 (보통은 참여자·담당자만) | [19장](process-run.html) |
| 남의 작업실 열기 (보통은 단계 담당자·참여자·대화 주인만) | [25장](workroom.html) |

## 키는 어디에 있나

개발 설치에서 중계 서버는 설정을 **환경 변수 → `server/.env` → Process GPT 폴더의 `.env`** 순서로 읽습니다. 비밀 값을 Lite 쪽에 다시 복사하지 않고 Process GPT의 것을 그대로 씁니다. 설치 번들은 `install/.env` 하나에 모읍니다. 이 파일은 처음 설치할 때 권한 0600으로 만들어지고 비밀 값이 자동으로 채워지며, 업그레이드해도 그대로 남습니다.

| 무엇 | 개발 설치 | 설치 번들 (`install/.env`) |
|---|---|---|
| LLM 주소·키·모델 | `PRO_LLM_BASE_URL`, `PRO_LLM_API_KEY`, `PRO_LLM_MODEL`, `PRO_LLM_FAST_MODEL` (없으면 Process GPT의 키) | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`, `LLM_FAST_MODEL` |
| DB·로그인 서버 | Process GPT `.env`의 `POSTGRES_PASSWORD`, `ANON_KEY`, `SERVICE_ROLE_KEY` | `POSTGRES_PASSWORD`, `JWT_SECRET`, `ANON_KEY`, `SERVICE_ROLE_KEY` (자동 생성) |
| 보관함 마스터 키(KEK) | `server/.vault-keyring.json` (0600) 또는 `PRO_VAULT_KEK` | `VAULT_KEK` (자동 생성) |
| 예약 콜백 비밀 | `PRO_CRON_SECRET` | `CRON_SECRET` (자동 생성) |
| Google 로그인·메일 연결 | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (회사 Google 연결 클라이언트를 넣으면 그 값이 먼저) | 같은 이름 |
| 회의 받아쓰기 | `PRO_TRANSCRIBE_API_KEY` | `TRANSCRIBE_API_KEY` |

사용자 각자의 비밀(커넥터 토큰, Google 메일 연결 토큰, 사이트 로그인, 카드)은 설정 파일이 아니라 **그 사람의 보관함**에 암호문으로 들어갑니다.

!!! warning "개발 설정을 그대로 공유 서버에 쓰지 마세요"
    `PRO_CRON_SECRET`은 비워 두면 코드에 적힌 기본값을 씁니다. 여러 사람이 쓰는 서버라면 직접 정한 값으로 바꾸세요. 설치 번들은 설치할 때 무작위 값을 만듭니다.

## 회사 Google 연결 클라이언트

메일 연결에 쓰는 Google OAuth 클라이언트는 서버 설정 파일 대신 **회사 관리 화면**에서 넣을 수도 있습니다. 여러 회사가 한 서버를 함께 쓰는 곳(예: `<회사>.process-gpt.io/lite`)에서는 이 방법만 씁니다. 회사마다 자기 클라이언트를 둘 수 있습니다.

<ol class="steps">
<li>「설정 › 시스템 설정 › 회사 Google 연결」을 엽니다(회사 관리자에게만 보입니다).</li>
<li>화면에 보이는 <b>리디렉션 URI</b>를 「복사」해, Google Cloud 콘솔의 해당 OAuth 클라이언트에 「승인된 리디렉션 URI」로 추가합니다. 예: <code>https://uengine.process-gpt.io/lite/api/auth/google/callback</code></li>
<li>Client ID와 Client secret을 넣고 「저장」합니다. Client secret은 다시 보여 주지 않고, 보관함에 회사용으로 암호화해 둡니다.</li>
</ol>

Client ID를 바꿀 때는 그 클라이언트의 Client secret도 함께 넣어야 합니다. 이전 클라이언트로 연결한 사람은 다시 연결해야 합니다.

![회사 Google 연결 — 리디렉션 URI 와 「복사」, Client ID · Client secret](img/gc-admin.webp)

## 데모 로그인 끄기

코드 `000000`으로 아무 이메일이나 들어오는 **데모 로그인**은 체험용입니다.

| 설치 | 기본 | 끄는 법 |
|---|---|---|
| 개발 설치 | 켜짐 | `server/.env`(또는 환경 변수)에 `PRO_DEMO_LOGIN=0`, 서버 재시작 |
| 설치 번들 | **꺼짐** (`DEMO_LOGIN=0`) | 그대로 두세요. `1`은 닫힌 PC에서 시연할 때만 |

끄면 로그인 코드가 메일로 갑니다. 설치 번들은 SMTP를 설정하지 않으면 번들 메일함(`http://localhost:18025`, 그 PC에서만 열림)으로 보냅니다. 지금 상태는 `/api/config`의 `demoLogin`으로 확인합니다.

## 보관함 암호화와 키 교체

보관함은 **봉투 암호화**입니다. 서버에만 있는 마스터 키(KEK)가 사용자마다 하나씩인 데이터 키(DEK)를 감싸고, DEK가 각 항목을 AES-256-GCM으로 암호화합니다. 데이터베이스에는 암호문과 감싼 DEK만 있으므로, DB만 빼 가서는 열 수 없습니다. 비밀번호·카드 번호·인증 코드는 화면에도, AI 모델에도 가지 않고 브라우저 작업 때 서버가 직접 입력합니다([6장](browser.html)).

![설정 › 보안 — 암호화 방식, KEK 식별자와 보관 위치(서버 키링 파일, 1개 버전), 사용자별 DEK, 값을 보여 주지 않는 검증](img/admin-security.webp)

키 작업은 서버 폴더에서 `node scripts/vault-admin.mjs <명령>`으로 합니다. 이 스크립트는 비밀 값이나 키를 화면에 찍지 않습니다.

| 명령 | 하는 일 |
|---|---|
| `status` | 키링, KEK별 DEK 수, 종류별 항목 수 |
| `verify` | 모든 항목을 실제로 열어 확인 |
| `rotate-kek` | 새 KEK를 만들어 현재 키로 정하고 모든 DEK를 다시 감쌈 |
| `rewrap` | 은퇴한 KEK로 감싸인 DEK를 현재 KEK로 다시 감쌈 (환경 변수로 KEK를 바꾼 뒤) |
| `prune-kek` | 어떤 DEK도 쓰지 않는 은퇴 KEK를 키링에서 지움 |
| `rotate-dek <사용자 id \| --all>` | 새 DEK를 만들고 항목을 다시 암호화 |

`rotate-kek`·`prune-kek` 뒤에는 서버를 다시 시작합니다. KEK를 환경 변수(`PRO_VAULT_KEK`)로 주는 경우 `rotate-kek`는 거절됩니다. 새 키를 `PRO_VAULT_KEK`에, 옛 키를 `PRO_VAULT_KEK_RETIRED`에 넣고 재시작한 뒤 `rewrap`을 돌립니다.

## 백업과 업그레이드

Lite에는 백업 기능이 따로 들어 있지 않습니다. 아래는 **권장 절차**입니다. 사용이 적은 시간에 다섯 가지를 같은 시점에 함께 복사해 두세요. 특히 **KEK가 들어 있는 `.env`를 잃으면 보관함은 복구할 수 없습니다.**

| 무엇 | 어디 |
|---|---|
| 데이터베이스 (대화·카드·프로세스·팀·보관함 암호문) | `db` 서비스. 예: `docker compose exec -T db pg_dump -U postgres postgres > lite.sql` |
| 파일 저장소 (문서·그림 카드의 원본) | `storage-data` 볼륨 |
| 지식(예전 이름: 공유 폴더, git)·ArtCraft 웹 빌드 | `server-data` 볼륨 (`/data/folders`, `/data/craft`) |
| 에이전트 작업 폴더·스킬 | `LITE_DATA_DIR/deepagents/` (`workspace`, `skills`) |
| 비밀 값 | `install/.env` (개발 설치는 `server/.vault-keyring.json`과 두 `.env`) |

업그레이드는 `./install.sh --upgrade` 한 줄입니다. 소스를 받고(`git pull`), 이미지를 빌드하거나 받고, DB 마이그레이션을 돌린 뒤 다시 시작합니다. 비밀 값은 유지됩니다. 권장 순서는 **백업 → 업그레이드 → 회귀 테스트**입니다.

## 업그레이드 전 회귀 테스트

저장소의 `e2e/`에는 지금까지의 기능을 다시 확인하는 Playwright 테스트가 세 단계로 있습니다.

| 단계 | 확인하는 것 | 모델 호출 | 시간 | 명령 |
|---|---|---|---|---|
| **smoke** | 기동·로그인, 모든 화면이 오류 없이 뜸, 보안 울타리(남의 작업실 403, 터미널 티켓, 보관함 비밀 없음, 패널 행 보안) | 없음 | 1분 안팎 | `npm run test:smoke` |
| **feature** | 고정 데이터로 기능 확인(지식·스킬 공유·패널 앱·예약·팀·프로세스·편집기·라이브 편집) | 없음 | 수 분 | `npm run test:feature` |
| **agent** | 시연 영상의 사용자 여정을 실제 모델로 끝까지 | 있음 | 30~90분 | `npm run test:agent` |

```bash
cd e2e && npm install && npx playwright install chromium
PGPT_URL=http://localhost:18080 MAILPIT_URL=http://localhost:18025 npm run test:smoke
```

- 테스트는 전용 시험 계정만 쓰고, 만든 데이터는 끝나면 지웁니다. 중간에 끊겼으면 `npm run cleanup`.
- 결과는 `reports/<단계>/html`(HTML 보고서)과 `junit.xml`(CI 연결용)에 남습니다.
- ArtCraft를 넣지 않은 설치(`--with-craft` 없이)나 판단 서버가 없는 설치에서는 해당 시험이 실패가 아니라 이유를 단 **건너뜀**으로 끝납니다.

업그레이드 때마다 smoke와 feature를, 큰 릴리스 전에는 agent까지 돌리는 것을 권합니다.

## 기본 모델 바꾸기

비서와 에이전트가 사용하는 모델은 몇 가지 설정으로 바꿀 수 있습니다. OpenAI 호환 주소로 제공되는 모델이라면 어느 회사의 모델이든 사용할 수 있습니다. Anthropic의 Claude처럼 OpenAI 형식이 아닌 모델은 LiteLLM 같은 중계 서버(프록시)를 앞에 두고 해당 주소를 사용합니다.

| 설정 (설치 번들 `.env`) | 서버 환경 변수 | 쓰는 곳 |
|---|---|---|
| `LLM_MODEL` | `PRO_LLM_MODEL` · 에이전트 `LLM_MODEL` | 비서의 답변, 에이전트의 작업 |
| `LLM_FAST_MODEL` | `PRO_LLM_FAST_MODEL` | 메시지 분류 · 지식 색인처럼 짧은 판단 |
| `LLM_ODDS_MODEL` | `PRO_LLM_ODDS_MODEL` | 첫 토큰의 확률을 기준으로 선택하는 판정(고르기 · 습관 · 가드레일). 비워 두면 `LLM_MODEL` 사용 |
| `LLM_USE_RESPONSES_API` | 에이전트 `LLM_USE_RESPONSES_API` | OpenAI 추론 모델은 `true`, 프록시를 거치는 Claude는 `false` |

순서는 다음과 같습니다.

<ol class="steps" markdown="1">
<li markdown="1">**모델을 사용할 수 있도록 설정합니다.** LiteLLM을 사용한다면 관리 화면 「Models + Endpoints → Add Model」에서 Provider(예: Anthropic), 모델 이름(목록에 없으면 「Custom Model Name」), 서비스에서 호출할 이름(Public Model Name), API 키를 입력합니다. Claude 5.5 계열은 「Advanced Settings → LiteLLM Params」에 아래 값을 입력하면 프록시가 Claude에서 지원하지 않는 매개변수를 제거합니다.

```json
{"max_tokens":32000,"additional_drop_params":["temperature","top_p","top_k","reasoning_effort","thinking","chat_template_kwargs","logprobs","top_logprobs"],"timeout":300,"stream_timeout":300,"num_retries":1}
```

![LiteLLM 관리 화면의 모델 추가](img/admin-litellm-add-model.webp)
</li>
<li markdown="1">**서비스 키에서 모델 사용을 허용합니다.** Lite가 사용하는 프록시 키에 허용 모델 목록이 있으면(「Virtual Keys → 키 → Settings → Edit Settings → Models」) 새 모델을 추가합니다. 빠뜨리면 호출이 401 「key not allowed to access model」 오류로 거부됩니다.</li>
<li markdown="1">**한 번 호출해 봅니다.** 프록시의 Playground나 `curl`로 새 모델 이름을 호출해 응답하는지 확인합니다.</li>
<li markdown="1">**설정을 바꾸고 다시 실행합니다.** 설치 번들은 `.env`를 수정한 뒤 `docker compose up -d`를 실행합니다. 로그 확률을 제공하지 않는 모델(Claude)을 `LLM_MODEL`로 사용한다면 `LLM_ODDS_MODEL`에 로그 확률을 제공하는 모델을 지정합니다. 비워 두면 확률 없이 기본값으로 판정합니다.</li>
<li markdown="1">**확인합니다.** 아래 「배포 뒤 점검」과 smoke 테스트를 실행하고, 비서에게 한 번 질문합니다.</li>
<li markdown="1">**되돌리려면** 변경한 설정을 이전 값으로 복원하고 다시 실행합니다. 프록시에 추가한 모델은 남겨 두어도 됩니다.</li>
</ol>

Lite가 자동으로 처리하는 부분도 있습니다. 모델이 특정 매개변수(예: `temperature`)를 거부하면 해당 매개변수를 빼고 다시 요청하며, 이후에도 해당 모델에는 그 매개변수를 보내지 않습니다. JSON으로 응답하도록 요청했는데 모델이 `` ```json `` 울타리로 감싸서 응답하면 울타리 안의 JSON을 읽습니다.

## 「더 높은 모델로」 켜기

사람이 답을 보고 더 높은 등급의 모델에 일을 넘기는 기능입니다([3장](first-chat.html#따라-하기-4-답이-아쉬우면-더-높은-모델에-맡기기)). 처음에는 꺼져 있습니다. 아래 2~5단계 중 하나라도 빠지면 단추가 보이지 않습니다. 다른 기능은 그대로 작동합니다.

| 설정 (설치 번들 `.env`) | 서비스의 환경 변수 | 넣을 값 |
|---|---|---|
| `AGENT_MODEL_SECRET` | 서버 `PRO_AGENT_MODEL_SECRET` · 에이전트 `MODEL_TICKET_SECRET` | 32자 이상의 비밀 값. 두 서비스가 같은 값을 써야 합니다 |
| `AGENT_MODELS` | 에이전트 `MODEL_ALLOW_LIST` | 쓸 모델 이름을 쉼표로 구분해 넣습니다. 에이전트가 평소 쓰는 모델도 넣습니다 |
| `AGENT_RESPONSES_MODELS` | 에이전트 `MODEL_RESPONSES_LIST` | 그중 Responses API로 불러야 하는 모델 |

<ol class="steps" markdown="1">
<li markdown="1">**쓸 모델끼리 이어받는지 시험합니다.** 도구를 쓴 대화를 다른 모델이 이어받을 수 있는지는 모델마다 다릅니다. 지금까지는 회사 안 모델 하나와 OpenAI 모델 하나로 작게만 확인했으므로, 우리 회사가 쓸 모델로 먼저 시험해 보세요.</li>
<li markdown="1">**데이터베이스와 에이전트 서비스를 준비합니다.** `server/sql/100_raise_model.sql`을 적용하고, 에이전트 서비스(process-gpt-deepagents)를 모델 고르기를 지원하는 버전으로 바꿉니다. 이전 버전이면 관리자 화면에 그 이유가 보입니다.</li>
<li markdown="1">**위 설정을 넣고 다시 실행합니다.** 비밀 값은 저장소에 두지 않습니다.</li>
<li markdown="1">**등급을 정합니다.** 회사 관리자가 설정 → 시스템 설정 → 「단계별 모델 전환」에서 2~6개 등급을 낮은 순서로 배치합니다. 등급마다 이름, 모델, 쓸 수 있는 요금제, 회사 밖으로 나가는지와 제공자 이름을 정합니다. 에이전트가 평소 쓰는 모델이 반드시 있어야 합니다.</li>
<li markdown="1">**켜고 저장합니다.** 「더 높은 모델로 올리기」와 쓸 등급을 켭니다. 고급 모델 등급은 처음에는 꺼져 있습니다. 저장할 때 에이전트가 각 등급을 한 번씩 사용하므로 비용이 조금 듭니다. 작동하지 않는 등급이 있으면 이유가 보이고 저장되지 않습니다.</li>
</ol>

![관리자의 등급 설정 — 등급마다 모델, 요금제, 회사 밖 모델인지를 정합니다(시험용 모델 이름)](img/raise-admin.webp){: style="max-width:530px;margin:0 auto"}

하루 횟수는 한 사람당 1~100번으로 바꿀 수 있고 기본값은 10번입니다. 누가 언제 어느 등급으로 올렸는지는 기록에 남고, 요청 글과 답, 파일 내용은 그 기록에 넣지 않습니다. 기록의 기본 보관 기간은 90일입니다.

## 배포 뒤 점검

로그인하지 않고도 외부에서 확인할 수 있는 항목입니다.

| 확인 | 방법 | 정상 |
|---|---|---|
| 기본 도구가 에이전트에 연결되었는지 | `curl -s <Lite 주소>/api/config`의 `agentTools` | 모두 `true`. 지식 · 패널 앱 · 개선 · ArtCraft · 이음오피스 같은 기본 도구는 회사(테넌트)마다 등록하지 않아도 플랫폼이 연결합니다. `agentToolsVia`는 연결 방식을 알려 줍니다 |
| 받아쓰기가 작동하는지 | 같은 응답의 `transcribe` | `ok: true`. 서버에 포함된 짧은 음성을 회의에 사용하는 모델로 받아써 본 결과입니다. 실패하면 `error`에 원인이 표시됩니다(`http-401`이면 해당 키로 모델을 사용할 수 없음) |
| 세 가지를 한 번에 확인 | `cd e2e && PGPT_LITE_URL=<Lite 주소> npx playwright test --project=deploy tests/deploy/agent-tools.spec.js tests/deploy/craft-install.spec.js tests/deploy/stt.spec.js` | 모두 통과 |
| 모델이 실제로 사용되는지 | 프록시의 「Logs」 화면 | 새 모델 이름으로 성공한 호출이 표시됨 |

## 개인정보를 지키는 기본값

| 영역 | 기본 동작 |
|---|---|
| 보관함·브라우저 | 비밀 값은 모델에 가지 않음. 브라우저 에이전트가 보는 페이지 요약에서 비밀 칸 값을 지우고, 모델에 보내는 화면 사진에서 그 칸을 가림 |
| 패널 앱 | 항목마다 민감도(공개·사내·개인·민감). 개인 항목은 본인·작성자·지식 주인만, 민감 항목은 본인·지식 주인만 봄. 민감한 숫자의 팀 합계는 세 명 이상 모였을 때만. 만든 사람이 낮추면 확인과 기록이 남음([12장](panel-apps.html)) |
| 팀 공유 | 받는 사람만 열 수 있게 서버가 확인하고, 받은 사람은 자기 사본을 고침([15장](sharing.html)) |
| 회의 | 받아쓰기·기록에 동의한 사람의 말만 받아씀. 회의록에 “동의하지 않은 분”을 적음. 방마다 도우미를 끌 수 있음. 서버 전체에서 도우미를 끄려면 설치 번들은 `MEETING_AGENT=0`, 개발 설치는 `PRO_MEETING_AGENT=0`. 회의 기능 전체를 끄려면 개발 설치의 `PRO_MEETINGS=0`([17장](meetings.html)) |
| 작업실 | 담당자·참여자·대화 주인·관리자만. 터미널은 일회용 티켓으로 열고, 서버의 비밀 환경 변수를 넘기지 않음 |
| 바깥 공개 | 개발 서버를 터널로 열면 터널 주소에는 접근 암호(`server/.public-access`)가 걸림. 설치 번들을 인터넷에 열 때는 앞에 HTTPS 리버스 프록시를 둠 |

!!! note "알려진 제약"
    - 현재 버전에서는 문서·그림 카드의 파일이 추측하기 어려운 주소의 **공개 저장소**에 올라가, 주소를 아는 사람은 로그인 없이 열 수 있습니다. 외부에 여는 운영에서는 이 점을 고려하세요.
    - 브라우저 에이전트 세션은 서버 메모리에 있어, 서버를 다시 시작하면 진행 중이던 작업은 “중단됨”이 됩니다. 서버 재시작은 브라우저 작업이 없을 때 하세요.
    - 에이전트의 샌드박스 셸은 사용자마다가 아니라 **회사(테넌트) 단위**로 하나를 씁니다. 비서는 내 첨부·받은 공유·이 대화의 폴더·지식만 쓰도록 안내받고 다른 사람의 대화 폴더는 막혀 있지만, 누군가 작업 공간 맨 위(`/workspace`)에 남긴 파일은 셸로 읽힐 수 있습니다. 팀원끼리만 볼 자료는 구성원을 정한 지식([13장](folders.html))에 두도록 안내하세요.
    - 무엇이 모델에 가는지 확인하려면 `PRO_LLM_TRACE=<파일>`로 서버를 띄웁니다(기본은 꺼짐). 중계 서버가 직접 부르는 모델 요청의 글(그림 제외)이 그 파일에 쌓이고, deepagents가 부르는 요청은 들어가지 않습니다.

다음 장에서는 비서와 에이전트가 메일 발송·결제·구매·출시처럼 결과가 남는 일을 하기 전에 회사 정책이 판단하는 가드레일을 봅니다([29장](agentic.html)).

!!! exercise "확인 문제"
    1. 박서연이 퇴사해 계정을 막고 싶습니다. 팀에서 빼는 것 말고 무엇을 확인해야 할까요?
    2. 서버를 새 PC로 옮기면서 데이터베이스만 백업해 왔습니다. 무엇이 안 될까요?
    3. 업그레이드 뒤 smoke는 통과했는데 feature에서 ArtCraft 시험이 모두 “건너뜀”입니다. 실패인가요?
    4. 기본 모델을 Claude로 바꾼 뒤 비서는 잘 답하지만, 같은 요청에 대해 자동으로 선택하던 작업(방 규칙 · 습관 묻기)이 늘 같은 쪽으로만 선택됩니다. 무엇을 확인해야 할까요?

<details class="answer" markdown="1"><summary>답</summary>

1. 관리자가 팀에서 빼면 역할 담당에서도 빠지므로, 그 사람이 맡던 역할의 새 담당자를 정합니다(비워 두면 일을 시작한 사람이 맡습니다). 뺀 사람은 다시 로그인해도 저절로 팀에 들어오지 않습니다. 로그인 자체를 막으려면 데모 로그인이 꺼져 있는지 확인하고, 로그인 서버(Supabase Auth)에서 계정을 막습니다.
2. KEK가 없으면 보관함 항목(로그인·카드·커넥터 토큰)을 열 수 없습니다. 파일 저장소가 없으면 카드의 문서·그림이 열리지 않고, 지식을 담은 볼륨이 없으면 지식의 이력과 변형이 사라집니다.
3. 아닙니다. `--with-craft` 없이 설치했다면 ArtCraft 앱이 없어 그 시험은 이유를 단 건너뜀으로 끝납니다. `/api/config`의 `craft`에 앱이 있다고 나오는데도 건너뛴다면 그때 원인을 봅니다.
4. Claude는 로그 확률을 제공하지 않으므로 확률을 기준으로 선택하는 판정에서 기본값이 사용됩니다. `LLM_ODDS_MODEL`(서버 `PRO_LLM_ODDS_MODEL`)에 로그 확률을 제공하는 모델을 지정하고 다시 실행합니다. 해당 모델도 프록시의 서비스 키에서 사용이 허용되어 있어야 합니다.
</details>

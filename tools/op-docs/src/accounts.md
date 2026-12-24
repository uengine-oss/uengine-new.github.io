# 계정 연동

> Platform은 비밀번호를 직접 관리하지 않고 조직에서 이미 쓰는 계정 시스템의 로그인을 그대로 씁니다. 연동에 필요한 조건과 설정 순서를 설명합니다.

## 로그인은 계정 시스템이 맡습니다

Platform에는 회원 가입이나 비밀번호 변경 화면이 없습니다. 로그인은 연동한 계정 시스템이 처리하고, Platform은 그 결과를 확인해 권한을 적용합니다.

| 맡는 곳 | 하는 일 |
|---|---|
| 계정 시스템 | 로그인, 비밀번호와 2단계 인증, 계정 생성과 삭제, 가입 승인, 조직과 역할 |
| Platform | 로그인 결과 확인, 프로젝트별 권한, 사용 중지, MCP 토큰, 감사 로그 |

사용자가 접속하면 다음 순서로 처리합니다.

<ol class="steps" markdown="1">
<li markdown="1">로그인하지 않은 사용자를 계정 시스템의 로그인 화면으로 안내합니다.</li>
<li markdown="1">계정 시스템이 로그인을 마치고 서명된 토큰(JWT)을 쿠키로 남깁니다.</li>
<li markdown="1">Platform이 토큰의 서명과 만료 시각을 검사합니다.</li>
<li markdown="1">사용자의 승인 상태, 조직, 역할을 조회합니다.</li>
<li markdown="1">허용한 조직의 승인된 사용자면 Platform 세션을 시작합니다.</li>
</ol>

## 연동 방식 고르기

Platform은 **Supabase Auth**가 발급한 토큰을 직접 확인합니다. 다른 계정은 Supabase Auth를 거쳐 연결합니다.

| 지금 쓰는 계정 | 연동 방법 |
|---|---|
| Supabase Auth를 쓰는 서비스 | 그 서비스의 Supabase를 그대로 연결 |
| Google, Microsoft 같은 외부 계정 | Supabase Auth에 외부 로그인 제공자로 등록 |
| 사내 SSO | Supabase Auth에 SSO로 등록. 지원하는 방식은 Supabase의 버전과 요금제에서 확인 |
| 그 밖의 자체 계정 | 토큰을 확인하는 부분을 맞춰 개발. [문의하기](../../contents/contactus.html) |

어느 방법이든 Platform에서 하는 설정은 같습니다. 사용자는 평소에 쓰던 계정으로 로그인합니다.

## 계정 시스템이 갖춰야 할 것

| 항목 | 조건 |
|---|---|
| 토큰 | `ES256`, `RS256`, `HS256` 가운데 하나로 서명한 JWT. `aud`와 `role`은 `authenticated` |
| 쿠키 | 로그인 화면이 토큰을 `access_token` 쿠키에 저장 |
| 주소 | 로그인 화면과 Platform이 **같은 호스트**에 있어야 함. 포트는 달라도 됨 |
| 소속 조회 | 로그인한 사용자의 승인 상태, 조직, 역할을 돌려주는 데이터베이스 함수 `my_membership()` |

`my_membership()`은 다음 값을 돌려줍니다.

| 값 | 뜻 | Platform에서 쓰는 곳 |
|---|---|---|
| `status` | 가입 승인 상태 | `approved`인 사용자만 접속 |
| `tenant_id` | 사용자가 속한 조직 | 접속 허용과 「조직 전원 보기」 |
| `role` | 조직 안의 역할 | 역할에 준 프로젝트 권한 |
| `is_admin` | 조직 관리자인지 | Platform 관리자 지정 |

```json
{ "status": "approved", "tenant_id": "acme", "role": "manager", "is_admin": false }
```

이름과 이메일은 토큰에 들어 있는 값을 씁니다.

!!! note "발행본 목록도 이 계정으로 조회합니다"
    Storage의 접근 정책은 데이터베이스 함수 `tenant_id()`와 `membership_admin()`으로 조직과 관리자 여부를 판단합니다. 계정 시스템의 데이터베이스에 두 함수가 없으면 먼저 만든 뒤 [2장](install.html)의 SQL을 적용하세요.

## 설정하기

`platform.env`에 다음 값을 넣고 Platform을 다시 시작합니다.

| 설정 | 넣을 값 |
|---|---|
| `SUPABASE_URL` | 계정 시스템의 Supabase 주소 |
| `SUPABASE_PUBLISHABLE_KEY` | 그 Supabase의 공개용(publishable·anon) 키 |
| `SUPABASE_JWT_SECRET` | 토큰을 `HS256`으로 서명할 때만 |
| `OGP_AUTH_TENANTS` | 접속을 허용할 조직의 `tenant_id`. 여러 개면 쉼표로 구분 |
| `PROCESS_GPT_LOGIN_URL` | 계정 시스템의 로그인 화면 주소. 이름과 달리 어떤 로그인 화면이든 넣을 수 있음 |
| `OGP_SESSION_HOURS` | 로그인 유지 시간. 기본 12시간 |

```bash
SUPABASE_URL=https://auth.example.com
SUPABASE_PUBLISHABLE_KEY=<공개용 키>
OGP_AUTH_TENANTS=acme
PROCESS_GPT_LOGIN_URL=https://portal.example.com/login
```

!!! warning "허용할 조직을 꼭 적으세요"
    `OGP_AUTH_TENANTS`를 비우면 조직을 가리지 않습니다. 계정 시스템에서 승인된 사용자라면 누구나 로그인할 수 있습니다.

## 관리자와 역할 연결

다음 가운데 하나에 해당하면 로그인할 때 Platform 관리자가 됩니다.

- `is_admin`이 `true`
- `role`이 `admin` 또는 `superadmin`

그 밖의 역할은 이름 그대로 프로젝트 권한에 쓸 수 있습니다. 예를 들어 `manager` 역할에 「승인·실행」을 주면 그 역할의 사용자는 따로 등록하지 않아도 승인할 수 있습니다([16장](permissions.html)).

계정 시스템의 관리자가 아닌 사람에게 Platform 관리자를 맡기려면 **관리 › 사용자 · 키**에서 지정합니다.

## 연동 확인하기

<ol class="steps" markdown="1">
<li markdown="1">로그아웃한 브라우저로 `http://<서버>:29080`을 열어 로그인 화면으로 안내되는지 봅니다.</li>
<li markdown="1">관리자 계정으로 로그인해 「관리」 메뉴가 보이는지 확인합니다.</li>
<li markdown="1">**설정**의 「내 계정」에서 이름, 이메일, 조직, 역할이 맞는지 확인합니다.</li>
<li markdown="1">일반 계정으로 로그인해 「관리」 메뉴가 보이지 않는지 확인합니다.</li>
<li markdown="1">허용하지 않은 조직의 계정이 거절되는지 확인합니다.</li>
</ol>

## 로그인되지 않을 때

| 증상 | 확인할 것 |
|---|---|
| 로그인했는데 계속 로그인 화면이 나옴 | 로그인 화면과 Platform의 호스트가 같은지, `access_token` 쿠키가 있는지 |
| 로그인 정보를 확인할 수 없다고 나옴 | `SUPABASE_URL`이 토큰을 발급한 곳인지, `HS256`이면 `SUPABASE_JWT_SECRET`을 넣었는지 |
| 가입 승인이 되지 않았다고 나옴 | 계정 시스템에서 가입을 승인했는지 |
| 이 조직의 계정으로 쓸 수 없다고 나옴 | `OGP_AUTH_TENANTS`에 그 조직이 있는지 |
| 사용이 중지되었다고 나옴 | **관리 › 사용자 · 키**에서 「사용 중지」가 켜져 있는지 |

## 퇴사와 이동 처리

계정 시스템에서 계정을 막으면 새로 로그인할 수 없습니다. 하지만 이미 시작한 Platform 세션과 발급한 MCP 토큰은 만료될 때까지 남을 수 있습니다. 바로 막으려면 **관리 › 사용자 · 키**에서 「사용 중지」를 켜세요. 세션과 토큰이 함께 막힙니다.

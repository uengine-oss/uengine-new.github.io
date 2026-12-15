# 데이터 패브릭 — 세 DB 를 옮기지 않고 연결

> 정원관리 체계(Oracle), 부대계획 시스템(PostgreSQL), 인사 연계 · 전자결재(MySQL)의 스키마 아홉 개를 Ontological Studio 의 데이터 패브릭에 연결합니다. 행은 복사하지 않고, 질의할 때 원천에서 바로 읽습니다. 마지막으로 원천 행을 SQL 로 읽는 기능을 켭니다.

[2장의 실습 서버](setup.html#lab-start)를 먼저 띄웁니다. 스키마와 초기 데이터는 [Oracle](https://github.com/uengine-oss/org-quota-lab/tree/3535b8c66567f25242e7ff09c222981235191551/oracle/init), [PostgreSQL](https://github.com/uengine-oss/org-quota-lab/tree/3535b8c66567f25242e7ff09c222981235191551/postgres/init), [MySQL](https://github.com/uengine-oss/org-quota-lab/tree/3535b8c66567f25242e7ff09c222981235191551/mysql/init)에서 확인하세요. 접속 계정과 포트는 [실습 저장소 안내](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/README.md)에 있습니다.

## 왜 옮기지 않나

1장에서 본 것처럼, 원천을 한곳으로 옮겨 합치면 복제본 동기화 · 원본과의 불일치 · 저장 비용 · 보안 등급이 다른 데이터가 섞이는 문제가 생깁니다. **데이터 패브릭**은 원천을 제자리에 둔 채, 원천의 테이블을 **외부 테이블**로 들여와 하나의 창구에서 조회하게 합니다.

| | 옮겨 합치기 | 데이터 패브릭 |
|---|---|---|
| 데이터 위치 | 새 저장소로 복사 | 원천 그대로 |
| 최신성 | 동기화 주기만큼 늦음 | 질의할 때 원천을 읽음 |
| 원천 종류 | 옮길 때 형식을 맞춤 | Oracle · PostgreSQL · MySQL 이 섞여도 한 창구 |
| 권한 | 새 저장소에 다시 설계 | 원천의 읽기 전용 계정 그대로 |

Ontological Studio 에서는 데이터소스 하나가 원천의 **스키마 하나**입니다(MySQL 은 데이터베이스 하나). 연결하면 그 스키마의 테이블이 같은 이름의 패브릭 스키마로 들어옵니다(예: Oracle `ORG.TB01` → 패브릭 `org.tb01`).

## 따라 하기 ① — 첫 데이터소스 `org`(Oracle) 연결

홈의 **데이터소스** 카드를 열고 **연결하기**(목록이 있으면 위쪽 `+`)를 누릅니다.

| 칸 | 값 |
|---|---|
| 이름 | `org` (패브릭의 스키마 이름이 됩니다 — 영문 소문자 · 숫자 · 밑줄) |
| 엔진 | `Oracle` |
| 스키마 | `ORG` (Oracle 은 소유자 이름, 보통 대문자) |
| 호스트 · 포트 | `127.0.0.1` · `15211` |
| 서비스 이름 | `FREEPDB1` |
| 사용자 · 비밀번호 | `FABRIC_RO` · `FabricRo2026` |
| 원천 시간대 | `Asia/Seoul` |

폼 아래 **실행될 문장**에 데이터 패브릭이 실제로 실행할 문장이 보입니다.

```sql
CREATE DATASOURCE org WITH ENGINE = 'oracle', PARAMETERS = {host: '127.0.0.1', port: 15211,
  service: 'FREEPDB1', schema: 'ORG', user: 'FABRIC_RO', password: '••••', timezone: 'Asia/Seoul'}
```

비밀번호는 문장에 그대로 들어가지 않고 운영체제 키체인에 따로 보관됩니다. **연결**을 누르면 `org.tb01` 이 들어옵니다.

`org.tb01` 을 눌러 보면 컬럼이 `c001` ~ `c008` 입니다. 타입과 NOT NULL 은 보이지만, **이 컬럼이 무엇인지는 어디에도 없습니다.** 외래키 선언도 없습니다. 오래된 업무 체계에서 흔히 볼 수 있는 모습입니다. 4장에서 이 컬럼의 의미를 되찾습니다.

![데이터소스 연결 창 — 엔진 Oracle, 스키마 ORG, 읽기 전용 계정 FABRIC_RO](img/fabric-oracle-form.webp)


## 따라 하기 ② — 나머지 여덟 개

같은 방법으로 연결합니다. Oracle 다섯 개는 스키마만 바꾸면 됩니다.

| 이름 | 엔진 | 스키마 · 데이터베이스 | 포트 | 들어오는 테이블 |
|---|---|---|---|---|
| `toe` | Oracle | 스키마 `TOE` | 15211 | tb05 · tb06 · tb07 · v_unit_position(뷰) |
| `quota` | Oracle | 스키마 `QUOTA` | 15211 | tb09 |
| `code` | Oracle | 스키마 `CODE` | 15211 | tb90 |
| `hist` | Oracle | 스키마 `HIST` | 15211 | tb95 |
| `plan` | PostgreSQL | 데이터베이스 `unitplan`, 스키마 `plan` | 15432 | tb41 · tb42 |
| `budget` | PostgreSQL | 데이터베이스 `unitplan`, 스키마 `budget` | 15432 | tb51 |
| `pers` | MySQL | 데이터베이스 `pers` | 13311 | tb33 |
| `eapv` | MySQL | 데이터베이스 `eapv` | 13311 | appr_doc · appr_seq |

PostgreSQL · MySQL 의 사용자는 소문자 `fabric_ro`, 비밀번호는 같습니다.

### 확인할 것

- 왼쪽 목록에 데이터소스 **9개**, 엔진 표시가 `oracle` 다섯 · `postgres` 둘 · `mysql` 둘인지 확인합니다.
- 화면 아래 **실행한 문장** 기록에 `✓ datasource … : N tables as <이름>.*` 줄이 아홉 개인지 확인합니다.

![연결된 데이터소스 9개와 plan.tb41 의 컬럼 — 이름만으로는 뜻을 알 수 없다](img/fabric-plan-columns.webp)


!!! warning "막히면"
    - **MySQL 을 고르면 「스키마」 칸이 없습니다** — MySQL 은 데이터베이스가 곧 스키마입니다. 「데이터베이스 (MySQL 에서는 이것이 스키마)」 칸에 `pers` 를 적습니다.
    - **「연결」 단추가 눌리지 않습니다** — 필수 칸(이름 · 스키마 또는 데이터베이스 · 사용자)이 비어 있는지 확인합니다.
    - **「연결 해제」를 눌렀는데 그대로입니다** — 같은 자리에 「해제 / 취소」가 한 번 더 뜹니다. 「해제」를 누릅니다.
    - **이름을 `erp` · `wms` · `crm` 으로 지으려고 합니다** — 예제 데이터소스 이름이므로 사용하지 않습니다.

## 따라 하기 ③ — 원천 행을 SQL 로 읽는 기능 켜기

여기까지는 테이블 **구조**만 들어왔습니다. 6장의 구축 에이전트가 실제 값을 읽고(부대 목록 적재, 충원율 계산 검증), 7장의 질의와 11장의 Process GPT 에이전트가 수치를 조회하려면 **데이터 패브릭 SQL** 기능을 켜야 합니다. 기본은 꺼져 있습니다(켜지 않으면 해당 기능이 HTTP 501 오류로 차단됩니다).

Studio 의 데이터 폴더(맥 기본: `~/Library/Application Support/Ontological Studio`, 홈의 **데이터 폴더**로 열림)에 있는 `studio.env` 를 고쳐야 합니다. Claude Code 에게 말합니다.

```text
Ontological Studio 가 원천 DB 의 행을 직접 읽을 수 있게 데이터 패브릭 SQL 기능을 켜 줘. Studio 데이터 폴더는 ~/Library/Application Support/Ontological Studio 이고 설정 파일은 그 안의 studio.env 야. 시간대는 Asia/Seoul 로 하고, 켜면 무엇이 달라지는지와 보안상 알아 둘 점도 짧게 알려 줘.
```

Claude 는 `studio.env` 에서 주석 처리된 두 줄을 활성화하고(`FABRIC_BRIDGE_SQL=true`, `FABRIC_BRIDGE_SQL_TIMEZONE=Asia/Seoul`), 이렇게 설명합니다(녹화 요약).

- 행동 SQL 템플릿 검증 · 데이터소스 질의 미리보기 · 클래스 바인딩이 501 오류 없이 실행됩니다.
- SQL 은 Ontological DB 의 외부 테이블 위에서 **읽기 전용 역할**로 한 문장씩 실행되고, 원천 DB 로 SQL 문자열을 보내지 않습니다.
- 시간대를 Asia/Seoul 로 하면 「오늘」 · 「어제」와 시간대 없는 날짜 컬럼이 한국 시각으로 해석됩니다.
- **보안**: 이 컴퓨터의 다른 AI 클라이언트도 Studio MCP 로 원천 행을 읽을 수 있게 됩니다(`MCP_ALLOW_DATASOURCE_EXPANSION`). 원하지 않으면 끌 수 있지만, 이 경우 대시보드 자동 구성도 사용할 수 없습니다.

**Studio 를 끄고 다시 켭니다**(맥: ⌘Q 뒤 다시 실행). 설정은 시작할 때 한 번 읽습니다.

!!! note "이 교재를 찍은 환경"
    녹화에서는 평소 사용하는 설치판과 구분하기 위해 별도로 만든 데이터 폴더(`/Users/Shared/oqt/studio-data`)를 썼습니다. 여러분은 위 기본 경로를 쓰면 됩니다.

!!! exercise "확인 문제"
    1. 데이터소스 `pers` 를 연결해도 MySQL 의 `tb33` 행이 Studio 로 복사되지 않는다면, 7장에서 충원율을 물을 때 현원 숫자는 어디서 오나요?
    2. `org.tb01` 의 `c006` 이 「주 임무 병과 코드」라는 것은 어디서 알 수 있을까요? (힌트: 4장)

<details class="answer" markdown="1"><summary>정답</summary>

1. 질의하는 순간 MySQL 원천에서 읽습니다. 그래서 인사 연계 DB 의 현원이 바뀌면 다음 질의에 바로 반영됩니다.
2. 데이터 자체로는 알 수 없습니다. 이 컬럼을 쓰는 저장 프로시저(`ORG.SP_INF_UNIT_CNT`)의 조건과 주석, 그리고 공통코드 테이블의 코드 그룹이 단서입니다. 4장에서 이 「용례」로 의미를 되찾습니다.
</details>

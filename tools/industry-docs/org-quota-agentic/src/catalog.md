# 카탈로그 복원과 문서 — 코드와 훈령에서 의미 찾기

> 컬럼 이름이 `c085` 같은 코드뿐인 원천에서 의미를 되찾습니다. 단서는 DDL 과 기존 소스 코드(저장 프로시저 · 뷰의 조인 조건과 주석) 두 곳에 있습니다. Claude Code 로 세 DB 의 DDL · 코드를 뽑아 단서를 찾고, 그 파일과 훈령 · 규정 · 지침 PDF 를 구축 브리프에 올립니다.

## 단서는 어디에 있나

3장에서 연결한 `org.tb01` 은 컬럼이 `c001` ~ `c008` 이고 외래키도 없습니다. 하지만 이 테이블들을 **쓰는 코드**는 남아 있습니다.

| 단서 | 알려 주는 것 | 한계 |
|---|---|---|
| DDL(테이블 생성 구문) | 컬럼 · 타입 · 기본키 | 무엇을 뜻하는지는 모름 |
| 저장 프로시저 · 뷰 · 함수 | 어느 컬럼끼리 잇는지(조인 조건), 무엇을 계산하는지(주석 · 별칭) | 코드가 없는 테이블은 여전히 모름 |
| 훈령 · 규정 · 지침 | 용어의 정의, 분류 기준, 계산 규칙, 승인 기준 | 데이터와 직접 이어지지 않음 |

이 셋을 모으면 에이전트가 「`QUOTA.TB09` 는 부대 정원, `pers.tb33` 은 현원, 둘은 부대코드 + 계급코드로 잇는다」를 설명할 수 있습니다. 다만 **완전 자동화는 아닙니다**. 간접 추론은 사람이 확인해야 합니다(아래 Claude 의 답 참고).

## 따라 하기 ① — 세 DB 의 DDL · 코드 뽑기

실습 원천 폴더에서 Claude Code 에게 말합니다.

```text
세 원천 DB(Oracle · PostgreSQL · MySQL)에서 읽기 전용 계정으로 테이블 · 뷰 DDL 과 저장 프로시저 · 함수 원문을 지금 상태로 다시 뽑아 한 파일(org-quota-lab/export/source-ddl-and-code.sql)로 만들어 줘. 그다음 그 파일만 보고, 컬럼 이름이 코드뿐인데도 테이블끼리 어떻게 이어지는지 단서를 찾아 줘. 특히 정원과 현원은 어떤 키로 이어야 하는지, 그 근거가 코드의 어디에 있는지 알려 줘.
```

Claude 는 실습 원천에 이미 있는 추출 도구(`tools/export_ddl.py`)를 찾아 읽었습니다. 읽기 전용 계정만 사용하는지 확인한 뒤 그대로 실행했습니다(277줄). 그리고 그 파일만 보고 이렇게 답했습니다(녹화 요약).

**정원과 현원은 두 컬럼 쌍으로 연결합니다**

```
QUOTA.TB09.C001 = pers.tb33.c001   -- 부대코드
QUOTA.TB09.C012 = pers.tb33.c012   -- 계급코드
```

- 근거는 `QUOTA.SP_FILL_RATE` 의 동적 SQL 인 `LEFT JOIN "tb33"@HR_LINK b ON a.C001 = b."c001" AND a.C012 = b."c012"` 입니다.
- 컬럼의 뜻은 프로시저 주석 `pers.tb33 (c001 부대코드, c012 계급코드, c086 현원, c091 기준일자)` 가 유일한 근거입니다.
- 나머지 키도 고정해야 합니다. 정원은 연도(`C090`), 현원은 가장 최근 기준일(`c091`)을 지정합니다. 이 조건을 빼면 중복 합산됩니다.

**그 밖의 연결 — 모두 뷰 · 프로시저 · 함수의 조인 조건에서**

| 연결 | 근거 위치 |
|---|---|
| `ORG.TB01.C001`(부대) = `TOE.TB05.C002` | 뷰 `TOE.V_UNIT_POSITION` |
| `TOE.TB05.C001` = `TOE.TB06.C001`, `TOE.TB06.C002` = `TOE.TB07.C001`(직위) | 같은 뷰 |
| `ORG.TB01.C005 · C006` = `CODE.TB90.C002` | `ORG.SP_INF_UNIT_CNT` — 코드그룹 A02 · A03 |
| `plan.tb41.c001` = `plan.tb42.c001`, `plan.tb42.c012` = `budget.tb51.c012` | 함수 `plan.sp_plan_budget` |

**파일만으로는 확정할 수 없는 것** — Claude 가 스스로 밝혔습니다.

- `C001` 은 테이블마다 뜻이 다릅니다(부대코드 · 편제번호 · 계획번호). 이름이나 길이만 보고 연결해서는 안 됩니다.
- `QUOTA.TB09.C001` 이 `ORG.TB01.C001` 과 같은 부대코드라는 것은 간접 추론입니다.
- `TB90` 의 어느 코드그룹이 계급인지 코드에 명시되어 있지 않습니다.
- `HR_LINK` 가 MySQL `pers.tb33` 을 가리킨다는 것은 주석에 근거한 해석입니다.

이 「확정할 수 없는 것」이 사람이 확인해야 할 목록입니다. 6장의 구축 에이전트는 이 목록을 실제 데이터로 검증하고, 남는 것은 품질 검수에 넘깁니다.

![Claude Code 의 답 — 테이블을 잇는 단서와 「파일만으로는 확정할 수 없는 부분」](img/catalog-answer.webp)


[녹화 때 나온 분석 예시](materials/catalog-example.txt)에서 부대코드와 계급코드를 함께 쓰는 이유와 SQL만으로 확정할 수 없는 부분을 확인하세요.

## 따라 하기 ② — 구축 브리프 1단계: 문서와 참고 자료

### 업로드할 파일 {#documents}

아래 세 문서는 교육용으로 작성한 가상 문서입니다. PDF가 브라우저에서 열리면 파일을 저장하세요. [실습 전체 ZIP](materials/org-quota-lab.zip)을 받았다면 `docs/`와 `export/`에 같은 파일이 있습니다.

| 문서 | PDF 다운로드 | 원문 읽기 | 확인할 내용 |
|---|---|---|---|
| 부대 편제 관리 훈령 | [PDF](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/01-%EB%B6%80%EB%8C%80%ED%8E%B8%EC%A0%9C%EA%B4%80%EB%A6%AC%ED%9B%88%EB%A0%B9.pdf) | [Markdown](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/docs/01-%EB%B6%80%EB%8C%80%ED%8E%B8%EC%A0%9C%EA%B4%80%EB%A6%AC%ED%9B%88%EB%A0%B9.md) | 제7조 부대 분류 · 제15조 직위별 계급 |
| 정원 관리 규정 | [PDF](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/02-%EC%A0%95%EC%9B%90%EA%B4%80%EB%A6%AC%EA%B7%9C%EC%A0%95.pdf) | [Markdown](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/docs/02-%EC%A0%95%EC%9B%90%EA%B4%80%EB%A6%AC%EA%B7%9C%EC%A0%95.md) | 제2조 비교 기준 · 제5조 충원율 · 제8조 책임자 승인 |
| 부대계획 업무 지침 | [PDF](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/docs/03-%EB%B6%80%EB%8C%80%EA%B3%84%ED%9A%8D%EC%97%85%EB%AC%B4%EC%A7%80%EC%B9%A8.pdf) | [Markdown](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/docs/03-%EB%B6%80%EB%8C%80%EA%B3%84%ED%9A%8D%EC%97%85%EB%AC%B4%EC%A7%80%EC%B9%A8.md) | 제4절 정합성 검증 · 제5절 결재 상신 |

**참고 자료** 칸에는 [원천 DDL과 코드 SQL](https://raw.githubusercontent.com/uengine-oss/org-quota-lab/3535b8c66567f25242e7ff09c222981235191551/export/source-ddl-and-code.sql)을 넣습니다. 직접 추출한 결과는 [추출 프로그램](https://github.com/uengine-oss/org-quota-lab/blob/3535b8c66567f25242e7ff09c222981235191551/tools/export_ddl.py)과 비교할 수 있습니다.

Studio 홈의 **온톨로지 구축**을 엽니다. 첫 단계 「무엇을 근거로 온톨로지를 만들까요?」에 세 종류를 올립니다.

| 칸 | 올리는 것 | 역할 |
|---|---|---|
| **문서 (적재 대상)** | `docs/01-부대편제관리훈령.pdf` · `02-정원관리규정.pdf` · `03-부대계획업무지침.pdf` | 내용을 파싱해 **인스턴스로 적재** — 훈령 · 조 · 항이 그래프의 노드가 되어 근거로 인용됩니다 |
| **참고 자료** | `export/source-ddl-and-code.sql` | 클래스와 관계의 **이름 · 구조를 정할 때만 참고**, 인스턴스로 적재하지 않음 |
| **데이터소스** | 3장의 9개(budget · code · eapv · hist · org · pers · plan · quota · toe) | 복제하지 않고 **조회 시점에** 데이터를 가져옴 |

올린 파일마다 **적재 대상 / 참고 자료**를 바꿀 수 있습니다. DDL · 코드는 「데이터」가 아니라 「설계 단서」이므로 참고 자료로 둡니다.

![구축 브리프 1단계 — 문서 3개(적재 대상)와 참고 자료](img/catalog-brief-docs.webp)

![같은 화면 아래 — 참고 자료 DDL · 코드 파일과 데이터소스 9개](img/catalog-brief-sources.webp)


!!! note "실제 사업에서는 한글 문서"
    실제 훈령 · 규정은 한글(HWP · HWPX) 문서가 많습니다. 구축 에이전트는 문서를 파싱하는 스크립트를 스스로 작성해 실행하는데, 그 파이썬 환경에 한글 문서 라이브러리가 없으면 실패할 수 있습니다. 확실하게 하려면 PDF · DOCX 로 바꿔 올리거나, 「이 HWPX 를 PDF 로 바꿔 줘」라고 Claude Code 에 먼저 요청합니다.

시스템(업무 시스템)은 5장에서 등록한 뒤 고릅니다.

!!! exercise "확인 문제"
    1. `source-ddl-and-code.sql` 을 「적재 대상」으로 올리면 무엇이 달라질까요?
    2. Claude 가 「정원 쪽 연도, 현원 쪽 기준일을 고정해야 한다」고 한 까닭은 무엇인가요?

<details class="answer" markdown="1"><summary>정답</summary>

1. SQL 파일의 내용(테이블 · 프로시저)이 인스턴스로 그래프에 적재됩니다. 우리가 원하는 것은 업무 데이터(부대 · 정원)의 지식이지, 코드 자체의 목록이 아니므로 참고 자료로 둡니다.
2. 두 테이블의 기본키는 각각 (부대, 계급, 연도)와 (부대, 계급, 기준일)입니다. 부대 + 계급으로만 이으면 정원은 연도 수만큼, 현원은 스냅숏 수만큼 중복 합산됩니다. 7장의 「틀리기 쉬운 계산」입니다.
</details>

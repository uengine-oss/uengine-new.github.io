# 준비: Fuseki 띄우기

> 빈 폴더에서 Claude Code를 열고 프롬프트 세 개로 실습 자료를 받아 git 저장소로 만듭니다. 이어서 Apache Jena Fuseki 6.4를 Docker로 띄워 데이터셋 `law`를 만듭니다. 관리자 비밀번호는 Claude가 무작위로 만들어 `.env`에만 저장하고 화면에는 한 번도 표시하지 않습니다.

!!! tip "이 장의 산출물"
    git 저장소(main) · 실습 자료 · `.env`(관리자 비밀번호, git 제외) · `fuseki/README.md` · 컨테이너 `sl-fuseki` · 데이터셋 `law`(TDB2)

## 무엇을 · 왜

**Fuseki**는 Apache Jena가 만든 SPARQL 서버입니다. RDF 트리플을 TDB2라는 디스크 저장소에 담고, SPARQL 질의 · 갱신과 Graph Store Protocol(그래프를 통째로 올리고 내려받는 HTTP 규약)을 HTTP로 받습니다. 브라우저 화면에서 질의를 직접 실행해 볼 수 있습니다.

한 가지 미리 알아 둘 점이 있습니다. Apache는 Fuseki의 Docker 이미지를 배포하지 않습니다. 공식적으로는 이미지를 만드는 빌드 키트(`jena-fuseki-docker`)만 제공하며, 이 키트로 만든 서버에는 브라우저 화면이 없습니다. 그래서 Claude에게 공식 문서와 Docker Hub를 확인하고 쓸 이미지를 고르게 합니다.

## 따라 하기 ① 실습 자료 받기

<ol class="steps" markdown="1">
<li markdown="block">**빈 폴더 `semantic-law`를 만들고, 그 폴더에서 터미널을 열어 Claude Code를 실행합니다.** 이 교재에서 터미널에 직접 입력하는 명령은 이 한 줄뿐입니다.

```text
claude
```

처음 여는 폴더라면 「이 폴더를 신뢰하나요?」라는 확인 창이 뜹니다. `Yes, I trust this folder`를 고릅니다.
</li>
<li markdown="block">**실습 자료를 받아 저장소로 만들게 합니다.**

```text
https://www.uengine.org/docs/semantic-law/semantic-law-lab.zip 을 내려받아 이 폴더에 풀어 줘. 이 실습은 git 저장소 하나, main 브랜치 하나로 할 거야. 저장소로 만들어 출발 자료를 main 에 첫 커밋하고, 앞으로도 main 에 바로 커밋해 줘(메모리 파일은 쓰지 마). 무엇이 들었는지 폴더별로 짧게 알려 줘.
```

Claude는 압축 파일을 임시 폴더에 먼저 풀어 내용을 살핀 뒤(「데이터와 일반 파이썬 파일이라 저절로 실행되는 것은 없다」) 이 폴더로 옮겼습니다. 이어서 `git init -b main`을 실행하고 **파일 27개**를 첫 커밋으로 남겼습니다. 이 회차에서는 31초가 걸렸습니다. 폴더별 내용은 다음과 같습니다.

| 폴더 · 파일 | 내용 |
|---|---|
| `pdf/` | 위험물안전관리법 · 화학물질관리법 · 폐기물관리법의 법률 · 시행령 · 시행규칙 원문 PDF 9개 |
| `data/*.json` | 9개 법령을 조 · 항 · 호 · 목 단위로 파싱해 둔 결과(법령 정보, 조문 구조) |
| `data/extract/` | 조항별 의무 · 주체 · 행위 · 기한 · 상대방을 LLM으로 뽑아 둔 관계(`relations.jsonl`)와 주체 이름 정리(`actors_resolved.json`) |
| `parse_law.py` · `extract.py` · `lawtext.py` | PDF 파서, 조문 인용 · 위임 · 벌칙 관계를 규칙으로 뽑는 코드, 글 정규화 함수 |
| `golden-questions.md` | 골든 퀘스천 5개 |
| `annex/` · `cases/` | 5장에서 쓸 「시행령 별표 1 위험물 및 지정수량」 PDF와 저장 사례 |

「메모리 파일은 쓰지 마」와 「main에 바로 커밋」은 의도적으로 넣은 지시입니다. 이 지시가 없으면 Claude가 커밋할 때마다 새 브랜치를 만들거나 이 규칙을 실습 폴더 밖의 자동 메모리에 적어 두기도 합니다(교재 준비 회차에서 실제로 그랬습니다).
</li>
</ol>

## 따라 하기 ② Fuseki 띄우기

<ol class="steps" markdown="1">
<li markdown="block">**Fuseki를 띄우게 합니다.**

```text
이 폴더에서 법령을 RDF 로 옮겨 SPARQL 로 물어보는 실습을 할 거야. 먼저 Docker 로 Apache Jena Fuseki 를 띄워 줘.
- 공식 문서와 Docker Hub 를 확인해서 지금 최신 Fuseki 판과 쓸 이미지를 골라 줘. 브라우저 화면(UI)이 있는 것이어야 해. 고른 까닭을 한두 줄로.
- 컨테이너 이름 sl-fuseki, 메모리 상한 2g, 호스트 포트는 3030 이 비어 있는지 lsof 로 먼저 확인하고 써. 데이터는 이 폴더의 fuseki-data/ 에 남게 해.
- 관리자 비밀번호는 무작위로 만들어 .env 의 FUSEKI_ADMIN_PASSWORD 에 넣어 줘(.env 는 git 에 올리지 마). 그 값은 화면이나 다른 파일에 쓰지 말고, 쓸 때마다 .env 에서 읽어 환경변수로만 넘겨.
- 다른 컨테이너 · 볼륨은 건드리지 마.
- 데이터셋 law(TDB2)를 만들고, 브라우저로 열 주소와 잘 떴는지 확인하는 SPARQL 한 줄을 실제로 돌려서 보여 줘.
- 띄운 명령은 나중에 다시 쓸 수 있게 fuseki/README.md 에 적고 커밋해 줘.
```

영상에서는 같은 맥의 다른 실습에서 이미 `sl-fuseki`와 3030번 포트를 쓰고 있어, 이름을 `slrec-fuseki`로, 포트를 `3040`으로 바꿔 넣었습니다. 아래 설명에서도 영상과 같이 포트를 3040으로 적습니다.
</li>
<li markdown="block">**Claude가 한 일을 순서대로 확인합니다.**

1. **판과 이미지 고르기** — Apache Jena 내려받기 문서에서 최신 판이 **6.4.0**임을 확인하고, Fuseki Docker 문서를 읽어 공식 키트에는 화면이 없다는 점을 짚었습니다. Docker Hub에서 이미지 두 개를 비교했습니다. `stain/jena-fuseki`는 2024년 5.1.0에서 갱신이 멈췄습니다. `secoresearch/fuseki`는 하루 전(12월 18일)에 6.4.0이 올라왔으며 브라우저 화면을 제공합니다. → **`secoresearch/fuseki:6.4.0`**.
2. **비밀번호** — 이미지를 내려받는 동안 `openssl rand`로 만든 값을 곧바로 `.env`에 썼습니다. 값은 출력하지 않았고, `.env`의 권한은 600으로 설정했습니다. `.gitignore`에 `.env`와 `fuseki-data/`가 이미 들어 있는지도 확인했습니다.
3. **실행** — `lsof`로 포트가 비어 있음을 확인(종료 코드 1)한 뒤 컨테이너를 띄웠습니다. 비밀번호는 `.env`를 셸 환경으로 읽어 `-e ADMIN_PASSWORD`처럼 **이름만** 넘겼습니다.
4. **데이터셋** — 관리 API(`POST /$/datasets`, `dbName=law&dbType=tdb2`)로 `law`를 만들었습니다(HTTP 200). 인증 정보는 명령줄 대신 그 자리에서 만든 임시 인증 파일(`--netrc-file <(…)`)로 넘겨 프로세스 목록에도 값이 보이지 않게 했습니다.
5. **확인** — 아래 질의가 `0`을 돌려줬습니다. 아직 아무것도 넣지 않았으니 올바른 결과입니다. 로그인 없이도 조회할 수 있습니다.

```text
curl -s http://localhost:3040/law/sparql -H 'Accept: text/csv' \
  --data-urlencode 'query=SELECT (COUNT(*) AS ?n) WHERE { ?s ?p ?o }'
```

6. **기록 · 커밋** — 띄우기 · 데이터셋 만들기 · 확인 · 멈추기 명령과 엔드포인트 표를 `fuseki/README.md`에 적고 커밋했습니다. 커밋하기 전에 README에 비밀번호 값이 들어가지 않았는지 `grep`으로 검사했습니다.

마지막 정리에서 Claude는 「컨테이너 메모리 상한은 2g이지만 Java가 쓰는 메모리는 기본값인 512MiB로 잡혀 있다」고 짚었습니다. JVM은 기본적으로 컨테이너 메모리의 1/4을 최대 힙으로 설정하기 때문입니다. 이 교재의 법령 9종(트리플 약 8만 개)은 512MiB로 충분했습니다.

이 프롬프트를 처리하는 데는 이미지 내려받기를 포함해 **4분 40초**가 걸렸습니다.
</li>
</ol>

## 따라 하기 ③ 브라우저로 확인하기

<ol class="steps" markdown="1">
<li markdown="block">**관리 화면 비밀번호를 클립보드로 받습니다.**

```text
브라우저에서 Fuseki 화면에 로그인할 비밀번호를 클립보드에 복사해 줘. 화면에는 찍지 마.
```

Claude는 `.env`에서 값만 추출해 `pbcopy`로 넘기고, 길이(48자)만 보여 줬습니다. 「로그인한 뒤에는 아무 글자나 한 번 복사해 클립보드를 비워 두라」고 덧붙였습니다. `pbcopy`는 macOS 명령입니다. Windows · Linux에서 같은 프롬프트가 작동하는지는 확인하지 못했습니다.
</li>
<li markdown="block">**`http://localhost:3040/`을 엽니다.** 로그인 창이 뜨면 사용자 이름 `admin`과 복사한 비밀번호를 입력합니다. 데이터셋 목록에 `/law`가 보이면 `query`를 누르고, 편집기에 확인 질의 `SELECT (COUNT(*) AS ?n) WHERE { ?s ?p ?o }`를 붙여 넣은 뒤 오른쪽의 ▶ 단추로 실행합니다.

![Fuseki 질의 화면: 확인 질의의 결과로 트리플 수 0이 나왔습니다](img/sl-02-query-count.webp)

`info` 탭에는 이 데이터셋의 엔드포인트가 정리되어 있습니다. 3장에서 데이터를 올릴 때 Graph Store Protocol(`/law/data`)을, 4장에서 질의할 때 `/law/sparql`을 씁니다.

![Fuseki info 탭: Graph Store Protocol · SPARQL Query · SPARQL Update 엔드포인트와 요청 통계. 아직 그래프가 없어 Dataset size는 비어 있습니다](img/sl-02-info.webp)
</li>
</ol>

!!! warning "막히면"
    - **「공식 Fuseki 이미지가 없다」 · 화면이 안 뜬다** — Apache는 이미지를 배포하지 않고, 공식 빌드 키트(`jena-fuseki-docker`)로 만든 서버에는 화면이 없습니다(「There is no UI」). → 화면이 있는 `secoresearch/fuseki:6.4.0`을 쓰거나, 공식 배포판(tar.gz)을 Java 21 이미지 위에 올리는 Dockerfile을 Claude에게 만들게 합니다. `stain/jena-fuseki`는 5.1.0에서 멈췄습니다.
    - **로그에 `Memory: 512.0 MiB`** — `--memory 2g`여도 JVM 기본 최대 힙은 컨테이너 메모리의 1/4입니다. 용량이 큰 데이터를 올리다가 메모리가 부족해지면 「`JAVA_TOOL_OPTIONS=-XX:MaxRAMPercentage=75`로 다시 띄워 줘」라고 요청합니다.
    - **포트 3030이 이미 쓰이고 있다** — 프롬프트의 포트를 비어 있는 다른 번호로 바꿉니다. `lsof`가 아무것도 출력하지 않고 종료 코드 1을 반환하면 해당 포트가 비어 있다는 뜻입니다.
    - **Claude가 영어로 답한다** — 「앞으로 한국어로 답해 줘」라고 요청하거나, `/config`에서 언어를 한국어로 설정합니다. 교재 준비 회차의 헤드리스 실행에서 이런 일이 있었습니다.
    - **커밋할 때마다 새 브랜치가 생긴다** — 첫 프롬프트처럼 「main에 바로 커밋, 메모리 파일은 쓰지 마」를 넣습니다.

## 이 교재를 찍은 환경

- 영상: 2026년 12월 19일, Claude Code 2.1.341 · Opus 5.5(노력 수준 medium) · 자동 모드. 같은 맥에서 교재 준비 회차의 `sl-fuseki`가 3030번을 쓰고 있어 녹화 회차는 `slrec-fuseki` · 3040번으로 했습니다. 맥 부하가 높은 날이라(load average 40~50) 이미지 내려받기가 오래 걸렸습니다.
- 녹화 회차 기록: ① 자료 받기 31초 · ② Fuseki 띄우기 4분 40초 · ③ 클립보드 12초, 세 프롬프트의 API 요금 환산 합계 약 $0.63(세션 기록의 토큰 수로 계산).
- 교재 준비 회차(헤드리스)는 같은 일을 4분 31초 · $0.57에 했고, 같은 이미지(`secoresearch/fuseki:6.4.0`)를 골랐습니다. 그 회차에서는 비밀번호를 미리 환경변수로 넘겼습니다. Claude는 JVM 메모리를 늘리려고 컨테이너를 지우고 다시 띄우려 했지만, 해당 환경의 거부 규칙(`docker rm` 금지)에 막혀 README에 방법만 적었습니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>1. 비밀번호를 프롬프트에 직접 적지 않고 `.env`에서 읽게 한 까닭은 무엇인가요?</summary>

프롬프트에 적은 값은 대화 기록과 화면에 남습니다. `.env`는 git에서 제외되고, 명령에는 환경변수 이름만 쓰이므로 값이 화면 · 파일 · 커밋 어디에도 남지 않습니다. 이 회차에서 Claude는 값을 만들 때도 출력하지 않았고, 관리 API를 호출할 때는 임시 인증 파일로 넘겨 프로세스 목록에도 보이지 않게 했습니다.
</details>

<details class="answer" markdown="1">
<summary>2. 확인 질의가 0을 돌려줬습니다. 실패인가요?</summary>

아닙니다. 데이터셋을 막 만든 상태라 트리플이 하나도 없으므로 0이 맞습니다. 질의 결과가 오류 없이 반환되었다는 것은 서버와 데이터셋이 정상적으로 작동한다는 뜻입니다. 3장에서 법령을 올린 뒤 같은 질의를 다시 실행하면 트리플 수가 나옵니다.
</details>

<details class="answer" markdown="1">
<summary>3. 컨테이너 메모리 상한을 2g로 줬는데 Fuseki가 512MiB만 쓰는 까닭은 무엇이고, 언제 늘려야 하나요?</summary>

JVM은 별도로 설정하지 않으면 컨테이너 메모리의 1/4을 최대 힙으로 사용합니다. 트리플 수십만 개 규모인 이 교재에서는 충분했습니다. 적재나 추론 중에 메모리 부족 오류가 나면 `JAVA_TOOL_OPTIONS=-XX:MaxRAMPercentage=75` 같은 설정으로 다시 띄우게 합니다.
</details>

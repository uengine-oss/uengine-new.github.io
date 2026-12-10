# graphify: 코드를 그래프로

> graphify로 소스 코드를 지식 그래프(노드 873개 · 엣지 2,453개)로 만들고, 코드 검색 전에 그래프를 확인하도록 안내하는 Claude 훅과 커밋할 때마다 그래프를 다시 만드는 git 훅을 연결합니다. 같은 질문에 grep과 그래프로 각각 답하며 그래프로 확인할 수 있는 범위를 비교합니다.

!!! tip "이 장의 산출물"
    태그 `step-08-graphify`

    - `.claude/settings.json` — `PreToolUse` 훅 두 개 추가(`Bash|Grep` 검색 전, `Read|Glob` 읽기 전)
    - `.git/hooks/post-commit` 등 4개 — 커밋 · 체크아웃 · 병합 뒤 그래프 다시 만들기(저장소마다 설치, 커밋되지 않음)
    - `docs/graphify.md` — graphify 쓰는 법(필요할 때 읽는 문서), `CLAUDE.md`에는 한 줄
    - `.gitignore` — `.venv-graphify/`, `graphify-out/`

## 무엇을 · 왜

코드가 많아질수록 Claude는 기능의 위치를 찾느라 `grep`과 파일 읽기를 반복합니다. 이때 읽은 출력은 모두 토큰을 사용합니다.

**graphify**는 소스를 tree-sitter로 분석해 클래스 · 메서드 · 호출 · 상속 · 시험 관계를 **지식 그래프**(`graphify-out/graph.json`)로 만듭니다. 코드만 분석할 때는 LLM이나 API 키가 필요 없습니다. 생성되는 파일은 세 가지입니다.

| 파일 | 무엇 |
|---|---|
| `graph.json` | 노드(클래스 · 메서드 · 파일)와 엣지(호출 · 참조 · 시험) |
| `GRAPH_REPORT.md` | 중심 노드, 묶음(커뮤니티) 요약 |
| `graph.html` | 브라우저에서 보는 그래프 |

`graphify query`(질문으로 관련 노드 찾기), `graphify path A B`(두 노드 사이 경로), `graphify callers 이름`(호출하는 곳) 같은 명령으로 그래프를 조회합니다. 훅은 두 가지를 사용합니다. **Claude 훅**은 Claude가 `grep`이나 파일 읽기를 실행하기 전에 그래프를 먼저 확인하도록 안내합니다. **git 훅**은 커밋할 때마다 그래프를 다시 만듭니다.

## 따라 하기 ① 설치와 그래프 만들기

<ol class="steps" markdown="1">
<li markdown="1">**범위를 정해서 맡깁니다.**

```text
graphify 를 이 프로젝트에만 설치해서 소스 코드를 지식 그래프로 만들어 줘. 코드를 찾기 전에 그래프를 먼저 보게 하는 Claude 훅과, 커밋할 때마다 그래프를 다시 만드는 git 훅도 연결해 줘. 전역 설정은 건드리지 말고, CLAUDE.md 도 늘리지 마.
```

Claude는 1분 29초 동안 다음 작업을 수행했습니다.

- 프로젝트의 `.venv-graphify/`에 `graphifyy`(PyPI 이름은 y가 두 개)를 설치했습니다.
- 코드 파일 105개로 노드 873개, 엣지 2,453개, 커뮤니티 45개의 그래프를 만들었습니다.
- `graphify claude install`은 CLAUDE.md에 안내를 추가하므로 사용하지 않고, 해당 명령으로 설치되는 훅만 `settings.json`에 직접 넣었습니다.
- `graphify hook install`로 git 훅 4개를 설치했습니다.
- `.venv-graphify/`와 `graphify-out/`은 `.gitignore`에 넣었습니다.

한계도 설명했습니다. graphify는 MyBatis 매퍼 XML을 읽지 못하므로 그래프에 포함하지 않습니다.

![설치 · 그래프 · Claude 훅 · git 훅 — 그리고 「알아 둘 점」](img/cc-ch8-install.webp)
</li>
<li markdown="1">**그래프를 화면에서 확인합니다.** `graphify-out/graph.html`을 브라우저로 열면 노드와 묶음이 보입니다. 오른쪽 검색창에 `deleteSample`을 입력하면 Controller · Service · ServiceImpl · Mapper의 `deleteSample()`과 관련 시험이 함께 표시됩니다.

![graph.html — 921 nodes · 2482 edges · 61 communities(커밋 뒤 git 훅이 다시 만든 그래프)](img/cc-ch8-graph.webp)

![deleteSample 검색 — 계층별 메서드와 시험](img/cc-ch8-graph-search.webp)
</li>
</ol>

## 따라 하기 ② 같은 질문, grep과 그래프

<ol class="steps" markdown="1">
<li markdown="1">**새 세션에서 코드를 찾는 질문을 합니다.**

```text
게시글을 삭제하면 화면에서 DB 까지 어떤 클래스와 SQL 을 거쳐? 공지사항 삭제도 같은 흐름인지 비교해 줘.
```

25초 만에 정확한 답을 얻었습니다. 게시글 삭제 흐름은 화면의 `sampleDelete()` → `POST /deleteSample.do` → Controller → Service → ServiceImpl(0건이면 예외) → Mapper → `DELETE FROM SAMPLE WHERE ID=#{id}` 순서로 설명했습니다. 공지사항도 같은 흐름이라는 비교표를 제시했습니다. 다만 Claude는 **grep으로** 검색했습니다. 세션 기록을 보면 graphify 훅은 Bash를 실행할 때마다 「graph.json이 있으니 `graphify query`를 먼저 쓰라」는 안내를 붙였지만, Claude는 따르지 않았습니다.
</li>
<li markdown="1">**그래프로 다시 풀어 보게 합니다.**

```text
그래프를 먼저 보라는 훅 안내가 나왔는데 grep 을 썼네. 이번엔 graphify 로 같은 질문에 답해 보고, grep 으로 찾을 때와 무엇이 다른지 비교해 줘.
```

`graphify` 명령을 실행하자 `command not found` 오류가 발생했습니다. 프로젝트 안에 설치해 PATH에 등록되지 않았기 때문입니다. Claude는 `graph.json`을 직접 읽어 같은 질문에 답하고 이렇게 비교했습니다.

| | grep | 그래프 |
|---|---|---|
| 호출 체인 | 같은 이름의 줄을 모아 사람이 순서를 추론 | 엣지로 순서가 바로 나옴 |
| 시험 위치 | 따로 검색 | 호출하는 쪽으로 함께 나옴 |
| SQL과 화면 | 찾을 수 있음 | 없음(MyBatis XML · Thymeleaf는 그래프에 없음) |
| 동작 내용(예외 · 리다이렉트) | 앞뒤 줄을 보면 확인 | 없음 |
| 신뢰도 | 글자 일치라 정확 | 호출 엣지 다수가 추정(INFERRED) |

그래프로 호출 흐름을 먼저 파악하고, SQL · 화면 · 동작 내용은 grep이나 파일 읽기로 확인하는 것이 적절하다고 정리했습니다.

![grep과 graph.json 비교표](img/cc-ch8-compare.webp)
</li>
</ol>

## 따라 하기 ③ 팀원도 쓰게 하기

<ol class="steps" markdown="1">
<li markdown="1">**같은 문제가 반복되지 않도록 수정합니다.**

```text
graphify 는 프로젝트의 .venv-graphify/bin 에 설치돼 있어. 다음 세션이나 팀원이 같은 일을 겪지 않게 고치고, 고친 방법으로 graphify query 를 한 번 실제로 써 본 뒤 커밋해 줘.
```

Claude는 `.venv-graphify/bin/graphify query "게시글 삭제 deleteSample 화면에서 DB까지 호출 흐름"`을 실행해 노드 158개를 찾았고, 사용법을 **CLAUDE.md에 11줄** 추가해 커밋했습니다. 커밋하자 git 훅이 그래프를 백그라운드에서 다시 만들었습니다(노드 921개).
</li>
<li markdown="1">**CLAUDE.md가 다시 늘었습니다.** 「CLAUDE.md도 늘리지 마」라는 첫 요청은 이전 세션에서만 전달해 새 세션의 Claude는 알지 못했습니다.

```text
CLAUDE.md 는 매번 읽히니 늘리지 않기로 했어. graphify 안내는 필요할 때만 읽히는 곳으로 옮기고 CLAUDE.md 에는 한 줄만 남긴 뒤 커밋해 줘.
```

Claude는 안내를 `docs/graphify.md`로 옮기고, CLAUDE.md에는 "코드 위치 · 호출 흐름을 찾을 때 `graphify`는 PATH에 없으니 `docs/graphify.md`를 먼저 읽는다" 한 줄만 남겼습니다. 절 제목까지 11줄이던 안내가 3줄이 되어 CLAUDE.md는 74줄에서 67줄로 줄었습니다. `.claude/rules/`에 두지 않은 이유도 설명했습니다. 이 폴더는 특정 경로의 파일을 다룰 때 적용할 규칙을 두는 곳입니다. graphify 안내는 필요할 때 찾아 읽는 문서로 구분했습니다.

![docs/graphify.md로 옮기고 CLAUDE.md는 한 줄](img/cc-ch8-move.webp)
</li>
</ol>

!!! note "대화에서 한 말은 다음 세션에 남지 않습니다"
    「CLAUDE.md는 늘리지 마」 같은 팀의 결정은 **파일**에 남겨야 다음 세션에서도 적용됩니다. 이 결정도 CLAUDE.md에 한 줄로 적어 둘 수 있습니다(3장).

## 산출물: 훅과 문서의 형식

Claude 훅은 `PreToolUse`에 matcher 두 개로 등록됩니다. graphify가 그래프에서 찾은 위치나 「그래프를 먼저 보라」는 안내를 `additionalContext`로 Claude에 전달합니다. 명령을 막거나 바꾸지는 않는 **안내형** 훅입니다.

```json
{
  "matcher": "Bash|Grep",
  "hooks": [{ "type": "command",
              "command": "\"$CLAUDE_PROJECT_DIR\"/.venv-graphify/bin/graphify hook-guard search",
              "timeout": 10 }]
},
{
  "matcher": "Read|Glob",
  "hooks": [{ "type": "command",
              "command": "\"$CLAUDE_PROJECT_DIR\"/.venv-graphify/bin/graphify hook-guard read",
              "timeout": 10 }]
}
```

`docs/graphify.md`는 짧은 사용 안내입니다.

````markdown
# graphify 사용 안내

`graphify` 는 PATH 에 없다. 프로젝트 로컬 설치 `.venv-graphify/bin/graphify` 를 경로로 호출한다 (…각자 로컬에 둔다).

```bash
.venv-graphify/bin/graphify query "게시글 삭제 호출 흐름"   # 호출 체인·테스트 위치 (결과가 잘리면 --budget N)
.venv-graphify/bin/graphify path "A" "B"                    # 두 노드 사이 최단 경로
.venv-graphify/bin/graphify explain "X"                     # 노드와 이웃 설명
```

- 훅이 `graphify query` 를 안내하면 위 경로로 실행한다.
- 그래프에는 SQL XML·템플릿·메서드 본문이 없으므로 이 부분은 grep/Read 로 채운다.
````

!!! warning "막히면"
    - **`graphify: command not found`** — 프로젝트 안에 설치했다면 `.venv-graphify/bin/graphify`처럼 경로를 지정해 실행합니다. `uv tool install graphifyy`로 설치하면 PATH에서 바로 실행할 수 있지만 사용자 전체 환경에 설치됩니다.
    - **훅 안내가 있는데 Claude가 grep을 씀** — 안내형 훅이라 강제하지 않습니다. 「그래프부터 봐」라고 말하거나, `graphify install --project --strict`의 엄격 모드(세션의 첫 Read · Grep을 그래프를 보기 전까지 막음)를 검토합니다.
    - **SQL을 그래프에서 못 찾음** — MyBatis 매퍼 XML은 그래프에 들어가지 않습니다. SQL은 grep으로 찾습니다.
    - **팀원 PC에서 훅 오류** — `.venv-graphify/`는 커밋되지 않으므로 각자 설치하고 `graphify hook install`을 실행해야 합니다.
    - **그래프가 오래됨** — 커밋 후 그래프를 다시 만드는 작업은 백그라운드에서 실행됩니다. 로그는 `~/.cache/graphify-rebuild.log`에 있습니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>graphify의 Claude 훅은 5장의 Stop 훅, 6장의 RTK 훅과 무엇이 다릅니까?</summary>

5장의 Stop 훅은 `block`으로 작업 종료를 막고, 6장의 RTK 훅은 `updatedInput`으로 명령을 바꿉니다. graphify 훅은 `additionalContext`로 **안내만** 추가하므로 Claude가 따르지 않을 수 있습니다. 이 장에서도 처음에는 grep을 썼습니다.
</details>

<details class="answer" markdown="1">
<summary>그래프만으로 「게시글 삭제가 DB까지 어떻게 가나」에 답할 수 있었습니까?</summary>

절반만 답할 수 있었습니다. Controller → Service → ServiceImpl → Mapper 호출 체인과 관련 시험은 그래프에서 바로 나왔지만, SQL(MyBatis XML)과 화면(Thymeleaf), 메서드 내부 동작은 그래프에 없어 grep이나 파일 읽기로 확인했습니다.
</details>

<details class="answer" markdown="1">
<summary>새 세션의 Claude가 CLAUDE.md를 11줄 늘렸습니다. 이유는 무엇이며, 어떻게 재발을 막을 수 있습니까?</summary>

「CLAUDE.md를 늘리지 마」라는 요청은 이전 세션의 대화에만 남아 새 세션에서는 알지 못했습니다. 팀의 결정은 파일(CLAUDE.md 한 줄 등)에 남겨야 다음 세션에서도 적용됩니다.
</details>

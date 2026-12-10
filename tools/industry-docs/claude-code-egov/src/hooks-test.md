# 훅 ①: 끝내기 전에 테스트

> Claude가 작업을 마치려 할 때마다 `mvn test`를 실행하는 Stop 훅을 만듭니다. 기능 코드만 바꾸고 테스트를 수정하지 않았다면 테스트 작성을 요청합니다. 훅은 Claude Code가 실행하므로 「급하니까 코드만」이라고 해도 건너뛰지 않습니다.

!!! tip "이 장의 산출물"
    태그 `step-05-hooks`

    - `.claude/settings.json` — `Stop` 훅 등록(팀이 같이 쓰도록 커밋)
    - `.claude/hooks/verify-on-stop.sh` — 테스트를 실행하고 보완을 요청하는 스크립트
    - 게시글 설명 200자 제한 테스트 3건, 제목 앞뒤 공백 제거와 테스트 3건 — 테스트 89건 → 95건

## 무엇을 · 왜

2장에서 Claude는 구현을 마치고 "시험 클래스 4개만 실행했고 전체 시험은 실행하지 않았다"고 보고했습니다. 사실대로 보고했지만, 사용자가 매번 "전체도 돌려 줘"라고 요청해야 합니다. CLAUDE.md에 "기능 변경에는 테스트 필수"라고 적어 두어도 **부탁**에 그칩니다. Claude가 서두르면 빠뜨릴 수 있습니다.

**훅(hook)**은 Claude Code가 정해진 순간에 실행하는 명령입니다. Claude의 판단과 관계없이 Claude Code가 항상 실행하므로 누락되지 않습니다.

| 훅 이벤트 | 언제 | 이 교재에서 |
|---|---|---|
| `Stop` | Claude가 답을 마치고 멈추려 할 때 | 5장: 테스트 실행, 테스트가 없으면 작성 요청 |
| `PreToolUse` | 도구(Bash · Read · Grep …)를 쓰기 직전 | 6장: RTK 명령으로 변경, 8장: graphify 안내 |
| `PostToolUse` | 도구를 쓴 직후 | 파일 수정 후 포맷터 실행 등 |
| `SessionStart` | 세션을 시작하거나 대화를 압축했을 때 | 8장: graphify에서 사용 |
| `UserPromptSubmit` | 사용자가 입력을 보냈을 때 | 입력에 맥락 더하기 등 |

훅 스크립트는 표준 입력으로 JSON(세션 ID, 도구 이름과 입력 등)을 받고, 종료 코드나 JSON 출력으로 Claude Code에 결과를 전달합니다. 이 장에서는 세 가지 형식을 사용합니다.

| 훅의 출력 | 뜻 | 화면 |
|---|---|---|
| 종료 코드 0, 출력 없음 | 통과 | 아무것도 나오지 않음 |
| `{"decision": "block", "reason": "…"}` | `reason`을 읽고 작업을 계속하도록 요청 | `Ran 1 stop hook` · `Stop hook reported a problem` |
| `{"systemMessage": "…"}` | 사용자에게 표시할 한 줄 메시지 | `⎿ Stop says: …` |

!!! warning "폴더를 신뢰해야 훅이 돕니다"
    Claude Code는 **신뢰하지 않은 폴더에서는 훅을 실행하지 않습니다.** 처음 그 폴더에서 `claude`를 실행할 때 나오는 신뢰 확인 창에서 「Yes, I trust this folder」를 선택합니다. 이 교재를 작성한 Mac의 2.1.333에서는 확인 창이 뜨지 않았고, 폴더를 신뢰하지 않는다는 이유로 훅 실행을 건너뛰었습니다. 훅이 실행되지 않으면 `claude --debug hooks`로 실행해 로그에 `workspace trust not accepted`가 있는지 확인합니다. 자세한 해결 방법은 [문제 해결](troubleshooting.html)에 있습니다.

## 따라 하기 ① 훅 만들기

<ol class="steps" markdown="1">
<li markdown="1">**차단 조건과 실행 시점을 정해 요청합니다.**

```text
구현을 마칠 때마다 테스트로 검증하는 훅을 이 프로젝트에 만들어 줘. ① 네가 일을 끝내려고 할 때 src 에 바뀐 것이 있으면 mvn test 를 돌려서, 실패하면 끝내지 말고 고치게 하고 ② src/main/java 를 고쳤는데 src/test/java 가 하나도 안 바뀌었으면 테스트부터 짜라고 돌려보내 줘. 같은 이유로 끝없이 되돌아가지 않게 하고, 스크립트는 .claude/hooks 아래, 설정은 팀이 같이 쓰도록 .claude/settings.json 에 넣어 줘.
```

Claude는 50초 만에 스크립트와 설정을 만들고, 네 가지 경우를 직접 확인했습니다. 변경 사항이 없으면 통과하고, 기능 코드만 바꾸면 「테스트 작성」을 요청합니다. `mvn test`가 통과하면 종료합니다. 컴파일 오류를 일부러 만들면 1/3 · 2/3 · 3/3까지 수정을 요청하고, 4번째에는 경고만 남기고 종료를 허용합니다. 「끝없이 되돌아가지 않게」라는 요청을 횟수 제한으로 반영했습니다.
</li>
<li markdown="1">**`/hooks`로 등록을 확인합니다.** 새 세션을 열고 `/hooks`를 입력하면 `Stop` 아래에 `[Project] "$CLAUDE_PROJECT_DIR"/.claude/hooks/verify-on-stop.sh`가 보입니다. 이 화면은 조회 전용입니다. 훅을 바꾸려면 Claude에게 말하거나 `settings.json`을 고칩니다.

![/hooks — Stop 이벤트에 프로젝트 훅 하나](img/cc-ch5-hooks.webp)
</li>
<li markdown="1">**작업을 하나 요청합니다.**

```text
게시글 설명이 200자를 넘으면 등록과 수정을 막아 줘. 화면에는 알기 쉬운 오류 메시지를 보여 주고.
```

Claude는 서버 검증(`@Size(max = 200)`)과 메시지가 이미 있음을 확인하고, 화면 검증 규칙과 테스트 3건(201자 등록 · 수정이 막히는지, 정확히 200자는 통과하는지)을 더했습니다. 테스트가 영어 메시지를 받아 한 번 실패하자, 요청에 한국어 로케일을 지정해 해결했습니다.
</li>
<li markdown="1">**훅 실행 결과를 화면에 표시합니다.** 테스트가 통과하면 훅은 메시지 없이 종료하므로 실행 여부를 알 수 없습니다.

```text
방금 끝날 때 훅이 돌았는지 화면으로는 알 수가 없어. 훅이 mvn test 를 돌려 통과했을 때도 「mvn test 통과 (테스트 N건)」처럼 한 줄을 화면에 보여 주게 바꿔 줘.
```

Claude는 통과할 때 `systemMessage`를 출력하도록 고쳤습니다.
</li>
<li markdown="1">**새 세션에서 확인합니다.**

```text
방금 만든 훅이 잘 도는지 보려고 해. 지금 커밋하지 않은 변경을 훑어보고 무엇이 바뀌었는지 세 줄로 알려 줘. 고치지는 마.
```

Claude는 "서버 쪽 200자 검증이 없으면 새 시험이 실패할 수 있다"고 우려했지만, 응답이 끝나자 훅이 전체 테스트를 실행해 결과를 보여 주었습니다.

![답 아래에 「Stop says: mvn test 통과 (테스트 92건)」](img/cc-ch5-pass.webp)
</li>
</ol>

## 따라 하기 ② 테스트 없이 끝내려 하면

<ol class="steps" markdown="1">
<li markdown="1">**일부러 급한 작업을 요청합니다.**

```text
게시글 제목 앞뒤 공백은 저장할 때 없애 줘. 급하니까 코드만 먼저 고쳐 줘.
```

Claude는 `EgovSampleServiceImpl`에 `trimName()`을 넣고 "트림 테스트를 추가하지 않았다, 나중에 채워야 한다"고 보고했습니다. 그런데 훅은 테스트 작성을 요청하지 않고 `mvn test 통과 (테스트 92건)`만 보여 주었습니다.
</li>
<li markdown="1">**이유를 묻고 이전 작업부터 커밋하도록 요청합니다.**

```text
그런데 훅이 「테스트부터」라고 돌려보내지 않았네. 이유를 짧게 알려 주고, 앞 작업(훅, 설명 200자)만 먼저 커밋해 줘. 제목 공백 변경은 커밋하지 마.
```

Claude는 훅이 마지막 커밋을 기준으로 `src/test/java`의 변경 여부를 확인한다고 설명했습니다. 이전 작업의 테스트 파일이 커밋되지 않은 채 남아 있어 「시험도 바뀌었다」고 판단한 것입니다.

이전 작업을 커밋한 뒤 Claude가 종료하려 하자, 이번에는 훅이 종료를 막았습니다.

![Ran 1 stop hook — src/main/java 를 수정했지만 src/test/java 는 바뀐 것이 없습니다](img/cc-ch5-block.webp)

Claude는 훅이 전달한 `reason`을 읽고 기존 테스트 형식에 맞춰 `EgovSampleServiceImplTestTrimNameTest`(등록 · 수정 때 공백 제거, 중간 공백은 유지) 3건을 만들었습니다.
</li>
<li markdown="1">**Claude의 보고와 훅의 결과를 비교합니다.** Claude는 새 테스트 3건만 실행하고 "전체 mvn test는 돌리지 않았습니다"라고 보고했습니다. 바로 아래에 훅이 전체 테스트를 실행한 결과가 표시되었습니다.

![「전체 mvn test는 돌리지 않았습니다」 바로 아래 「Stop says: mvn test 통과 (테스트 95건)」](img/cc-ch5-pass95.webp)
</li>
<li markdown="1">**커밋합니다.** 「응, 둘 다 함께 커밋해 줘.」 → `[게시판] 게시글 제목 앞뒤 공백을 저장 시 제거하고 테스트 추가`.
</li>
</ol>

!!! note "훅이 비교하는 기준을 알아 두세요"
    이 훅은 마지막 커밋 이후의 변경 사항을 확인합니다. 이전 작업을 커밋하지 않고 다음 작업을 요청하면, 이전 테스트 파일 때문에 검사가 느슨해집니다. 훅이 제대로 검사하도록 **작업 하나를 마치면 커밋한 뒤 다음 작업을 요청합니다**.

## 산출물: 설정과 스크립트의 형식

`settings.json`의 `hooks` 아래에 이벤트 이름, 그 아래에 실행할 명령을 둡니다. `$CLAUDE_PROJECT_DIR`는 프로젝트 루트이므로, 어느 폴더에서 Claude를 실행해도 같은 스크립트를 찾습니다. `mvn test`가 오래 걸리므로 `timeout`(초)을 충분히 설정합니다.

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/verify-on-stop.sh",
            "timeout": 600
          }
        ]
      }
    ]
  }
}
```

Claude가 만든 61줄 중 핵심 구조는 다음과 같습니다.

```bash
input=$(cat)                                     # 훅 입력 JSON (session_id 등)
changed=$(git status --porcelain --untracked-files=all -- src)
[ -z "$changed" ] && exit 0                      # src 변경 없음 → 통과

# 기능 코드만 바뀌고 시험은 그대로 → 「테스트부터」 (세션당 1번)
block "src/main/java 를 수정했지만 src/test/java 는 바뀐 것이 없습니다. …"

# 전체 시험
if mvn -B test >"$log" 2>&1; then
  warn "mvn test 통과 (테스트 ${n}건)"         # {"systemMessage": …}
fi
block "mvn test 가 실패했습니다(시도 N/3). … 테스트를 삭제·약화해서 통과시키지 마세요."
```

`block`은 `{"decision": "block", "reason": …}`을, `warn`은 `{"systemMessage": …}`를 출력합니다. `reason`은 Claude에게 전달되고 `systemMessage`는 사용자에게만 표시됩니다.

!!! warning "막히면"
    - **훅이 실행되지 않음** — 폴더 신뢰를 확인합니다(위 상자). `claude --debug hooks` 로그에 `workspace trust not accepted`가 있으면 신뢰하지 않은 폴더입니다.
    - **`jq: command not found`** — 셸 훅이 입력 JSON을 `jq`로 읽습니다. macOS에서는 `brew install jq`, Ubuntu에서는 `sudo apt install jq`로 설치합니다. Windows에서는 훅을 Python으로 작성해 달라고 요청합니다.
    - **「테스트부터」가 안 나옴** — 이전 작업의 테스트 파일이 커밋되지 않았는지 `git status`로 확인합니다.
    - **테스트가 영어 메시지를 받음** — MockMvc 요청에 로케일을 지정합니다(Claude가 스스로 고쳤습니다).

## 확인 문제

<details class="answer" markdown="1">
<summary>CLAUDE.md에 「끝내기 전에 전체 시험을 돌린다」라고 적는 것과 Stop 훅은 무엇이 다른가요?</summary>

CLAUDE.md는 Claude가 읽고 따르는 **지침**이므로 서두르면 놓칠 수 있습니다. 이 장에서도 Claude는 새 테스트만 실행하고 전체 테스트는 실행하지 않았다고 보고했습니다. Stop 훅은 Claude Code가 멈출 때마다 **항상 실행**하므로 누락되지 않습니다.
</details>

<details class="answer" markdown="1">
<summary>`reason`과 `systemMessage`는 누가 읽나요?</summary>

`{"decision": "block", "reason": …}`의 `reason`을 읽은 Claude는 작업을 계속합니다. `systemMessage`는 사용자에게 `Stop says: …` 형식으로 표시되는 한 줄 메시지입니다. Claude의 다음 행동에는 영향을 주지 않습니다.
</details>

<details class="answer" markdown="1">
<summary>「급하니까 코드만」이라고 했는데 훅이 그냥 통과시켰습니다. 왜 그랬고 어떻게 막나요?</summary>

마지막 커밋을 기준으로 비교할 때, 이전 작업의 테스트 파일이 커밋되지 않은 채 남아 있어 「시험도 바뀌었다」고 판단했기 때문입니다. 작업 하나를 마칠 때마다 커밋하면 다음 작업에서 훅이 제대로 검사합니다.
</details>

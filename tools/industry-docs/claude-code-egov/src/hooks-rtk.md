# 훅 ②: RTK로 토큰 줄이기

> RTK(Rust Token Killer)는 PreToolUse 훅으로 Claude가 실행하려는 명령을 `rtk …`로 바꿔 출력을 줄입니다. 이 장에서는 RTK를 프로젝트 훅으로 연결하고, RTK가 지원하지 않는 `mvn test`에는 프로젝트 필터와 짧은 훅을 추가해 출력 3,230줄을 4줄로 줄입니다.

!!! tip "이 장의 산출물"
    태그 `step-06-rtk`

    - `.claude/settings.json` — `PreToolUse` 훅 두 개(`rtk hook claude`, `rtk-mvn-test.sh`)
    - `.claude/hooks/rtk-mvn-test.sh` — `mvn … test`를 `rtk mvn … test`로 바꾸는 훅(18줄)
    - `.rtk/filters.toml` — `mvn test` 출력에서 테스트 요약과 실패만 남기는 필터(인라인 테스트 2건 포함)
    - `README.md` — 「RTK 설치와 `rtk trust` 한 번」 안내 한 줄

## 무엇을 · 왜

Claude가 실행한 명령의 출력은 그대로 대화에 들어갑니다. 이 게시판에서 `mvn test`를 한 번 실행하면 3,230줄, 약 19만 자가 출력됩니다. 테스트 한 번에 약 4만 8천 토큰을 쓰지만, 필요한 정보는 「95건 통과」 한 줄뿐입니다.

RTK는 명령의 출력을 줄여 주는 도구입니다. Claude에게 `rtk`를 붙여 실행하도록 요청할 수도 있지만, 여기서는 **훅으로 명령을 바꿔 실행**합니다.

1. Claude가 `git status`를 실행하려 합니다.
2. Claude Code가 `PreToolUse` 훅 `rtk hook claude`에 그 명령을 JSON으로 넘깁니다.
3. 훅이 `{"hookSpecificOutput": {"updatedInput": {"command": "rtk git status"}}}`를 돌려줍니다.
4. Claude Code는 바뀐 명령을 실행하고, 줄어든 출력이 대화에 들어갑니다.

Claude는 원래 명령을 실행했다고 인식하고, 화면의 `Bash(...)` 줄에도 원래 명령이 보입니다. 바뀌는 것은 실행되는 명령과 그 출력입니다.

!!! note "`rtk init`을 쓰지 않는 이유"
    `rtk init -g`는 사용자 전체 설정(`~/.claude/settings.json`)에 훅을 등록합니다. `-g` 없이 `rtk init`을 실행하면 훅은 등록하지 않고 **CLAUDE.md에 RTK 사용 안내 137줄을 덧붙입니다**(rtk 0.42.0 실측). 3장에서 60줄 안으로 줄인 CLAUDE.md가 세 배가 되므로, 이 실습에서는 프로젝트 `settings.json`에 훅만 넣습니다.

## 따라 하기 ① 프로젝트 훅으로 연결

<ol class="steps" markdown="1">
<li markdown="1">**설정 위치를 지정해 요청합니다.**

```text
RTK 를 이 프로젝트에 훅으로 연결해 줘. 전역 설정(rtk init -g)은 건드리지 말고, CLAUDE.md 도 늘리지 말고, 팀이 같이 쓰도록 프로젝트 .claude/settings.json 의 PreToolUse 훅으로 넣어 줘.
```

Claude는 "rtk init은 CLAUDE.md나 전역 설정을 건드릴 수 있어서 쓰지 않는다"며 `settings.json`에 11줄을 직접 넣었습니다. `git status`를 훅에 입력해 `rtk git status`로 바뀌는지도 테스트했습니다(15초). 팀원도 RTK를 설치해야 한다고 안내했습니다.

![PreToolUse matcher Bash → rtk hook claude](img/cc-ch6-hook.webp)
</li>
<li markdown="1">**같은 세션에서 바로 확인합니다.**

```text
git status 와 최근 커밋 세 개를 보여 줘.
```

화면의 `Bash(...)` 줄은 `git status; git log -3` 그대로지만, 결과는 RTK 형식(`* main`, `4c4b469 [게시판] … (3분 전) <실습>`)으로 간결하게 표시되었습니다. 훅은 세션을 다시 열지 않아도 바로 적용되었습니다.

![원래 명령 그대로, 결과는 RTK의 짧은 형식](img/cc-ch6-git.webp)
</li>
</ol>

## 따라 하기 ② `mvn test`는 직접 맡긴다

RTK는 `git`, `ls`, `grep`처럼 자주 쓰는 명령은 알아서 바꾸지만 `mvn test`는 바꾸지 않습니다(`rtk hook check "mvn test"` → `No rewrite`).

<ol class="steps" markdown="1">
<li markdown="1">**필터를 만들고 출력 감소량을 측정하도록 요청합니다.**

```text
mvn test 출력은 RTK 훅이 줄이지 않아. RTK 프로젝트 필터로 mvn 출력에서 시험 결과 요약과 실패만 남기게 하고, 실제로 얼마나 줄었는지 비교해서 보여 줘.
```

Claude는 3분 30초 동안 다음 작업을 수행했습니다.

- RTK 문서를 읽고, 내장 `mvn-build` 필터가 `test`를 처리하지 않는다는 점을 확인했습니다.
- 원본 출력을 저장하고 `.rtk/filters.toml`에 `mvn-test` 필터를 작성했습니다. 성공 · 실패 두 경우의 인라인 테스트를 넣고 `rtk verify`로 통과 여부를 확인했습니다.
- `rtk trust`로 이 폴더의 필터를 신뢰할 수 있는 필터로 등록했습니다.
- 훅이 `mvn test`를 `rtk mvn test`로 바꾸지 않는다는 것을 발견하고, **요청 범위 밖이라고 밝힌 뒤** 짧은 훅 `rtk-mvn-test.sh`를 하나 더 만들었습니다.

| 상황 | 원본 | RTK 필터 후 | 감소 |
|---|---|---|---|
| 전부 통과(95건) | 3,230줄 / 193,578자 | 4줄 / 236자 | 99.9% |
| 일부러 넣은 실패 테스트 2건 | 3,269줄 / 196,085자 | 23줄 / 1,546자 | 99.2% |

실패하면 해당 테스트 클래스와 메서드, `[ERROR] Failures:` 요약이 남습니다. 확인용으로 만든 실패 테스트는 삭제했습니다.
</li>
<li markdown="1">**토큰 절감량을 확인합니다.**

```text
이제 mvn test 를 한 번 돌려 보고, rtk gain 으로 이 프로젝트에서 지금까지 얼마나 아꼈는지 보여 줘.
```

`rtk gain --project`로 확인한 결과, 명령 73건의 입력 209.0K 토큰이 출력 14.3K 토큰으로 줄었습니다. 절감량은 194.8K(93.2%)이며, 그중 193.2K는 `mvn test` 4회에서 줄었습니다. 이번에는 Claude가 `rtk mvn test`를 직접 실행했습니다.
</li>
</ol>

## 따라 하기 ③ 추정이 아니라 확인

<ol class="steps" markdown="1">
<li markdown="1">**훅이 명령을 바꾸는지 확인합니다.**

```text
이번엔 rtk 를 붙이지 말고 그냥 mvn test 로 실행해 봐. 훅이 알아서 바꿔 주는지 보자.
```

원본 출력 189KB가 그대로 표시되었습니다. Claude는 원인을 이렇게 추정했습니다. "실행 중인 세션이 두 번째 훅 추가를 반영하지 않았다고 추정합니다. … 세션을 새로 시작한 뒤 다시 시켜 보세요."

![「세션이 두 번째 훅을 반영하지 않았다고 추정합니다」](img/cc-ch6-guess.webp)
</li>
<li markdown="1">**추정 대신 확인을 요구합니다.**

```text
추정하지 말고 확인해 줘. 방금 실제로 실행한 명령 문자열이 훅 스크립트의 조건과 맞는지부터 봐 줘.
```

11초 뒤 Claude는 "원인을 찾았고, 추정이 틀렸습니다"라고 답했습니다. Claude가 실행한 명령은 `cd /Users/Shared/cc-egov/egov-board; mvn test`였고, 훅은 `mvn`으로 **시작하는 명령만** 바꾸도록 설정되어 있었습니다. Claude는 앞서 이 한계를 기록해 두고도 `cd …;`를 붙여 실행했다고 인정하고 추정을 거두었습니다.

![「원인을 찾았고, 추정이 틀렸습니다」](img/cc-ch6-truth.webp)
</li>
<li markdown="1">**고치고 같은 명령으로 다시 확인합니다.**

```text
응, 고쳐 줘. 고친 뒤 cd 로 시작하는 mvn test 를 실제로 실행해서 출력이 줄었는지 보여 줘.
```

훅이 `;`, `&&`, `||` 뒤의 `mvn … test`도 바꾸도록 수정했습니다. 같은 `cd …; mvn test`를 실행하자 출력이 4줄로 줄었습니다. `rtk gain` 기록에도 `rtk:toml mvn test -100% (48.3K)`가 추가되었습니다.

![같은 명령이 이번에는 4줄 — 바뀐 경우와 그대로 두는 경우 표](img/cc-ch6-fixed.webp)
</li>
<li markdown="1">**팀원 안내를 남기고 커밋합니다.**

```text
좋아. 팀원은 RTK 설치와 rtk trust 를 한 번 해야 한다는 걸 README 에 한 줄로 적고, 오늘 바꾼 것을 커밋해 줘.
```

파일 4개를 `[게시판] RTK 훅과 mvn test 출력 필터 추가`로 커밋했습니다. Stop 훅은 `mvn test`를 직접 실행하므로 이 변경의 영향을 받지 않습니다.
</li>
</ol>

## 산출물: 명령을 바꾸는 훅과 필터의 형식

PreToolUse 훅은 `matcher`로 대상 도구를 지정합니다. 같은 matcher 아래 훅 두 개가 순서대로 등록되어 있습니다.

```json
"PreToolUse": [
  {
    "matcher": "Bash",
    "hooks": [
      { "type": "command", "command": "rtk hook claude" },
      { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/rtk-mvn-test.sh" }
    ]
  }
]
```

명령을 바꾸는 훅은 `updatedInput`에 바꾼 입력을 담아 출력합니다.

```json
{"hookSpecificOutput": {"hookEventName": "PreToolUse",
  "permissionDecisionReason": "RTK mvn-test filter",
  "updatedInput": {"command": "cd /Users/Shared/cc-egov/egov-board; rtk mvn test"}}}
```

RTK 프로젝트 필터는 `match_command`(정규식)에 맞는 명령의 출력에서 `keep_lines_matching`에 맞는 줄만 남깁니다. `[[tests.<필터 이름>]]`에 입력과 기대 출력을 적어 두면 `rtk verify`로 검증합니다.

```toml
schema_version = 1

[filters.mvn-test]
description = "mvn test: 시험 결과 요약과 실패만 남김"
match_command = "^mvn\\s+(?:\\S+\\s+)*test\\b"
strip_ansi = true
keep_lines_matching = [
  "^\\[(INFO|WARNING|ERROR)\\] Tests run: \\d+, Failures: \\d+, Errors: \\d+, Skipped: \\d+$",
  "<<< (FAILURE|ERROR)!",
  "^\\[ERROR\\]",
  "^\\[(INFO|WARNING)\\] BUILD",
  "^\\[INFO\\] Total time:",
]
max_lines = 80
on_empty = "mvn test: 출력 없음"
```

프로젝트 필터는 저장소의 파일로 출력을 변경합니다. 따라서 각자 `rtk trust`로 신뢰할 수 있는 필터로 등록해야 적용됩니다. 필터 파일이 바뀌면 다시 등록합니다.

!!! warning "막히면"
    - **`classifier gave no verdict … a hook changed this call's input`** — 자동 모드의 분류기가 훅이 바꾼 명령을 판정하지 않아 호출이 한 번 차단된 것입니다. 같은 명령을 다시 시도하면 바뀐 입력으로 판정됩니다. Claude가 다시 시도하지 않고 다른 도구를 사용하기도 합니다(7장).
    - **필터가 적용되지 않음** — `rtk trust --list`로 이 폴더가 신뢰 목록에 있는지 확인합니다.
    - **`mvn test` 출력이 줄지 않음** — 명령이 `cd …;`나 `&&` 뒤에 있는지 확인합니다. 이 장의 첫 훅은 맨 앞의 `mvn`만 바꿨습니다.
    - **`rtk gain`에 모르는 명령이 보임** — `--history`는 이 PC 전체 기록입니다. 이 프로젝트만 보려면 `--project`를 씁니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>RTK 훅이 명령을 바꾸면 Claude는 그 사실을 아나요?</summary>

모릅니다. Claude는 원래 명령을 실행했다고 인식하고, 화면의 `Bash(...)` 줄에도 원래 명령이 보입니다. 바뀐 명령이 실행되고 줄어든 출력만 대화에 들어갑니다. 어떤 명령이 바뀌었는지는 `rtk gain --project --history`로 확인합니다.
</details>

<details class="answer" markdown="1">
<summary>`mvn test`는 왜 RTK 훅만으로 줄지 않았나요?</summary>

RTK에 `mvn test`를 바꾸는 규칙이 없기 때문입니다. 프로젝트 필터는 `rtk mvn test`처럼 RTK를 거쳐 실행할 때 적용됩니다. 그래서 `mvn … test`를 `rtk mvn … test`로 바꾸는 훅을 하나 더 두었습니다.
</details>

<details class="answer" markdown="1">
<summary>훅이 안 도는 원인을 Claude가 「세션이 반영 못 했다」고 추정했을 때 무엇을 했나요?</summary>

「추정하지 말고, 실제로 실행한 명령이 훅 조건과 맞는지부터 확인해」라고 했습니다. Claude는 명령이 `cd …;`로 시작해 조건에 맞지 않았음을 확인하고 추정을 거두었습니다. 이 장의 두 번째 교훈은 AI가 분석한 원인도 근거를 확인해야 한다는 점입니다.
</details>

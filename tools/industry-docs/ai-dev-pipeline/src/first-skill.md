# 첫 스킬 만들기

> 되풀이하는 절차를 스킬 하나로 만듭니다. `SKILL.md`의 앞머리(이름과 설명)는 늘 보이고, 본문은 그 일을 할 때만 읽힙니다. 화면 녹화를 받아쓰고 말한 시각의 화면을 뽑는 작은 스킬을 만들어 본 뒤, 절차가 커지면 다른 스킬을 부르는 지휘자 스킬로 나누는 방법을 살펴봅니다.

## 무엇을 · 왜

메모리가 "무엇을 지킬지"를 적는다면, 스킬은 "어떻게 할지"를 적은 절차서입니다. 스킬은 폴더 하나입니다.

```text
~/.claude/skills/<이름>/
├── SKILL.md          앞머리(name · description) + 절차 본문
├── scripts/          판단이 필요 없는 일을 하는 도구
└── references/       본문이 "필요하면 읽어라"라고 가리키는 긴 참고 문서
```

스킬은 세 단계로 읽힙니다.

| 단계 | 언제 | 무엇이 읽히나 |
|---|---|---|
| 1 | 언제나 | `name`과 `description`만 |
| 2 | 그 일을 할 때 | `SKILL.md` 본문 |
| 3 | 본문이 가리킬 때 | `references/`의 문서, `scripts/`의 사용법 |

그래서 스킬을 수십 개 두어도 평소 대화에 부담이 늘지 않습니다. 대신 `description`이 "이 스킬을 언제 쓸지"를 판단하는 유일한 근거가 되므로, 하는 일과 함께 **사람이 실제로 쓰는 말**을 넣어야 합니다.

또 하나의 원칙은 **스킬은 절차서이고, 일은 도구가 한다**는 것입니다. 받아쓰기, 화면 뽑기, 빈칸 검사처럼 판단이 필요 없는 일은 스크립트가 하고, 모델은 스크립트의 결과를 읽고 판단합니다. 같은 입력에 늘 같은 결과를 얻고 토큰도 아낄 수 있습니다.

유엔진 환경에서 자주 쓰는 스킬은 다음과 같습니다.

| 스킬 | 언제 | 하는 일 |
|---|---|---|
| `feature-ship-studio` | 기능 하나를 끝까지 완성할 때 | 계획 · 구현 · 시험 · 회귀 · 스펙 · 영상 · 튜토리얼 · 제품 페이지 · 기록, 빈칸 검사([15장](feature-bundle.html)) |
| `screen-review-ship` | 화면 녹화를 받았을 때 | 받아쓰기 → 지적 목록 → change → 다른 스킬을 불러 검수 요청까지([14장](recording-loop.html)) |
| `tutorial-video-studio` | 튜토리얼 · 장별 영상을 만들 때 | 장 원고 → 화면 → 나레이션 → 유튜브 재생목록 |
| change 도구(`new-change.sh` · `review-request.sh`) | 요청을 받을 때 · 일을 마칠 때 | 요청을 change로 만들고, 끝나면 검수 요청 줄을 씁니다([3장](request-change.html) · [13장](accept.html)) |
| change 보드 수집기 | 언제나(1분마다) | 열린 change의 단계를 시트와 대시보드에 비춥니다([11장](change-board.html)) |
| 운영 배포 스킬 | 운영에 반영할 때 | 앱 CI → GitOps 저장소 → 운영 확인 순서로 진행합니다 |
| `video-cleanup` · `worktree-cleanup` | 정리할 때 | 7일이 지난 영상 원본을 드라이브로 옮기고, 끝난 작업 트리를 지웁니다 |

## SKILL.md의 모양

이 장에서 만들 `read-recording` 스킬입니다.

````markdown
---
name: read-recording
description: >
  화면 녹화(.mov/.mp4)를 읽는다 — 소리를 로컬 whisper 로 받아쓰고(시각 포함), 장면이 바뀔 때와
  말한 시각의 화면을 사진으로 뽑는다. "이 녹화 봐 줘", "녹화 받아써", "화면 기록 …mov",
  화면 기록 파일 경로만 보내는 메시지에 쓴다.
---

# 화면 녹화 읽기

사용자는 화면을 녹화하며 말로 지적한다. 받아쓴 글은 틀리므로 **화면과 맞춰 읽는다.**

## 1. 받아쓰기와 장면 사진

```bash
K=~/.claude/skills/read-recording/scripts
$K/read_recording.sh "<녹화 파일>" <작업 폴더>     # transcript.txt · frames/s_*.jpg · info.txt
```

## 2. 말한 시각의 화면

```bash
$K/frames_at.sh "<녹화 파일>" <작업 폴더> 4 10 20  # 초 단위, 1200 폭
```

## 3. 지적 목록

지적마다 한 줄: `시각 | 화면 | 한 말(인용) | 해석 | 고칠 곳 | 결정`.
애매한 말은 합리적인 안을 고르고 「위임 판단」으로 적는다.

## 주의

- 화면은 1200 폭으로 줄여 본다. 원본 해상도로 읽지 않는다.
- 녹화 파일을 옮기거나 지우지 않는다.
````

`description`에는 하는 일과 부를 때 쓰는 말을 함께 적습니다. 본문은 명령형으로 짧게 쓰고, 왜 그렇게 하는지 한 줄씩 붙입니다("받아쓴 글은 틀리므로 화면과 맞춰 읽는다"). 이유를 적어 두면 본문에 없는 상황에서도 모델이 같은 방향으로 판단합니다.

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="block">**폴더를 만듭니다.**

```bash
mkdir -p ~/.claude/skills/read-recording/scripts
pip3 install openai-whisper        # 받아쓰기 모델은 처음 한 번 내려받아 로컬에 둡니다
```
</li>
<li markdown="block">**받아쓰기 스크립트를 씁니다.** 소리를 뽑아 로컬 whisper로 받아쓰고, 장면이 바뀌는 지점의 화면을 저장합니다. 키도 네트워크도 필요 없습니다.

```bash
#!/bin/bash
# read_recording.sh <녹화 파일> <작업 폴더>
set -euo pipefail
F="$1"; W="$2"; mkdir -p "$W/frames"
ffprobe -v error -show_entries format=duration -of compact "$F" | tee "$W/info.txt"
if ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$F" | grep -q .; then
  ffmpeg -v error -y -i "$F" -vn -ac 1 -ar 16000 "$W/audio.wav"
  python3 "$(dirname "$0")/transcribe.py" "$W/audio.wav" "$W/transcript.txt"
else
  echo "(소리 없음 — 화면만 본다)" > "$W/transcript.txt"
fi
# 화면 녹화는 변화가 작아 0.02 정도가 알맞다
ffmpeg -v error -y -i "$F" -vf "select='gt(scene,0.02)',scale=1200:-1" -vsync vfr -q:v 4 "$W/frames/s_%03d.jpg" || true
```

```python
# transcribe.py <audio.wav> <transcript.txt> [모델]
import sys, whisper
model = whisper.load_model(sys.argv[3] if len(sys.argv) > 3 else "medium")
r = model.transcribe(sys.argv[1], language="ko", fp16=False)
with open(sys.argv[2], "w") as f:
    for s in r["segments"]:
        f.write(f"{s['start']:6.1f}-{s['end']:6.1f} {s['text'].strip()}\n")
```

말한 시각의 화면을 뽑는 `frames_at.sh`는 `ffmpeg -ss <초> -i <파일> -frames:v 1 -vf scale=1200:-1`을 시각마다 실행하는 몇 줄짜리 스크립트입니다. 스크립트 작성도 Claude에게 맡겨도 됩니다. 이때 "결과 파일 이름과 위치를 고정해 달라"고 하면 `SKILL.md`에 적기 쉽습니다.
</li>
<li markdown="block">**`SKILL.md`를 씁니다.** 위의 견본을 `~/.claude/skills/read-recording/SKILL.md`에 저장합니다.
</li>
<li markdown="block">**불러 봅니다.** 새 대화에서 녹화 파일 경로와 함께 말합니다.

```text
이 녹화 봐 줘: ~/Desktop/화면 기록 2026-11-29 07.47.mov
```

Claude가 스킬을 골라 받아쓰기를 실행하고, 말한 시각의 화면을 뽑아 지적 목록을 만들면 성공입니다. 스킬 이름을 직접 불러도 됩니다(`/read-recording`).
</li>
<li markdown="block">**고칩니다.** 스킬이 선택되지 않았다면 `description`에 그때 사용한 말을 추가합니다. 단계를 잘못 수행했다면 본문을 고칩니다. 대화 안에서 고치라고 말해도 됩니다.

```text
방금 받아쓴 글에서 「넋지키만」은 「넘기기만」이었어. 이런 오인식은 화면과 맞춰 읽으라는 것을
read-recording 스킬의 「주의」 절에 넣어 줘. 다른 곳에 같은 내용을 쓰지 말고 이 스킬만 고쳐.
```
</li>
</ol>

## 스킬이 커지면: 지휘자 스킬

절차가 복잡해지면 스킬 하나에 모든 것을 적고 싶어집니다. 그러면 같은 절차가 여러 스킬에 복사되고, 한쪽만 고쳐져 서로 어긋납니다. 유엔진 환경에서는 큰 흐름을 **지휘자 스킬**로 만들고, 칸마다 이미 있는 스킬을 부르게 합니다. 화면 녹화를 처리하는 전체 과정을 맡는 `screen-review-ship`의 칸을 정리한 표입니다.

| 칸 | 결과물 | 부르는 스킬 · 도구 |
|---|---|---|
| 1 읽기 | 받아쓴 말, 말한 시각의 화면 | 이 스킬의 `scripts/` |
| 2 지적 목록 | 시각 · 화면 · 말 · 해석 · 고칠 곳 · 결정 | 이 스킬 |
| 2′ change | 녹화를 첨부한 change 하나, 위치 알림 | `new-change.sh`([3장](request-change.html)) |
| 3 구현 | change 브랜치 커밋 | `feature-ship-studio` 칸 2(작업 트리 · 병렬 에이전트) |
| 4 시험 · 회귀 | 단위 + Playwright | `feature-ship-studio` 칸 3 · 4 |
| 5 스펙 · 결정 | 스펙 delta · design.md · record.md | `feature-ship-studio` 칸 5 |
| 6 영상 · 튜토리얼 | 영상 두 편, 튜토리얼 장 | `tutorial-video-studio`, `feature-ship-studio` 칸 6 |
| 7 검수 · 운영 | 검수 요청 → (Accept 뒤) 배포 확인 | `review-request.sh` 또는 PR, 운영 배포 스킬 |
| 8 보고 | 결과 보고서, 빈칸 검사 | `feature-ship-studio`의 빈칸 검사 스크립트 |

지휘자 스킬 본문 첫머리에는 이렇게 적어 둡니다. "녹화에만 있는 일만 여기서 하고, 나머지 칸은 이미 있는 스킬을 불러 그 절차를 따른다. 같은 절차를 여기 다시 적지 않는다 — 고칠 때도 원래 스킬을 고친다."

## 언제 스킬로 만드나

- 같은 지시를 두 번 했을 때
- 절차가 다섯 단계를 넘을 때
- 틀리면 되돌리기 어려운 일일 때(운영 배포 · 지우기 · 공개)
- 사람에게 물어야 할 것과 묻지 말아야 할 것이 정해져 있을 때

방금 끝낸 일을 그대로 스킬로 만들게 하는 것이 가장 빠릅니다.

```text
방금 한 일을 스킬로 만들어 줘. 실제로 쓴 명령, 겪은 함정, 사람에게 물어야 하는 것만 넣고,
판단이 필요 없는 단계는 scripts/ 의 스크립트로 빼. description 에는 내가 이 일을 부탁할 때 쓰는 말을 넣어.
```

## 확인 문제

<details class="answer" markdown="1">
<summary>`description`에 하는 일뿐 아니라 "부를 때 쓰는 말"까지 넣는 이유는 무엇인가요?</summary>

평소에는 `name`과 `description`만 보이고 본문은 그 일을 할 때만 읽히기 때문입니다. 모델은 `description`만 보고 지금 이 스킬을 쓸지 정합니다. 사람이 실제로 쓰는 말("이 녹화 봐 줘", 파일 경로만 보내기)이 들어 있어야 그 말을 들었을 때 스킬이 선택됩니다.
</details>

<details class="answer" markdown="1">
<summary>받아쓰기와 화면 뽑기를 모델에게 맡기지 않고 스크립트로 하는 이유는 무엇인가요?</summary>

판단이 필요 없는 일이기 때문입니다. 스크립트는 같은 입력에 늘 같은 결과를 내고, 키나 네트워크 없이 실행되며, 토큰도 들지 않습니다. 모델은 그 결과(받아쓴 말과 화면)를 맞춰 읽으며 지적을 해석합니다.
</details>

<details class="answer" markdown="1">
<summary>지휘자 스킬이 다른 스킬의 절차를 복사해 두지 않는 이유는 무엇인가요?</summary>

같은 절차가 두 곳에 있으면 한쪽만 고쳐져 어긋나기 때문입니다. 지휘자 스킬은 자신에게만 해당하는 일을 하고 나머지는 원래 스킬을 부르므로, 절차를 고칠 때는 원래 스킬 한 곳만 고치면 됩니다.
</details>

다음 [3장](request-change.html)에서는 요청 하나를 OpenSpec change 하나로 받는 도구를 만듭니다.

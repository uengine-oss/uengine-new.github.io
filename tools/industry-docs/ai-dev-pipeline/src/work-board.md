# 작업 보드와 구글 시트: 요청 · 영상 체크 · 피드백 · 폼

> 요청 · 결정 · PR · 커밋 · 영상을 임무 단위로 원장 하나에 모으고, 단일 HTML 보드와 여러 사람이 함께 쓰는 구글 시트로 보여 줍니다. Claude Code 훅 세 개가 받은 메시지 · PR 생성 · 푸시를 자동으로 기록합니다. 시트는 1분마다 읽어 새 요청과 피드백을 받고, 구글 폼으로 입력한 요청도 한 행씩 들어옵니다.

## 무엇을 · 왜

일이 많아지면 "내가 뭘 부탁했더라", "그거 어느 PR이었지", "영상은 올라갔나"를 묻게 됩니다. 이 장의 장치는 사용자의 다음 요청에서 시작해 사흘 동안 네 차례 확장되었습니다.

| 날짜 | 사용자의 말 | 생긴 것 |
|---|---|---|
| 11-27 | 「내가 요청한 spec 들, 작업목록 (의사결정록), 그리고 작업 상태, 어떤 pr 과 커밋 id (git 주소) 등을 칸반보드처럼 구성하여 … 작업마다 훅에 의해 동작하도록 해줘. 스킬로도 남겨」 · 「보드를 웹사이트로 열어서 볼필욘 없고 단일 html 파일로 만들도록」 | 원장 + 단일 HTML 보드 + 훅 세 개 |
| 11-28 | 「여러 사람이 공유해서 작업」 | 구글 시트 「요청」 탭: 사람이 적으면 진행 상황은 자동으로 채워집니다 |
| 11-28 | 「해당 엑셀시트에는 엑셀시트로 올리지 않고 곧바로 여기에 채팅에 넣은것도 알아서 등록되게 해...」 | 채팅으로 받은 요청도 시트에 한 행씩 기록합니다 |
| 11-29 | 「엑셀에서 그래서 영상 만들기 옵션 체크도 좀 만들어 주고 설명 영상 만들기 체크도 하나 만들어줘 … 피드백란을 하나 만들어가지고 … 구글 폼즈를 하나 만들어 가지고 거기에서 입력하면 곧바로 연결된 폼의 내용이 곧바로 이 엑셀에 입력이 되도록」 | 영상 체크 두 칸, 피드백 칸, 구글 폼 입력 |

한 가지 원칙은 처음부터 같습니다. **훅은 기록만 하고, 뜻은 회차에서 모델이 판단합니다.** 훅이 받은 메시지를 낱말로 분류하지 않는 것은 1장의 "정규식 · 하드코드 금지" 규칙 때문이기도 하고, 훅은 빠르고 조용해야 하기 때문이기도 합니다.

<figure style="margin:1.4em 0 1.8em">
<div style="overflow-x:auto">
<svg viewBox="0 0 540 346" role="img" aria-labelledby="wb-t wb-d" style="display:block;width:100%;max-width:640px;height:auto;margin:0 auto">
<title id="wb-t">작업 보드와 구글 시트의 흐름</title>
<desc id="wb-d">Claude Code의 훅 세 개와 회차별 명령이 원장에 기록을 남기고, 원장은 단일 HTML 보드로 표시됩니다. GitHub에서는 PR 상태를 읽기만 합니다. 구글 시트는 1분마다 읽어 새 요청과 피드백을 받고, 원장이 바뀌면 진행 상태를 시트에 씁니다. 구글 폼의 응답은 시트에 한 행씩 들어갑니다.</desc>
<style>
.wb-b{fill:var(--panel);stroke:var(--line);stroke-width:1.5}
.wb-a{fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5}
.wb-t{fill:var(--fg);font-size:15px;font-weight:700}
.wb-s{fill:var(--dim);font-size:12.5px}
.wb-c{fill:var(--mute);font-size:12px;font-weight:600}
.wb-k{fill:var(--dim);font-size:11.5px;font-family:"SF Mono",Menlo,Consolas,monospace}
.wb-l{stroke:var(--mute);stroke-width:1.6;fill:none}
.wb-m{fill:var(--mute)}
</style>
<defs><marker id="wb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="wb-m"/></marker></defs>
<rect x="16" y="20" width="166" height="206" rx="10" class="wb-b"/>
<text x="99" y="44" text-anchor="middle" class="wb-t">Claude Code</text>
<text x="30" y="68" class="wb-c">훅</text>
<text x="30" y="87" class="wb-k">UserPromptSubmit</text>
<text x="30" y="104" class="wb-k">PostToolUse(Bash)</text>
<text x="30" y="121" class="wb-k">Stop</text>
<text x="30" y="146" class="wb-c">회차별 명령</text>
<text x="30" y="165" class="wb-k">add · link · decide</text>
<text x="30" y="182" class="wb-k">wait · video</text>
<text x="30" y="199" class="wb-k">feedback</text>
<path d="M182 115H215" class="wb-l" marker-end="url(#wb-arr)"/>
<rect x="218" y="74" width="150" height="82" rx="10" class="wb-a"/>
<text x="293" y="104" text-anchor="middle" class="wb-t">원장</text>
<text x="293" y="124" text-anchor="middle" class="wb-k">ledger.json</text>
<text x="293" y="142" text-anchor="middle" class="wb-s">임무 M-MMDD-NN</text>
<path d="M293 156V243" class="wb-l" marker-end="url(#wb-arr)"/>
<text x="301" y="204" class="wb-c">그리기</text>
<rect x="218" y="246" width="150" height="58" rx="10" class="wb-b"/>
<text x="293" y="271" text-anchor="middle" class="wb-t">board.html</text>
<text x="293" y="290" text-anchor="middle" class="wb-s">단일 파일 칸반</text>
<rect x="16" y="246" width="166" height="58" rx="10" class="wb-b"/>
<text x="99" y="271" text-anchor="middle" class="wb-t">GitHub</text>
<text x="99" y="290" text-anchor="middle" class="wb-s">PR · CI · 바뀐 스펙</text>
<path d="M182 262L232 159" class="wb-l" marker-end="url(#wb-arr)"/>
<text x="216" y="226" class="wb-c">읽기만</text>
<rect x="404" y="40" width="122" height="74" rx="10" class="wb-b"/>
<text x="465" y="68" text-anchor="middle" class="wb-t">구글 시트</text>
<text x="465" y="88" text-anchor="middle" class="wb-s">「요청」 · 「전체 보드」</text>
<text x="465" y="104" text-anchor="middle" class="wb-s">「사용법」</text>
<path d="M404 66L371 88" class="wb-l" marker-end="url(#wb-arr)"/>
<text x="398" y="56" text-anchor="end" class="wb-c">poll 1분</text>
<path d="M371 132L404 108" class="wb-l" marker-end="url(#wb-arr)"/>
<text x="378" y="148" class="wb-c">push</text>
<rect x="404" y="214" width="122" height="62" rx="10" class="wb-b"/>
<text x="465" y="240" text-anchor="middle" class="wb-t">구글 폼</text>
<text x="465" y="260" text-anchor="middle" class="wb-s">요청 입력</text>
<path d="M465 214V117" class="wb-l" marker-end="url(#wb-arr)"/>
<text x="473" y="172" class="wb-c">한 행씩</text>
<text x="270" y="334" text-anchor="middle" class="wb-c">원장과 보드는 개인 파일이고, 시트는 여럿이 함께 봅니다</text>
</svg>
</div>
<figcaption>훅과 회차에서 실행하는 명령은 원장에 기록하고, 보드 · 시트는 원장을 보여 줍니다. GitHub은 읽기만 합니다.</figcaption>
</figure>

## 원장과 보드

원장은 JSON 파일 하나이고, 임무 하나는 다음과 같은 형태입니다.

```jsonc
{
  "id": "M-1129-03", "title": "답하면 멈춘 자리부터 이어 가기", "date": "2026-11-29",
  "source": "대화", "quote": "사용자 말 그대로",
  "prs": [{"repo": "uengine-oss/process-gpt-lite", "number": 142}],
  "decisions": ["Lite 는 Classic 의 기존 방식을 따른다 — 까닭(사용자 「…」)"],
  "wait": {"reason": "다른 제품 쪽 PR 병합 승인", "since": "2026-11-29T08:10:00+09:00"},
  "videos": [{"id": "<유튜브 ID>", "kind": "explain"}, {"slug": "hitl-resume-demo", "kind": "demo"}],
  "want_videos": {"demo": true, "explain": true},
  "feedback": [{"at": "…", "text": "…", "done_at": "…"}],
  "sheet": {"row": 18, "requester": "채팅", "origin": "chat"}
}
```

보드의 열(상태)은 규칙에 따라 정해집니다. 사람의 결정을 기다리면 「사용자 대기」, 열린 PR이 있으면 「진행」(검토 단계면 「검토」), 병합된 PR만 있으면 「완료」, PR이 없으면 「접수」입니다. GitHub에서는 PR 상태 · CI · 병합 커밋 · 바뀐 스펙 파일을 **읽기만** 합니다. 스펙 링크는 PR에서 바꾼 `openspec/specs/<id>/spec.md`에서 자동으로 가져옵니다.

훅은 사용자 설정 파일(`~/.claude/settings.json`)의 `hooks`에 덧붙입니다. 이미 있는 훅은 그대로 둡니다.

```json
{
  "hooks": {
    "UserPromptSubmit": [
      { "hooks": [ { "type": "command", "command": "python3 \"$HOME/.claude/skills/work-board/scripts/board.py\" hook prompt", "timeout": 5 } ] }
    ],
    "PostToolUse": [
      { "matcher": "Bash", "hooks": [ { "type": "command", "command": "python3 \"$HOME/.claude/skills/work-board/scripts/board.py\" hook bash", "timeout": 5 } ] }
    ],
    "Stop": [
      { "hooks": [ { "type": "command", "command": "python3 \"$HOME/.claude/skills/work-board/scripts/board.py\" hook stop", "timeout": 5 } ] }
    ]
  }
}
```

| 훅 | 하는 일 |
|---|---|
| `prompt` | 받은 메시지를 「받은 메시지」 목록에 남깁니다(시각 · 앞 300자 · 첨부 경로) |
| `bash` | PR 생성 · 병합, 푸시, 릴리스, 워크플로 실행 명령이면 백그라운드에서 GitHub 상태를 다시 읽습니다 |
| `stop` | 턴이 끝날 때 짧게 다시 읽습니다 |

훅은 언제나 성공으로 끝나고 아무것도 출력하지 않습니다. 오류는 로그 파일에만 남깁니다. 세 훅 모두 40~50 ms 안에 끝납니다.

## 시트의 열

시트의 「요청」 탭은 사람이 적는 칸(노란색)과 자동으로 채워지는 칸(회색)으로 나뉩니다.

| 열 | 내용 | 누가 |
|---|---|---|
| A 요청 · B 요청자 · C 첨부 | 맡길 일, 이름, 드라이브 파일 링크 | 사람 |
| D 영상 만들기 · E 설명 영상 만들기 | 체크박스입니다. D는 데모 영상, E는 구현 설명 영상입니다 | 사람(채팅 요청은 둘 다 체크된 상태로 들어옵니다) |
| F 입력 완료 | 다 적은 뒤 체크합니다. 체크한 행만 읽습니다 | 사람 |
| G 적은 시각 · H 읽음 · I 임무 ID | 접수하면 채워집니다 | 자동 |
| J 상태 · K 지금 하는 일 · L 결정 · 기다리는 것 | 보드와 같은 기준으로 판단합니다 | 자동 |
| M PR · N 커밋 · O 스펙 · P 영상 · Q 운영 반영 | 링크를 넣습니다(한 칸에 여러 개). P에는 아직 없는 영상도 「(만들 예정)」으로 표시합니다 | 자동 |
| R 피드백 · S 피드백 보내기 | 결과에 대한 의견과 체크박스 | 사람 |
| T 피드백 상태 · U 갱신 시각 | 「읽음 · 반영 중」 → 「반영함」 | 자동 |
| 숨긴 열 | 접수 · 내용 · 피드백의 지문, 폼 응답 id | 자동 |

지문(해시)을 두는 이유는 사람이 그사이에 행을 넣거나 지워도 같은 요청을 다시 찾고, 이미 읽은 피드백이나 폼 응답을 두 번 받지 않기 위해서입니다.

## 따라 하기

<ol class="steps" markdown="1">
<li markdown="block">**보드 스킬을 만듭니다.** 유엔진의 `work-board` 스킬(Python 표준 라이브러리와 `gh`만 사용)은 공개하지 않았습니다. 이 장의 원장 구조 · 열 판단 규칙 · 훅 표 · 시트 열을 Claude Code에게 사양으로 주고 만들게 하면 됩니다(13장의 프롬프트). 원장을 쓸 때는 잠금(`flock`)을 잡고 임시 파일에 쓴 뒤 이름을 바꾸게 하고, 시험도 함께 만들게 합니다.
</li>
<li markdown="block">**훅을 등록합니다.** 위의 JSON을 사용자 설정에 덧붙입니다. 설정 파일은 사람이 직접 고칩니다. 메시지를 하나 보낸 뒤 보드 파일을 열어 「받은 메시지」에 들어왔는지 확인합니다.

```bash
open ~/.claude/work-board/board.html        # 열어 둔 창은 1분마다 다시 읽습니다
```
</li>
<li markdown="block">**회차마다 원장을 채웁니다.** 새 요청을 받으면 임무로 만들고, PR을 만들면 연결하고, 결정은 추가하고, 기다릴 일은 표시합니다.

```bash
B=~/.claude/skills/work-board/scripts/board.py
python3 $B add --title "답하면 이어 가기" --quote "사용자 말 그대로" --source "대화"
python3 $B link M-1129-03 --pr uengine-oss/process-gpt-lite#142
python3 $B decide M-1129-03 "Lite 는 Classic 의 기존 방식을 따른다 — 사용자 「…」"
python3 $B wait M-1129-03 "다른 제품 쪽 PR 병합 승인"
python3 $B video M-1129-03 --slug hitl-resume-demo          # 올리기 전 — ID 는 업로드 뒤 저절로 채워짐
```

11월 29일에 "시트가 갱신되지 않는다"는 지적이 있었습니다. 원인은 전송 문제가 아니라 앞 회차의 임무 두 개에 PR을 연결하지 않은 것이었습니다. 그 뒤로 회차를 시작할 때와 PR을 만들거나 결정을 내릴 때마다 이 명령을 빠뜨리지 않는 것을 규칙으로 삼았습니다.
</li>
<li markdown="block">**구글 시트를 연결합니다.** 처음 한 번은 사람이 터미널에서 합니다. Google Cloud에서 데스크톱 앱용 OAuth 클라이언트를 만들고 연결합니다. 권한은 앱이 만든 파일(`drive.file`)과 시트(`spreadsheets`)만 받습니다. 폼을 쓰려면 폼 권한을 더합니다. 토큰은 사용자만 읽을 수 있는 파일(0600)에 두고 출력하지 않습니다.

```bash
S=~/.claude/skills/work-board/scripts/sheet.py
python3 $S auth                     # 보안 비밀은 화면에 보이지 않게 입력
python3 $S create                   # 시트를 만들고 주소를 출력
python3 $S share <함께 볼 사람>… --role writer
python3 $S auth --forms && python3 $S form create     # 구글 폼(선택)
```
</li>
<li markdown="block">**회차를 시작할 때 백그라운드에서 시트를 지켜봅니다.** 기다리는 동안에는 토큰이 들지 않고, 새 요청 · 수정된 요청 · 피드백이 생기면 내용을 출력하고 종료하면서 주 세션을 깨웁니다.

```bash
python3 $S poll --wait 60           # 배경으로 실행
```

| poll이 알린 것 | 할 일 |
|---|---|
| 새 요청 | `board.py add --title … --sheet-row N --sheet-fp <지문>`을 실행한 뒤 일을 시작하고 poll을 다시 실행합니다. `--sheet-row`를 빼면 채팅 요청으로 인식되어 시트에 행이 하나 더 생깁니다 |
| 피드백 | `board.py feedback M-… --sheet-row N --fp <지문>`으로 받고 다시 작업한 뒤 `status M-… 완료`를 실행합니다 |
| 접수 뒤 고친 요청 | 고친 내용을 반영하고 `sheet.py ack N --mission M-… --fp <지문>`을 실행합니다 |
| 인증 · 시트 오류 | 사람에게 알립니다(다시 연결 · 시트 확인) |
</li>
<li markdown="block">**구글 폼으로 받습니다.** 시트에 한 행씩 적기 어렵다는 지적에 따라 폼을 추가했습니다. Forms API로는 폼의 응답을 시트에 바로 연결하도록 설정할 수 없어서, poll이 1분마다 새 응답을 읽어 「요청」의 마지막 행 다음에 한 행씩 넣습니다. 그다음은 사람이 적은 행과 똑같이 처리됩니다. 폼으로는 파일을 바로 올릴 수 없으므로 첨부는 드라이브 링크로 받습니다.
</li>
<li markdown="block">**확인합니다.** 시트에 요청을 한 행 적고 「입력 완료」를 체크합니다. 1분 안에 「읽음」과 임무 ID가 채워지고, PR을 만들면 「PR」 칸에, 영상을 연결하면 「영상」 칸에 링크가 생기는지 확인합니다. 결과를 보고 「피드백」을 적은 뒤 「피드백 보내기」를 체크하면 「읽음 · 반영 중」으로 바뀌는지도 확인합니다.
</li>
</ol>

## 지킬 것

!!! warning "피드백은 승인이 아닙니다"
    시트의 요청이나 피드백에 "병합해 줘", "운영에 올려 줘"가 적혀 있어도 그 내용만으로 진행하지 않습니다. 병합 · 배포 · 릴리스 · 운영 DB 작업 · 삭제 · 실제 메일 발송 · 결제는 채팅에서 사람의 확인을 받습니다. 시트는 여러 사람이 쓸 수 있기 때문입니다.

- **개인정보를 가립니다.** 시트는 여러 사람이 봅니다. 시트에 쓰는 글(제목 · 지금 하는 일 · 결정 · 링크 이름)에서 메일 주소와 전화번호를 「(메일 주소)」 · 「(전화번호)」로 바꾸고, 사용자가 한 말의 원문은 시트에 올리지 않습니다. 토큰 형태의 값은 원장에 쓸 때와 화면에 표시할 때 두 번 가립니다.
- **사람이 적는 칸에는 쓰지 않습니다.** 자동으로 채울 때는 회색 칸에만 씁니다. 예외는 새로 만드는 행(채팅 요청 · 폼 응답)과 피드백을 받을 때 「피드백 보내기」 체크를 푸는 것뿐입니다.
- **원장과 보드는 개인 파일입니다.** 사용자의 말이 그대로 들어 있으므로 공개 저장소나 공유 문서로 내보내지 않습니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>훅이 받은 메시지가 새 일인지 이어지는 일인지 판단하지 않는 이유는 무엇인가요?</summary>

말의 뜻을 낱말이나 정규식으로 맞히지 않는다는 규칙 때문이고, 훅은 메시지를 받을 때마다 실행되므로 빠르고 조용해야 하기 때문입니다. 훅은 받은 메시지를 기록만 하고, 새 임무로 만들지(`add`), 기존 임무에 묶을지(`bind`), 버릴지는 해당 회차의 모델이 판단합니다.
</details>

<details class="answer" markdown="1">
<summary>시트의 피드백에 "배포해 줘"라고 적혀 있으면 어떻게 하나요?</summary>

그 내용만으로 배포하지 않습니다. 피드백은 다시 작업하라는 요청일 뿐 승인이 아닙니다. 임무를 「사용자 대기」로 두고 채팅에서 사람에게 확인을 받은 뒤 진행합니다.
</details>

<details class="answer" markdown="1">
<summary>구글 폼의 응답을 시트에 바로 잇지 않고 poll이 한 행씩 넣는 이유는 무엇인가요?</summary>

Forms API로는 폼의 응답 시트를 지정할 수 없기 때문입니다. 그래서 poll이 1분마다 새 응답을 읽어 「요청」 탭에 한 행씩 넣고, 응답 id를 숨긴 열에 남겨 같은 응답을 두 번 넣지 않습니다.
</details>

다음 [11장](recording-loop.html)에서는 화면 녹화 한 편으로 시작해 운영 반영과 결과 보고까지 이어지는 과정을 한 바퀴로 묶습니다.

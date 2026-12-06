# 일하는 방식이 자라 온 길

> 유엔진이 Claude Code로 일하는 방식은 처음부터 지금과 같지는 않았습니다. 요청마다 창을 하나씩 열던 데서 시작해, 창 하나에 오케스트레이터 역할을 주고, 진행 상황을 구글 시트에 비추고, 보기 좋은 대시보드를 붙였습니다. 그리고 마침내 요청 하나를 OpenSpec change 하나로 받아 저장소 안의 change 폴더를 원천으로 삼았습니다. 다섯 단계 모두 채팅에서 건넨 몇 마디 말로 시작했습니다. 이 장에서는 단계마다 무엇을 말했고, 화면에 무엇이 보였고, 무엇이 생겼고, 왜 다음 단계로 넘어갔는지를 짧게 살펴봅니다.

## 무엇을 · 왜

2장부터는 지금의 방식을 처음부터 따라 만듭니다. 그런데 지금 방식만 보면 「왜 이렇게까지 하나」 싶은 장치가 있습니다. change 폴더에 요청한 말을 그대로 남기는 일, 시트를 사람이 고치지 못하게 하는 일, 오케스트레이터가 직접 구현하지 않는 일이 그렇습니다. 장치마다 그것을 만들게 한 불편이 있었습니다. 그 불편을 먼저 알면 여러분의 팀에 어떤 장치가 지금 필요하고 어떤 장치는 아직 필요 없는지 판단할 수 있습니다.

이 장에서 하나 더 눈여겨볼 것이 있습니다. **어느 단계에서도 사람이 파일을 직접 만들지 않았습니다.** 채팅에서 「이런 것이 필요하다」고 말하자 Claude가 규칙 · 시트 · 수집 프로그램 · 대시보드를 모두 만들었습니다. 사람은 의도만 말하고, 에이전트는 저장소와 맥락을 읽어 형식을 맞췄습니다. 고칠 곳이 생기면 그것도 다시 말로 고쳐 달라고 했습니다. 그래서 이 교재의 장은 모두 같은 순서를 따릅니다. **① 채팅에서 말로 시키기 → ② 대시보드 화면에서 보기 → ③ 만들어진 파일을 읽고 검토하기.** 이 장의 단계들도 같은 순서로 적었습니다.

## 한눈에 보기

<figure class="dp-fig" style="margin:1.4em 0 1.8em">
<div style="overflow-x:auto">
<svg viewBox="0 0 540 524" role="img" aria-labelledby="ev-t ev-d" style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto">
<title id="ev-t">일하는 방식이 자라 온 다섯 단계</title>
<desc id="ev-d">창 하나에 요청 하나, 오케스트레이터 창 하나, 구글 시트로 비춰 보기, 대시보드, change가 원천인 지금, 이렇게 다섯 단계를 거쳤습니다. 단계 사이에는 다음 단계로 넘어가게 한 불편을 적었습니다. 다섯 단계 모두 채팅에서 말로 시켜 만들었습니다.</desc>
<style>
.ev-b{fill:var(--panel);stroke:var(--line);stroke-width:1.5}
.ev-a{fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5}
.ev-t{fill:var(--fg);font-size:15.5px;font-weight:700}
.ev-s{fill:var(--dim);font-size:13px}
.ev-c{fill:var(--mute);font-size:12.5px;font-weight:600}
.ev-l{stroke:var(--mute);stroke-width:1.6;fill:none}
.ev-m{fill:var(--mute)}
.ev-n{fill:var(--accent)}
.ev-nt{fill:#fff;font-size:13px;font-weight:700}
.ev-pt{fill:#fff;font-size:11.5px;font-weight:700}
</style>
<defs><marker id="ev-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ev-m"/></marker></defs>
<rect x="40" y="20" width="460" height="64" rx="10" class="ev-b"/>
<circle cx="72" cy="52" r="15" class="ev-n"/><text x="72" y="57" text-anchor="middle" class="ev-nt">1</text>
<text x="100" y="47" class="ev-t">창 하나에 요청 하나</text>
<text x="100" y="68" class="ev-s">10월~11월 중순 · 요청마다 Claude Code 창을 따로 엽니다</text>
<path d="M72 84V117" class="ev-l" marker-end="url(#ev-arr)"/>
<text x="96" y="106" class="ev-c">창마다 진행이 안 보이고, 같은 폴더를 함께 고쳐 서로 밟습니다</text>
<rect x="40" y="120" width="460" height="64" rx="10" class="ev-b"/>
<circle cx="72" cy="152" r="15" class="ev-n"/><text x="72" y="157" text-anchor="middle" class="ev-nt">2</text>
<text x="100" y="147" class="ev-t">오케스트레이터 창 하나</text>
<text x="100" y="168" class="ev-s">11월 중순~ · 창 하나에 던지면 서브에이전트가 나눠 맡습니다</text>
<rect x="452" y="111" width="44" height="18" rx="9" class="ev-n"/><text x="474" y="124" text-anchor="middle" class="ev-pt">5장</text>
<path d="M72 184V217" class="ev-l" marker-end="url(#ev-arr)"/>
<text x="96" y="206" class="ev-c">진행이 그 창 안에만 있어, 동료는 요청도 확인도 못 합니다</text>
<rect x="40" y="220" width="460" height="64" rx="10" class="ev-b"/>
<circle cx="72" cy="252" r="15" class="ev-n"/><text x="72" y="257" text-anchor="middle" class="ev-nt">3</text>
<text x="100" y="247" class="ev-t">구글 시트로 비춰 보기</text>
<text x="100" y="268" class="ev-s">11-27~ · 여럿이 시트에 요청하고, 1분마다 읽어 진행을 씁니다</text>
<rect x="452" y="211" width="44" height="18" rx="9" class="ev-n"/><text x="474" y="224" text-anchor="middle" class="ev-pt">18장</text>
<path d="M72 284V317" class="ev-l" marker-end="url(#ev-arr)"/>
<text x="96" y="306" class="ev-c">칸이 늘수록 휴대폰에서 읽기 어렵습니다</text>
<rect x="40" y="320" width="460" height="64" rx="10" class="ev-b"/>
<circle cx="72" cy="352" r="15" class="ev-n"/><text x="72" y="357" text-anchor="middle" class="ev-nt">4</text>
<text x="100" y="347" class="ev-t">대시보드</text>
<text x="100" y="368" class="ev-s">11월 말~12-04 · 로그인 · 휴대폰 · 단계 열로 봅니다</text>
<rect x="452" y="311" width="44" height="18" rx="9" class="ev-n"/><text x="474" y="324" text-anchor="middle" class="ev-pt">12장</text>
<path d="M72 384V417" class="ev-l" marker-end="url(#ev-arr)"/>
<text x="96" y="406" class="ev-c">원천이 한 사람의 원장이고, 요청은 저장소 밖에 있습니다</text>
<rect x="40" y="420" width="460" height="64" rx="10" class="ev-a"/>
<circle cx="72" cy="452" r="15" class="ev-n"/><text x="72" y="457" text-anchor="middle" class="ev-nt">5</text>
<text x="100" y="447" class="ev-t">지금 — change가 원천</text>
<text x="100" y="468" class="ev-s">12-05~ · 요청 하나 = change 하나, 시트는 비추기만</text>
<rect x="452" y="411" width="44" height="18" rx="9" class="ev-n"/><text x="474" y="424" text-anchor="middle" class="ev-pt">2장~</text>
<text x="270" y="514" text-anchor="middle" class="ev-c">다섯 단계 모두 채팅에서 말로 시켜 만들었습니다</text>
</svg>
</div>
<figcaption>일하는 방식이 자라 온 다섯 단계와, 다음 단계로 넘어가게 한 불편입니다. 파란 꼬리표는 그 단계를 자세히 다루는 장을 나타냅니다.</figcaption>
</figure>

아래 다섯 절은 단계마다 ① 말로 시킨 것 → ② 화면 → ③ 생긴 것 → 다음 단계로 넘어간 까닭 순서로 적었습니다. 2단계는 2026-12-06에 실습 저장소(`example-org/notes-app`)에서 Claude Code 2.1.333으로 다시 해 본 화면을 그대로 실었습니다. 1 · 3 · 4단계는 화면 녹화가 남아 있지 않아 글과 그림으로만 설명합니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.

## 1단계 · 창 하나에 요청 하나

2026년 10월부터 11월 중순까지의 방식입니다.

**① 말로 시킨 것.** 요청(스펙)이 하나 생기면 Claude Code 창(대화)을 새로 열고, 그 창에는 그 요청만 말했습니다. 실제로는 제품 저장소의 요청이었지만, 여기서는 실습 저장소의 요청으로 바꿔 적었습니다.

```text
(창 1) 지운 노트를 30일 동안 휴지통에 보관했다가 되살릴 수 있게 해 줘
(창 2) 노트 제목으로 검색하는 기능 만들어 줘. 대소문자는 무시하고
(창 3) 노트를 JSON 으로 내보내고 다시 가져오는 기능도 해 줘
```

**② 화면.** 요청 수만큼 터미널 창과 탭이 늘어납니다. 어느 창이 어떤 요청을 맡았고 어디까지 왔는지는 창을 하나씩 열어 스크롤해 봐야 알 수 있습니다.

**③ 생긴 것.** 창마다 남은 대화 기록과, 각 창이 고친 파일이 전부입니다. 요청한 말은 그 창의 대화 속에만 있습니다.

**다음 단계로 넘어간 까닭.** 창이 많아지자 어느 창이 무엇을 하는지 놓치기 시작했습니다. 게다가 여러 창이 같은 폴더를 동시에 고치면서 서로의 변경 사항을 덮어썼습니다. 작업 트리로 이 문제를 푸는 법은 [5장](worktrees.html)에서 다룹니다.

## 2단계 · 오케스트레이터 창 하나

11월 중순부터 쓴 방식입니다.

**① 말로 시킨 것.** 창을 하나만 두고, 그 창에 역할을 줬습니다. 「오케스트레이터」는 Claude Code의 기능 이름이 아닙니다. 주 세션(사람과 대화하는 Claude Code)에게 「직접 하지 말고, 나눠 맡기고, 지켜보라」는 역할을 주는 말입니다. 아래는 실습 저장소에서 다시 해 본 장면입니다.

```text
❯ 너는 오케스트레이터야. 지금부터 내가 주는 작업은 하나씩 서브에이전트에게 맡겨. 작업마다 따로 갈라서 백그라운드로,
  각자 작업 트리에서, OpenSpec change 로 스펙을 지키게 해. 너는 직접 구현하지 말고, 맡긴 일을 지켜보다가 끝나면 결과를
  알려 줘

⏺ 준비됐습니다. 작업을 주시면 이렇게 진행합니다.

  - 작업 하나에 서브에이전트 하나. 여러 개를 한꺼번에 주셔도 각각 따로 백그라운드로 돌립니다.
  - 각자 작업 트리에서. 에이전트마다 .claude/worktrees/<change-id>에 <change-id> 브랜치를 만들어 그 안에서만 작업합니다.
    메인 작업 트리는 건드리지 않습니다.
  …
  - 하지 않는 일. main에 병합하는 일과 archive는 에이전트가 하지 않습니다. 검수를 마치신 뒤 말씀해 주시면 따로
    맡기겠습니다.

  첫 작업을 주세요.
```

그다음부터는 이 창에 일을 던지기만 했습니다. 두 번째 일은 첫 번째 일이 끝나기를 기다리지 않고 곧바로 줬습니다.

```text
❯ 노트 제목으로 검색하는 기능 만들어 줘. 대소문자는 무시하고

⏺ Agent(note-search feature change)
  ⎿  Backgrounded agent (↓ to manage · ctrl+o to expand)
…
❯ 노트를 JSON 으로 내보내고 다시 가져오는 기능도 해 줘

⏺ Agent(note-export-import feature change)
  ⎿  Backgrounded agent (↓ to manage · ctrl+o to expand)
…
✻ Waiting for 2 background agents to finish
```

작업 완료 알림부터 몇 분마다 진행 상황을 확인하는 일까지 이 창이 맡았습니다.

**② 화면.** 채팅 아래쪽 줄에 백그라운드로 도는 에이전트 목록이 보입니다(`/tasks`로도 볼 수 있습니다). 채팅에 `!`로 시작하는 줄을 입력하면 셸 명령으로 바로 돌릴 수 있어서, 작업 트리가 생겼는지도 그 자리에서 확인합니다.

```text
! git worktree list
  ⎿  /Users/Shared/work/notes-app                                       f3d923c [main]
     /Users/Shared/work/notes-app/.claude/worktrees/add-note-tags       348121f [add-note-tags]
     /Users/Shared/work/notes-app/.claude/worktrees/note-export-import  f3d923c [note-export-import]
     /Users/Shared/work/notes-app/.claude/worktrees/note-search         f3d923c [note-search]
```

진행 상황은 말로 묻습니다. 오케스트레이터는 작업 트리를 직접 열어 보고 답했고, 두 일이 모두 끝나자 둘을 미리 합쳐 보고 충돌부터 알렸습니다.

```text
❯ 지금 두 일이 어디까지 왔는지 알려 줘

⏺ 작업 트리를 직접 확인한 결과입니다. 두 에이전트 모두 아직 완료 알림은 오지 않았습니다.

  제목 검색 (note-search): 커밋까지 끝남
  …
  JSON 내보내기·가져오기 (note-export-import): 커밋 직전 단계
  …
⏺ Agent "note-search feature change" finished · 2m 10s
…
⏺ Agent "note-export-import feature change" finished · 3m 13s
…
  두 브랜치를 함께 병합할 때 충돌이 납니다
  git merge-tree로 두 브랜치를 미리 합쳐 보니 충돌이 확인됐습니다.
  - src/notes.js: 두 브랜치가 반환 객체 끝, 같은 자리에 메서드를 덧붙였습니다. 양쪽을 모두 남기면 풀립니다.
  - test/notes.test.js: 두 브랜치가 파일 끝에 시험을 덧붙였고, 번호도 둘 다 NT-U-09부터 시작합니다(검색 09–18, 내보내기
    09–14). 나중에 병합하는 쪽의 번호를 다시 매겨야 합니다.
```

**③ 생긴 것.** 일마다 작업 트리 하나와 브랜치 하나가 생기고, 그 안에 change 폴더(`openspec/changes/<이름>/`)가 생깁니다. 오케스트레이터 자신은 코드를 고치지 않습니다. 이 장면은 [3장](first-skill.html)에서 만드는 `/feature-change` 스킬이 이미 있는 저장소에서 찍었기 때문에, 에이전트가 그 스킬의 순서를 따랐습니다. 지금은 읽기만 하고, [5장](worktrees.html)에서 직접 해 봅니다.

**다음 단계로 넘어간 까닭.** 진행 상황이 그 창의 대화 속에만 있었습니다. 창 앞에 앉은 사람 말고는 요청을 넣을 수도, 어디까지 왔는지 볼 수도 없었습니다. 창을 닫거나 대화를 새로 시작하면 지켜보던 맥락도 함께 사라졌습니다.

## 3단계 · 구글 시트로 비춰 보기

11-27부터 쓴 방식입니다.

**① 말로 시킨 것.** 11-27에는 요청 · 결정 · PR · 영상을 한곳에서 보고 싶다고 말해 원장(요청마다 한 항목)과 단일 HTML 보드를 만들게 했습니다. 이튿날 「여러 사람이 공유해서 작업」하려고 이것을 구글 시트로 넓혔습니다. 받아쓴 말은 [17장](prompts.html)의 표에 있습니다. 시트를 만들 때 한 말의 요지를 옮기면 이렇습니다.

```text
구글 드라이브에 시트를 하나 만들어 줘. 요청을 적는 탭을 두고, 1분마다 읽어서 새 요청을 처리해.
읽은 행에는 읽었다고 표시하고, 진행 상태는 옆 칸에 채워 줘. 여러 사람이 함께 볼 거야.
```

Claude는 시트와 탭, 1분마다 시트를 읽는 프로그램, 진행 상황을 시트에 쓰는 프로그램을 만들었습니다. 사람이 한 일은 구글 계정 로그인과 동의뿐이었습니다.

**② 화면.** 동료는 시트 「요청」 탭 맨 아래 행에 요청을 적고, 진행 칸은 휴대폰으로 봅니다. 아래는 지어낸 예시입니다.

<figure style="margin:1.4em 0 1.8em">
<div style="overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--bg)">
<table style="display:table;width:max-content;min-width:100%;margin:0;font-size:13.5px;white-space:nowrap">
<thead><tr><th style="width:2em"></th><th>A 요청</th><th>B 요청자</th><th>C 읽음</th><th>D 상태</th><th>E 지금 하는 일</th><th>F 파악한 의도 · 작업 계획</th><th>G PR</th><th>H 영상</th><th>I 검수</th></tr></thead>
<tbody>
<tr><td>2</td><td>지운 노트를 되살릴 수 있게 해 주세요</td><td>민서</td><td>✓ 09:02</td><td>검수 대기</td><td>검수를 기다립니다</td><td style="white-space:normal;min-width:17em">의도: 실수로 지운 노트를 되살림 · 계획: ① 휴지통 30일 ② 되살리기 ③ 시험</td><td>#11</td><td>설명 · 데모</td><td>검수 후 종료 ▾</td></tr>
<tr><td>3</td><td>노트를 제목으로 찾고 싶어요</td><td>하윤</td><td>✓ 09:14</td><td>진행 중</td><td>시험 NT-U-09~18을 돌리는 중</td><td style="white-space:normal;min-width:17em">의도: 제목 일부로 노트 찾기 · 계획: ① 검색 ② 시험 ③ 영상 두 편</td><td>#12 초안</td><td></td><td></td></tr>
<tr><td>4</td><td>노트를 파일로 내보내기</td><td>도현</td><td></td><td></td><td></td><td style="white-space:normal;min-width:17em"></td><td></td><td></td><td></td></tr>
</tbody>
</table>
<div style="display:flex;gap:6px;padding:6px 10px;border-top:1px solid var(--line);font-size:12.5px;color:var(--dim)"><span style="padding:2px 10px;border-radius:6px;background:var(--accent-soft);color:var(--accent);font-weight:600">요청</span><span style="padding:2px 10px">전체 보드</span><span style="padding:2px 10px">사용법</span></div>
</div>
<figcaption>3단계의 시트(지어낸 예시) — 사람은 A · B 칸에 요청을 적고, 나머지 칸은 1분 안에 채워집니다. 4행은 방금 적은 요청이라 아직 읽히지 않았습니다.</figcaption>
</figure>

**③ 생긴 것.** 원장 · 보드 · 시트가 이렇게 이어졌습니다.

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
<figcaption>3단계의 작업 보드 — 훅과 회차마다 부르는 명령이 원장에 기록을 남기고, 보드와 시트는 원장을 보여 줍니다. GitHub에서는 읽기만 합니다.</figcaption>
</figure>

| 생긴 것 | 하는 일 |
|---|---|
| 원장(개인 파일) | 요청마다 요청한 말 · PR · 결정 · 기다리는 것 · 영상을 모읍니다. 주 세션이 회차마다 채웁니다 |
| 훅 세 개 | 받은 메시지 · PR과 푸시 · 턴이 끝난 시점을 기록하기만 합니다. 뜻은 회차에서 모델이 판단합니다 |
| 시트 칸 | 요청 · 요청자는 사람이 적고, 읽음 · 상태 · 「지금 하는 일」 · 「파악한 의도 · 작업 계획」 · PR · 영상은 자동으로 채워집니다. 검수 칸은 검수하는 사람이 고릅니다 |
| 상시 수신기 | 1분마다 시트를 읽는 프로그램입니다. 이 맥에서 늘 돌도록 등록(launchd)했습니다 |
| 오케스트레이터 회차 | 수신기가 일을 받으면 화면 없이 도는 Claude Code 회차를 띄웁니다. 그 회차가 2단계의 오케스트레이터처럼 일을 서브에이전트에게 나눠 맡깁니다 |

여기서 중요한 점이 있습니다. **시트는 원천이 아니라 비추는 곳입니다.** 진짜 상태는 실제로 돌고 있는 서브에이전트 · 작업 트리 · 원장에 있고, 시트는 그것을 보여 줄 뿐입니다.

상시 수신기도 실제로 겪은 문제를 계기로 만들었습니다. 처음에는 채팅 창이 열려 있을 때만 시트를 읽었기 때문에, 대화를 새로 시작하자 그사이에 들어온 피드백이 처리되지 않고 쌓였습니다. 피드백을 줬는데 접수되지 않는다는 지적을 채팅으로 받자, Claude가 그 원인을 찾아 수신기가 이 맥에서 늘 돌도록 등록했습니다.

**다음 단계로 넘어간 까닭.** 시트의 칸이 늘수록 휴대폰에서는 화면을 옆으로 한참 밀어야 읽을 수 있었고, 문서 · 그림 · 영상은 링크를 하나씩 열어야 했습니다. 기록하기에는 좋지만 보기에는 불편했습니다.

## 4단계 · 대시보드

11월 말부터 12-04까지 다듬은 방식입니다.

**① 말로 시킨 것.** 요지는 이렇습니다.

```text
시트는 칸이 많아서 보기 불편해. 이 시트를 읽어서 보기 좋은 대시보드를 만들어 줘.
회사 계정으로 로그인해서 보고, 휴대폰에서도 보이게. 상태별로 열을 나눠 줘.
```

Claude는 서버를 따로 두지 않는 정적 파일 대시보드를 만들었습니다. 로그인한 사람의 권한으로 시트를 읽고, 단추를 누르면 시트에 한 줄을 덧붙입니다. 그 뒤로도 목록으로 보기, 검수하면 병합하는 단추, 보류, 휴대폰 홈 화면에 앱으로 설치하기 같은 기능이 말 한마디씩으로 더해졌습니다.

**② 화면.** 대시보드는 열린 일을 단계별 열로 보여 줍니다. 아래 그림은 이 대시보드의 현재 모습인 [12장](change-board.html)의 change 보드입니다. 로그인 · 단계 열 · 휴대폰 화면은 4단계에서 만든 틀을 그대로 이어 씁니다.

![대시보드의 지금 모습(12장 change 보드) — 위에는 열린 change 수와 「접수 대기」, 아래에는 단계별 열(지어낸 예시 데이터)](img/cb-board.webp)

<img src="img/cb-phone-board.webp" alt="휴대폰(390 폭)에서 본 대시보드 — 접수 대기와 단계 열(지어낸 예시 데이터)" style="max-width:340px;margin:0 auto">

**③ 생긴 것.** 정적 파일로 된 대시보드(로그인 · 보드와 목록 · 자세히 보기 · 휴대폰 화면)와, 시트에 사건을 덧붙이는 단추(검수 · 보류 · 피드백)가 생겼습니다. 원천은 여전히 원장과 시트였습니다.

**다음 단계로 넘어간 까닭.** 보기는 좋아졌지만 원천은 여전히 한 사람의 맥에 있는 원장과 시트의 행이었습니다. 요청한 말이 저장소 밖에 있어서, 몇 달 뒤 코드를 보는 사람은 그 기능을 누가 왜 원했는지 알 수 없었습니다. 주 세션이 회차마다 원장에 기록하는 일을 한 번 빠뜨리면 시트도 그대로 멈췄습니다. 부딪힌 한계 다섯 가지는 [18장](work-board.html)에 표로 정리했습니다.

## 5단계 · 지금: change가 원천

12-05부터 쓰는 방식입니다. 이 교재의 2장부터는 이 모습을 따라 만듭니다.

**① 말로 시킨 것.** 12-05에 사용자는 이렇게 말했습니다. 「내가 이제부터 change 생성에 대한 요청을 이 방에서 곧바로 할 예정이다 … 생성된 해당 change 의 위치도 알려준다」. Claude는 이 말을 메모리에 남겼고, 그다음부터 요청을 받으면 change를 만들고 그 위치를 알렸습니다. 실습 저장소에서는 같은 순서를 CLAUDE.md 규칙과 스킬로 만들었습니다([2장](instructions.html) · [3장](first-skill.html)). 그 뒤로는 기능을 그냥 부탁하면 됩니다.

```text
❯ 노트 제목으로 검색하는 기능 만들어 줘. 대소문자는 무시하고
```

오케스트레이터 역할도 그대로 남았습니다. 사용자가 12-05에 정리한 한 줄은 「오케스트레이터는 여러 changes 에 대한 작업들을 감시하고 진행시킴」입니다.

**② 화면.** change 보드 대시보드에서는 카드 하나가 change 하나입니다. 카드를 열면 그 change의 「요청」 절 · 작업 트리 · 브랜치 · PR · 문서 · 영상이 한곳에 보입니다([12장](change-board.html)).

![자세히 보기 — 단계와 그 뜻, 「요청」 절, 작업 트리 · 브랜치 · PR · CI · 진행 · 문서, 첨부 · PR · 영상 링크(지어낸 예시 데이터)](img/cb-detail-top.webp)

**③ 생긴 것.** 저장소 안의 change 폴더입니다. 2단계 장면에서 에이전트가 만든 `note-search` change의 proposal.md는 이렇게 시작합니다.

```markdown
## 요청

> 노트 제목으로 검색하는 기능 만들어 줘. 대소문자는 무시하고

## Why

지금은 노트 목록 전체를 받아서 직접 훑어보는 방법밖에 없습니다. 노트가 많아지면 원하는 노트를 찾기 어려우므로, 제목에 들어 있는 낱말로 노트를 찾을 수 있게 합니다.
```

같은 폴더의 record.md는 검수 요청 줄로 끝납니다.

```markdown
검수 요청: note-search 구현 · 시험 · 스펙 정리를 마쳤습니다. 특히 빈 검색어를 "전체"가 아니라 "빈 결과"로 정한 것, 문자열이 아닌 검색어에 `TypeError`를 던지는 것, 휴지통의 노트를 검색에서 뺀 것이 의도에 맞는지 검수 부탁드립니다.
```

검토할 때는 두 가지를 봅니다. 「요청」 절에 입력한 말이 그대로 담겨 있는지, 검수 요청 줄에 검수할 점이 적혀 있는지입니다. 고칠 곳이 있으면 「요청 절은 그대로 두고, 검수 요청 줄에 휴지통 노트를 뺀 까닭도 적어 줘」처럼 말로 고쳐 달라고 합니다.

12-06에는 단계가 하나 더 생겼습니다. 오케스트레이터는 「요청」 원문을 그대로 두고, 그 바로 아래에 「해석한 의도」(받은 말을 어떻게 읽었는지) · 「범위 밖」 · 「확인할 것」을 써서 proposal을 만듭니다. PO는 코드보다 이 해석을 먼저 읽고 승인하거나 거절하며, 승인한 뒤에야 구현이 시작됩니다. 이 규칙을 스킬에 넣고 해석을 말로 고쳐 승인하는 실습 장면은 [4장](request-change.html)과 [13장](plan-review.html)에 있습니다.

시트와 대시보드는 사라지지 않았습니다. 비추는 대상이 원장에서 change 폴더로 바뀌었을 뿐입니다. 1분마다 돌던 수신기는 수집기가 되어 작업 트리 · PR · main의 change 폴더를 읽고, 시트에는 수집기만 씁니다([12장](change-board.html)).

## 다섯 단계를 한 표로

| 단계 | 사람이 말하는 곳 | 진행을 보는 곳 | 원천(진짜 상태가 있는 곳) |
|---|---|---|---|
| 1. 창 하나에 요청 하나 | 요청마다 새 창 | 창을 하나씩 열어 봄 | 창마다의 대화 |
| 2. 오케스트레이터 | 창 하나 | 그 창의 보고 · 아래 줄 에이전트 목록 | 서브에이전트 · 작업 트리 |
| 3. 구글 시트 | 시트 「요청」 탭 · 채팅 | 시트의 진행 칸 | 원장 · 서브에이전트 · 작업 트리(시트는 비춤) |
| 4. 대시보드 | 대시보드 · 시트 · 채팅 | 대시보드 · 휴대폰 | 원장 · 서브에이전트 · 작업 트리(대시보드는 시트를 읽음) |
| 5. change | 채팅 · 대시보드 「새 요청」 | change 보드 대시보드 | 저장소의 change 폴더 |

단계가 바뀌어도 버리지 않고 이어 쓴 것이 많습니다.

| 처음 생긴 단계 | 장치 | 지금 |
|---|---|---|
| 2 | 오케스트레이터 역할 | 주 세션이 여러 change를 지켜보고 진행시킵니다([5장](worktrees.html)) |
| 2 | 일 하나에 작업 트리 하나 | change 하나에 작업 트리 하나([5장](worktrees.html)) |
| 3 | 1분마다 도는 수신기 | 수집기([12장](change-board.html)) |
| 3 | 훅은 기록만 하고, 뜻은 모델이 판단 | 수집기는 모양만 보고, change를 만드는 일은 주 세션이 합니다([12장](change-board.html)) |
| 4 | 로그인 · 휴대폰 대시보드 | change 보드 대시보드([12장](change-board.html) · [13장](plan-review.html) · [14장](accept.html)) |

## 여러분의 팀에서는

다섯 단계를 모두 거칠 필요는 없습니다. 혼자 일한다면 2단계의 오케스트레이터 역할을 주는 한 문장과 5단계의 「요청은 change로」 규칙만으로도 대부분의 효과를 얻습니다. 시트와 대시보드는 여러 사람이 요청을 넣고 진행을 봐야 할 때 더하면 됩니다. 그때도 원천은 저장소에 두고, 시트와 대시보드는 비추는 곳으로만 쓰세요. 순서를 거꾸로 하면 3 · 4단계에서 겪은 불편을 다시 겪게 됩니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>2단계(오케스트레이터 창 하나)에서 3단계(구글 시트)로 넘어간 까닭은 무엇인가요?</summary>

진행 상황이 그 창의 대화 속에만 있었기 때문입니다. 창 앞에 앉은 사람 말고는 요청을 넣을 수도, 어디까지 왔는지 볼 수도 없었습니다. 창을 닫거나 대화를 새로 시작하면 지켜보던 맥락도 사라졌습니다. 시트는 여러 사람이 요청을 적고 휴대폰으로 진행을 보게 해 줬습니다.
</details>

<details class="answer" markdown="1">
<summary>시트와 대시보드가 이미 있었는데도 5단계(change가 원천)로 넘어간 까닭은 무엇인가요?</summary>

시트와 대시보드는 보여 주기만 할 뿐, 원천은 여전히 한 사람의 맥에 있는 원장과 시트의 행이었기 때문입니다. 요청한 말이 저장소 밖에 있었고, 주 세션이 원장 기록을 빠뜨리면 시트도 멈췄습니다. change 모델에서는 요청 · 스펙 · 설계 · 기록이 모두 저장소의 change 폴더에 있고, 시트와 대시보드는 그 폴더를 비춥니다.
</details>

<details class="answer" markdown="1">
<summary>다섯 단계를 거치는 동안 사람이 직접 만든 파일은 무엇인가요?</summary>

없습니다. 오케스트레이터 역할 · 시트 · 수신기 · 대시보드 · change 규칙은 모두 채팅에서 말로 시켜 Claude가 만들었습니다. 사람이 한 일은 의도를 말하는 것, 로그인과 동의, 승인과 검수였습니다. 그래서 이 교재도 장마다 말로 시키는 장면부터 보여 줍니다.
</details>

다음 [2장](instructions.html)에서는 `/init`과 「CLAUDE.md에 넣어 줘」 · 「기억해 둬」로 Claude Code가 한 번 들은 지시를 계속 지키게 만듭니다.

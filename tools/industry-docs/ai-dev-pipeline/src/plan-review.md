# 새 요청 · 계획 검토 · 역할 승인

> 대시보드 「새 요청」에서 저장소 · 요청 글 · 첨부를 넣고 보내면 시트 「받은 사건」에 propose 한 행이 남습니다. 수집기가 접수하면 주 세션이 3장과 같은 도구로 change를 만들어 그 행과 연결합니다. 「스펙 · 설계를 먼저 검토하고 구현」을 고른 요청은 「계획 검토」 단계에 머물며, proposal(PO) · spec(비즈니스) · design(아키텍트) 승인이 모두 모인 뒤 구현을 시작합니다.

## 무엇을 · 왜

채팅으로 요청할 수 있는 사람은 주 세션 옆에 앉은 사람뿐입니다. PO, 디자이너, 고객을 만나는 동료도 요청을 넣을 수 있어야 합니다. 그래서 대시보드에 「새 요청」 창구를 마련했습니다. 다만 「요청 하나 = change 하나」 원칙은 그대로입니다. 대시보드는 change를 직접 만들지 않고 시트에 한 행을 남길 뿐이며, change는 언제나 주 세션이 같은 도구로 만듭니다.

계획 검토에서 문서마다 승인할 역할을 나눈 까닭은 문서마다 판단하는 내용이 다르기 때문입니다.

| 문서 | 무엇을 판단하나 | 승인하는 역할 | 그룹 이름 |
|---|---|---|---|
| `proposal` | 이 일을 왜 하는가, 무엇을 바꾸는가 | `po` | PO |
| `spec` | 밖에서 보이는 동작이 맞는가 | `po` 또는 `uiux` | 비즈니스 |
| `design` | 안을 어떻게 짜는가, 무엇을 고르지 않았나 | `architect` | 아키텍트 |

한 사람이 세 문서를 모두 승인하면 읽지 않은 문서에도 승인이 붙기 쉽습니다. 역할을 나누면 문서마다 그 내용을 판단할 수 있는 사람이 읽게 됩니다. 한 사람이 여러 역할을 맡을 수는 있습니다.

## 새 요청 보내기

<ol class="steps" markdown="1">
<li markdown="block">**「새 요청」 서랍을 엽니다.** 대시보드 상단의 「새 요청」 단추를 누르면 오른쪽에 서랍이 열립니다.

![「새 요청」 서랍 — 저장소 · 요청 글 · 「스펙 · 설계를 먼저 검토하고 구현」 · 첨부 · 링크(지어낸 예시 데이터)](img/cb-new-request.webp)

| 칸 | 넣는 것 |
|---|---|
| 저장소 | 「정보」 탭의 등록 저장소 가운데 하나 |
| 요청 글 | 원하는 것을 말하듯이 적습니다. 이 글이 그대로 proposal 「요청」 절이 됩니다 |
| 「스펙 · 설계를 먼저 검토하고 구현」 | 켜면 계획 검토(기본은 꺼짐 — 곧바로 구현) |
| 첨부 | 서랍이 열린 동안 화면 어디에든 끌어다 놓거나 「파일 고르기」 |
| 링크 | 한 줄에 하나 — 「이름 주소」 또는 주소만 |

첨부 파일은 보내는 사람의 구글 드라이브 「change 보드 첨부」 폴더에 올라갑니다. 권한은 이 앱이 만든 파일만 다루는 범위(`drive.file`)로, 보낼 때 시트 쓰기 권한과 함께 한 번 묻습니다. 올린 파일은 회사 계정이면 주소로 열 수 있고, 검색에는 나오지 않습니다. 드라이브가 막히면 까닭을 보여 주고, 파일 없이 링크만 붙여 보낼 수도 있습니다.

휴대폰에서도 같은 서랍을 씁니다.

<img src="img/cb-phone-new-request.webp" alt="휴대폰(390 폭)의 「새 요청」 서랍" style="max-width:340px;margin:0 auto">
</li>
<li markdown="block">**보내면 「받은 사건」에 한 행이 남습니다.** 시각 · 누가(로그인 계정) · key(저장소 약칭) · 종류(`propose`) · 글입니다. 글은 정해진 모양을 따릅니다. 첫 줄은 계획 검토면 `review=plan`, 곧바로 구현이면 `review=none`이고, 빈 줄 뒤에 요청 글이, 첨부가 있으면 다시 빈 줄 뒤에 `첨부:` 묶음이 옵니다.

```text
review=plan

태그마다 색을 골라 목록에서 한눈에 구분하고 싶어요.
색 고르는 방식이 화면 전체에 영향을 주니, 스펙과 설계를 먼저 보고 구현해 주세요.

첨부:
- 화면 설계.png https://drive.google.com/file/d/EXAMPLE-design/view
```

수집기는 이 글의 **모양만** 봅니다(첫 줄 낱말, 끝의 첨부 묶음). 글의 뜻을 읽는 일은 하지 않습니다.
</li>
<li markdown="block">**수집기가 접수합니다.** 다음 회차(1분 안)에 보낸 사람에게 역할이 있는지, 저장소가 등록된 것인지, 요청 글이 비어 있지 않은지를 확인합니다. 통과하면 처리 결과에 `접수 — change 로 만드는 중`을 쓰고 주 세션 알림에 한 줄을 남깁니다.

```json
{"at": "…", "kind": "propose", "key": "notes", "status": "received", "result": "접수 — change 로 만드는 중",
 "fp": "<그 행의 지문 40자>", "source": "대시보드 · 하윤", "review": true,
 "text": "태그마다 색을 골라 …", "attachments": [{"name": "화면 설계.png", "url": "https://…"}],
 "repo": null, "repoPath": "~/work/notes-app"}
```

통과하지 못하면 처리 결과가 `모르는 저장소` · `실패: 요청 글이 없음` · `거절: 역할 없음(po 또는 uiux 또는 architect)` 가운데 하나가 됩니다.
</li>
<li markdown="block">**주 세션이 change를 만들고 그 행과 연결합니다.** 3장에서와 같은 `new-change.sh`에 알림의 값을 넘깁니다. `--source`에는 이름만 넣습니다(proposal.md는 저장소에 커밋되므로 메일 주소를 넣지 않습니다). `--event-fp`를 주면 만든 뒤 수집기에 그 행과 이 change를 연결해 달라고 알리고, 다음 회차에 처리 결과가 `change 만듦 — notes/tag-colors`로 바뀝니다. 아래는 실습 저장소의 출력입니다(실습에는 시트가 없어 `--event-fp`를 빼고 돌렸습니다).

```text
$ ~/.claude/tools/change/new-change.sh --repo ~/work/notes-app --name tag-colors --title "태그마다 색 고르기" --request-file ~/course-lab/seed/tag-colors/request.txt --source "대시보드 · 하윤" --review-plan --base main
- Creating change 'tag-colors'...
✔ Created change 'tag-colors' at openspec/changes/tag-colors/ (schema: spec-driven)
change: ~/work/notes-app-tag-colors/openspec/changes/tag-colors
작업 트리: ~/work/notes-app-tag-colors
브랜치: feat/tag-colors
계획 검토: 먼저 — change 보드 「계획 검토」, 대시보드에서 proposal · spec · design 승인을 모두 받은 뒤 구현
검수 요청: 일을 마치면 ~/.claude/tools/change/review-request.sh ~/work/notes-app-tag-colors/openspec/changes/tag-colors — 그 전에는 change 보드 「작업 중」(Accept 는 거절됨)
```

만들지 않기로 하면(같은 요청이 이미 있거나, 내용을 이해할 수 없을 때) 까닭을 적어 그 행에 실패 결과를 연결합니다. 처리 결과는 `실패: <까닭>`이 됩니다.
</li>
<li markdown="block">**「접수 대기」에서 지켜봅니다.** 대시보드는 「받은 사건」을 읽어 아직 change가 되지 않은 요청을 단계 열 위의 「접수 대기」에 표시합니다. 처리 결과가 없거나 `접수 — …`인 것, `change 만듦 — <key>`인데 아직 「변경」에 보이지 않는 것이 여기에 표시됩니다. 그 change가 「변경」에 나타나면 카드가 빠지고 change 카드로 옮겨 갑니다. 실패 · 거절 · `모르는 저장소`는 처리된 뒤 하루 동안 보입니다(11장 첫 그림의 빨간 카드).
</li>
</ol>

## 계획 검토

<ol class="steps" markdown="1">
<li markdown="block">**표시 줄이 단계를 정합니다.** `--review-plan`으로 만든 change는 proposal.md 「받은 때」 줄 아래에 이 줄이 있습니다. 수집기와 도구가 이 줄이 글자 그대로 일치하는지 확인합니다.

```text
- 계획 검토: 먼저(스펙 · 설계 승인 뒤 구현)
```

이 줄이 있고 세 승인이 다 모이지 않은 change는 다른 조건과 상관없이 「계획 검토」입니다. 검수 요청 줄이 있어도 마찬가지입니다.

```text
$ python3 collector/collect.py --no-sheet --print
계획 검토        notes/tag-colors                                         worktree
작업 중         notes/add-trash-bin                                      worktree
```
</li>
<li markdown="block">**구현하지 않고 문서부터 씁니다.** 주 세션은 proposal의 Why · What Changes · Impact, 스펙 delta, design.md(그림 · 결정)를 먼저 쓰고 `openspec validate --strict`로 확인한 뒤 커밋합니다. 실습의 `tag-colors`는 새 기능 `tags`의 delta를 이렇게 씁니다.

```markdown
## ADDED Requirements

### Requirement: 태그 색을 고른다

시스템은 태그마다 정해 둔 여덟 색 가운데 하나를 고르게 하고, 고른 색으로 그 태그를 보여야 한다(SHALL). 여덟 색 밖의 값은 거절한다.

#### Scenario: 색 고르기

- **WHEN** 사용자가 태그 「회의」의 색을 「파랑」으로 고른다
- **THEN** 노트 목록과 태그 목록에서 「회의」가 파랑으로 보인다
```

```text
$ openspec validate tag-colors --strict
Change 'tag-colors' is valid
```
</li>
<li markdown="block">**역할을 적어 둡니다.** 시트의 「역할」 탭은 사람이 손으로 고치는 유일한 탭입니다(시트 주인만). 한 사람을 한 행에 적고, 역할은 체크박스로 표시합니다. 낱말을 입력하다 틀릴 일이 없고, 시트에 참 · 거짓만 입력하도록 제한할 수 있어서 체크박스를 씁니다.

| 이메일 | 이름(선택) | po — 프로덕트 오너 | uiux — UI/UX 담당 | architect — 아키텍트 |
|---|---|---|---|---|
| (회사 계정) | 하윤 | ☑ | ☐ | ☐ |
| (회사 계정) | 민서 | ☐ | ☑ | ☐ |
| (회사 계정) | 도현 | ☐ | ☐ | ☑ |

이름 칸의 값은 승인 줄과 화면에 메일 주소 대신 표시됩니다. 비워 두면 계정에서 @ 앞부분이 보입니다.
</li>
<li markdown="block">**문서마다 승인합니다.** 자세히 보기의 「문서 승인」에는 문서마다 승인 상태와 「승인」 단추가 있습니다. 단추는 그 문서의 역할이 있는 사람에게만 열리고, 확인 창을 거쳐 「받은 사건」에 `approve` 한 행을 남깁니다(글 첫 줄 `doc=proposal` · `doc=spec` · `doc=design`).

![계획 검토 change의 문서 승인 — proposal은 PO가 승인했고 spec 「승인」 단추가 열려 있음. Accept는 닫혀 있음](img/cb-approve.webp)

역할이 없는 사람에게는 단추 대신 「아키텍트 만」처럼 까닭이 보입니다. 시트를 직접 열어 행을 써도 수집기가 다시 검사해 `거절: 역할 없음(po)` · `거절: 역할 없음(po 또는 uiux)` · `거절: 역할 없음(architect)`로 처리합니다.
</li>
<li markdown="block">**수집기가 record.md에 승인 줄을 씁니다.** 승인을 처리하면 그 change의 작업 트리 record.md 「## 승인」 절에 한 줄을 덧붙이고(커밋하지 않음), 처리 결과에 `승인 — design(아키텍트)`처럼 씁니다. 줄의 모양은 `- <시각> · <문서> · <그룹> · <이름>`입니다. 메일 주소는 쓰지 않습니다. 아래는 실습에서 세 승인이 모인 record.md입니다(실습에는 시트가 없어 수집기가 쓸 줄을 손으로 넣었습니다).

```text
$ cat openspec/changes/tag-colors/record.md
# 기록 — tag-colors

## 승인

- 2026-12-06T15:01:00+09:00 · proposal · PO · 하윤
- 2026-12-06T15:02:00+09:00 · spec · 비즈니스 · 민서
- 2026-12-06T15:03:00+09:00 · design · 아키텍트 · 도현
```

record.md를 쓰는 주 세션은 이 절을 지우지 않습니다. 승인 줄만 있는 record.md는 「기록」으로 보지 않으므로, 계획 단계에서 record.md가 생겨도 단계가 바뀌지 않습니다.
</li>
<li markdown="block">**세 승인이 모이면 구현이 시작됩니다.** 마지막 승인의 처리 결과 뒤에는 ` · 계획 승인 끝 — 구현 시작`이 붙고, 주 세션 알림에 `plan-approved` 한 줄이 더 남습니다. 주 세션은 이것을 받아 4장부터의 구현을 시작합니다. 다음 회차부터는 일반적인 규칙을 따르므로 「작업 중」이 됩니다.

```text
$ python3 collector/collect.py --no-sheet --print
검수 대기        notes/add-trash-bin                                      worktree
작업 중         notes/tag-colors                                         worktree
```
</li>
<li markdown="block">**고쳐 달라는 말은 승인이 아니라 피드백으로 보냅니다.** 계획이 마음에 들지 않으면 「피드백 보내기」로 보냅니다. 피드백은 record.md에 덧붙고(`피드백 받음 — record.md 에 덧붙임`) change는 그대로 「계획 검토」에 남습니다. 주 세션이 문서를 고치면 다시 승인을 받습니다.
</li>
</ol>

계획 검토가 아닌 change에도 승인은 할 수 있습니다. 승인은 기록되고 화면에 보이지만 아무것도 막지 않습니다. 검수 대기 카드에 빠진 승인이 있으면 대시보드가 「spec · design 승인 전」처럼 알려 줄 뿐입니다.

![계획 검토가 아닌 change — 아키텍트에게는 design 「승인」만 열리고, Accept · 보류 · 버림은 「PO 만」](img/cb-approve-architect.webp)

## 음성 요청 · 저장소 자동 배분(최신 — v1.4)

!!! note "최신 — v1.4"
    이 절은 2026년 12월 6일 현재 구현 중인 버전입니다. 운영 보드에는 아직 없을 수 있습니다. 바뀔 수 있는 부분은 약속 문서의 v1.4 절이 기준입니다.

이동 중이거나 회의가 끝난 직후에는 요청을 글로 옮기기보다 말로 남기는 편이 빠릅니다. 또 요청하는 사람은 그 일이 어느 저장소에 속하는지 모를 때가 많습니다. v1.4는 이 두 가지 문제를 해결합니다.

| 바뀌는 것 | 동작 |
|---|---|
| 음성 녹음 | 「새 요청」 서랍에서 바로 녹음합니다(최대 10분, 다시 녹음 · 들어 보기). 보낼 때 첨부 파일과 같은 경로로 드라이브에 올립니다 |
| 글 없이 보내기 | 글 · 음성 · 파일 · 링크 가운데 하나만 있어도 보낼 수 있습니다. 모두 비어 있으면 `실패: 요청 내용이 없음` |
| 저장소 「알아서 정하기」 | 기본값입니다. key `auto`로 보내고, 수집기는 `접수 — 저장소 배분 대기`로 접수하며 알림에 등록 저장소 목록을 싣습니다 |
| 저장소 고르기 | 주 세션이 음성을 받아쓰고(로컬 whisper), 글 · 받아쓴 글 · 첨부를 읽어 **모델이 판단해** 저장소를 정합니다. 낱말을 맞춰 보는 규칙은 쓰지 않습니다 |
| change 여럿 | 한 요청이 여러 일을 담으면 change 여럿으로 나눕니다. 처리 결과는 `change 만듦 — <key1> · <key2>` |
| 원본 | 저장소가 정해지기 전에는 「받은 사건」의 그 행과 드라이브 첨부가 요청의 원본입니다. 새 탭이나 임시 저장소를 두지 않습니다 |

받아쓴 글은 `new-change.sh --transcript`로 넘기며, 「요청」 절에 「(음성 받아쓰기 — whisper 로 자동, 틀린 낱말이 있을 수 있음)」 머리와 함께 인용으로 들어갑니다. 음성 파일의 드라이브 주소는 「- 첨부:」 줄에 남습니다.

## 자주 겪는 함정

| 함정 | 막는 법 |
|---|---|
| 「proposal을 받아들인다」는 뜻으로 이른 단계에서 Accept를 누릅니다 | Accept는 검수 대기에서만 열립니다. 계획에 동의한다는 뜻이면 문서 「승인」을 누릅니다 |
| 표시 줄을 손으로 써서 띄어쓰기가 달라집니다 | `--review-plan`으로만 씁니다. 글자가 다르면 계획 검토로 보지 않습니다 |
| 승인 줄이 있는 record.md 절을 주 세션이 다시 쓰다 지웁니다 | 「## 승인」 절은 그대로 두고 다른 절만 고칩니다 |
| `--source`에 보낸 사람의 메일 주소를 넣습니다 | 알림의 `source` 값(이름)만 씁니다 |
| 같은 요청을 두 번 보내 change가 둘 생깁니다 | 주 세션에게 「같은 일을 하는 change가 이미 있으면 새로 만들지 말고, 그 change key를 까닭에 적어 실패로 이어라」는 규칙을 줍니다 |

## 확인 문제

<details class="answer" markdown="1">
<summary>대시보드가 change를 직접 만들지 않는 이유는 무엇인가요?</summary>

change를 만드는 일에는 이름 · 제목을 정하고, 이미 있는 change와 겹치는지 보고, 곧바로 구현을 시작할지 판단하는 과정이 포함되기 때문입니다. 대시보드는 정적 파일이고 저장소에 쓸 권한도 없습니다. 그래서 시트에 한 행을 남기고, 수집기가 모양을 확인한 뒤, 주 세션이 같은 도구로 만듭니다.
</details>

<details class="answer" markdown="1">
<summary>spec은 PO 또는 UI/UX 담당이, design은 아키텍트가 승인하는 이유는 무엇인가요?</summary>

spec은 밖에서 보이는 동작을, design은 내부 구조와 선택하지 않은 안을 담기 때문입니다. 동작은 사업과 화면을 아는 사람이, 구조는 시스템 전체를 아는 사람이 판단해야 합니다. 문서마다 역할을 나누면 읽지 않은 문서에 승인이 붙는 일이 줄어듭니다.
</details>

<details class="answer" markdown="1">
<summary>계획이 마음에 들지 않을 때 승인을 미루는 대신 피드백을 보내는 이유는 무엇인가요?</summary>

승인을 미루기만 하면 작업자는 무엇을 고쳐야 하는지 모릅니다. 피드백은 record.md에 덧붙어 주 세션에게 전달되고, change는 「계획 검토」에 남아 고친 뒤 다시 승인을 받습니다.
</details>

다음 [13장](accept.html)에서는 일을 마친 change를 검수에 올리고, Accept로 병합과 archive까지 끝냅니다.

# 옛 방식에서 옮기기

> 2026년 11월까지 쓴 「작업 보드 + 구글 시트」 방식을 짧게 정리하고, 12월의 「요청 하나 = OpenSpec change 하나 + change 보드」 방식으로 전환하며 무엇이 어떻게 바뀌었는지, 옮기는 동안 두 방식을 어떻게 함께 썼는지 적습니다. 이 교재의 11월 판(옛 10장 「작업 보드와 구글 시트」)을 읽은 사람을 위한 부록입니다.

## 무엇을 · 왜

11월 판의 10장은 요청 · 결정 · PR · 커밋 · 영상을 임무 단위로 원장 하나에 모으고, 단일 HTML 보드와 여럿이 함께 쓰는 구글 시트로 보여 주는 장치를 다뤘습니다. 사흘 동안 네 차례 확장하며 잘 썼지만, 한 달이 지나자 한계가 보였습니다. 이 부록은 그 한계와 전환 과정을 기록합니다. 비슷한 장치를 이미 쓰고 있는 팀이라면 비슷한 과정을 거칠 가능성이 큽니다.

## 11월의 작업 보드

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
<figcaption>11월의 작업 보드 — 훅과 회차별로 실행하는 명령이 원장에 기록을 남기고, 보드 · 시트는 원장을 보여 줍니다. GitHub에서는 읽기만 합니다.</figcaption>
</figure>

| 부품 | 하는 일 |
|---|---|
| 원장(`ledger.json`) | 임무(`M-MMDD-NN`) 하나에 요청 내용 · PR · 결정 · 기다리는 것 · 영상 · 피드백을 모읍니다 |
| 훅 세 개 | 받은 메시지 · PR 생성과 푸시 · 턴이 끝난 시점을 기록만 합니다(40~50 ms) |
| 회차별 명령 | `add` · `link` · `decide` · `wait` · `video` · `feedback` — 주 세션이 회차마다 원장을 채웁니다 |
| 단일 HTML 보드 | 원장을 칸반으로 그립니다(개인 파일) |
| 구글 시트 「요청」 탭 | 사람이 요청 · 영상 체크 · 피드백을 적고, 진행 칸은 자동으로 채워집니다. 구글 폼 응답도 한 행씩 들어옵니다 |
| 시트 poll | 1분마다 새 요청 · 피드백을 읽어 주 세션을 깨웁니다 |

처음부터 지킨 원칙은 하나였습니다. **훅은 기록만 하고, 뜻은 회차에서 모델이 판단합니다.** 이 원칙은 change 보드에서도 그대로입니다. 수집기는 모양만 보고, 요청을 읽어 change를 만드는 일은 주 세션이 합니다(11 · 12장).

## 부딪힌 한계

| 한계 | 겪은 일 |
|---|---|
| 원본이 셋입니다 | 같은 일이 시트의 행, 원장의 임무, 저장소의 PR에 따로 있었습니다. 셋 중 하나만 바뀌면 어느 것이 맞는지 다시 따져야 했습니다 |
| 기록이 빠집니다 | 주 세션이 회차마다 `link` · `decide`를 불러야 원장이 채워졌습니다. 한 번 빠뜨리면 시트가 "갱신되지 않는다"는 지적을 받았습니다 |
| 요청 내용이 저장소 밖에 있습니다 | 요청은 시트 칸과 원장에만 있었고, 몇 달 뒤 코드를 보는 사람은 그 기능을 누가 왜 원했는지 알 수 없었습니다 |
| 사람이 상태를 고칩니다 | 시트의 칸을 사람이 바꿀 수 있어 실제와 어긋났습니다 |
| 맥 한 대에 있는 파일입니다 | 원장은 한 사람의 맥에 있는 개인 파일이라, 다른 작업 트리나 다른 사람의 PR과 맞추는 일이 따로 필요했습니다 |

## 무엇이 무엇으로 바뀌었나

| 11월(작업 보드) | 12월(change 모델) | 다루는 장 |
|---|---|---|
| 임무 번호 `M-MMDD-NN` | change 이름 · key `<저장소 약칭>/<change 이름>` | 3 |
| `board.py add`로 원장 · 시트에 요청을 넣음 | `new-change.sh`로 change 폴더를 만듦, proposal 「요청」 절 | 3 |
| 원장(개인 파일) | 저장소의 change 폴더(원본) + 수집기 스냅숏 | 11 |
| 훅 세 개가 메시지 · PR · 푸시를 기록 | 수집기가 1분마다 작업 트리 · PR · main을 읽음 | 11 |
| 시트 「요청」 탭(사람이 쓰고 진행은 자동) | 새 시트 「change 보드」 — 수집기만 씀, 대시보드는 「받은 사건」에 덧붙이기만 | 11 |
| 구글 폼 | 대시보드 「새 요청」(`propose`) | 12 |
| 의도 · 계획 칸 | proposal Why · What Changes, 계획 검토면 세 문서를 역할마다 승인 | 12 |
| 영상 체크 두 칸 · `board.py video` | 기능마다 영상 두 편이 기본, record.md 「영상」 표의 링크를 수집기가 읽음 | 10 |
| `decide`로 원장에 결정 | design.md 「Decisions」 · record.md 「맡긴 판단」 · 여러 change에 걸친 결정 일지 | 8 |
| 「병합 전」에 세우고 검수하면 병합 | 검수 요청(PR · 검수 요청 줄) → 「검수 대기」 → Accept | 13 |
| 피드백 칸과 체크박스 | `feedback` 사건 → record.md 「## 피드백」 | 13 |
| 「버림(병합 안 함)」 | `drop` → 「버림」(30일 동안 보임) | 13 |

## 옮기는 동안의 규칙

- **새 요청은 첫날부터 change로 받았습니다.** 바꾼 날부터 `board.py add`를 부르지 않았습니다.
- **이미 원장에 있던 임무는 옛 방식으로 끝냈습니다.** 진행 중인 일을 새 방식으로 옮기다 기록을 잃는 것보다, 두 방식을 며칠 함께 쓰는 편이 안전했습니다. 끝나지 않은 것만 나중에 change로 옮기고, 끝난 것은 옛 번호를 유지한 채 기록으로 보관합니다.
- **새 시트는 다른 파일로 만들었습니다.** 옛 시트는 지우지 않고 읽기 전용 기록으로 남깁니다. 칸의 뜻이 다른 두 장치가 한 시트를 나눠 쓰면 어느 쪽이 쓴 값인지 알 수 없습니다.
- **약속 문서를 먼저 썼습니다.** 수집기 · 시트 · 대시보드가 따를 단계 이름, 사건 종류, 처리 결과 문구를 문서 하나에 먼저 적고, 세 부품을 그 문서에 맞춰 만들었습니다(11장).
- **옛 방식을 가리키는 규칙을 찾아 고쳤습니다.** 메모리 · 스킬 · 지시 파일에 「시트에 행을 더한다」는 말이 남아 있으면 주 세션이 옛 방식으로 돌아갑니다. 바꾼 날 이런 문장을 찾아 새 규칙으로 바꿉니다.

## 바꾸면서 배운 것

| 배운 것 | 이 교재에서 |
|---|---|
| 원본은 하나만 둡니다. 나머지는 그 원본을 비추는 거울로 만듭니다 | 3 · 11장 |
| 상태는 사람이 적지 않고 계산합니다. 사람은 사건(단추)을 남깁니다 | 11장 |
| 작은 사고가 규칙을 만듭니다. 그때 약속 문서를 먼저 고칩니다 | 13장(Accept는 검수 대기에서만) |
| 사람에게 묻는 경우는 줄이되, 운영으로 나가는 마지막 문은 사람이 엽니다 | 13장 |

## 확인 문제

<details class="answer" markdown="1">
<summary>작업 보드에서 change 보드로 바꾸며 가장 크게 달라진 점은 무엇인가요?</summary>

원본을 두는 위치입니다. 작업 보드는 시트 · 원장 · 저장소에 기록이 나뉘어 있었고, 주 세션이 명령을 불러 원장을 채워야 했습니다. change 보드는 저장소의 change 폴더 하나를 원본으로 두고, 수집기가 그것을 읽어 단계를 계산해 시트에 표시합니다. 사람과 주 세션은 저장소에서 일하기만 하면 됩니다.
</details>

<details class="answer" markdown="1">
<summary>진행 중이던 옛 임무를 한꺼번에 change로 옮기지 않은 이유는 무엇인가요?</summary>

옮기는 과정에서 요청 내용 · PR · 결정 기록이 빠질 수 있기 때문입니다. 이미 시작한 일은 옛 방식으로 끝내고, 새 요청만 첫날부터 change로 받으면 두 방식이 함께 쓰이는 기간이 짧고 기록을 잃지 않습니다.
</details>

처음으로 돌아가려면 [시작하기](index.html)를, 새 방식으로 시작하려면 [3장](request-change.html)을 보세요.

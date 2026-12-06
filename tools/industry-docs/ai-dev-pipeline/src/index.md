# 시작하기

> 유엔진이 Claude Code로 제품을 만들고 운영에 반영할 때 쓰는 개발 자동화 환경을 처음부터 따라 만듭니다. 지시 파일과 스킬에서 시작해, 요청 하나를 OpenSpec change 하나로 받고, 작업 트리와 병렬 에이전트로 구현한 뒤 시험 · 스펙 · 설계(ADR) · 독립 검토 · 결정 기록 · 영상 두 편을 그 change 폴더에 남깁니다. 마지막으로 change 보드(수집기 · 구글 시트 · 대시보드)에서 새 요청 · 계획 검토 · 검수 · Accept · 병합 · archive까지 하나의 순환으로 묶습니다.

## 무엇을 · 왜

AI 에이전트에게 코드를 맡기면 구현은 빨라집니다. 그런데 몇 주가 지나면 다른 문제가 보입니다.

| 겪는 일 | 까닭 | 이 교재의 장치 |
|---|---|---|
| 같은 지시를 회차마다 다시 합니다 | 한 번 한 말이 다음 대화로 이어지지 않습니다 | 지시 파일 · 메모리 · 스킬(1 · 2장) |
| 고친 결함이 다시 나타납니다 | 고칠 때 시험을 함께 남기지 않습니다 | 시험 · 회귀 카탈로그(5장) |
| 무엇을 왜 그렇게 정했는지 아무도 모릅니다 | 결정이 대화 속에만 있습니다 | design.md(ADR) · 결정 기록(6 · 8장) |
| 만든 사람 말고는 무엇이 바뀌었는지 모릅니다 | 설명이 PR 본문에만 있거나 아예 없습니다 | 스펙 delta · 영상 두 편(6 · 10장) |
| 요청이 채팅 · 메신저 · 시트에 흩어집니다 | 요청과 결과물이 서로 다른 곳에 있습니다 | **요청이 곧 저장소 안의 문서** — change 하나(3장) · change 보드(11장) |

이 교재에서 만드는 환경은 이 다섯 가지 문제를 차례로 막습니다. 핵심은 두 문장입니다. **한 번 한 말은 규칙이 됩니다. 요청 하나는 change 하나가 되고, 그 요청의 결과물은 모두 그 change 폴더에 남습니다.** 규칙은 메모리와 스킬에 두고, 요청 · 계획 · 스펙 · 설계 · 기록 · 영상 링크는 저장소의 `openspec/changes/<이름>/`에 둡니다. 시트와 대시보드는 그 폴더를 비추는 거울일 뿐입니다.

도구 사용법보다 **일하는 방식**을 다룹니다. 그래서 장마다 "무엇을 만드는가"와 함께 "왜 그렇게 하는가"를 적었습니다. 까닭을 알면 여러분 회사의 도구와 저장소에 맞게 바꿔 쓸 수 있습니다.

## 한눈에 보기

<figure class="dp-fig" style="margin:1.4em 0 1.8em">
<div style="overflow-x:auto">
<svg viewBox="0 0 540 812" role="img" aria-labelledby="dp-ov-t dp-ov-d" style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto">
<title id="dp-ov-t">요청 하나 = change 하나로 도는 유엔진 AI 개발 자동화 환경</title>
<desc id="dp-ov-d">채팅 · 녹화나 대시보드 「새 요청」으로 받은 요청은 저장소의 change 하나가 됩니다. 곧바로 구현하거나, 고른 경우에만 계획 검토에서 세 문서를 역할마다 승인받은 뒤 구현합니다. 작업 트리에서 구현하고 시험 · 회귀, 스펙 delta · design.md, 독립 검토, 결정 · 다듬기 · 영상 두 편을 거쳐 검수 요청을 올리면 change 보드에서 「검수 대기」가 됩니다. PO가 Accept 하면 archive · 병합으로 「종료」되고, 결과는 요청한 그 change 카드로 돌아갑니다. change 보드의 수집기는 이 모든 단계를 1분마다 비춥니다.</desc>
<style>
.dp-b{fill:var(--panel);stroke:var(--line);stroke-width:1.5}
.dp-a{fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5}
.dp-p{fill:var(--purple-soft);stroke:var(--purple);stroke-width:1.5}
.dp-t{fill:var(--fg);font-size:15.5px;font-weight:700}
.dp-s{fill:var(--dim);font-size:13px}
.dp-c{fill:var(--mute);font-size:12.5px;font-weight:600}
.dp-l{stroke:var(--mute);stroke-width:1.6;fill:none}
.dp-m{fill:var(--mute)}
.dp-n{fill:var(--accent)}
.dp-nt{fill:#fff;font-size:11.5px;font-weight:700}
.dp-g{fill:none;stroke:var(--purple);stroke-width:1.6;stroke-dasharray:5 4}
.dp-gt{fill:var(--purple);font-size:12.5px;font-weight:700}
</style>
<defs><marker id="dp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dp-m"/></marker></defs>
<text x="265" y="11" text-anchor="middle" class="dp-c">요청이 들어오는 곳</text>
<rect x="50" y="26" width="205" height="58" rx="10" class="dp-b"/>
<text x="152" y="50" text-anchor="middle" class="dp-t">채팅 · 화면 녹화</text>
<text x="152" y="69" text-anchor="middle" class="dp-s">지시 · 말로 한 지적</text>
<rect x="275" y="26" width="205" height="58" rx="10" class="dp-b"/>
<text x="377" y="50" text-anchor="middle" class="dp-t">대시보드 「새 요청」</text>
<text x="377" y="69" text-anchor="middle" class="dp-s">글 · 음성 · 첨부</text>
<rect x="211" y="17" width="40" height="18" rx="9" class="dp-n"/><text x="231" y="30" text-anchor="middle" class="dp-nt">14장</text>
<rect x="436" y="17" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="30" text-anchor="middle" class="dp-nt">12장</text>
<path d="M152 84V105M377 84V105" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="108" width="430" height="56" rx="10" class="dp-a"/>
<text x="265" y="131" text-anchor="middle" class="dp-t">요청 하나 = change 하나</text>
<text x="265" y="151" text-anchor="middle" class="dp-s">작업 트리 · 브랜치 · proposal.md 「요청」 절을 한 번에</text>
<rect x="436" y="99" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="112" text-anchor="middle" class="dp-nt">3장</text>
<path d="M160 164V267" class="dp-l" marker-end="url(#dp-arr)"/>
<text x="170" y="222" class="dp-c">곧바로 구현(기본)</text>
<path d="M377 164V185" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="275" y="188" width="205" height="56" rx="10" class="dp-p"/>
<text x="377" y="211" text-anchor="middle" class="dp-t">계획 검토(고를 때만)</text>
<text x="377" y="231" text-anchor="middle" class="dp-s">세 문서를 역할마다 승인</text>
<rect x="436" y="179" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="192" text-anchor="middle" class="dp-nt">12장</text>
<path d="M377 244V267" class="dp-l" marker-end="url(#dp-arr)"/>
<text x="387" y="261" class="dp-c">세 승인 뒤</text>
<rect x="50" y="270" width="430" height="54" rx="10" class="dp-b"/>
<text x="265" y="293" text-anchor="middle" class="dp-t">작업 트리에서 구현합니다</text>
<text x="265" y="312" text-anchor="middle" class="dp-s">주 세션이 지휘 · 갈래마다 에이전트와 브리프</text>
<rect x="436" y="261" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="274" text-anchor="middle" class="dp-nt">4장</text>
<path d="M265 324V338M155 338H380" class="dp-l"/>
<path d="M155 338V349M380 338V349" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="352" width="210" height="50" rx="10" class="dp-b"/>
<text x="155" y="374" text-anchor="middle" class="dp-t">시험 · 회귀</text>
<text x="155" y="392" text-anchor="middle" class="dp-s">단위 · 통합 · Playwright</text>
<rect x="216" y="343" width="40" height="18" rx="9" class="dp-n"/><text x="236" y="356" text-anchor="middle" class="dp-nt">5장</text>
<rect x="280" y="352" width="200" height="50" rx="10" class="dp-b"/>
<text x="380" y="374" text-anchor="middle" class="dp-t">스펙 delta · design.md</text>
<text x="380" y="392" text-anchor="middle" class="dp-s">ADR · Mermaid 그림</text>
<rect x="436" y="343" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="356" text-anchor="middle" class="dp-nt">6장</text>
<path d="M155 402V416M380 402V416M155 416H380" class="dp-l"/>
<path d="M265 416V427" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="430" width="430" height="50" rx="10" class="dp-b"/>
<text x="265" y="452" text-anchor="middle" class="dp-t">독립 검토 → 고침 → 확인 검토</text>
<text x="265" y="470" text-anchor="middle" class="dp-s">새 문맥의 에이전트에게 결론 대신 diff를 줍니다</text>
<rect x="436" y="421" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="434" text-anchor="middle" class="dp-nt">7장</text>
<path d="M265 480V494M117 494H413" class="dp-l"/>
<path d="M117 494V505M265 494V505M413 494V505" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="508" width="134" height="58" rx="10" class="dp-b"/>
<text x="117" y="532" text-anchor="middle" class="dp-t">결정 기록</text>
<text x="117" y="551" text-anchor="middle" class="dp-s">design · record</text>
<rect x="198" y="508" width="134" height="58" rx="10" class="dp-b"/>
<text x="265" y="532" text-anchor="middle" class="dp-t">한국어 다듬기</text>
<text x="265" y="551" text-anchor="middle" class="dp-s">별도 모델로 윤문</text>
<rect x="346" y="508" width="134" height="58" rx="10" class="dp-b"/>
<text x="413" y="532" text-anchor="middle" class="dp-t">영상 두 편</text>
<text x="413" y="551" text-anchor="middle" class="dp-s">구현 설명 · 데모</text>
<rect x="140" y="499" width="40" height="18" rx="9" class="dp-n"/><text x="160" y="512" text-anchor="middle" class="dp-nt">8장</text>
<rect x="288" y="499" width="40" height="18" rx="9" class="dp-n"/><text x="308" y="512" text-anchor="middle" class="dp-nt">9장</text>
<rect x="436" y="499" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="512" text-anchor="middle" class="dp-nt">10장</text>
<path d="M117 566V580M265 566V580M413 566V580M117 580H413" class="dp-l"/>
<path d="M265 580V591" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="594" width="430" height="50" rx="10" class="dp-a"/>
<text x="265" y="616" text-anchor="middle" class="dp-t">검수 요청 → 「검수 대기」</text>
<text x="265" y="634" text-anchor="middle" class="dp-s">PR을 열거나, PR이 없으면 record.md에 검수 요청 한 줄</text>
<rect x="436" y="585" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="598" text-anchor="middle" class="dp-nt">13장</text>
<path d="M265 644V667" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="670" width="430" height="54" rx="10" class="dp-b"/>
<text x="265" y="693" text-anchor="middle" class="dp-t">Accept(PO) → archive · 병합 → 「종료」</text>
<text x="265" y="712" text-anchor="middle" class="dp-s">스펙이 메인에 합쳐지고, 이어서 마케팅</text>
<rect x="436" y="661" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="674" text-anchor="middle" class="dp-nt">13장</text>
<path d="M265 724V747" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="750" width="430" height="50" rx="10" class="dp-a"/>
<text x="265" y="772" text-anchor="middle" class="dp-t">결과가 그 change 카드로 돌아갑니다</text>
<text x="265" y="790" text-anchor="middle" class="dp-s">요청 · 문서 · PR · 영상이 한 폴더, 한 카드에</text>
<rect x="436" y="741" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="754" text-anchor="middle" class="dp-nt">11장</text>
<path d="M480 775H514V55H483" class="dp-l" marker-end="url(#dp-arr)"/>
<text x="528" y="415" text-anchor="middle" transform="rotate(90 528 415)" class="dp-c">결과는 요청한 카드로</text>
<path d="M44 108H34V800H44" class="dp-g"/>
<text x="20" y="454" text-anchor="middle" transform="rotate(-90 20 454)" class="dp-gt">11장 · change 보드 — 수집기가 1분마다 단계를 비춥니다</text>
</svg>
</div>
<figcaption>요청이 change가 되어 결과가 그 change 카드로 돌아오기까지의 흐름입니다. 상자의 파란 꼬리표는 그 단계를 다루는 장을 나타냅니다.</figcaption>
</figure>

그림을 말로 풀면 이렇습니다.

1. 요청은 두 곳으로 들어옵니다. 주 세션(사람과 대화하는 Claude Code)에 보내는 채팅 · 화면 녹화, 그리고 동료 누구나 쓰는 change 보드 대시보드의 「새 요청」입니다.
2. 요청 하나는 저장소의 **OpenSpec change** 하나가 됩니다. 도구 하나(`new-change.sh`)가 작업 트리와 브랜치를 만들고, `openspec/changes/<이름>/proposal.md` 맨 앞 「요청」 절에 받은 말을 그대로 넣습니다. 요청 번호를 따로 두지 않습니다. change가 곧 요청입니다.
3. 기본은 **곧바로 구현**입니다. 요청한 사람이 「스펙 · 설계를 먼저 검토하고 구현」을 골랐을 때만 **계획 검토**를 거칩니다. 이때는 proposal · spec · design을 먼저 쓰고, 각 문서를 맡은 역할(PO · 비즈니스 · 아키텍트)의 승인이 모두 모인 뒤 구현합니다.
4. 구현은 작업 트리에서 하고, 시험 · 회귀 · 스펙 delta · design.md(ADR) · 독립 검토 · 결정 기록 · 영상 두 편을 거칩니다. 모두 그 change 폴더나 그 브랜치에 남습니다.
5. 일을 마치면 **검수 요청**을 올립니다. change 보드에서 「검수 대기」가 되고, PO는 이 단계에서만 **Accept**를 누를 수 있습니다. Accept하면 수집기가 archive(스펙 반영) · 병합을 마치고 「종료」로 옮깁니다.
6. change 보드의 수집기는 이 모든 단계를 1분마다 읽어 구글 시트에 비추고, 대시보드는 그 시트를 보여 줍니다. 요청한 사람은 처음 보낸 그 카드에서 결과를 봅니다.

## 실제로 이렇게 돌아갔습니다

2026년 12월 5~6일, 유엔진은 11월에 쓰던 「작업 보드 + 구글 시트」 방식(17장)을 이 방식으로 바꿨습니다. 바꾸는 일 자체도 change 두 개로 진행했습니다.

| change | 들어온 것 | 만든 것 | 시험 |
|---|---|---|---|
| change 보드 거울 | 채팅 지시(흩어진 작업 트리를 한곳에서 보기) | 수집기(1분마다) · 새 시트 거울 · 새 대시보드 · 검수 단추 | 수집기 단위 시험 · 대시보드 화면 시험 |
| 대시보드 새 요청 | 채팅 지시(대시보드에서 요청 넣기 · 스펙과 설계를 먼저 볼지 고르기 · 문서마다 역할 승인) | 「새 요청」 서랍 · 「계획 검토」 단계 · 「역할」 탭 · 문서 승인 · 「Accept는 검수 대기에서만」 | 수집기 138/138 · 화면 21/21 · `openspec validate --strict` · Mermaid 4/4 |

두 change 모두 구현 설명 영상과 데모 영상을 두 편씩 남겨 record.md에 링크를 적었고, archive(스펙 반영) 커밋을 거쳐 main에 병합했습니다. 보드를 쓰기 시작한 첫날, 반쯤 완성된 브랜치에서 Accept가 눌리는 일이 있었습니다. 그 일이 「Accept는 검수 대기에서만」 규칙과 검수 요청 줄을 만든 계기입니다(13장). 그 뒤의 작은 change(병합 실패 카드에 까닭 보이기)는 검수 요청 줄 → archive → 병합 순서를 그대로 따랐습니다.

## AX School의 다른 교재와의 관계

| 순서 | 교재 | 다루는 것 |
|---|---|---|
| 1 | [디자인 → MVP → 실제 구현](../ai-planning/index.html) | 화면 시안과 MVP를 Claude Code에 넘겨 앱 하나를 만듭니다 |
| 2 | [Claude Code × Spec Kit 핸즈온](../speckit-handson/index.html) | 사양 문서를 먼저 쓰고 그 문서에 따라 구현합니다 |
| 3 | [Claude Code × AI-DLC 핸즈온](../aidlc-handson/index.html) | 팀 규칙과 승인 게이트를 갖춘 개발 수명주기로 넓힙니다 |
| 4 | **AI 개발 자동화 환경 (이 교재)** | 이미 운영 중인 제품에 매일 여러 기능을 내보내는 팀의 작업 방식을 갖춥니다 |

앞의 세 교재가 "앱 하나를 어떻게 만드는가"를 다룬다면, 이 교재는 "운영 중인 제품을 매일 고치면서도 요청 · 기록 · 시험 · 설명이 빠지지 않게 하려면 무엇을 갖춰야 하는가"를 다룹니다. Spec Kit 교재가 사양을 **먼저** 쓰는 방식을 다룬다면, 이 교재는 기본적으로 **구현 뒤에** 스펙과 설계를 쓰고, 사람이 고를 때만 먼저 씁니다.

## 장 목록

| 장 | 하는 일 | 마치면 갖게 되는 것 |
|---|---|---|
| [1. CLAUDE.md와 메모리](instructions.html) | 한 번 한 지시를 계속 지키게 합니다 | 지시 파일 · 메모리 색인 · 규칙 메모 |
| [2. 첫 스킬](first-skill.html) | 되풀이하는 절차를 스킬 하나로 만듭니다 | `SKILL.md` + 스크립트 |
| [3. 요청을 change로](request-change.html) | 요청 하나를 OpenSpec change 하나로 받습니다 | `new-change.sh` · proposal 「요청」 절 |
| [4. 작업 트리와 병렬 에이전트](worktrees.html) | change마다 작업 트리를 두고 브리프로 일을 나눠 맡깁니다 | 브리프 견본 · 포트 규칙 |
| [5. 시험과 회귀](tests.html) | 단위 · 통합 · Playwright, 사례 JSON, 시험 카탈로그 | `F-XX-NN` 회귀 묶음 |
| [6. 스펙 delta · design.md · archive](spec.html) | 구현한 동작과 설계를 change 폴더에 쓰고, archive로 메인 스펙에 합칩니다 | 스펙 delta · ADR · Mermaid 그림 |
| [7. 병합 전 독립 검토](review.html) | 새 문맥의 에이전트에게 diff를 보여 줍니다 | 검토 · 확인 검토 프롬프트 |
| [8. 결정 기록](decisions.html) | 누가 무엇을 왜 정했는지 알맞은 자리에 남깁니다 | design.md 「결정」 · record.md · 결정 일지 |
| [9. 한국어 다듬기](polish.html) | 별도 모델로 윤문하고 기계로 대조합니다 | 윤문 지시 · 대조 스크립트 |
| [10. 영상 자동화](videos.html) | 기능마다 구현 설명 · 데모 영상 두 편을 만듭니다 | 대본 · 녹화 스크립트 · record.md 영상 표 |
| [11. change 보드](change-board.html) | 열린 change를 1분마다 모아 시트와 대시보드에 비춥니다 | 수집기 · 단계 일곱 개 · 시트 탭 다섯 개 |
| [12. 새 요청 · 계획 검토 · 역할 승인](plan-review.html) | 대시보드에서 요청을 받고, 고른 요청은 문서 승인 뒤 구현합니다 | propose · approve · 「역할」 탭 |
| [13. 검수 · Accept · 병합 · archive](accept.html) | 검수 요청부터 Accept, 병합, 스펙 반영, 마케팅까지 | `review-request.sh` · accept 상태 기계 |
| [14. 녹화 한 편에서 운영까지](recording-loop.html) | 녹화 한 편을 change로 받아 고치고 검수로 넘깁니다 | 지휘자 스킬 |
| [15. 기능 한 묶음으로 끝내기](feature-bundle.html) | 아홉 칸을 정하고 빈칸을 스크립트로 확인합니다 | `ship.json` + change 폴더 점검 |
| [16. 프롬프트 모음](prompts.html) | 이 환경을 만든 지시와 다시 쓸 수 있는 견본 | 복사해 쓰는 프롬프트 |
| [17. 옛 방식에서 옮기기](work-board.html) | 작업 보드 · 시트에서 change 모델로 옮겨 온 길 | 바뀐 것 대응표 |

1~2장은 혼자서 오늘 바로 해 볼 수 있습니다. 3~7장은 저장소와 시험 환경이 있어야 하고, 8~10장은 팀이 함께 볼 기록을 만듭니다. 11~15장은 앞에서 만든 것을 change 보드로 묶어 여러 사람이 함께 쓰게 합니다.

## 누가 어디부터 보면 좋은가

| 독자 | 시작할 곳 | 까닭 |
|---|---|---|
| 처음 보는 사람 | [1장](instructions.html)부터 순서대로 | 앞 장의 결과물을 뒤 장에서 씁니다 |
| 개발 리더 | [3장](request-change.html) → [4장](worktrees.html) → [6장](spec.html) → [13장](accept.html) | 요청이 코드 · 스펙 · 병합까지 이어지는 길과 품질을 지키는 장치를 다룹니다 |
| 기획자 · PO | [11장](change-board.html) → [12장](plan-review.html) → [13장](accept.html) | 요청을 넣고, 문서를 승인하고, 결과를 검수하는 화면을 다룹니다 |
| 아키텍트 | [6장](spec.html) → [8장](decisions.html) → [12장](plan-review.html) | design.md(ADR)를 쓰고 승인하는 자리를 다룹니다 |
| 11월 판을 읽은 사람 | [17장](work-board.html) → [3장](request-change.html) → [11장](change-board.html) | 무엇이 무엇으로 바뀌었는지부터 봅니다 |

## 준비물

| 구분 | 준비할 것 | 쓰는 장 |
|---|---|---|
| 에이전트 | 로그인된 Claude Code, Git, GitHub CLI(`gh`) | 전체 |
| 스펙 | OpenSpec CLI(`npm install -g @fission-ai/openspec`, 이 교재는 1.3.1) | 3 · 6 · 13 |
| 시험 | Node.js 20 이상, Playwright, 시험용 데이터베이스(Docker) | 5 |
| 윤문 | Claude가 아닌 모델을 호출할 수 있는 CLI 하나(유엔진은 Codex CLI) | 9 |
| 영상 | ffmpeg, Playwright, 음성 합성(TTS) 서비스 키, 유튜브 채널 | 10 |
| 받아쓰기 | Python 3, 로컬 `openai-whisper` | 12 · 14 |
| change 보드 | 늘 켜 두는 맥 한 대(launchd) 또는 cron, Google 계정, Google Cloud OAuth 클라이언트(데스크톱 앱 · 웹 앱), 구글 드라이브(첨부) | 11~13 |

예로 든 저장소는 실습용으로 지어낸 노트 앱 `example-org/notes-app`(원격 없음)입니다. 3장부터 이 저장소에서 명령을 실제로 돌린 출력을 그대로 실었습니다. 사람 이름(하윤 · 민서 · 도현)과 회사도 지어낸 것입니다. 여러분의 저장소가 Java나 Python을 사용해도 장마다 하는 일은 같습니다. 명령만 바꾸면 됩니다.

## 이 교재의 약속

장마다 반복해서 나오는 다섯 가지 원칙입니다.

- **실제로 돌린 것만 보여 줍니다.** 명령의 출력은 실습 저장소에서 실제로 실행한 결과이고, 영상은 시험이 실제 앱에서 실행될 때 찍습니다. 지어낸 화면은 실습을 따라 하는 사람을 막히게 합니다.
- **원본은 저장소에 둡니다.** 요청 · 스펙 · 설계 · 기록은 change 폴더에 두고, 시트와 대시보드는 그것을 비출 뿐입니다. 사람이 시트를 고쳐 상태를 바꾸지 않습니다.
- **사람에게만 묻습니다.** 묻는 것은 로그인, 승인(Accept · 운영 DB · 릴리스 · 공개 범위 · 실제 메일 · 결제), 사업 결정뿐입니다. 나머지는 합리적으로 정해 「맡긴 판단」으로 기록하고 진행합니다.
- **공용 자원은 건드리지 않습니다.** 다른 사람이 쓰는 서버를 다시 시작하지 않고, 공용 체크아웃에서 커밋하지 않으며, 시험은 자기 포트와 자기 데이터로 돌립니다.
- **비밀값과 개인정보는 남기지 않습니다.** 키는 `.env`에서 환경변수로만 넘기고, change 폴더 · 시트 · 영상에 메일 주소 · 전화번호 · 고객 이름을 쓰지 않습니다. change 폴더는 공개 저장소에도 커밋되기 때문입니다.

!!! note "경로와 이름"
    이 교재의 경로는 `~/work/notes-app`, `~/.claude/tools/change/`처럼 일반적인 형태로 적었습니다. 계정 · 주소 · 시트 ID 같은 값은 여러분 환경의 값으로 바꿔 쓰세요. 유엔진의 도구(`new-change.sh` · `review-request.sh` · 수집기)는 공개하지 않았습니다. 장마다 동작을 표와 핵심 코드로 적어 두었으니, 그것을 사양으로 주고 Claude Code에게 만들게 하면 됩니다.

먼저 [1장](instructions.html)에서 Claude Code가 지시를 기억하게 만듭니다.

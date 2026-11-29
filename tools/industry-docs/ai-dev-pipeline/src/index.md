# 시작하기

> 유엔진이 Claude Code로 제품을 만들어 운영에 반영하는 개발 자동화 환경을 처음부터 따라 만듭니다. 지시 파일 하나에서 시작해 스킬, 작업 트리와 병렬 에이전트, 시험과 회귀, OpenSpec 스펙, 독립 검토, 결정 기록, 구현 설명·데모 영상, 작업 보드와 구글 시트를 차례로 더하고, 마지막에는 시트 한 행이나 화면 녹화 한 편으로 시작한 일이 운영 반영과 결과 보고까지 이어지도록 하나의 순환 과정으로 묶습니다.

## 무엇을 · 왜

AI 에이전트에게 코드를 맡기면 구현은 빨라집니다. 그런데 몇 주가 지나면 다른 문제가 보입니다.

| 겪는 일 | 까닭 |
|---|---|
| 같은 지시를 회차마다 다시 말합니다 | 한 번 한 말이 다음 대화로 이어지지 않습니다 |
| 고친 결함이 다시 나타납니다 | 고칠 때 시험을 함께 남기지 않습니다 |
| 무엇을 왜 그렇게 정했는지 아무도 모릅니다 | 결정이 대화 속에만 있습니다 |
| 만든 사람 말고는 무엇이 바뀌었는지 모릅니다 | 설명이 PR 본문에만 있거나 아예 없습니다 |
| 요청이 채팅·메신저·회의에 흩어집니다 | 요청과 결과를 한곳에서 볼 수 없습니다 |

이 교재에서 만드는 환경은 이 다섯 가지 문제를 차례로 막습니다. 핵심은 한 문장입니다. **한 번 한 말은 규칙이 되고, 결과물은 정해진 자리에 남게 합니다.** 규칙은 메모리와 스킬이 되고, 결과물은 시험 카탈로그·스펙·결정 기록·영상·요청 시트에 남습니다.

도구 사용법보다 **일하는 방식**을 다룹니다. 그래서 장마다 "무엇을 만드는가"와 함께 "왜 그렇게 하는가"를 적었습니다. 이유를 알면 여러분 회사의 도구와 저장소에 맞게 바꿔 쓸 수 있습니다.

## 한눈에 보기

<figure class="dp-fig" style="margin:1.4em 0 1.8em">
<div style="overflow-x:auto">
<svg viewBox="0 0 540 750" role="img" aria-labelledby="dp-ov-t dp-ov-d" style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto">
<title id="dp-ov-t">유엔진 AI 개발 자동화 환경의 순환 과정</title>
<desc id="dp-ov-d">녹화·채팅·시트로 받은 요청이 작업 보드의 임무가 되고, 주 세션이 계획하면 작업 트리마다 에이전트가 구현합니다. 시험·회귀, 스펙·증거, 독립 검토를 거쳐 병합·운영을 확인하고, 결정 기록·한국어 다듬기·영상 두 편을 마치면 결과가 요청이 담긴 시트 행으로 돌아갑니다.</desc>
<style>
.dp-b{fill:var(--panel);stroke:var(--line);stroke-width:1.5}
.dp-a{fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5}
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
<text x="265" y="16" text-anchor="middle" class="dp-c">요청이 들어오는 곳</text>
<rect x="50" y="26" width="134" height="58" rx="10" class="dp-b"/>
<text x="117" y="50" text-anchor="middle" class="dp-t">화면 녹화 · 사진</text>
<text x="117" y="69" text-anchor="middle" class="dp-s">말로 한 지적</text>
<rect x="198" y="26" width="134" height="58" rx="10" class="dp-b"/>
<text x="265" y="50" text-anchor="middle" class="dp-t">채팅</text>
<text x="265" y="69" text-anchor="middle" class="dp-s">한 줄 지시</text>
<rect x="346" y="26" width="134" height="58" rx="10" class="dp-b"/>
<text x="413" y="50" text-anchor="middle" class="dp-t">구글 시트 · 폼</text>
<text x="413" y="69" text-anchor="middle" class="dp-s">요청 · 피드백</text>
<rect x="140" y="17" width="40" height="18" rx="9" class="dp-n"/><text x="160" y="30" text-anchor="middle" class="dp-nt">11장</text>
<rect x="436" y="17" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="30" text-anchor="middle" class="dp-nt">10장</text>
<path d="M117 84V107M265 84V107M413 84V107" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="110" width="430" height="50" rx="10" class="dp-b"/>
<text x="265" y="132" text-anchor="middle" class="dp-t">작업 보드에 임무로 올립니다</text>
<text x="265" y="150" text-anchor="middle" class="dp-s">훅이 메시지 · PR · 영상을 자동으로 모읍니다</text>
<rect x="436" y="101" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="114" text-anchor="middle" class="dp-nt">10장</text>
<path d="M265 160V183" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="186" width="430" height="54" rx="10" class="dp-a"/>
<text x="265" y="209" text-anchor="middle" class="dp-t">주 세션이 계획하고 지휘합니다</text>
<text x="265" y="228" text-anchor="middle" class="dp-s">CLAUDE.md · 메모리 · 스킬을 읽고 시작</text>
<rect x="428" y="177" width="48" height="18" rx="9" class="dp-n"/><text x="452" y="190" text-anchor="middle" class="dp-nt">1·2장</text>
<path d="M265 240L119 267M265 240V267M265 240L411 267" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="270" width="134" height="50" rx="10" class="dp-b"/>
<text x="117" y="292" text-anchor="middle" class="dp-t">작업 트리 A</text>
<text x="117" y="310" text-anchor="middle" class="dp-s">에이전트 · 브리프</text>
<rect x="198" y="270" width="134" height="50" rx="10" class="dp-b"/>
<text x="265" y="292" text-anchor="middle" class="dp-t">작업 트리 B</text>
<text x="265" y="310" text-anchor="middle" class="dp-s">에이전트 · 브리프</text>
<rect x="346" y="270" width="134" height="50" rx="10" class="dp-b"/>
<text x="413" y="292" text-anchor="middle" class="dp-t">작업 트리 C</text>
<text x="413" y="310" text-anchor="middle" class="dp-s">에이전트 · 브리프</text>
<rect x="436" y="261" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="274" text-anchor="middle" class="dp-nt">3장</text>
<path d="M117 320V334M265 320V334M413 320V334M117 334H413" class="dp-l"/>
<path d="M155 334V349" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="352" width="210" height="50" rx="10" class="dp-b"/>
<text x="155" y="374" text-anchor="middle" class="dp-t">시험 · 회귀</text>
<text x="155" y="392" text-anchor="middle" class="dp-s">단위 · 통합 · Playwright</text>
<rect x="216" y="343" width="40" height="18" rx="9" class="dp-n"/><text x="236" y="356" text-anchor="middle" class="dp-nt">4장</text>
<path d="M260 377H277" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="280" y="352" width="200" height="50" rx="10" class="dp-b"/>
<text x="380" y="374" text-anchor="middle" class="dp-t">스펙 · 증거</text>
<text x="380" y="392" text-anchor="middle" class="dp-s">OpenSpec · e2e/results</text>
<rect x="436" y="343" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="356" text-anchor="middle" class="dp-nt">5장</text>
<path d="M380 402V427" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="430" width="430" height="50" rx="10" class="dp-b"/>
<text x="265" y="452" text-anchor="middle" class="dp-t">독립 검토 → 고침 → 확인 검토</text>
<text x="265" y="470" text-anchor="middle" class="dp-s">새 문맥의 에이전트에게 결론 대신 diff를 줍니다</text>
<rect x="436" y="421" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="434" text-anchor="middle" class="dp-nt">6장</text>
<path d="M265 480V505" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="508" width="430" height="50" rx="10" class="dp-b"/>
<text x="265" y="530" text-anchor="middle" class="dp-t">병합 · CI · 운영 확인</text>
<text x="265" y="548" text-anchor="middle" class="dp-s">운영 SQL · 릴리스는 사람이 승인합니다</text>
<rect x="436" y="499" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="512" text-anchor="middle" class="dp-nt">11장</text>
<path d="M265 558V572M117 572H413" class="dp-l"/>
<path d="M117 572V585M265 572V585M413 572V585" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="588" width="134" height="58" rx="10" class="dp-b"/>
<text x="117" y="612" text-anchor="middle" class="dp-t">결정 기록</text>
<text x="117" y="631" text-anchor="middle" class="dp-s">사용자 말 그대로</text>
<rect x="198" y="588" width="134" height="58" rx="10" class="dp-b"/>
<text x="265" y="612" text-anchor="middle" class="dp-t">한국어 다듬기</text>
<text x="265" y="631" text-anchor="middle" class="dp-s">별도 모델로 윤문</text>
<rect x="346" y="588" width="134" height="58" rx="10" class="dp-b"/>
<text x="413" y="612" text-anchor="middle" class="dp-t">영상 두 편</text>
<text x="413" y="631" text-anchor="middle" class="dp-s">구현 설명 · 데모</text>
<rect x="140" y="579" width="40" height="18" rx="9" class="dp-n"/><text x="160" y="592" text-anchor="middle" class="dp-nt">7장</text>
<rect x="288" y="579" width="40" height="18" rx="9" class="dp-n"/><text x="308" y="592" text-anchor="middle" class="dp-nt">8장</text>
<rect x="436" y="579" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="592" text-anchor="middle" class="dp-nt">9장</text>
<path d="M117 646V660M265 646V660M413 646V660M117 660H413" class="dp-l"/>
<path d="M265 660V681" class="dp-l" marker-end="url(#dp-arr)"/>
<rect x="50" y="684" width="430" height="50" rx="10" class="dp-a"/>
<text x="265" y="706" text-anchor="middle" class="dp-t">유튜브 · 요청 시트 행에 링크</text>
<text x="265" y="724" text-anchor="middle" class="dp-s">PR · 커밋 · 스펙 · 영상이 해당 요청 행으로 돌아갑니다</text>
<rect x="436" y="675" width="40" height="18" rx="9" class="dp-n"/><text x="456" y="688" text-anchor="middle" class="dp-nt">10장</text>
<path d="M480 709H514V55H483" class="dp-l" marker-end="url(#dp-arr)"/>
<text x="528" y="390" text-anchor="middle" transform="rotate(90 528 390)" class="dp-c">결과는 요청한 곳으로</text>
<path d="M44 186H34V734H44" class="dp-g"/>
<text x="20" y="460" text-anchor="middle" transform="rotate(-90 20 460)" class="dp-gt">12장 · 기능 한 묶음 — 빈칸은 스크립트로 확인</text>
</svg>
</div>
<figcaption>요청이 들어온 곳으로 결과가 돌아오기까지의 흐름입니다. 상자의 파란 꼬리표는 그 단계를 다루는 장을 나타냅니다.</figcaption>
</figure>

그림을 말로 풀면 이렇습니다.

1. 요청은 세 곳으로 들어옵니다. 채팅의 한 줄 지시, 화면을 녹화하며 말로 한 지적, 여러 사람이 함께 쓰는 구글 시트의 요청 행입니다.
2. 요청은 모두 작업 보드의 **임무**(`M-MMDD-NN`) 하나가 됩니다. Claude Code 훅이 메시지·PR·푸시를 자동으로 기록합니다.
3. **주 세션**(사람과 대화하는 Claude Code)이 계획을 세우고, 겹치지 않는 갈래마다 **작업 트리**를 만들어 에이전트에게 맡깁니다.
4. 결과는 시험·회귀, 스펙·증거, 독립 검토를 거쳐 병합되고 운영에 반영됩니다.
5. 무엇을 왜 정했는지는 결정 기록에, 어떻게 만들었는지는 구현 설명 영상에, 어떻게 쓰는지는 데모 영상에 남깁니다. 한국어 글은 별도 모델로 다듬습니다.
6. 마지막으로 PR·커밋·스펙·영상 링크가 요청을 적은 시트 행으로 돌아갑니다.

## 실제로 이렇게 돌아갔습니다

2026년 11월 29일 하루 동안 이 환경에 들어온 것은 운영 화면 사진 한 장, 휴대폰 화면 녹화 두 편, 채팅 지시 몇 줄이었습니다. 그날 공개 저장소 [uengine-oss/process-gpt-lite](https://github.com/uengine-oss/process-gpt-lite)에 PR 여섯 개가 병합되어 운영에 반영됐고, 결정 여섯 건이 결정 기록에 남았습니다.

| PR | 들어온 것 | 고친 것 | 시험 |
|---|---|---|---|
| [#141](https://github.com/uengine-oss/process-gpt-lite/pull/141) | 운영 화면 사진 한 장 | 서버 브라우저가 페이지에 나오지 않을 문구를 기다리지 않습니다 | 단위 13/13 |
| [#142](https://github.com/uengine-oss/process-gpt-lite/pull/142) | 채팅 지시(두 제품의 동작을 맞추기) | 에이전트의 질문에 답하면 멈춘 자리부터 이어 갑니다 | 단위 11 · 통합 11 · 화면 1 |
| [#143](https://github.com/uengine-oss/process-gpt-lite/pull/143) | 같은 지시 | 다른 제품의 채팅에서 호출한 브라우저 작업 | 단위 27 · 통합 18 · E2E 8 |
| [#144](https://github.com/uengine-oss/process-gpt-lite/pull/144) | 휴대폰 녹화 | 에이전트가 만든 파일을 브라우저 작업에 넘깁니다 | 단위·통합 63 + 실제 브라우저 1 |
| [#145](https://github.com/uengine-oss/process-gpt-lite/pull/145) | 채팅 지시("동작하는 영상까지") | 누르면 파일 칸을 만드는 업로드 단추 | 15/15 + 실제 사이트에서 43초 |
| [#146](https://github.com/uengine-oss/process-gpt-lite/pull/146) | 휴대폰 녹화 | 답변이 계획에만 들어가고 작업이 멈추던 문제 | 고치기 전 실패 · 고친 뒤 통과 |

같은 날 요청 시트에는 「영상 만들기」·「설명 영상 만들기」 체크 항목, 피드백 칸, 구글 폼 입력이 더해졌습니다(10장). 이 교재의 예는 대부분 이날의 작업에서 가져왔습니다.

## AX School의 다른 교재와의 관계

| 순서 | 교재 | 다루는 것 |
|---|---|---|
| 1 | [디자인 → MVP → 실제 구현](../ai-planning/index.html) | 화면 시안과 MVP를 Claude Code에 넘겨 앱 하나를 만듭니다 |
| 2 | [Claude Code × Spec Kit 핸즈온](../speckit-handson/index.html) | 사양 문서를 먼저 쓰고 그 문서에 따라 구현합니다 |
| 3 | [Claude Code × AI-DLC 핸즈온](../aidlc-handson/index.html) | 팀 규칙과 승인 게이트를 갖춘 개발 수명주기로 넓힙니다 |
| 4 | **AI 개발 자동화 환경 (이 교재)** | 이미 운영 중인 제품에 매일 여러 기능을 내보내는 팀의 작업 방식을 갖춥니다 |

앞의 세 교재가 "앱 하나를 어떻게 만드는가"를 다룬다면, 이 교재는 "운영 중인 제품을 매일 고치면서도 기록·시험·설명이 빠지지 않게 하려면 무엇을 갖춰야 하는가"를 다룹니다.

## 장 목록

| 장 | 하는 일 | 마치면 갖게 되는 것 |
|---|---|---|
| [1. CLAUDE.md와 메모리](instructions.html) | 한 번 한 지시를 계속 지키게 합니다 | 지시 파일 · 메모리 색인 · 규칙 메모 |
| [2. 첫 스킬](first-skill.html) | 되풀이하는 절차를 스킬 하나로 만듭니다 | `SKILL.md` + 스크립트 |
| [3. 작업 트리와 병렬 에이전트](worktrees.html) | 갈래마다 작업 트리를 만들고 브리프로 작업을 맡깁니다 | 브리프 견본 · 포트 규칙 |
| [4. 시험과 회귀](tests.html) | 단위 · 통합 · Playwright, 사례 JSON, 시험 카탈로그 | `F-XX-NN` 회귀 묶음 |
| [5. OpenSpec 스펙과 증거](spec.html) | 관찰할 수 있는 동작을 한국어 요구사항 · 시나리오로 적습니다 | `spec.md` + `e2e/results/` |
| [6. 병합 전 독립 검토](review.html) | 새 문맥의 에이전트에게 diff를 보여 줍니다 | 검토 · 확인 검토 프롬프트 |
| [7. 결정 기록](decisions.html) | 누가 무엇을 왜 정했는지 남깁니다 | `docs/decisions/YYYY-MM.md` |
| [8. 한국어 다듬기](polish.html) | 별도 모델로 윤문하고 기계로 대조합니다 | 윤문 지시 · 대조 스크립트 |
| [9. 영상 자동화](videos.html) | 기능마다 구현 설명 · 데모 영상 두 편을 만듭니다 | 대본 · 녹화 스크립트 · 업로드 |
| [10. 작업 보드와 구글 시트](work-board.html) | 요청 · 진행 · 피드백을 한 시트에서 봅니다 | 훅 3개 · 보드 · 시트 · 폼 |
| [11. 녹화 한 편에서 운영까지](recording-loop.html) | 녹화만 넘기면 고쳐서 운영에 반영하고 보고합니다 | 지휘자 스킬 |
| [12. 기능 한 묶음으로 끝내기](feature-bundle.html) | 아홉 칸을 정하고 빈칸을 스크립트로 확인합니다 | `ship.json` + 빈칸 검사 |
| [13. 프롬프트 모음](prompts.html) | 이 환경을 만든 실제 지시와 다시 쓸 수 있는 견본 | 복사해 쓰는 프롬프트 |

1~2장은 혼자서 오늘 바로 해 볼 수 있습니다. 3~6장은 저장소와 시험 환경이 있어야 하고, 7~10장은 팀이 함께 볼 기록을 만듭니다. 11~12장은 앞에서 만든 것을 하나의 흐름으로 묶습니다.

## 누가 어디부터 보면 좋은가

| 독자 | 시작할 곳 | 이유 |
|---|---|---|
| 처음 보는 사람 | [1장](instructions.html)부터 순서대로 | 앞 장의 결과물을 뒤 장에서 씁니다 |
| 개발 리더 | [3장](worktrees.html) → [4장](tests.html) → [6장](review.html) → [12장](feature-bundle.html) | 에이전트 여럿에게 나눠 맡기면서도 품질을 지키는 장치를 다룹니다 |
| 기획자 · PM | [7장](decisions.html) → [10장](work-board.html) → [11장](recording-loop.html) | 요청을 넣고, 결정을 남기고, 결과를 받는 과정을 다룹니다 |
| 이미 스킬을 쓰는 사람 | [13장](prompts.html) → [12장](feature-bundle.html) | 실제 지시와 묶음 스킬의 형태를 바로 봅니다 |

## 준비물

| 구분 | 준비할 것 | 쓰는 장 |
|---|---|---|
| 에이전트 | 로그인된 Claude Code, Git, GitHub CLI(`gh`) | 전체 |
| 시험 | Node.js 20 이상, Playwright, 시험용 데이터베이스(Docker) | 4 |
| 스펙 | OpenSpec CLI(`npm install -g @fission-ai/openspec`) | 5 |
| 윤문 | Claude가 아닌 모델을 호출할 수 있는 CLI 하나(유엔진은 Codex CLI) | 8 |
| 영상 | ffmpeg, Playwright, 음성 합성(TTS) 서비스 키, 유튜브 채널 | 9 |
| 받아쓰기 | Python 3, 로컬 `openai-whisper` | 11 |
| 시트 | Google 계정, Google Cloud OAuth 클라이언트(데스크톱 앱) | 10 |

예로 든 저장소는 Node.js 서버와 Vue 화면으로 구성된 Process GPT Lite입니다. 여러분의 저장소가 Java나 Python을 사용해도 장마다 하는 일은 같습니다. 명령만 바꾸면 됩니다.

## 이 교재의 약속

장마다 되풀이해 나오는 원칙 네 가지입니다.

- **실제로 돌린 것만 보여 줍니다.** 영상은 시험이 실제 앱에서 실행될 때 찍고, 수치는 그 실행에서 가져옵니다. 지어낸 화면은 따라 하는 사람이 막히는 원인이 됩니다.
- **사람에게만 묻습니다.** 묻는 것은 로그인, 승인(운영 DB · 릴리스 · 공개 범위 · 실제 메일 · 결제), 사업 결정뿐입니다. 나머지는 합리적으로 정해 「위임 판단」으로 기록하고 진행합니다.
- **공용 자원은 건드리지 않습니다.** 다른 사람이 쓰는 서버를 다시 시작하지 않고, 공용 체크아웃에서 커밋하지 않으며, 시험은 자기 포트와 자기 데이터로 돌립니다.
- **비밀값은 출력하지 않습니다.** 키는 `.env`에서 환경변수로만 넘기고, 화면 · 로그 · 시트 · 영상에 나오지 않게 합니다.

!!! note "경로와 이름"
    이 교재의 경로는 `~/.claude/skills/<이름>/`처럼 일반적인 형태로 적었습니다. 계정 · 주소 · 시트 ID 같은 값은 여러분 환경의 값으로 바꿔 쓰세요.

먼저 [1장](instructions.html)에서 Claude Code가 지시를 기억하게 만듭니다.

# 마무리: 무엇을 어디에 두나

> 1~8장의 산출물을 정리합니다. 규칙 · 문서 · 훅 · 스킬 · 필터 · 그래프의 저장 위치와 사용 시점을 살펴봅니다. 실습 중 Claude의 실수를 바로잡으며 얻은 검토 습관 여섯 가지도 정리합니다.

!!! tip "이 장의 산출물"
    새로 만드는 파일은 없습니다. 태그 `step-08-graphify`가 실습의 최종 상태입니다.

    - 시험 86건 → **132건**, CLAUDE.md **67줄**
    - 장마다 태그 `step-01-setup` … `step-08-graphify`

## 무엇을 어디에 두나

Claude에 전달할 내용은 읽는 시점과 규칙 위반을 막는 방식에 따라 저장 위치가 다릅니다.

| 둘 곳 | 읽는 시점 · 실행 시점 | 넣을 것 | 이 실습에서 | 장 |
|---|---|---|---|---|
| `CLAUDE.md` | 세션을 시작할 때마다 전부 | 늘 지킬 규칙, 빌드 · 시험 명령, 다른 문서의 위치 안내 한 줄 | 67줄 | 3 |
| `docs/…` | Claude가 필요하다고 판단할 때 | 설계 가이드, 도구 사용법처럼 긴 설명 | `docs/architecture/egov-design-guide.md`, `docs/graphify.md` | 4 · 8 |
| `.claude/rules/*.md` | 그 경로의 파일을 다룰 때 | 계층 규칙, SQL 매퍼 규칙 | `java-layers.md`, `sql-mapper.md` | 4 |
| 자동 메모리 | 세션을 시작할 때(내 PC에만) | 나만의 작업 습관 | 커밋하지 않음 | 4 |
| `.claude/settings.json`의 훅 | 정해진 순간마다 **반드시** | 필수 확인(시험), 명령 변환, 안내 | Stop 훅, RTK 훅 두 개, graphify 훅 두 개 | 5 · 6 · 8 |
| `.claude/skills/<이름>/SKILL.md` | 설명(약 60토큰)은 항상, 본문은 호출할 때 | 반복하는 절차 | `egov-crud`(143줄) | 7 |
| `.rtk/filters.toml` | RTK가 명령을 실행할 때 | 명령 출력에서 남길 줄 | `mvn-test` 필터 | 6 |
| `.git/hooks/` | 커밋 · 체크아웃 · 병합 뒤 | 그래프 다시 만들기 | graphify git 훅 4개(저장소마다 설치) | 8 |

판단 기준은 세 가지입니다.

1. **매번 필요합니까?** 매번 필요하면 CLAUDE.md에 한 줄로 적습니다. 그렇지 않으면 문서나 규칙 파일에 적고 CLAUDE.md에는 위치만 안내합니다.
2. **Claude가 잊으면 안 됩니까?** 반드시 실행해야 하는 작업은 훅으로 만듭니다. 문서의 지시는 Claude가 따르지 않을 수 있지만 훅은 항상 실행됩니다.
3. **같은 설명을 두 번 했습니까?** 그렇다면 스킬로 만듭니다.

## 최종 상태

```text
egov-board/
├── CLAUDE.md                         # 67줄: 늘 지킬 규칙 + 길 안내
├── docs/
│   ├── architecture/egov-design-guide.md   # 설계 가이드(4장)
│   └── graphify.md                         # graphify 쓰는 법(8장)
├── .claude/
│   ├── settings.json                 # 훅: Stop · RTK · graphify
│   ├── settings.local.json           # 내 PC 권한(커밋 안 함)
│   ├── hooks/
│   │   ├── verify-on-stop.sh         # 끝내기 전 시험(5장)
│   │   └── rtk-mvn-test.sh           # mvn test → rtk mvn test(6장)
│   ├── rules/
│   │   ├── java-layers.md            # 자바 계층 규칙(4장)
│   │   └── sql-mapper.md             # SQL 매퍼 규칙(4장)
│   └── skills/egov-crud/SKILL.md     # CRUD 절차(7장)
└── .rtk/filters.toml                 # mvn test 출력 필터(6장)
```

| 장 | 태그 | 시험 | 한 일 |
|---|---|---|---|
| 1 | `step-01-setup` | 86건 | 예제 그대로 |
| 2 | `step-02-plan` | 89건 | 검색 조건 「등록자」(계획 → 자동 모드) |
| 3 | `step-03-claude-md` | 89건 | CLAUDE.md 55줄 |
| 4 | `step-04-memory` | 89건 | 설계 가이드 · 경로별 규칙, CLAUDE.md 63줄 |
| 5 | `step-05-hooks` | 95건 | Stop 훅, 설명 200자 제한, 제목 앞뒤 공백 제거 |
| 6 | `step-06-rtk` | 95건 | RTK 훅, mvn test 필터(193,578자 → 236자) |
| 7 | `step-07-skills` | 132건 | egov-crud 스킬, 공지사항 업무 |
| 8 | `step-08-graphify` | 132건 | 코드 그래프, graphify 훅, CLAUDE.md 67줄 |

`git checkout step-05-hooks`처럼 태그로 돌아가면 해당 장을 마친 상태에서 실습을 다시 진행할 수 있습니다.

## Claude가 틀렸던 곳에서 얻은 검토 습관

교재의 실습 결과는 모두 직접 실행해 확인했습니다. Claude가 실수했을 때는 사람이 **수정을 요청**했습니다.

| 장 | Claude가 한 일 | 사람이 한 말 | 습관 |
|---|---|---|---|
| 2 | 계획에 「기존 Name · ID 라벨은 범위 밖이라 그대로 둔다」(하드코딩 문자열을 남김) | 「기존 라벨도 메시지 키로 같이 바꿔 줘」 | **계획을 읽고 승인합니다** |
| 5 | 앞 작업의 시험 파일이 커밋되지 않아 훅이 「시험부터」를 말하지 못함 | 「앞 작업만 먼저 커밋해 줘」 | **작업마다 커밋합니다** |
| 5 | 시험 하나만 실행하고 「전체는 안 돌렸다」 | (훅이 전체 시험 실행) | **필수 작업은 훅에 맡깁니다** |
| 6 | 훅이 실행되지 않은 이유를 「세션이 훅을 늦게 읽어서」라고 추정 | 「추정하지 말고 확인해」 | **원인을 확인하도록 요청합니다** |
| 7 | 스킬대로 만들었지만 Controller가 Controller를 주입받음 | 「계층 규칙에 어긋나 보여」 | **규칙과 대조해 검토하고 수정 사항을 스킬에도 반영합니다** |
| 8 | 앞 세션의 「CLAUDE.md를 늘리지 마」를 모르고 11줄 추가 | 「늘리지 않기로 했어」 | **결정 사항을 파일에 남깁니다** |

!!! note "자동 모드와 훅이 서로 만날 때"
    자동 모드에서 훅이 명령을 바꾸면(6장 RTK) 분류기가 「훅이 입력을 바꿨다(no verdict)」며 실행을 멈출 때가 있습니다. 이 실습의 Claude는 같은 명령을 다시 시도하지 않고 다른 도구(Read)를 사용했습니다. 작업은 정상적으로 마쳤습니다. 자세한 내용은 [문제 해결](troubleshooting.html)에 있습니다.

## 다음에 해 볼 것

- **팀에 나눠 주기** — `.claude/`, `.rtk/`, `docs/`, `CLAUDE.md`는 커밋되어 있으니 팀원은 clone으로 받을 수 있습니다. 각자 할 일은 RTK 설치와 `rtk trust`, graphify 설치와 `graphify hook install`, 그리고 처음 열 때의 폴더 신뢰입니다. README에 이 세 줄을 적어 둡니다.
- **기능 하나를 명세부터** — 이 교재는 한 장에 작은 변경 하나씩을 다뤘습니다. 기능 단위로 명세 → 계획 → 작업 → 구현을 진행하는 방법은 [Spec Kit 핸즈온](../speckit-handson/)에서 다룹니다.
- **우리 프로젝트에 옮기기** — 이 교재의 프롬프트에서 「전자정부 표준프레임워크」를 우리 프레임워크 이름으로 바꿔서 그대로 써 봅니다. 3장(CLAUDE.md) → 4장(문서 · 규칙) → 5장(훅) 순서로 적용하면 효과적입니다.

## 확인 문제

<details class="answer" markdown="1">
<summary>「SQL을 고칠 때는 `#{}`만 쓰고 `${}`는 쓰지 않는다」는 규칙은 어디에 두어야 합니까?</summary>

`.claude/rules/sql-mapper.md`입니다. SQL 매퍼 파일을 다룰 때만 필요하니 매번 읽히는 CLAUDE.md에 둘 필요가 없습니다. 반드시 지켜야 한다면 `${}`를 찾아 막는 훅을 추가할 수도 있습니다.
</details>

<details class="answer" markdown="1">
<summary>「끝내기 전에 시험을 돌려라」를 CLAUDE.md에 적는 것과 Stop 훅으로 만드는 것은 무엇이 다릅니까?</summary>

Claude는 CLAUDE.md의 지시를 따르지 않을 수 있습니다. 5장에서도 Claude는 시험 하나만 실행하고 끝내려 했습니다. Stop 훅은 작업을 마치려 할 때마다 전체 시험을 실행하고, 실패하면 작업 종료를 막습니다.
</details>

<details class="answer" markdown="1">
<summary>같은 CRUD 요청을 세 번째 하게 됐습니다. 무엇을 하면 좋겠습니까?</summary>

절차를 스킬(`.claude/skills/<이름>/SKILL.md`)로 만듭니다. 업무 이름과 컬럼은 인자로 받도록 합니다. 결과를 규칙과 대조해 검토하고 수정 사항을 스킬에도 반영합니다(7장).
</details>

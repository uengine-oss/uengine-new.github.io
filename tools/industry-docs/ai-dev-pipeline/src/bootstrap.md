# 유엔진 소프트웨어 공장 한 번에 설치하기

> 1~18장에서 하나씩 만드는 환경(지시 파일 · 메모리 · 스킬 · change 도구 · 소프트웨어 공장)을 처음부터 다시 만들 필요는 없습니다. 유엔진은 이 환경에서 회사 값만 비워 둔 이식 템플릿을 GitHub 저장소 [uengine-oss/software-factory](https://github.com/uengine-oss/software-factory)에 올려 두었습니다. 새 컴퓨터(macOS · Linux · Windows)에서 한 줄로 저장소를 받고 Claude Code에 「소프트웨어 공장 설치해 줘」라고 말하면, Claude가 설치 스킬에 따라 회사 값 · 지켜볼 저장소 · 구글 시트 · 1분마다 실행되는 수집기 · 대시보드까지 설정하고 점검(doctor)으로 마무리합니다. 설치와 재시작은 하나의 스킬이 맡습니다. 이미 설치된 폴더에서 「소프트웨어 공장 실행해」라고 하면 묻지 않고 다시 띄웁니다. 사람은 질문에 답하고, 구글 로그인 · 동의 · OAuth 설정처럼 사람만 할 수 있는 일을 합니다. 이 장은 2026년 12월 14일 빈 폴더에서 이 한 줄로 실제로 진행한 과정을 따라갑니다. 앞 회차(12월 7일)에서 겪은 함정도 함께 적었습니다.

## 설치 기록과 현재 버전의 차이

아래 대화와 화면은 `91618ba`에서 실행한 당시 기록입니다. 이후 템플릿에서 다음 여섯 가지를 고쳤습니다. 예전 기록의 숫자와 문구는 그대로 두었으므로, 지금 설치할 때의 보고와 다를 수 있습니다. 영상도 수정 전 회차입니다.

- **파이썬 경고:** PATH의 파이썬이 깨져 있어도 다른 파이썬으로 점검을 끝낼 수 있으면 [경고]로 알립니다. 이 경고만으로 종료 코드가 1이 되지는 않습니다. 시스템 수리는 사람이 하고, 작업 공간 명령은 정상 파이썬으로 실행합니다.
- **자리표시자 개수:** doctor와 치환 도구가 같은 파일 범위를 셉니다. `.env` · 토큰과 상태 폴더 · 설명용 견본 · 시험 파일은 집계와 치환에서 제외합니다. `--write` 실행 전후 개수도 표시합니다.
- **시트 주소 숨김:** 수집기 · launchd 상태 · doctor · 설치와 재시작 보고에는 시트 연결 여부만 표시합니다. 「시트 열어 줘」라고 요청하면 주소를 출력하지 않고 브라우저에서 엽니다. 녹화할 때는 시트를 열지 않습니다.
- **빈 화면 정렬:** 열린 change가 없으면 안내 문구가 화면 가운데에 표시됩니다. change 열 열 개의 너비가 빈 화면에 남던 문제를 고쳤습니다.
- **운영체제(2026-12-19):** Linux · WSL2 · Windows에서도 설치하고 실행합니다. 1분마다 도는 수집기는 `schedule.py install`이 운영체제에 맞게 등록합니다(macOS launchd · Linux systemd 사용자 타이머 또는 crontab · Windows 작업 스케줄러 — 옛 이름 `launchd.py`도 그대로 동작). 메모리 씨앗은 Windows에서도 Claude Code가 읽는 폴더(`C--Users-…`)에 복사합니다. 순서는 아래 「운영체제별 설치 순서」에 있습니다.
- **미리 보기 주소 유지:** `install/preview.py`가 작업 공간별 포트를 저장하고 서버를 재사용합니다. 기본 포트는 8791이며 다른 서버가 쓰고 있으면 충돌을 알립니다. 그때만 다른 포트를 지정하면 이후에도 그 포트를 씁니다.

## 무엇을 · 왜

1장부터 18장까지는 환경을 하나씩 말로 만들어 가며 각 장치가 왜 필요한지 설명합니다. 다른 회사가 그 결과물을 처음부터 다시 만들려면 며칠이 걸립니다. 그래서 유엔진은 그 결과물을 템플릿 저장소 하나로 묶었습니다. 회사마다 달라지는 값(회사 이름 · GitHub 조직 · 제품 저장소 · 도메인 · 시트 · 라벨)은 `<YOUR_ORG>` 같은 자리표시자로 남겨 두었습니다.

| 템플릿에 든 것 | 위치 | 이 교재의 장 |
|---|---|---|
| 지시 파일 · 메모리 씨앗(일하는 규칙 45개) | `CLAUDE.md` · `.claude/memory/` | 2장 |
| 스킬(설치 · 소프트웨어 공장 · 기능 한 묶음 · 녹화 한 바퀴 · 튜토리얼 영상 · 추가 연구 등) | `.claude/skills/` | 3 · 15 · 16장 |
| change 도구(change 만들기 · 검수 요청 · 감시 · 승인 요청 · 질문 · 첨부) | `.claude/tools/change/` | 4 · 14장 |
| 소프트웨어 공장(수집기 · 대시보드 · 약속 문서) | `change-board/` | 12~14장 |
| 설치 · 점검(설치 스크립트 · doctor · 자리표시자 채우기 · 설정값 넣기) | `install/` | 이 장 |

템플릿은 공개 저장소입니다. 어느 회사든 받아서 설치할 수 있습니다. 이 장은 템플릿을 받은 회사가 어떤 과정을 거치는지, 그 과정에서 사람이 맡을 일은 무엇인지 보여 줍니다.

설치를 한 번에 맡길 수 있는 까닭은 설치 절차 자체가 스킬(`software-factory`)로 들어 있기 때문입니다. 스킬은 단계마다 「사람이 할 일」과 「Claude가 할 일」을 나눠 두고, 이미 끝난 단계는 건너뜁니다. 그래서 중간에 멈췄다가 다시 「소프트웨어 공장 설치해 줘」라고 해도 이어서 진행하고, 다 된 폴더에서는 재시작만 합니다.

| 단계 | 사람 | Claude |
|---|---|---|
| 0 지금 상태 | 처음 열 때 폴더를 「신뢰」 | `doctor --quick`으로 어디까지 됐는지 확인 |
| 1 기본 설치 | — | 메모리 씨앗 복사 · 실행 권한 · `.env` · 상태 폴더 · 저장소 목록 견본 |
| 2 회사 값 | 회사 이름 · GitHub 조직 · 도메인 · 작업 폴더 · 제품 저장소 · 결정 기록 저장소를 알려 줌 | 자리표시자를 한 번에 바꿈 |
| 3 지켜볼 저장소 | 어느 저장소인지(원격 유무) 알려 줌 | `repos.json` 한 줄 · OpenSpec 초기화 · 뼈대 커밋 |
| 4 보드 설정값 | (다른 폴더 · 라벨을 원할 때만) | `CHANGEBOARD_*` 설정 |
| 5 구글 연결 | Cloud 콘솔에서 API 켜기 · OAuth 클라이언트(데스크톱 앱) · 브라우저에서 「허용」 | 허용 주소 띄우기 · 토큰 확인 |
| 6 역할 · 시트 | PO · UI/UX · 아키텍트를 누가 맡을지 정함 | 시트 만들기 · 「역할」 탭 채우기 |
| 7 1분마다 | — | 주기 실행 등록(macOS launchd · Linux systemd 타이머 또는 crontab · Windows 작업 스케줄러) · 상태 확인 |
| 8 대시보드 | 웹 OAuth 클라이언트 · 「승인된 JavaScript 원본」 · 올릴 곳 정하기 · 로그인 | 미리 보기판 · 배포판 빌드 · 시험 |
| 9~10 GitHub · 비밀값 | `gh auth login` · 쓰는 기능의 키를 `.env`에 넣기 | 확인만 |
| 11 마무리 | — | `doctor` 전체 → 남은 [실패] · [사람]을 보고 |

## 한 줄로 설치하기 — 설치 혹은 재시작

터미널(macOS · Linux · Windows는 WSL2의 Ubuntu 창)에 아래 한 줄을 붙여 넣으면 저장소를 받고, 그 폴더에서 Claude Code를 열어 「소프트웨어 공장 설치해 줘」라는 요청까지 한 번에 보냅니다. 템플릿은 공개 저장소이므로 GitHub 로그인 없이 받을 수 있습니다(PR · CI를 쓰려면 나중에 `gh auth login`). 터미널이 낯설면 Claude 창에 이 줄을 그대로 붙여 넣어도 됩니다.

```bash
git clone https://github.com/uengine-oss/software-factory.git \
  && cd software-factory \
  && claude "소프트웨어 공장 설치해 줘"
```

설치 스킬(`software-factory`)은 먼저 점검(`doctor --quick`)으로 어디까지 진행되었는지 확인합니다.

| 상태 | 스킬이 하는 일 |
|---|---|
| **처음이거나 덜 됨** | 아래 단계 표에서 아직 완료되지 않은 단계만 진행합니다. 사람에게 확인할 값은 하나의 메시지로 모아 묻고, 완료되면 재시작까지 이어서 진행합니다 |
| **이미 설치됨** | 묻지 않고 **재시작**만 합니다 — 1분마다 실행되는 수집기를 다시 시작하고(`schedule.py install`), 이 창에서 감시(`watch.sh`)를 실행한 뒤, 대시보드 주소를 알려 줍니다 |

다음부터는 설치한 폴더에서 Claude Code를 열고 아래 문장을 입력하세요. `/software-factory`로도 실행할 수 있습니다.

```text
소프트웨어 공장 실행해
```

기존 문구인 「소프트웨어 공장 열어 줘」도 그대로 쓸 수 있습니다. 아래 실습 기록의 저장소 이름과 스킬 이름은 현재 명칭으로 맞췄습니다. 영상과 화면에는 이전 이름이 보일 수 있습니다.

### 운영체제별 설치 순서

준비물은 운영체제마다 다르지만, 받은 뒤 「소프트웨어 공장 설치해 줘」부터는 같습니다. 꼭 필요한 것은 Claude Code · git 2.38 이상 · Node 20 이상 · Python 3.9 이상 · openspec CLI입니다.

| 운영체제 | 준비물 | 받고 설치 | 1분마다 |
|---|---|---|---|
| Windows — **WSL2(권장)** | PowerShell(관리자)에서 `wsl --install -d Ubuntu` 한 번 → Ubuntu 창에서 아래 Linux 줄 | Ubuntu 창에서 위 한 줄(저장소는 리눅스 홈 `~/` 아래) | systemd 사용자 타이머(WSL에서 systemd를 켰을 때) 또는 crontab |
| Windows — PowerShell 직접(대안) | `winget install Git.Git OpenJS.NodeJS.LTS Python.Python.3.12 GitHub.cli` · `npm i -g @fission-ai/openspec` · `irm https://claude.ai/install.ps1 \| iex` | `git clone …` → `cd software-factory` → `powershell -ExecutionPolicy Bypass -File install\install.ps1` → `claude "소프트웨어 공장 설치해 줘"` | 작업 스케줄러 |
| Linux(Ubuntu · Debian) | `sudo apt install git python3 curl cron gh` · Node 20 이상(NodeSource — apt 기본판은 18) · `npm i -g @fission-ai/openspec` · `curl -fsSL https://claude.ai/install.sh \| bash` | 위 한 줄 | systemd 사용자 타이머, 없으면 crontab |
| macOS | `brew install git node python gh` · `npm i -g @fission-ai/openspec` · `curl -fsSL https://claude.ai/install.sh \| bash` | 위 한 줄 | launchd |

<ol class="steps" markdown="1">
<li markdown="block">**Windows는 WSL2를 먼저 고릅니다.** Ubuntu 창 안에서는 macOS · Linux와 같은 스크립트가 그대로 돌아 막히는 곳이 가장 적습니다. 처음 한 번만 PowerShell을 「관리자로 실행」해 WSL을 설치합니다.

```powershell
wsl --install -d Ubuntu
```

다시 시작하라고 하면 다시 시작하고, 열린 Ubuntu 창에서 리눅스 사용자 이름과 비밀번호를 만듭니다(사람 몫). 그 뒤 Ubuntu 창에서 Linux 줄대로 준비물을 설치하고 위 한 줄을 붙여 넣습니다. 저장소는 `~/work`처럼 리눅스 홈에 둡니다. Windows 드라이브(`/mnt/c/…`) 아래는 느리고 실행 권한과 줄바꿈이 꼬입니다.

!!! note "사람이 할 일 — WSL을 계속 켜 두기"
    **무엇을:** 일하는 동안 Ubuntu 창(또는 그 안의 Claude Code)을 열어 둡니다. **왜:** Windows는 WSL 창을 모두 닫으면 잠시 뒤 WSL을 멈춥니다. 그동안에는 1분마다 도는 수집기도 쉬고, 대시보드에서 누른 일은 시트에 쌓였다가 다시 켜면 처리됩니다. 수집기를 systemd 타이머로 돌리려면 Ubuntu에서 systemd를 켭니다(`/etc/wsl.conf`의 `[boot]` `systemd=true` → PowerShell `wsl --shutdown` 뒤 다시 열기). 켜지 않으면 crontab으로 돌고, 창을 열 때마다 `sudo service cron start`가 필요합니다.
</li>
<li markdown="block">**WSL을 쓸 수 없으면 PowerShell로 직접 설치합니다.** `install.ps1`이 `install.sh`와 같은 여섯 단계(준비물 · 메모리 씨앗 · 영상 도구 · `.env` · 상태 폴더 · 저장소 목록 견본)를 진행합니다. 이 길은 아직 실제 Windows에서 처음부터 끝까지 돌려 보지 않았습니다(2026-12-19 기준 — 확인되면 이 문장을 뺍니다). WSL2 길은 같은 Ubuntu 컨테이너에서 설치부터 1분마다 실행까지 확인했습니다.

```powershell
git clone https://github.com/uengine-oss/software-factory.git
cd software-factory
powershell -ExecutionPolicy Bypass -File install\install.ps1
claude "소프트웨어 공장 설치해 줘"
```

Windows에서는 `python3` 대신 `python`(또는 `py -3`)으로 부르고, 점검은 `install\doctor.ps1`입니다. 수집기는 작업 스케줄러에 등록되며 창 없이(`pythonw`) 로그온한 동안 1분마다 돕니다. 메모리 씨앗은 Claude Code가 읽는 `%USERPROFILE%\.claude\projects\C--Users-…\memory`에 복사됩니다.

!!! warning "PowerShell 직접 설치에서 Git Bash가 있어야 하는 것"
    change 도구(`.sh` — change 만들기 · 검수 요청 · 승인 요청 · 질문), 감시(`watch.sh` — Claude Code의 Monitor 도구), 세션 시작 훅(`.env` 설정값 넘기기)은 Git for Windows의 Git Bash로 돕니다. Git for Windows를 설치하면(`winget install Git.Git`) git과 Git Bash가 함께 깔립니다. 버림 change의 작업 트리 자동 정리는 Windows에서 쓰는 중인 프로세스를 확인할 수 없어 하지 않습니다(사람이 지우거나 WSL2를 씁니다).
</li>
<li markdown="block">**Linux는 apt로 준비물을 깔고 위 한 줄을 그대로 씁니다.** Node는 20 이상이어야 하므로 apt 기본판(18) 대신 NodeSource에서 받습니다.

```bash
sudo apt update && sudo apt install -y git python3 curl cron gh
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs
mkdir -p ~/.local && npm config set prefix ~/.local && npm i -g @fission-ai/openspec
curl -fsSL https://claude.ai/install.sh | bash
```

수집기는 사용자 systemd가 돌면 타이머(`~/.config/systemd/user/<라벨>.timer`)로, 없으면 crontab 한 줄(`# changeboard:<라벨>`)로 1분마다 돕니다. 로그아웃한 뒤에도 돌리려면 `loginctl enable-linger $USER`를 실행합니다. git은 2.38 이상이어야 원격 없는 저장소의 Accept(충돌 미리 보기)가 됩니다.
</li>
<li markdown="block">**macOS는 Homebrew로 준비물을 깔고 위 한 줄을 씁니다.** 아래 「따라 하기」가 macOS에서 진행한 회차입니다. 수집기는 launchd(`~/Library/LaunchAgents/<라벨>.plist`)로 돕니다.
</li>
</ol>

2026년 12월 14일 빈 폴더에서 이 한 줄로 끝까지 진행해 보니, 한 줄을 넣고 설치가 끝나기까지 약 2분 45초가 걸렸습니다(사람이 값을 입력한 시간 포함). 창을 닫고 새 창에서 「소프트웨어 공장 열어 줘」라고 하자 28초 만에 묻지 않고 다시 띄웠습니다. 아래 「따라 하기」가 그 회차입니다.

## 따라 하기 ① 말로 시키기

아래는 2026-12-14에 Claude Code 2.1.341(Opus 5.5, 노력 수준 medium, 자동 모드)로 빈 폴더 `/Users/Shared/ax-bootstrap-1214/work`에서 위의 한 줄부터 실제로 진행한 회차입니다. 템플릿은 main 가지(`91618ba`)입니다. 회사는 가상의 「예시회사」(GitHub 조직 `example-org`)이고, 지켜볼 저장소는 같은 폴더에 미리 만들어 둔 이 교재의 실습 저장소 notes-app(원격 없음)입니다. 화면에 나온 글은 줄이고 본문 폭에 맞게 줄을 나눴으며(화면의 표는 목록으로), 시트 주소는 가렸습니다. 모델이 쓰는 문장은 실행할 때마다 달라질 수 있습니다.

| 이 회차에서 잰 것 | 결과 |
|---|---|
| 한 줄을 넣고 설치가 끝나기까지 | 약 2분 45초(사람이 값을 입력한 시간 포함) |
| 그중 Claude가 일한 시간 | 25초(점검 · 기본 설치 · 질문) + 1분 29초(회사 값부터 미리 보기판까지) |
| 마무리 점검(doctor) | 통과 27 · 경고 3 · 실패 1 · 사람 1(선택 4) |
| 새 창에서 「소프트웨어 공장 열어 줘」 | 28초, 묻지 않고 재시작 |

<ol class="steps" markdown="1">
<li markdown="block">**한 줄을 붙여 넣습니다.** 사람이 입력하는 명령은 이 한 줄뿐입니다.

```text
work $ git clone \
  https://github.com/uengine-oss/software-factory.git \
  && cd software-factory \
  && claude "소프트웨어 공장 설치해 줘"
```

저장소(객체 1,044개, 1.76 MiB)를 받고 Claude Code가 열리면, 처음 여는 폴더이므로 먼저 이 폴더를 신뢰하는지 묻습니다.

```text
 Accessing workspace:
 /Users/Shared/ax-bootstrap-1214/work/software-factory
 ⚠ This folder pre-approves 18 tool permissions
   in .claude/settings.json:
   Bash(git status*), Bash(git log*), Bash(git diff*),
   Bash(gh pr view*), … and 10 more
 ⚠ This folder configures hooks that can run commands
   without asking, declared in .claude/settings.json
 ❯ No, exit
   Yes, I trust this folder
```

![한 줄을 넣은 직후 — 저장소를 받고 Claude Code가 폴더 신뢰를 묻는 화면(「Yes, I trust this folder」를 고른 모습)](img/install-oneliner-trust.webp)

!!! note "사람이 할 일 — 폴더 신뢰"
    **무엇을:** 화살표로 「Yes, I trust this folder」를 고르고 Enter를 누릅니다. 기본 선택은 「No, exit」이므로 Enter만 누르면 Claude Code가 닫힙니다. **어디서:** 터미널의 Claude Code. **왜:** 신뢰해야 템플릿의 `.claude/settings.json`이 적용됩니다. 그 안에는 묻지 않고 실행해도 되는 명령 18줄과 세션을 열 때 `.env`에서 비밀이 아닌 설정값을 명령에 넘기는 훅이 들어 있습니다. 권한 모드에 따라, 또는 이미 신뢰한 폴더라면 묻지 않고 바로 열리기도 합니다.
</li>
<li markdown="block">**Claude가 점검과 기본 설치를 마치고, 입력받을 값을 하나의 메시지로 정리합니다.** 여기까지 25초가 걸렸습니다.

```text
❯ 소프트웨어 공장 설치해 줘
⏺ Skill(software-factory)
⏺ Bash(bash install/doctor.sh --quick 2>&1 | tail -80)
⏺ Fresh install. Run step 1 with working python.
⏺ Bash(PATH="/usr/bin:$PATH" bash install/install.sh 2>&1 | tail -40)
⏺ 첫 단계(기본 설치)는 끝났어요. .env와 .change-board/,
  repos.json 견본을 만들었고 메모리 씨앗 45개도 복사했어요.
  · 1 기본 설치 — ✅ 완료
  · 파이썬 — ⚠️ Homebrew의 python3가 plistlib(pyexpat)을 읽지
    못해요. 이 작업 공간에서는 /usr/bin/python3(3.9.6)로 대신
    돌리겠습니다. 맥 전체의 파이썬은 직접 고쳐 주세요
  · 2 회사 값 — ⏳ 자리표시자 353개가 남아 있어요
  · 3 지켜볼 저장소 — ⏳ 같은 폴더에 notes-app(원격 없음,
    openspec/ 없음)이 있어요
  · 5 구글 연결 — 👤 직접 해 주셔야 해요
  아래 값을 한 번에 알려 주세요.
  1. 회사 값 — 회사 이름 · GitHub 조직 · 회사 도메인 ·
     제품 저장소 이름 · 결정 기록 저장소
     작업 폴더는 /Users/Shared/ax-bootstrap-1214/work로 넣을게요.
  2. 지켜볼 저장소: notes-app(로컬 전용)을 등록할까요?
  3. 역할: PO, UI/UX, 아키텍트를 맡을 구글 계정이 무엇인가요?
  4. 구글 연결(직접 해 주세요) — API 켜기 · OAuth 동의 화면 ·
     데스크톱 앱 OAuth 클라이언트 JSON 경로
     예전에 다른 작업 공간에서 구글 토큰을 만들어 둔 적이
     있으면 그 설정 폴더 경로만 알려 주셔도 돼요.
  값을 받으면 자리표시자 바꾸기, 저장소 등록과 openspec init,
  로그인 띄우기, 시트 만들기, 1분마다 도는 수집기,
  대시보드 미리 보기까지 이어서 진행할게요.
```

이 맥은 Homebrew 파이썬(3.14)이 표준 모듈 하나를 읽지 못하는 상태였습니다. 점검 도구는 이 문제를 우회해 끝까지 실행됐고, Claude는 시스템 파이썬(`/usr/bin/python3`)으로 설치를 이어 갔습니다. 맥 전체의 파이썬을 고치는 일은 사람이 하도록 남겨 두었습니다. 같은 폴더에 있는 notes-app도 스스로 찾아 「등록할까요?」라고 물었습니다. 진행 중에 나오는 짧은 메모(「Fresh install. …」)는 영어일 때도 있지만, 보고는 한국어로 합니다.

![물을 값을 한 메시지로 — 회사 값 · 지켜볼 저장소 · 역할 · 구글 연결](img/install-questions.webp)
</li>
<li markdown="block">**값을 한 번에 알려 줍니다.** 모르는 칸은 비워 둬도 됩니다. 이 회차에서는 혼자 시험하므로 시트 공유를 끄고 역할은 비워 두었습니다.

```text
회사 이름은 예시회사, GitHub 조직은 example-org,
도메인은 example.com 인데 시트 공유는 하지 마(혼자 시험).
작업 폴더는 그대로, 제품은 notes-app(example-org/notes-app,
결정 기록도 같은 저장소). 지켜볼 저장소는 옆 폴더
../notes-app 이고 원격은 없어. 역할은 아직 비워 둬.
구글 토큰은 /Users/Shared/ax-bootstrap-1207/cred 에
이미 있어. 시트 제목은 「예시회사 소프트웨어 공장 — 시험」,
launchd 라벨은 com.example.changeboard.trial1214 로.
답은 한국어로 해 줘.
```

「구글 토큰은 … 이미 있어」는 이 교재의 앞 회차(2026-12-07)에서 받아 둔 토큰 폴더를 알려 준 것입니다. 보통 이 단계에서는 사람이 브라우저에 뜬 구글 화면에서 「허용」을 누릅니다. 이 회차에서는 받아 둔 토큰을 썼으므로 5단계(구글 연결)를 건너뛰었습니다. 처음 설치하는 회사라면 아래 상자에 안내된 작업을 합니다.

!!! note "사람이 할 일 — 구글 연결(수집기용)"
    **무엇을:** Google Cloud 콘솔에서 프로젝트를 고르고 Google Sheets API · Google Drive API를 켭니다. 「OAuth 동의 화면」은 회사 Workspace를 쓰면 「내부」, 개인 계정을 쓰면 「외부」로 설정하고 시험 사용자에 본인을 넣습니다. 「사용자 인증 정보」에서 **데스크톱 앱** 유형의 OAuth 클라이언트를 만들어 JSON을 내려받고 그 경로를 Claude에게 알려 줍니다. Claude가 띄운 주소를 브라우저에서 열어 계정을 고르고 「허용」을 누릅니다. **어디서:** console.cloud.google.com과 이 맥의 브라우저. **왜:** 수집기가 시트를 만들고 쓰려면 회사 계정의 허가가 필요합니다. 허가받는 범위는 `drive.file`(이 앱이 만든 파일만) · `spreadsheets` 두 가지이고, 토큰은 작업 공간 설정 폴더의 `token.json`(0600)에만 남습니다. 다른 작업 공간에서 이미 받아 둔 토큰이 있으면 그 폴더를 알려 주면 됩니다(`CHANGEBOARD_SOURCE_CRED_DIR` — 원본은 읽기만 하고, 갱신한 토큰은 이 작업 공간에 사본으로 둡니다).
</li>
<li markdown="block">**Claude가 끝까지 진행합니다.** 사람은 기다리기만 합니다. 이 회차에서는 1분 29초가 걸렸습니다. Claude는 회사 값을 `install/values.txt`에 쓰고 자리표시자 209곳을 바꿨습니다. `repos.json`에 notes 한 줄을 넣고, notes-app에 OpenSpec을 초기화한 뒤 뼈대를 main에 커밋했습니다. 이어서 토큰을 확인하고 첫 수집 회차에서 시트를 만든 뒤 수집기를 launchd에 올렸습니다. 마지막으로 감시를 실행하고 미리 보기판을 빌드해 로컬 주소에 띄웠습니다. 설치 스킬의 「끝나면 재시작까지」에 해당하는 일입니다.

```text
⏺ Bash(/usr/bin/python3 install/fill-placeholders.py
       install/values.txt --write 2>&1 | tail -3 …)
  ⎿  바꿈: 209개
⏺ Bash(cd …/notes-app && git commit -q -m "OpenSpec 뼈대
       (openspec init --tools claude) — 소프트웨어 공장이
       지켜볼 수 있게" …)
  ⎿  6306d4a OpenSpec 뼈대(openspec init --tools claude)
     — 소프트웨어 공장이 지켜볼 수 있게
⏺ Bash(/usr/bin/python3 change-board/collector/auth.py status …)
  ⎿  토큰(CONFIG_DIR): 없음
       — …/software-factory/.change-board/config/token.json
     토큰 원본(SOURCE_CRED_DIR): 있음 · 갱신 토큰 있음 · 범위 맞음
⏺ Bash(/usr/bin/python3 change-board/collector/collect.py
       --gh-now --print 2>&1 | tail -25)
  ⎿  2026-12-14 20:45:48 새 시트를 만듦:
       https://docs.google.com/spreadsheets/d/…/edit
     2026-12-14 20:45:54 수집 0건 · 8.68초(모으기 0.04)
       · GitHub 캐시 · git 다시 읽은 작업 트리 1 · 시트 씀
⏺ Bash(/usr/bin/python3 change-board/collector/launchd.py
       install 2>&1 | tail -8 …)
  ⎿  올림: com.example.changeboard.trial1214
       → …/change-board/collector/collect.py
       (1분마다 · 상태 …/.change-board/state)
⏺ Bash(bash .claude/tools/change/watch.sh)
  ⎿  Running in the background
⏺ Bash(… node change-board/dashboard/tools/build.mjs "$D"
       --preview .change-board/state/snapshot.json …)
  ⎿  built preview /tmp/cb-preview.43Dq (change 0개 · 문서 0개
     · 로컬 전용, 로그인 · 시트 없음)
```

![Claude가 혼자 진행하는 모습 — launchd에 수집기를 올리고, 감시를 띄우고, 미리 보기판을 빌드](img/install-run.webp)

마무리 보고는 이렇습니다.

```text
⏺ 예시회사 소프트웨어 공장 설치를 마치고 지금 돌아가고 있어요.
  마지막 점검(doctor) 결과는 통과 27 · 경고 3 · 실패 1 · 사람
  1이에요.
  · 회사 값 — 예시회사 · example-org · example.com · 작업 폴더를
    넣었어요. 파일 51개에서 자리표시자 209곳을 바꿨어요
  · 시트 공유 — 하지 않아요. CHANGEBOARD_DOMAIN을 비워 두어
    혼자만 봐요
  · 지켜볼 저장소 — ../notes-app을 약칭 notes, 원격 없음으로
    등록했어요. 뼈대를 notes-app의 main에 커밋했어요(6306d4a)
  · 구글 연결 — /Users/Shared/ax-bootstrap-1207/cred의 토큰은
    읽기만 해요. 갱신한 토큰은 이 작업 공간에 사본으로 둬요
  · 시트 — 「예시회사 소프트웨어 공장 — 시험」을 만들었어요:
    https://docs.google.com/spreadsheets/d/…/edit
  · 수집기 — com.example.changeboard.trial1214로 1분마다
    돌아요. 같은 맥의 다른 수집기들은 건드리지 않았어요
  · 감시 — 이 창에서 백그라운드로 돌고 있어요
  · 대시보드 — 미리 보기판을 http://127.0.0.1:8791 에서 열 수
    있어요. 로그인 없이 이 맥에서만 열려요
  남은 것
  - 파이썬 [실패]: Homebrew의 python3가 plistlib(pyexpat)을
    읽지 못해요. … 맥 전체의 파이썬을 고치려면
    brew reinstall python@3.x를 직접 해 주세요.
  - 역할 [경고]: 말씀대로 비워 두어 owners.json이 없어요.
    그래서 지금은 「역할」 탭이 비어 있고, 누구든 대시보드
    단추를 누를 수 있어요.
  - 배포판 대시보드 [사람]: 회사 로그인으로 여는 배포판을
    쓰려면 웹 OAuth 클라이언트 ID가 있어야 해요.
  - 나머지 자리표시자 169개 [경고]: 영상 · 운영 · 모델
    값이에요. 그 기능을 쓸 때 채우면 돼요.
  이 작업 공간 저장소는 아직 커밋하지 않았어요. … 커밋해
  둘까요? 지금 main 가지라서, 커밋한다면 새 가지를 만들어서
  할게요.
  이제 채팅으로 요청을 주시면 change가 돼요.
```

![마무리 보고의 끝 — 남은 [실패] · [경고] · [사람]과 커밋 여부 질문](img/install-done.webp)

[실패] 1건은 맥 전체의 파이썬 문제입니다. 소프트웨어 공장은 시스템 파이썬으로 정상 작동하므로 사람이 시간이 날 때 고치면 됩니다. 자리표시자를 바꾼 파일은 커밋하지 않은 채 남아 있습니다. 회사 값을 넣은 상태를 보존하려면 「새 가지로 커밋해 줘」라고 말합니다. 이 회차에서는 커밋하지 않았습니다. 현재 템플릿에서는 정상 파이썬으로 점검을 계속할 수 있는 경우 이 문제를 [경고]로 분류합니다.

회사 로그인으로 쓰는 배포판은 웹 클라이언트 ID가 필요하므로 [사람]으로 남았습니다. 배포판을 쓸 때는 아래 작업을 합니다.

!!! note "사람이 할 일 — 대시보드 로그인(웹 클라이언트)"
    **무엇을:** Cloud 콘솔의 「사용자 인증 정보」에서 **웹 애플리케이션** 유형의 OAuth 클라이언트를 만들고(이미 있으면 기존 클라이언트를 사용하고), 「승인된 JavaScript 원본」에 대시보드를 열 주소를 넣습니다. 회사 사이트에 올리기 전에 이 맥에서 먼저 시험하려면 `http://localhost:<포트>`를, 올린 뒤에는 그 사이트 주소를 넣습니다. 클라이언트 ID를 Claude에게 알려 주면 `.env`의 `CHANGEBOARD_CLIENT_ID`에 넣습니다(비밀값이 아니며, 비밀 키는 만들지 않습니다). 브라우저에서 그 주소를 열어 시트를 만든 계정으로 로그인하고 동의합니다. **어디서:** console.cloud.google.com과 이 맥의 브라우저. **왜:** 대시보드는 서버 없이 로그인한 사람의 권한으로 시트를 읽고 씁니다. 원본이 등록되지 않으면 구글이 `origin_mismatch`로 로그인을 막습니다. `127.0.0.1`과 `localhost`는 서로 다른 원본입니다.
</li>
<li markdown="block">**미리 보기판을 엽니다.** Claude가 알려 준 주소(이 회차에서는 `http://127.0.0.1:8791`)를 브라우저에서 엽니다. 제목은 「소프트웨어 공장」이고, 옆에 「미리 보기 · 로컬 전용」 표시가 붙습니다. 아직 요청이 없으므로 열린 change는 0건입니다. 화면은 아래 「② 화면에서」에서 확인합니다.
</li>
<li markdown="block">**창을 닫고, 새 창에서 「소프트웨어 공장 실행해」라고 말합니다.** `/exit`로 닫으면 Claude Code가 백그라운드 작업이 실행 중이라고 알립니다. 감시와 미리 보기판 서버는 이 창의 백그라운드 작업이므로 함께 멈춥니다. 1분마다 실행되는 수집기는 launchd에 올라 있으므로 창을 닫아도 계속 작동합니다.

```text
❯ /exit
  Background work is running
  The following will stop when you exit:
  shell · Start software factory event watcher
  shell · Serve dashboard preview locally
  ❯ 1. Exit and stop tasks
    2. Move to background and exit
    3. Stay
```

![창을 닫을 때 — 감시와 미리 보기판 서버가 함께 멈춘다는 알림](img/install-exit.webp)

같은 폴더에서 Claude Code를 다시 열고 한마디만 합니다.

```text
software-factory $ claude
❯ 소프트웨어 공장 실행해
⏺ Skill(software-factory)
⏺ Bash(bash install/doctor.sh --quick 2>&1 | tail -60)
⏺ Already installed → restart.
⏺ Bash(/usr/bin/python3 change-board/collector/launchd.py
       install 2>&1 | tail -5 …)
  ⎿  올림: com.example.changeboard.trial1214
       → …/change-board/collector/collect.py
       (1분마다 · 상태 …/.change-board/state)
⏺ Bash(bash .claude/tools/change/watch.sh)
  ⎿  Running in the background
⏺ Dashboard: CHANGEBOARD_CLIENT_ID is a placeholder
  → preview build.
⏺ Bash(… node change-board/dashboard/tools/build.mjs $D
       --preview .change-board/state/snapshot.json …)
  ⎿  built preview /tmp/claude-501/cb-preview (change 0개
     · 문서 0개 · 로컬 전용, 로그인 · 시트 없음)
⏺ 소프트웨어 공장이 열렸습니다. 이미 설치되어 있어서 다시
  시작만 했습니다.
  · 수집기 — 다시 올렸고 1분마다 돌고 있습니다. 다시 올린 뒤
    회차(20:48:39)도 오류 없이 지나갔습니다. 지금 change는
    0건입니다.
  · 감시 — 이 창의 백그라운드에서 돌고 있습니다. 대시보드에서
    누른 일이 들어오면 여기로 옵니다.
  · 시트 — https://docs.google.com/spreadsheets/d/…/edit
  · 대시보드 — 미리 보기판을 http://127.0.0.1:56668/ 에서
    브라우저로 열었습니다. 로컬 전용이고 로그인이 없으며,
    빌드한 시점의 화면만 보여 줍니다.
  · 지켜볼 저장소 — notes(notes-app) 하나입니다. 원격이 없어서
    로컬 main으로 병합합니다.
  이제 채팅으로 요청하시면 change로 만들어 진행하겠습니다.
```

28초 만에 끝났고, 아무것도 묻지 않았습니다. 점검에서 기본 설치 · 회사 값 · 지켜볼 저장소 · 구글 연결 · 시트가 모두 [통과]임을 확인한 뒤 설치 단계를 건너뛰고 수집기를 다시 올리고 감시와 미리 보기판만 실행했습니다. 남은 [실패] · [경고] · [사람]은 설치 때와 같은 내용으로 다시 안내했습니다. 당시에는 미리 보기판의 포트가 바뀌었습니다. 현재 템플릿은 작업 공간별 포트를 저장해 다음에 열 때도 같은 주소를 씁니다.

![다시 열기의 보고 — 수집기 · 감시 · 시트 · 대시보드 · 지켜볼 저장소(시트 주소는 가림)](img/install-reopen.webp)
</li>
<li markdown="block">**이제 첫 요청을 합니다.** 이제 이 작업 공간에서는 4장 이후에 설명한 방식으로 작업합니다. 기능을 부탁하면 change가 생기고, 수집기가 1분 안에 보드에 올립니다. 「스펙 · 설계 먼저 보고 싶어」라고 덧붙이면 계획 검토 요청이 되고([13장](plan-review.html)), 일이 끝난 change는 「검수 대기」에서 Accept합니다([14장](accept.html)). 다음 날 다시 일을 시작할 때도 그 폴더에서 「소프트웨어 공장 실행해」라고 합니다.
</li>
</ol>

## ② 화면에서(UI)

설치가 끝나면 두 가지 판의 대시보드를 쓸 수 있습니다.

| 판 | 여는 곳 | 로그인 | 할 수 있는 것 |
|---|---|---|---|
| 미리 보기판 | 이 맥의 로컬 주소(설치나 「열어 줘」 때 Claude가 알려 줌) | 없음 | 보기만 합니다. 빌드할 때의 스냅숏이므로, 최신 상태를 보려면 「미리 보기판 다시 빌드해 줘」 또는 「소프트웨어 공장 실행해」라고 말합니다 |
| 배포판 | 회사 사이트(또는 시험하는 동안 `localhost`) | 회사 구글 계정 | 승인 · 거절 · Accept · 피드백 · 새 요청 · 승인 요청과 질문에 답하기 |

설치 회차의 미리 보기판입니다. 화면 상단에 「소프트웨어 공장」과 「미리 보기 · 로컬 전용」 표시가 있고, 요약 칸 여섯 개(열린 change · 승인 기다림 · 검수 대기 · 병합 실패 · 미커밋 있음 · 오늘 바뀐 것)가 모두 0건입니다. 위쪽 탭은 「변경」 · 「질문 · 단순 작업」 · 「승인 요청」이고, 맨 아래에는 수집기 스냅숏의 시각이 적혀 있습니다.

![설치 직후 미리 보기판 — 제목 「소프트웨어 공장」, 「미리 보기 · 로컬 전용」, 아직 요청이 없어 모든 칸이 0건(가상의 example-org 데이터)](img/install-preview-board.webp)

첫 요청을 넣은 뒤의 보드 · 자세히 보기는 [12장](change-board.html)에, 배포판의 승인 · Accept 단추는 [13장](plan-review.html) · [14장](accept.html)에 있습니다. 이 회차에서는 웹 클라이언트 ID가 없어서 배포판을 만들지 않았습니다.

## ③ 만들어진 것 읽기

설치가 끝난 작업 공간에서 사람이 읽어 볼 항목은 다섯 가지입니다. 모두 Claude가 만들었고, 고칠 곳이 보이면 말로 고쳐 달라고 합니다.

### doctor 출력

`bash install/doctor.sh`는 아무것도 바꾸지 않고 한 줄에 하나씩 결과를 출력합니다. 여러 번 실행해도 됩니다. 설치 스킬은 처음과 끝에 이 명령을 실행하고, 「열어 줘」는 처음에 실행합니다.

| 표시 | 뜻 | 누가 |
|---|---|---|
| [통과] | 완료됐습니다 | — |
| [경고] | 작동하지만 고칠 것이 있습니다(예: 역할을 비워 둠, 영상 · 운영 값이 아직 자리표시자) | 그 기능을 쓸 때 |
| [실패] | 하네스가 작동하지 않거나 준비물이 깨졌습니다(예: 수집기가 등록되지 않음, 자리표시자가 남은 저장소 줄) | 대개 Claude가 고칩니다. 다른 파이썬으로 점검을 계속할 수 있는 시스템 파이썬 문제는 [경고]로 안내합니다 |
| [사람] | 사람만 할 수 있습니다(예: 웹 OAuth 클라이언트 ID) | 사람 |
| [선택] | 쓰지 않아도 됩니다(예: ffmpeg · whisper · codex) | — |

설치가 끝난 뒤 같은 폴더에서 doctor를 다시 실행했을 때 [통과]가 아닌 줄은 다음과 같습니다.

```text
[실패] 파이썬 — PATH 의 python3 가 표준 모듈(plistlib
       — pyexpat)을 못 읽음 · 이 점검은 /usr/bin/python3 로 돌림
[경고] .env 자리표시자 — 아직 <…> 인 이름 6개:
       CHANGEBOARD_CLIENT_ID, CHROME_DEBUG_PORT, DEPLOY_REPO,
       ELEVENLABS_VOICE_ID, PROD_URL, TECH_SPIKE_CODEX_MODEL
[경고] 자리표시자 — 169개 남음(파일 42개
       — .claude/memory/team-profile.md 14, …)
[경고] 역할 — owners.json 이 없음 — 「역할」 탭이 비면
       아무나 대시보드 단추를 누를 수 있음
[사람] 배포판 — CHANGEBOARD_CLIENT_ID 가 없음 — 회사
       로그인으로 여는 대시보드를 쓰려면 필요
합계: 통과 27 · 경고 3 · 실패 1 · 사람 1 · 선택 4
```

[실패] · [사람]이 하나라도 있으면 종료 코드는 1입니다. 값(토큰 · 비밀번호 · `.env` 값)은 출력하지 않고 이름 · 있음/없음 · 개수 · 경로만 출력합니다.

### `.env`

회사 값과 보드 설정값이 들어 있습니다. 커밋하지 않습니다. 세션을 열 때 이름에 KEY · TOKEN · SECRET · PASSWORD가 없는 값만 명령에 넘깁니다. 비밀값(내레이션 키 등)은 사람이 파일을 직접 열어 넣고, Claude는 이름만 안내합니다. 설치 회차에서 정한 보드 설정값은 다음과 같습니다.

```text
CHANGEBOARD_SHEET_TITLE="예시회사 소프트웨어 공장 — 시험"
# 비우면 시트 · 첨부를 공유하지 않음(나만 봄)
CHANGEBOARD_DOMAIN=
CHANGEBOARD_LABEL=com.example.changeboard.trial1214
# 읽기만 — 갱신한 토큰은 작업 공간에 사본
CHANGEBOARD_SOURCE_CRED_DIR=/Users/Shared/ax-bootstrap-1207/cred
# 아직 자리표시자 — 배포판을 만들 때(비밀값 아님)
CHANGEBOARD_CLIENT_ID=<…>
```

한 맥에 작업 공간이 여러 개 있으면 각 공간의 `CHANGEBOARD_LABEL`이 달라야 합니다. 라벨이 같으면 수집기 하나가 다른 작업 공간의 수집기를 덮어씁니다. doctor는 이 라벨의 수집기가 다른 작업 공간을 가리키면 [실패]로 알립니다. 이 회차의 맥에서도 다른 작업 공간의 수집기가 실행 중이었고, Claude는 해당 수집기들을 건드리지 않았다고 보고했습니다.

### `repos.json` 한 줄

```json
{"short": "notes", "repo": null,
 "paths": ["/Users/Shared/ax-bootstrap-1214/work/notes-app"]}
```

`short`는 change key의 앞부분(`notes/<change 이름>`)이고, `repo`가 `null`이면 원격이 없는 저장소이므로 Accept할 때 PR 없이 로컬 main에 병합합니다. 원격 저장소라면 `"example-org/notes-app"`처럼 적고, PR · CI · `gh`를 씁니다. 형식과 단계 계산은 [12장](change-board.html)에 있습니다.

### 1분마다 도는 수집기(launchd · systemd · crontab · 작업 스케줄러)

macOS에서는 수집기가 `~/Library/LaunchAgents/<라벨>.plist`로 1분마다 실행됩니다. Claude Code 창을 닫아도 계속 돌고, 「소프트웨어 공장 실행해」는 이를 다시 써서 올립니다(멈췄던 것도 다시 뜹니다). 「수집기 상태 보여 줘」라고 하면 Claude가 `schedule.py status`로 등록 여부 · 마지막 스냅숏이 몇 초 전인지 · 시트 연결 여부를 보여 줍니다. 현재 버전은 시트 주소를 출력하지 않습니다. 시험을 마치고 수집기를 내릴 때는 `schedule.py uninstall`을 씁니다. 이 회차에서도 녹화를 마친 뒤 같은 방법으로 수집기를 내렸습니다(당시 이름은 `launchd.py` — 지금도 같은 명령으로 동작합니다).

다른 운영체제에서는 같은 명령이 그 운영체제의 방법으로 등록합니다.

| 운영체제 | 등록되는 것 | 알아 둘 것 |
|---|---|---|
| macOS | launchd 사용자 작업 | 맥이 잠자면 쉬었다가 깨면 이어 돕니다 |
| Linux · WSL2(systemd 켬) | systemd 사용자 타이머(`<라벨>.timer` · `.service`) | 로그아웃 뒤에도 돌리려면 `loginctl enable-linger $USER` |
| Linux · WSL2(systemd 없음) | crontab 한 줄(끝에 `# changeboard:<라벨>`) | cron 데몬이 돌아야 합니다(`sudo service cron start`) |
| Windows(PowerShell) | 작업 스케줄러 작업(이름 = 라벨) | 창 없이(`pythonw`) 로그온한 동안 돌고, 노트북 배터리에서도 돕니다 |

등록할 방법이 없는 곳(컨테이너 등)에서는 창을 열어 둔 동안만 `schedule.py loop`로 돌립니다.

### 시트

첫 회차에 수집기가 `CHANGEBOARD_SHEET_TITLE`을 제목으로 시트를 만듭니다. 이 회차의 시트 제목은 「예시회사 소프트웨어 공장 — 시험」입니다(따로 정하지 않으면 회사 값을 넣은 「<회사 이름> 소프트웨어 공장」). 탭과 그 뜻은 [12장](change-board.html)과 같고, v1.8부터 「승인 요청」 · 「질문」 탭이 추가됐습니다. 시트 ID는 커밋하지 않습니다. 현재 버전은 설치 · 다시 열기 보고와 수집기 출력에 시트 주소를 표시하지 않습니다. 시트를 열려면 「시트 열어 줘」라고 말합니다. `python3 install/open-sheet.py`가 주소를 출력하지 않고 브라우저에서 엽니다. 아래 설치 기록의 시트 주소는 가려 두었습니다.

## 자주 겪는 함정

12월 7일과 12월 14일 두 회차에서 실제로 겪은 일입니다. 템플릿에서 고친 것은 「고침」으로 표시했습니다.

| 겪은 일 | 까닭 | 해결 방법 |
|---|---|---|
| 신뢰 질문에서 Enter만 눌렀더니 Claude Code가 닫힘(12-14) | 기본 선택이 「No, exit」 | 화살표로 「Yes, I trust this folder」를 고릅니다. 닫혔으면 같은 폴더에서 `claude`를 다시 엽니다 |
| doctor에 「파이썬」 [실패]가 남음(두 회차 모두) | Homebrew 파이썬 3.14의 pyexpat가 시스템 libexpat과 맞지 않음(맥 쪽 문제) | 고침(12-07) — doctor가 실행되는 파이썬으로 점검을 끝까지 하고, Claude는 `/usr/bin/python3`로 설치를 이어 갑니다. 추가 고침 — 정상 파이썬으로 점검을 계속할 수 있으면 [경고]로 안내합니다. 맥 전체의 파이썬 수리는 사람 몫입니다(`brew reinstall python@3.x`) |
| 「신뢰」를 묻지 않았는데 doctor가 신뢰 [경고]를 표시함(12-07) | 권한 모드에 따라 Claude Code가 신뢰 창을 띄우지 않음 | 고침 — 문구를 「신뢰 기록이 없음 · 묻지 않는 판이면 그대로」로 바꿨습니다 |
| 설치 직후 커밋하지 않은 파일이 하나 남음(12-07) | 설치 스크립트가 실행 권한을 바꾼 시험 파일이 git에서는 실행 권한이 없었음 | 고침 — git에도 실행 권한을 줬습니다 |
| 설치가 끝났는데 바뀐 파일이 51개 남음(12-14) | 자리표시자를 바꾼 파일 — 설치는 커밋하지 않고, 커밋할지 묻습니다(main이면 새 가지로) | 남겨 두려면 「새 가지로 커밋해 줘」, 되돌리려면 `git checkout .`(직전 커밋은 보고에 나옵니다) |
| 대시보드 시험이 Node 오류로 멈춤(12-07) | 미리 보기판 시험 한 곳만 Mermaid 파일이 없는 경우를 처리하지 않음(Claude가 같은 줄을 짚음) | 고침 — 다른 시험처럼 CDN에서 받습니다 |
| 창을 닫자 감시와 미리 보기판이 멈춤(12-14) | 둘 다 그 창의 백그라운드 작업(수집기는 launchd에 올라 있어 계속 돎) | 다음에 그 폴더에서 「소프트웨어 공장 실행해」 — 묻지 않고 다시 띄웁니다(이 회차 28초) |
| 미리 보기판 주소가 바뀜(12-14) | 띄울 때마다 빈 포트를 고름(8791 → 56668) | 고침 — `install/preview.py`가 기본 8791 또는 한 번 지정한 포트를 저장하고 같은 작업 공간의 서버만 재사용합니다. 충돌하면 다른 서버를 건드리지 않고 알립니다 |
| 승인 요청에 답할 대시보드가 없음(12-07) | 승인 단추가 있는 배포판을 올리는 일 자체가 승인 대상 | 로그인할 수 있는 배포판을 `localhost`에 먼저 띄우고 웹 클라이언트 원본에 그 주소를 넣습니다. 회사 사이트에 올리는 일은 그 대시보드에서 승인합니다 |
| 로그인 창에 `origin_mismatch`가 표시됨(12-07) | 「승인된 JavaScript 원본」에 주소가 없거나, `127.0.0.1`로 열었음 | 등록한 원본과 정확히 같은 주소(예: `http://localhost:8765`)로 엽니다. 콘솔에 입력한 뒤 반영되기까지 몇 분이 걸릴 수 있습니다 |
| 미리 보기판이 바뀌지 않음 | 빌드할 때의 스냅숏만 보여 줌 | 「미리 보기판 다시 빌드해 줘」나 「소프트웨어 공장 실행해」라고 하거나 배포판을 씁니다 |
| 화면 · 녹화에 시트 주소가 그대로 나옴(12-14) | 수집기 출력 · launchd 상태 · 설치와 다시 열기 보고가 시트 주소를 알려 줌 | 고침 — 수집기 · 상태 · doctor · 설치와 재시작 보고에서 주소를 숨깁니다. 「시트 열어 줘」는 브라우저에서만 엽니다. 시트 ID는 커밋하지 않습니다 |
| 자리표시자 개수의 앞뒤가 맞지 않음(12-14) | doctor와 치환 도구가 서로 다른 파일 범위를 셈 | 고침 — 파일 범위와 집계 규칙을 공유하고, 실제 치환 전후 개수를 출력합니다 |
| 빈 화면 안내가 오른쪽으로 치우침(12-14) | change가 없어도 열 열 개의 너비가 남음 | 고침 — 빈 화면은 한 열로 표시합니다 |
| Claude가 템플릿 코드를 고침(12-07) | 「이 작업 공간만 3.12로 맞춰 줘」처럼 범위를 넓게 말하면 설정값을 새로 만들기도 함 | 커밋 전에 바뀐 파일을 확인하고, 원하지 않는 변경은 말로 요청해 되돌립니다 |
| (다른 회사 사전 점검 12-18) Windows에서 `install.sh`가 `$'\r': command not found`로 멈춤 | `.gitattributes`가 없어 `core.autocrlf`가 `.sh`를 CRLF로 받음 | 고침(12-19) — `.gitattributes`로 `.sh` · `.py`는 LF, `.ps1`은 CRLF로 고정했습니다. 예전에 받은 폴더는 `git rm -r --cached -q . && git reset --hard`로 다시 받습니다 |
| (12-18) Windows에서 메모리 씨앗 45개가 엉뚱한 폴더(`-c-Users-…`)에 복사됨 | Git Bash 경로(`/c/Users/…`)로 이름을 계산함. Claude Code는 `C--Users-…`를 씀 | 고침(12-19) — 설치가 Claude Code와 같은 규칙으로 계산합니다(Windows 경로 · 저장소 기준 · `CLAUDE_CONFIG_DIR`) |
| (12-18) Windows · Linux에서 수집기 1분마다를 손으로 등록해야 함 · Windows에서 `import fcntl` 오류 | launchd 전용 · 맥 전용 파일 잠금 | 고침(12-19) — `schedule.py install`이 systemd 타이머 · crontab · 작업 스케줄러로 등록하고, 파일 잠금은 운영체제마다 맞는 방법을 씁니다 |
| (12-18) Linux(git 2.39 · lsof 없음)에서 수집기 시험 14건 실패 | git 2.40부터 있는 `merge-tree --quiet` · `lsof`에 기댐 | 고침(12-19) — git 2.38 · 2.39는 `--quiet` 없이, `lsof`가 없으면 `/proc`로 확인합니다 |
| 진행 메모가 영어로 나옴 | 모델이 진행 중 짧은 메모(「Fresh install. …」 「Already installed → restart.」)를 영어로 쓰기도 함 | 보고까지 영어로 바뀌면 「답은 한국어로 해 줘」라고 한 번 말합니다 |

## 확인 문제

1. 설치 스킬은 왜 회사 값을 단계마다 묻지 않고 한 메시지로 묻나요? (힌트: 사람의 대기 시간과 [경고]로 남겨도 되는 값)
2. doctor의 [실패]와 [사람]은 어떻게 다르고, 각각 누가 처리하나요? 이 회차에 남은 파이썬 문제는 누구 몫이며, 현재 버전은 왜 [경고]로 알리나요?
3. 같은 맥에 작업 공간을 두 개 세울 때 반드시 다르게 해야 하는 설정값은 무엇이고, 왜 그런가요?
4. 이미 설치된 폴더에서 「소프트웨어 공장 실행해」라고 하면 설치 스킬은 무엇을 하고, 무엇을 묻지 않나요? Claude Code 창을 닫아도 1분마다 수집이 계속되는 까닭은 무엇인가요?
5. `repos.json`의 `repo`가 `null`인 저장소에서 Accept하면 무엇이 일어나나요?
6. 처음 여는 폴더에서 신뢰 질문에 Enter만 누르면 어떻게 되나요? 신뢰해야 적용되는 것은 무엇인가요?

다음 [1장](evolution.html)에서는 이렇게 세운 환경이 어떤 불편을 거쳐 지금의 모습이 되었는지 살펴봅니다. 환경을 하나씩 직접 만들어 보고 싶다면 [2장](instructions.html)부터 따라 하면 됩니다.
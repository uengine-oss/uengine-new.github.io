# Ontologic Platform 문서

> Ontological Studio에서 만든 온톨로지를 서버에 올려 여러 사람이 함께 쓰는 방법을 설명합니다. 설치와 배포부터 질의, 앱, 액션, MCP 연결, 운영까지 다룹니다.

## Ontologic Platform이 하는 일

Ontological Studio는 한 사람이 자기 컴퓨터에서 온톨로지를 **만드는** 데스크톱 프로그램입니다. Ontologic Platform은 그렇게 만든 온톨로지를 조직이 **함께 쓰는** 서버입니다. 사용자는 아무것도 설치하지 않고 브라우저로 접속합니다.

| 구분 | Ontological Studio | Ontologic Platform |
|---|---|---|
| 쓰는 곳 | 만드는 사람의 PC | 서버. 사용자는 브라우저로 접속 |
| 하는 일 | 데이터 연결, 온톨로지 구축, 앱·액션·Agent 제작 | 질의, 앱 사용, 액션 승인·실행, 이력 조회, MCP 연결 |
| 로그인 | 없음 | 조직에서 쓰는 계정과 연동 |
| 권한 | 없음 | 프로젝트마다 보기·액션 계획·승인·관리 |
| 정의 수정 | 가능 | 불가능. Studio에서 고쳐 다시 발행 |

클래스, 관계, 앱, Agent의 정의는 Studio에서만 고칩니다. Platform은 발행된 정의를 받아서 쓰고, 접속 계정과 권한처럼 서버마다 다른 값만 따로 관리합니다.

## 전체 흐름

<ol class="steps" markdown="1">
<li markdown="1">**발행** — Studio에서 「Platform 으로 발행…」을 눌러 프로젝트를 올립니다([5장](publish.html)).</li>
<li markdown="1">**가져오기** — Platform 관리자가 목록에서 발행본을 골라 불러옵니다([6장](import.html)).</li>
<li markdown="1">**계정 정보 입력** — 데이터 소스와 업무 시스템의 접속 계정, LLM 키를 넣습니다([7장](credentials.html)).</li>
<li markdown="1">**활성화** — 버전을 활성화하고 사용자에게 권한을 줍니다([8장](versions.html), [16장](permissions.html)).</li>
<li markdown="1">**사용** — 사용자가 브라우저에서 묻고, 앱을 쓰고, 액션을 실행합니다([9장](browse.html)부터).</li>
</ol>

## 어디부터 읽을까요

<div class="cards" markdown="0">
<a href="tour.html"><b>처음 쓰는 사용자</b><span>로그인하고 화면 둘러보기</span></a>
<a href="ask.html"><b>질문하고 싶은 사용자</b><span>자연어 질의, 근거 확인, 대화 공유</span></a>
<a href="actions.html"><b>액션을 승인하는 담당자</b><span>계획, 승인, 실행, 취소</span></a>
<a href="mcp.html"><b>AI 도구를 연결하는 개발자</b><span>토큰 발급, Claude Code 연결, 도구 목록</span></a>
<a href="publish.html"><b>온톨로지를 만드는 사람</b><span>Studio에서 발행하고 변경분 받아오기</span></a>
<a href="import.html"><b>Platform 관리자</b><span>가져오기, 계정 정보, 활성화, 권한</span></a>
<a href="install.html"><b>서버를 설치하는 사람</b><span>요구 사항, 설정 파일, 서비스 등록</span></a>
<a href="accounts.html"><b>계정을 연동하는 사람</b><span>계정 시스템의 조건, 설정, 역할 연결</span></a>
<a href="faq.html"><b>문제가 생겼을 때</b><span>자주 묻는 질문과 용어</span></a>
</div>

온톨로지를 아직 만들어 보지 않았다면 [Ontological Studio 튜토리얼](../ontological-studio/)을 먼저 보세요. 클래스, 관계, 액션 같은 말은 그 튜토리얼에서 예제와 함께 설명합니다.

## 표기 약속

- 화면의 버튼과 메뉴 이름은 「불러오기」처럼 낫표로 씁니다. 메뉴 경로는 **관리 › 데이터 소스**처럼 씁니다.
- 명령과 설정 이름은 `platform.env`처럼 고정폭 글자로 씁니다.
- `<서버>`는 Platform을 설치한 서버의 주소로 바꿔 읽으세요.
- 화면 사진은 예제 프로젝트로 찍었습니다. 촬영한 시기가 달라서 왼쪽 메뉴 구성이 지금과 다른 사진이 있습니다. 메뉴 이름은 본문을 기준으로 보세요. 사진 속 「Process GPT」는 촬영할 때 연동한 계정 시스템의 이름입니다.

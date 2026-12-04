/**
 * 작업 흐름 대시보드 — 시트에 붙은(bound) Apps Script.
 *
 * - doGet: 웹 앱 화면(index.html). 웹 앱은 「배포한 사람으로 실행」 · 「도메인 안의 누구나」로 배포한다.
 * - getData: 화면이 google.script.run 으로 부른다. 「요청」 · 「단계 기록」을 머리글 이름으로 읽어
 *   대시보드가 쓰는 칸만 평범한 JSON 으로 돌려준다(메일 주소 · 전화번호는 가린다).
 * - onEdit(단순 트리거): 「검수」 · 「마케팅 승인」 체크를 사람이 바꾸면 체크한 사람 · 시각과
 *   「단계 기록」 한 행을 적는다. 「접수」(프로덕트 오너만 고칠 수 있는 칸)를 켜면 「접수자」에 체크한 사람의 메일 전체를 적는다.
 *   어떤 경우에도 예외를 밖으로 던지지 않는다.
 * - markAccept: 자세히 보기의 「접수」 단추 — 「프로덕트 오너」 탭에 메일이 있는 사람만(여기서 확인하고, 시트의 편집 보호도 막는다).
 *   「접수」 체크 · 「접수자」 = 누른 사람의 메일 · 「단계 기록」 한 행(메모 「접수함」). 그 뒤 임무 ID 는 sheet.py poll 이 붙인다.
 * - addFeedback: 자세히 보기의 피드백 입력창 → 그 건(임무 ID)의 「피드백」에 적고 「피드백 보내기」를 체크(시트에서 사람이 하는 것과
 *   같은 두 칸 — 다음 읽기 때 poll 이 피드백으로 읽고, 결과가 나온 뒤면 재작업으로 센다).
 * - markReview · markApprove: 자세히 보기의 「검수 후 마케팅 작업」 · 「검수 후 종료」 단추와 「마케팅 · 홈페이지」의 「홈페이지에 반영」(승인) 단추 → onEdit 가 시트에서 하는 것과 같은 일
 *   (「검수」 드롭다운 값 또는 승인 체크 · 검수자 · 승인자 = 누른 사람의 계정 이름 · 시각 · 「단계 기록」 한 행). 시트 밖에서(대시보드 · Sheets API) 바꾼 값에는
 *   onEdit 가 돌지 않으므로 여기서 한다. 2026-12-02 사용자 「시트에서 검수된 모든 이슈가 마케팅으로 넘어가지는 않는다. "검수후 마케팅 작업" 이라는 버튼이
 *   있고 검수 후 종료가 있다」 — 시트 v6 의 「검수」(X)는 드롭다운(검수 후 마케팅 작업 · 검수 후 종료, 빈 값 = 아직). 예전 체크(TRUE)는 「검수 후 마케팅 작업」.
 *   2026-12-03 사용자 「검수 종류가 있는데 이슈로 등록 이런 걸로도 좀 해야 될 것 같아 "이슈제기" 상태로 누가 제기했는지도」 — 시트 v7 의 셋째 값 「이슈 제기」:
 *   markReview({mode: 'issue', text}) 는 「검수」 = 이슈 제기 · 「검수자」 = 누른 사람(제기한 사람 — 앞서 남은 이름이 있어도 바꿈) · 「검수 시각」 · 「피드백」 칸 = 「이름: 내용」
 *   (아직 읽히지 않은 피드백이 있으면 그 아래에 덧붙임) · 「단계 기록」 단계 「이슈 제기」 · 메모 「이슈 제기: 첫 줄」. 내용 없이는 적지 않는다.
 * - requestVideo: 자세히 보기의 「데모 영상 만들기 요청」 · 「설명 영상 만들기 요청」 → 그 건(임무 ID)의 「영상 만들기」 · 「설명 영상 만들기」 체크와
 *   「단계 기록」 한 행(메모 「영상 요청 · 누가」). 대시보드를 쓸 수 있는 누구나. 다음 poll 이 그 체크를 원장(만들 영상)으로 옮긴다.
 * - addRequest: 대시보드의 「요청 추가」 폼 → 「요청」의 마지막으로 쓰인 행 다음에 한 행(구글 폼 응답과 같은 모양:
 *   요청 · 요청자 · 첨부 · 영상 두 칸 · 입력 완료 체크 · 적은 시각). 프로덕트 오너가 접수하면 sheet.py poll 이 다른 행처럼 받는다.
 * - setPublic: 자세히 보기의 「공개에서 숨기기」 · 「다시 공개」(프로덕트 오너만) → 「공개 제외」 탭의 그 임무 행(임무 ID · 숨김 · 누가 · 시각).
 *   누구나 보는 공개 보기(sheet.py 가 만드는 public.json 스냅숏)가 1분 안에 그 임무를 빼거나 다시 넣는다. 탭은 편집 보호로 프로덕트 오너만.
 * - getData 는 「공개 제외」(publicHidden — 프로덕트 오너가 단추 모양을 정함)와 「스크린샷」(shots — 연결된 PR 이 바꾼 그림, 공개 저장소의
 *   raw 주소)도 읽는다(탭이 없으면 빈 값).
 * - 첨부(2026-12-02 「내가올린 이미지 및 영상을 구글 드라이브에 항상 이슈 넘버에 맞춰서 폴더 만들어서 올려놔 … 대시보드나 엑셀에서 url 로
 *   연결해서 보게」): getData 가 행마다 attachments 를 돌려준다 — 그 행의 「첨부」 칸 링크와 「첨부」 탭(임무 ID · 폴더 · 파일, sheet.py 가
 *   씀)의 그 임무 행을 드라이브 ID 로 합친 것(폴더 먼저, 이름은 탭의 파일 이름). 자세히 보기의 「첨부」가 그린다.
 *
 * - 유형 · 검수자 평가(시트 v8, 2026-12-04 M-1203-15 · M-1203-14): getData 가 행마다 type(「요청」 「유형」 칸 — TYPES 가운데 하나, 없는 열 · 모르는 값은 빈 값)과
 *   reviewers(「검수자 평가」 탭 — sheet.py 가 원장에서 셈해 쓰는 읽기 전용 탭: 검수자마다 승인 · 놓침 · 잡아냄 · 지켜보는 중 · 유지율 · 잡아낸 비율 ·
 *   점수(하한) · 마지막 검수)와 reviewerTab(탭이 있는지)을 돌려준다. 탭이 없으면(v6 · v7) reviewers 는 빈 목록.
 *
 * - 병합 전 · 검수로 병합 · 버림(시트 v9, 2026-12-04): Claude 는 PR 을 스스로 병합하지 않는다. PR 작업이 끝나면 단계 「병합 전」이 되고 프로덕트 오너의 검수를
 *   기다린다. 「검수」(X) 드롭다운의 넷째 값 「버림(병합 안 함)」(REVIEW_MODES.drop)이 생기고, X~Y(검수 · 검수자)는 H~I(접수 · 접수자)처럼 편집 제한 보호로
 *   프로덕트 오너 + 시트 주인만 고칠 수 있다. 그래서 markReview 는 모든 갈래(마케팅 작업 · 종료 · 이슈 제기 · 버림)에서 누른 사람이 「프로덕트 오너」 탭에
 *   있는지 먼저 보고, 아니면 아무것도 쓰지 않는다(탭이 비어 있어도 거절 — markAccept 와 같음). markApprove(마케팅 승인)도 아래처럼 프로덕트 오너만.
 *   병합 단계(병합 전 · 병합 대기 · 운영 SQL 승인 필요 · 병합 실패)에서 이슈 제기가 아닌 검수는 「단계 기록」에 단계를 바꾸지 않고(지금 단계 그대로) 메모만 남긴다
 *   (MERGE_REVIEW_MEMO) — 병합 · 마케팅 준비 · 종료 · 버림 · 정리 필요 같은 실제 바뀜은 작업 보드(sheet.py · 수신기)가 병합하거나 PR 을 닫은 뒤에 적는다.
 *   버림은 다른 단계에서도 단계 그대로 · 메모 「버림(병합 안 함)」. 병합 단계의 검수와 버림은 검수자 · 검수 시각을 늘 지금 누른(고른) 사람 · 지금으로 적는다
 *   (수신기가 그 검수자가 프로덕트 오너인지 보고 병합하므로, 앞서 남은 이름이 있으면 바꾼다). onEdit 도 같은 기록을 남긴다.
 *

 * - 홈페이지에 반영 · 반영하지 않고 종결(2026-12-04 M-1204-14 사용자 「마케팅 준비가 완료된 건이다. 마케팅.홈페이지 부분에 홈페이지에 반영 버튼이
 *   있거나 홈페이지에 반영하지 않고 종결처리 버튼이 있어야」): 자세히 보기 「마케팅 · 홈페이지」 줄의 두 단추. 단계가 「마케팅 준비」 · 「마케팅 확인」
 *   (MKT_STAGES)일 때 프로덕트 오너만 고른다. 「홈페이지에 반영」 = markApprove(마케팅 승인 체크 · 승인자 · 시각 · 「단계 기록」 「승인함」 —
 *   「마케팅 준비」에서 고르면 미리 한 승인, 메모 「미리 승인함 — 준비되면 바로 반영」). 「반영하지 않고 종결」 = markReview({mode: 'close'}) —
 *   마케팅 단계에서만 「검수 후 마케팅 작업」을 「검수 후 종료」로 바꿀 수 있고(승인 전 · 반영 전), 검수자 · 시각은 누른 오너 · 지금,
 *   「단계 기록」 단계 「종료」 · 메모 「홈페이지 반영 없이 종결」. 시트에서 같은 값을 고르면 onEdit 도 같은 기록을 남긴다.
 *
 * - 보류(시트 v10, 2026-12-04 M-1204-16 사용자 「검수에서 "보류" 버튼을 줘서 보류상태로 바로 보내기 (이건 그냥 시트업데이트만 하면 됨.」):
 *   「검수」(X) 드롭다운의 다섯째 값 「보류」(REVIEW_MODES.hold). markReview({mode: 'hold'}) — 프로덕트 오너만, 끝난 건(HOLD_FINAL — 종료 ·
 *   홈페이지 반영 · 버림 · 정리 필요 · 버림 · 정리됨)이 아니면 어느 단계에서든(이미 고른 검수 값이 있어도 바꾼다): X 「보류」 · 검수자 · 시각은
 *   누른 오너 · 지금, 「단계 기록」 단계 「보류」 · 메모 「검수에서 보류 · 이름」. markReview({mode: 'release'}) = 「보류 풀기」 — X 가 「보류」일 때만
 *   X~Z 를 비우고 「단계 기록」에 단계 그대로 「보류 풀림 · 이름」. 상태 · 단계를 실제로 바꾸는 것은 작업 보드(수신기 — 모델 회차 없이 받기만,
 *   병합 · PR · 작업 트리는 그대로). 「보류」 값은 v10 시트(「파악한 의도 · 작업 계획」 머리글이 있음)에만 적는다 — 예전 드롭다운에는 그 값이 없다.
 *   시트에서 「보류」를 고르거나 비우면 onEdit 도 같은 기록을 남긴다.
 *
 * 열은 위치가 아니라 1행 머리글 이름으로 찾는다. 없는 열은 빈 값으로 본다.
 */

var REQ_SHEET = '요청';
var LOG_SHEET = '단계 기록';
var PO_SHEET = '프로덕트 오너';   // 접수할 수 있는 사람(이름 · 이메일 · 메모)
var PO_COLS = { name: '이름', email: '이메일' };
var HIDE_SHEET = '공개 제외';      // 공개 보기에서 뺄 임무(프로덕트 오너만 고칠 수 있는 탭)
var HIDE_COLS = { mid: '임무 ID', on: '숨김', who: '누가', at: '시각', memo: '메모' };
var SHOTS_SHEET = '스크린샷';      // 임무 ID · 그 임무의 PR 이 바꾼 그림 주소(한 줄에 하나, sheet.py push 가 씀)
var SHOTS_COLS = { mid: '임무 ID', urls: '스크린샷' };
var SHOTS_MAX = 12;
var ATTACH_SHEET = '첨부';         // 임무 ID · 폴더(임무 폴더 링크) · 파일(한 줄에 하나, 글 = 파일 이름 · 링크 = 드라이브 파일) — sheet.py push 가 씀
var ATTACH_COLS = { mid: '임무 ID', folder: '폴더', files: '파일' };
var ATTACH_FILES_MAX = 40;        // 임무마다 자세히 보기에 싣는 첨부(폴더 · 파일 · 링크)
// 임무 유형(시트 v8 「요청」 「유형」 — 오케스트레이터가 고르고 사람이 드롭다운으로 바꿀 수 있다). 「유형」 열이 없는 시트(v6 · v7)는 빈 값.
var TYPE_HEAD = '유형';
// 파악한 의도 · 작업 계획(시트 v10 「요청」 AK — 2026-12-04 M-1204-15): 담당자가 접수한 뒤 일을 시작하기 전에 적은 의도(「의도: …」 1~3줄 ·
// 「하지 않는 것: …」)와 번호 붙인 단계(「계획:」 아래 「1. …」), 끝 줄 「(적은 때 · N번째 계획)」 — sheet.py push 가 원장(board.py plan)에서 쓴다.
// 이 열이 없는 시트(v9 까지)는 빈 값이고 「시트에 없는 열」로 알리지 않는다.
var PLAN_HEAD = '파악한 의도 · 작업 계획';
var PLAN_MAX = 1800;
var TYPES = ['결함 수정', '기능 추가', '개선', '운영', '문서 · 영상', '조사'];
// 검수자 평가(시트 v8 — sheet.py 가 원장의 검수 기록으로 셈해 다시 쓰는 읽기 전용 탭). 1행 머리글, 2행부터 검수자마다 한 행 — 첫 빈 「검수자」에서 끝
// (그 아래는 「읽는 법」 설명). 비율 · 점수는 0~1 숫자(셀 서식 0%) 또는 빈칸(셈할 수 없음). 「알 수 없음」 = 검수자 이름 없이 받은 승인(점수에서 뺌).
var REVIEWERS_SHEET = '검수자 평가';
var REVIEWERS_COLS = { name: '검수자', approvals: '승인', escaped: '놓침', caught: '잡아냄', watching: '지켜보는 중',
  held: '유지율', catchRate: '잡아낸 비율', score: '점수(하한)', last: '마지막 검수' };
var REVIEWER_UNKNOWN = '알 수 없음';
var REVIEWERS_MAX = 100;
var SHOT_URL_RE = /^https:\/\/raw\.githubusercontent\.com\/[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*\/[0-9a-f]{7,40}\/[^\s?#]+\.(?:png|jpe?g|webp|gif)$/i;
var TZ = 'Asia/Seoul';

/** 「요청」 머리글(대시보드가 읽는 것). */
var REQ_COLS = {
  text: '요청',
  requester: '요청자',
  at: '적은 시각',
  mid: '임무 ID',
  state: '상태',
  stage: '단계',
  rework: '재작업',
  feedback: '피드백 상태',
  fbText: '피드백',
  fbSend: '피드백 보내기',
  reviewed: '검수',
  reviewer: '검수자',
  reviewedAt: '검수 시각',
  marketing: '마케팅 · 홈페이지',
  approved: '마케팅 승인',
  approver: '마케팅 승인자',
  approvedAt: '마케팅 승인 시각',
  done: '입력 완료',
  demo: '영상 만들기',
  explain: '설명 영상 만들기',
  accepted: '접수',
  accepter: '접수자',
  updated: '갱신 시각',
  pr: 'PR',
  commit: '커밋',
  spec: '스펙',
  video: '영상',
  live: '운영 반영 · 링크',
  attach: '첨부',
  doing: '지금 하는 일',
  decision: '결정 · 기다리는 것'
};

/** 「요청 추가」가 쓰는 사람 칸(구글 폼 응답이 쓰는 칸과 같다). */
var FORM_COLS = {
  text: '요청',
  requester: '요청자',
  attach: '첨부',
  demo: '영상 만들기',
  explain: '설명 영상 만들기',
  done: '입력 완료',
  at: '적은 시각',
  mid: '임무 ID'
};
var REQUEST_MAX = 4000;
var ATTACH_MAX = 21;   // 「첨부」 칸 링크: 대시보드가 올린 파일 20개 + 그 드라이브 폴더 하나
// 결정 기록(D-MMDD-NN)은 process-gpt 저장소의 달마다 한 파일에 있다
var DECISIONS_URL = 'https://github.com/uengine-oss/process-gpt/blob/main/docs/decisions/';

/** 「단계 기록」 머리글(이 순서로 새로 만든다). */
var LOG_HEAD = ['시각', '임무 ID', '행', '단계', '이전 단계', '누가', '메모'];
var LOG_COLS = { at: '시각', mid: '임무 ID', row: '행', stage: '단계', prev: '이전 단계', who: '누가', memo: '메모' };

var LINK_KEYS = ['marketing', 'pr', 'commit', 'spec', 'video', 'live', 'attach'];
// 「검수」(X) 드롭다운의 값 — v6 두 값, v7 「이슈 제기」, v9 「버림(병합 안 함)」, v10 「보류」. 예전 체크 칸의 TRUE 는 marketing 으로 읽는다.
var REVIEW_MODES = { marketing: '검수 후 마케팅 작업', close: '검수 후 종료', issue: '이슈 제기', drop: '버림(병합 안 함)', hold: '보류' };
// 보류(시트 v10, M-1204-16): 끝난 건에는 걸지 않는다. 「단계 기록」 메모는 「검수에서 보류 · 이름」 · 「보류 풀림 · 이름」
var HOLD_STAGE = '보류';
var HOLD_FINAL = ['종료', '홈페이지 반영', '버림 · 정리 필요', '버림 · 정리됨'];
var HOLD_MEMO = '검수에서 보류';
var HOLD_RELEASE_MEMO = '보류 풀림';
// 「단계 기록」에 남기는 행. 버림은 단계를 바꾸지 않는다(stage 빈 값 = 지금 단계 그대로 — PR 을 닫는 것은 작업 보드).
var REVIEW_LOG = { marketing: { stage: '마케팅 준비', memo: '검수함' }, close: { stage: '종료', memo: '검수 후 종료' },
  issue: { stage: '이슈 제기', memo: '이슈 제기' }, drop: { stage: '', memo: '버림(병합 안 함)' } };
// 병합 단계(시트 v9): 여기서 이슈 제기가 아닌 검수는 단계를 바꾸지 않는다 — 병합은 작업 보드(수신기)가 하고 실제 바뀜을 그때 적는다
var MERGE_STAGES = ['병합 전', '병합 대기 · 운영 SQL 승인 필요', '병합 실패'];
var MERGE_REVIEW_MEMO = { marketing: '검수함(검수 후 마케팅 작업) — 병합은 작업 보드가 함', close: '검수함(검수 후 종료) — 병합은 작업 보드가 함',
  drop: '버림(병합 안 함) — PR 을 닫고 작업 트리는 남김' };
// 마케팅 단계(2026-12-04 M-1204-14): 프로덕트 오너가 「마케팅 · 홈페이지」에서 「홈페이지에 반영」(= 마케팅 승인) 또는
// 「반영하지 않고 종결」(= 「검수」를 「검수 후 종료」로 바꿈)을 고르는 단계. 「마케팅 준비」에서 고른 반영은 미리 한 승인이다.
var MKT_STAGES = ['마케팅 준비', '마케팅 확인'];
var LIVE_STAGE = '홈페이지 반영';
var APPROVE_MEMO = '승인함';
var APPROVE_EARLY_MEMO = '미리 승인함 — 준비되면 바로 반영';
var NO_HOME_MEMO = '홈페이지 반영 없이 종결';
var ISSUE_MAX = 2000;
// 보는 사람이 여럿이어도 시트를 1분에 한 번만 읽는다(onEdit 가 체크를 적으면 지운다).
var CACHE_KEY = 'dash:data:v2';
var CACHE_SECONDS = 60;
var TITLE_MAX = 120;
var BODY_MAX = 600;   // 자세히 보기의 요청 전문(캐시 100KB 안에 들도록 줄인다)
var NOTE_MAX = 400;
var MAX_LINKS_PER_CELL = 12;

/* ───────────────────────── 웹 앱 ───────────────────────── */

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('작업 흐름 대시보드')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * 화면이 부르는 함수. Date 같은 값은 넘기지 않는다(google.script.run 이 통째로 null 을 돌려주는 일을 막으려고
 * 마지막에 JSON 으로 한 번 걸러 평범한 값만 남긴다).
 * force 가 참이면(「새로 읽기」 단추) 캐시를 건너뛰고 시트를 바로 읽는다.
 */
function getData(force) {
  var cache = null;
  try { cache = CacheService.getScriptCache(); } catch (e0) { cache = null; }
  if (cache && force !== true) {
    try {
      var hit = cache.get(CACHE_KEY);
      if (hit) return JSON.parse(hit);
    } catch (e1) {}
  }
  var out = readAll_();
  if (cache && out.ok) {
    try { cache.put(CACHE_KEY, JSON.stringify(out), CACHE_SECONDS); } catch (e2) {} // 100KB 를 넘으면 캐시 없이
  }
  return out;
}

function readAll_() {
  var now = new Date();
  var out = {
    ok: true,
    readAt: fmtTime_(now),
    now: now.getTime(),
    tz: TZ,
    title: '',
    rows: [],
    owners: [],
    events: [],
    reviewers: [],
    reviewerTab: false,
    missing: [],
    warnings: []
  };
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    out.title = mask_(ss.getName());
    var owners = readOwners_(ss);
    // 프로덕트 오너 이름만 내보낸다(메일은 넘기지 않음 — 「누가 접수할 수 있나」를 보여 주려고)
    out.owners = owners.map(function (o) { return o.name; });
    readRequests_(ss, out, owners, readHidden_(ss), readShots_(ss), readAttachTab_(ss));
    readLog_(ss, out);
    readReviewers_(ss, out);
  } catch (err) {
    out.ok = false;
    out.error = String((err && err.message) || err).slice(0, 300);
  }
  return JSON.parse(JSON.stringify(out));
}

/** 「공개 제외」 → {임무 ID: true} — 숨김이 체크됐거나 비어 있는 행(체크를 푼 행은 다시 공개). 탭이 없으면 빈 사전. */
function readHidden_(ss) {
  var out = {};
  var sh = ss && ss.getSheetByName(HIDE_SHEET);
  if (!sh) return out;
  var lastRow = sh.getLastRow(), lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return out;
  var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], HIDE_COLS);
  if (idx.mid < 0) return out;
  var vals = sh.getRange(2, 1, lastRow - 1, lastCol).getValues();
  var shown = sh.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
  for (var i = 0; i < vals.length; i++) {
    var mid = String(shown[i][idx.mid] || '').trim().split(/\s+/)[0];
    if (!mid) continue;
    var on = idx.on >= 0 ? vals[i][idx.on] : '';
    if (on === false || String(on).trim().toUpperCase() === 'FALSE') delete out[mid];
    else out[mid] = true;
  }
  return out;
}

/** 「스크린샷」 → {임무 ID: [{url, name}]} — 공개 저장소의 raw 그림 주소만(SHOT_URL_RE), 임무마다 SHOTS_MAX 개까지. */
function readShots_(ss) {
  var out = {};
  var sh = ss && ss.getSheetByName(SHOTS_SHEET);
  if (!sh) return out;
  var lastRow = sh.getLastRow(), lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return out;
  var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], SHOTS_COLS);
  if (idx.mid < 0 || idx.urls < 0) return out;
  var shown = sh.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
  for (var i = 0; i < shown.length; i++) {
    var mid = String(shown[i][idx.mid] || '').trim();
    if (!mid) continue;
    var list = out[mid] = out[mid] || [];
    String(shown[i][idx.urls] || '').split(/\s+/).forEach(function (u) {
      if (list.length >= SHOTS_MAX || !SHOT_URL_RE.test(u)) return;
      var name = decodeURIComponent(u.split('/').pop() || '').slice(0, 80);
      if (!list.some(function (x) { return x.url === u; })) list.push({ url: u, name: name });
    });
  }
  return out;
}

/**
 * 「첨부」 → {임무 ID: {folders: [{label, url}], files: [{label, url}]}} — 폴더 · 파일 칸의 리치 텍스트 링크(글 = 파일 이름).
 * 탭이 없으면 빈 사전. 임무마다 ATTACH_FILES_MAX 개까지.
 */
function readAttachTab_(ss) {
  var out = {};
  var sh = ss && ss.getSheetByName(ATTACH_SHEET);
  if (!sh) return out;
  var lastRow = sh.getLastRow(), lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return out;
  var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], ATTACH_COLS);
  if (idx.mid < 0) return out;
  var n = lastRow - 1;
  var shown = sh.getRange(2, 1, n, lastCol).getDisplayValues();
  var col = function (k) {
    if (idx[k] < 0) return null;
    var rg = sh.getRange(2, idx[k] + 1, n, 1), rich = null, formulas = null;
    try { rich = rg.getRichTextValues(); } catch (e1) { rich = null; }
    try { formulas = rg.getFormulas(); } catch (e2) { formulas = null; }
    return { rich: rich, formulas: formulas };
  };
  var F = col('folder'), L = col('files');
  for (var i = 0; i < n; i++) {
    var mid = String(shown[i][idx.mid] || '').trim().split(/\s+/)[0];
    if (!mid) continue;
    var e = out[mid] = out[mid] || { folders: [], files: [] };
    if (F) e.folders = e.folders.concat(cellLinks_(F, i, cellStr_(shown[i], idx.folder), 4));
    if (L) e.files = e.files.concat(cellLinks_(L, i, cellStr_(shown[i], idx.files), ATTACH_FILES_MAX)).slice(0, ATTACH_FILES_MAX);
  }
  return out;
}

/** 드라이브 주소 → {kind: 'folder' | 'file' | 'link', id}. 폴더 · 파일 주소의 여러 모양(공유 · 폼 응답 · 열기)을 한 ID 로 알아본다. */
function driveRef_(url) {
  var u = String(url || ''), m;
  if ((m = u.match(/^https:\/\/drive\.google\.com\/(?:drive\/(?:u\/\d+\/)?folders\/|embeddedfolderview\?(?:[^#]*&)?id=)([A-Za-z0-9_-]{10,})/))) return { kind: 'folder', id: m[1] };
  if ((m = u.match(/^https:\/\/drive\.google\.com\/(?:file\/(?:u\/\d+\/)?d\/|open\?(?:[^#]*&)?id=|uc\?(?:[^#]*&)?id=)([A-Za-z0-9_-]{10,})/))) return { kind: 'file', id: m[1] };
  return { kind: 'link', id: '' };
}

/**
 * 자세히 보기의 「첨부」: 「첨부」 탭의 그 임무 행(폴더 · 파일 — 이름이 있다) + 그 행의 「첨부」 칸 링크(대시보드 · 폼이 적은 주소)를
 * 드라이브 ID 로 합친다. → [{kind: 'folder' | 'file' | 'link', id, name, url}] — 폴더, 파일, 그 밖의 링크 순. 이름을 모르면 빈 글.
 */
function mergeAttach_(colLinks, tab) {
  var out = [], seen = {};
  var put = function (l, fromTab) {
    var ref = driveRef_(l && l.url);
    var url = ref.kind === 'folder' ? 'https://drive.google.com/drive/folders/' + ref.id
      : ref.kind === 'file' ? 'https://drive.google.com/file/d/' + ref.id + '/view' : safeUrl_(l && l.url);
    if (!url) return;
    var key = ref.id ? ref.kind + ':' + ref.id : 'u:' + url;
    var name = l.label && l.label !== l.url ? String(l.label).slice(0, 120) : '';
    if (seen[key]) { if (fromTab && name) seen[key].name = name; return; }
    if (out.length >= ATTACH_FILES_MAX) return;
    out.push(seen[key] = { kind: ref.kind, id: ref.id, name: name, url: url });
  };
  if (tab) {
    (tab.folders || []).forEach(function (l) { put(l, true); });
    (tab.files || []).forEach(function (l) { put(l, true); });
  }
  (colLinks || []).forEach(function (l) { put(l, false); });
  var rank = { folder: 0, file: 1, link: 2 };
  return out.map(function (x, i) { return [x, i]; })
    .sort(function (a, b) { return rank[a[0].kind] - rank[b[0].kind] || a[1] - b[1]; })
    .map(function (p) { return p[0]; });
}

function readRequests_(ss, out, owners, hidden, shots, attachTab) {
  hidden = hidden || {};
  shots = shots || {};
  attachTab = attachTab || {};
  var sh = ss.getSheetByName(REQ_SHEET);
  if (!sh) {
    out.warnings.push('「' + REQ_SHEET + '」 탭이 없습니다.');
    return;
  }
  var lastRow = sh.getLastRow();
  var lastCol = sh.getLastColumn();
  if (lastRow < 1 || lastCol < 1) return;

  var header = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
  var idx = headerIndex_(header, REQ_COLS);
  Object.keys(REQ_COLS).forEach(function (k) {
    if (idx[k] < 0) out.missing.push(REQ_COLS[k]);
  });
  // 「유형」은 시트 v8 부터 — 없는 열을 「시트에 없는 열」로 알리지 않는다(v6 · v7 시트도 그대로 쓴다)
  var typeCol = headerIndex_(header, { type: TYPE_HEAD }).type;
  var planCol = headerIndex_(header, { plan: PLAN_HEAD }).plan;   // v10 부터(없으면 -1 → 빈 값)
  if (lastRow < 2) return;

  var n = lastRow - 1;
  var range = sh.getRange(2, 1, n, lastCol);
  var values = range.getValues();
  var shown = range.getDisplayValues();

  // 링크 칸: 리치 텍스트 링크(여러 개) · =HYPERLINK · 글 속 주소
  var links = {};
  LINK_KEYS.forEach(function (k) {
    if (idx[k] < 0) return;
    var col = sh.getRange(2, idx[k] + 1, n, 1);
    var rich = null, formulas = null;
    try { rich = col.getRichTextValues(); } catch (e1) { rich = null; }
    try { formulas = col.getFormulas(); } catch (e2) { formulas = null; }
    links[k] = { rich: rich, formulas: formulas };
  });

  for (var i = 0; i < n; i++) {
    var v = values[i], s = shown[i];
    var text = cellStr_(s, idx.text);
    var mid = cellStr_(s, idx.mid);
    if (!text && !mid) continue; // 빈 행

    var row = {
      row: i + 2,
      text: firstLine_(text),
      requester: person_(cellStr_(s, idx.requester)),
      at: cellTime_(v, s, idx.at),
      mid: mask_(mid),
      state: cellStr_(s, idx.state),
      stage: cellStr_(s, idx.stage),
      rework: cellInt_(v, s, idx.rework),
      feedback: mask_(cellStr_(s, idx.feedback)).slice(0, 60),
      reviewMode: idx.reviewed < 0 ? '' : reviewMode_(v[idx.reviewed]),   // 'marketing' · 'close' · 'issue' · 'drop' · 'hold'(v10 보류) · ''
      reviewer: person_(cellStr_(s, idx.reviewer)),
      reviewedAt: cellTime_(v, s, idx.reviewedAt),
      approved: cellBool_(v, idx.approved),
      approver: person_(cellStr_(s, idx.approver)),
      approvedAt: cellTime_(v, s, idx.approvedAt),
      updated: cellTime_(v, s, idx.updated),
      body: clip_(mask_(text), BODY_MAX),
      doing: clip_(mask_(cellStr_(s, idx.doing)), NOTE_MAX),
      decision: clip_(mask_(cellStr_(s, idx.decision)), NOTE_MAX),
      fbText: clip_(mask_(cellStr_(s, idx.fbText)), NOTE_MAX),
      fbPending: cellBool_(v, idx.fbSend),
      done: cellBool_(v, idx.done),
      // 만들 영상: 시트의 체크(D · E)와, 원장에서 만들기로 했지만 아직 없는 영상(「영상」 칸의 「… (만들 예정)」 — sheet.py 가 적음)
      demo: cellBool_(v, idx.demo),
      explain: cellBool_(v, idx.explain),
      videoOwed: { demo: /데모 영상 \(만들 예정\)/.test(cellStr_(s, idx.video)), explain: /설명 영상 \(만들 예정\)/.test(cellStr_(s, idx.video)) },
      accepted: cellBool_(v, idx.accepted),
      accepter: person_(cellStr_(s, idx.accepter)),
      type: typeOf_(cellStr_(s, typeCol)),
      plan: clip_(mask_(cellStr_(s, planCol)), PLAN_MAX)
    };
    // 접수가 프로덕트 오너의 것인가(접수자 메일이 명단에 있음) — 임무 ID 가 붙기 전 「곧 접수됨」 · 「확인 필요」를 가르는 데만 쓴다
    row.reviewed = !!row.reviewMode;
    row.acceptOk = !!(row.accepted && ownerOf_(owners, cellStr_(s, idx.accepter)));
    row.publicHidden = !!(mid && hidden[mid]);   // 「공개 제외」 — 공개 보기에서 빠진 임무
    row.shots = mid && shots[mid] ? shots[mid] : [];
    row.decisions = decisionLinks_(row.decision, row.at);
    if (row.body === row.text) row.body = ''; // 한 줄짜리 요청은 제목과 같다 — 두 번 보내지 않는다(캐시 100KB)
    LINK_KEYS.forEach(function (k) {
      row[k] = idx[k] < 0 ? [] : cellLinks_(links[k], i, cellStr_(s, idx[k]), k === 'attach' ? ATTACH_MAX : MAX_LINKS_PER_CELL);
    });
    // 첨부: 그 행의 「첨부」 칸 + 「첨부」 탭의 그 임무 행(드라이브 폴더 · 파일 이름)
    row.attachments = mergeAttach_(row.attach, mid ? attachTab[mid] : null);
    out.rows.push(row);
  }
}

function readLog_(ss, out) {
  var sh = ss.getSheetByName(LOG_SHEET);
  if (!sh) {
    out.warnings.push('「' + LOG_SHEET + '」 탭이 아직 없습니다. 단계에 머문 시간은 갱신 시각으로 어림합니다.');
    return;
  }
  var lastRow = sh.getLastRow();
  var lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return;
  var header = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
  var idx = headerIndex_(header, LOG_COLS);
  if (idx.at < 0 || idx.stage < 0) {
    out.warnings.push('「' + LOG_SHEET + '」 머리글(시각 · 단계)을 찾지 못했습니다.');
    return;
  }
  var range = sh.getRange(2, 1, lastRow - 1, lastCol);
  var values = range.getValues();
  var shown = range.getDisplayValues();
  for (var i = 0; i < values.length; i++) {
    var v = values[i], s = shown[i];
    var at = cellTime_(v, s, idx.at);
    if (!at) continue;
    out.events.push({
      at: at,
      mid: mask_(cellStr_(s, idx.mid)),
      row: cellInt_(v, s, idx.row),
      stage: cellStr_(s, idx.stage),
      prev: cellStr_(s, idx.prev),
      who: person_(cellStr_(s, idx.who)),
      memo: mask_(cellStr_(s, idx.memo)).slice(0, 200)
    });
  }
}

/** 「유형」 칸의 글 → TYPES 가운데 하나(띄어쓰기 · 가운뎃점 모양은 가리지 않음) 또는 빈 값. */
function typeOf_(s) {
  var k = normHead_(s);
  if (!k) return '';
  for (var i = 0; i < TYPES.length; i++) if (normHead_(TYPES[i]) === k) return TYPES[i];
  return '';
}

/** 비율 칸(0~1 숫자, 셀 서식 0%) → 0~1 또는 null(빈칸 · 셈할 수 없음). 글로 적힌 「49%」 · 「0.49」도 읽는다. */
function ratio_(v, shown) {
  var x = NaN;
  if (typeof v === 'number') x = v;
  else {
    var t = String(v == null || v === '' ? shown || '' : v).trim();
    if (!t) return null;
    var m = t.match(/^(-?\d+(?:\.\d+)?)\s*%$/);
    x = m ? parseFloat(m[1]) / 100 : parseFloat(t);
  }
  if (!isFinite(x)) return null;
  return Math.max(0, Math.min(1, x));
}

/**
 * 「검수자 평가」(시트 v8) → out.reviewers: [{name, approvals, escaped, caught, watching, held, catchRate, score, last, unknown}] ·
 * out.reviewerTab. 2행부터 첫 빈 「검수자」까지(그 아래 「읽는 법」은 읽지 않음). 시트가 정한 순서(점수 높은 순, 「알 수 없음」은 끝) 그대로.
 * 「알 수 없음」(검수자 이름 없이 받은 승인)은 건수만 — 비율 · 점수는 null. 탭이 없으면 빈 목록(v6 · v7).
 */
function readReviewers_(ss, out) {
  var sh = ss && ss.getSheetByName(REVIEWERS_SHEET);
  if (!sh) return;
  var lastRow = sh.getLastRow(), lastCol = sh.getLastColumn();
  if (lastRow < 1 || lastCol < 1) return;
  var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], REVIEWERS_COLS);
  if (idx.name < 0) {
    out.warnings.push('「' + REVIEWERS_SHEET + '」 머리글(검수자)을 찾지 못했습니다.');
    return;
  }
  out.reviewerTab = true;
  if (lastRow < 2) return;
  var range = sh.getRange(2, 1, lastRow - 1, lastCol);
  var values = range.getValues(), shown = range.getDisplayValues();
  for (var i = 0; i < values.length && out.reviewers.length < REVIEWERS_MAX; i++) {
    var v = values[i], s = shown[i];
    var raw = cellStr_(s, idx.name);
    if (!raw) break;
    var unknown = raw === REVIEWER_UNKNOWN;
    var rate = function (k) { return unknown || idx[k] < 0 || idx[k] >= v.length ? null : ratio_(v[idx[k]], s[idx[k]]); };
    out.reviewers.push({
      name: unknown ? REVIEWER_UNKNOWN : person_(raw),
      approvals: cellInt_(v, s, idx.approvals),
      escaped: cellInt_(v, s, idx.escaped),
      caught: cellInt_(v, s, idx.caught),
      watching: cellInt_(v, s, idx.watching),
      held: rate('held'),
      catchRate: rate('catchRate'),
      score: rate('score'),
      last: cellTime_(v, s, idx.last),
      unknown: unknown
    });
  }
}

/* ───────────────────────── 요청 추가(대시보드의 폼) ───────────────────────── */

/** 보는 사람의 이름 — 「요청 추가」 폼의 요청자 칸 · 피드백 앞에 들어간다. Google 로그인의 이름이 있으면 그것(웹 판: Session 이 getName 을 준다),
 *  없으면 계정 이름(메일의 @ 앞). 메일 주소는 넘기지 않는다. */
function viewerName_() {
  try {
    var u = Session.getActiveUser();
    if (u && typeof u.getName === 'function') {
      var n = String(u.getName() || '').replace(/\s+/g, ' ').trim();
      if (n && n.indexOf('@') < 0) return n.slice(0, 40);
    }
  } catch (e) {}
  return editorName_(null);
}
function whoAmI() {
  var email = editorEmail_(null);
  var owners = [];
  try { owners = readOwners_(SpreadsheetApp.getActiveSpreadsheet()); } catch (e) { owners = []; }
  return { name: viewerName_(), account: editorName_(null), owner: !!(email && ownerOf_(owners, email)) };
}

/* ───────────────────────── 프로덕트 오너 · 접수 ───────────────────────── */

/**
 * 자세히 보기의 「데모 영상 만들기 요청」 · 「설명 영상 만들기 요청」 → 그 건(임무 ID)의 「영상 만들기」 · 「설명 영상 만들기」 체크 · 「단계 기록」 한 행
 * (단계는 그대로, 메모 「영상 요청 · 누가 · 종류」). 이미 체크돼 있으면 아무것도 바꾸지 않는다. 다음 poll 이 체크를 원장의 만들 영상으로 옮기고,
 * 그다음 밀어 넣기가 「영상」 칸에 「… (만들 예정)」을 적는다. → {ok, row, already?} 또는 {ok: false, error}
 */
var VIDEO_KIND_COLS = { demo: 'demo', explain: 'explain' };
var VIDEO_KIND_NAME = { demo: '데모 영상', explain: '설명 영상' };
function requestVideo(req) {
  req = req || {};
  var mid = String(req.mid == null ? '' : req.mid).trim();
  var kind = VIDEO_KIND_COLS[req.kind] ? req.kind : '';
  if (!kind) return { ok: false, error: '어떤 영상인지(데모 · 설명) 알 수 없어요.' };
  if (!mid) return { ok: false, error: '접수된 건(임무 ID 가 있는 건)에만 요청할 수 있어요.' };
  var who = viewerName_() || '(이름 없음)';
  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (!lock.tryLock(15000)) return { ok: false, error: '다른 사람이 시트를 고치는 중이에요. 잠시 뒤 다시 눌러 주세요.' };
  } catch (eL) {
    return { ok: false, error: '잠금을 얻지 못했어요. 잠시 뒤 다시 눌러 주세요.' };
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(REQ_SHEET);
    if (!sh) return { ok: false, error: '「' + REQ_SHEET + '」 탭이 없습니다.' };
    var lastCol = sh.getLastColumn(), lastRow = sh.getLastRow();
    var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], REQ_COLS);
    var col = idx[VIDEO_KIND_COLS[kind]];
    if (idx.mid < 0 || col < 0) return { ok: false, error: '「임무 ID」 · 「' + REQ_COLS[kind] + '」 머리글을 찾지 못했습니다.' };
    if (lastRow < 2) return { ok: false, error: '그 건을 찾지 못했어요.' };
    var mids = sh.getRange(2, idx.mid + 1, lastRow - 1, 1).getDisplayValues();
    var r = -1;
    var hint = parseInt(req.row, 10);
    if (hint >= 2 && hint <= lastRow && String(mids[hint - 2][0]).trim() === mid) r = hint;
    for (var i = 0; r < 0 && i < mids.length; i++) if (String(mids[i][0]).trim() === mid) r = i + 2;
    if (r < 0) return { ok: false, error: '그 건(' + mid + ')을 시트에서 찾지 못했어요.' };
    var cell = sh.getRange(r, col + 1);
    if (isTrue_(cell.getValue())) return { ok: true, row: r, already: true };
    cell.setValue(true);
    var cellStage = idx.stage >= 0 ? String(sh.getRange(r, idx.stage + 1).getDisplayValue()).trim() : '';
    var log = ensureLog_(ss);
    var lastStage = lastLoggedStage_(log, mid, r) || cellStage;
    appendLog_(log, { at: fmtTime_(new Date()), mid: mid, row: r, stage: lastStage, prev: lastStage, who: who, memo: '영상 요청 · ' + who + ' · ' + VIDEO_KIND_NAME[kind] });
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, row: r };
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err).slice(0, 200) };
  } finally {
    try { lock.releaseLock(); } catch (eR) {}
  }
}

/**
 * 자세히 보기의 「공개에서 숨기기」 · 「다시 공개」(프로덕트 오너만) → 「공개 제외」 탭: 그 임무 행이 있으면 숨김 · 누가 · 시각을 바꾸고,
 * 없으면(숨길 때만) 마지막 행 다음에 한 행(임무 ID · 숨김 ✓ · 누가 · 시각). 탭은 편집 보호로 프로덕트 오너 + 시트 주인만 고칠 수 있다.
 * sheet.py poll 이 1분 안에 바뀐 것을 보고 공개 스냅숏을 다시 올린다. → {ok, hidden, already?} 또는 {ok: false, error}
 */
function setPublic(req) {
  req = req || {};
  var mid = String(req.mid == null ? '' : req.mid).trim();
  var hide = req.hide === true;
  if (!/^M-[A-Za-z0-9][A-Za-z0-9-]{0,39}$/.test(mid)) return { ok: false, error: '접수된 건(임무 ID 가 있는 건)에만 할 수 있어요.' };
  var email = editorEmail_(null);
  if (!email) return { ok: false, error: '누가 눌렀는지 알 수 없어요 — 회사 계정으로 로그인해 주세요.' };
  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (!lock.tryLock(15000)) return { ok: false, error: '다른 사람이 시트를 고치는 중이에요. 잠시 뒤 다시 눌러 주세요.' };
  } catch (eL) {
    return { ok: false, error: '잠금을 얻지 못했어요. 잠시 뒤 다시 눌러 주세요.' };
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var owners = readOwners_(ss);
    if (!ownerOf_(owners, email)) return { ok: false, error: '프로덕트 오너만 공개 여부를 바꿀 수 있어요.' };
    var sh = ss.getSheetByName(HIDE_SHEET);
    if (!sh) return { ok: false, error: '「' + HIDE_SHEET + '」 탭이 아직 없어요 — 작업 보드가 다음 갱신 때 만들어요.' };
    var lastCol = Math.max(sh.getLastColumn(), 4), lastRow = sh.getLastRow();
    var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], HIDE_COLS);
    if (idx.mid < 0 || idx.on < 0) return { ok: false, error: '「' + HIDE_SHEET + '」 머리글(임무 ID · 숨김)을 찾지 못했습니다.' };
    var who = editorName_(null), when = fmtTime_(new Date());
    var r = -1, last = 1;
    if (lastRow >= 2) {
      var shown = sh.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
      var vals = sh.getRange(2, 1, lastRow - 1, lastCol).getValues();
      for (var i = 0; i < shown.length; i++) {
        if (shown[i].some(function (x) { return String(x).trim() !== ''; })) last = i + 2;
        if (String(shown[i][idx.mid]).trim().split(/\s+/)[0] === mid) {
          r = i + 2;
          var on = vals[i][idx.on];
          var isOn = !(on === false || String(on).trim().toUpperCase() === 'FALSE');
          if (isOn === hide) { r = -2; break; }
        }
      }
    }
    if (r === -2) return { ok: true, hidden: hide, already: true };
    if (r < 0 && !hide) return { ok: true, hidden: false, already: true };
    if (r < 0) {
      r = last + 1;
      sh.getRange(r, idx.mid + 1).setValue(mid);
    }
    sh.getRange(r, idx.on + 1).setValue(hide);
    if (idx.who >= 0) sh.getRange(r, idx.who + 1).setValue(who);
    if (idx.at >= 0) sh.getRange(r, idx.at + 1).setNumberFormat('@').setValue(when);
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, hidden: hide, row: r };
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err).slice(0, 200) };
  } finally {
    try { lock.releaseLock(); } catch (eR) {}
  }
}

/** 「프로덕트 오너」 탭 → [{name, email}] (이메일 칸이 메일인 행만, 메일은 소문자). 탭이 없으면 빈 목록. */
function readOwners_(ss) {
  var sh = ss && ss.getSheetByName(PO_SHEET);
  if (!sh) return [];
  var lastRow = sh.getLastRow(), lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return [];
  var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], PO_COLS);
  if (idx.email < 0) return [];
  var vals = sh.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
  var out = [], seen = {};
  vals.forEach(function (v) {
    var email = emailOf_(v[idx.email]);
    if (!email || seen[email]) return;
    seen[email] = true;
    var name = idx.name >= 0 ? String(v[idx.name] || '').replace(/\s+/g, ' ').trim() : '';
    out.push({ name: mask_(name).slice(0, 40) || email.split('@')[0], email: email });
  });
  return out;
}

/** 글 속 첫 메일(소문자) 또는 ''. */
function emailOf_(s) {
  var m = String(s == null ? '' : s).match(/[A-Za-z0-9._%+-]+[@＠][A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/);
  return m ? m[0].replace('＠', '@').toLowerCase() : '';
}

/** 그 메일(또는 메일이 든 글)의 프로덕트 오너, 없으면 null. */
function ownerOf_(owners, s) {
  var email = emailOf_(s);
  if (!email) return null;
  for (var i = 0; i < (owners || []).length; i++) if (owners[i].email === email) return owners[i];
  return null;
}

/**
 * 자세히 보기의 「접수」 단추(프로덕트 오너만) → 그 행의 「접수」 체크 · 「접수자」 = 누른 사람의 메일 · 「단계 기록」 한 행(단계 「접수」,
 * 이전 단계 「접수 대기」, 메모 「접수함」). 임무 ID 가 없는 행만 — 행은 번호(힌트)와 요청 첫 줄로 다시 찾는다(그사이 행이 밀려도).
 * 입력 완료가 체크되지 않은 행(아직 적는 중)은 받지 않는다. 이미 프로덕트 오너가 접수했으면 아무것도 바꾸지 않는다.
 * → {ok, row, already?} 또는 {ok: false, error}
 */
function markAccept(req) {
  req = req || {};
  var email = editorEmail_(null);
  if (!email) return { ok: false, error: '누가 눌렀는지 알 수 없어요 — 회사 계정으로 로그인해 주세요.' };
  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (!lock.tryLock(15000)) return { ok: false, error: '다른 사람이 시트를 고치는 중이에요. 잠시 뒤 다시 눌러 주세요.' };
  } catch (eL) {
    return { ok: false, error: '잠금을 얻지 못했어요. 잠시 뒤 다시 눌러 주세요.' };
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var owners = readOwners_(ss);
    if (!ownerOf_(owners, email)) {
      return { ok: false, error: '프로덕트 오너만 접수할 수 있어요' + (owners.length ? ' — ' + owners.map(function (o) { return o.name; }).join(', ') : '') + '.' };
    }
    var sh = ss.getSheetByName(REQ_SHEET);
    if (!sh) return { ok: false, error: '「' + REQ_SHEET + '」 탭이 없습니다.' };
    var lastCol = sh.getLastColumn(), lastRow = sh.getLastRow();
    var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], REQ_COLS);
    if (idx.accepted < 0 || idx.accepter < 0 || idx.text < 0) return { ok: false, error: '「접수」 · 「접수자」 머리글을 찾지 못했습니다(시트가 예전 모양).' };
    if (lastRow < 2) return { ok: false, error: '그 요청을 찾지 못했어요.' };
    var shown = sh.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
    var want = String(req.text == null ? '' : req.text).trim();
    var same = function (i) { return firstLine_(shown[i][idx.text]) === want && want !== ''; };
    var hint = parseInt(req.row, 10), r = -1;
    if (hint >= 2 && hint <= lastRow && same(hint - 2)) r = hint;
    var best = Infinity;
    for (var i = 0; r < 0 && i < shown.length; i++) {
      if (same(i) && Math.abs(i + 2 - hint || 0) < best) { best = Math.abs(i + 2 - hint || 0); r = i + 2; }
    }
    if (r < 0) {
      for (var j = 0; j < shown.length; j++) if (same(j) && (idx.mid < 0 || !String(shown[j][idx.mid]).trim())) { r = j + 2; break; }
    }
    if (r < 0) return { ok: false, error: '그 요청을 시트에서 찾지 못했어요 — 새로 읽은 뒤 다시 눌러 주세요.' };
    var line = shown[r - 2];
    if (idx.mid >= 0 && String(line[idx.mid]).trim()) return { ok: true, row: r, already: true };
    if (idx.done >= 0 && !isTrue_(sh.getRange(r, idx.done + 1).getValue())) return { ok: false, error: '요청자가 아직 「입력 완료」를 체크하지 않았어요(적는 중).' };
    var aCell = sh.getRange(r, idx.accepted + 1), wCell = sh.getRange(r, idx.accepter + 1);
    if (isTrue_(aCell.getValue()) && ownerOf_(owners, wCell.getDisplayValue())) return { ok: true, row: r, already: true };
    var when = fmtTime_(new Date());
    aCell.setValue(true);
    wCell.setValue(email);
    appendLog_(ensureLog_(ss), { at: when, mid: '', row: r, stage: '접수', prev: '접수 대기', who: email.split('@')[0], memo: '접수함' });
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, row: r };
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err).slice(0, 200) };
  } finally {
    try { lock.releaseLock(); } catch (eR) {}
  }
}

/**
 * 「검수 후 마케팅 작업」 · 「검수 후 종료」 · 「마케팅 승인」 단추 → 그 건(임무 ID)의 「검수」에 그 값(시트 v6 드롭다운 — 예전 체크 칸이면 체크)을,
 * 또는 「마케팅 승인」 체크를 켜고, 비어 있으면 검수자 · 승인자(누른 사람의 계정 이름 — 시트에서 고를 때와 같은 이름이라 「검수자별 건수」가 한 줄로
 * 모인다)와 시각을 적고, 「단계 기록」에 한 행: 검수 후 마케팅 작업 → 단계 「마케팅 준비」 · 메모 「검수함」, 검수 후 종료 → 단계 「종료」 · 메모 「검수 후 종료」,
 * 승인 → 단계는 그대로 · 메모 「승인함」(「마케팅 준비」면 「미리 승인함 — 준비되면 바로 반영」 — 홈페이지 반영은 실제로 반영한 뒤 sheet.py 가 적는다).
 * 이미 그 값이면 아무것도 바꾸지 않고, 다른 값으로 검수돼 있으면 바꾸지 않는다(시트에서 고른다) — 하나만 예외: 마케팅 단계(MKT_STAGES)에서
 * 「검수 후 마케팅 작업」 → 「검수 후 종료」(반영하지 않고 종결 — 마케팅 승인 체크가 없을 때만, 「단계 기록」 「종료」 · 「홈페이지 반영 없이 종결」).
 * 승인(markApprove)은 마케팅 단계에서만, 「검수 후 종료」인 건에는 하지 않는다. req.mode = 'marketing'(기본) · 'close' · 'issue'(req.text 필수 — 「피드백」 칸에 「이름: 내용」, 「검수자」 ·
 * 「검수 시각」은 늘 누른 사람 · 지금으로, 「단계 기록」 「이슈 제기」 · 메모 「이슈 제기: 첫 줄」) · 'drop'(버림(병합 안 함) — 시트 v9).
 * 검수(markReview)는 어느 갈래든, 승인(markApprove)도 「프로덕트 오너」 탭에 있는 사람만(시트 v9 의 X~Y 편집 보호와 같은 사람 — 아니면 아무것도 쓰지 않음).
 * 병합 단계(MERGE_STAGES)의 검수 · 버림은 단계를 그대로 두고 메모만(reviewLog_), 검수자 · 검수 시각은 늘 지금 누른 사람 · 지금.
 * → {ok, row, already?} 또는 {ok: false, error}
 */
function markReview(req) { return markCheck_('review', req); }
function markApprove(req) { return markCheck_('approve', req); }
function markCheck_(kind, req) {
  req = req || {};
  var mid = String(req.mid == null ? '' : req.mid).trim();
  var mode = req.mode === 'close' || req.mode === 'issue' || req.mode === 'drop' || req.mode === 'hold' || req.mode === 'release' ? req.mode : 'marketing';
  if (kind === 'review' && req.mode != null && !REVIEW_MODES[req.mode] && req.mode !== 'release') return { ok: false, error: '검수 결과(마케팅 작업 · 종료 · 이슈 제기 · 버림 · 보류)를 알 수 없어요.' };
  if (!mid) return { ok: false, error: '접수된 건(임무 ID 가 있는 건)에만 할 수 있어요.' };
  var issueText = kind === 'review' && mode === 'issue' ? String(req.text == null ? '' : req.text).replace(/\r\n?/g, '\n').trim() : '';
  if (kind === 'review' && mode === 'issue') {
    if (issueText.length < 2) return { ok: false, error: '이슈 내용을 적어 주세요.' };
    if (issueText.length > ISSUE_MAX) return { ok: false, error: '이슈 내용은 ' + ISSUE_MAX + '자까지 적을 수 있어요.' };
  }
  var who = editorName_(null);
  if (!who) return { ok: false, error: '누가 눌렀는지 알 수 없어요 — 회사 계정으로 로그인해 주세요.' };
  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (!lock.tryLock(15000)) return { ok: false, error: '다른 사람이 시트를 고치는 중이에요. 잠시 뒤 다시 눌러 주세요.' };
  } catch (eL) {
    return { ok: false, error: '잠금을 얻지 못했어요. 잠시 뒤 다시 눌러 주세요.' };
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    // 검수는 프로덕트 오너만(시트 v9 — 「검수」 · 「검수자」도 「접수」처럼 편집 보호). 명단이 비어 있으면 아무도 못 한다(markAccept 와 같음).
    // 마케팅 승인(「홈페이지에 반영」 단추)도 프로덕트 오너만(2026-12-04 M-1204-14 — 반영할지 종결할지는 오너가 고른다).
    var owners = readOwners_(ss);
    if (!ownerOf_(owners, editorEmail_(null))) {
      return { ok: false, error: (kind === 'review' ? '검수는' : '홈페이지 반영은') + ' 프로덕트 오너만 할 수 있어요(' +
        (owners.length ? owners.map(function (o) { return o.name; }).join(', ') : '「' + PO_SHEET + '」 탭이 비어 있어요') +
        ') — 의견은 「피드백 보내기」로 보내 주세요.' };
    }
    var sh = ss.getSheetByName(REQ_SHEET);
    if (!sh) return { ok: false, error: '「' + REQ_SHEET + '」 탭이 없습니다.' };
    var lastCol = sh.getLastColumn(), lastRow = sh.getLastRow();
    var header = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
    var idx = headerIndex_(header, REQ_COLS);
    var col = kind === 'review' ? idx.reviewed : idx.approved;
    var nameCol = kind === 'review' ? idx.reviewer : idx.approver;
    var timeCol = kind === 'review' ? idx.reviewedAt : idx.approvedAt;
    if (idx.mid < 0 || col < 0) return { ok: false, error: '「임무 ID」 · 「' + (kind === 'review' ? '검수' : '마케팅 승인') + '」 머리글을 찾지 못했습니다.' };
    if (lastRow < 2) return { ok: false, error: '그 건을 찾지 못했어요.' };
    var mids = sh.getRange(2, idx.mid + 1, lastRow - 1, 1).getDisplayValues();
    var r = -1;
    var hint = parseInt(req.row, 10);
    if (hint >= 2 && hint <= lastRow && String(mids[hint - 2][0]).trim() === mid) r = hint;
    for (var i = 0; r < 0 && i < mids.length; i++) if (String(mids[i][0]).trim() === mid) r = i + 2;
    if (r < 0) return { ok: false, error: '그 건(' + mid + ')을 시트에서 찾지 못했어요.' };
    var cell = sh.getRange(r, col + 1);
    var cur = cell.getValue();
    var cellStage = idx.stage >= 0 ? String(sh.getRange(r, idx.stage + 1).getDisplayValue()).trim() : '';
    var log = null, lastStage = null;
    // 지금 단계(「단계 기록」의 마지막 것, 없으면 「단계」 칸) — 필요할 때만 읽는다(이미 그 값이면 「단계 기록」을 만들지도 않는다)
    var stageNow = function () {
      if (lastStage === null) { log = ensureLog_(ss); lastStage = lastLoggedStage_(log, mid, r) || cellStage; }
      return lastStage;
    };
    var approvedNow = idx.approved >= 0 && isTrue_(sh.getRange(r, idx.approved + 1).getValue());
    if (kind === 'review' && (mode === 'hold' || mode === 'release')) return holdMark_(ss, sh, r, idx, header, cur, mid, who, mode, cellStage, stageNow);
    if (kind === 'review') {
      var have = reviewMode_(cur);
      if (have === mode) return { ok: true, row: r, already: true };
      // 「반영하지 않고 종결」: 마케팅 단계에서만 「검수 후 마케팅 작업」 → 「검수 후 종료」로 바꿀 수 있다(홈페이지에 반영하기로 고르기 전 · 반영 전)
      var noHome = have === 'marketing' && mode === 'close' && typeof cur !== 'boolean';
      if (noHome && normHead_(stageNow()) === normHead_(LIVE_STAGE)) return { ok: false, error: '이미 홈페이지에 반영된 건이라 「반영하지 않고 종결」로 바꿀 수 없어요.' };
      if (noHome && !mktStageOf_(stageNow())) noHome = false;
      if (noHome && approvedNow) return { ok: false, error: '이미 「홈페이지에 반영」을 골랐어요 — 종결하려면 시트의 「마케팅 승인」 체크를 먼저 풀어 주세요.' };
      if (have && !noHome) return { ok: false, error: '이미 「' + REVIEW_MODES[have] + '」로 검수됐어요 — 바꾸려면 시트의 「검수」 칸에서 고르세요.' };
      // 예전 모양(v5 이하)의 체크 칸: 마케팅 작업은 체크로, 종료 · 이슈 제기는 적을 수 없다
      if (typeof cur === 'boolean' && mode !== 'marketing') return { ok: false, error: '시트가 아직 예전 모양(검수 체크 칸)이라 「' + REVIEW_MODES[mode] + '」를 적을 수 없어요 — 작업 보드가 시트를 새 모양으로 바꾸면 돼요.' };
      if (mode === 'issue' && idx.fbText < 0) return { ok: false, error: '「피드백」 머리글을 찾지 못해 이슈 내용을 적을 수 없어요.' };
    } else {
      if (isTrue_(cur)) return { ok: true, row: r, already: true };
      // 「홈페이지에 반영」: 「검수 후 종료」로 끝난 건 · 마케팅 단계가 아닌 건에는 적지 않는다
      if (idx.reviewed >= 0 && reviewMode_(sh.getRange(r, idx.reviewed + 1).getValue()) === 'close') {
        return { ok: false, error: '이미 「' + REVIEW_MODES.close + '」로 끝난 건이에요 — 홈페이지에 반영하지 않아요.' };
      }
      if (!mktStageOf_(stageNow())) {
        return { ok: false, error: normHead_(stageNow()) === normHead_(LIVE_STAGE) ? '이미 홈페이지에 반영된 건이에요.' :
          '홈페이지 반영은 「' + MKT_STAGES.join('」 · 「') + '」 단계에서만 고를 수 있어요' + (stageNow() ? '(지금 「' + stageNow() + '」)' : '') + '.' };
      }
    }
    var when = fmtTime_(new Date());
    stageNow();
    var RL = kind === 'review' ? reviewLog_(mode, cellStage, lastStage) : null;
    var issue = kind === 'review' && mode === 'issue';
    // 이슈 제기 · 버림 · 병합 단계의 검수: 검수자 · 시각은 늘 지금 누른 사람(남아 있던 이름이 있어도) — 누가 제기했는지, 누가 병합 · 버림을 정했는지
    var fresh = issue || !!(RL && RL.fresh);
    cell.setValue(kind === 'review' && typeof cur !== 'boolean' ? REVIEW_MODES[mode] : true);
    if (nameCol >= 0) {
      var nCell = sh.getRange(r, nameCol + 1);
      if (fresh || String(nCell.getDisplayValue()).trim() === '') nCell.setValue(who);
    }
    if (timeCol >= 0) {
      var tCell = sh.getRange(r, timeCol + 1);
      if (fresh || String(tCell.getDisplayValue()).trim() === '') tCell.setNumberFormat('@').setValue(when);
    }
    if (issue) {
      // 이슈 내용 → 「피드백」 칸(「이름: 내용」). 아직 읽히지 않은 피드백(보내기 체크가 그대로)이 있으면 그 아래에 덧붙인다
      var fCell = sh.getRange(r, idx.fbText + 1);
      var pending = idx.fbSend >= 0 && isTrue_(sh.getRange(r, idx.fbSend + 1).getValue());
      var before = String(fCell.getDisplayValue() || '').trim();
      var vname = viewerName_() || who;
      fCell.setValue((pending && before ? before + '\n' : '') + vname + ': ' + issueText);
    }
    if (kind === 'review') appendLog_(log, { at: when, mid: mid, row: r, stage: RL.stage, prev: lastStage, who: who,
      memo: issue ? '이슈 제기: ' + firstLine_(mask_(issueText)).slice(0, 80) : RL.memo });
    else appendLog_(log, { at: when, mid: mid, row: r, stage: lastStage, prev: lastStage, who: who, memo: approveMemo_(lastStage) });
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, row: r };
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err).slice(0, 200) };
  } finally {
    try { lock.releaseLock(); } catch (eR) {}
  }
}

/**
 * 보류 · 보류 풀기(markReview mode hold · release — 잠금 · 프로덕트 오너 확인은 markCheck_ 가 이미 했다). → {ok, row[, already]} 또는 {ok: false, error}
 * 보류: v10 시트(「파악한 의도 · 작업 계획」 머리글)만 · 끝난 건 거절 · 이미 「보류」면 already. 이미 고른 검수 값이 있어도 「보류」로 바꾼다.
 * 풀기: X 가 「보류」일 때만 X~Z 를 비운다. 둘 다 「단계 기록」 한 행(보류 = 단계 「보류」, 풀기 = 단계 그대로).
 */
function holdMark_(ss, sh, r, idx, header, cur, mid, who, mode, cellStage, stageNow) {
  var have = reviewMode_(cur);
  var when = fmtTime_(new Date());
  if (mode === 'release') {
    if (have !== 'hold') return normHead_(stageNow()) === normHead_(HOLD_STAGE)
      ? { ok: false, error: '검수에서 건 보류가 아니에요 — 채팅에서 상태를 바꿔 주세요.' } : { ok: true, row: r, already: true };
    sh.getRange(r, idx.reviewed + 1).setValue('');
    if (idx.reviewer >= 0) sh.getRange(r, idx.reviewer + 1).setValue('');
    if (idx.reviewedAt >= 0) sh.getRange(r, idx.reviewedAt + 1).setValue('');
    var st = stageNow() || cellStage;
    appendLog_(ensureLog_(ss), { at: when, mid: mid, row: r, stage: st, prev: st, who: who, memo: HOLD_RELEASE_MEMO + ' · ' + who });
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, row: r };
  }
  if (have === 'hold') return { ok: true, row: r, already: true };
  if (headerIndex_(header, { plan: PLAN_HEAD }).plan < 0 || typeof cur === 'boolean') {
    return { ok: false, error: '시트가 아직 「보류」를 고를 수 없는 모양이에요 — 작업 보드가 시트를 새 모양(v10)으로 바꾸면 돼요.' };
  }
  var now = stageNow();
  if (holdFinal_(now)) return { ok: false, error: '이미 끝난 건이라 보류할 수 없어요(지금 「' + now + '」).' };
  var RL = reviewLog_('hold', cellStage, now, who);
  sh.getRange(r, idx.reviewed + 1).setValue(REVIEW_MODES.hold);
  if (idx.reviewer >= 0) sh.getRange(r, idx.reviewer + 1).setValue(who);
  if (idx.reviewedAt >= 0) sh.getRange(r, idx.reviewedAt + 1).setNumberFormat('@').setValue(when);
  appendLog_(ensureLog_(ss), { at: when, mid: mid, row: r, stage: RL.stage, prev: now, who: who, memo: RL.memo });
  try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
  return { ok: true, row: r };
}

/**
 * 폼 한 번 → 「요청」 한 행. 마지막으로 쓰인 행 다음에 행을 끼워 넣어(사람이 적은 행을 덮어쓰지 않는다) 사람 칸만 쓴다:
 * 요청 · 요청자(늘 로그인한 계정의 이름) · 첨부(웹 판이 드라이브에 올린 폴더 · 파일 링크 — http 주소만, 한 줄에 하나) · 영상 만들기 · 설명 영상 만들기 · 입력 완료(체크) · 적은 시각.
 * 임무 ID · 상태 같은 자동 칸은 비워 둔다 — sheet.py poll 이 새 요청으로 읽고 접수한다(구글 폼 응답과 같은 길).
 * → {ok, row} 또는 {ok: false, error}
 */
function addRequest(req) {
  req = req || {};
  var text = String(req.text == null ? '' : req.text).replace(/\r\n?/g, '\n').trim();
  if (text.length < 4) return { ok: false, error: '요청 내용을 네 글자 이상 적어 주세요.' };
  if (text.length > REQUEST_MAX) return { ok: false, error: '요청은 ' + REQUEST_MAX + '자까지 적을 수 있어요.' };
  // 요청자는 늘 로그인한 계정의 이름 — 폼이 보낸 이름(req.requester)은 쓰지 않는다(2026-12-02 사용자 「요청자의 이름은 로그인된 현재 구글 계정 유저
  // 이름으로 자동으로 채워져야 되고 직접 넣을 수는 없어야 돼」)
  var who = viewerName_();
  if (!who) return { ok: false, error: '누가 적는지 알 수 없어요 — 회사 계정으로 로그인해 주세요.' };
  var urls = [];
  String(req.attach == null ? '' : req.attach).split(/[\s,]+/).forEach(function (u) {
    u = safeUrl_(u);
    if (u && urls.indexOf(u) < 0 && urls.length < ATTACH_MAX) urls.push(u);
  });
  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (!lock.tryLock(15000)) return { ok: false, error: '다른 요청을 적는 중이에요. 잠시 뒤 다시 눌러 주세요.' };
  } catch (eL) {
    return { ok: false, error: '잠금을 얻지 못했어요. 잠시 뒤 다시 눌러 주세요.' };
  }
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REQ_SHEET);
    if (!sh) return { ok: false, error: '「' + REQ_SHEET + '」 탭이 없습니다.' };
    var lastCol = sh.getLastColumn();
    var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], FORM_COLS);
    if (idx.text < 0 || idx.done < 0) return { ok: false, error: '「요청」 · 「입력 완료」 머리글을 찾지 못했습니다.' };
    var last = lastUsedRow_(sh, idx);
    sh.insertRowAfter(last);
    var r = last + 1;
    var width = lastCol;
    if (last >= 2) {
      // 체크 칸 · 서식은 위 행을 따른다(시트가 넣은 행이 위 행의 서식을 받지 않는 경우에도)
      var above = sh.getRange(last, 1, 1, width);
      var here = sh.getRange(r, 1, 1, width);
      try { above.copyTo(here, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false); } catch (eF) {}
      try { here.setDataValidations(above.getDataValidations()); } catch (eV) {}
    }
    var line = [];
    for (var c = 0; c < width; c++) line.push('');
    var put = function (k, val) { if (idx[k] >= 0) line[idx[k]] = val; };
    put('text', text);
    put('requester', who);
    put('attach', urls.join('\n'));
    put('demo', req.demo === true);
    put('explain', req.explain === true);
    put('done', true);
    put('at', fmtTime_(new Date()));
    if (idx.at >= 0) sh.getRange(r, idx.at + 1).setNumberFormat('@');
    sh.getRange(r, 1, 1, width).setValues([line]);
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, row: r };
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err).slice(0, 200) };
  } finally {
    try { lock.releaseLock(); } catch (eR) {}
  }
}

/**
 * 자세히 보기의 피드백 → 그 건의 「피드백」 · 「피드백 보내기」. 건은 임무 ID 로 찾는다(행 번호는 그사이 바뀔 수 있다 — 행은 확인용).
 * 아직 읽히지 않은 피드백(보내기 체크가 그대로)이 있으면 그 아래에 덧붙여 앞사람의 말을 지우지 않는다. 글 앞에 보낸 사람의 계정 이름.
 * 피드백은 다시 작업해 달라는 요청일 뿐 승인이 아니다(시트 도움말 10). → {ok, row} 또는 {ok: false, error}
 */
var FEEDBACK_MAX = 2000;
function addFeedback(req) {
  req = req || {};
  var mid = String(req.mid == null ? '' : req.mid).trim();
  var text = String(req.text == null ? '' : req.text).replace(/\r\n?/g, '\n').trim();
  if (!mid) return { ok: false, error: '접수된 건(임무 ID 가 있는 건)에만 피드백을 보낼 수 있어요.' };
  if (text.length < 2) return { ok: false, error: '피드백을 적어 주세요.' };
  if (text.length > FEEDBACK_MAX) return { ok: false, error: '피드백은 ' + FEEDBACK_MAX + '자까지 적을 수 있어요.' };
  var who = viewerName_();
  var line = who ? who + ': ' + text : text;
  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (!lock.tryLock(15000)) return { ok: false, error: '다른 사람이 시트를 고치는 중이에요. 잠시 뒤 다시 눌러 주세요.' };
  } catch (eL) {
    return { ok: false, error: '잠금을 얻지 못했어요. 잠시 뒤 다시 눌러 주세요.' };
  }
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REQ_SHEET);
    if (!sh) return { ok: false, error: '「' + REQ_SHEET + '」 탭이 없습니다.' };
    var lastCol = sh.getLastColumn(), lastRow = sh.getLastRow();
    var idx = headerIndex_(sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], REQ_COLS);
    if (idx.mid < 0 || idx.fbText < 0 || idx.fbSend < 0) return { ok: false, error: '「임무 ID」 · 「피드백」 · 「피드백 보내기」 머리글을 찾지 못했습니다.' };
    if (lastRow < 2) return { ok: false, error: '그 건을 찾지 못했어요.' };
    var mids = sh.getRange(2, idx.mid + 1, lastRow - 1, 1).getDisplayValues();
    var r = -1;
    var hint = parseInt(req.row, 10);
    if (hint >= 2 && hint <= lastRow && String(mids[hint - 2][0]).trim() === mid) r = hint;
    for (var i = 0; r < 0 && i < mids.length; i++) if (String(mids[i][0]).trim() === mid) r = i + 2;
    if (r < 0) return { ok: false, error: '그 건(' + mid + ')을 시트에서 찾지 못했어요.' };
    var tCell = sh.getRange(r, idx.fbText + 1), uCell = sh.getRange(r, idx.fbSend + 1);
    var pending = isTrue_(uCell.getValue());
    var before = String(tCell.getDisplayValue() || '').trim();
    var next = pending && before ? before + '\n' + line : line;
    if (next.length > FEEDBACK_MAX * 2) return { ok: false, error: '아직 읽히지 않은 피드백이 많아요. 1분 뒤 다시 보내 주세요.' };
    tCell.setValue(next);
    uCell.setValue(true);
    try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    return { ok: true, row: r, appended: !!(pending && before) };
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err).slice(0, 200) };
  } finally {
    try { lock.releaseLock(); } catch (eR) {}
  }
}

/** 요청 · 요청자 · 입력 완료 · 임무 ID 중 하나라도 적힌 마지막 행(머리글만 있으면 1). */
function lastUsedRow_(sh, idx) {
  var lastRow = sh.getLastRow();
  if (lastRow < 2) return 1;
  var cols = [idx.text, idx.requester, idx.mid, idx.done].filter(function (c) { return c >= 0; });
  var width = Math.max.apply(null, cols) + 1;
  var vals = sh.getRange(2, 1, lastRow - 1, width).getValues();
  for (var i = vals.length - 1; i >= 0; i--) {
    for (var k = 0; k < cols.length; k++) {
      var v = vals[i][cols[k]];
      if (v === true || (v !== false && String(v == null ? '' : v).trim() !== '')) return i + 2;
    }
  }
  return 1;
}

/* ───────────────────────── onEdit: 검수 · 마케팅 승인 체크 ───────────────────────── */

/**
 * 단순 트리거. 사람이 「요청」의 「검수」(시트 v6 드롭다운 — 예전 체크 칸도) · 「마케팅 승인」 · 「접수」 체크를 바꿨을 때만 움직인다.
 * - 「검수」에 값을 고름: 빈 값이 아니면 예전의 체크처럼(검수자 · 검수 시각), 「단계 기록」은 검수 후 마케팅 작업 → 「마케팅 준비」 · 「검수함」,
 *   검수 후 종료 → 「종료」 · 「검수 후 종료」, 이슈 제기 → 「이슈 제기」. 값을 다른 것으로 바꾸면 그 값의 행을 한 번 더(검수자 · 시각은 그대로). 지우면 「체크 해제」.
 *   시트 v9: 병합 단계(병합 전 · 병합 대기 · 운영 SQL 승인 필요 · 병합 실패)의 검수 · 버림(병합 안 함)은 markReview 와 같게 — 단계 그대로 · 메모만(reviewLog_),
 *   검수자 · 시각은 고른 사람 · 지금으로 바꿈. X~Y 는 편집 보호로 프로덕트 오너만 고를 수 있다(여기서 따로 막지 않는다).
 * - 「접수」 켬: 「접수자」 = 체크한 사람의 메일 전체(누가 접수했는지 — sheet.py 가 「프로덕트 오너」 명단과 맞춰 본다. 접수 칸은 편집 보호로
 *   프로덕트 오너 · 시트 주인만 고칠 수 있다), 「단계 기록」 한 행(임무 전이면 단계 「접수」 · 이전 「접수 대기」, 메모 「접수함」 —
 *   프로덕트 오너가 아니면 메모에 그렇게 적는다). 「접수」 끔: 「체크 해제」 한 행만(임무가 붙은 뒤에는 접수에 영향이 없다).
 * - 켬: 체크한 사람의 계정 이름(메일의 @ 앞)과 시각(KST)을 「검수자」 · 「검수 시각」(또는 「마케팅 승인자」 ·
 *   「마케팅 승인 시각」)에 적는다(이미 적혀 있으면 그대로). 그리고 「단계 기록」에 한 행.
 *     검수 → 단계 「마케팅 준비」, 메모 「검수함」 / 마케팅 승인 → 단계는 그대로, 메모 「승인함」(「마케팅 준비」면 「미리 승인함 — 준비되면 바로 반영」)
 *     마케팅 단계에서 「검수 후 종료」로 바꿈 → 단계 「종료」, 메모 「홈페이지 반영 없이 종결」(검수자 · 시각은 고른 사람 · 지금)
 * - 끔: 이름 · 시각은 그대로 두고(기록) 「단계 기록」에 메모 「체크 해제」 한 행.
 * Sheets API(sheet.py)로 바뀐 값에는 단순 트리거가 돌지 않는다.
 */
function onEdit(e) {
  try {
    if (handleEdit_(e)) {
      try { CacheService.getScriptCache().remove(CACHE_KEY); } catch (eC) {}
    }
  } catch (err) {
    try { console.warn('onEdit: ' + ((err && err.message) || err)); } catch (ignore) {}
  }
}

function handleEdit_(e) {
  if (!e || !e.range) return;
  var sh = e.range.getSheet();
  if (!sh || sh.getName() !== REQ_SHEET) return;

  var r0 = e.range.getRow();
  var c0 = e.range.getColumn();
  var nr = e.range.getNumRows();
  var nc = e.range.getNumColumns();
  if (r0 + nr - 1 < 2) return; // 머리글만

  var lastCol = sh.getLastColumn();
  var header = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
  var idx = headerIndex_(header, REQ_COLS);

  var watches = [
    { kind: 'review', col: idx.reviewed, nameCol: idx.reviewer, timeCol: idx.reviewedAt },
    { kind: 'approve', col: idx.approved, nameCol: idx.approver, timeCol: idx.approvedAt },
    { kind: 'accept', col: idx.accepted, nameCol: idx.accepter, timeCol: -1 }
  ].filter(function (w) {
    return w.col >= 0 && w.col + 1 >= c0 && w.col + 1 <= c0 + nc - 1;
  });
  if (!watches.length) return false;

  var single = nr === 1 && nc === 1;
  var who = editorName_(e);
  var whoEmail = editorEmail_(e);
  var owners = null;
  var when = fmtTime_(new Date());
  var startRow = Math.max(r0, 2);
  var count = Math.min(r0 + nr - startRow, 500);

  var lock = null;
  try {
    lock = LockService.getDocumentLock();
    if (lock && !lock.tryLock(10000)) lock = null;
  } catch (eLock) {
    lock = null;
  }
  var changed = false;
  try {
    var log = null;
    watches.forEach(function (w) {
      var vals = sh.getRange(startRow, w.col + 1, count, 1).getValues();
      for (var i = 0; i < count; i++) {
        var rowNum = startRow + i;
        var nowVal = single && e.value !== undefined ? e.value : vals[i][0];
        // 「검수」는 드롭다운(검수 후 마케팅 작업 · 검수 후 종료) — 빈 값이 아니면 켜짐. 예전 체크 칸의 TRUE 는 마케팅 작업.
        var on = function (x) { return w.kind === 'review' ? !!reviewMode_(x) : isTrue_(x); };
        var nowTrue = on(nowVal);
        var mode = w.kind === 'review' ? reviewMode_(nowVal) : '';
        var nameCell = w.nameCol >= 0 ? sh.getRange(rowNum, w.nameCol + 1) : null;
        var nameEmpty = !nameCell || String(nameCell.getDisplayValue()).trim() === '';
        var turnedOn, turnedOff;
        if (single) {
          var wasTrue = on(e.oldValue);
          // (마케팅 작업 ↔ 종료로 바꾼 것도 새 검수 — 그 값의 단계 기록 한 행)
          turnedOn = nowTrue && (!wasTrue || (w.kind === 'review' && reviewMode_(e.oldValue) !== mode));
          turnedOff = !nowTrue && wasTrue;
        } else {
          // 여러 칸을 한꺼번에 바꾼 경우 예전 값을 알 수 없다: 이름이 빈 채 켜진 칸만 새 체크로 본다.
          turnedOn = nowTrue && nameEmpty;
          turnedOff = false;
        }
        if (!turnedOn && !turnedOff) continue;
        changed = true;

        var mid = idx.mid >= 0 ? String(sh.getRange(rowNum, idx.mid + 1).getDisplayValue()).trim() : '';
        var cellStage = idx.stage >= 0 ? String(sh.getRange(rowNum, idx.stage + 1).getDisplayValue()).trim() : '';
        if (!log) log = ensureLog_(sh.getParent());
        var lastStage = lastLoggedStage_(log, mid, rowNum) || cellStage;

        if (w.kind === 'accept') {
          if (!owners) owners = readOwners_(sh.getParent());
          if (turnedOn) {
            // 접수자는 체크한 사람(메일 전체) — 앞서 적힌 다른 이름이 있어도 지금 체크한 사람으로(그래야 다시 체크해 바로잡을 수 있다)
            if (nameCell && whoEmail && String(nameCell.getDisplayValue()).trim().toLowerCase() !== whoEmail) nameCell.setValue(whoEmail);
            var isOwner = !!(whoEmail && ownerOf_(owners, whoEmail));
            appendLog_(log, { at: when, mid: mid, row: rowNum, stage: mid ? (lastStage || cellStage) : '접수', prev: mid ? lastStage : '접수 대기', who: who,
              memo: isOwner ? '접수함' : '접수 체크 — 프로덕트 오너가 아니어서 접수되지 않음' });
          } else {
            appendLog_(log, { at: when, mid: mid, row: rowNum, stage: mid ? (cellStage || lastStage) : '접수 대기', prev: lastStage, who: who, memo: '체크 해제' });
          }
          continue;
        }
        if (turnedOn) {
          // 이슈 제기 · 버림 · 병합 단계의 검수: 고른 사람 · 시각은 늘 지금 고른 사람(앞서 남은 이름이 있어도) — 「누가 제기했는지」 · 「누가 병합 · 버림을 정했는지」
          var L = w.kind === 'review' ? reviewLog_(mode, cellStage, lastStage, who) : null;
          var fresh = !!(L && L.fresh);
          if (nameCell && (nameEmpty || fresh) && who) nameCell.setValue(who);
          if (w.timeCol >= 0) {
            var tCell = sh.getRange(rowNum, w.timeCol + 1);
            if (fresh || String(tCell.getDisplayValue()).trim() === '') tCell.setNumberFormat('@').setValue(when);
          }
          if (w.kind === 'review') {
            appendLog_(log, { at: when, mid: mid, row: rowNum, stage: L.stage, prev: lastStage, who: who, memo: L.memo });
          } else {
            appendLog_(log, { at: when, mid: mid, row: rowNum, stage: lastStage, prev: lastStage, who: who, memo: approveMemo_(lastStage) });
          }
        } else if (w.kind === 'review' && single && reviewMode_(e.oldValue) === 'hold') {
          // 「보류」를 비움 = 보류 풀기(작업 보드가 1분 안에 보류 전 상태로) — 단계는 그대로 두고 누가 풀었는지만
          appendLog_(log, { at: when, mid: mid, row: rowNum, stage: lastStage || cellStage, prev: lastStage, who: who, memo: HOLD_RELEASE_MEMO + ' · ' + (who || '이름 없음') });
        } else {
          appendLog_(log, { at: when, mid: mid, row: rowNum, stage: cellStage || lastStage, prev: lastStage, who: who, memo: '체크 해제' });
        }
      }
    });
  } finally {
    if (lock) {
      try { lock.releaseLock(); } catch (eRel) {}
    }
  }
  return changed;
}

/** 바꾼 사람의 메일 전체(소문자) — 모르면 ''. */
function editorEmail_(e) {
  var email = '';
  try {
    if (e && e.user) email = typeof e.user.getEmail === 'function' ? e.user.getEmail() : String(e.user.email || '');
  } catch (e1) { email = ''; }
  if (!email) {
    try { email = Session.getActiveUser().getEmail() || ''; } catch (e2) { email = ''; }
  }
  return emailOf_(email);
}

function editorName_(e) {
  var email = '';
  try {
    if (e && e.user) {
      email = typeof e.user.getEmail === 'function' ? e.user.getEmail() : String(e.user.email || '');
    }
  } catch (e1) {
    email = '';
  }
  if (!email) {
    try { email = Session.getActiveUser().getEmail() || ''; } catch (e2) { email = ''; }
  }
  email = String(email || '').trim();
  return email ? email.split('@')[0] : '';
}

/** 「단계 기록」 탭이 없으면 머리글과 함께 만든다. */
function ensureLog_(ss) {
  var log = ss.getSheetByName(LOG_SHEET);
  if (!log) {
    log = ss.insertSheet(LOG_SHEET);
    log.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]).setFontWeight('bold');
    log.setFrozenRows(1);
  } else if (log.getLastRow() < 1) {
    log.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]).setFontWeight('bold');
  }
  return log;
}

/** 이 건(임무 ID, 없으면 행)의 가장 최근 단계(최근 2000행 안에서). */
function lastLoggedStage_(log, mid, rowNum) {
  var lastRow = log.getLastRow();
  var lastCol = log.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return '';
  var idx = headerIndex_(log.getRange(1, 1, 1, lastCol).getDisplayValues()[0], LOG_COLS);
  if (idx.stage < 0) return '';
  var from = Math.max(2, lastRow - 1999);
  var vals = log.getRange(from, 1, lastRow - from + 1, lastCol).getDisplayValues();
  for (var i = vals.length - 1; i >= 0; i--) {
    var v = vals[i];
    var m = idx.mid >= 0 ? String(v[idx.mid]).trim() : '';
    var r = idx.row >= 0 ? parseInt(v[idx.row], 10) : NaN;
    var same = mid ? m === mid : (!m && r === rowNum);
    if (same && String(v[idx.stage]).trim()) return String(v[idx.stage]).trim();
  }
  return '';
}

/** 머리글 이름대로 한 행을 붙인다. 「시각」은 글로 남긴다(시트가 날짜로 바꾸지 않게). */
function appendLog_(log, rec) {
  var lastCol = Math.max(log.getLastColumn(), LOG_HEAD.length);
  var header = log.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
  var idx = headerIndex_(header, LOG_COLS);
  var width = lastCol;
  var line = [];
  for (var c = 0; c < width; c++) line.push('');
  var put = function (key, val) {
    if (idx[key] >= 0) line[idx[key]] = val;
  };
  put('at', rec.at);
  put('mid', rec.mid || '');
  put('row', rec.row || '');
  put('stage', rec.stage || '');
  put('prev', rec.prev || '');
  put('who', rec.who || '');
  put('memo', rec.memo || '');
  var r = log.getLastRow() + 1;
  if (idx.at >= 0) log.getRange(r, idx.at + 1).setNumberFormat('@');
  log.getRange(r, 1, 1, width).setValues([line]);
}

/* ───────────────────────── 도우미 ───────────────────────── */

function normHead_(s) {
  return String(s == null ? '' : s)
    .replace(/[·•‧・･∙]/g, '·')
    .replace(/\s+/g, '')
    .toLowerCase();
}

/** {key: 머리글} → {key: 0부터 센 열 번호 또는 -1}. 같은 이름이 두 번이면 앞의 것. */
function headerIndex_(header, cols) {
  var pos = {};
  for (var c = 0; c < header.length; c++) {
    var k = normHead_(header[c]);
    if (k && !(k in pos)) pos[k] = c;
  }
  var out = {};
  Object.keys(cols).forEach(function (key) {
    var k = normHead_(cols[key]);
    out[key] = k in pos ? pos[k] : -1;
  });
  return out;
}

function cellStr_(shownRow, c) {
  if (c < 0 || c >= shownRow.length) return '';
  return String(shownRow[c] == null ? '' : shownRow[c]).trim();
}

function cellBool_(row, c) {
  if (c < 0 || c >= row.length) return false;
  return isTrue_(row[c]);
}

/** 「검수」 칸의 값 → 'marketing' · 'close' · 'issue' · 'drop' · ''(아직). 드롭다운 글(v6 · v7 · v9) · 예전 체크(TRUE = 마케팅 작업) 둘 다. */
function reviewMode_(v) {
  if (v === true) return 'marketing';
  if (v === false || v == null) return '';
  var t = String(v).trim();
  if (!t || t.toUpperCase() === 'FALSE') return '';
  if (t.toUpperCase() === 'TRUE') return 'marketing';
  return /보류/.test(t) ? 'hold' : /버림/.test(t) ? 'drop' : /이슈/.test(t) ? 'issue' : /종료/.test(t) ? 'close' : 'marketing';
}

/** 그 건의 지금 단계가 병합 단계(MERGE_STAGES)면 그 이름(「단계 기록」의 마지막 단계 먼저, 다음 「단계」 칸), 아니면 ''. */
function mergeStageOf_(cellStage, lastStage) {
  var pick = function (s) {
    var k = normHead_(s);
    for (var i = 0; k && i < MERGE_STAGES.length; i++) if (normHead_(MERGE_STAGES[i]) === k) return MERGE_STAGES[i];
    return '';
  };
  return pick(lastStage) || pick(cellStage);
}

/** 단계 이름이 마케팅 단계(MKT_STAGES)면 그 정식 이름, 아니면 ''(가운뎃점 · 빈칸 모양은 보지 않는다). */
function mktStageOf_(stage) {
  var k = normHead_(stage);
  for (var i = 0; k && i < MKT_STAGES.length; i++) if (normHead_(MKT_STAGES[i]) === k) return MKT_STAGES[i];
  return '';
}

/** 단계 이름이 끝난 단계(HOLD_FINAL — 보류를 걸지 않음)인가. */
function holdFinal_(stage) {
  var k = normHead_(stage);
  for (var i = 0; k && i < HOLD_FINAL.length; i++) if (normHead_(HOLD_FINAL[i]) === k) return true;
  return false;
}

/** 마케팅 승인 한 번의 「단계 기록」 메모 — 「마케팅 준비」(링크 전)면 미리 한 승인. */
function approveMemo_(stage) {
  return mktStageOf_(stage) === MKT_STAGES[0] ? APPROVE_EARLY_MEMO : APPROVE_MEMO;
}

/**
 * 검수 한 번이 「단계 기록」에 남기는 단계 · 메모 → {stage, memo, fresh}. fresh = 검수자 · 검수 시각을 지금 사람 · 지금으로 바꿈.
 * - 병합 단계에서 이슈 제기가 아닌 검수: 단계 그대로 · MERGE_REVIEW_MEMO(병합 · PR 닫기는 작업 보드가 하고 실제 바뀜은 그때 적는다)
 * - 다른 단계의 버림: 단계 그대로 · 「버림(병합 안 함)」
 * - 마케팅 단계(마케팅 준비 · 마케팅 확인)의 「검수 후 종료」: 단계 「종료」 · 「홈페이지 반영 없이 종결」(반영하지 않고 종결)
 * - 그 밖: REVIEW_LOG(마케팅 작업 → 마케팅 준비 · 종료 → 종료 · 이슈 제기 → 이슈 제기)
 * - 보류(v10): 단계 「보류」 · 「검수에서 보류 · 이름」(who) — 끝난 건(HOLD_FINAL)이면 단계 그대로
 */
function reviewLog_(mode, cellStage, lastStage, who) {
  if (mode === 'hold') {          // 보류: 끝난 건이면 단계 그대로(작업 보드도 받지 않는다)
    var now = lastStage || cellStage;
    if (holdFinal_(now)) return { stage: now, memo: REVIEW_MODES.hold + ' — 끝난 건이라 걸지 않음', fresh: true };
    return { stage: HOLD_STAGE, memo: HOLD_MEMO + ' · ' + (who || '이름 없음'), fresh: true };
  }
  var merge = mode !== 'issue' ? mergeStageOf_(cellStage, lastStage) : '';
  if (merge && MERGE_REVIEW_MEMO[mode]) return { stage: merge, memo: MERGE_REVIEW_MEMO[mode], fresh: true };
  if (mode === 'drop') return { stage: lastStage || cellStage, memo: REVIEW_LOG.drop.memo, fresh: true };
  // 마케팅 단계에서 「검수 후 종료」로 바꿈 = 「반영하지 않고 종결」 — 누가 종결했는지 남기도록 검수자 · 시각도 지금으로
  if (mode === 'close' && mktStageOf_(lastStage || cellStage)) return { stage: REVIEW_LOG.close.stage, memo: NO_HOME_MEMO, fresh: true };
  var L = REVIEW_LOG[mode] || REVIEW_LOG.marketing;
  return { stage: L.stage, memo: L.memo, fresh: mode === 'issue' };
}

function isTrue_(v) {
  if (v === true) return true;
  return String(v == null ? '' : v).trim().toUpperCase() === 'TRUE';
}

function cellInt_(row, shownRow, c) {
  if (c < 0 || c >= row.length) return 0;
  var v = row[c];
  if (typeof v === 'number' && isFinite(v)) return Math.max(0, Math.round(v));
  var m = String(shownRow[c] || '').match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
}

/** 날짜 칸 → 'yyyy-MM-dd HH:mm'(KST). 글이면 같은 모양으로 맞추고, 못 알아보면 빈 값. */
function cellTime_(row, shownRow, c) {
  if (c < 0 || c >= row.length) return '';
  var v = row[c];
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) {
    // 날짜만 보이는 칸(시각 없음)은 날짜만 넘긴다 — 화면이 00:00 을 지어내지 않게
    return /\d:\d\d/.test(cellStr_(shownRow, c)) ? fmtTime_(v) : Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  }
  return normTimeText_(cellStr_(shownRow, c));
}

function normTimeText_(s) {
  if (!s) return '';
  var m = String(s).match(/(\d{4})\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})(?:\s*일)?(?:[ T]+(오전|오후)?\s*(\d{1,2}):(\d{2}))?/);
  if (!m) return '';
  var h = m[5] ? parseInt(m[5], 10) : 0;
  if (m[4] === '오후' && h < 12) h += 12;
  if (m[4] === '오전' && h === 12) h = 0;
  var day = m[1] + '-' + pad2_(m[2]) + '-' + pad2_(m[3]);
  return m[5] ? day + ' ' + pad2_(h) + ':' + m[6] : day; // 시각이 없으면 날짜만
}

function pad2_(n) {
  n = String(n);
  return n.length < 2 ? '0' + n : n;
}

function fmtTime_(d) {
  return Utilities.formatDate(d, TZ, 'yyyy-MM-dd HH:mm');
}

/** 첫 줄(비어 있지 않은 줄), 120자까지, 메일 · 전화번호는 가림. */
function firstLine_(text) {
  var lines = String(text || '').split(/\r?\n/);
  var line = '';
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].trim()) { line = lines[i].trim(); break; }
  }
  line = mask_(line);
  return line.length > TITLE_MAX ? line.slice(0, TITLE_MAX - 1) + '…' : line;
}

var EMAIL_RE_ = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
var PHONE_RE_ = /(?:\+?82[-.\s]?)?\(?0\d{1,2}\)?[-.\s]?\d{3,4}[-.\s]?\d{4}(?!\d)/g;

function mask_(s) {
  return String(s == null ? '' : s)
    .replace(EMAIL_RE_, '[메일]')
    .replace(PHONE_RE_, function (m, off, all) {
      // 앞에 숫자가 붙어 있으면(긴 번호의 일부) 그대로 둔다
      return off > 0 && /\d/.test(all.charAt(off - 1)) ? m : '[전화]';
    });
}

/** 사람 칸: 메일만 있으면 @ 앞(계정 이름), 「이름 <메일>」이면 이름만, 그 밖에는 가린 글. 메일은 남기지 않는다. */
function person_(s) {
  s = String(s || '').trim();
  var m = s.match(/([A-Za-z0-9._%+-]+)@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  if (!m) return mask_(s).slice(0, 40);
  var rest = s.replace(/[<(\[]?\s*[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\s*[>)\]]?/g, ' ')
    .replace(/\s+/g, ' ').replace(/^[\s,;·]+|[\s,;·]+$/g, '').trim();
  return (rest ? mask_(rest) : m[1]).slice(0, 40);
}

function clip_(s, n) {
  s = String(s == null ? '' : s).trim();
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

/** 「결정 · 기다리는 것」 글의 D-MMDD-NN → 그 달의 결정 기록 파일(연도는 적은 시각, 없으면 올해). */
function decisionLinks_(text, at) {
  var out = [], seen = {};
  var year = (String(at || '').match(/^(\d{4})-/) || [])[1] || Utilities.formatDate(new Date(), TZ, 'yyyy');
  var re = /\bD-(\d{2})(\d{2})-(\d{1,3})\b/g, m;
  while ((m = re.exec(String(text || ''))) && out.length < MAX_LINKS_PER_CELL) {
    var mm = parseInt(m[1], 10);
    if (mm < 1 || mm > 12 || seen[m[0]]) continue;
    seen[m[0]] = true;
    out.push({ label: m[0], url: DECISIONS_URL + year + '-' + m[1] + '.md' });
  }
  return out;
}

function safeUrl_(u) {
  u = String(u || '').trim();
  if (!/^https?:\/\//i.test(u)) return '';
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(u)) return ''; // 주소에 메일이 있으면 버린다
  return u.length > 2000 ? '' : u;
}

/** 링크 칸 한 개 → [{label, url}] (max 개까지, 기본 MAX_LINKS_PER_CELL). */
function cellLinks_(src, i, shownText, max) {
  var out = [];
  var seen = {};
  max = max || MAX_LINKS_PER_CELL;
  var add = function (label, url) {
    url = safeUrl_(url);
    if (!url || seen[url] || out.length >= max) return;
    seen[url] = true;
    label = mask_(String(label || '').replace(/\s+/g, ' ').trim()).slice(0, 80);
    out.push({ label: label, url: url });
  };
  try {
    var rich = src && src.rich ? src.rich[i][0] : null;
    if (rich) {
      var runs = rich.getRuns();
      for (var r = 0; r < runs.length; r++) {
        var u = runs[r].getLinkUrl();
        if (u) add(runs[r].getText(), u);
      }
      var whole = rich.getLinkUrl && rich.getLinkUrl();
      if (whole) add(rich.getText(), whole);
    }
  } catch (e1) {}
  try {
    var f = src && src.formulas ? String(src.formulas[i][0] || '') : '';
    var re = /HYPERLINK\s*\(\s*"([^"]+)"(?:\s*[,;]\s*"([^"]*)")?/gi, m;
    while ((m = re.exec(f))) add(m[2] || m[1], m[1]);
  } catch (e2) {}
  // 링크가 걸리지 않은 글 속 주소
  var lines = String(shownText || '').split(/\r?\n/);
  lines.forEach(function (line) {
    var urls = line.match(/https?:\/\/[^\s<>"')]+/g) || [];
    urls.forEach(function (u) {
      var label = line.replace(u, '').replace(/[:\-–—|·]\s*$/, '').trim();
      add(label || u, u);
    });
  });
  return out;
}

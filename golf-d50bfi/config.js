// The Firebase web app (Google sign-in, 친구 방): project golfgajoa-6c5a9 (help@uengine.org).
// These values are public by design: the database rules (firebase-rules.json) are what protect the rooms.
// 친구 방 on the page (user 2026-12-06: "일단 친구초대하여 멀티로 게임하는 방식은 off 해. (UI 에서도)"): false hides
// 「친구 방 만들기」, joining by code, invitation links and the 친구 방 line; the game ignores room messages too
// (GolfGame.RoomsOn). true brings it all back — on again (user 2026-12-07: "친구를 카톡이나 링크로 초대하여 친구는
// 설치없이 가볍게 웹페이지에서 참여하여 플레이 할 수 있도록"): the invitation link joins without an account.
window.GOLF_ROOMS = true;

// 웹은 초대받은 방에서만 (user 2026-12-08: "웹으로 초대 받은 사람은 방을 만들 수 없고, 그냥 참가만 한다… 웹 초대 받은
// 사람은 앱을 설치할수 있는 웹스토어/플레이스토어 링크만 연결된다. 그리고 혼자서도 게임을 할 수 없다. 웹은 앱 설치를
// 유도하는 용도일뿐. (그러나 기존 기능들은 숨겨둔다 …)"): false — the page offers the app (Google Play · App Store)
// and an invitation's 「바로 참가」 only; Google sign-in, 혼자 라운드, 친구 방 만들기 and joining by code are hidden (all
// still in golf-web.js; the game's GolfGame.WebFullOn hides its own). true brings them back.
window.GOLF_WEB_FULL = false;
// Where the app is (ios: not out yet — 「준비 중」).
window.GOLF_STORES = { play: 'https://play.google.com/store/apps/details?id=com.uengine.golfgajoa', ios: '' };

window.GOLF_FIREBASE = {
  apiKey: "AIzaSyAKFXbwyIR29DyC2azfPFBl-LJkQM2GvKY",
  authDomain: "golfgajoa-6c5a9.firebaseapp.com",
  databaseURL: "https://golfgajoa-6c5a9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "golfgajoa-6c5a9",
  storageBucket: "golfgajoa-6c5a9.firebasestorage.app",
  messagingSenderId: "700449583313",
  appId: "1:700449583313:web:ff76dc6f0f331ceba795f0",
};

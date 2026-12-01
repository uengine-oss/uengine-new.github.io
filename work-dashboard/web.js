// The dashboard outside Apps Script — a static page (GitHub Pages) with Google sign-in (2026-12-01 사용자: 「이 데시보드를 … 깃헙 페이지 어딘가에
// 올려가지고 커밋을 해주고 로그인을 해야만 유엔진 ORG 계정을 가진 유저로 들어와야지만 … 구글 액션 시트에 접근 권한이 있는 사람만 들어올 수 있습니다 …
// 사용자 이름 자동으로 입력되게끔 피드백에 입력하거나 검수자의 계정이 자동으로 등록되는 거」).
//   · sign-in: Google Identity Services, the company's domain only (DASH_CONFIG.domain — an account from anywhere else is turned away)
//   · the sheet: read and written with the viewer's own Google access (Sheets API) — someone the sheet is not shared with sees nothing
//   · the logic: the same Code.gs as the Apps Script web app, run here over the sheet as read (a SpreadsheetApp stand-in); what it
//     changes is sent back as Sheets API requests (rows inserted after the row above — its format and checkboxes inherited —, text
//     formats, values)
//   · google.script.run: the page (index.html) calls it as in Apps Script — getData · addRequest · addFeedback · markReview · markApprove ·
//     markAccept · requestVideo · whoAmI. 「접수」 (markAccept) is for product owners only: Code.gs checks the 「프로덕트 오너」 tab, and the sheet's edit
//     protection on 접수 · 접수자 refuses anyone else's write here, since this page writes with the viewer's own Google access
// DASH_CONFIG = { clientId, sheetId, domain, code: 'Code.gs' }. The access token stays in this tab only (sessionStorage), for its hour.
// Installed on a phone (manifest · sw.js — 2026-12-02 사용자 「내 대시보드도 모바일에서 앱등록 가능하게 해줘」): the service worker keeps only the
// app shell. Sign-in is the Google popup everywhere except an iPhone/iPad home-screen app (navigator.standalone), where a popup cannot
// hand the token back — there it goes to Google and comes back (OAuth redirect, the token in the address's #fragment, checked against a
// one-time state). That needs this page's address as an authorized redirect URI of the OAuth web client.
// Anyone, read-only (2026-12-02 사용자 「대시보드 앱은 어차피 오픈소스 프로젝트이기 때문에 … 일반 유저 에버리원이 이제 볼 수 있게 해주되 다 모든
// 거는 읽기 전용」): without a sign-in the page shows the public snapshot (DASH_CONFIG.publicUrl — public.json that sheet.py publishes:
// names masked, no emails · attachments · feedback · private links) read-only, with a bar to sign in. Signed-in company users get the live
// sheet as before; one whose account cannot open the sheet falls back to the snapshot. No write ever happens in the public view.
(function () {
  'use strict'
  var CFG = window.DASH_CONFIG || {}
  var SCOPES = 'https://www.googleapis.com/auth/spreadsheets openid email profile'
  var API = 'https://sheets.googleapis.com/v4/spreadsheets/'
  var TABS = ['요청', '단계 기록']
  var OPTIONAL_TABS = ['프로덕트 오너', '공개 제외', '스크린샷'] // (read when there — a sheet without one still opens)
  var FNS = ['getData', 'addRequest', 'addFeedback', 'markReview', 'markApprove', 'markAccept', 'requestVideo', 'whoAmI', 'setPublic']
  var KEY = 'wd-auth'
  var auth = null // {access_token, exp, me: {email, name}}
  var waiters = []
  try {
    var kept = JSON.parse(sessionStorage.getItem(KEY) || 'null')
    if (kept && kept.exp > Date.now() + 60000 && kept.me) auth = kept
  } catch (e) { auth = null }
  // the public view: nobody signed in (and not just back from Google with a token) and a snapshot to show
  var RETURNING = /(?:^#|&)(?:access_token|error)=/.test(location.hash || '')
  var publicMode = !!CFG.publicUrl && !auth && !RETURNING
  var publicReason = publicMode ? 'signed-out' : '' // ('no-access': signed in, but the sheet is not shared with this account)

  // ---------- sign-in ----------
  function ready() { return auth && auth.exp > Date.now() + 60000 ? Promise.resolve(auth) : new Promise(function (r) { waiters.push(r); gate() }) }
  function signedIn(a) {
    auth = a
    try { sessionStorage.setItem(KEY, JSON.stringify(a)) } catch (e) {}
    if (publicMode) { location.reload(); return } // (from the public view: the live sheet, its buttons and the owner's tools — a fresh start)
    hideGate()
    var w = waiters.splice(0)
    w.forEach(function (r) { r(a) })
    whoBar()
  }
  function signOut() {
    try { if (auth && window.google && google.accounts) google.accounts.oauth2.revoke(auth.access_token, function () {}) } catch (e) {}
    auth = null
    try { sessionStorage.removeItem(KEY) } catch (e) {}
    location.reload()
  }
  var client = null
  function tokenClient() {
    if (client) return client
    if (!(window.google && google.accounts && google.accounts.oauth2)) return null
    client = google.accounts.oauth2.initTokenClient({
      client_id: CFG.clientId, scope: SCOPES, hd: CFG.domain || undefined, include_granted_scopes: true,
      callback: onToken, error_callback: function (e) { say('로그인하지 못했어요 — ' + ((e && (e.message || e.type)) || '창이 닫혔어요') + '. 다시 눌러 주세요.', true) },
    })
    return client
  }
  function onToken(r) {
    if (!r || r.error || !r.access_token) { say('로그인하지 못했어요 — ' + ((r && (r.error_description || r.error)) || '알 수 없는 오류'), true); return }
    var t = { access_token: r.access_token, exp: Date.now() + (Number(r.expires_in) || 3600) * 1000 }
    fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + t.access_token } })
      .then(function (x) { if (!x.ok) throw new Error('사용자 정보를 읽지 못했어요(' + x.status + ')'); return x.json() })
      .then(function (u) {
        var email = String(u.email || '')
        var dom = email.split('@')[1] || ''
        // (the company's accounts only — hd is the Workspace domain Google vouches for, the email's domain must match it)
        if (CFG.domain && (dom !== CFG.domain || (u.hd && u.hd !== CFG.domain))) {
          try { google.accounts.oauth2.revoke(t.access_token, function () {}) } catch (e) {}
          say(CFG.domain + ' 계정으로만 들어올 수 있어요 — 회사 계정으로 다시 로그인해 주세요.', true)
          return
        }
        t.me = { email: email, name: String(u.name || '').trim() }
        signedIn(t)
      })
      .catch(function (e) { say(String(e.message || e), true) })
  }
  // ---------- the redirect flow (iOS home-screen app) ----------
  var IOS_STANDALONE = (function () { try { return window.navigator.standalone === true } catch (e) { return false } })()
  var STATE_KEY = 'wd-oauth-state'
  function redirectSignIn() {
    var st = ''
    try { var a = new Uint8Array(16); crypto.getRandomValues(a); st = Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2) }).join('') } catch (e) { st = String(Math.random()).slice(2) + String(Date.now()) }
    try { sessionStorage.setItem(STATE_KEY, st) } catch (e) {}
    var q = { client_id: CFG.clientId, redirect_uri: location.origin + location.pathname, response_type: 'token', scope: SCOPES,
      include_granted_scopes: 'true', state: st, prompt: 'select_account' }
    if (CFG.domain) q.hd = CFG.domain
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + Object.keys(q).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(q[k]) }).join('&'))
  }
  function takeRedirect() {
    // back from Google: #access_token=…&expires_in=…&state=… (or #error=…) — read once, then taken off the address
    var h = location.hash || ''
    if (!/(?:^#|&)(?:access_token|error)=/.test(h)) return false
    var p = {}
    h.slice(1).split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')) })
    var want = null
    try { want = sessionStorage.getItem(STATE_KEY); sessionStorage.removeItem(STATE_KEY) } catch (e) { want = null }
    try { history.replaceState(null, '', location.pathname + location.search) } catch (e) {}
    if (!want || p.state !== want) { gateMsg('로그인 응답을 확인하지 못했어요 — 다시 로그인해 주세요.', true); return true }
    onToken(p.error ? { error: p.error, error_description: p.error_description } : { access_token: p.access_token, expires_in: p.expires_in })
    return true
  }
  function signIn() {
    if (IOS_STANDALONE || CFG.signIn === 'redirect') { redirectSignIn(); return }
    var c = tokenClient()
    if (!c) { say('Google 로그인을 불러오는 중이에요 — 잠시 뒤 다시 눌러 주세요.', true); return }
    c.requestAccessToken({ prompt: '' })
  }

  // ---------- the gate (before sign-in, and when the hour is up) ----------
  var gateEl = null
  function gate() {
    if (gateEl) { gateEl.hidden = false; return }
    var d = document.createElement('div')
    d.className = 'wd-gate'
    d.setAttribute('role', 'dialog')
    d.setAttribute('aria-modal', 'true')
    d.innerHTML = '<div class="wd-card"><h2>작업 흐름 대시보드</h2>'
      + '<p class="wd-sub">' + (CFG.domain ? esc(CFG.domain) + ' Google 계정으로 로그인하세요. ' : '') + '작업 요청 시트를 볼 수 있는 사람만 들어올 수 있어요.</p>'
      + (CFG.clientId ? '<button type="button" class="btn primary wd-in">Google 계정으로 로그인</button>' : '<p class="wd-msg bad">Google 로그인 설정(클라이언트 ID)이 아직 없어요 — 관리자가 설정하면 열려요.</p>')
      + '<p class="wd-msg" role="status" aria-live="polite"></p>'
      + (CFG.publicUrl ? '<button type="button" class="wd-pub-link">로그인 없이 공개 보기로 보기(읽기 전용)</button>' : '') + '</div>'
    document.body.appendChild(d)
    gateEl = d
    var b = d.querySelector('.wd-in')
    if (b) { b.addEventListener('click', signIn); setTimeout(function () { b.focus() }, 50) }
    var pl = d.querySelector('.wd-pub-link')
    if (pl) pl.addEventListener('click', function () { auth = null; try { sessionStorage.removeItem(KEY) } catch (e) {} location.reload() })
    if (auth) gateMsg('로그인한 지 한 시간이 지났어요 — 다시 로그인해 주세요.')
  }
  function hideGate() { if (gateEl) gateEl.hidden = true }
  function gateMsg(t, bad) { gate(); var m = gateEl.querySelector('.wd-msg[role=status]'); m.textContent = t; m.className = 'wd-msg' + (bad ? ' bad' : '') }
  // a message about signing in: on the public bar when the public view is showing (no modal over the board), else on the gate
  function say(t, bad) {
    if (publicMode && pubEl) { var m = pubEl.querySelector('.wd-public-msg'); m.textContent = t; m.className = 'wd-public-msg' + (bad ? ' bad' : ''); return }
    gateMsg(t, bad)
  }
  // ---------- the public view's bar: read-only, and the way in ----------
  var pubEl = null
  var PUBLIC_TEXT = '공개 보기 — 읽기 전용 · 회사 계정으로 로그인하면 요청 · 피드백 · 검수를 할 수 있어요'
  function publicBar() {
    if (pubEl) { pubEl.hidden = false; return }
    var host = document.querySelector('.app') || document.body
    var before = document.querySelector('.filters')
    var d = document.createElement('div')
    d.className = 'wd-public'
    d.setAttribute('role', 'note')
    var noAccess = publicReason === 'no-access'
    d.innerHTML = '<span class="wd-public-txt"></span>'
      + (noAccess || !CFG.clientId ? '' : '<button type="button" class="btn primary wd-public-in">회사 계정으로 로그인</button>')
      + '<span class="wd-public-msg" role="status" aria-live="polite"></span>'
    d.querySelector('.wd-public-txt').textContent = noAccess
      ? '공개 보기 — 읽기 전용 · 이 계정은 작업 시트를 볼 수 없어 공개 스냅숏을 보여 드려요(시트 주인에게 공유를 부탁해 주세요)'
      : PUBLIC_TEXT
    host.insertBefore(d, before && before.parentNode === host ? before : host.firstChild)
    var b = d.querySelector('.wd-public-in')
    if (b) b.addEventListener('click', signIn)
    pubEl = d
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  // who is signed in, and 「로그아웃」, in the page's head
  function whoBar() {
    var host = document.querySelector('.top-actions')
    if (!host || !auth) return
    var w = document.querySelector('.wd-who')
    if (!w) {
      w = document.createElement('span'); w.className = 'wd-who'
      var nm = document.createElement('span'); nm.className = 'wd-name'
      var out = document.createElement('button'); out.type = 'button'; out.className = 'btn wd-out'; out.textContent = '로그아웃'; out.addEventListener('click', signOut)
      w.appendChild(nm); w.appendChild(out); host.insertBefore(w, host.firstChild)
    }
    w.querySelector('.wd-name').textContent = auth.me.name || auth.me.email.split('@')[0]
    w.title = auth.me.email
  }

  // ---------- the Sheets API ----------
  function api(path, opts) {
    return ready().then(function (a) {
      opts = opts || {}
      return fetch(API + path, { method: opts.method || 'GET', headers: Object.assign({ Authorization: 'Bearer ' + a.access_token }, opts.body ? { 'Content-Type': 'application/json' } : {}),
        body: opts.body ? JSON.stringify(opts.body) : undefined })
    }).then(function (r) {
      if (r.status === 401) { auth = null; try { sessionStorage.removeItem(KEY) } catch (e) {} return api(path, opts) }
      if (r.status === 403 && opts.method === 'POST') throw new Error('시트가 이 변경을 막았어요 — 보호된 칸이에요(접수는 프로덕트 오너만 할 수 있어요).')
      if (r.status === 403 || r.status === 404) throw new Error('이 시트를 볼 권한이 없어요 — 시트 주인에게 공유를 부탁해 주세요.')
      if (!r.ok) return r.text().then(function (t) { throw new Error('시트 API ' + r.status + ': ' + t.slice(0, 160)) })
      return r.json()
    })
  }
  var FIELDS = 'properties.title,sheets(properties(sheetId,title),data.rowData.values(formattedValue,effectiveValue,userEnteredValue.formulaValue,hyperlink,textFormatRuns(startIndex,format.link.uri)))'
  var missingTabs = {}
  function readBook() {
    var opt = OPTIONAL_TABS.filter(function (t) { return !missingTabs[t] })
    var tabs = TABS.concat(opt)
    var q = 'includeGridData=true&fields=' + encodeURIComponent(FIELDS) + tabs.map(function (t) { return '&ranges=' + encodeURIComponent("'" + t + "'") }).join('')
    return api(encodeURIComponent(CFG.sheetId) + '?' + q).then(function (j) { return makeBook(j) }, function (e) {
      // (an optional tab that is not there makes the whole read a 400 — read again without the one Google names, or without them all)
      var msg = String(e && e.message)
      if (opt.length && /시트 API 400/.test(msg)) {
        var named = opt.filter(function (t) { return msg.indexOf(t) >= 0 })
        ;(named.length ? named : opt).forEach(function (t) { missingTabs[t] = true })
        return readBook()
      }
      throw e
    })
  }

  // ---------- SpreadsheetApp, over the sheet as read ----------
  function cellOf(x) {
    x = x || {}
    var ev = x.effectiveValue || {}
    var v = 'boolValue' in ev ? ev.boolValue : 'numberValue' in ev ? ev.numberValue : 'stringValue' in ev ? ev.stringValue : ''
    var text = x.formattedValue == null ? '' : String(x.formattedValue)
    var runs = (x.textFormatRuns || []).map(function (r, i, all) {
      var end = i + 1 < all.length ? all[i + 1].startIndex || 0 : text.length
      return [text.slice(r.startIndex || 0, end), (r.format && r.format.link && r.format.link.uri) || null]
    })
    return { v: v, s: text, f: (x.userEnteredValue && x.userEnteredValue.formulaValue) || '', link: x.hyperlink || null, runs: runs }
  }
  function makeBook(j) {
    var book = { title: (j.properties && j.properties.title) || '', sheets: {}, ops: { inserts: [], cells: [], fmts: [], adds: [] }, wrote: {} }
    ;(j.sheets || []).forEach(function (s) {
      var rows = (((s.data || [])[0] || {}).rowData || []).map(function (r) { return (r.values || []).map(cellOf) })
      book.sheets[s.properties.title] = mkSheet(book, s.properties.title, s.properties.sheetId, rows)
    })
    book.getName = function () { return book.title }
    book.getSheetByName = function (n) { return book.sheets[n] || null }
    book.insertSheet = function (n) { book.ops.adds.push(n); return (book.sheets[n] = mkSheet(book, n, null, [])) }
    return book
  }
  function mkSheet(book, name, sheetId, rows) {
    var sh = { name: name, sheetId: sheetId, rows: rows }
    var at = function (r, c) { var row = sh.rows[r - 1]; return (row && row[c - 1]) || null }
    var put = function (r, c, v) {
      while (sh.rows.length < r) sh.rows.push([])
      var row = sh.rows[r - 1]
      while (row.length < c) row.push(cellOf(null))
      row[c - 1] = { v: v, s: v === true ? 'TRUE' : v === false ? 'FALSE' : v == null ? '' : String(v), f: '', link: null, runs: [] }
      book.ops.cells.push({ sheet: sh, r: r, c: c, v: v })
      book.wrote[name] = true
    }
    sh.getName = function () { return name }
    sh.getParent = function () { return book }
    sh.getLastRow = function () { return sh.rows.length }
    sh.getLastColumn = function () { return sh.rows.reduce(function (m, r) { return Math.max(m, r.length) }, 0) }
    sh.setFrozenRows = function () { return sh }
    sh.insertRowAfter = function (n) {
      // (rows are inserted before anything is written in that call — their places are the ones the writes then use)
      if (book.wrote[name]) throw new Error('insert after a write on ' + name)
      while (sh.rows.length < n) sh.rows.push([])
      sh.rows.splice(n, 0, [])
      book.ops.inserts.push({ sheet: sh, after: n })
      return sh
    }
    sh.getRange = function (r, c, nr, nc) {
      nr = nr || 1; nc = nc || 1
      var grid = function (fn) { var out = []; for (var i = 0; i < nr; i++) { var line = []; for (var k = 0; k < nc; k++) line.push(fn(at(r + i, c + k))); out.push(line) } return out }
      var rg = {
        getValues: function () { return grid(function (x) { return x ? x.v : '' }) },
        getDisplayValues: function () { return grid(function (x) { return x ? x.s : '' }) },
        getDisplayValue: function () { var x = at(r, c); return x ? x.s : '' },
        getValue: function () { var x = at(r, c); return x ? x.v : '' },
        getFormulas: function () { return grid(function (x) { return x ? x.f : '' }) },
        getRichTextValues: function () {
          return grid(function (x) {
            if (!x) return null
            var runs = x.runs.length ? x.runs : [[x.s, null]]
            return { getText: function () { return x.s }, getLinkUrl: function () { return x.link }, getRuns: function () { return runs.map(function (u) { return { getText: function () { return u[0] }, getLinkUrl: function () { return u[1] } } }) } }
          })
        },
        setValue: function (v) { put(r, c, v); return rg },
        setValues: function (vs) { vs.forEach(function (line, i) { line.forEach(function (v, k) { put(r + i, c + k, v) }) }); return rg },
        setNumberFormat: function (f) { if (f === '@') book.ops.fmts.push({ sheet: sh, r: r, c: c }); return rg },
        setFontWeight: function () { return rg },
        copyTo: function () {},
        getDataValidations: function () { return grid(function () { return null }) },
        setDataValidations: function () { return rg },
      }
      return rg
    }
    return sh
  }
  // what the call changed → the Sheets API: new tabs, inserted rows (after the row above — its format and checkboxes inherited) and text
  // formats in one batchUpdate, then the values (RAW: a time stays the text it is, a check is true/false)
  function colName(c) { var s = ''; while (c > 0) { var m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26) } return s }
  function flush(book) {
    var ops = book.ops
    if (!ops.inserts.length && !ops.cells.length && !ops.fmts.length && !ops.adds.length) return Promise.resolve()
    var id = encodeURIComponent(CFG.sheetId)
    var step = Promise.resolve()
    if (ops.adds.length) {
      step = api(id + ':batchUpdate', { method: 'POST', body: { requests: ops.adds.map(function (n) { return { addSheet: { properties: { title: n } } } }) } }).then(function (r) {
        ;(r.replies || []).forEach(function (rep, i) { book.sheets[ops.adds[i]].sheetId = rep.addSheet.properties.sheetId })
      })
    }
    return step.then(function () {
      var reqs = ops.inserts.map(function (x) { return { insertDimension: { range: { sheetId: x.sheet.sheetId, dimension: 'ROWS', startIndex: x.after, endIndex: x.after + 1 }, inheritFromBefore: x.after > 0 } } })
        .concat(ops.fmts.map(function (x) { return { repeatCell: { range: { sheetId: x.sheet.sheetId, startRowIndex: x.r - 1, endRowIndex: x.r, startColumnIndex: x.c - 1, endColumnIndex: x.c }, cell: { userEnteredFormat: { numberFormat: { type: 'TEXT' } } }, fields: 'userEnteredFormat.numberFormat' } } }))
      return reqs.length ? api(id + ':batchUpdate', { method: 'POST', body: { requests: reqs } }) : null
    }).then(function () {
      if (!ops.cells.length) return null
      // (the last write of a cell wins)
      var last = {}
      ops.cells.forEach(function (x) { last[x.sheet.name + '!' + x.r + ':' + x.c] = x })
      var data = Object.keys(last).map(function (k) { var x = last[k]; return { range: "'" + x.sheet.name + "'!" + colName(x.c) + x.r, values: [[x.v == null ? '' : x.v]] } })
      return api(id + '/values:batchUpdate', { method: 'POST', body: { valueInputOption: 'RAW', data: data } })
    })
  }

  // ---------- Code.gs, here ----------
  var codeText = null
  function code() { return codeText ? Promise.resolve(codeText) : fetch(CFG.code || 'Code.gs').then(function (r) { if (!r.ok) throw new Error('Code.gs ' + r.status); return r.text() }).then(function (t) { codeText = t; return t }) }
  var dtf = null
  function formatDate(d, tz, f) {
    dtf = dtf || new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    var p = {}
    dtf.formatToParts(d).forEach(function (x) { p[x.type] = x.value })
    return String(f).replace('yyyy', p.year).replace('MM', p.month).replace('dd', p.day).replace('HH', p.hour).replace('mm', p.minute)
  }
  function gs(book) {
    return code().then(function (src) {
      var shims = {
        SpreadsheetApp: { getActiveSpreadsheet: function () { return book }, CopyPasteType: { PASTE_FORMAT: 'PASTE_FORMAT' } },
        Utilities: { formatDate: formatDate },
        Session: { getActiveUser: function () { return { getEmail: function () { return auth ? auth.me.email : '' }, getName: function () { return auth ? auth.me.name : '' } } } },
        CacheService: { getScriptCache: function () { return { get: function () { return null }, put: function () {}, remove: function () {} } } },
        LockService: { getDocumentLock: function () { return { tryLock: function () { return true }, releaseLock: function () {} } } },
        HtmlService: {},
      }
      var names = Object.keys(shims)
      // eslint-disable-next-line no-new-func
      var f = new Function(names.join(','), src + '\n;return {' + FNS.map(function (n) { return n + ': typeof ' + n + " === 'function' ? " + n + ' : null' }).join(',') + '};')
      return f.apply(null, names.map(function (n) { return shims[n] }))
    })
  }
  // ---------- the public view's data: the snapshot, read-only ----------
  var WRITES = ['addRequest', 'addFeedback', 'markReview', 'markApprove', 'markAccept', 'requestVideo', 'setPublic']
  function loadPublic() {
    // (raw.githubusercontent.com serves it with a 5-minute cache — fine: the snapshot itself is made every 15 minutes at most)
    // The last snapshot stays in this browser (localStorage — a convenience only) so the installed app still shows the board offline.
    var ok = function (d) { return d && d.public === true && Array.isArray(d.rows) }
    return fetch(CFG.publicUrl, { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('공개 데이터를 읽지 못했어요(' + r.status + ')')
      return r.json()
    }).then(function (d) {
      if (!ok(d)) throw new Error('공개 데이터의 모양이 달라요')
      try { localStorage.setItem(LAST_KEY, JSON.stringify(d)) } catch (e) {}
      d.publicReason = publicReason
      return d
    }, function (e) {
      var last = null
      try { last = JSON.parse(localStorage.getItem(LAST_KEY) || 'null') } catch (x) { last = null }
      if (!ok(last)) throw e
      last.offline = true; last.publicReason = publicReason
      return last
    })
  }
  var LAST_KEY = 'wd-public-last'
  function publicCall(name) {
    if (name === 'getData') return loadPublic()
    if (name === 'whoAmI') return Promise.resolve({ name: '', account: '', owner: false, readOnly: true })
    return Promise.reject(new Error('공개 보기는 읽기 전용이에요 — 회사 계정으로 로그인하면 할 수 있어요.'))
  }
  function call(name, args) {
    if (publicMode) return publicCall(name)
    return liveCall(name, args).catch(function (e) {
      // signed in, but this account cannot open the sheet: the public snapshot instead (read-only), and why
      if (name === 'getData' && CFG.publicUrl && /볼 권한이 없어요/.test(String(e && e.message))) {
        publicMode = true; publicReason = 'no-access'; publicBar()
        return loadPublic()
      }
      throw e
    })
  }
  function liveCall(name, args) {
    return ready().then(function () { return readBook() }).then(function (book) {
      return gs(book).then(function (G) {
        if (!G[name]) throw new Error(name + ' 이 Code.gs 에 없어요')
        var res = G[name].apply(null, args)
        return flush(book).then(function () { return JSON.parse(JSON.stringify(res == null ? null : res)) })
      })
    })
  }

  // ---------- google.script.run, as the page uses it ----------
  function runner(ok, bad) {
    var o = { withSuccessHandler: function (f) { return runner(f, bad) }, withFailureHandler: function (f) { return runner(ok, f) } }
    FNS.forEach(function (n) {
      o[n] = function () {
        var args = [].slice.call(arguments)
        call(n, args).then(function (r) { if (ok) ok(r) }, function (e) { if (bad) bad(e instanceof Error ? e : new Error(String(e))) })
      }
    })
    return o
  }
  function install() { window.google = window.google || {}; window.google.script = { run: runner() } }
  window.__wdInstall = install // (the sign-in library sets window.google when it loads — the runner goes back on it)
  install()
  // ---------- the installed app: the service worker (app shell only — see sw.js) ----------
  function registerSW() {
    try {
      var secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1'
      if (secure && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {})
    } catch (e) {}
  }
  window.addEventListener('load', function () {
    install(); registerSW(); takeRedirect()
    if (auth) whoBar()
    else if (publicMode) publicBar()
    else gate()
  })
  window.__wd = { signOut: signOut, state: function () { return { signedIn: !!auth, me: auth && auth.me, standalone: IOS_STANDALONE, public: publicMode, reason: publicReason } } }
})()

/* 회원 로그인(이메일 + 메일로 받은 숫자 4자리) — 구글 시트에 붙이는 Apps Script
   설치: tools/account/README.md
   게임 쪽: school/account.js (주소는 stats-config.js 의 window.ACCOUNT_URL)

   시트 'accounts' 한 줄 = 회원 한 명
   email | data(저장 내용 JSON) | tokens(로그인 기기 표의 해시 JSON) | created | updated | lastLogin
   숫자 4자리는 시트에 적지 않고 CacheService 에 10분만 둔다(해시로). */

var SHEET = 'accounts';
var HEAD = ['email', 'data', 'tokens', 'created', 'updated', 'lastLogin'];
var CODE_MIN = 10;          // 숫자 유효 시간(분)
var MAX_TRY = 5;            // 숫자 틀릴 수 있는 횟수
var RESEND_SEC = 60;        // 같은 주소로 다시 보내기 간격
var DAY_MAX = 10;           // 같은 주소로 하루 보낼 수 있는 횟수
var MAX_DEV = 10;           // 한 회원이 동시에 로그인해 둘 수 있는 기기 수
var GAME = '갑자기 미국고등학생이 되었다';

function doPost(e) {
  var out;
  try {
    var q = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var fn = { send: send_, verify: verify_, load: load_, save: save_, logout: logout_ }[q.a];
    out = fn ? fn(q) : { ok: false, err: 'bad_action' };
  } catch (err) {
    out = { ok: false, err: 'server', msg: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return ContentService.createTextOutput('{"ok":true,"service":"account"}').setMimeType(ContentService.MimeType.JSON); }

/* ---------- 도우미 ---------- */
function mail_(s) { s = String(s || '').trim().toLowerCase(); return /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/.test(s) ? s : ''; }
function hash_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)); }
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function find_(sh, email) {
  var f = sh.getRange('A:A').createTextFinder(email).matchEntireCell(true).findNext();
  return f ? f.getRow() : 0;
}
function row_(sh, r) { var v = sh.getRange(r, 1, 1, HEAD.length).getValues()[0]; return { email: v[0], data: v[1], tokens: JSON.parse(v[2] || '[]'), created: v[3] }; }
function now_() { return new Date(); }
/* 로그인표로 회원 줄 찾기 */
function auth_(q) {
  var email = mail_(q.email), tok = String(q.token || '');
  if (!email || tok.length < 20) return null;
  var sh = sheet_(), r = find_(sh, email);
  if (!r) return null;
  var u = row_(sh, r), h = hash_(tok);
  for (var i = 0; i < u.tokens.length; i++) if (u.tokens[i].h === h) { u.sh = sh; u.r = r; u.i = i; return u; }
  return null;
}

/* ---------- 1. 숫자 4자리 보내기 ---------- */
function send_(q) {
  var email = mail_(q.email);
  if (!email) return { ok: false, err: 'bad_email' };
  var c = CacheService.getScriptCache(), k = 'c:' + hash_(email), dk = 'd:' + hash_(email);
  var old = JSON.parse(c.get(k) || 'null');
  if (old && (Date.now() - old.t) < RESEND_SEC * 1000) return { ok: false, err: 'wait', sec: Math.ceil(RESEND_SEC - (Date.now() - old.t) / 1000) };
  var day = Number(c.get(dk) || 0);
  if (day >= DAY_MAX) return { ok: false, err: 'day_limit' };
  if (MailApp.getRemainingDailyQuota() < 1) return { ok: false, err: 'quota' };
  var code = ('000' + Math.floor(Math.random() * 10000)).slice(-4);   // 보낼 때마다 새로 랜덤
  c.put(k, JSON.stringify({ h: hash_(email + ':' + code), t: Date.now(), n: 0 }), CODE_MIN * 60);
  c.put(dk, String(day + 1), 86400);
  MailApp.sendEmail({
    to: email,
    subject: '[' + GAME + '] 로그인 숫자 ' + code,
    body: '로그인 숫자: ' + code + '\n\n게임 화면에 이 숫자 4개를 넣어 주세요. ' + CODE_MIN + '분 동안 쓸 수 있습니다.\n내가 요청하지 않았다면 이 메일은 지우셔도 됩니다.\n\nYour login code: ' + code,
    htmlBody: '<div style="font-family:sans-serif;max-width:420px;margin:auto;padding:24px;background:#0d1533;color:#fff;border-radius:14px;text-align:center">'
      + '<div style="color:#c9a64a;font-size:13px;letter-spacing:.2em">' + GAME + '</div>'
      + '<div style="margin:18px 0 6px;font-size:14px">로그인 숫자 · Login code</div>'
      + '<div style="font-size:44px;font-weight:700;letter-spacing:.35em;color:#c9a64a">' + code + '</div>'
      + '<div style="margin-top:14px;font-size:12px;color:#aab">' + CODE_MIN + '분 동안 쓸 수 있습니다. 요청하지 않았다면 지우셔도 됩니다.</div></div>',
    name: GAME
  });
  return { ok: true, min: CODE_MIN };
}

/* ---------- 2. 숫자 확인 → 로그인표 ---------- */
function verify_(q) {
  var email = mail_(q.email), code = String(q.code || '').replace(/\D/g, '');
  if (!email || code.length !== 4) return { ok: false, err: 'bad_code' };
  var c = CacheService.getScriptCache(), k = 'c:' + hash_(email), s = JSON.parse(c.get(k) || 'null');
  if (!s) return { ok: false, err: 'expired' };
  if (s.h !== hash_(email + ':' + code)) {
    s.n++;
    if (s.n >= MAX_TRY) { c.remove(k); return { ok: false, err: 'too_many' }; }
    c.put(k, JSON.stringify(s), CODE_MIN * 60);
    return { ok: false, err: 'wrong', left: MAX_TRY - s.n };
  }
  c.remove(k);   // 한 번 쓴 숫자는 버림
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_(), r = find_(sh, email), token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''), isNew = !r;
    var dev = String(q.dev || '').slice(0, 40);
    if (isNew) { sh.appendRow([email, '', '[]', now_(), '', '']); r = sh.getLastRow(); }
    var u = row_(sh, r);
    u.tokens.push({ h: hash_(token), d: dev, t: Date.now() });
    while (u.tokens.length > MAX_DEV) u.tokens.shift();   // 오래된 기기부터 로그아웃
    sh.getRange(r, 3).setValue(JSON.stringify(u.tokens));
    sh.getRange(r, 6).setValue(now_());
    return { ok: true, token: token, email: email, isNew: isNew, data: u.data ? JSON.parse(u.data) : null };
  } finally { lock.releaseLock(); }
}

/* ---------- 3. 저장 내용 받기 ---------- */
function load_(q) {
  var u = auth_(q);
  if (!u) return { ok: false, err: 'auth' };
  return { ok: true, data: u.data ? JSON.parse(u.data) : null };
}

/* ---------- 4. 저장 내용 올리기 ---------- */
function save_(q) {
  var d = q.data;
  if (!d || typeof d !== 'object') return { ok: false, err: 'bad_data' };
  var s = JSON.stringify(d);
  if (s.length > 45000) return { ok: false, err: 'too_big' };   // 시트 한 칸 한도(5만 자) 아래
  var u = auth_(q);
  if (!u) return { ok: false, err: 'auth' };
  u.sh.getRange(u.r, 2).setValue(s);
  u.sh.getRange(u.r, 5).setValue(now_());
  return { ok: true };
}

/* ---------- 5. 로그아웃(이 기기 표만 지움) ---------- */
function logout_(q) {
  var u = auth_(q);
  if (!u) return { ok: true };
  u.tokens.splice(u.i, 1);
  u.sh.getRange(u.r, 3).setValue(JSON.stringify(u.tokens));
  return { ok: true };
}

/* 설치 후 한 번 실행해 권한(메일 보내기·시트)을 허락하고 시트를 만든다 */
function setup() { sheet_(); Logger.log('메일 남은 한도: ' + MailApp.getRemainingDailyQuota()); }

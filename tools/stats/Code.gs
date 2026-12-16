// 갑자기 미국고등학생이 되었다 서버 (구글 시트 Apps Script) — 통계 + 회원 로그인 + 관리자 페이지, 파일 하나(2026-12-16 dev1)
// 설치: tools/account/README.md '설치'. 시트의 확장 프로그램 > Apps Script에 이 코드를 통째로 붙여 넣고 웹 앱으로 배포한다(실행: 나, 액세스: 모든 사용자).
// 게임은 같은 주소를 stats-config.js의 STATS_URL·ACCOUNT_URL 둘 다에 넣는다. 관리자 페이지 /admin/ 은 ADMIN_KEY(비밀번호)로 연다.
// 공개 저장소에는 비밀번호를 넣지 않는다. 처음 한 번 넣으면 스크립트 속성(ADMIN_KEY)에 저장돼, 코드를 다시 붙여 넣어도 그대로 쓰인다.
const ADMIN_KEY = 'PUT_ADMIN_KEY_HERE';
function adminKey_() {
  const pr = PropertiesService.getScriptProperties(), saved = pr.getProperty('ADMIN_KEY');
  if (ADMIN_KEY && ADMIN_KEY !== 'PUT_ADMIN_KEY_HERE') { if (saved !== ADMIN_KEY) pr.setProperty('ADMIN_KEY', ADMIN_KEY); return ADMIN_KEY; }
  return saved || '';
}
// 비밀번호가 짧아서 틀린 시도가 10분에 20번을 넘으면 10분 동안 관리자 읽기를 막는다
function keyOk_(e) {
  const k = adminKey_(), c = CacheService.getScriptCache(), bad = Number(c.get('adminBad') || 0);
  if (!k || bad >= 20) return false;
  if (e.parameter.key && e.parameter.key === k) return true;
  c.put('adminBad', String(bad + 1), 600); return false;
}

// 시트 두 장. 파이어베이스로 옮길 때 players/{pid}, sessions/{sid} 문서로 그대로 옮기면 된다
// 열은 뒤에만 더한다(앞 열 순서를 바꾸면 예전 줄이 어긋난다). 2026-12-04: 접속 환경·경로·플레이 내용·방문·클로드 테스트(test) 추가
const COLS = {
  players:  ['pid','name','country','age','device','lang','firstSeen','lastSeen','sessions','playSec','bestCash',
             'browser','screen','tz','ref','test','char','admin'],
  sessions: ['sid','pid','city','device','version','startedAt','updatedAt','playSec','cashStart','cashEnd','earned',
             'browser','screen','orient','tz','localHour','ref','jobs','jobsDelivery','jobsWalk','jobsRace','jobsEscape','jobsOther',
             'busted','maxStars','distKm','goal','test','char','missions','level'],   // missions·level: 학교 진행(2026-12-16 dev2)
  visits:   ['visId','vid','pid','city','version','at','updatedAt','stage','staySec','device','browser','screen','orient','tz','lang','ref','test'],
};
const STAGES = ['title','signup','started'];
const AGES = ['u14','14-19','20s','30s','40s','50+'];
const CHAR_OK = c => /^[a-z_]{2,20}$/.test(String(c || ''));   // 고른 인물 id(학생이 늘어 목록 대신 모양만 확인, 2026-12-16)

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(COLS[name]); sh.setFrozenRows(1); }
  else if (sh.getLastColumn() < COLS[name].length) sh.getRange(1, 1, 1, COLS[name].length).setValues([COLS[name]]);   // 새 열 제목 붙이기
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function id_(v) { v = String(v || ''); return /^[a-z0-9]{8,32}$/.test(v) ? v : null; }
function num_(v, max) { v = Math.round(Number(v) || 0); return Math.max(0, Math.min(max, v)); }
// 수식으로 해석되지 않게 맨 앞 = + - @ 를 지우고, 글자 수를 자른다
function txt_(v, n) { return String(v || '').replace(/[\u0000-\u001f<>]/g, '').replace(/^[=+\-@\s]+/, '').trim().slice(0, n); }

function findRow_(sh, key) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const c = sh.getRange(2, 1, last - 1, 1).createTextFinder(key).matchEntireCell(true).findNext();
  return c ? c.getRow() : 0;
}
function read_(sh, row) { const n = sh.getLastColumn(), v = sh.getRange(row, 1, 1, n).getValues()[0]; const o = {}; sh.getRange(1, 1, 1, n).getValues()[0].forEach((k, i) => { if (k) o[k] = v[i]; }); return o; }
function write_(sh, name, row, o) { const v = [COLS[name].map(k => o[k] === undefined ? '' : o[k])]; if (row) sh.getRange(row, 1, 1, v[0].length).setValues(v); else sh.appendRow(v[0]); }

// 같은 플레이어가 1분에 40번 넘게 보내면 무시(장난 막기)
function tooMany_(pid) {
  const c = CacheService.getScriptCache(), k = 'r' + pid, n = Number(c.get(k) || 0);
  if (n > 40) return true;
  c.put(k, String(n + 1), 60);
  return false;
}

// 접속 환경 값(플레이어·판·방문 공통)
function env_(o, d) {
  o.device = txt_(d.device, 30); o.browser = txt_(d.browser, 20); o.screen = txt_(d.screen, 12);
  o.tz = txt_(d.tz, 40); o.ref = txt_(d.ref, 40);
  if (d.test) o.test = 1;
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false }); }
  if (d.a) return acPost_(d);   // 회원 로그인(아래 '회원' 부분)
  if (d.type === 'visit') return visit_(d);
  const pid = id_(d.pid);
  if (!pid || tooMany_(pid)) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date();
    const P = sheet_('players');
    const pr = findRow_(P, pid);
    const p = pr ? read_(P, pr) : { pid: pid, firstSeen: now, sessions: 0, playSec: 0, bestCash: 0 };
    p.lastSeen = now;
    if (d.type === 'player') {
      const name = txt_(d.name, 16), country = /^[A-Z]{2}$/.test(d.country) ? d.country : '', age = AGES.indexOf(d.age) >= 0 ? d.age : '';
      if (!name) return out_({ ok: false });   // 닉네임만 필수
      p.name = name; p.country = country; p.age = age; p.char = CHAR_OK(d.char) ? d.char : '';
      env_(p, d); p.lang = txt_(d.lang, 12);
      write_(P, 'players', pr, p);
      return out_({ ok: true });
    }
    if (d.type === 'session') {
      const sid = id_(d.sid);
      if (!sid) return out_({ ok: false });
      const S = sheet_('sessions');
      const sr = findRow_(S, sid);
      const s = sr ? read_(S, sr) : { sid: sid, pid: pid, startedAt: now, playSec: 0, cashStart: num_(d.cashStart, 1e9) };
      if (String(s.pid) !== pid) return out_({ ok: false });
      const play = num_(d.playSec, 86400), before = Number(s.playSec) || 0;
      s.city = txt_(d.city, 20); s.version = txt_(d.version, 10); env_(s, d);
      s.orient = d.orient === 'landscape' ? 'landscape' : 'portrait'; s.localHour = num_(d.localHour, 23);
      ['jobs','jobsDelivery','jobsWalk','jobsRace','jobsEscape','jobsOther','busted'].forEach(k => s[k] = num_(d[k], 9999));
      s.maxStars = num_(d.maxStars, 5); s.distKm = Math.max(0, Math.min(99999, Number(d.distKm) || 0)); s.goal = d.goal ? 1 : 0; s.char = CHAR_OK(d.char) ? d.char : '';
      s.missions = String(d.missions || '').split(',').filter(x => /^[a-z_]{2,20}$/.test(x)).slice(0, 30).join(','); s.level = num_(d.level, 31);   // 레벨 단계 1~31(vocab/level.js)
      s.updatedAt = now; s.playSec = Math.max(before, play);
      s.cashEnd = num_(d.cash, 1e9); s.earned = Math.max(0, s.cashEnd - (Number(s.cashStart) || 0));
      write_(S, 'sessions', sr, s);
      if (!sr) p.sessions = (Number(p.sessions) || 0) + 1;
      p.playSec = (Number(p.playSec) || 0) + Math.max(0, s.playSec - before);
      p.bestCash = Math.max(Number(p.bestCash) || 0, s.cashEnd);
      if (!p.device) p.device = s.device;
      write_(P, 'players', pr, p);
      return out_({ ok: true });
    }
    return out_({ ok: false });
  } finally { lock.releaseLock(); }
}

// 방문: 페이지를 열 때마다 한 줄(visId). 입력 전 방문자도 vid로 남는다
function visit_(d) {
  const vid = id_(d.vid), visId = id_(d.visId);
  if (!vid || !visId || tooMany_(vid)) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date(), V = sheet_('visits'), r = findRow_(V, visId);
    const v = r ? read_(V, r) : { visId: visId, vid: vid, at: now };
    if (String(v.vid) !== vid) return out_({ ok: false });
    v.updatedAt = now; v.pid = id_(d.pid) || v.pid || ''; v.city = txt_(d.city, 20); v.version = txt_(d.version, 10);
    const st = STAGES.indexOf(d.stage);   // 단계는 앞으로만(title → signup → started)
    if (st > STAGES.indexOf(String(v.stage))) v.stage = d.stage; else if (!v.stage) v.stage = 'title';
    v.staySec = Math.max(Number(v.staySec) || 0, num_(d.staySec, 86400));
    env_(v, d); v.orient = d.orient === 'landscape' ? 'landscape' : 'portrait'; v.lang = txt_(d.lang, 12);
    write_(V, 'visits', r, v);
    return out_({ ok: true });
  } finally { lock.releaseLock(); }
}

// 관리자 페이지가 읽어 가는 곳. 키가 맞아야만 준다
function doGet(e) {
  // 게임이 "이 플레이어가 관리자인가"만 묻는다(키 없이, 참/거짓만 돌려줌). 관리자는 옷 변경 메뉴가 보인다(2026-12-10)
  if (e.parameter.act === 'me') {
    const pid = id_(e.parameter.pid);
    if (!pid) return out_({ ok: true, admin: false });
    const P = sheet_('players'), r = findRow_(P, pid);
    return out_({ ok: true, admin: !!(r && Number(read_(P, r).admin) === 1) });
  }
  // 관리자 페이지가 플레이어를 관리자로 지정·해제한다(키 필요)
  if (e.parameter.act === 'setAdmin') {
    if (!keyOk_(e)) return out_({ ok: false, error: 'key' });
    const pid = id_(e.parameter.pid), lock = LockService.getScriptLock();
    if (!pid) return out_({ ok: false });
    lock.waitLock(10000);
    try {
      const P = sheet_('players'), r = findRow_(P, pid);
      if (!r) return out_({ ok: false });
      const p = read_(P, r); p.admin = e.parameter.v === '1' ? 1 : ''; write_(P, 'players', r, p);
      return out_({ ok: true, admin: p.admin === 1 });
    } finally { lock.releaseLock(); }
  }
  if (!keyOk_(e)) return out_({ ok: false, error: 'key' });
  const rows = name => {
    const sh = sheet_(name), last = sh.getLastRow();
    if (last < 2) return [];
    const from = Math.max(2, last - 20000 + 1);   // 너무 많으면 최근 2만 줄만
    const head = COLS[name];
    return sh.getRange(from, 1, last - from + 1, head.length).getValues().map(r => { const o = {}; head.forEach((k, i) => o[k] = r[i] instanceof Date ? r[i].toISOString() : r[i]); return o; });
  };
  return out_({ ok: true, players: rows('players'), sessions: rows('sessions'), visits: rows('visits'), accounts: acList_(), at: new Date().toISOString() });
}

/* ==================== 회원 로그인(이메일 + 메일로 받은 숫자 4자리) ====================
   게임 쪽: school/account.js. 시트 'accounts' 한 줄 = 회원 한 명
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

function acPost_(q) {
  var o;
  try { var fn = { send: send_, verify: verify_, load: load_, save: save_, logout: logout_ }[q.a]; o = fn ? fn(q) : { ok: false, err: 'bad_action' }; }
  catch (err) { o = { ok: false, err: 'server', msg: String(err) }; }
  return out_(o);
}
/* 관리자 페이지용 회원 목록(숫자·로그인표는 빼고) */
function acList_() {
  var sh = sheet_ac_(), last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, HEAD.length).getValues().map(function (v) {
    var d = {}, p = {}, lv = {};
    try { d = JSON.parse(v[1] || '{}'); } catch (e) {}
    try { p = JSON.parse(d['ca-player'] || '{}'); } catch (e) {}
    try { lv = JSON.parse(d['ns-level'] || '{}'); } catch (e) {}
    var t = []; try { t = JSON.parse(v[2] || '[]'); } catch (e) {}
    var iso = function (x) { return x instanceof Date ? x.toISOString() : String(x || ''); };
    return { email: v[0], name: p.name || '', pid: p.pid || '', char: p.char || '', step: lv.step || 0, devices: t.length, created: iso(v[3]), updated: iso(v[4]), lastLogin: iso(v[5]) };
  });
}

/* ---------- 도우미 ---------- */
function mail_(s) { s = String(s || '').trim().toLowerCase(); return /^[a-z0-9][^\s@]{0,63}@[a-z0-9][^\s@]{0,189}\.[a-z]{2,}$/.test(s) ? s : ''; }   // 첫 글자는 영문·숫자(=·+로 시작하면 시트가 수식으로 읽음)
function hash_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)); }
function sheet_ac_() {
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
  var sh = sheet_ac_(), r = find_(sh, email);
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
    var sh = sheet_ac_(), r = find_(sh, email), token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''), isNew = !r;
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
function setup() { sheet_ac_(); ['players','sessions','visits'].forEach(sheet_); Logger.log('메일 남은 한도: ' + MailApp.getRemainingDailyQuota()); }

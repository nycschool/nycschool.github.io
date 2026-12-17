// 갑자기 미국고등학생이 되었다 서버 (구글 시트 Apps Script) — 통계 + 회원 로그인 + 관리자 페이지, 파일 하나(2026-12-16 dev1, 학교 게임용 시트 2026-12-17 dev2)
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

// 시트(탭) 구성 — 학교 게임용(2026-12-17). 칸은 위치로 읽고 쓴다(COLS 순서 = 시트 열 순서). 첫 줄은 한국어 이름(LABEL).
// 예전 시티 아케이드 구성(영어 탭 players·sessions·visits·accounts)은 처음 실행될 때 저절로 옮기고(ready_), 옛 탭은 '<이름>_옛날'로 남긴다.
const TAB = { players: '플레이어', sessions: '판 기록', visits: '방문', accounts: '회원', summary: '요약' };
const COLS = {
  players:  ['pid','name','char','level','levelName','missions','playSec','sessions','firstSeen','lastSeen','country','age','lang','device','browser','screen','tz','ref','test','admin'],
  sessions: ['sid','pid','startedAt','updatedAt','playSec','level','levelName','missions','distKm','char','version','device','browser','screen','orient','tz','localHour','ref','test'],
  visits:   ['visId','vid','pid','at','updatedAt','stage','staySec','version','device','browser','screen','orient','tz','lang','ref','test'],
};
const LABEL = {
  players:  ['플레이어ID','닉네임','인물','레벨 단계','레벨','끝낸 미션','플레이 시간(초)','판 수','첫 접속','마지막 접속','국가','연령대','언어','기기','브라우저','화면','시간대','들어온 경로','클로드 시험','관리자'],
  sessions: ['판ID','플레이어ID','시작','마지막 기록','플레이 시간(초)','레벨 단계','레벨','끝낸 미션','걸은 거리(km)','인물','버전','기기','브라우저','화면','화면 방향','시간대','현지 시작 시각','들어온 경로','클로드 시험'],
  visits:   ['방문ID','방문자ID','플레이어ID','방문 시각','마지막 기록','단계','머문 시간(초)','버전','기기','브라우저','화면','화면 방향','시간대','언어','들어온 경로','클로드 시험'],
};
// 미션(school/missions.js 순서). 게임은 끝낸 미션을 jobsRace(비트)·레벨을 jobsEscape(단계+1)로도 보낸다(2026-12-16 방식, 그대로 받음)
const MISSIONS = [['welcome','WELCOME'],['office','FIRST DAY'],['lockdown','LOCKDOWN'],['english','ENGLISH'],['history','WORLD HISTORY'],['korean','KOREAN']];
const TN = ['IRON','BRONZE','SILVER','GOLD','PLATINUM','EMERALD','DIAMOND'], RM = ['IV','III','II','I'];
function lvName_(st) { st = Number(st) || 0; if (!st) return ''; if (st >= 29) return 'S' + (st - 28); return TN[Math.ceil(st / 4) - 1] + ' ' + RM[(st - 1) % 4]; }
function missIn_(d) {   // 게임이 보낸 끝낸 미션 → 'welcome,office' / 없으면 null
  if (d.missions != null && d.missions !== '') return String(d.missions).split(',').filter(x => MISSIONS.some(m => m[0] === x)).join(',');
  if (Number(d.jobsEscape) >= 1) { const b = Number(d.jobsRace) || 0; return MISSIONS.filter((m, i) => b & (1 << i)).map(m => m[0]).join(','); }
  return null;
}
function levelIn_(d) {   // 레벨 단계 0~31 / 없으면 null
  if (d.level != null && d.level !== '') return num_(d.level, 31);
  if (Number(d.jobsEscape) >= 1) return num_(Number(d.jobsEscape) - 1, 31);
  return null;
}
function missUnion_(a, b) { const s = String(a || '') + ',' + String(b || ''); return MISSIONS.map(m => m[0]).filter(id => s.split(',').indexOf(id) >= 0).join(','); }

const STAGES = ['title','signup','started'];
const AGES = ['u14','14-19','20s','30s','40s','50+'];
const CHAR_OK = c => /^[a-z_]{2,20}$/.test(String(c || ''));   // 고른 인물 id(학생이 늘어 목록 대신 모양만 확인, 2026-12-16)

function style_(sh, n) {
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#1C2A5E').setFontColor('#ffffff');
  sh.autoResizeColumns(1, n);
}
function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(TAB[name]);
  if (!sh) { sh = ss.insertSheet(TAB[name]); sh.getRange(1, 1, 1, LABEL[name].length).setValues([LABEL[name]]); style_(sh, LABEL[name].length); }
  return sh;
}

// ---------- 시트 구성 옮기기(코드를 붙여 넣은 뒤 처음 요청 때 한 번) ----------
const LAYOUT = 'school1';
function ready_() {
  const pr = PropertiesService.getScriptProperties();
  if (pr.getProperty('LAYOUT') === LAYOUT) return;
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try { if (pr.getProperty('LAYOUT') === LAYOUT) return; migrate_(); pr.setProperty('LAYOUT', LAYOUT); }
  finally { lock.releaseLock(); }
}
function migrate_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), agg = {};
  ['sessions', 'visits', 'players'].forEach(function (name) {
    const old = ss.getSheetByName(name);
    if (old && !ss.getSheetByName(TAB[name])) {
      const data = old.getDataRange().getValues(), head = data[0] || [];
      old.copyTo(ss).setName(name + '_옛날');   // 옛 자료 그대로 남김
      const objs = data.slice(1).filter(r => r.some(x => x !== '')).map(function (r) {
        const o = {}; head.forEach((h, i) => { if (h) o[h] = r[i]; });
        if (name !== 'visits') { const m = missIn_(o), l = levelIn_(o); o.missions = m === null ? '' : m; o.level = l === null ? '' : l; o.levelName = lvName_(o.level); }
        if (name === 'sessions' && o.pid) { const a = agg[o.pid] || (agg[o.pid] = { m: '', l: 0, t: 0 }); a.m = missUnion_(a.m, o.missions); const t = new Date(o.updatedAt).getTime() || 0; if (Number(o.level) && t >= a.t) { a.l = Number(o.level); a.t = t; } }
        if (name === 'players' && agg[o.pid]) { o.missions = agg[o.pid].m; if (agg[o.pid].l) { o.level = agg[o.pid].l; o.levelName = lvName_(o.level); } }
        return COLS[name].map(k => o[k] === undefined || o[k] === null ? '' : o[k]);
      });
      old.clear(); old.setName(TAB[name]);
      old.getRange(1, 1, 1, LABEL[name].length).setValues([LABEL[name]]);
      if (objs.length) old.getRange(2, 1, objs.length, COLS[name].length).setValues(objs);
      style_(old, LABEL[name].length);
    }
    sheet_(name);
  });
  const oa = ss.getSheetByName('accounts');
  if (oa && !ss.getSheetByName(TAB.accounts)) oa.setName(TAB.accounts);
  const ac = sheet_ac_(); ac.getRange(1, 1, 1, HEAD_LABEL.length).setValues([HEAD_LABEL]); style_(ac, HEAD_LABEL.length);
  summary_(ss);
}
// '요약' 탭: 수식으로 늘 새로 셈(클로드 시험 줄은 뺌)
function col_(name, key) { let n = COLS[name].indexOf(key) + 1, s = ''; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return "'" + TAB[name] + "'!" + s + '2:' + s; }
function summary_(ss) {
  let sh = ss.getSheetByName(TAB.summary);
  if (sh) sh.clear(); else sh = ss.insertSheet(TAB.summary);
  const P = k => col_('players', k), S = k => col_('sessions', k), V = k => col_('visits', k), nt = t => t + ',"<>1"';
  const rows = [
    ['갑자기 미국고등학생이 되었다 · 요약', ''],
    ['(클로드 시험 기록은 뺌. 수식이라 늘 최신)', ''],
    ['항목', '값'],
    ['전체 플레이어', '=COUNTIFS(' + P('pid') + ',"<>",' + nt(P('test')) + ')'],
    ['오늘 새로 온 사람', '=COUNTIFS(' + P('firstSeen') + ',">="&TODAY(),' + nt(P('test')) + ')'],
    ['오늘 방문', '=COUNTIFS(' + V('at') + ',">="&TODAY(),' + nt(V('test')) + ')'],
    ['전체 판 수', '=COUNTIFS(' + S('sid') + ',"<>",' + nt(S('test')) + ')'],
    ['1인당 평균 플레이(분)', '=IFERROR(ROUND(AVERAGEIFS(' + P('playSec') + ',' + P('pid') + ',"<>",' + nt(P('test')) + ')/60,1),0)'],
    ['회원 수', "=COUNTA('" + TAB.accounts + "'!A2:A)"],
    ['', ''],
    ['미션', '끝낸 사람', '앞 미션 대비'],
  ];
  MISSIONS.forEach(function (m, i) {
    const r = rows.length + 1;
    rows.push([m[1], '=COUNTIFS(' + P('missions') + ',"*' + m[0] + '*",' + nt(P('test')) + ')', i ? '=IF(B' + (r - 1) + '=0,"-",TEXT(B' + r + '/B' + (r - 1) + ',"0%"))' : '']);
  });
  rows.push(['', ''], ['레벨', '사람 수']);
  rows.push(['테스트 전', '=COUNTIFS(' + P('pid') + ',"<>",' + P('levelName') + ',"",' + nt(P('test')) + ')']);
  TN.forEach(t => rows.push([t, '=COUNTIFS(' + P('levelName') + ',"' + t + ' *",' + nt(P('test')) + ')']));
  ['S1', 'S2', 'S3'].forEach(t => rows.push([t, '=COUNTIFS(' + P('levelName') + ',"' + t + '",' + nt(P('test')) + ')']));
  const w = 3, vals = rows.map(r => { r = r.slice(); while (r.length < w) r.push(''); return r; });
  sh.getRange(1, 1, vals.length, w).setValues(vals);
  sh.getRange(1, 1).setFontSize(14).setFontWeight('bold');
  [3, 11, 19].forEach(r => sh.getRange(r, 1, 1, w).setFontWeight('bold').setBackground('#1C2A5E').setFontColor('#ffffff'));
  sh.setColumnWidth(1, 220); sh.setColumnWidth(2, 110); sh.setColumnWidth(3, 110);
  ss.setActiveSheet(sh); ss.moveActiveSheet(1);
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function id_(v) { v = String(v || ''); return /^[a-z0-9]{8,32}$/.test(v) ? v : null; }
function num_(v, max) { v = Math.round(Number(v) || 0); return Math.max(0, Math.min(max, v)); }
// 시트 수식 주입 막기(=, +, -, @ 로 시작하면 앞을 떼어 냄)
function txt_(v, n) { return String(v || '').replace(/[\u0000-\u001f<>]/g, '').replace(/^[=+\-@\s]+/, '').trim().slice(0, n); }

function findRow_(sh, key) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const c = sh.getRange(2, 1, last - 1, 1).createTextFinder(key).matchEntireCell(true).findNext();
  return c ? c.getRow() : 0;
}
function read_(sh, name, row) { const v = sh.getRange(row, 1, 1, COLS[name].length).getValues()[0], o = {}; COLS[name].forEach((k, i) => o[k] = v[i]); return o; }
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
  ready_();
  if (d.type === 'visit') return visit_(d);
  const pid = id_(d.pid);
  if (!pid || tooMany_(pid)) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date();
    const P = sheet_('players');
    const pr = findRow_(P, pid);
    const p = pr ? read_(P, 'players', pr) : { pid: pid, firstSeen: now, sessions: 0, playSec: 0 };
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
      const s = sr ? read_(S, 'sessions', sr) : { sid: sid, pid: pid, startedAt: now, playSec: 0 };
      if (String(s.pid) !== pid) return out_({ ok: false });
      const play = num_(d.playSec, 86400), before = Number(s.playSec) || 0;
      s.version = txt_(d.version, 10); env_(s, d);
      s.orient = d.orient === 'landscape' ? 'landscape' : 'portrait'; s.localHour = num_(d.localHour, 23);
      s.distKm = Math.max(0, Math.min(99999, Number(d.distKm) || 0)); s.char = CHAR_OK(d.char) ? d.char : '';
      const m = missIn_(d), l = levelIn_(d);
      if (m !== null) s.missions = missUnion_(s.missions, m);
      if (l !== null) { s.level = l; s.levelName = lvName_(l); }
      s.updatedAt = now; s.playSec = Math.max(before, play);
      write_(S, 'sessions', sr, s);
      if (!sr) p.sessions = (Number(p.sessions) || 0) + 1;
      p.playSec = (Number(p.playSec) || 0) + Math.max(0, s.playSec - before);
      if (m !== null) p.missions = missUnion_(p.missions, m);
      if (l) { p.level = l; p.levelName = lvName_(l); }
      if (s.char) p.char = s.char;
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
    const v = r ? read_(V, 'visits', r) : { visId: visId, vid: vid, at: now };
    if (String(v.vid) !== vid) return out_({ ok: false });
    v.updatedAt = now; v.pid = id_(d.pid) || v.pid || ''; v.version = txt_(d.version, 10);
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
  ready_();
  // 게임이 "이 플레이어가 관리자인가"만 묻는다(키 없이, 참/거짓만 돌려줌). 관리자는 옷 변경 메뉴가 보인다(2026-12-10)
  if (e.parameter.act === 'me') {
    const pid = id_(e.parameter.pid);
    if (!pid) return out_({ ok: true, admin: false });
    const P = sheet_('players'), r = findRow_(P, pid);
    return out_({ ok: true, admin: !!(r && Number(read_(P, 'players', r).admin) === 1) });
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
      const p = read_(P, 'players', r); p.admin = e.parameter.v === '1' ? 1 : ''; write_(P, 'players', r, p);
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
var SHEET = '회원';   // 예전 이름 accounts(ready_가 바꿈)
var HEAD = ['email', 'data', 'tokens', 'created', 'updated', 'lastLogin'];
var HEAD_LABEL = ['이메일', '저장 내용', '로그인 기기(암호)', '가입', '저장 시각', '마지막 로그인'];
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
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(HEAD_LABEL); style_(sh, HEAD_LABEL.length); }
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
function setup() { ready_(); sheet_ac_(); ['players','sessions','visits'].forEach(sheet_); Logger.log('메일 남은 한도: ' + MailApp.getRemainingDailyQuota()); }

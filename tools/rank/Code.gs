/* 순위 서버(구글 시트 Apps Script 웹 앱) — 갑자기 미국고등학생이 되었다, PD3 2026-12-16
   시트 한 장 'rank'(id, name, step, xp, updated)을 만든다. 한 사람(기기 id)당 한 줄.
   POST  {id, name, step(1~31), xp}      → 내 줄을 만들거나 고친다. 돌려주는 값: {ok, rank, total, pct}
   GET   ?id=<기기 id>&top=10            → {rank, total, pct(상위 %), top:[{name,step,xp}...]}
   순위 기준: step이 높을수록, 같으면 xp가 높을수록 위. 이름은 닉네임만(실명 금지).
   주의: 브라우저가 보낸 숫자를 그대로 믿는다(조작 가능). 소규모 시작용. 막으려면 서버가 정답을 직접 확인하는 방식으로 바꾼다. */
var SHEET = 'rank';
function sh_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), s = ss.getSheetByName(SHEET);
  if (!s) { s = ss.insertSheet(SHEET); s.appendRow(['id', 'name', 'step', 'xp', 'updated']); s.setFrozenRows(1); }
  return s;
}
function rows_() {
  var s = sh_(), n = s.getLastRow(); if (n < 2) return [];
  return s.getRange(2, 1, n - 1, 5).getValues().map(function (r, i) { return { row: i + 2, id: String(r[0]), name: String(r[1]), step: +r[2] || 0, xp: +r[3] || 0 }; });
}
function sorted_(a) { return a.slice().sort(function (x, y) { return y.step - x.step || y.xp - x.xp; }); }
function me_(id) {
  var a = sorted_(rows_()), i = a.findIndex(function (r) { return r.id === id; });
  return { rank: i < 0 ? null : i + 1, total: a.length, pct: i < 0 ? null : Math.max(1, Math.ceil((i + 1) / a.length * 100)), top: a };
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents), id = String(d.id || '').slice(0, 40);
    var name = String(d.name || 'Student').replace(/[^\w \-가-힣]/g, '').slice(0, 16) || 'Student';
    var step = Math.max(0, Math.min(31, Math.floor(+d.step || 0))), xp = Math.max(0, Math.min(100000, Math.floor(+d.xp || 0)));
    if (!id) return out_({ ok: false });
    var s = sh_(), f = rows_().filter(function (r) { return r.id === id; })[0], now = new Date();
    if (f) s.getRange(f.row, 2, 1, 4).setValues([[name, step, xp, now]]); else s.appendRow([id, name, step, xp, now]);
    var m = me_(id); return out_({ ok: true, rank: m.rank, total: m.total, pct: m.pct });
  } finally { lock.releaseLock(); }
}
function doGet(e) {
  var p = e.parameter || {}, m = me_(String(p.id || '')), n = Math.min(50, +p.top || 10);
  return out_({ rank: m.rank, total: m.total, pct: m.pct, top: m.top.slice(0, n).map(function (r) { return { name: r.name, step: r.step, xp: r.xp }; }) });
}

/**
 * Pawday 遠端測試 — 接收網站事件並寫入這份 Google Sheet。
 *
 * 安裝:在 Google Sheet 開「擴充功能 → Apps Script」,把本檔全部貼上,
 *       修改下方 TOKEN,然後「部署 → 新增部署作業 → 網頁應用程式」
 *       (執行身分:我;誰可以存取:所有人),複製網頁應用程式網址。
 *
 * 每位受測者一個分頁(分頁名稱 = 受測者編號),每個事件一列。
 */

// 與 Vercel 環境變數 VITE_LOG_TOKEN 相同的字串(用來確認是自己的網站送來的)
var TOKEN = 'change-me';

var HEADERS = ['收到時間', '受測者編號', '裝置', '工作階段', '事件', '訪綱階段', '畫面', '路由', '客戶端時間', '內容', '事件ID'];
var PID_PATTERN = /^[A-Za-z0-9_-]{1,20}$/;

function doPost(e) {
  var payload;
  try {
    payload = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply_({ ok: false, error: 'bad json' });
  }
  if (!payload || payload.token !== TOKEN) return reply_({ ok: false, error: 'bad token' });
  var rows = payload.rows || [];
  if (!rows.length) return reply_({ ok: true, written: 0 });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var received = new Date();
    var byPid = {};
    rows.forEach(function (r) {
      var pid = String(r.pid || '').toUpperCase();
      if (!PID_PATTERN.test(pid)) return;
      (byPid[pid] = byPid[pid] || []).push(r);
    });

    var written = 0;
    Object.keys(byPid).forEach(function (pid) {
      var sheet = ss.getSheetByName(pid) || createSheet_(ss, pid);
      var seen = recentIds_(sheet);
      var values = [];
      byPid[pid].forEach(function (r) {
        if (seen[r.id]) return; // 重送的重複事件略過
        seen[r.id] = true;
        values.push([
          received, pid, str_(r.device), str_(r.session), str_(r.event), str_(r.stage),
          str_(r.screen), str_(r.route), str_(r.clientTime), str_(r.detail), str_(r.id),
        ]);
      });
      if (values.length) {
        sheet.getRange(sheet.getLastRow() + 1, 1, values.length, HEADERS.length).setValues(values);
        written += values.length;
      }
    });
    return reply_({ ok: true, written: written });
  } finally {
    lock.releaseLock();
  }
}

/** 用瀏覽器打開網頁應用程式網址時顯示,方便確認部署成功 */
function doGet() {
  return reply_({ ok: true, message: 'Pawday logger is running' });
}

function createSheet_(ss, name) {
  var sheet = ss.insertSheet(name);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  sheet.getRange('A:A').setNumberFormat('yyyy/mm/dd hh:mm:ss.000');
  return sheet;
}

/** 最近 500 列的事件ID,用來去重 */
function recentIds_(sheet) {
  var last = sheet.getLastRow();
  var ids = {};
  if (last < 2) return ids;
  var start = Math.max(2, last - 499);
  sheet.getRange(start, HEADERS.length, last - start + 1, 1).getValues().forEach(function (v) { ids[v[0]] = true; });
  return ids;
}

function str_(v) {
  if (v === undefined || v === null) return '';
  var s = String(v);
  // 避免以 = + - @ 開頭的內容被試算表當成公式
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * 고다 에이전시 홈페이지 신청서 받는 스크립트 (구글 앱스 스크립트)
 *
 * 사용법: 구글 시트를 하나 만들고, 확장 프로그램 > Apps Script 에 이 내용을 붙여 넣은 뒤
 * 배포 > 새 배포 > 웹 앱 (실행: 나, 액세스: 모든 사용자) 로 배포합니다.
 * 신청이 들어오면 '전문직' / '사업자' 시트에 한 줄씩 쌓이고, 본인 메일로 알림이 옵니다.
 */

var HEADERS = {
  '전문직': ['접수 시각', '성함', '직함', '사무소·병원명', '분야', '지역', '블로그 주소', '연락처', '상담 내용'],
  '사업자': ['접수 시각', '성함', '상호', '업종', '지역', '블로그 주소', '연락처', '희망 상품', '상담 내용']
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents);
    var kind = data['구분'] === '사업자' ? '사업자' : '전문직';
    var headers = HEADERS[kind];

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(kind) || ss.insertSheet(kind);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.setFrozenRows(1);
    }

    var row = headers.map(function (h) {
      if (h === '접수 시각') return new Date();
      return cleanCell(data[h]);
    });
    sheet.appendRow(row);

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: '[고다 에이전시] ' + kind + ' 신청이 들어왔습니다 - ' + cleanCell(data['성함']),
      body: headers.slice(1).map(function (h, i) { return h + ': ' + row[i + 1]; }).join('\n')
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// 시트에서 수식으로 실행되지 않도록, =, +, -, @ 로 시작하는 값 앞에 작은따옴표를 붙입니다.
function cleanCell(v) {
  var s = String(v === undefined || v === null ? '' : v).slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

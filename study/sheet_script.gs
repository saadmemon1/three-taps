// Three Taps online study: receives one row per participant from index.html?study=1
//
// Setup (once):
// 1. Create a new Google Sheet. Extensions > Apps Script. Delete the sample code and paste this file.
// 2. Deploy > New deployment > type: Web app.
//    Execute as: Me. Who has access: Anyone. Click Deploy and allow access.
// 3. Copy the Web app URL (ends in /exec) and paste it into STUDY_ENDPOINT in index.html.
//
// The first submission writes the header row. Each later submission adds one row.

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(Object.keys(data));
    }
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    sheet.appendRow(headers.map(h => (h in data ? data[h] : '')));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

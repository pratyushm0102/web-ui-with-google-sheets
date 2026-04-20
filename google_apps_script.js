var SHEET_NAME = 'Sheet1';
var scriptProp = PropertiesService.getScriptProperties();

// Recommended: put your spreadsheet ID here to avoid setup mistakes.
// Example ID is the long part between /d/ and /edit in Sheet URL.
var SPREADSHEET_ID = '';

function initialSetup() {
  var activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!activeSpreadsheet) {
    throw new Error('No active spreadsheet found. Open the target sheet and run initialSetup again.');
  }
  scriptProp.setProperty('key', activeSpreadsheet.getId());
}

function getSpreadsheetId_() {
  return SPREADSHEET_ID || scriptProp.getProperty('key');
}

function ensureHeaderRow_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['timestamp', 'name', 'email', 'phone', 'message']);
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var spreadsheetId = getSpreadsheetId_();
    if (!spreadsheetId) {
      throw new Error('Spreadsheet ID missing. Set SPREADSHEET_ID or run initialSetup once.');
    }

    var doc = SpreadsheetApp.openById(spreadsheetId);
    var sheet = doc.getSheetByName(SHEET_NAME) || doc.insertSheet(SHEET_NAME);
    ensureHeaderRow_(sheet);

    var params = e && e.parameter ? e.parameter : {};
    var row = [
      new Date(),
      params.name || '',
      params.email || '',
      params.phone || '',
      params.message || ''
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

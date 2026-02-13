/**
 * Waju 3-QR Counter System - Google Apps Script
 * PERKESO Keningau
 *
 * 3 QR Functions:
 * - c1: Counter 1 Scheduled
 * - c2: Counter 2 Scheduled
 * - bantuan: Volunteer Helpers
 */

// Configuration
var SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/1Ww1ZSiD9vOTzgNWLb-MbD_3iThsKg-ZGBx9yniwLy3g/edit';
var SHEET_NAME = 'Log_Tugasan';

/**
 * doGet - Handle GET requests (serve the form)
 */
function doGet(e) {
  var pos = e.parameter.pos || '';
  var role = e.parameter.role || '';

  // Set context based on parameters
  var contextTitle = 'Waju 3-QR';
  var contextSubtitle = 'Sistem Pendaftaran Petugas';
  var roleBadge = 'Tetapan Tidak Diketahui';
  var showNotes = false;

  if (pos.toLowerCase() === 'c1' && role.toLowerCase() === 'jadual') {
    roleBadge = 'Kaunter 1 - Jadual';
    contextSubtitle = 'Petugas Jadual Kaunter 1';
  } else if (pos.toLowerCase() === 'c2' && role.toLowerCase() === 'jadual') {
    roleBadge = 'Kaunter 2 - Jadual';
    contextSubtitle = 'Petugas Jadual Kaunter 2';
  } else if (pos.toLowerCase() === 'bantuan' || role.toLowerCase() === 'bantuan') {
    roleBadge = 'Bantuan';
    contextSubtitle = 'Petugas Bantuan';
    showNotes = true;
  }

  // Build HTML form
  var html = HtmlService.createTemplateFromFile('index.html');
  html.pos = pos;
  html.role = role;
  html.roleBadge = roleBadge;
  html.contextSubtitle = contextSubtitle;
  html.showNotes = showNotes;

  return html.evaluate()
      .setTitle('Waju 3-QR - Pendaftaran Petugas')
      .setSandboxMode(HtmlService.SandboxMode.IFRAME);
}

/**
 * doPost - Handle form submissions
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    var sheet = SpreadsheetApp.openByUrl(SPREADSHEET_URL).getSheetByName(SHEET_NAME);

    // Prepare row data
    var timestamp = new Date();
    var nama = data.nama || '';
    var pos = data.pos || '';
    var role = data.role || '';
    var catatan = data.catatan || '';

    // Append row
    sheet.appendRow([
      timestamp,
      nama,
      pos,
      role,
      catatan
    ]);

    // Log for debugging
    Logger.log('Data saved: ' + JSON.stringify(data));

    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Data berjaya disimpan',
      'timestamp': timestamp.toISOString()
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('Error: ' + error.toString());

    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * doGet for Web App (alternative entry point)
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index.html');
}

/**
 * Save attendance data (called from form)
 */
function saveAttendance(nama, gred, pos, role, catatan) {
  try {
    var sheet = SpreadsheetApp.openByUrl(SPREADSHEET_URL).getSheetByName(SHEET_NAME);
    var timestamp = new Date();

    sheet.appendRow([
      timestamp,
      nama,
      pos,
      role,
      catatan || ''
    ]);

    return {
      'success': true,
      'timestamp': timestamp
    };

  } catch (error) {
    return {
      'success': false,
      'error': error.toString()
    };
  }
}

/**
 * Get today's scheduled staff for C1
 */
function getCounter1() {
  return getTodayScheduled('c1');
}

/**
 * Get today's scheduled staff for C2
 */
function getCounter2() {
  return getTodayScheduled('c2');
}

/**
 * Get today's scheduled staff for specific counter
 */
function getTodayScheduled(pos) {
  var sheet = SpreadsheetApp.openByUrl(SPREADSHEET_URL).getSheetByName(SHEET_NAME);
  var data = sheet.getDataRange().getValues();

  var today = new Date();
  var todayStr = Utilities.formatDate(today, Session.getScriptTimeZone(), 'yyyy-MM-dd');

  // Find last entry for today with matching pos
  for (var i = data.length - 1; i >= 0; i--) {
    var row = data[i];
    var cellDate = row[0];

    if (cellDate && Utilities.formatDate(cellDate, Session.getScriptTimeZone(), 'yyyy-MM-dd') === todayStr) {
      if (row[2] && row[2].toLowerCase() === pos.toLowerCase()) {
        return {
          'nama': row[1] || 'Tiada Petugas',
          'waktu': Utilities.formatDate(cellDate, Session.getScriptTimeZone(), 'HH:mm')
        };
      }
    }
  }

  return {
    'nama': 'Tiada Petugas',
    'waktu': '--:--'
  };
}

/**
 * Get today's helpers with their notes
 */
function getTodayHelpers() {
  var sheet = SpreadsheetApp.openByUrl(SPREADSHEET_URL).getSheetByName(SHEET_NAME);
  var data = sheet.getDataRange().getValues();

  var today = new Date();
  var todayStr = Utilities.formatDate(today, Session.getScriptTimeZone(), 'yyyy-MM-dd');

  var helpers = [];

  for (var i = data.length - 1; i >= 0; i--) {
    var row = data[i];
    var cellDate = row[0];

    if (cellDate && Utilities.formatDate(cellDate, Session.getScriptTimeZone(), 'yyyy-MM-dd') === todayStr) {
      if (row[2] && row[2].toLowerCase() === 'bantuan') {
        helpers.push({
          'nama': row[1] || '',
          'waktu': Utilities.formatDate(cellDate, Session.getScriptTimeZone(), 'HH:mm'),
          'catatan': row[4] || ''
        });
      }
    }
  }

  return helpers;
}

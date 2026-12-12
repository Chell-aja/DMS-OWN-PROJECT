
/**
 * OWN CONVECTION
 * BUSINESS PERFORMANCE SYSTEM
 * API BACKEND
 */

// ======================================
// MAIN ROUTER
// ======================================

function doGet(e) {

  const params = e && e.parameter ? e.parameter : {};
  const action = params.action;

  // Jika dipanggil tanpa action, tampilkan halaman HTML.
  if (!action) {
    return HtmlService.createTemplateFromFile('Index')
      .evaluate()
      .setTitle('OWN CONVECTION | Business Performance')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }

  let result;

  try {

    switch (action) {

      case 'connection':
        result = getConnectionStatus_();
        break;

      case 'dashboard':
        result = getDashboardData_(params.year);
        break;

      default:
        throw new Error('Action tidak dikenal: ' + action);

    }

    return jsonpResponse_(params.callback, {
      success: true,
      data: result
    });

  } catch (error) {

    return jsonpResponse_(params.callback, {
      success: false,
      message: error.message
    });

  }

}


// ======================================
// JSONP RESPONSE
// ======================================

function jsonpResponse_(callback, data) {

  if (!callback ||
      !/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(callback)) {

    return ContentService
      .createTextOutput(JSON.stringify(data))
      .setMimeType(ContentService.MimeType.JSON);

  }

  const output =
    callback + '(' + JSON.stringify(data) + ');';

  return ContentService
    .createTextOutput(output)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);

}


// ======================================
// CONNECTION STATUS
// ======================================

function getConnectionStatus_() {

  const ss = getDatabase();

  if (!ss) {
    throw new Error('Spreadsheet tidak ditemukan.');
  }

  const requiredSheets = [
    'ORDER',
    'PENERIMAAN',
    'KASBON',
    'PEMBAYARAN',
    'PENGELUARAN',
    'CASHFLOW',
    'LAPORAN',
    'DASHBOARD'
  ];

  const available =
    ss.getSheets().map(sheet => sheet.getName());

  return {
    connected: true,
    spreadsheet: ss.getName(),

    sheets: requiredSheets.map(name => ({
      name: name,
      exists: available.includes(name)
    }))
  };

}


// ======================================
// DASHBOARD DATA
// ======================================

function getDashboardData_(year) {

  // Sementara memanggil fungsi dashboard lama.
  // Fungsi ini harus dikembangkan untuk membaca
  // transaksi asli Google Spreadsheet.

  if (typeof getDashboardData !== 'function') {
    throw new Error(
      'Fungsi getDashboardData belum tersedia. ' +
      'Tambahkan fungsi pengolahan data dashboard.'
    );
  }

  return getDashboardData(year);

}


// ======================================
// HTML INCLUDE
// ======================================

function include(filename) {

  return HtmlService
    .createHtmlOutputFromFile(filename)
    .getContent();

}

const SPREADSHEET_ID =
  '1i3NsS9-IJ6GR1Wybgob7sZ3q7OuKrYBQ2op-eLiZ8BY';

function getDatabase() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

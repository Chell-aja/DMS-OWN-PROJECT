
/**
 * OWN CONVECTION
 * SYSTEM SERVICE
 */

/**
 * Memeriksa koneksi spreadsheet
 * dan keberadaan sheet yang dibutuhkan.
 */
function getConnectionStatus() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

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

  const available = ss.getSheets().map(sheet =>
    sheet.getName()
  );

  return {
    spreadsheet: ss.getName(),
    connected: true,

    sheets: requiredSheets.map(name => ({
      name: name,
      exists: available.includes(name)
    }))
  };
}

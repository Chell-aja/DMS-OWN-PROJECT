
/**
 * OWN CONVECTION
 * DASHBOARD SERVICE
 *
 * STATUS: DEMO DATA
 * Belum mengambil data aktual spreadsheet.
 */

function getDashboardData(year) {

  const selectedYear = Number(year) || 2026;

  // DATA DEMO BULANAN
  const monthly = [
    [18, 12, 15, 21, 19, 24, 22, 28, 25, 30, 27, 34],
    [12, 15, 13, 17, 16, 20, 18, 22, 21, 24, 23, 28],
    [14, 11, 17, 19, 20, 22, 25, 23, 27, 29, 31, 33]
  ];

  const factor = selectedYear === 2026 ? 1 : 0.85;

  // DATA KEUANGAN
  const revenue = monthly[0].map(v =>
    Math.round(v * factor * 1000000)
  );

  const expenses = monthly[1].map(v =>
    Math.round(v * factor * 650000)
  );

  const tailor = monthly[2].map(v =>
    Math.round(v * factor * 500000)
  );

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr',
    'Mei', 'Jun', 'Jul', 'Agu',
    'Sep', 'Okt', 'Nov', 'Des'
  ];

  // HELPER
  const sum = arr =>
    arr.reduce((a, b) => a + b, 0);

  // TOTAL
  const totalRevenue = sum(revenue);
  const totalExpenses = sum(expenses);
  const totalTailor = sum(tailor);

  // PEMBAGIAN OMZET
  const ownMain = Math.round(totalRevenue * 0.78);
  const customerPure = totalRevenue - ownMain;

  return {

    year: selectedYear,
    months,

    revenue,
    expenses,
    tailor,

    totalRevenue,
    totalExpenses,
    totalTailor,

    totalCosts: totalExpenses + totalTailor,

    preliminaryMargin:
      totalRevenue - totalExpenses - totalTailor,

    ownMain,
    customerPure,

    totalOrders: 248,
    ownOrders: 194,
    pureOrders: 54,

    totalProduction: 12850,

    averageOrder: Math.round(totalRevenue / 248),

    products: [
      { name: 'Kaos', qty: 5200 },
      { name: 'PDH / Kemeja', qty: 2850 },
      { name: 'Jaket', qty: 2100 },
      { name: 'Tote Bag', qty: 1500 },
      { name: 'Lainnya', qty: 1200 }
    ],

    status: 'DEMO DATA'
  };
}

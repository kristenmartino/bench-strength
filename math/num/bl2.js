// BNL-2 numbers: a business-unit head pushes back on pay-equity adjustments (Corvane Software, fictional).
// Python twin: bl2.py, written separately. Study material, not legal advice. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const flagged = 9, rated = 2, adjustUnexplained = 27300, adjustRated = 5700, unitPayroll = 14200000, meritRate = 0.03;
  const equityLine = 250000, payrollWeeks = 2, meritMonths = 5, acquired = 3;
  const unexplained = flagged - rated, adjustAll = adjustUnexplained + adjustRated, meritPool = unitPayroll * meritRate;
  const poolShare = adjustAll / meritPool, lineShare = adjustUnexplained / equityLine;
  return { flagged, rated, unexplained, adjustUnexplained, adjustRated, adjustAll, unitPayroll, meritRate, meritPool, poolShare, equityLine, lineShare, payrollWeeks, meritMonths, acquired };
} };

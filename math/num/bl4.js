// BNL-4 numbers: a candidate negotiates an offer above the band (Corvane Software, fictional). Python twin: bl4.py,
// written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const mid = 220000, spread = 0.5, offerBase = 230000, askBase = 285000, capBase = 240000, peer1 = 236000, peer2 = 244000;
  const offerRsu = 240000, capRsu = 320000, capSignOn = 60000, vestYears = 4, forfeit = 80000, rival = 270000, cliffYears = 1, reviewMonths = 12, seniorYears = 2;
  // A range of spread s around the midpoint: min = 2 mid / (2 + s), max = min (1 + s).
  const min = 2 * mid / (2 + spread), max = min * (1 + spread);
  const askOverMax = askBase - max, askCompa = askBase / mid, capCompa = capBase / mid, offerCompa = offerBase / mid;
  const extraVest1 = (capRsu - offerRsu) / vestYears, replaced = capSignOn + extraVest1, vest1 = capRsu / vestYears;
  const year1 = capBase + capSignOn + vest1;
  return { mid, spread, min, max, offerBase, offerCompa, askBase, askOverMax, askCompa, capBase, capCompa, peer1, peer2, offerRsu, capRsu, capSignOn, vestYears, forfeit, extraVest1, replaced, vest1, year1, rival, cliffYears, reviewMonths, seniorYears };
} };

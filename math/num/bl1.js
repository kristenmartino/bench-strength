// BNL-1 numbers: the CEO wants a star's manager gone this week (Corvane Software, fictional). Python twin: bl1.py,
// written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const starBase = 215000, offerBase = 255000, rangeMid = 230000;
  const teamSize = 14, teamExits = 4, engAttrition = 0.11, reviewWeeks = 3, calibWeeks = 6, lookbackMonths = 12, exitMention = 3;
  const offerGap = offerBase - starBase, offerGapPct = offerGap / starBase, starCompa = starBase / rangeMid;
  const teamAttrition = teamExits / teamSize, attritionMultiple = teamAttrition / engAttrition;
  return { starBase, offerBase, rangeMid, offerGap, offerGapPct, starCompa, teamSize, teamExits, teamAttrition, engAttrition, attritionMultiple, reviewWeeks, calibWeeks, lookbackMonths, exitMention };
} };

// BN-3 numbers: a pay equity audit and remediation plan at Corvane Software (fictional). Inputs, then everything derived.
// Python twin: bn3.py, written separately. Study material, not legal advice. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Staff in scope of the analysis (salaried staff in the U.S., the UK and the EU) and their base pay
  const men = 1254, women = 1026, avgMen = 132000, avgWomen = 118800;
  const inScope = men + women, payroll = men * avgMen + women * avgWomen;
  const rawGap = (avgMen - avgWomen) / avgMen, womenShare = women / inScope;
  // The analysts' regression results (inputs): adjusted gap with job level as a factor, and without it
  const adjGap = 0.026, adjNoLevel = 0.064, levelPart = adjNoLevel - adjGap, levelPts = levelPart * 100;
  const senior = 400, seniorWomen = 124, seniorWomenShare = seniorWomen / senior;
  // Flagged lists: below predicted pay with no explanation on the list agreed with counsel. One model, one predicted pay each.
  const gN = 46, gGap = 414000, rN = 31, rGap = 248000, both = 9, bothGap = 81000;
  const draftCount = gN + rN, unique = gN + rN - both, uniqueShare = unique / inScope;
  const draftCost = gGap + rGap, uniqueGap = gGap + rGap - bothGap, avgAdj = uniqueGap / unique;
  const onCost = 0.18, trueCost = uniqueGap * (1 + onCost), costGap = trueCost - draftCost;
  // Funding
  const meritRate = 0.035, pool = payroll * meritRate, meritAfter = (pool - uniqueGap) / payroll;
  const equityShare = uniqueGap / payroll, poolShare = uniqueGap / pool, meritMonths = 5;
  const onCostAmt = trueCost - uniqueGap, trueShare = trueCost / payroll;
  // Root causes and other facts in the packet
  const offerN = 30, offerShare = offerN / gN, premium = 6000, premiumN = 22;
  const dublin = 310, dublinGap = 0.062, trigger = 0.05, sigLevel = 0.1, euMin = 250;
  return { men, women, avgMen, avgWomen, inScope, payroll, rawGap, womenShare, adjGap, adjNoLevel, levelPart, senior, seniorWomen,
    seniorWomenShare, gN, gGap, rN, rGap, both, bothGap, draftCount, unique, uniqueShare, draftCost, uniqueGap, avgAdj, onCost,
    trueCost, costGap, meritRate, pool, meritAfter, equityShare, poolShare, meritMonths, offerN, offerShare, premium, premiumN,
    dublin, dublinGap, trigger, sigLevel, levelPts, onCostAmt, trueShare, euMin };
} };

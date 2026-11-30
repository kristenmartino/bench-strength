// BN-4 numbers: a restructuring with a reduction in force at Corvane Software (fictional). Inputs, then everything derived.
// Python twin: bn4.py, written separately. Study material, not legal advice. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Omaha support center: full-time and part-time staff, two waves from one consolidation
  const ft = 180, pt = 24, w1Agents = 43, omMgr = 5, w2 = 14, waveGap = 60;
  const w1 = w1Agents + omMgr, omN = w1 + w2, omShare = omN / ft;
  const warnMin = 50, warnPct = 0.33, notice = 60;
  // Manager layer: pool and cuts by age band
  const mPool = 60, layer = 18, oPool = 34, oCut = 14, yPool = 26, yCut = 4;
  const oRate = oCut / oPool, yRate = yCut / yPool;
  // Other sites
  const ukN = 26, ukDays = 30, muN = 9, waiverDays = 45, revokeDays = 7;
  // Annual loaded cost per role
  const agentCost = 78000, mgrCost = 165000, ukCost = 92000, muCost = 110000;
  const w1Cost = w1Agents * agentCost + omMgr * mgrCost, w2Cost = w2 * agentCost, omCost = w1Cost + w2Cost;
  const layerCost = layer * mgrCost, ukTotal = ukN * ukCost, muTotal = muN * muCost;
  const draftRun = omCost + layerCost + ukTotal + muTotal, dbl = omMgr * mgrCost, run = draftRun - dbl;
  const draftRoles = omN + layer + ukN + muN, roles = draftRoles - omMgr, layerOther = layer - omMgr;
  const perRole = 21000, draftOneTime = draftRoles * perRole, oneTime = roles * perRole;
  // Savings start at the start of month m, giving 13 - m months in year one
  const mo = m => 13 - m;
  const dW1 = 1, cW1 = 3, mW2 = 3, mLayer = 2, mUk = 3, mMu = 6;
  const draftY1 = w1Cost * mo(dW1) / 12 + w2Cost * mo(mW2) / 12 + layerCost * mo(mLayer) / 12 + ukTotal * mo(mUk) / 12 + muTotal * mo(mMu) / 12;
  const y1 = w1Cost * mo(cW1) / 12 + w2Cost * mo(mW2) / 12 + layerOther * mgrCost * mo(mLayer) / 12 + ukTotal * mo(mUk) / 12 + muTotal * mo(mMu) / 12;
  const draftNet = draftY1 - draftOneTime, net = y1 - oneTime;
  // The corrected year one, line by line, and the months each line saves
  const layerOtherCost = layerOther * mgrCost;
  const w1Y1 = w1Cost * mo(cW1) / 12, w2Y1 = w2Cost * mo(mW2) / 12, layerY1 = layerOtherCost * mo(mLayer) / 12, ukY1 = ukTotal * mo(mUk) / 12, muY1 = muTotal * mo(mMu) / 12;
  const moDW1 = mo(dW1), moCW1 = mo(cW1), moW2 = mo(mW2), moLayer = mo(mLayer), moUk = mo(mUk), moMu = mo(mMu);
  const oCutShare = oCut / layer, oPoolShare = oPool / mPool, ukLo = 20, ukHi = 99, warnWindow = 90, ptHours = 20;
  const skipMonths = cW1 - dW1, monthsYear = 12, daysYear = 365;
  // Skipping notice: two more months of wave 1 savings, against up to 60 days' pay and benefits for every Omaha employee
  const skipGain = w1Cost * (cW1 - dW1) / 12, warnLiab = w1Cost * 60 / 365;
  return { ft, pt, w1Agents, omMgr, w1, w2, waveGap, omN, omShare, warnMin, warnPct, notice, mPool, layer, oPool, oCut, yPool, yCut,
    oRate, yRate, ukN, ukDays, muN, waiverDays, revokeDays, agentCost, mgrCost, ukCost, muCost, w1Cost, w2Cost, omCost, layerCost,
    ukTotal, muTotal, draftRun, dbl, run, draftRoles, roles, layerOther, perRole, draftOneTime, oneTime, dW1, cW1, mW2, mLayer, mUk, mMu,
    draftY1, y1, draftNet, net, skipGain, warnLiab, layerOtherCost, w1Y1, w2Y1, layerY1, ukY1, muY1, moDW1, moCW1, moW2, moLayer, moUk, moMu,
    oCutShare, oPoolShare, ukLo, ukHi, warnWindow, ptHours, skipMonths, monthsYear, daysYear };
} };

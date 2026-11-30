// BN-5 numbers: an executive pay proposal for Corvane Software's compensation committee (fictional). Inputs, then
// everything derived. Python twin: bn5.py, written separately. Draft until Kristen reviews.
'use strict';
const median = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
module.exports = { compute() {
  const revenue = 480000000, lo = 0.5, hi = 2, revLo = revenue * lo, revHi = revenue * hi;
  // Draft peer group: [revenue, CEO target total pay]; invented companies A to N
  const peers = [[310e6, 4.2e6], [390e6, 4.8e6], [420e6, 5.1e6], [455e6, 5.4e6], [510e6, 5.9e6], [560e6, 6.2e6], [610e6, 6.6e6],
    [700e6, 7.0e6], [780e6, 7.4e6], [880e6, 7.9e6], [260e6, 3.9e6], [1200e6, 10.5e6], [1600e6, 12.8e6], [2100e6, 14.6e6]];
  const out = {};
  'ABCDEFGHIJKLMN'.split('').forEach((c, i) => { out['rev' + c] = peers[i][0]; out['pay' + c] = peers[i][1]; });
  const inRange = peers.filter(p => p[0] >= revLo && p[0] <= revHi);
  const nAll = peers.length, nIn = inRange.length, nOut = nAll - nIn;
  const medAll = median(peers.map(p => p[1])), medIn = median(inRange.map(p => p[1]));
  const medRevAll = median(peers.map(p => p[0])), medRevIn = median(inRange.map(p => p[0]));
  // CEO pay today
  const sal0 = 700000, bon0Pct = 1.0, bon0 = sal0 * bon0Pct, lti0 = 3600000, tot0 = sal0 + bon0 + lti0, perf0 = bon0 / tot0;
  // The draft proposal: to the draft median, long-term award half time-based RSUs, half performance shares
  const sal1 = 750000, bon1Pct = 1.1, bon1 = sal1 * bon1Pct, tot1 = medAll, lti1 = tot1 - sal1 - bon1;
  const rsu1 = lti1 / 2, psu1 = lti1 / 2;
  const atRisk1 = (bon1 + lti1) / tot1, perf1 = (bon1 + psu1) / tot1, rise1 = tot1 / tot0 - 1;
  // A recommended design at the corrected median: long-term award 60% performance shares
  const sal2 = 725000, bon2Pct = 1.0, bon2 = sal2 * bon2Pct, tot2 = medIn, lti2 = tot2 - sal2 - bon2;
  const psuPct = 0.6, psu2 = lti2 * psuPct, rsu2 = lti2 - psu2;
  const atRisk2 = (bon2 + lti2) / tot2, perf2 = (bon2 + psu2) / tot2, rise2 = tot2 / tot0 - 1, salRise2 = sal2 / sal0 - 1;
  const maxPay = 2;   // bonus and performance shares pay 0 below threshold, up to 200% of target at maximum
  const low2 = sal2 + rsu2, high2 = sal2 + maxPay * bon2 + rsu2 + maxPay * psu2;
  const thrPay = 0, tgtPay = 1, low1 = sal1 + thrPay * (bon1 + psu1) + rsu1, high1 = sal1 + maxPay * bon1 + rsu1 + maxPay * psu1;
  const gapProp = tot1 - tot2;
  // Last year's say-on-pay vote and the consultant's fees
  const peerMin = 12, peerMax = 30;   // Meridian's typical peer group size (bcc1-2)
  const sop = 0.68, issLine = 0.70;
  const feeExec = 180000, feeOther = 420000, feeAll = feeExec + feeOther, feeOtherShare = feeOther / feeAll;
  return Object.assign(out, { revenue, lo, hi, revLo, revHi, nAll, nIn, nOut, medAll, medIn, medRevAll, medRevIn,
    sal0, bon0Pct, bon0, lti0, tot0, perf0, sal1, bon1Pct, bon1, tot1, lti1, rsu1, psu1, atRisk1, perf1, rise1,
    sal2, bon2Pct, bon2, tot2, lti2, psuPct, psu2, rsu2, atRisk2, perf2, rise2, salRise2, maxPay, low2, high2, thrPay, tgtPay, low1, high1, gapProp,
    peerMin, peerMax, sop, issLine, feeExec, feeOther, feeAll, feeOtherShare });
} };

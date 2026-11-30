// BN-2 numbers: a workforce plan for the board at Corvane Software (fictional). Inputs, then everything derived.
// Python twin: bn2.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Engineering demand and supply for next year
  const engStart = 800, attr = 0.12, growth = 80, attrHi = 0.15;
  const leavers = engStart * attr, demand = engStart + growth;
  const hiresDraft = leavers + growth, perQ = hiresDraft / 4;
  const yearEnd = engStart - leavers + hiresDraft;
  // Ramp: half output in the quarter a hire joins and the next; full after. Capacity is read in quarter 4.
  const ramp = 0.5, stay = engStart - leavers;
  const capQ4 = (h, extra) => stay + (extra || 0) + h[0] + h[1] + ramp * (h[2] + h[3]);
  const hA = [perQ, perQ, perQ, perQ];
  const capA = capQ4(hA), gapA = demand - capA, draftCap = yearEnd;
  // Limits: recruiting closes at most 60 hires a quarter; the staffing firm supplies at most 20 contract engineers, quarter 4 only
  const recMax = 60, conMax = 20;
  // Scenario B: front-load hiring to the recruiting limit, contractors cover quarter 4
  const hB = [recMax, recMax, hiresDraft - 2 * recMax, 0];
  const capB0 = capQ4(hB), conB = demand - capB0, conBOver = conB - conMax;
  // Scenario C: redeploy support engineers freed at the end of quarter 1, then front-load the smaller hiring need
  const redeploy = 20, hiresC = hiresDraft - redeploy;
  const hC = [recMax, recMax, hiresC - 2 * recMax, 0];
  const capC0 = capQ4(hC, redeploy), conC = demand - capC0;
  // Scenario D: redeploy, hire later in the year and use every contract place
  const hD = [56, 60, 0, 40];
  const capD0 = capQ4(hD, redeploy), conD = demand - capD0;
  // Costs
  const base = 150000, loadF = 1.3, loaded = base * loadF;
  const conQ = 65000, recPerHire = 20000, trainEach = 8000, trainC = redeploy * trainEach;
  const forgoQ = 3, forgo = redeploy * loaded * forgoQ / 4;   // support's booked saving for quarters 2 to 4, given up by redeploying
  const hireYears = h => (4 * h[0] + 3 * h[1] + 2 * h[2] + h[3]) / 4;   // hires start on the first day of their quarter
  const hyA = hireYears(hA), hyB = hireYears(hB), hyC = hireYears(hC), hyD = hireYears(hD);
  const salA = hyA * loaded, salB = hyB * loaded, salC = hyC * loaded, salD = hyD * loaded;
  const recA = hiresDraft * recPerHire, recB = recA, recC = hiresC * recPerHire, recD = recC;
  const conCostB = conB * conQ, conCostC = conC * conQ, conCostD = conD * conQ;
  const totA = salA + recA, totB = salB + recB + conCostB;
  const totC = salC + recC + conCostC + trainC + forgo, totD = salD + recD + conCostD + trainC + forgo;
  const diffCD = totC - totD, diffBC = totC - totB;
  const draftGrowthCost = growth * base, growthCost = growth * loaded, missing = growthCost - draftGrowthCost;
  // Sensitivity: attrition at the head of engineering's warning rate, and the half-year trigger under C
  const leaversHi = engStart * attrHi, extraLeavers = leaversHi - leavers, perPoint = engStart / 100, capAHi = capA - extraLeavers;
  const trigHire = extraLeavers, trigQ3 = hC[2] + trigHire, trigGain = ramp * trigHire;
  const spareCon = conMax - conC, shortHi = extraLeavers - trigGain - spareCon;
  // People cost as a share of revenue (engineering, year-end run rate)
  const rev0 = 480000000, revGrowth = 0.15, rev1 = rev0 * (1 + revGrowth);
  const share0Draft = engStart * base / rev0, share0 = engStart * loaded / rev0;
  const share1Draft = demand * base / rev1, share1 = demand * loaded / rev1;
  return { engStart, attr, growth, attrHi, leavers, demand, hiresDraft, perQ, yearEnd, ramp, stay, capA, gapA, draftCap,
    recMax, conMax, hB3: hB[2], capB0, conB, conBOver, redeploy, hiresC, hC3: hC[2], capC0, conC,
    hD1: hD[0], hD2: hD[1], hD3: hD[2], hD4: hD[3], capD0, conD,
    base, loadF, loaded, conQ, recPerHire, trainEach, trainC, forgoQ, forgo, hyA, hyB, hyC, hyD, salA, salB, salC, salD,
    recA, recB, recC, recD, conCostB, conCostC, conCostD, totA, totB, totC, totD, diffCD, diffBC,
    draftGrowthCost, growthCost, missing, leaversHi, extraLeavers, perPoint, capAHi, trigHire, trigQ3, trigGain, spareCon, shortHi,
    rev0, revGrowth, rev1, share0Draft, share0, share1Draft, share1,
    q12: 2 * perQ, q34half: ramp * 2 * perQ, capBcon: capB0 + conB, capCcon: capC0 + conC, capDcon: capD0 + conD };
} };

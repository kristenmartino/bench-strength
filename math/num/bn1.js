// BN-1 numbers: first 90 days as Chief Human Resources Officer at Corvane Software (fictional). Inputs, then everything
// derived. Python twin: bn1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // HR staffing and the benchmark the old memo used (SHRM's 1.7 per 100, 2022 report, and ADP's 1.5 to 4.5 range; hom1-3)
  const employees = 2400, hrStaff = 30, contractRec = 8, hrisTeam = 4;
  const bench = 1.7, adpLo = 1.5, adpHi = 4.5;
  const memoRatio = hrStaff / employees * 100;
  const hrAll = hrStaff + contractRec + hrisTeam, trueRatio = hrAll / employees * 100;
  const benchHeads = bench * employees / 100, memoAsk = Math.ceil(benchHeads - hrStaff);
  const aboveBench = hrAll - benchHeads;
  // HR business partners' time (help desk log, last eight weeks)
  const hrbp = 6, hours = 40, routinePct = 0.6, resolvePct = 0.75;
  const hrbpHrs = hrbp * hours, routineHrs = hrbpHrs * routinePct, freedHrs = routineHrs * resolvePct, freedFte = freedHrs / hours;
  // The memo's ask against a tier 0 and tier 1 service desk
  const loaded = 130000, hireCost = memoAsk * loaded;
  const svcLic = 120000, svcImpl = 180000, advisers = 4, advLoaded = 85000;
  const advCost = advisers * advLoaded, svcRun = svcLic + advCost, svcYear1 = svcRun + svcImpl, saveRun = hireCost - svcRun;
  // The HR budget as submitted (agency fees appear under Programs and again under Vendors)
  const bPeople = hrStaff * loaded;
  const bLearn = 1100000, bRecog = 300000, bAds = 400000, bAgency = 900000;
  const bPrograms = bLearn + bRecog + bAds + bAgency;
  const bHris = 600000;
  const bPayroll = 350000, bBenAdmin = 250000, bContract = contractRec * loaded, bCounsel = 300000;
  const bVendors = bPayroll + bBenAdmin + bAgency + bContract + bCounsel;
  const budgetStated = bPeople + bPrograms + bHris + bVendors, budgetTrue = budgetStated - bAgency;
  const perEmpStated = budgetStated / employees, perEmpTrue = budgetTrue / employees;
  // Critical roles and the largest customer
  const crit = 16, ready = 4, noReady = crit - ready, noReadyPct = noReady / crit;
  const revenue = 480000000, topArr = 14400000, topShare = topArr / revenue;
  return { employees, hrStaff, contractRec, hrisTeam, bench, adpLo, adpHi, memoRatio, hrAll, trueRatio, benchHeads, memoAsk, aboveBench,
    hrbp, hours, routinePct, resolvePct, hrbpHrs, routineHrs, freedHrs, freedFte,
    loaded, hireCost, svcLic, svcImpl, advisers, advLoaded, advCost, svcRun, svcYear1, saveRun,
    bPeople, bLearn, bRecog, bAds, bAgency, bPrograms, bHris, bPayroll, bBenAdmin, bContract, bCounsel, bVendors, budgetStated, budgetTrue, perEmpStated, perEmpTrue,
    crit, ready, noReady, noReadyPct, revenue, topArr, topShare };
} };

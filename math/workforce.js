// Workforce plan (BNN-1) engine. Runs in Node (build, check) and in the page (template __WF_ENGINE__).
// A plan is ten digits: a hiring level 0-3 for each of four quarters, a contractor level 0-2 for each quarter, the
// automation start (0 none, 1 in quarter 1, 2 in quarter 2) and the upskilling program (0 off, 1 on). The engine carries
// two numbers from quarter to quarter: fully productive employees and new hires in their ramp quarter. The Python twin
// (math/workforce.py) tracks every hiring cohort separately with exact fractions instead.
(function (root) {
  'use strict';
  const N = [4, 4, 4, 4, 3, 3, 3, 3, 3, 2];
  function validate(D) {
    const e = [];
    if (!(D.quarters === 4) || !Array.isArray(D.demand) || D.demand.length !== 4) e.push('four quarters of demand');
    if (!Array.isArray(D.hire) || D.hire.length !== 4 || D.hire[0] !== 0 || D.hire.some((x, i) => i && x <= D.hire[i - 1])) e.push('four rising hiring levels from 0');
    if (!Array.isArray(D.contract) || D.contract.length !== 3 || D.contract[0] !== 0 || D.contract.some((x, i) => i && x <= D.contract[i - 1])) e.push('three rising contractor levels from 0');
    if (!(D.attrition > 0 && D.attrition < 1) || !(D.ramp > 0 && D.ramp < 1)) e.push('attrition and ramp in (0, 1)');
    if (!(D.contractCost > D.salary)) e.push('contractors cost more than employees');
    if (!(D.automation.lag >= 1 && D.upskill.from >= 2 && D.upskill.from <= 4)) e.push('automation lag and upskilling start');
    return e;
  }
  function all() { const out = [], p = new Array(10).fill(0);
    (function rec(i) { if (i === 10) { out.push(p.slice()); return; } for (let v = 0; v < N[i]; v++) { p[i] = v; rec(i + 1); } })(0); return out; }
  function play(D, plan) {
    let full = D.start, ramp = 0, spend = 0, short = 0;
    const auto = plan[8], up = plan[9] === 1, rows = [];
    if (auto) spend += D.automation.cost;
    if (up) spend += D.upskill.cost;
    for (let q = 0; q < 4; q++) {
      const hires = D.hire[plan[q]], con = D.contract[plan[4 + q]];
      const upFte = up && q + 1 >= D.upskill.from ? D.upskill.fte : 0;
      const cut = auto && q + 1 >= auto + D.automation.lag ? D.automation.cut : 0;
      const capacity = full + D.ramp * ramp + con + upFte, need = D.demand[q] - cut, gap = Math.max(0, need - capacity);
      const people = D.salary * (full + ramp) + D.fee * hires + D.contractCost * con + D.upskill.uplift * upFte;
      spend += people; short += gap * D.shortfall;
      rows.push({ full, ramp, hires, con, upFte, capacity, need, gap });
      full = full * (1 - D.attrition) + ramp; ramp = hires;
    }
    return { plan: plan.slice(), spend, short, total: spend + short, rows, endStaff: full + ramp };
  }
  function score(r, t0, tb) { return 100 * (t0 - r.total) / (t0 - tb); }
  function refs(D) {
    const none = play(D, new Array(10).fill(0)); let best = null, ties = 0, n = 0;
    for (const p of all()) { n++; const r = play(D, p);
      if (!best || r.total < best.total - 1e-6) { best = r; ties = 1; } else if (Math.abs(r.total - best.total) <= 1e-6) ties++; }
    return { n, none, best, ties, t0: none.total, tb: best.total };
  }
  const api = { N, validate, all, play, score, refs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WF = api;
})(this);

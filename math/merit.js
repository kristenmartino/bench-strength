// Merit and promotion budget (BNN-2) engine. Runs in Node (build, check) and in the page (template __MB_ENGINE__).
// A plan is six digits: a merit level index for each of the four groups (data.merit), a promotion level index
// (data.promo) and a pay-equity adjustment index (data.gap.adjust). Promotions go to the groups in data.promoFrom, in
// order, until the count runs out; a promoted person gets data.promoRaise percent in place of merit and leaves with
// probability data.promoLeave. Everyone else leaves with probability max(floor, base - perPoint x merit points).
// The Python twin (math/merit.py) walks the promoted people one by one with exact fractions instead.
(function (root) {
  'use strict';
  const N = [6, 6, 6, 6, 4, 3];
  function validate(D) {
    const e = [];
    if (!Array.isArray(D.groups) || D.groups.length !== 4) e.push('four groups');
    if (!(D.merit[0] === 0 && D.merit.every((x, i) => !i || x > D.merit[i - 1]) && D.merit.length === 6)) e.push('six rising merit levels from 0');
    if (!(D.promo[0] === 0 && D.promo.length === 4)) e.push('four promotion levels from 0');
    if (!(D.gap.adjust.length === 3 && D.gap.adjust[2] === D.gap.points)) e.push('the full adjustment closes the gap');
    for (const g of D.groups) if (!(g.base > g.floor && g.perPoint > 0 && g.floor > 0)) e.push('group ' + g.id + ': base above floor');
    const room = D.promoFrom.reduce((a, id) => a + D.groups.find(g => g.id === id).n, 0);
    if (D.promo[3] > room) e.push('more promotions than eligible people');
    return e;
  }
  function all() { const out = [], p = [0, 0, 0, 0, 0, 0];
    (function rec(i) { if (i === 6) { out.push(p.slice()); return; } for (let v = 0; v < N[i]; v++) { p[i] = v; rec(i + 1); } })(0); return out; }
  function indexOfPlan(D, pct) { return [0, 1, 2, 3].map(i => D.merit.indexOf(pct[i])).concat([D.promo.indexOf(pct[4]), D.gap.adjust.indexOf(pct[5])]); }
  function play(D, plan) {
    let left = D.promo[plan[4]], pay = 0, repl = 0, leavers = 0, critLeavers = 0;
    const rows = D.groups.map((g, i) => {
      const r = D.merit[plan[i]], pr = D.promoFrom.indexOf(g.id) >= 0 ? Math.min(left, g.n) : 0; left -= pr;
      const stay = g.n - pr, p = Math.max(g.floor, g.base - g.perPoint * r);
      const cost = stay * g.salary * r / 100 + pr * g.salary * D.promoRaise / 100, out = stay * p + pr * D.promoLeave;
      pay += cost; leavers += out; repl += out * g.replace * g.salary; if (g.replace >= 2) critLeavers += out;
      return { id: g.id, merit: r, promoted: pr, leave: p, cost, leavers: out };
    });
    const adj = D.gap.adjust[plan[5]], adjCost = D.gap.n * D.gap.salary * adj / 100, gapLeft = D.gap.points - adj;
    pay += adjCost; const pen = gapLeft * D.gap.penalty;
    return { plan: plan.slice(), pay, repl, pen, total: pay + repl + pen, within: pay <= D.budget + 1e-6, rows, adjCost, gapLeft, leavers, critLeavers };
  }
  function score(r, t0, tb) { return 100 * (t0 - r.total) / (t0 - tb); }
  function refs(D) {
    const base = play(D, indexOfPlan(D, D.baseline)); let best = null, ties = 0, n = 0, within = 0;
    for (const p of all()) { n++; const r = play(D, p); if (!r.within) continue; within++;
      if (!best || r.total < best.total - 1e-6) { best = r; ties = 1; } else if (Math.abs(r.total - best.total) <= 1e-6) ties++; }
    return { n, within, base, best, ties, t0: base.total, tb: best.total };
  }
  const api = { N, validate, all, play, score, refs, indexOfPlan };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MB = api;
})(this);

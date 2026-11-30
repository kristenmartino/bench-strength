// SHRM-SCP-shaped mock blueprint (Phase 4b, decision 3). Largest remainder at every level; ties go to the earlier item
// in data order. Steps: (1) item types sj/fk/hr from the type weights over the total; (2) behavioral items (sj + fk)
// over the three clusters by cluster weight; (3) within each cluster, its sj share by largest remainder across clusters
// on quotas cluster count × sj / (sj + fk), the rest fk; (4) hr items over the three domains by domain weight;
// (5) equal shares within a cluster's competencies (sj and fk separately) and a domain's functional areas.
'use strict';
function lr(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0), q = weights.map(w => total * w / sum), f = q.map(Math.floor);
  let left = total - f.reduce((a, b) => a + b, 0);
  const order = q.map((x, i) => [x - f[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; k < left; k++) f[order[k][1]]++;
  return f;
}
function blueprint(d) {
  const [sj, fk, hr] = lr(d.total, [d.types.sj, d.types.fk, d.types.hr]);
  const cl = lr(sj + fk, d.clusters.map(c => c.weight)), clSj = lr(sj, cl), dm = lr(hr, d.domains.map(x => x.weight));
  const out = { total: d.total, types: { sj, fk, hr }, clusters: {}, domains: {}, cells: {} };
  d.clusters.forEach((c, i) => {
    out.clusters[c.id] = { n: cl[i], sj: clSj[i], fk: cl[i] - clSj[i] };
    const a = lr(clSj[i], c.comps.map(() => 1)), b = lr(cl[i] - clSj[i], c.comps.map(() => 1));
    c.comps.forEach((name, j) => { out.cells[name] = { group: c.id, sj: a[j], fk: b[j], hr: 0 }; });
  });
  d.domains.forEach((x, i) => {
    out.domains[x.id] = { n: dm[i] };
    const a = lr(dm[i], x.areas.map(() => 1));
    x.areas.forEach((name, j) => { out.cells[name] = { group: x.id, sj: 0, fk: 0, hr: a[j] }; });
  });
  return out;
}
module.exports = { lr, blueprint };
if (require.main === module) console.log(JSON.stringify(blueprint(require('../data/shrm.json')), null, 1));

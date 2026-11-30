// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   workforce plan (BNN-1): every plan's total cost and score, the count and the best plan.
//   merit budget (BNN-2): every within-budget plan's total cost and score, the counts and the best plan.
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), WF = require('./workforce.js'), WFD = require('../data/workforce.json'), MB = require('./merit.js'), MBD = require('../data/merit.json');

function py(file, input, args) { return JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, file)].concat(args || []), { input: input || '', maxBuffer: 1 << 28, timeout: 600000 }).toString()); }

function check(usedFormats) {
  const errs = []; let n = 0;
  // ---- deck numbers
  const J = NJ.flat(NJ.compute()), P = py('numbers.py');
  for (const k of new Set(Object.keys(J).concat(Object.keys(P)))) {
    n++;
    if (!(k in J) || !(k in P)) { errs.push('number ' + k + ' only in ' + (k in J ? 'JS' : 'Python')); continue; }
    if (Math.abs(J[k] - P[k]) > 1e-9 * Math.max(1, Math.abs(P[k]))) errs.push('number ' + k + ': JS ' + J[k] + ' vs Python ' + P[k]);
  }
  const fm = (usedFormats || []).filter(u => u[0] in J);
  if (fm.length) { const PF = py('numbers.py', JSON.stringify(fm), ['--fmt']);
    for (const [k, f] of fm) { n++; if (NJ.fmt(J[k], f) !== PF[k + '|' + f]) errs.push('number ' + k + '|' + f + ' prints ' + NJ.fmt(J[k], f) + ' in JS and ' + PF[k + '|' + f] + ' in Python'); } }
  // ---- workforce plan (BNN-1): every plan in both engines (the twin tracks each hiring cohort with exact fractions).
  const wv = WF.validate(WFD); if (wv.length) errs.push('workforce data: ' + wv.join('; '));
  const wRefs = WF.refs(WFD), WP = py('workforce.py');
  if (WP.n !== wRefs.n) errs.push('workforce: plan counts differ (JS ' + wRefs.n + ', Python ' + WP.n + ')');
  n++; if (Math.abs(WP.t0 - wRefs.t0) > 1e-6) errs.push('workforce: do-nothing cost JS ' + wRefs.t0 + ' vs Python ' + WP.t0);
  let wCompared = 0;
  for (const plan of WF.all()) { const a = WF.play(WFD, plan), key = plan.join(''), b = WP.plans[key]; n++;
    if (!b) { errs.push('workforce plan ' + key + ' missing in Python'); continue; }
    wCompared++; n += 2;
    if (Math.abs(a.total - b[0]) > 1e-6) errs.push('workforce plan ' + key + ' total: JS ' + a.total + ' vs Python ' + b[0]);
    if (Math.abs(WF.score(a, wRefs.t0, wRefs.tb) - b[1]) > 1e-9) errs.push('workforce plan ' + key + ' score differs'); }
  n++; if (wRefs.best.plan.join('') !== WP.best || Math.abs(wRefs.tb - WP.bestTotal) > 1e-6 || WP.ties !== 1 || wRefs.ties !== 1) errs.push('workforce: best plan differs or is not unique (JS ' + wRefs.best.plan.join('') + ', Python ' + WP.best + ')');
  // ---- merit and promotion budget (BNN-2): every within-budget plan in both engines (the twin walks promotions one by one).
  const mv = MB.validate(MBD); if (mv.length) errs.push('merit data: ' + mv.join('; '));
  const mRefs = MB.refs(MBD), MP = py('merit.py');
  if (MP.n !== mRefs.n || MP.within !== mRefs.within) errs.push('merit: plan counts differ (JS ' + mRefs.n + '/' + mRefs.within + ', Python ' + MP.n + '/' + MP.within + ')');
  n++; if (Math.abs(MP.t0 - mRefs.t0) > 1e-6) errs.push('merit: baseline cost JS ' + mRefs.t0 + ' vs Python ' + MP.t0);
  let mCompared = 0;
  for (const plan of MB.all()) { const a = MB.play(MBD, plan), key = plan.join(''), b = MP.plans[key]; n++;
    if (!a.within) { if (b) errs.push('merit plan ' + key + ': Python counts it within budget'); continue; }
    if (!b) { errs.push('merit plan ' + key + ' missing in Python'); continue; }
    mCompared++; n += 2;
    if (Math.abs(a.total - b[0]) > 1e-6) errs.push('merit plan ' + key + ' total: JS ' + a.total + ' vs Python ' + b[0]);
    if (Math.abs(MB.score(a, mRefs.t0, mRefs.tb) - b[1]) > 1e-9) errs.push('merit plan ' + key + ' score differs'); }
  n++; if (mRefs.best.plan.join('') !== MP.best || Math.abs(mRefs.tb - MP.bestTotal) > 1e-6 || MP.ties !== 1 || mRefs.ties !== 1) errs.push('merit: best plan differs or is not unique (JS ' + mRefs.best.plan.join('') + ', Python ' + MP.best + ')');
  return { errs, n, workforce: Object.assign(wRefs, { compared: wCompared }), merit: Object.assign(mRefs, { compared: mCompared }) };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }

// Builds build/index.html from index.src.html, the lane data, the decks and the workforce sim, after validating them.
// Engines come from study-kit, pinned in vendor/study-kit/VERSION. Never edit the vendored files by hand.
// `node build.js --record` adds every current link id to published-ids.json (run after a publish).
'use strict';
const fs = require('fs');
const path = require('path');
const here = __dirname;
const { loadCraft } = require('./vendor/study-kit/tools/craft-parse.js');
const { validateSims } = require('./vendor/study-kit/tools/sims-validate.js');
const L = require('./lanes.js');
const NUM = require('./math/numbers.js');
const SRC = require('./content/sources.js');
const OUT = require('./content/outside.js');

// Id prefixes (approved Nov 30, Phase 1 outline): Craft packets BN-n, runs BNN-n, role-plays BNL-n. None of the local app
// clones uses BN-, BNN- or BNL- as an id (Measured, Nov 30; Throughput uses BN only as a variable name).
const PREFIX = { craft: 'BN', run: 'BNN', rp: 'BNL' };
// Some prefixes the other study apps use for packets, runs, role-plays and mock items (their published-ids.json and
// source, Measured Nov 25 and Nov 29; Dry Run uses many more for its own rooms). A Bench Strength id may not start with one of these
// followed by a dash and a digit.
const TAKEN = ['TP', 'TPN', 'TPL', 'MK', 'BR', 'BRN', 'BRL', 'BP', 'CF', 'RL', 'RN', 'FX', 'RR', 'RP', 'PK', 'RT', 'RTN', 'RTL', 'RTD', 'RTM', 'NS', 'NSN', 'NSL', 'DD', 'DG', 'DGN', 'DGL', 'DGM'];
for (const p of Object.values(PREFIX)) if (TAKEN.indexOf(p) !== -1) { console.error('prefix ' + p + ' is used by another app'); process.exit(1); }

const errors = [];
const laneIds = [], sectionIds = [], seen = new Set();
const claim = (id, w) => { if (seen.has(id)) errors.push(w + ': duplicate id ' + id); seen.add(id); };
// Naming rule: colliding acronyms appear only in brackets after the full title, never alone.
const bareAcronym = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
// Link ids use the dash form only (#lane-chief-human-resources-officer, #stage-bn-1-1).
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ORDER = 'chief-human-resources-officer,talent,total-rewards,people-and-change';
const SIM_ROUTES = ['#run-bnn-1', '#run-bnn-2'];
for (const ln of L.lanes) {
  if (!ID.test(ln.id)) errors.push('lane ' + ln.id + ': bad id');
  claim(ln.id, 'lane'); laneIds.push(ln.id);
  if (!ln.name || !ln.blurb || !ln.short || !ln.color) errors.push('lane ' + ln.id + ': name, short, blurb and color required');
  for (const t of [ln.name, ln.short, ln.blurb]) if (bareAcronym(t)) errors.push('lane ' + ln.id + ': bare colliding acronym in "' + t + '"');
}
if (laneIds.join() !== ORDER) errors.push('lanes are ' + ORDER + ' in that order (got ' + laneIds.join() + ')');
if (L.lanes.filter(l => l.active).map(l => l.id).join() !== 'chief-human-resources-officer,talent,total-rewards,people-and-change') errors.push('Phase 3b: all four lanes are open');
const levelIds = (L.levels || []).map(l => l.id);
if (levelIds.join() !== 'director,vp,c-level') errors.push('levels are director, vp, c-level');
const badLevels = v => !Array.isArray(v) || !v.length || v.some(x => levelIds.indexOf(x) === -1);
for (const lane in L.sections) {
  if (laneIds.indexOf(lane) === -1) errors.push('sections for unknown lane ' + lane);
  for (const s of L.sections[lane]) {
    const id = lane + '-' + s.id;
    if (!ID.test(id)) errors.push('section ' + id + ': bad id');
    claim(id, 'section'); sectionIds.push(id);
    if (!s.title || !s.kind || !(s.phase >= 1)) errors.push('section ' + id + ': title, kind and phase required');
    if (s.kind === 'Deck' && !fs.existsSync(path.join(here, 'content', s.deck + '.js'))) errors.push('section ' + id + ': deck ' + s.deck + ' has no content file (leave DECKS_ON false in lanes.js until it exists)');
    if (s.kind === 'Simulation' && SIM_ROUTES.indexOf(s.route) === -1) errors.push('section ' + id + ': a simulation needs a known route');
    if (s.kind === 'Mock exam' && s.route !== '#mock-shrm') errors.push('section ' + id + ': the mock route is #mock-shrm');
    if (bareAcronym(s.title)) errors.push('section ' + id + ': bare colliding acronym');
  }
}
for (const lane in L.planned) {
  if (laneIds.indexOf(lane) === -1) errors.push('planned topics for unknown lane ' + lane);
  for (const p of L.planned[lane]) {
    if (!p.title || !p.kind || !(p.phase >= 2)) errors.push('planned ' + lane + ': title, kind and a phase from 2 on required (Phase 1 is built)');
    if (bareAcronym(p.title)) errors.push('planned ' + lane + ': bare colliding acronym in "' + p.title + '"');
  }
}
for (const ln of L.lanes.filter(l => l.active)) if (!(L.sections[ln.id] || []).length && !(L.planned[ln.id] || []).length) errors.push('open lane ' + ln.id + ': sections or planned topics required');

// ---- Decks (Phase 1 outline approved Nov 30: hom1 and ogd1, 5 lessons / 12 questions / 10 cards each). Ported from
// North Star's build.js (Nov 29).
const FL = NUM.flat(NUM.compute()), used = new Map();
const fill = (s, w) => { try { String(s).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { used.set(k + '|' + (f || '0'), [k, f || '0']); if (!f && typeof FL[k] === 'number' && !Number.isInteger(FL[k])) errors.push(w + ': {{' + k + '}} is ' + FL[k] + ' but has no format, so it prints rounded to a whole number'); return ''; }); return NUM.fill(s, FL); } catch (e) { errors.push(w + ': ' + e.message); return s; } };
const BLOOM = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];
// Phase 1 outline approved Nov 30 (claude/bench-strength-phase1-proposal.md): hom1 5 lessons / 12 questions / 10 cards; ogd1 the same.
const OUTLINE = { hom1: { counts: [3, 3, 2, 2, 2], cards: 10 }, ogd1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  wfp1: { counts: [3, 3, 2, 2, 2], cards: 10 }, hbc1: { counts: [3, 3, 2, 2], cards: 8 }, bcc1: { counts: [3, 3, 2, 2, 2], cards: 10 }, prk1: { counts: [3, 3, 2, 2], cards: 8 }, mar1: { counts: [3, 3, 2, 2, 2], cards: 10 }, chr1: { counts: [3, 3, 2, 2], cards: 8 },
  tac1: { counts: [3, 3, 2, 2, 2], cards: 10 }, pfm1: { counts: [3, 3, 2, 2, 2], cards: 10 }, lds1: { counts: [3, 3, 2, 2, 2], cards: 10 }, mob1: { counts: [3, 3, 2, 2], cards: 8 }, eng1: { counts: [3, 3, 2, 2], cards: 8 },
  pph1: { counts: [3, 3, 2, 2, 2], cards: 10 }, peq1: { counts: [3, 3, 2, 2, 2], cards: 10 }, inc1: { counts: [3, 3, 2, 2], cards: 8 }, ben1: { counts: [3, 3, 2, 2], cards: 8 }, eqp1: { counts: [3, 3, 2, 2], cards: 8 },
  chm1: { counts: [3, 3, 2, 2, 2], cards: 10 }, elr1: { counts: [3, 3, 2, 2, 2], cards: 10 }, wpi1: { counts: [3, 3, 2, 2], cards: 8 }, hyb1: { counts: [3, 3, 2, 2], cards: 8 } };
const TIER = /\([^()]*\b(Read|Relayed|Inferred|Computed)\b[^()]*\)\s*$/;
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const outLink = k => { if (!OUT[k]) { errors.push('unknown outside link ' + k); return null; } return OUT[k]; };
const deckIds = [].concat(...Object.values(L.sections).map(a => a.filter(s => s.kind === 'Deck').map(s => s.deck)));
// Draft check for decks not yet placed in a lane: DECKCHECK=hom1,ogd1 node build.js checks them and writes nothing.
const DECKCHECK = (process.env.DECKCHECK || '').split(',').filter(Boolean);
for (const id of DECKCHECK) if (deckIds.indexOf(id) === -1) deckIds.push(id);
const DECKS = deckIds.map(id => {
  let src;
  try { src = require('./content/' + id + '.js'); } catch (e) { errors.push('deck ' + id + ': cannot load content/' + id + '.js: ' + e.message); return null; }
  const d = src.deck || {}, o = OUTLINE[d.id], w = 'deck ' + d.id;
  if (d.id !== id) errors.push('deck ' + id + ': content/' + id + '.js declares deck id ' + d.id);
  // A deck may carry its own sources: merged into SRC, never overriding a shared key.
  for (const k in (src.sources || {})) {
    if (SRC[k]) errors.push(w + ': source key ' + k + ' already exists'); else SRC[k] = src.sources[k];
    const sv = src.sources[k];
    if (!Array.isArray(sv) || sv.length !== 3 || !/^https?:\/\//.test(sv[1]) || ['Read', 'Relayed', 'Inferred'].indexOf(sv[2]) === -1) errors.push(w + ': source ' + k + ' must be [title, url, Read|Relayed|Inferred]');
    else if (bareAcronym(sv[0])) errors.push(w + ': bare colliding acronym in source ' + k);
    if (k.indexOf(d.id) !== 0) errors.push(w + ': source key ' + k + ' should start with the deck id ' + d.id);
  }
  const sec = [].concat(...Object.keys(L.sections).map(lane => L.sections[lane].filter(s => s.deck === d.id).map(s => Object.assign({ lane }, s))))[0] || {};
  if (!o) errors.push(w + ': no approved outline');
  if (laneIds.indexOf(d.lane) === -1) errors.push(w + ': unknown lane ' + d.lane);
  if (sec.lane !== d.lane && DECKCHECK.indexOf(d.id) === -1) errors.push(w + ': its lane is ' + d.lane + ' but its section is in ' + sec.lane);
  if (!ID.test(d.id || '') || d.prefix !== d.id || d.qPrefix !== String(d.id).toUpperCase() || d.cPrefix !== String(d.id).toUpperCase() + 'C') errors.push(w + ': bad id or prefixes (prefix ' + d.id + ', qPrefix ' + String(d.id).toUpperCase() + ', cPrefix ' + String(d.id).toUpperCase() + 'C)');
  if (!d.title || bareAcronym(d.title)) errors.push(w + ': a title with no bare colliding acronym');
  claim('deck-' + d.id, w);
  const lv = (x, xw) => { if (badLevels(x.levels)) errors.push(xw + ': levels must be a non-empty list of ' + levelIds.join(', ')); return x.levels; };
  const srcLessons = src.lessons || [], srcQs = src.questions || [], srcCards = src.cards || [];
  const lessons = srcLessons.map((l, i) => {
    const lw = 'lesson ' + l.id + ' (' + d.id + ')'; claim(l.id, lw);
    if (l.id !== d.prefix + '-' + (i + 1) || !l.title || !Array.isArray(l.body) || !l.body.length) errors.push(lw + ': id ' + d.prefix + '-n in order, title and body required');
    if (l.status !== 'Draft') errors.push(lw + ': status must be Draft until Kristen reviews');
    for (const p of (l.body || [])) if (!TIER.test(p)) errors.push(lw + ': every paragraph needs a tier tag: ' + String(p).slice(0, 60));
    if (!(l.sources || []).length) errors.push(lw + ': at least one source');
    for (const k of (l.sources || [])) if (!SRC[k]) errors.push(lw + ': unknown source ' + k);
    return { id: l.id, title: l.title, status: l.status, levels: lv(l, lw), body: (l.body || []).map(p => fill(p, lw)), sources: (l.sources || []).map(k => SRC[k]).filter(Boolean), links: (l.links || []).map(outLink).filter(Boolean) };
  });
  if (o && lessons.length !== o.counts.length) errors.push(w + ': ' + o.counts.length + ' lessons in the approved outline, got ' + lessons.length);
  const lessonOf = lid => srcLessons.find(l => l.id === lid);
  const pos = [0, 0, 0, 0];
  const questions = srcQs.map((q, i) => {
    const qw = 'question ' + q.id + ' (' + d.id + ')'; claim(q.id, qw);
    if (q.id !== d.qPrefix + '-' + String(i + 1).padStart(2, '0')) errors.push(qw + ': ids must run ' + d.qPrefix + '-01.. in order');
    const les = lessonOf(q.lesson); if (!les) errors.push(qw + ': unknown lesson ' + q.lesson);
    if (BLOOM.indexOf(q.level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
    if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4) || !q.why || words(q.stem) < 6) { errors.push(qw + ': stem of 6+ words, four options, an answer and a why'); return null; }
    for (let j = 0; j < 4; j++) if (j !== q.answer && !(q.whyNot && q.whyNot[j])) errors.push(qw + ': option ' + j + ' needs a whyNot');
    if (q.whyNot && q.whyNot[q.answer]) errors.push(qw + ': the answer has a whyNot');
    pos[q.answer]++;
    const levels = q.levels || (les && les.levels);
    const out = { id: q.id, levels: lv({ levels }, qw), lesson: q.lesson, level: q.level, status: q.status === undefined ? 'Draft' : q.status, stem: fill(q.stem, qw), options: q.options.map(x => fill(x, qw)), answer: q.answer, why: fill(q.why, qw), whyNot: {} };
    for (const j in (q.whyNot || {})) out.whyNot[j] = fill(q.whyNot[j], qw);
    if (new Set(out.options).size !== 4) errors.push(qw + ': two options print the same text: ' + out.options.join(' | '));
    return out;
  }).filter(Boolean);
  if (o) o.counts.forEach((n, i) => { const got = questions.filter(q => q.lesson === d.prefix + '-' + (i + 1)).length; if (got !== n) errors.push(w + ': lesson ' + d.prefix + '-' + (i + 1) + ' needs ' + n + ' questions (outline), has ' + got); });
  // Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each
  // letter is keyed 20–30% of the time.
  let longest = 0;
  for (const q of questions) { const Ls = q.options.map(x => x.length), k = Ls[q.answer], other = Math.max(...Ls.filter((x, j) => j !== q.answer));
    if (k > 1.3 * other) errors.push('question ' + q.id + ' (' + d.id + '): keyed option is ' + (k / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
    if (Ls.every((x, j) => j === q.answer || x < k)) longest++; }
  if (longest > Math.floor(0.3 * questions.length)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + questions.length + ' questions (limit ' + Math.floor(0.3 * questions.length) + ')');
  { const n = questions.length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (pos.some(k => k < lo || k > hi)) errors.push(w + ': keyed answers should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')'); }
  const cards = srcCards.map((c, i) => {
    const cw = 'card ' + c.id + ' (' + d.id + ')'; claim(c.id, cw);
    if (c.id !== d.cPrefix + '-' + String(i + 1).padStart(2, '0') || !c.front || !c.back) errors.push(cw + ': id ' + d.cPrefix + '-nn in order, front and back');
    return { id: c.id, levels: lv({ levels: c.levels || levelIds.filter(x => srcLessons.some(l => (l.levels || []).indexOf(x) !== -1)) }, cw), front: fill(c.front, cw), back: fill(c.back, cw), status: c.status === undefined ? 'Draft' : c.status };
  });
  if (o && cards.length !== o.cards) errors.push(w + ': ' + o.cards + ' cards in the approved outline, got ' + cards.length);
  const ln = L.lanes.find(x => x.id === d.lane);
  return { id: d.id, title: d.title, lane: d.lane, laneShort: ln ? ln.short : d.lane, lessons, questions, cards, keyPositions: pos.join('/'), keyLongest: longest };
}).filter(Boolean);
for (const dk of DECKS) for (const t of [dk.title].concat(...dk.lessons.map(l => l.body.concat([l.title])), ...dk.questions.map(q => [q.stem, q.why].concat(q.options, Object.values(q.whyNot))), ...dk.cards.map(c => [c.front, c.back]))) {
  if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push('deck ' + dk.id + ': unfilled or bad number in: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('deck ' + dk.id + ': bare colliding acronym in: ' + String(t).slice(0, 80));
}
const GAMES = [];   // sim ids, filled by the sim blocks below
const lessonIdSet = new Set([].concat(...DECKS.map(d => d.lessons.map(l => l.id))));

// ---- Numbers and the workforce sim: JS against Python (math/check.js)
const mc = require('./math/check.js').check(Array.from(used.values()));
if (mc.errs.length) errors.push('math cross-check failed:\n  ' + mc.errs.slice(0, 20).join('\n  '));

// ---- Shared helpers for the sims (from Run Rate's build.js)
const usd0 = d => '$' + Math.round(d).toLocaleString('en-US');
const listText = (a, c) => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + (c || 'and') + ' ' + a[a.length - 1];
const simText = (C, V, w) => {
  const f = (t, ww) => t.replace(/\{([A-Za-z0-9]+)\}/g, (m, k) => { if (!(k in V)) { errors.push(w + ' ' + ww + ': unknown {' + k + '}'); return m; } return String(V[k]); });
  C.lesson.forEach((p, i) => { if (!TIER.test(p)) errors.push(w + ' lesson ' + (i + 1) + ': needs a tier tag'); });
  for (const [id] of C.links) if (!lessonIdSet.has(id)) errors.push(w + ': unknown lesson ' + id);
  if (badLevels(C.levels)) errors.push(w + ': bad levels');
  if (C.status !== 'Draft') errors.push(w + ': Draft until Kristen reviews');
  for (const k of C.sources) if (!SRC[k]) errors.push(w + ': unknown source ' + k);
  const out = { id: C.id, title: C.title, status: C.status, levels: C.levels, blurb: f(C.blurb, 'blurb'), briefing: C.briefing.map((p, i) => f(p, 'briefing ' + i)), lesson: C.lesson.map((p, i) => f(p, 'lesson ' + i)),
    links: C.links, outside: C.outside.map(outLink).filter(Boolean), sources: C.sources.map(k => SRC[k]) };
  for (const t of [out.title, out.blurb].concat(out.briefing, out.lesson)) { if (/\{[A-Za-z0-9]+\}|NaN|undefined|null/.test(t)) errors.push(w + ': unfilled text: ' + t.slice(0, 60)); if (bareAcronym(t)) errors.push(w + ': bare colliding acronym in: ' + t.slice(0, 60)); }
  return { out, f };
};

// ---- Workforce plan (BNN-1): engine math/workforce.js, checked against math/workforce.py above. Every claim the
// debrief makes is asserted here, and every number in its text comes from the engine.
const WF = require('./math/workforce.js'), WFD = require('./data/workforce.json'), WFC = require('./content/workforce.js');
claim(WFC.id, 'game'); GAMES.push(WFC.id);
const workforce = (() => {
  const w = 'workforce', R = mc.workforce, B = R.best, none = R.none, bp = B.plan;
  const sc = r => WF.score(r, R.t0, R.tb).toFixed(1);
  const bestBy = f => { let b = null; for (const p of WF.all()) { if (!f(p)) continue; const r = WF.play(WFD, p); if (!b || r.total < b.total) b = r; } return b; };
  const late = bestBy(p => p[0] === 0), noCon = bestBy(p => p.slice(4, 8).every(x => x === 0)), noHire = bestBy(p => p.slice(0, 4).every(x => x === 0));
  const noAuto = bestBy(p => p[8] === 0), autoQ2 = bestBy(p => p[8] === 2), noUp = bestBy(p => p[9] === 0);
  const naive = WF.play(WFD, [2, 2, 2, 0, 0, 0, 0, 0, 0, 0]), allCon = WF.play(WFD, [0, 0, 0, 0, 2, 2, 2, 2, 0, 0]);   // lessons 3 and 4 name these plans
  const growth = WFD.demand[3] - WFD.demand[0];
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ')');
  // Lesson 1: the best plan's shape: hire once in quarter 1, automation from quarter 1, upskilling on.
  if (!(bp[0] > 0 && bp.slice(1, 4).every(x => x === 0) && bp[8] === 1 && bp[9] === 1 && R.t0 > R.tb)) errors.push(w + ' lesson 1: the best plan should hire only in quarter 1, automate from quarter 1 and upskill (got ' + bp.join('') + ')');
  // Lesson 2: contractors cover the ramp quarter; hiring no one in quarter 1 scores below 100.
  if (!(B.rows[1].ramp > 0 && B.rows[1].con > 0 && late.total > R.tb)) errors.push(w + ' lesson 2: contractors should cover quarter 2 while quarter 1 hires ramp');
  // Lesson 3: hiring the demand growth evenly scores below every single-lever restriction and leaves a large shortfall.
  if (!(WFD.hire[2] * 3 === growth && naive.short > noHire.short && +sc(naive) < +sc(noHire))) errors.push(w + ' lesson 3: hiring the growth evenly should do worse than the no-hire best');
  // Lesson 4: no contractors and no hires both score below 100; all contractors scores lowest of the three.
  if (!(+sc(noCon) < 100 && +sc(noHire) < +sc(noCon) && +sc(allCon) < +sc(noHire) && WFD.contractCost > WFD.salary)) errors.push(w + ' lesson 4: no contractors > no hires > all contractors in score');
  // Lessons 5 and 6: without automation, with late automation and without upskilling, the best plan scores below 100.
  if (!(autoQ2.total > noAuto.total && +sc(autoQ2) < +sc(noAuto) && noAuto.total > R.tb && autoQ2.total > R.tb && noUp.total > R.tb && +sc(noAuto) < 100 && +sc(autoQ2) < 100 && +sc(noUp) < 100)) errors.push(w + ' lessons 5-6: each restriction should cost more than the best plan');
  if (WF.score(none, R.t0, R.tb) !== 0) errors.push(w + ': doing nothing should score 0');
  const pct = x => Math.round(x * 100) + '%', num = x => x.toLocaleString('en-US');
  const conQ = bp.slice(4, 8).map((c, i) => c ? WFD.contract[c] + ' contractors in quarter ' + (i + 1) : null).filter(Boolean);
  const shortFte = none.rows.reduce((a, r) => a + r.gap, 0);
  const V = { company: WFD.company, demandText: listText(WFD.demand.map(String)), start: WFD.start, attritionPct: pct(WFD.attrition), noneShortFte: shortFte.toFixed(1),
    hireText: listText(WFD.hire.map(String), 'or'), conText: listText(WFD.contract.map(String), 'or'), fee: usd0(WFD.fee), rampPct: pct(WFD.ramp), conCost: usd0(WFD.contractCost), salary: usd0(WFD.salary),
    autoCost: usd0(WFD.automation.cost), autoCut: WFD.automation.cut, autoLag: WFD.automation.lag, upCost: usd0(WFD.upskill.cost), upFte: WFD.upskill.fte, upFrom: WFD.upskill.from, upUplift: usd0(WFD.upskill.uplift),
    shortCost: usd0(WFD.shortfall), nPlans: num(R.n),
    bestHire: WFD.hire[bp[0]], bestCon: listText(conQ), bestAutoQ: bp[8], bestSpend: usd0(B.spend), bestShort: usd0(B.short), bestTotal: usd0(B.total), noneTotal: usd0(none.total),
    lateScore: sc(late), naiveHire: WFD.hire[2], naiveTotal: WFD.hire[2] * 3, conMax: WFD.contract[2], naiveScore: sc(naive), naiveShort: usd0(naive.short),
    noConScore: sc(noCon), noHireScore: sc(noHire), allConScore: sc(allCon), conPremium: usd0(WFD.contractCost - WFD.salary),
    noAutoScore: sc(noAuto), autoQ2Score: sc(autoQ2), noUpScore: sc(noUp) };
  const { out } = simText(WFC, V, w);
  const text = p => 'hire ' + p.slice(0, 4).map(h => WFD.hire[h]).join('/') + '; contractors ' + p.slice(4, 8).map(c => WFD.contract[c]).join('/') + '; automation ' + (p[8] ? 'from quarter ' + p[8] : 'none') + '; upskilling ' + (p[9] ? 'on' : 'off');
  const ref = { best: B, late, naive, noCon, noHire, allCon, noAuto, autoQ2, noUp };
  return Object.assign(out, { data: WFD, t0: R.t0, tb: R.tb, compared: R.compared, noneTotal: none.total,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, text: text(r.plan), total: r.total, spend: r.spend, short: r.short, score: WF.score(r, R.t0, R.tb) }; }) });
})();

// ---- Timed mock and held-out pool (Phase 4b; Phase 4 decisions 2 and 3, approved Nov 30). SHRM-SCP format (Read on
// SHRM's 2026 materials, Nov 30): 134 questions (110 scored, 24 field test) in 3 h 40 min of testing; knowledge items
// and situational judgment items. Weights from SHRM's 2026 Certification Handbook p.18 (data/shrm.json); counts by
// largest remainder in math/shrm.js, checked against the exact-fraction twin math/shrm.py on every build. Pool files
// content/pool/<group>.js, one per behavioral cluster and HR knowledge domain, mock only: never in lessons, practice or
// cards. File: { sets: { <set id>: '<scenario>' }, items: [[cell, kind, lesson, level, set, stem, right, [wrong x3], why,
// [why not x3]]] }. kind 'sj' (situational judgment; in a scenario set of 2 or 3 items, kept together in the mock), 'fk'
// (foundational knowledge of a behavioral competency) or 'hr' (HR-specific knowledge of a functional area). Ids
// BNM-<CODE>-NN. Right answers are placed from a fixed cycle started at a different point in each file.
// POOLCHECK=leadership,... checks drafts and writes nothing.
const SHRM = require('./math/shrm.js'), SHRMD = require('./data/shrm.json');
const POOLCHECK = (process.env.POOLCHECK || '').split(',').filter(Boolean);
const MOCK = (() => {
  const bp = SHRM.blueprint(SHRMD);
  try { const twin = JSON.parse(require('child_process').execFileSync('python3', ['-I', path.join(here, 'math', 'shrm.py')]).toString());
    if (JSON.stringify(twin) !== JSON.stringify(bp)) errors.push('math cross-check: mock blueprint differs between math/shrm.js and math/shrm.py'); }
  catch (e) { errors.push('math cross-check: math/shrm.py failed: ' + e.message); }
  // Assertions on the plan in the outline: 54 situational judgment, 13 foundational knowledge, 67 HR-specific; clusters 26/18/23; domains 26/24/17.
  const got = [bp.types.sj, bp.types.fk, bp.types.hr].concat(SHRMD.clusters.map(c => bp.clusters[c.id].n), SHRMD.domains.map(x => bp.domains[x.id].n)).join();
  if (got !== '54,13,67,26,18,23,26,24,17') errors.push('mock: blueprint should be 54,13,67,26,18,23,26,24,17 (got ' + got + ')');
  const groups = SHRMD.clusters.map(c => ({ id: c.id, name: c.name, kind: 'cluster', cells: c.comps })).concat(SHRMD.domains.map(x => ({ id: x.id, name: x.name, kind: 'domain', cells: x.areas })));
  const CODE = { leadership: 'LD', interpersonal: 'IP', business: 'BU', people: 'PE', organization: 'OR', workplace: 'WP' };
  const CYCLE = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3], LEVELS = ['Director', 'VP', 'C-level'];
  const lessonsAll = {}; DECKS.forEach(d => d.lessons.forEach(l => { lessonsAll[l.id] = d.id; }));
  const deckStems = new Set([].concat(...DECKS.map(d => d.questions.map(q => q.stem))));
  const pool = {}, sets = {}, sec = (L.sections['chief-human-resources-officer'] || []);
  const files = groups.filter(g => fs.existsSync(path.join(here, 'content', 'pool', g.id + '.js'))).map(g => g.id);
  const placed = sec.some(x => x.kind === 'Mock exam');
  if (placed && files.length !== groups.length) errors.push('mock pool: files for ' + (files.join(', ') || 'none') + ' only; all six are needed');
  const stemsSeen = new Set();
  groups.forEach((g, gi) => {
    if (files.indexOf(g.id) === -1) return;
    const w = 'mock pool ' + g.id, pos = [0, 0, 0, 0], tally = {}; let file, longest = 0;
    try { file = require('./content/pool/' + g.id + '.js'); } catch (e) { errors.push(w + ': cannot load: ' + e.message); return; }
    const list = (file && file.items) || [], fsets = (file && file.sets) || {};
    const need = g.cells.reduce((a, c) => a + bp.cells[c].sj + bp.cells[c].fk + bp.cells[c].hr, 0);
    if (list.length !== need) errors.push(w + ': ' + need + ' questions needed, has ' + list.length);
    const setRun = {}; let lastSet = '';
    pool[g.id] = list.map((it, i) => {
      const [cell, kind, lesson, level, set, stem, right, wrong, why, whyNot] = it || [], qid = 'BNM-' + CODE[g.id] + '-' + String(i + 1).padStart(2, '0'), qw = 'mock question ' + qid;
      claim(qid, qw);
      if (g.cells.indexOf(cell) === -1) errors.push(qw + ': ' + cell + ' is not in ' + g.name);
      if (['sj', 'fk', 'hr'].indexOf(kind) === -1 || (g.kind === 'cluster') === (kind === 'hr')) errors.push(qw + ': kind ' + kind + ' does not fit a ' + g.kind);
      tally[cell + '|' + kind] = (tally[cell + '|' + kind] || 0) + 1;
      if (!lessonsAll[lesson]) errors.push(qw + ': unknown lesson ' + lesson);
      if (LEVELS.indexOf(level) === -1) errors.push(qw + ': level must be one of ' + LEVELS.join(', '));
      if (kind === 'sj') { if (!set || !fsets[set]) errors.push(qw + ': a situational judgment item names a scenario set in sets');
        else { if (setRun[set] && lastSet !== set) errors.push(qw + ': set ' + set + ' items must be next to each other'); setRun[set] = setRun[set] || []; setRun[set].push(qid); } }
      else if (set) errors.push(qw + ': only situational judgment items belong to a set');
      lastSet = kind === 'sj' ? set : '';
      if (!Array.isArray(wrong) || wrong.length !== 3 || !Array.isArray(whyNot) || whyNot.length !== 3 || !right || typeof right !== 'string' || !why || words(stem) < 6) { errors.push(qw + ': stem, one right answer, three wrong options, a why and three why-nots'); return null; }
      const at = CYCLE[(i + 5 * gi) % CYCLE.length], options = wrong.slice(); options.splice(at, 0, right); pos[at]++;
      const wn = {}; let k = 0; for (let j = 0; j < 4; j++) if (j !== at) wn[j] = fill(whyNot[k++], qw);
      const o = { id: qid, group: g.id, cell, kind, set: kind === 'sj' ? g.id + ':' + set : '', held: true, lesson, deck: lessonsAll[lesson], level, levels: [level], status: 'Draft',
        stem: fill(stem, qw), options: options.map(x => fill(x, qw)), answer: at, why: fill(why, qw), whyNot: wn };
      if (new Set(o.options).size !== 4) errors.push(qw + ': two options print the same text');
      if (deckStems.has(o.stem)) errors.push(qw + ': same stem as a deck question');
      if (stemsSeen.has(o.stem)) errors.push(qw + ': same stem as another mock question'); stemsSeen.add(o.stem);
      const Ls = o.options.map(x => x.length), other = Math.max(...Ls.filter((x, j) => j !== at));
      if (Ls[at] > 1.3 * other) errors.push(qw + ': the keyed option is ' + (Ls[at] / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
      if (Ls.every((x, j) => j === at || x < Ls[at])) longest++;
      for (const t of [o.stem, o.why].concat(o.options, Object.values(o.whyNot))) { if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push(qw + ': unfilled or bad number'); if (bareAcronym(t)) errors.push(qw + ': bare colliding acronym'); if (/\b(not [^,.;]{1,40} but|rather than|instead of|in place of)\b/i.test(t)) errors.push(qw + ': style: a "not X but Y" or "rather than" construction'); }
      return o;
    }).filter(Boolean);
    for (const [s, ids] of Object.entries(setRun)) if (ids.length < 2 || ids.length > 3) errors.push(w + ': set ' + s + ' has ' + ids.length + ' items (2 or 3)');
    for (const s of Object.keys(fsets)) { if (!setRun[s]) errors.push(w + ': set ' + s + ' has no items'); else { sets[g.id + ':' + s] = fill(fsets[s], w + ' set ' + s); if (words(fsets[s]) < 20) errors.push(w + ': set ' + s + ' scenario is too short'); } }
    for (const c of g.cells) for (const kind of ['sj', 'fk', 'hr']) { const n = bp.cells[c][kind]; if ((tally[c + '|' + kind] || 0) !== n) errors.push(w + ': ' + c + ' needs ' + n + ' ' + kind + ' questions, has ' + (tally[c + '|' + kind] || 0)); }
    const n = pool[g.id].length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (pos.some(x => x < lo || x > hi)) errors.push(w + ': keys should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')');
    if (longest > Math.floor(0.3 * n)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + n + ' (limit ' + Math.floor(0.3 * n) + ')');
  });
  return { id: 'shrm-mock', title: 'SHRM-SCP-shaped timed mock', status: 'Draft', minutes: SHRMD.minutes, total: bp.total, bp, groups, order: groups.map(g => g.id), placed,
    lane: 'chief-human-resources-officer', laneShort: 'Chief Human Resources Officer', exam: 'SHRM-SCP (2026 BASK)', dur: '3 h 40 min', route: '#mock-shrm',
    intro: '134 original questions in 3 hours 40 minutes, the length and question count of the SHRM-SCP exam. They are split by the content weights in SHRM\'s 2026 Certification Handbook: half on the behavioral competencies (situational judgment and foundational knowledge) and half on HR knowledge. Every question appears only here, never in lessons, practice or cards. Each run uses all 134 in a new order, with each scenario\'s questions kept together.',
    sjNote: 'Situational judgment questions describe a work scenario and ask for the best response. Several answers may be reasonable; one is best. A scenario\'s two or three questions appear together.',
    scoring: 'SHRM reports a scaled score and does not publish how a raw score converts. 24 of its 134 questions are unscored field-test items. This mock scores all 134, shows the percent right overall, by cluster and domain, and by question type, and sets no pass mark.',
    sources: [['SHRM, 2026 SHRM Certification Handbook (content weights, p.18)', 'https://www.shrm.org/credentials/certification/exam-preparation/certification-handbook', 'Read'],
      ['SHRM, 2026 SHRM Body of Applied Skills and Knowledge', 'https://www.shrm.org/content/dam/en/shrm/credentials/shrm-certification/bask/shrm-bask.pdf', 'Read']],
    sets, pool };
})();
if (MOCK.placed) { claim(MOCK.id, 'mock'); if (Object.values(MOCK.pool).reduce((a, l) => a + l.length, 0) !== 134) errors.push('mock: 134 questions'); }
if (POOLCHECK.length) { const e = errors.filter(x => POOLCHECK.some(id => x.indexOf('pool ' + id) !== -1 || x.indexOf('BNM-' + ({ leadership: 'LD', interpersonal: 'IP', business: 'BU', people: 'PE', organization: 'OR', workplace: 'WP' })[id] + '-') !== -1) || /bare colliding|unfilled|math cross-check|blueprint/.test(x)); console.log(e.length ? e.join('\n') : 'pool check clean: ' + POOLCHECK.map(id => id + ' ' + ((MOCK.pool[id] || []).length)).join(', ')); process.exit(e.length ? 1 : 0); }

// Engines (Phase 4c, Phase 4 decision 4 approved Nov 30): Craft packets BN-n (content/craft/bn-n.js + craft-src/*.md, numbers filled
// from math/ into build/craft/) and role-plays BNL-n (content/roleplay/bnl-n.js), validated by study-kit's tools, as in
// North Star. Each item carries lane, section and levels; each stage carries the level it practises. Each item sits in its
// own chair's lane.
const listJs = d => fs.existsSync(path.join(here, d)) ? fs.readdirSync(path.join(here, d)).filter(x => /\.js$/.test(x)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) : [];
const craftDefs = listJs('content/craft').map(f => require('./content/craft/' + f));
const craftDir = path.join(here, 'build', 'craft'); fs.mkdirSync(craftDir, { recursive: true });
for (const d of craftDefs) {
  try { fs.writeFileSync(path.join(craftDir, d.file), fill(fs.readFileSync(path.join(here, 'craft-src', d.file), 'utf8'), 'packet ' + d.id)); } catch (e) { errors.push('packet ' + d.id + ': ' + e.message); }
  for (const st of d.stages) st.checklist = st.checklist.map(x => fill(x, 'stage ' + st.id));
}
const craft = loadCraft(craftDefs, { dir: craftDir, idPrefix: PREFIX.craft, lessonIds: lessonIdSet, takenIds: new Set() });
errors.push(...craft.errors);
const rpDefs = listJs('content/roleplay').map(f => require('./content/roleplay/' + f)(fill));
const sims = validateSims({ runs: [], roleplays: rpDefs, runPrefix: PREFIX.run, rpPrefix: PREFIX.rp, lessonIds: lessonIdSet, takenIds: new Set(craft.ids.concat(GAMES)) });
errors.push(...sims.errors);
for (const x of [].concat(craftDefs, rpDefs)) {
  if (sectionIds.indexOf(x.lane + '-' + x.section) === -1) errors.push(x.id + ': unknown section ' + x.lane + '-' + x.section);
  if (badLevels(x.levels)) errors.push(x.id + ': levels must be a non-empty list of director, vp, c-level');
  if (x.status !== 'Draft') errors.push(x.id + ': Draft until Kristen reviews');
}
for (const d of craftDefs) for (const st of d.stages) if (['director', 'vp', 'c-level'].indexOf(st.level) === -1) errors.push(st.id + ': stage level must be director, vp or c-level');
for (const p of craft.packets) { const d = craftDefs.find(x => x.id === p.id); p.lane = d.lane; p.levels = d.levels; p.section = d.section; p.status = d.status; p.outside = (d.outside || []).map(outLink).filter(Boolean); p.stages.forEach((st, i) => { st.level = d.stages[i].level; }); }
const ptexts = [].concat(...craft.packets.map(p => [p.title, p.role, p.blurb, JSON.stringify(p.lead), JSON.stringify(p.sections), JSON.stringify(p.key), JSON.stringify(p.grading), p.taskLead, p.planted, JSON.stringify(p.outside)].concat(p.taskList, p.stages.map(st => JSON.stringify(st)))), sims.roleplays.map(r => JSON.stringify(r)));
for (const t of ptexts) {
  if (/\{\{|NaN|Infinity|undefined/.test(t)) errors.push('unfilled or bad number in a packet or role-play: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('bare colliding acronym in a packet or role-play: ' + String(t).slice(0, 80));
}
for (const id of [].concat(craft.ids, sims.ids, GAMES)) if (TAKEN.some(p => new RegExp('^' + p + '-\\d').test(id))) errors.push(id + ': starts with a prefix another app uses');

// Published link ids: the build refuses to drop any.
const PUB = path.join(here, 'published-ids.json');
const pub = JSON.parse(fs.readFileSync(PUB, 'utf8'));
const now = { lanes: laneIds, sections: sectionIds, craft: craft.ids, sims: sims.ids,
  lessons: [].concat(...DECKS.map(d => d.lessons.map(l => l.id))), questions: [].concat(...DECKS.map(d => d.questions.map(q => q.id))),
  cards: [].concat(...DECKS.map(d => d.cards.map(c => c.id))), decks: DECKS.map(d => d.id), games: GAMES, mocks: MOCK.placed ? [MOCK.id] : [], mockQuestions: MOCK.placed ? [].concat(...Object.values(MOCK.pool).map(l => l.map(q => q.id))) : [] };
for (const k of Object.keys(pub)) if (k !== 'note' && !(k in now)) errors.push('published-ids.json has an unknown kind ' + k);
for (const k of Object.keys(now)) for (const id of (pub[k] || [])) if (now[k].indexOf(id) === -1) errors.push('published ' + k + ' id ' + id + ' is missing; links depend on it');
if (DECKCHECK.length) { const e = errors.filter(x => DECKCHECK.some(id => x.toLowerCase().indexOf(id) !== -1) || /bare colliding|unfilled|unknown (source|outside)|math cross-check/.test(x)); console.log(e.length ? e.join('\n') : 'deck check clean: ' + DECKCHECK.join(', ') + ' (' + DECKS.filter(d => DECKCHECK.indexOf(d.id) !== -1).map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') + ')'); process.exit(e.length ? 1 : 0); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (process.argv.includes('--record')) {
  const rec = { note: pub.note };
  for (const k of Object.keys(now)) rec[k] = Array.from(new Set((pub[k] || []).concat(now[k])));
  fs.writeFileSync(PUB, JSON.stringify(rec, null, 1) + '\n');
  console.log('recorded', Object.keys(now).map(k => rec[k].length + ' ' + k).join(', '));
}

const read = f => fs.readFileSync(path.join(here, f), 'utf8');
const kitVersion = read('vendor/study-kit/VERSION').split('\n')[0].trim();
// ---- Merit and promotion budget (BNN-2): engine math/merit.js, checked against math/merit.py above. Every claim the
// debrief makes is asserted here, and every number in its text comes from the engine.
const MB = require('./math/merit.js'), MBD = require('./data/merit.json'), MBC = require('./content/merit.js');
claim(MBC.id, 'game'); GAMES.push(MBC.id);
const merit = (() => {
  const w = 'merit', R = mc.merit, B = R.best, base = R.base, bp = B.plan, G = MBD.groups;
  const sc = r => MB.score(r, R.t0, R.tb).toFixed(1), pct = x => Math.round(x * 100) + '%', num = x => x.toLocaleString('en-US');
  const bestBy = f => { let b = null; for (const p of MB.all()) { if (!f(p)) continue; const r = MB.play(MBD, p); if (r.within && (!b || r.total < b.total)) b = r; } return b; };
  const flat = bestBy(p => p[0] === p[1] && p[1] === p[2] && p[2] === p[3]), noEq = bestBy(p => p[5] === 0), noPromo = bestBy(p => p[4] === 0);
  const hbCapIdx = MBD.merit.indexOf(MBD.baseline[0]), hbLow = bestBy(p => p[0] <= hbCapIdx);
  let unc = null; for (const p of MB.all()) { const r = MB.play(MBD, p); if (!unc || r.total < unc.total) unc = r; }
  const soNextPlan = bp.slice(); soNextPlan[2] = bp[2] + 1; const soNext = MB.play(MBD, soNextPlan);
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ')');
  if (!(base.within && Math.abs(base.pay - MBD.budget) < 1e-6)) errors.push(w + ': the across-the-board plan should spend exactly the budget');
  // Lesson 1: the best plan differentiates: below-market high performers highest, promotions to them, low performers 0, gap closed.
  if (!(MBD.promo[3] <= G.find(g => g.id === MBD.promoFrom[0]).n && bp[0] === 5 && bp[4] > 0 && bp[3] === 0 && bp[5] === 2 && bp[0] > bp[1] && bp[1] > bp[2] && B.rows[0].promoted === MBD.promo[bp[4]] && B.critLeavers < base.critLeavers)) errors.push(w + ' lesson 1: the best plan shape changed (' + bp.join('') + ')');
  // Lesson 2: the best flat plan scores well below 100 and above 0.
  if (!(+sc(flat) > 0 && +sc(flat) < 50 && flat.plan[4] > 0 && flat.plan[5] === 2)) errors.push(w + ' lesson 2: the best flat plan should score between 0 and 50 (' + sc(flat) + ')');
  // Lessons 3-5: each restriction costs more than the best plan; capping below-market high performers costs most.
  if (!(hbLow.total > noPromo.total && noPromo.total > noEq.total && noEq.total > R.tb && +sc(hbLow) < +sc(noPromo) && +sc(noPromo) < +sc(noEq) && +sc(noEq) < 100)) errors.push(w + ' lessons 3-5: restriction order changed');
  if (!(noEq.pen === MBD.gap.points * MBD.gap.penalty)) errors.push(w + ' lesson 4: the no-adjustment plan should keep the whole gap');
  // Lesson 6: the budget binds on solid performers; the unconstrained best is over budget.
  if (!(!soNext.within && !unc.within && unc.total < R.tb && B.pay < MBD.budget && unc.plan[2] > bp[2])) errors.push(w + ' lesson 6: the budget should bind on the solid performers');
  const leaveText = G.map(g => g.name + ': ' + pct(g.base) + ' with no raise, down ' + (g.perPoint * 100).toFixed(1).replace(/\.0$/, '') + ' points for each point of raise, to no less than ' + pct(g.floor) + '.').join(' ');
  const adjPerPoint = MBD.gap.n * MBD.gap.salary / 100;
  const V = { company: MBD.company, budget: usd0(MBD.budget), baseRaise: MBD.baseline[0],
    groupText: listText(G.map(g => g.name.toLowerCase() + ' (' + g.n + ', average salary ' + usd0(g.salary) + ')')),
    meritText: listText(MBD.merit.map(String), 'or'), leaveText, replaceText: listText(G.map(g => (g.replace ? (g.replace * 100) + '% of salary' : 'nothing') + ' for ' + g.name.toLowerCase())),
    promoText: listText(MBD.promo.map(String), 'or'), promoRaise: MBD.promoRaise, promoLeavePct: pct(MBD.promoLeave),
    gapN: MBD.gap.n, gapPoints: MBD.gap.points, halfAdj: MBD.gap.adjust[1], penalty: usd0(MBD.gap.penalty), adjPerPoint: usd0(adjPerPoint),
    nWithin: num(R.within), nPlans: num(R.n),
    bestHb: MBD.merit[bp[0]], bestPromo: MBD.promo[bp[4]], bestHa: MBD.merit[bp[1]], bestSo: MBD.merit[bp[2]], bestLo: MBD.merit[bp[3]],
    bestPay: usd0(B.pay), bestTotal: usd0(B.total), baseTotal: usd0(base.total), bestCrit: B.critLeavers.toFixed(1), baseCrit: base.critLeavers.toFixed(1),
    flatScore: sc(flat), hbCap: MBD.merit[hbCapIdx], hbLowScore: sc(hbLow), adjFull: usd0(B.adjCost), noEqScore: sc(noEq), gapPenFull: usd0(MBD.gap.points * MBD.gap.penalty),
    noPromoScore: sc(noPromo), bestUnspent: usd0(MBD.budget - B.pay), soNext: MBD.merit[bp[2] + 1], soNextCost: usd0(soNext.pay - MBD.budget), uncPay: usd0(unc.pay) };
  const { out } = simText(MBC, V, w);
  for (const g of G) if (bareAcronym(g.name)) errors.push(w + ': bare colliding acronym in group ' + g.id);
  const ref = { best: B, flat, hbLow, noPromo, noEq, base };
  return Object.assign(out, { data: MBD, t0: R.t0, tb: R.tb, nWithin: R.within, compared: R.compared,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, pay: r.pay, repl: r.repl, pen: r.pen, total: r.total, crit: r.critLeavers, score: MB.score(r, R.t0, R.tb) }; }) });
})();

const bank = { levels: L.levels, lanes: L.lanes, sections: L.sections, planned: L.planned, exam: L.exam, craft: craft.packets, runs: sims.runs, roleplays: sims.roleplays, kitVersion, prefix: PREFIX, decks: DECKS, workforce, merit, mock: MOCK };
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const json = JSON.stringify(bank).replace(/<\//g, '<\\/').split(LS).join('\\u2028').split(PS).join('\\u2029');
const tpl = read('index.src.html');
for (const t of ['__BANK__', '__STUDY_KIT__', '__SHELL_CSS__', '__KIT_CSS__', '__WF_ENGINE__', '__MB_ENGINE__']) if (tpl.split(t).length !== 2) { console.error('template must contain one ' + t); process.exit(1); }
const kit = read('vendor/study-kit/study-kit.js').replace(/<\//g, '<\\/');
const wfEngine = read('math/workforce.js').replace(/<\//g, '<\\/');
const mbEngine = read('math/merit.js').replace(/<\//g, '<\\/');
const out = tpl.replace('__SHELL_CSS__', () => read('vendor/study-kit/shell.css')).replace('__KIT_CSS__', () => read('vendor/study-kit/study-kit.css'))
  .replace('__STUDY_KIT__', () => kit).replace('__WF_ENGINE__', () => wfEngine).replace('__MB_ENGINE__', () => mbEngine).replace('__BANK__', () => json);
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
fs.writeFileSync(path.join(here, 'build', 'index.html'), out);
console.log('study-kit', kitVersion, '· lanes', laneIds.length, '(open: ' + L.lanes.filter(l => l.active).map(l => l.id).join(', ') + ') · sections', sectionIds.length,
  '· decks', DECKS.map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') || 'none', '· craft', craft.packets.length, '· runs', sims.runs.length, '· role-plays', sims.roleplays.length, '· workforce', workforce ? workforce.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + r.score.toFixed(1)).join(' ') : 'none', '· merit', merit ? merit.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + r.score.toFixed(1)).join(' ') : 'none', '· values checked', mc.n, '· bytes', Buffer.byteLength(out));

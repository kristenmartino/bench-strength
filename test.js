// Click-tests build/index.html in headless Chrome: every screen at 360, 390 and 414 px in light and dark with no
// horizontal overflow (study-kit's width helper), the lane picker, routes, the level filter, the theme switch, the decks in
// the bank (shapes, every keyed answer marked Right, why-nots, cards, the level filter), the workforce sim BNN-1 (reference
// plans played through the page equal the engine, live figures, a draft surviving a reload, start over), the in-page
// confirm dialog, persistence after a reload, and study-kit's idle-write check against a database stand-in that sorts keys.
// The deck checks follow BANK.decks, so they run with lanes.js DECKS_ON false (no decks) or true (hom1 and ogd1).
// The stand-in lives in the test process (exposeBinding), so it survives the reload that plays the second device.
// Native dialogs are stubbed to fail loudly: the claude.ai frame refuses window.confirm.
// Run: node build.js && node test.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const { overflow, shell, WIDTHS, SCHEMES } = require('./vendor/study-kit/widths.js');
const WE = require('./math/workforce.js'), ME = require('./math/merit.js');

const SCRATCH = process.env.SCRATCH || require('os').tmpdir();
// claude.ai serves the artifact body inside its own document; shell() reproduces that wrapper.
const html = fs.readFileSync(path.join(__dirname, 'build', 'index.html'), 'utf8');
const body = html.replace(/^[\s\S]*?<head>/, '').replace(/<\/head>\s*<body>/, '').replace(/<\/body>\s*<\/html>\s*$/, '').replace(/<meta[^>]*>/g, '').replace(/<title>.*?<\/title>/, '');
const file = path.join(SCRATCH, 'bench-strength-test.html');
fs.writeFileSync(file, shell(body));
const URL = 'file://' + file;
const BANK = JSON.parse(/const BANK = (.*?);<\/script>/s.exec(html)[1]);
const WFB = BANK.workforce, WFD = WFB.data, WF_REFS = WE.refs(WFD), REF = k => WFB.ref.find(x => x.k === k);
const MBB = BANK.merit, MBD = MBB.data, MB_REFS = ME.refs(MBD), MREF = k => MBB.ref.find(x => x.k === k);
const OUTLINE = { chm1: [5, 12, 10], elr1: [5, 12, 10], wpi1: [4, 10, 8], hyb1: [4, 10, 8], pph1: [5, 12, 10], peq1: [5, 12, 10], inc1: [4, 10, 8], ben1: [4, 10, 8], eqp1: [4, 10, 8], tac1: [5, 12, 10], pfm1: [5, 12, 10], lds1: [5, 12, 10], mob1: [4, 10, 8], eng1: [4, 10, 8], hom1: [5, 12, 10], ogd1: [5, 12, 10], wfp1: [5, 12, 10], hbc1: [4, 10, 8], bcc1: [5, 12, 10], prk1: [4, 10, 8], mar1: [5, 12, 10], chr1: [4, 10, 8] };
const BARE = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
const NO_NATIVE = () => { for (const k of ['alert', 'confirm', 'prompt']) window[k] = () => { throw new Error('native ' + k + ' called'); }; };

let pass = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fails.push(m); console.log('FAIL', m); } }

(async () => {
  const browser = await chromium.launch();
  const errs = [];
  const newPage = async (opts, init) => {
    const binds = (opts || {}).__bindings; if (opts) delete opts.__bindings;
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, opts));
    for (const k in (binds || {})) await ctx.exposeBinding(k, binds[k]);
    await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await ctx.addInitScript(NO_NATIVE);
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); page.setDefaultTimeout(6000);
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => { errs.push('native dialog: ' + d.type()); d.dismiss(); });
    return { ctx, page };
  };
  const fit = async (page, label) => { const r = await overflow(page); ok(r.ok, 'overflow ' + label + ' ' + JSON.stringify(r)); };
  const act = (page, a, id) => page.locator('[data-act="' + a + '"]' + (id ? '[data-id="' + id + '"]' : '')).first().click();
  const go = async (page, hash, sel) => { if (hash && page.url() === URL + hash) await page.goto(URL); await page.goto(URL + hash); await page.waitForSelector(sel || '.playtop, .mast'); };
  // Sets a plan (ten digits) through the page and submits it; returns the debrief score text.
  const setPlan = async (page, plan) => {
    for (let q = 0; q < 4; q++) { await page.locator('[data-act="wf-hire"][data-q="' + q + '"][data-v="' + plan[q] + '"]').click(); await page.locator('[data-act="wf-con"][data-q="' + q + '"][data-v="' + plan[4 + q] + '"]').click(); }
    await page.locator('[data-act="wf-auto"][data-v="' + plan[8] + '"]').click(); await page.locator('[data-act="wf-up"][data-v="' + plan[9] + '"]').click();
  };
  const pressedPlan = page => page.evaluate(() => { const v = s => Array.from(document.querySelectorAll(s)).map(x => x.dataset.v);
    const h = [0, 1, 2, 3].map(q => document.querySelector('[data-act="wf-hire"][data-q="' + q + '"][aria-pressed="true"]').dataset.v), c = [0, 1, 2, 3].map(q => document.querySelector('[data-act="wf-con"][data-q="' + q + '"][aria-pressed="true"]').dataset.v);
    return h.concat(c, v('[data-act="wf-auto"][aria-pressed="true"]'), v('[data-act="wf-up"][aria-pressed="true"]')).join(''); });
  const playPlan = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-bnn-1', '.wq');
    await setPlan(page, plan);
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('.wq');
      ok(await pressedPlan(page) === plan.join(''), 'workforce: a reload keeps every choice'); }
    await act(page, 'wf-submit');
    await page.waitForSelector('#wf-score');
    return (await page.locator('#wf-score .v').first().textContent()).trim();
  };

  const playMb = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-bnn-2', '#mg-hb');
    for (let i = 0; i < 4; i++) await page.locator('[data-act="mb-merit"][data-id="' + MBD.groups[i].id + '"][data-v="' + plan[i] + '"]').click();
    await page.locator('[data-act="mb-promo"][data-v="' + plan[4] + '"]').click(); await page.locator('[data-act="mb-adj"][data-v="' + plan[5] + '"]').click();
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('#mg-hb');
      const got = await page.evaluate(() => ['mb-merit', 'mb-promo', 'mb-adj'].map(a => Array.from(document.querySelectorAll('[data-act="' + a + '"][aria-pressed="true"]')).map(x => x.dataset.v).join('')).join(''));
      ok(got === plan.join(''), 'merit: a reload keeps every choice (' + got + ')'); }
    await act(page, 'mb-submit'); await page.waitForSelector('#mb-score');
    return (await page.locator('#mb-score .v').first().textContent()).trim();
  };

  // ---- 1. every screen, every width, both themes (system scheme and the forced opposite theme)
  const lessonIds = [].concat(...BANK.decks.map(d => d.lessons.map(l => l.id)));
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const tag = w + ' ' + scheme;
    await go(page, '', '.lanebtn'); await fit(page, tag + ' home');
    await go(page, '#lane-chief-human-resources-officer', '.secrow'); await fit(page, tag + ' Chief Human Resources Officer lane');
    await go(page, '#lane-talent', '.secrow'); await fit(page, tag + ' Talent lane');
    await go(page, '#lane-total-rewards', '.secrow'); await fit(page, tag + ' Total rewards lane');
    await go(page, '#lane-people-and-change', '.secrow'); await fit(page, tag + ' People and change lane');
    await page.evaluate(() => window.__bn.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => {}));
    await page.waitForSelector('.cfm'); await fit(page, tag + ' confirm dialog');
    await page.keyboard.press('Escape');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150); await fit(page, tag + ' craft list');
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' packet ' + p.id); }
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' role-play ' + r.id); }
    await page.goto(URL + '#sims'); await page.waitForTimeout(150); await fit(page, tag + ' sims list');
    for (const d of BANK.decks) {
      await go(page, '#deck-' + d.id, '.itemrow'); await fit(page, tag + ' deck ' + d.id);
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip'); await fit(page, tag + ' cards ' + d.id);
      await go(page, '#practice-' + d.id, '.opt'); await page.locator('.opt').first().click(); await fit(page, tag + ' practice ' + d.id);
    }
    for (const id of lessonIds) { await go(page, '#lesson-' + id, '.prose'); if (await page.locator('.opt').count()) await page.locator('.opt').first().click(); await fit(page, tag + ' lesson ' + id); }
    await go(page, '#run-bnn-1', '.wq'); await fit(page, tag + ' workforce plan');
    await go(page, '#run-bnn-2', '#mg-hb'); await fit(page, tag + ' merit budget');
    await playMb(page, MREF('best').plan); await fit(page, tag + ' merit debrief');
    await playPlan(page, REF('best').plan); await fit(page, tag + ' workforce debrief');
    if (BANK.mock.placed) {
      await go(page, '#mock-shrm', '#mock-draw'); await fit(page, tag + ' mock intro');
      await act(page, 'mock-start'); await page.waitForSelector('#mq'); await fit(page, tag + ' mock question');
      await page.evaluate(() => { const m = window.__bn.mock, r = m.get('run'), k = r.ids.findIndex(id => window.__bn.MQ(id).set); m.put('run', Object.assign({}, r, { i: k })); });
      await go(page, '#mock-shrm', '#mq-set'); await fit(page, tag + ' mock scenario question');
      await act(page, 'mock-review'); await page.waitForSelector('.mgrid'); await fit(page, tag + ' mock review');
      await page.evaluate(() => { const m = window.__bn.mock, r = m.get('run'); window.__bn.finishMock(Object.assign({}, r, { picks: {} })); });
      await page.waitForSelector('#mock-score'); await fit(page, tag + ' mock result');
    }
    await go(page, '', '.lanebtn');
    await act(page, 'theme', scheme === 'dark' ? 'light' : 'dark');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === (scheme === 'dark' ? 'light' : 'dark'), tag + ' theme switch sets data-theme');
    await fit(page, tag + ' home, forced other theme');
    for (const h of ['#lane-chief-human-resources-officer', '#lane-talent', '#lane-total-rewards', '#lane-people-and-change', '#run-bnn-1', '#run-bnn-2'].concat(BANK.mock.placed ? ['#mock-shrm'] : []).concat(BANK.decks.map(d => '#deck-' + d.id), lessonIds.slice(0, 2).map(id => '#lesson-' + id))) { await go(page, h); await fit(page, tag + ' forced other theme ' + h); }
    await go(page, '#run-bnn-1', '[data-act="wf-debrief"]'); await act(page, 'wf-debrief'); await page.waitForSelector('#wf-score'); await fit(page, tag + ' workforce debrief, forced other theme');
    await ctx.close();
  }

  // ---- 2. lane picker, routes, level filter, confirm dialog, reload
  {
    const { ctx, page } = await newPage();
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    ok(/Bench Strength/.test(await page.locator('.brand').textContent()), 'brand reads Bench Strength');
    const lanes = await page.locator('.lanebtn').evaluateAll(b => b.map(x => ({ id: x.dataset.id, off: x.disabled, t: x.textContent })));
    ok(lanes.map(l => l.id).join() === 'chief-human-resources-officer,talent,total-rewards,people-and-change', 'lane order ' + lanes.map(l => l.id).join());
    ok(lanes.filter(l => !l.off).map(l => l.id).join() === 'chief-human-resources-officer,talent,total-rewards,people-and-change', 'Phase 3b: all four lanes are open');
    ok(lanes.filter(l => l.off).length === 0, 'no lane shows Later');
    const names = ['Chief Human Resources Officer', 'Talent', 'Total rewards', 'People and change'];
    ok(names.every((n, i) => lanes[i].t.indexOf(n) === 0), 'lane names use full titles');
    const text = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO)\b/.test(text.replace(/\((CDO|CRO|CPO|CCO)\)/g, '')), 'no bare colliding acronyms on the home screen');
    await page.goto(URL + '#lane-no-such-lane'); await page.waitForSelector('.lanebtn');
    ok(await page.locator('.planrow, .secrow').count() === 0, 'route to an unknown lane falls back to the lane picker');
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await act(page, 'lane', 'chief-human-resources-officer'); await page.waitForSelector('.secrow');
    ok(/#lane-chief-human-resources-officer$/.test(page.url()), 'opening the Chief Human Resources Officer lane sets #lane-chief-human-resources-officer');
    ok(await page.locator('.planrow').count() === (BANK.planned['chief-human-resources-officer'] || []).length, 'planned topics listed (' + (BANK.planned['chief-human-resources-officer'] || []).length + ')');
    const secIds = l => (BANK.sections[l] || []).map(x => l + '-' + x.id).join();
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-human-resources-officer') && /chief-human-resources-officer-workforce-sim(,|$)/.test(secIds('chief-human-resources-officer')), 'Chief Human Resources Officer sections and ids: ' + secIds('chief-human-resources-officer'));
    ok(BANK.decks.length === 0 || secIds('chief-human-resources-officer') === ['operating-model', 'workforce-sim', 'workforce-planning', 'budget', 'board', 'people-risk', 'mergers', 'c-suite'].concat(BANK.mock.placed ? ['mock'] : [], ['cases']).map(x => 'chief-human-resources-officer-' + x).join(), 'Chief Human Resources Officer sections in the approved order');
    ok(await page.locator('a.itemrow[href="#run-bnn-1"]').count() === 1, 'the lane lists the workforce sim');
    ok(await page.locator('.planrow .soon').evaluateAll(r => r.every(x => !/Phase [123]$/.test(x.textContent))), 'no Phase 1 or Phase 2 row left in Planned');
    for (const d of BANK.decks) ok(await page.locator('a.itemrow[href="#deck-' + d.id + '"]').count() === (d.lane === 'chief-human-resources-officer' ? 1 : 0), 'the lane lists the decks of its own lane (' + d.id + ')');
    const laneText = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO)\b/.test(laneText.replace(/\((CDO|CRO|CPO|CCO)\)/g, '')), 'no bare colliding acronyms on the lane screen');
    // level filter: all three on by default; turn one off; the last one cannot be turned off; survives a reload
    const pressed = async () => page.locator('.tog[data-act="level"]').evaluateAll(b => b.map(x => x.dataset.id + ':' + x.getAttribute('aria-pressed')).join());
    ok(await pressed() === 'director:true,vp:true,c-level:true', 'level filter: all levels on by default');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: C-level only');
    await act(page, 'level', 'c-level');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: the last level stays on');
    ok(/Keep at least one level on/.test(await page.locator('.toast').last().textContent()), 'level filter: says why');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter survives a reload');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await page.locator('.planrow').count() === (BANK.planned['chief-human-resources-officer'] || []).length, 'lane route survives a reload');
    // in-page confirm: focus on Cancel; Cancel, Escape and an outside click cancel; OK runs the action
    const res = [];
    await page.exposeFunction('__cfmDone', v => res.push(v));
    const ask = () => page.evaluate(() => window.__bn.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => window.__cfmDone('ok')));
    await ask(); await page.waitForSelector('.cfm');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: focus starts on Cancel');
    ok(await page.locator('.cfm[role="alertdialog"]').count() === 1, 'confirm: alertdialog role');
    await page.locator('[data-cfm="cancel"]').click(); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Cancel closes without acting');
    await ask(); await page.keyboard.press('Escape'); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Escape cancels');
    await ask(); await page.mouse.click(5, 5); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: outside click cancels');
    await ask(); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: Tab stays inside the dialog');
    await page.locator('[data-cfm="ok"]').click(); await page.waitForTimeout(50);
    ok(res.join() === 'ok' && await page.locator('.cfm').count() === 0, 'confirm: OK runs the action');
    await act(page, 'home'); await page.waitForSelector('.lanebtn');
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-human-resources-officer"]').textContent()), 'home marks the last lane');
    ok(/Saved on this device/.test(await page.locator('#prefs-saved').textContent()), 'save line without Claude');
    ok(BANK.craft.map(p => p.id).join() === 'BN-1,BN-2,BN-3,BN-4,BN-5' && BANK.roleplays.map(r => r.id).join() === 'BNL-1,BNL-2,BNL-3,BNL-4' && BANK.runs.length === 0, 'Phase 4c: packets BN-1..5 and role-plays BNL-1..4');
    const where = { 'chief-human-resources-officer': [['BN-1', 'BN-2', 'BN-5'], null], 'talent': [null, ['BNL-1']], 'total-rewards': [['BN-3'], ['BNL-2', 'BNL-4']], 'people-and-change': [['BN-4'], ['BNL-3']] };
    for (const ln in where) {
      await go(page, '#lane-' + ln, '.secrow');
      const rows = async sec => (await page.locator('#' + ln + '-' + sec + ' a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')))).join();
      if (where[ln][0]) ok(await rows('cases') === where[ln][0].map(id => '#packet-' + id.toLowerCase()).join(), ln + ' lists its Craft packets ' + await rows('cases'));
      if (where[ln][1]) ok(await rows('role-plays') === where[ln][1].map(id => '#rp-' + id.toLowerCase()).join(), ln + ' lists its role-plays ' + await rows('role-plays'));
    }
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(p.title) !== -1 && !BARE(await page.locator('main').textContent()), 'packet route opens ' + p.id + ', no bare acronym'); }
    { // BN-1 links the shared first 90 days module's home in Corner Office (CX-1 and fnd1-1); no other packet has outside links.
      const CO = 'https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN';
      for (const p of BANK.craft) {
        await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(250);
        const hrefs = await page.locator('.pkcard ul.src a').evaluateAll(a => a.map(x => x.getAttribute('href')));
        if (p.id === 'BN-1') {
          ok(hrefs.join() === [CO + '#packet-cx-1', CO + '#lesson-fnd1-1'].join() && (await page.locator('.pkcard ul.src a[target="_blank"]').count()) === 2, 'BN-1 shows exactly its two Corner Office links (CX-1, fnd1-1): ' + hrefs.join());
          ok((await page.locator('.pkcard h3.k').filter({ hasText: 'Linked from the other apps' }).count()) === 1, 'BN-1: the links use the lesson heading');
        } else ok(hrefs.length === 0 && (await page.locator('.pkcard h3.k').filter({ hasText: 'Linked from the other apps' }).count()) === 0, p.id + ' has no outside links');
      }
    }
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(r.title) !== -1 && !BARE(await page.locator('main').textContent()), 'role-play route opens ' + r.id + ', no bare acronym'); }
    await go(page, '#lane-people-and-change', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('people-and-change'), 'People and change sections and ids: ' + (secIds('people-and-change') || 'none until the decks are switched on'));
    ok(BANK.decks.length === 0 || secIds('people-and-change') === ['org-design', 'change', 'labor-relations', 'investigations', 'hybrid', 'cases', 'role-plays'].map(x => 'people-and-change-' + x).join(), 'with the decks switched on, the People and change lane holds the org design deck');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the People and change lane');
    await go(page, '#lane-talent', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === ['acquisition', 'performance', 'succession', 'mobility', 'engagement', 'role-plays'].map(x => 'talent-' + x).join(), 'Talent sections and ids in the approved order');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the Talent lane');
    ok(BANK.kitVersion === 'v0.2.3', 'study-kit pinned to v0.2.3');
    ok(BANK.prefix.craft === 'BN' && BANK.prefix.run === 'BNN' && BANK.prefix.rp === 'BNL', 'id prefixes BN, BNN, BNL');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150);
    ok(/Simulations/.test(await page.locator('.playtop .ttl').textContent()), '#sims opens the Simulations list');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150);
    ok(await page.locator('.playtop .ttl').count() === 1, '#craft opens the Craft list');
    await ctx.close();
  }

  // ---- 2b. decks: shapes, keyed answers, why-nots, cards, level filter (whatever decks the bank holds)
  {
    const { ctx, page } = await newPage();
    ok(BANK.decks.every(d => OUTLINE[d.id]), 'every deck in the bank has an approved outline');
    for (const d of BANK.decks) { const n = OUTLINE[d.id]; ok(d.lessons.length === n[0] && d.questions.length === n[1] && d.cards.length === n[2], 'deck ' + d.id + ' has the approved shape ' + n.join('/')); }
    let right = 0, total = 0;
    for (const d of BANK.decks) for (const l of d.lessons) {
      await go(page, '#lesson-' + l.id, '.prose');
      const txt = await page.locator('main').textContent();
      ok(!BARE(txt), 'no bare colliding acronym on lesson ' + l.id);
      ok(await page.locator('.src li').count() >= l.sources.length + l.links.length, 'lesson ' + l.id + ' lists its sources and links');
      for (const q of d.questions.filter(q => q.lesson === l.id)) {
        total++;
        await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click();
        if (/Right/.test(await page.locator('#q-' + q.id.toLowerCase() + ' .verdict').textContent())) right++;
      }
    }
    const nq = BANK.decks.reduce((a, d) => a + d.questions.length, 0);
    ok(total === nq && right === nq, 'every keyed answer is marked Right (' + right + ' of ' + total + ')');
    for (const d of BANK.decks) {
      const q1 = d.questions[0], wrong = (q1.answer + 1) % 4;
      await go(page, '#lesson-' + q1.lesson, '.opt'); await page.reload(); await page.waitForSelector('.opt');
      await page.locator('[data-act="pick"][data-id="' + q1.id + '"][data-j="' + wrong + '"]').click();
      ok((await page.locator('#q-' + q1.id.toLowerCase()).textContent()).indexOf(q1.whyNot[wrong]) !== -1, d.id + ': a wrong pick shows its why-not');
      await go(page, '#deck-' + d.id, '.itemrow');
      ok(/right \(last try\)/.test(await page.locator('.stat').textContent()), d.id + ': the deck screen shows progress');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      const shown = await page.locator('a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(JSON.stringify(shown) === JSON.stringify(d.lessons.filter(l => l.levels.indexOf('c-level') !== -1).map(l => '#lesson-' + l.id)), d.id + ': C-level only shows only C-level lessons');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip');
      ok((await page.locator('.flash .back').textContent()) === d.cards[0].back, d.id + ': the first card flips to its back');
      await act(page, 'card-mark', 'got');
      ok(await page.evaluate(id => (window.__bn.decks.get(id) || {}).mark, d.cards[0].id) === 'got', d.id + ': Got it is saved');
      await go(page, '#practice-' + d.id, '.opt');
      for (let i = 0; i < Math.min(10, d.questions.length); i++) { await page.locator('.opt').first().click(); await act(page, 'pnext'); }
      ok(/of \d+ right/.test(await page.locator('main h2').first().textContent()), d.id + ': practice ends with a result');
    }
    await ctx.close();
  }

  // ---- 2c. the workforce sim (BNN-1): reference plans through the page equal the engine; live figures; reload; start over
  {
    const { ctx, page } = await newPage();
    ok(WFB.compared === WF_REFS.n && WF_REFS.n === 124416, 'workforce: the build compared every plan (' + WF_REFS.n + ')');
    ok(REF('best').plan.join('') === WF_REFS.best.plan.join('') && WF_REFS.ties === 1, 'workforce: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-bnn-1', '.wq');
    const brief = await page.locator('main').textContent();
    ok(WFB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'workforce: briefing shown, no bare acronym');
    // the starting plan (nothing at all): live figures equal the engine
    const r0 = WE.play(WFD, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), fte = x => (Math.round(x * 10) / 10).toLocaleString('en-US');
    ok((await page.locator('#wf-live .v').nth(0).textContent()) === '$' + Math.round(r0.spend).toLocaleString('en-US'), 'workforce: live spend equals the engine (' + r0.spend + ')');
    ok((await page.locator('#wf-live .v').nth(1).textContent()) === fte(r0.rows.reduce((a, x) => a + x.gap, 0)) + ' FTE-quarters', 'workforce: live shortfall equals the engine');
    ok((await page.locator('#wq-4 .amt').textContent()) === fte(r0.rows[3].capacity) + ' of ' + r0.rows[3].need + ' FTE', 'workforce: quarter 4 capacity equals the engine');
    // choosing automation from quarter 1 lowers the quarter 3 need by the cut
    await page.locator('[data-act="wf-auto"][data-v="1"]').click();
    ok((await page.locator('#wq-3 .amt').textContent()).endsWith(' of ' + (WFD.demand[2] - WFD.automation.cut) + ' FTE'), 'workforce: automation lowers the need from its start + lag');
    // start over
    await act(page, 'wf-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('.wq');
    ok((await page.evaluate(() => (window.__bn.wf.get('draft') || {}).plan || [])).join('') === '0000000000', 'workforce: start over resets the plan');
    // the reference plans, played through the page
    for (const k of ['naive', 'noAuto', 'best']) {
      const s = await playPlan(page, REF(k).plan, k === 'naive' ? { reload: true } : null), r = WE.play(WFD, REF(k).plan), want = WE.score(r, WF_REFS.t0, WF_REFS.tb).toFixed(1);
      ok(s === want && want === REF(k).score.toFixed(1), 'workforce: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok((await page.locator('#wf-score .v').first().textContent()).trim() === '100.0' && /You found the best plan/.test(await page.locator('#wf-verdict').textContent()), 'workforce: the best plan scores 100.0');
    const B = WE.play(WFD, REF('best').plan);
    ok((await page.locator('#wf-score .v').nth(1).textContent()) === '$' + Math.round(B.total).toLocaleString('en-US'), 'workforce: the total cost equals the engine');
    const rows = await page.locator('#wf-quarters tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent + '/' + x.children[2].textContent));
    ok(rows.length === 5 && rows.slice(0, 4).every(x => x.split('/')[0] === x.split('/')[1]), 'workforce: the quarter table shows your hires against the best');
    ok((await page.locator('#wf-compare tbody tr').count()) === WFB.ref.length + 1, 'workforce: the comparison lists every reference plan and yours');
    const dTxt = await page.locator('main').textContent();
    ok(WFB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'workforce: the debrief shows every lesson paragraph, no bare acronym');
    await act(page, 'wf-again'); await playPlan(page, REF('naive').plan);
    ok((await page.locator('#wf-score .v').nth(3).textContent()).trim() === '100.0', 'workforce: best so far keeps the higher score');
    await ctx.close();
  }

  // ---- 2d. the merit budget sim (BNN-2): reference plans through the page equal the engine; budget block; reload; start over
  {
    const { ctx, page } = await newPage();
    ok(MBB.compared === MB_REFS.within && MB_REFS.n === 15552, 'merit: the build compared every within-budget plan (' + MB_REFS.within + ' of ' + MB_REFS.n + ')');
    ok(MREF('best').plan.join('') === MB_REFS.best.plan.join('') && MB_REFS.ties === 1, 'merit: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-bnn-2', '#mg-hb');
    const brief = await page.locator('main').textContent();
    ok(MBB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'merit: briefing shown, no bare acronym');
    const r0 = ME.play(MBD, ME.indexOfPlan(MBD, MBD.baseline));
    ok((await page.locator('#mb-live .v').first().textContent()) === '$' + Math.round(r0.pay).toLocaleString('en-US') && !(await page.locator('[data-act="mb-submit"]').isDisabled()), 'merit: the starting plan is the same raise for everyone, inside the budget');
    // an over-budget plan blocks submit
    await page.locator('[data-act="mb-merit"][data-id="so"][data-v="5"]').click();
    const r1 = ME.play(MBD, [2, 2, 5, 2, 0, 0].map((x, i) => i < 4 ? (i === 2 ? 5 : ME.indexOfPlan(MBD, MBD.baseline)[i]) : 0));
    ok(!r1.within && await page.locator('[data-act="mb-submit"]').isDisabled() && /Over the budget by/.test(await page.locator('#mb-budget').textContent()), 'merit: a plan over the budget leaves submit disabled');
    await act(page, 'mb-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#mg-hb');
    ok((await page.evaluate(() => (window.__bn.mb.get('draft') || {}).plan || [])).join('') === ME.indexOfPlan(MBD, MBD.baseline).join(''), 'merit: start over returns to the same raise for everyone');
    for (const k of ['flat', 'noEq', 'best']) {
      const s = await playMb(page, MREF(k).plan, k === 'flat' ? { reload: true } : null), want = ME.score(ME.play(MBD, MREF(k).plan), MB_REFS.t0, MB_REFS.tb).toFixed(1);
      ok(s === want && want === MREF(k).score.toFixed(1), 'merit: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok(/You found the best plan/.test(await page.locator('#mb-verdict').textContent()), 'merit: the best plan scores 100.0');
    ok((await page.locator('#mb-groups tbody tr').count()) === 5 && (await page.locator('#mb-compare tbody tr').count()) === MBB.ref.length + 1, 'merit: group table and comparison shown');
    const dTxt = await page.locator('main').textContent();
    ok(MBB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'merit: the debrief shows every lesson paragraph, no bare acronym');
    await act(page, 'mb-again'); await playMb(page, MREF('flat').plan);
    ok((await page.locator('#mb-score .v').nth(3).textContent()).trim() === '100.0', 'merit: best so far keeps the higher score');
    await ctx.close();
  }

  // ---- 2e. the timed mock (#mock-shrm): blueprint, the draw keeps scenario sets together, picking, flags, time-out, submit, results
  if (BANK.mock.placed) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }), page = await ctx.newPage(); await page.addInitScript(NO_NATIVE);
    const M = BANK.mock, all = [].concat(...M.order.map(id => M.pool[id])), byId = Object.fromEntries(all.map(q => [q.id, q]));
    const cnt = f => all.filter(f).length;
    ok(all.length === 134 && M.minutes === 220 && cnt(q => q.kind === 'sj') === 54 && cnt(q => q.kind === 'fk') === 13 && cnt(q => q.kind === 'hr') === 67, 'mock: 134 questions in 220 minutes; 54 situational judgment, 13 foundational knowledge, 67 HR knowledge');
    ok(M.order.map(g => M.pool[g].length).join() === '26,18,23,26,24,17', 'mock: clusters 26/18/23 and domains 26/24/17');
    const deckStems = new Set([].concat(...BANK.decks.map(d => d.questions.map(q => q.stem))));
    ok(all.every(q => !deckStems.has(q.stem) && q.options.length === 4 && q.answer >= 0 && q.answer < 4) && !BARE(JSON.stringify(all)) && !BARE(JSON.stringify(M.sets)), 'mock: four options each, no pool stem repeats a deck stem, no bare acronym');
    const pos = [0, 0, 0, 0]; all.forEach(q => pos[q.answer]++); ok(pos.every(x => x >= 0.2 * 134 - 1 && x <= 0.3 * 134 + 1), 'mock: keys spread over A–D (' + pos.join('/') + ')');
    await go(page, '#mock-shrm', '#mock-draw');
    ok((await page.locator('#mock-draw tbody tr').count()) === 6 && /best response/.test(await page.locator('#mock-sj').textContent()) && /sets no pass mark/.test(await page.locator('#mock-scoring').textContent()), 'mock: intro shows six areas, the situational judgment note and no pass mark');
    await act(page, 'mock-start'); await page.waitForSelector('#mq');
    const run0 = await page.evaluate(() => window.__bn.mock.get('run'));
    ok(run0.ids.length === 134 && new Set(run0.ids).size === 134 && run0.ids.every(id => byId[id]), 'mock: a run draws all 134 pool questions once');
    const setsOk = Object.keys(M.sets).every(s => { const ks = run0.ids.map((id, k) => byId[id].set === s ? k : -1).filter(k => k >= 0), pool = all.filter(q => q.set === s).map(q => q.id);
      return ks.length >= 2 && ks.every((k, j) => j === 0 || k === ks[j - 1] + 1) && ks.map(k => run0.ids[k]).join() === pool.join(); });
    ok(setsOk, 'mock: each scenario\'s questions appear together and in order');
    const k0 = run0.ids.findIndex(id => byId[id].set), q0 = byId[run0.ids[k0]];
    await page.evaluate(k => { const m = window.__bn.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { i: k })); }, k0);
    await go(page, '#mock-shrm', '#mq-set');
    ok((await page.locator('#mq-set').textContent()).indexOf(M.sets[q0.set]) !== -1 && /question 1 of/.test(await page.locator('#mq-set').textContent()), 'mock: a situational judgment question shows its scenario');
    await page.locator('[data-act="mock-pick"][data-j="' + q0.answer + '"]').click();
    ok((await page.evaluate(id => window.__bn.mock.get('run').picks[id], q0.id)) === q0.answer, 'mock: a pick is saved');
    await act(page, 'mock-flag'); ok((await page.evaluate(id => window.__bn.mock.get('run').flags[id], q0.id)) === 1, 'mock: flag is saved');
    await act(page, 'mock-review'); await page.waitForSelector('.mgrid');
    ok((await page.locator('.mgrid button').count()) === 134 && (await page.locator('.mgrid button.flg').count()) === 1, 'mock: review lists 134 and one flagged');
    await act(page, 'mock-flagged'); ok((await page.locator('.mgrid button').count()) === 1, 'mock: only flagged filter');
    // answer all right except two wrong and one blank; submit through the in-page confirm
    const picks = {}; run0.ids.forEach((id, k) => { if (k === 1) return; picks[id] = k === 2 || k === 3 ? (byId[id].answer + 1) % 4 : byId[id].answer; });
    await page.evaluate(p => { const m = window.__bn.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { picks: p })); }, picks);
    await go(page, '#mock-shrm', '#mq'); await act(page, 'mock-review'); await page.waitForSelector('.mgrid'); await act(page, 'mock-submit'); await page.waitForSelector('.cfm');
    ok(/1 question is not answered/.test(await page.locator('.cfm').textContent()), 'mock: submit warns about the unanswered question');
    await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#mock-score');
    ok((await page.locator('#mock-score .v').first().textContent()).trim() === '131/134', 'mock: the score counts two wrong and one blank (131/134)');
    ok((await page.locator('#mock-misses details').count()) === 3 && (await page.locator('#mock-by tbody tr').count()) === 6 && (await page.locator('#mock-kind tbody tr').count()) === 3, 'mock: three misses; six area rows and three type rows');
    const last = await page.evaluate(() => window.__bn.mock.get('last'));
    ok(Object.values(last.by).reduce((a, b) => a + b[1], 0) === 134 && Object.values(last.byKind).reduce((a, b) => a + b[0], 0) === 131, 'mock: results by area and by type add up');
    await page.reload(); await go(page, '#mock-shrm', '#mock-draw'); ok(/last: 131 of 134/.test(await page.locator('main').textContent()) || (await page.locator('[data-act="mock-last"]').count()) === 1, 'mock: the last result survives a reload');
    // time-out: a run whose clock has run out is scored on open
    await act(page, 'mock-start'); await page.waitForSelector('#mq');
    await page.evaluate(() => { const m = window.__bn.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { start: Date.now() - 220 * 60000 - 1000 })); });
    await go(page, '#mock-shrm', '#mock-score');
    ok(/Time ran out/.test(await page.locator('main').textContent()), 'mock: when the clock runs out the mock is scored');
    await go(page, '#lane-chief-human-resources-officer', '.secrow'); ok(await page.locator('a.itemrow[href="#mock-shrm"]').count() === 1, 'the lane lists the mock');
    await ctx.close();
  }

  // ---- 3. idle-write check (study-kit's method): a database that returns keys sorted; no writes once idle
  {
    const STORE = {};
    const { ctx, page } = await newPage({ __bindings: { __dbGet: () => JSON.stringify(STORE), __dbPut: (src, p, d) => { STORE[p] = d; } } }, () => {
      const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { o[k] = sortKeys(v[k]); return o; }, {}) : v;
      const docs = {}, ready = window.__dbGet().then(j => Object.assign(docs, JSON.parse(j))), sets = {}; window.__docs = docs; window.__sets = sets;
      const mkRef = p => { const ls = []; const snap = () => ({ exists: !!docs[p], data: () => docs[p] ? JSON.parse(JSON.stringify(docs[p])) : undefined });
        return { set: async d => { sets[p] = (sets[p] || 0) + 1; docs[p] = sortKeys(JSON.parse(JSON.stringify(d))); window.__dbPut(p, docs[p]); setTimeout(() => ls.forEach(f => f(snap())), 5); }, onSnapshot: next => { ls.push(next); ready.then(() => setTimeout(() => next(snap()), 30)); return () => {}; } }; };
      const refs = {}, db = { doc: p => refs[p] || (refs[p] = mkRef(p)) };
      window.claude = { use: async n => n === 'db' ? db : n === 'user' ? { id: async () => 'u_loop' } : null };
    });
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await page.waitForTimeout(800);
    ok(/Saved to your account/.test(await page.locator('#prefs-saved').textContent()), 'save line shows the account once db attaches');
    await act(page, 'lane', 'chief-human-resources-officer'); await page.waitForSelector('.secrow');
    await act(page, 'level', 'director');
    const D0 = BANK.decks[0];
    if (D0) { await go(page, '#lesson-' + D0.lessons[0].id, '.opt'); const q = D0.questions[0]; await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click(); }
    await go(page, '#run-bnn-1', '.wq');
    await page.locator('[data-act="wf-hire"][data-q="0"][data-v="3"]').click(); await page.locator('[data-act="wf-up"][data-v="1"]').click();
    await page.waitForTimeout(5000);
    const n = await page.evaluate(() => Object.assign({}, window.__sets));
    await page.waitForTimeout(3000);
    const n2 = await page.evaluate(() => Object.assign({}, window.__sets));
    for (const doc of ['prefs', 'wf'].concat(D0 ? ['decks'] : [])) ok((n['data/users/u_loop/' + doc] || 0) >= 1, 'idle-write: ' + doc + ' document written (' + JSON.stringify(n) + ')');
    ok(D0 || !n['data/users/u_loop/decks'], 'idle-write: no decks document while there are no decks');
    ok(JSON.stringify(n2) === JSON.stringify(n), 'idle-write: no further writes once idle (' + JSON.stringify(n) + ' then ' + JSON.stringify(n2) + ')');
    ok(!n['data/users/u_loop/craft'] && !n['data/users/u_loop/sims'], 'idle-write: empty Craft and Simulations documents are never written');
    const d = await page.evaluate(() => window.__docs['data/users/u_loop/prefs']);
    ok(d && d.prefs && d.prefs.lane && d.prefs.lane.v === 'chief-human-resources-officer', 'idle-write: prefs hold the lane ' + JSON.stringify(d && d.prefs));
    ok(d && d.prefs && d.prefs.levels && d.prefs.levels.v.join() === 'vp,c-level', 'idle-write: prefs hold the level filter');
    const wfDoc = await page.evaluate(() => window.__docs['data/users/u_loop/wf']);
    ok(wfDoc && wfDoc.wf.draft.plan.join('') === '3000000001', 'idle-write: the plan in progress is saved ' + JSON.stringify(wfDoc && wfDoc.wf.draft));
    if (D0) { const dd = await page.evaluate(() => window.__docs['data/users/u_loop/decks']); ok(dd && dd.decks[D0.questions[0].id].last === 1, 'idle-write: deck progress saved'); }
    // a second device: the stored copy loads, and loading it writes nothing
    await page.evaluate(() => localStorage.clear()); await page.goto(URL); await page.reload(); await page.waitForSelector('.lanebtn'); await page.waitForTimeout(3000);
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-human-resources-officer"]').textContent()), 'second device: last lane comes from the account');
    const n3 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n3) === '{}', 'second device: loading writes nothing (' + JSON.stringify(n3) + ')');
    await page.goto(URL + '#lane-chief-human-resources-officer'); await page.waitForSelector('.secrow'); await page.waitForTimeout(1500);
    ok(await page.locator('.tog[data-act="level"][data-id="director"]').getAttribute('aria-pressed') === 'false', 'second device: level filter comes from the account');
    const n4 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n4) === '{}', 'second device: opening a lane by its route writes nothing (' + JSON.stringify(n4) + ')');
    await go(page, '#run-bnn-1', '.wq'); await page.waitForTimeout(1500);
    ok(await pressedPlan(page) === '3000000001', 'second device: the plan in progress comes from the account');
    ok(JSON.stringify(await page.evaluate(() => Object.assign({}, window.__sets))) === '{}', 'second device: opening the sim writes nothing');
    await ctx.close();
  }

  await browser.close();
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(pass + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

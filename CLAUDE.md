# Bench Strength

People leadership study app: the Chief Human Resources Officer chair, with Talent, Total rewards and People and change lanes; owner of the shared people and change module. Plan of record: `claude/people-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/bench-strength-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-chief-human-resources-officer`, `#stage-bn-1-1`, `#run-bnn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO): Chief People Officer collides with Product and Procurement; write "Chief Human Resources Officer" and "Chief People Officer" in full every time. The build checks lane names, blurbs and planned topics.
- Not legal advice: every employment-law, labor and pay-law lesson says so.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'people leader' (approved Nov 30).
- Id prefixes (approved Nov 30): Craft packets BN-n, runs BNN-n, role-plays BNL-n. The other apps' prefixes are in `TAKEN` in `build.js`.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. Practice-exam questions are never copied.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): board communication and technology-function org design live in Blast Radius (its people and change lessons pc-3..6 link here once this app's lane exists); sales compensation and the sales capacity plan live in Run Rate; every metric formula and Kristen's interview stories live in Dry Run; compliance programs and investigations live in Due Diligence; payroll accounting, salary negotiation and finance math live in Going Concern; product and design leveling live in North Star.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Content (Phase 1, Draft): the taster
- Outline: `claude/bench-strength-phase1-proposal.md` (approved Nov 30; learner label "people leader" and prefixes BN-, BNN-, BNL- approved).
- Decks: `content/hom1.js` the HR operating model (Chief Human Resources Officer lane, section `chief-human-resources-officer-operating-model`); `content/ogd1.js` org design, spans and layers (People and change lane, `people-and-change-org-design`). Each deck carries its own `sources`; `DECKCHECK=<id> node build.js` checks drafts. Links out in `content/outside.js` (Blast Radius om-1..6, pc-1, pc-2; Run Rate og1-1, og1-2; North Star pog1-1, pog1-2; each id checked in that repo).
- The workforce plan sim BNN-1 (`#run-bnn-1`, section `chief-human-resources-officer-workforce-sim`): fictional Corvane Software, four quarters of demand; hires (0/6/12/18) and contractors (0/8/16) per quarter, automation (none, quarter 1, quarter 2) and upskilling (off, on). Data `data/workforce.json`, engine `math/workforce.js` (carries full and ramping staff), twin `math/workforce.py` (each hiring cohort, exact fractions); `math/check.js` compares all 124,416 plans on every build. Score 100 × (cost of doing nothing − total cost) ÷ (cost of doing nothing − best total cost). Saved in `wf`.
- Blind check record: `docs/blind-check-phase1.md`.

## Content (Phase 2, Draft): the Chief Human Resources Officer lane complete
- Outline: `claude/bench-strength-phase2-proposal.md` (approved Nov 30).
- Decks: `content/wfp1.js` workforce planning and talent strategy; `hbc1.js` the HR budget and the people business case; `bcc1.js` the board and its compensation committee; `prk1.js` people risk; `mar1.js` the people side of mergers and restructuring (not legal advice); `chr1.js` the Chief Human Resources Officer in the C-suite. Sections `chief-human-resources-officer-workforce-planning`, `-budget`, `-board`, `-people-risk`, `-mergers`, `-c-suite`.
- Links added to `content/outside.js`: Blast Radius bd-1, bd-3, bd-5, pc-6; Run Rate tq1-2; Due Diligence rap1-3, rcu1-1, rcu1-2, rcu1-4; Going Concern `#deck-ma`.
- Blind check record: `docs/blind-check-phase2.md`.

## Content (Phase 3a, Draft): the Talent lane
- Outline: `claude/bench-strength-phase3-proposal.md` (approved Nov 30: ten decks, BNN-2 in full, split 3a then 3b).
- Decks: `content/tac1.js` talent acquisition and employer brand; `pfm1.js` performance management (not legal advice on poor performance); `lds1.js` leadership development and succession; `mob1.js` internal mobility, skills and careers; `eng1.js` engagement, retention and culture measurement. Sections `talent-acquisition`, `-performance`, `-succession`, `-mobility`, `-engagement`.
- Link added: Run Rate dv1-5.
- Blind check record: `docs/blind-check-phase3a.md`.

## Content (Phase 3b, Draft): the Total rewards lane and the merit budget sim
- Same approved outline (`claude/bench-strength-phase3-proposal.md`).
- Decks: `content/pph1.js` pay philosophy and structures; `peq1.js` pay equity and pay transparency (not legal advice); `inc1.js` incentive design; `ben1.js` benefits strategy and cost; `eqp1.js` broad-based equity and long-term incentives. Sections `total-rewards-structures`, `-pay-equity`, `-incentives`, `-benefits`, `-equity`, `-merit-sim`.
- The merit and promotion budget sim BNN-2 (`#run-bnn-2`): Corvane Software, four groups (high performers below market, at market, solid, low), merit 0/1/2/3/4/6%, promotions 0/8/16/24, pay-equity adjustment none/half/full, budget equal to a 3% raise for everyone. Data `data/merit.json`, engine `math/merit.js` (group by group), twin `math/merit.py` (promotions one by one, exact fractions); `math/check.js` compares all 7,668 within-budget plans of 15,552 on every build. Score 100 × (cost of the across-the-board plan − total cost) ÷ (that − best total cost). Saved in `mb`.
- Links added: Run Rate ic1-1, ic1-5 and RTN-3.
- Blind check record: `docs/blind-check-phase3b.md`.

## Content (Phase 4a, Draft): the People and change lane decks
- Outline: `claude/bench-strength-phase4-proposal.md` (approved Nov 30: four decks; then 4b, a SHRM-SCP-shaped held-out pool and timed mock of 134 questions in 3 h 40 min, weighted by SHRM's 2026 Certification Handbook; then 4c, Craft packets and role-plays).
- Decks: `content/chm1.js` change management; `elr1.js` employee and labor relations (not legal advice); `wpi1.js` workplace investigations and conduct (not legal advice); `hyb1.js` hybrid work and workplace policy, including global workforce questions (its legal lessons say not legal advice). Sections `people-and-change-change`, `-labor-relations`, `-investigations`, `-hybrid`.
- Links added: Due Diligence inv1-1, inv1-2, inv1-3.
- Blind check record: `docs/blind-check-phase4a.md`.

## Content (Phase 4b, Draft): the SHRM-SCP-shaped held-out pool and timed mock
- Same approved outline (decisions 2 and 3: the full 134 questions in 3 h 40 min; SHRM's 2026 Certification Handbook weights).
- Blueprint: `data/shrm.json` (handbook p.18 weights: Leadership 19%, Interpersonal 13.5%, Business 17.5%, People 19%, Organization 18%, Workplace 13%; item types situational judgment 40%, foundational knowledge 10%, HR-specific 50%; the 2026 BASK's eight competencies and 14 functional areas).
  - Counts by largest remainder at each level in `math/shrm.js`, with the exact-fraction twin `math/shrm.py` compared on every build: 54 situational judgment, 13 foundational knowledge, 67 HR knowledge; clusters 26/18/23, domains 26/24/17.
- `content/pool/<group>.js` for leadership, interpersonal, business, people, organization and workplace: 134 original questions, mock only, never in lessons, practice or cards.
  - File `{ sets, items }`. Item `[cell, kind, lesson, level, set, stem, right, [three wrong], why, [three why-nots]]`, kind `sj`, `fk` or `hr`.
  - Situational judgment items sit in scenario sets of 2 or 3, kept together and in order in the mock.
  - Ids `BNM-<LD|IP|BU|PE|OR|WP>-NN`.
  - `POOLCHECK=<group,...> node build.js` checks drafts. The build refuses a stem that repeats a deck stem or another mock stem.
- The mock (`#mock-shrm`, section `chief-human-resources-officer-mock`): one 220-minute block with flags and a review screen.
  - Results show the percent right overall, by cluster and domain, and by question type. There is no pass mark and no scaled-score conversion.
  - Saved in `mock` (run, last).
- Blind check record: `docs/blind-check-phase4b.md`.

## Content (Phase 4c, Draft): Craft packets and role-plays
- Same approved outline (decision 4: all five packets and four role-plays). Each sits in its own lane, in sections `<lane>-cases` and `<lane>-role-plays`.
- Craft packets (`content/craft/bn-N.js`, `craft-src/bn-N-*.md`):
  - BN-1 first 90 days as Chief Human Resources Officer (Chief Human Resources Officer lane);
  - BN-2 a workforce plan for the board (Chief Human Resources Officer lane);
  - BN-3 a pay equity audit and remediation plan (Total rewards; not legal advice);
  - BN-4 a restructuring with a reduction in force (People and change; not legal advice);
  - BN-5 an executive pay proposal for the compensation committee (Chief Human Resources Officer lane; not legal advice).
  - Routes `#packet-bn-1`.
- Role-plays (`content/roleplay/bnl-N.js`):
  - BNL-1 a CEO who wants a star engineer's manager gone this week (Talent);
  - BNL-2 a business-unit head pushing back on pay-equity adjustments (Total rewards);
  - BNL-3 a works council on a proposed shift change (People and change);
  - BNL-4 a candidate negotiating an offer above the band (Total rewards).
  - Routes `#rp-bnl-1`.
- Numbers: per-item files `math/num/<group>.js` with Python twins `math/num/<group>.py` (groups bn1..bn5, bl1..bl4), merged by `math/numbers.js` and `math/numbers.py`.
- Validated by study-kit's `loadCraft` and `validateSims`. Corvane Software throughout.
- Blind check record: `docs/blind-check-phase4c.md`.

## Build and test
```sh
node build.js        # build/index.html
node test.js         # Playwright: 360/390/414 px in light and dark, lane picker, routes, level filter, confirm dialog, idle-write check
```

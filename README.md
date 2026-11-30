# Bench Strength

People leadership study app: the Chief Human Resources Officer chair, with Talent, Total rewards and People and change lanes; owner of the shared people and change module. Plan of record: `claude/people-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/bench-strength-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-chief-human-resources-officer`, `#stage-bn-1-1`, `#run-bnn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO): Chief People Officer collides with Product and Procurement; write "Chief Human Resources Officer" and "Chief People Officer" in full every time. The build checks lane names, blurbs and planned topics.
- Not legal advice: every employment-law, labor and pay-law lesson says so.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'people leader' (proposed).
- Id prefixes (proposed): Craft packets BN-n, runs BNN-n, role-plays BNL-n. The other apps' prefixes are in `TAKEN` in `build.js`.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. Practice-exam questions are never copied.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): board communication and technology-function org design live in Blast Radius (its people and change lessons pc-3..6 link here once this app's lane exists); sales compensation and the sales capacity plan live in Run Rate; every metric formula and Kristen's interview stories live in Dry Run; compliance programs and investigations live in Due Diligence; payroll accounting, salary negotiation and finance math live in Going Concern; product and design leveling live in North Star.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Build and test
```sh
node build.js        # build/index.html
node test.js         # Playwright: 360/390/414 px in light and dark, lane picker, routes, level filter, confirm dialog, idle-write check
```

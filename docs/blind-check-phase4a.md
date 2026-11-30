# Blind check, Phase 4a (People and change lane: decks chm1, elr1, wpi1, hyb1), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access.
- Two agents opened only `.scratch/blind4a/bn4a_blind_a.md` (chm1, hyb1) or `bn4a_blind_b.md` (elr1, wpi1): lessons, questions with options and cards, built from the deck files.
- A third answered the 16 questions changed or tied to a changed lesson after the fixes (`/tmp/bn4a_recheck.md`, built by `.scratch/blind4a/recheck.js`).

## Decks
- 44 of 44 answers equal the key (Measured against `.scratch/blind4a/key.json`). After the fixes, 16 of 16 equal the key (`recheck_key.json`). No question had a second defensible option.
- **chm1:**
  - CHM1-04's stem says the guiding coalition exists, so only sponsorship fits.
  - chm1-3 says to measure your own affected groups.
  - chm1-5 calls the reinforcement claim a correlation and separates it from the advice.
  - The Prosci pages state no sample sizes, and the lessons say so.
  - chm1-1 notes ACMP's second edition, announced Aug 27, 2025 and used for CCMP exams from April 1, 2026. This is Read from a Process Excellence Network article; ACMP's own page would not open.
  - CHM1C-07 says "self-reported".
  - CHM1-02 asks about the ADKAR model itself.
  - Keys of CHM1-01, -02 and -10 are paraphrased.
- **hyb1:**
  - The global-workforce lesson cites the 2026 SHRM BASK on shrm.org; the 2025 chapter copy is dropped.
  - HYB1-03 uses a survey pair the lesson does not flag.
  - HYB1-06 asks what fits the lesson's advice.
  - hyb1-4 states the OECD commercial-reason test (as EY reports it) before the excluded reasons. It adds that Rome I binds the participating member states, and that Denmark is not bound (Read, EUR-Lex).
  - HYB1-10 says "most of their working time".
  - hyb1-1 describes the Trip.com sample as the abstract does and names both Gallup survey dates.
  - hyb1-2 hedges the quit effect and keeps the Acas agreed-change rule in its own Read paragraph.
  - "Most people" is now "many people" and tagged Inferred, because aggregate shares do not say how many individuals would move.
  - HYB1C-05 says Great Britain.
  - The HYB1-09 key is paraphrased.
- **elr1:**
  - ELR1-09 gives a 120-person site, so both of the Directive's thresholds are met.
  - ELR1-12 and elr1-5 quote paragraph 32 of the Acas Code ("a manager who is not the subject of the grievance").
  - The stem says "office in Great Britain".
  - The 25% adjustment goes up for employer failures and down for employee failures (Read, the Code's foreword).
  - ELR1-06's rationale says "can be treated as".
  - The BLS 2025 figures, the Directive (EU) 2025/2450 date and content, and the NLRB voluntary-recognition bar were each confirmed on re-opening.
  - Titles of elr1-2 and elr1-4 are shortened.
  - Keys of ELR1-01 and -08 are paraphrased.
- **wpi1:**
  - wpi1-1 names both prongs of the EEOC defense, so WPI1-03's option B clearly fails.
  - WPI1-07's option A is now clearly wrong (Acas: the investigator does not discuss sanctions).
  - Record retention is called the EEOC minimum (Inferred: other laws can require longer).
  - The federal-sector caveat is stated positively.
  - "Promptly" replaces "that day".
  - Keys of WPI1-07, -09 and -10 are paraphrased.

## Kept, with reasons
- **The Acas Code's geographic scope:** that the Code applies in Great Britain is tagged Inferred. The Code text that was opened does not state its scope. The rechecker agrees.
- **No private-sector retaliation share:** wpi1-4 gives none, because EEOC's Table E1a downloads only as a spreadsheet the fetch tool could not read.
- **Two rechecker doubts:**
  - Prosci's "immediate supervisor as the best intervention for resistance".
  - Acas's "within one month" for confirming an agreed change.
  
  Both were Read on the source pages by the drafting helper, and the checker had no web access.
- **The wpi1-1 coverage wording:** "non-employees it controls" follows EEOC's own wording ("non-employees over whom it has control").
- **Easy distractors:** some remain easy by elimination (ELR1-12, WPI1-10). Each still has one defensible answer.

Bare colliding acronyms: none outside source titles. "Not X but Y", "X rather than Y", "instead of", "in place of": none.

After the fixes, deck checks are clean:

| Deck | Lessons/questions/cards | Keys by letter (A/B/C/D) | Key strictly longest in |
|---|---|---|---|
| chm1 | 5/12/10 | 3/3/3/3 | 3 |
| elr1 | 5/12/10 | 3/3/3/3 | 2 |
| wpi1 | 4/10/8 | 3/2/3/2 | 2 |
| hyb1 | 4/10/8 | 3/2/3/2 | 2 |

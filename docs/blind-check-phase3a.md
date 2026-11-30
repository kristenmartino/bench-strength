# Blind check, Phase 3a (Talent lane: decks tac1, pfm1, lds1, mob1, eng1), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access. Two agents opened only `.scratch/blind3a/bn3_blind_a.md` (tac1, lds1, mob1) or `bn3_blind_b.md` (pfm1, eng1): lessons, questions with options and cards, built from the bank in `build/index.html`. A third answered the 16 questions changed after the fixes (`bn3_blind_re.md`).

## Result
- 56 of 56 answers equal the key (Measured against `.scratch/blind3a/key.json`). After the fixes, 16 of 16 changed questions equal the key (`key2.json`). The rechecker found LDS1-12's option D close to the key; its stem now asks for an outcome measure and D reads "any name on the slate, ready or not".

## Fixed
- **tac1:** TAC1-07 asks what CIPD's 2026 survey shows about measuring brand work (14% measure impact, 7% act on review sites); TAC1-02 names a specialist gap; TAC1-06's key names the figures; tac1-1 adds Bidwell's finding that external hires left more often; tac1-4 opens with the 7% who collect validity data and says the survey does not report how many interviews are structured; tac1-3 calls Talent Board's benchmark a global sample (only the 36% is U.S.); quality of hire described as an index each employer builds; one distractor rewritten without "in place of".
- **mob1:** MOB1-05 scoped to Bidwell's one U.S. investment bank; O*NET gives one headline count, Lightcast "about 34,000"; Deloitte's percentages kept with a note that the article does not state the base (they do not divide into 13); the Fortune 2017 AT&T figures re-checked word for word, Newman called an economic sociologist and quoted, two unconfirmed details removed.
- **pfm1:** PFM1-08 asks what the uncited SHRM India post recommends; PFM1-10 says the award can be raised (adjustment either way); PFM1-11 attributes the base-pay warning to the Wisconsin summary; pfm1-1 and pfm1-2 cite Ledford and Benson for frequent feedback and conversation quality, with the CEB report noted as having no method; the 8% figure's unit flagged as unstated; the 2011 SHRM poll called dated; cards name Great Britain, drop "Peter Principle", and attribute the 50% figure to the summary; keys of PFM1-07 paraphrased.
- **eng1:** ENG1-06 "about half of leavers"; eng1-3's pay advice softened to a judgment; "the opposite of burnout" dropped; ENG1C-03 adds "on Gallup's own items"; ENG1-04's wrong options get distinct explanations; keys of ENG1-02, -08, -09 paraphrased.
- **lds1:** Wikipedia replaced by ATD's Science of Learning post (Read) on 70-20-10's origin (CCL studies of 191 executives, 1988; the 1996 Career Architect split); Clardy (2018) stays Relayed; the dates named by source; Martin and Schmidt's CEB figures and the 2011 AMA survey carry their limits; Gallup's 9% carries its small samples; HR Magazine kept as expert opinion with its limits; LDS1-02 tests 70-20-10 as a planning prompt; LDS1-10 and -12 distractors made plausible; the slate cadence phrased as a suggestion.

## Kept, with reasons
- CIPD's 2026 Resourcing and talent planning figures came through a long PDF; the drafter flagged them for a spot-check against the PDF.
- The 2025 OPM Executive Core Qualifications are the current version (opened); they differ from the older widely known set.
- lds1j (HR Magazine, undated, no author) stays as the only opened source for practitioner critiques of the nine-box.

Bare colliding acronyms: none outside source titles. "Not X but Y", "X rather than Y", "instead of", "in place of": none.

After the fixes: deck checks clean (tac1 3/3/3/3 longest 3; pfm1 3/3/3/3 longest 3; lds1 3/3/3/3 longest 2; mob1 3/2/3/2 longest 2; eng1 3/2/3/2 longest 3); build cross-check JS = Python; Playwright 1,076 of 1,076 (Measured).

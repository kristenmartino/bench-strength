# Blind check, Phase 3b (Total rewards lane: decks pph1, peq1, inc1, ben1, eqp1; sim BNN-2), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access.
- Decks: two agents opened only `.scratch/blind3b/bn3b_blind_a.md` (pph1, inc1, ben1) or `bn3b_blind_b.md` (peq1, eqp1): lessons, questions with options and cards, built from the bank in `build/index.html`. A third answered the 17 questions changed after the fixes (`bn3b_blind_re.md`).
- Sim: one agent opened only `.scratch/blind3b/sim.md` (the briefing plus precise rules) and `merit.json`, wrote its own enumeration with exact fractions in /tmp, and reported the figures asked for (`sim-report.md`).

## Decks
- 54 of 54 answers equal the key (Measured against `.scratch/blind3b/key.json`). After the fixes, 17 of 17 changed questions equal the key (`key2.json`). No question had a second defensible option.
- **pph1:** PPH1-04 asks which method the ILO guide calls most suitable for pay equity (analytical point-factor); PPH1-11 names the GitLab handbook; retrieval dates on undated handbook and university pages; BLS data called about a year old when published; job evaluation and the GitLab location factor described positively; the four philosophy questions numbered; PPH1C-05 marked as the USC structure.
- **inc1:** INC1-03's key states the Radford pattern exactly; inc1-3 adds Pub 15-B's meaningful-presentation condition and INC1-08 uses a $250 watch; the $69,000 limit labelled 2024; GAO's 1981 figures called no benchmark today; Kuvaas called a 2016 study; INC1C-03 notes no survey year.
- **ben1:** BEN1-08's plan set up in 2019 (exempt from SECURE 2.0's escalation rule); ben1-3 now cites the final rule itself (Treasury and IRS, TD 10061, Federal Register public inspection copy for Nov 18, 2026; Read) for the default range and exemptions, and the trade-press source is dropped; KFF's 37% stated on its base; the access sentence stated positively.
- **peq1:** PEQ1-10 "at least 5%"; Directive 2023/970 article numbers and Article 7's wording added from EUR-Lex; the merit carve-out drawback taught (Inferred); privilege wording softened; the residual and Title VII coverage stated positively; the 10% significance level explained; GOV.UK's spring 2027 line quoted with the page's date; CIPD figures labelled UK; keys of PEQ1-04, -07, -09 paraphrased.
- **eqp1:** both HR Policy Association figures confirmed on re-opening (more than 93% and about 93%); "generally" added to the ISO tax sentence; ISS's burn-rate method quoted from its FAQ (about the 86th percentile of three-year burn rates in the GICS group; the checker's recollection did not hold) and the 2023 values confirmed as value-adjusted; overhang's definition stated; Corvane's private-stage questions set years before its IPO; EQP1-08's stem made neutral; keys of EQP1-04, -07, -10 paraphrased.

## Sim BNN-2
- The checker's own enumeration matched every figure (Measured): 15,552 plans, 7,668 within budget; the across-the-board plan spends exactly $1,380,000 for a total of $7,234,400; the best plan unique (merit 6/4/1/0, 24 promotions, full adjustment; raises $1,281,200; total $5,092,400); same merit for all 32.4; below-market high performers capped at 3% 71.8; no promotions 93.7; no adjustment 95.6; the next solid-performer step $161,200 over budget; the unconstrained best spends $1,801,200.
- Wording fixed after its notes: the briefing says the budget covers merit, promotion raises and the adjustment; promotions go to the below-market high performers, who are enough for every option; plans that cost more than the across-the-board plan score below 0; lesson 3 names the group capped. The build now asserts the promotion pool is large enough.

## Kept, with reasons
- Several keys still share a distinctive word with their lesson (INC1-03, EQP1-10); the rechecker found one defensible answer in each.
- California's pay transparency law is not in peq1-4: its pages would not open.

Bare colliding acronyms: none outside source titles. "Not X but Y", "X rather than Y", "instead of", "in place of": none.

After the fixes: deck checks clean (pph1 3/3/3/3 longest 0; peq1 3/3/3/3 longest 2; inc1 3/2/3/2 longest 3; ben1 3/2/2/3 longest 2; eqp1 3/2/3/2 longest 1); build cross-check JS = Python on every within-budget plan; Playwright 1,461 of 1,461 (Measured), run before a final one-line stem edit to EQP1-08 (deck check clean after it).

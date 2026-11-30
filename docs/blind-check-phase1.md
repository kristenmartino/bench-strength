# Blind check, Phase 1 (decks hom1 and ogd1; sim BNN-1), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access.
- Decks: one opened only `.scratch/blind1/decks.md` (lessons, questions with options, cards, built from the bank in `build/index.html`), answered all 24 questions and flagged wording and facts. A second agent answered the 8 questions changed after the fixes, from the rebuilt lessons.
- Sim: one opened only `.scratch/blind1/sim.md` (the briefing plus precise rules) and `workforce.json`, wrote its own enumeration with exact fractions in /tmp, and reported the figures asked for.

## Decks
- 24 of 24 answers equal the key (Measured: compared against `.scratch/blind1/key.json`). After the fixes, 8 of 8 changed questions equal the key (`key2.json`).
- Fixed in hom1:
  - HOM1-04 used a bank-detail change, which is fraud-sensitive and defensible at tier 1; it now asks about downloading a pay slip, and lesson 2 names typical tier 0 tasks and the fraud routing for bank details (Inferred).
  - HOM1-05 no longer credits the help-desk fix to the Cabinet Office (it rests on an Inferred paragraph); HOM1-06's stem no longer repeats the keyed option's words.
  - Boroughs's 77% is now called a self-reported rating by users in 40 organizations (lesson 1, HOM1-03).
  - Lesson 3: the SHRM 1.7 (2022) and Bloomberg BNA 1.4 (2017) are marked as different samples and years; the closing sentence that defined quality by absence is replaced; ADP's turnover thresholds stay in the article's own unit (per 200 employees), so no arithmetic sits outside `math/`; HOM1C-05 adds that the range varies by industry and size.
  - HOM1-07 spells out Chief Financial Officer; HOM1-08's why notes the Bloomberg BNA figures are Relayed through HR Dive; lesson 1's Ulrich sentence and lesson 5's shared-services sentence are rewritten as plain statements; US spelling throughout.
- Fixed in ogd1:
  - OGD1-07 gave the answer away and the archetype ranges overlap at 15; it is a new case (a payroll operations manager), and lesson 3 states McKinsey's ranges as written, the shared boundary and each archetype's time to work alone.
  - OGD1-02, OGD1-09 and OGD1-12 no longer echo the keyed option's wording; OGD1-12's wrong options are stronger.
  - The Star Model's 1960s date is credited to Galbraith's own page; Peters's matrix problems are dated as his 1979 observations; the self-report caution sits next to McKinsey's 86%, and the 2010 survey is called old.
  - The Atlassian sentence is a plain statement; "more people a voice and fewer people a vote" is a credited quote; "no single number fits" appears once; Chief Executive Officer spelled out.
- Kept, with reasons:
  - ogd1-1 rests partly on Umbrex's secondary summary of the Star Model (Read); Galbraith's own PDF would not open.
  - OGD1-12's option C (monthly span, layer and attrition reports) is close to rule 9's tracking; D stays the only answer with measures set with the goals. Noted for Kristen's review.

## Sim BNN-1
- The checker's own enumeration matched every figure (Measured): 124,416 plans; doing nothing $33,136,640 and 95.4 FTE-quarters short; the best plan unique (hires 18/0/0/0, contractors 0/8/0/16, automation from quarter 1, upskilling on; spend $25,515,680, shortfall $36,960, total $25,552,640); scores no hires in quarter 1 91.2, hire 12 a quarter 44.5, no contractors 86.2, no hires 75.9, 16 contractors every quarter 19.0, no automation 91.0, automation from quarter 2 90.5, no upskilling 90.5; each restricted best unique.
- Wording fixed after its notes: the briefing now says attrition applies to fully productive employees at the end of each quarter (people still ramping do not leave), defines doing nothing (no hires, no contractors, no programs), and says the upskilling pay rise is paid from the quarter the capacity starts.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: deck checks clean (hom1 keys 3/3/3/3, longest 2; ogd1 3/3/3/3, longest 2); build cross-check JS = Python on every plan; Playwright passing (count in the status doc).

## Review fixes (Kristen's "fix items for review", Nov 30)
- hom1-3, HOM1-08, HOM1C-06: the Bloomberg BNA figures now cite Bloomberg BNA's own release of Jul 17, 2017 (opened Nov 30; Read): median 1.4 HR FTE per 100 workers served, $2,966 per employee under 250 employees and $594 at 2,500 or more, nearly 700 respondents. HR Dive is no longer cited; the release confirms 1.4 is a median.
- hom1-2: the Cabinet Office tier shares now sit beside a second estimate, HR Exchange Network (updated 2021, opened Nov 30; Read): tier 0 around 60–75% of the time, 80–90% at some employers, with no survey behind it. The lesson calls both estimates and says to measure your own mix.
- ogd1-1: Umbrex is no longer cited. Galbraith's firm page (Read) stays; strategy addressed first, lateral processes and the pointer to Designing Dynamic Organizations (2002) come from Galbraith's own essay, seen only in search excerpts of copies, so they are tagged Relayed (the essay at the firm's address would not open). The 1973 date and the friction claim, which only Umbrex gave, are gone.
- OGD1-12: option C is now "a count of spans and layers before the change and a year after it". A blind recheck chose D and found no other defensible option (Measured).
- Deck checks clean (hom1 3/3/3/3, longest 2; ogd1 3/3/3/3, longest 2); Playwright 316 of 316 (Measured).

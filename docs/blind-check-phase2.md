# Blind check, Phase 2 (decks wfp1, hbc1, bcc1, prk1, mar1, chr1), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access. Two agents opened only `.scratch/blind2/bn2_blind_a.md` (wfp1, hbc1, chr1) or `bn2_blind_b.md` (bcc1, prk1, mar1): lessons, questions with options and cards, built from the bank in `build/index.html`. A third agent answered the 22 questions changed after the fixes, from the rebuilt lessons (`bn2_blind_re.md`).

## Result
- 66 of 66 answers equal the key (Measured against `.scratch/blind2/key.json`). After the fixes, 22 of 22 changed questions equal the key (`key2.json`). No question had a second defensible option.

## Fixed
- **wfp1:** WFP1-10's stem no longer claims a ranking the source does not give (46% put legacy mindsets in their top three); WFP1-01 is tied to the NSW framework's first stage, now cited in the lesson; NSW's "over 70% of the gap" is called one agency's example; the NSW (once a year) and Cabinet Office (twice a year) review minimums are called floors from two bodies; WFP1-06 option C drops its negative construction; keys of WFP1-02, -04, -05 paraphrased.
- **hbc1:** HBC1-04 asks which national trend in the Employment Cost Index could explain a cost rise; hbc1-3 states plainly that business as usual carries its own costs, benefits and risks (HM Treasury); hbc1-1 defines "per FTE", warns that SHRM's 2022-to-2025 jumps may reflect an unweighted member sample or a method change, and notes that hom1's 1.7 per 100 comes from a different SHRM product; McKinsey's revenue-per-employee figure is tagged Relayed and called an association; EBITDA spelled out; ISO 30414:2025 now cites the ISO TC 260 committee page (Read); keys of HBC1-03 and -10 paraphrased.
- **chr1:** the 6.25-year tenure figure (arithmetic in text) is removed; CHR1-04's option C is now plainly contradicted by the lesson's 13%; Russell Reynolds's 16 of 21 carries its small sample, and the first-year sequence is offered as one possible order; Heidrick's "up 53%" is stated as the page gives it (about 15% of 937 HR heads in 2021, 23% of 914 in 2025); CHR1-07's key paraphrased; CEO and CFO spelled out at first use.
- **bcc1:** NYSE 303A.05 sentence reworded; committee independence stated as the board's determination; Nasdaq's smaller-reporting-company rules spelled out; the adviser rule stated positively; "replacing the Summary Compensation Table"; "an advisory ('of counsel') role"; ISO 30414 called voluntary (Inferred) with its metric counts attributed to the committee page; keys of BCC1-03, -06, -10, -12 paraphrased.
- **prk1:** PRK1-02's option A made plainly insufficient; prk1-3 teaches sizing back-pay exposure with counsel (Inferred), which PRK1-07 tests; the EEOC fiscal 2018 retaliation share is labelled historical (the FY 2025 basis table would not open); OSHA's 8- and 24-hour reporting deadlines are called federal rules that state plans can vary (Inferred); key of PRK1-03 paraphrased.
- **mar1:** cards carry the McKinsey caveat (surveys not named), WTW's sample (159 respondents, Sep to Nov 2023) and WARN's single-site and 30-day tests; mar1-3's harmonization rule stated positively; mar1-4 quotes Acas's 180 days from 6 April 2026 and notes the same page still gives 90 in another section (confirm with counsel); keys of MAR1-02 and -07 paraphrased.

## Kept, with reasons
- bcc1-3 cites the SEC's executive pay disclosure proposal of Nov 13, 2026 (fact sheet opened; Read) and labels it a proposal.
- Several keys still share a distinctive word with their lesson (HBC1-04 "benefits", BCC1-12 "one in four"); the rechecker found one defensible answer in each.

Bare colliding acronyms: none outside source titles. "Not X but Y", "X rather than Y", "instead of", "in place of": none.

After the fixes: deck checks clean (wfp1 3/3/3/3 longest 0; hbc1 3/2/3/2 longest 3; bcc1 3/3/3/3 longest 2; prk1 3/3/2/2 longest 3; mar1 3/3/3/3 longest 3; chr1 3/2/3/2 longest 3); build cross-check JS = Python; Playwright 724 of 724 (Measured).

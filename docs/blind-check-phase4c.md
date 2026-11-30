# Blind check, Phase 4c (Craft packets BN-1..5, role-plays BNL-1..4), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access, opening only built copies in `/tmp/bn4c/`.
- **First pass:** all five packets as built (`build/craft/*.md`), their stage checklists and the four role-plays.
  - For each packet, the checker worked the task from the materials before reading the key.
  - It recomputed every figure and looked for the planted flaws.
- **Second pass:** after the fixes, BN-2, BN-4, BN-5 and the role-plays, recomputed again.

## Result
- The first pass found both planted flaws in all five packets (Measured, from its report). Every figure in the keys and model answers recomputed.
- The second pass found no arithmetic disagreement in BN-2, BN-4, BN-5 or the role-plays. BN-2 and BN-4 were rerun in Python.

## Fixes after the first pass
- **BN-1:**
  - The benchmark note (SHRM 1.7 and ADP's 1.5 to 4.5 per 100, from hom1-3) is now in the packet.
  - The corrected budget is labelled HR budget per employee, with the HR information system team's cost in IT.
  - Stage 3 credits any quick win the packet supports.
- **BN-2:**
  - Redeployment is priced in full: plan C gives up the support team's planned saving, $2,925,000 in the year.
  - The board's conditions are now in the packet: 880 output in quarter 4; 880 permanent engineers; at most 60 hires a quarter; at most 20 contract engineers.
  - B fails the contractor limit. C is the model plan. D also qualifies at lower cost, with no contract places to spare. Stage 3 credits any plan that meets the conditions with the arithmetic shown.
  - The 15% attrition test is in the packet, and the trigger names the contractor limit.
  - 31.1% is labelled as next year's year-end run rate.
- **BN-3:**
  - The equity line is stated on base pay (0.20%), with the full cost including on-costs (0.24%) shown.
  - Counsel's note in the packet carries the EU directive's threshold, first-report date and 5% line.
  - The key says a fix now cannot change the first report: remedy within six months of it, or record an objective reason.
  - Adjustments use pay below predicted pay for the role, applied without regard to sex or race.
- **BN-4:**
  - The notice comparison covers wave 1 only: $696,500 of savings against about $686,959 of back pay. The loaded-cost and calendar-day bases are labelled as assumptions.
  - The key names the delays its own steps cause for Reading, the manager layer and Munich, and credits re-timing shown with arithmetic.
  - The 45-day and 7-day periods apply to every U.S. employee aged 40 and over in the program.
  - The managers are placed at U.S. sites.
  - The CEO's 115 roles is part of the planted double count, corrected to 110.
- **BN-5:**
  - The payout curves (0%, 100%, 200%) are in the packet, and the key gives the proposal's own range beside the recommended design's.
  - The consultant point reads as other services to management worth 70% of its Corvane fees. It is not labelled as Nasdaq's fee-share factor.
  - A reference note cites bcc1-2 for the peer-group size range.
  - The note to the chair names the bonus-goal disclosure.
- **Role-plays:**
  - BNL-1:
    - The brief allows the offers the walkaway needs.
    - The attrition data comes from the people leader's own team.
    - The rubric keeps word on Tom out of what Priya is told.
  - BNL-2:
    - The persona mentions the staff-meeting plan when asked.
    - Rubric 2 reads "agrees to clear".
  - BNL-3:
    - The seat pay is in the brief, and the premium seats replace the contract's overnight cover.
    - The permanent rota needs the council's agreement, on local counsel's advice. No Dutch law is asserted.
  - BNL-4:
    - The base cap is $240,000, between the two directors.
    - The caps are stated as hard caps.
    - The candidate reveals forfeited equity only when asked.
- **Stage FACTS lines** now read "traces to the packet or the lessons, or is labelled an assumption".

## For Kristen's review
- **Invented packet inputs:**
  - BN-1's routine-query share.
  - BN-2's half-output rule and 1.3 loaded multiple.
  - BN-4's loaded-cost proxy for WARN back pay.
  - BNL-2's counsel list of reasons.
- **BN-2:** plan D is cheaper than the model plan C. C is chosen for its spare contract places; she may prefer D as the model.
- **BN-3:** the Dublin dates apply once Ireland's transposing law applies. Irish transposition was not checked.
- **BNL-3:** a euro-paid site is shown in dollars, because the number formats print dollars only.
- **"Study material and not legal advice":** this wording is kept, as in the other apps. The checker read it as a contrast; it is the required disclaimer.

Bare colliding acronyms: none (build check and checker).

After the fixes:
- The build is clean, and the JS and Python numbers agree for groups bn1..bn5 and bl1..bl4 (Measured on every build).
- Playwright passed 1,857 of 1,857 (Measured), rerun after the last wording edits.

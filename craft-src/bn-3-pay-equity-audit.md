# A pay equity audit and remediation plan

Corvane Software (fictional) sells business software from its U.S. headquarters, with offices in the UK and the EU, a sales force, engineering teams and a support center. You are its Chief Human Resources Officer. A vendor finished a pay equity analysis of salaried staff last month, and your compensation team has written a summary and a remediation proposal. The compensation committee chair wants your plan before the committee's next meeting. Figures, companies and people are invented. This packet is study material; it is not legal advice.

## Packet

### Staff in scope

| Measure | Amount |
|---|---|
| Salaried staff in the U.S., the UK and the EU | {{bn3.inScope}} |
| Men | {{bn3.men}} |
| Women | {{bn3.women}} |
| Average base pay, men | {{bn3.avgMen|$}} |
| Average base pay, women | {{bn3.avgWomen|$}} |
| Staff at level 5 and above | {{bn3.senior}} |
| Women at level 5 and above | {{bn3.seniorWomen}} |

### How the analysis was set up

- The compensation team hired the vendor in the spring. The engagement letter states the purpose as "support our sustainability goals and employer brand". Corvane's General Counsel was told about the work last month, after the vendor delivered its results.
- The vendor ran one regression of base pay on sex, race and ethnicity (U.S. staff only), job level, job family, location, tenure and last performance rating. Each person has one predicted pay.
- Results: the adjusted gap between women and men is {{bn3.adjGap|%1}}, statistically significant at the {{bn3.sigLevel|%0}} level. Run without job level, the adjusted gap is {{bn3.adjNoLevel|%1}}.
- Predicted pay is the model's pay for the person's role, job level, location, tenure and rating, with sex and race set aside. Any adjustment moves a person up to predicted pay for the role and is applied the same way whatever the person's sex or race.
- The vendor then listed everyone below predicted pay whom the compensation team could not explain with a reason from a list the General Counsel approved last week.

### The flagged lists

| List | Employees | Total gap to predicted pay |
|---|---|---|
| Women below predicted pay | {{bn3.gN}} | {{bn3.gGap|$}} |
| U.S. employees of color below predicted pay | {{bn3.rN}} | {{bn3.rGap|$}} |
| Of these, women of color who appear on both lists | {{bn3.both}} | {{bn3.bothGap|$}} |

- Of the {{bn3.gN}} women flagged, {{bn3.offerN}} joined in the last three years with starting pay below the midpoint of their range.
- Finance says benefits and employer taxes that move with base pay add {{bn3.onCost|%0}} to every dollar of base.

### The compensation team's summary

> {{bn3.draftCount}} employees are flagged. Moving each to predicted pay costs {{bn3.draftCost|$}} a year. The adjusted gap is only {{bn3.adjGap|%1}}, so our pay is fair once level and role are taken into account. We propose to fund the fixes from next year's merit pool of {{bn3.meritRate|%1}} of base payroll and make them in the merit cycle, {{bn3.meritMonths}} months from now.

### Other requests on your desk

- The VP of Engineering: "{{bn3.premiumN}} men in the backend group get a {{bn3.premium|$}} hot-skills premium. Cut it and the gap closes without new money."
- The VP of Communications: "Our sustainability report goes out next month. Let's publish the {{bn3.adjGap|%1}} adjusted gap and say we ran a full pay equity analysis."
- Corvane's Dublin entity employs {{bn3.dublin}} workers. In one Dublin category, engineers at level 3, the average gap between women and men is {{bn3.dublinGap|%1}}. Nobody has written down a reason for it.

### Note from Corvane's Irish counsel

> Under Directive (EU) 2023/970, an employer with {{bn3.euMin}} or more workers reports its gender pay gap first by 7 June 2027, covering pay in 2026, and then every year. If the average gap between women and men in any category of workers is at least {{bn3.trigger|%0}}, the employer has not justified it with objective, gender-neutral criteria, and it is not remedied within six months of the report, a joint pay assessment with workers' representatives follows. Irish law transposing the Directive sets the local detail; we will confirm it.

### Task

Hand back four stages.

1. Check the analysis and the flagged list: how many people need review, what the gaps show, and where the gap starts.
2. Cost the remediation, choose how to fund it and when to pay it, and answer the VP of Engineering.
3. Set out how you protect the analysis, what Corvane reports in the EU, and who hears what, including the VP of Communications.
4. Write the note to the compensation committee chair, three sentences or fewer.

Planted: a flagged count and cost that count the women of color on both lists twice, and a cost that leaves out benefits and employer taxes.

## Key

### Flagged list

- People: {{bn3.gN}} + {{bn3.rN}} − {{bn3.both}} = {{bn3.unique}} employees, {{bn3.uniqueShare|%1}} of the {{bn3.inScope}} in scope. The summary's {{bn3.draftCount}} counts the {{bn3.both}} women of color twice. There is one model and one predicted pay per person, so each person has one gap.
- Raw gap: ({{bn3.avgMen|$}} − {{bn3.avgWomen|$}}) ÷ {{bn3.avgMen|$}} = {{bn3.rawGap|%1}}, against the adjusted {{bn3.adjGap|%1}}. Report both side by side.
- Without job level the adjusted gap is {{bn3.adjNoLevel|%1}}, so level carries {{bn3.adjNoLevel|%1}} − {{bn3.adjGap|%1}} = {{bn3.levelPts|1}} percentage points. If level was set with bias, controlling for it hides that part. The summary's "fair once level and role are taken into account" assumes level placement is fair, which the data does not show.
- Women are {{bn3.women}} ÷ {{bn3.inScope}} = {{bn3.womenShare|%0}} of staff in scope and {{bn3.seniorWomen}} ÷ {{bn3.senior}} = {{bn3.seniorWomenShare|%0}} of level 5 and above. Who reaches each level is the question to check next.
- Starting offers: {{bn3.offerN}} of the {{bn3.gN}} women flagged, {{bn3.offerShare|%0}}, joined in the last three years below midpoint. Offers look like one place the gap starts; that is an association to check with offer data.

### Remediation cost

- Base adjustments: {{bn3.gGap|$}} + {{bn3.rGap|$}} − {{bn3.bothGap|$}} = {{bn3.uniqueGap|$}}, about {{bn3.avgAdj|$}} a person.
- With on-costs: {{bn3.uniqueGap|$}} × (1 + {{bn3.onCost|%0}}) = {{bn3.trueCost|$}} a year, against the summary's {{bn3.draftCost|$}}.
- The two errors push in opposite directions: the double count adds {{bn3.bothGap|$}} and the missing on-costs take more away. The true cost is {{bn3.costGap|$}} above the draft, so a total near the draft does not mean the draft was right.
- Base payroll in scope: {{bn3.men}} × {{bn3.avgMen|$}} + {{bn3.women}} × {{bn3.avgWomen|$}} = {{bn3.payroll|$}}. The base adjustments are {{bn3.equityShare|%2}} of it; the full annual cost with on-costs is {{bn3.trueShare|%2}}.
- Pools are kept on base pay, as merit is: the equity line holds the {{bn3.uniqueGap|$}} of base adjustments, {{bn3.equityShare|%2}} of base payroll, and the {{bn3.onCostAmt|$}} of on-costs follows in the benefits and payroll tax budgets, as it does for merit. A solver who sizes the line at the full {{bn3.trueCost|$}}, {{bn3.trueShare|%2}}, and says so is also right.
- Merit pool: {{bn3.meritRate|%1}} × {{bn3.payroll|$}} = {{bn3.pool|$}}. Carving the base adjustments out of it leaves ({{bn3.pool|$}} − {{bn3.uniqueGap|$}}) ÷ {{bn3.payroll|$}} = {{bn3.meritAfter|%1}} for everyone else, and the fixes take {{bn3.poolShare|%1}} of the pool.

### EU reporting

- The Dublin entity has {{bn3.dublin}} workers, at least {{bn3.euMin}}, so counsel's note puts it on a first report by 7 June 2027, covering pay in 2026, and then every year, subject to Irish law.
- The first report reflects 2026 pay, so a fix made now cannot change the {{bn3.dublinGap|%1}} it will show. The gap is above the {{bn3.trigger|%0}} line, so Corvane either justifies it with objective, gender-neutral criteria, written down now, or remedies it within six months of the report; otherwise a joint pay assessment with workers' representatives follows.

## Model answer

### Stage 1

- {{bn3.unique}} employees need individual review, {{bn3.uniqueShare|%1}} of those in scope; the summary's {{bn3.draftCount}} counts {{bn3.both}} women of color twice.
- The raw gap is {{bn3.rawGap|%1}} and the adjusted gap {{bn3.adjGap|%1}}. Both go in every report.
- Without job level the adjusted gap is {{bn3.adjNoLevel|%1}}: level carries {{bn3.levelPts|1}} percentage points. Women are {{bn3.womenShare|%0}} of staff and {{bn3.seniorWomenShare|%0}} of level 5 and above, so promotion and leveling decisions need their own review before anyone calls the pay fair.
- Starting offers: {{bn3.offerShare|%0}} of the women flagged started below midpoint in the last three years. Offer ranges and recruiter discretion go on the fix list.
- Ask the vendor for data errors on the flagged list (wrong titles, misaligned grades) before adjustments are final.

### Stage 2

- Annual cost: {{bn3.uniqueGap|$}} of base, {{bn3.trueCost|$}} with on-costs, against the summary's {{bn3.draftCost|$}}.
- Fund it as a separate equity line holding the {{bn3.uniqueGap|$}} of base, {{bn3.equityShare|%2}} of base payroll, with the {{bn3.onCostAmt|$}} of on-costs in the benefits and payroll tax budgets ({{bn3.trueShare|%2}} of payroll in all). A carve-out from merit would cut merit from {{bn3.meritRate|%1}} to {{bn3.meritAfter|%1}} for everyone else and hide the fixes inside merit.
- Pay now, off-cycle. Waiting {{bn3.meritMonths}} months leaves known gaps in place; if the committee prefers the merit cycle, record the reason and the date.
- Review each of the {{bn3.unique}} people with HR business partners against the counsel-approved list before any change. Each adjustment moves the person to predicted pay for the role, applied the same way whatever their sex or race.
- No to the VP of Engineering: the Equal Pay Act bars closing a gap by reducing anyone's wage. Cutting the {{bn3.premium|$}} premium for {{bn3.premiumN}} men is that.

### Stage 3

- Privilege: the study was bought for a business purpose and counsel came in after the results, so treat it as likely not privileged; protections do not apply retroactively. For the next analysis, counsel engages the analysts with a letter that states the legal purpose, names a small trained team and limits access.
- Publishing: no to publishing the analysis or describing it as a business exercise. Counsel approves a separate summary for the sustainability report.
- Employees: each adjusted employee hears directly from their manager; managers get a short script and a route for questions.

### EU reporting

- Dublin, {{bn3.dublin}} workers: first report by 7 June 2027, covering 2026 pay, then every year, subject to Irish law and local counsel.
- The {{bn3.dublinGap|%1}} category gap is above {{bn3.trigger|%0}} and will appear in that first report. Write down any objective, gender-neutral reason now; where there is none, budget the fix so the gap is remedied within six months of the report, which avoids a joint pay assessment.

### Stage 4

- "Our adjusted pay gap between women and men is {{bn3.adjGap|%1}} ({{bn3.rawGap|%1}} raw), and {{bn3.unique}} employees will be reviewed and moved to predicted pay at an annual cost of {{bn3.trueCost|$}}, funded from a separate equity line and paid now. The gap starts in starting offers and in who reaches level 5 and above, and I will bring fixes to both. The analysis stays with counsel; the public report will carry only a counsel-approved summary."

## Grading notes

- A strong hand-back counts each flagged person once and adds on-costs before it argues about funding.
- It reports the raw and adjusted gaps together and sees that job level may carry part of the gap.
- It funds the fixes where they stay visible and refuses to close the gap by cutting anyone's pay.
- It treats privilege as doubtful, keeps the analysis out of the sustainability report and plans the Dublin report and its category gap.
- The note gives the gap, the cost and funding, the root causes and what will be published, in three sentences.

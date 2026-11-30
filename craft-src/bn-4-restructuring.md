# A restructuring with a reduction in force

Corvane Software (fictional) sells business software from its U.S. headquarters, with offices in the UK and the EU, a sales force, engineering teams and a support center in Omaha. You are its Chief Human Resources Officer. The CEO and the Chief Financial Officer have agreed a restructuring to cut costs: consolidate the Omaha support center into the other support sites, remove a layer of support managers, and shrink teams in Reading and Munich. The plan reaches you two weeks before the CEO wants to announce it. Figures, companies and people are invented. This packet is study material; it is not legal advice.

## Packet

### The Omaha support center

| Measure | Amount |
|---|---|
| Full-time staff | {{bn4.ft}} |
| Part-time staff (under {{bn4.ptHours}} hours a week) | {{bn4.pt}} |
| Wave 1: support agents | {{bn4.w1Agents}} |
| Wave 1: support managers | {{bn4.omMgr}} |
| Wave 2, {{bn4.waveGap}} days after wave 1: support agents | {{bn4.w2}} |

- Both waves are steps in the same consolidation. Everyone affected works full time and has worked at Omaha for more than a year.

### The support manager layer

Corvane has {{bn4.mPool}} support managers across its three U.S. support sites. The plan removes {{bn4.layer}} of these roles: {{bn4.omMgr}} in Omaha and {{bn4.layerOther}} at the two other U.S. sites. It moves team leads to report to support directors. The support directors ranked their managers; the ranking has no written scores.

| Age band | Managers in the pool | Roles removed |
|---|---|---|
| 40 and over | {{bn4.oPool}} | {{bn4.oCut}} |
| Under 40 | {{bn4.yPool}} | {{bn4.yCut}} |

### Reading and Munich

- Reading, UK: {{bn4.ukN}} sales operations roles go. No union is recognized; there are no elected employee representatives yet.
- Munich: {{bn4.muN}} services roles go. The Munich office has a works council. Local counsel expects consultation to run until month {{bn4.mMu}}.

### The business case from finance

| Line | Roles | Annual loaded cost per role | Annual savings | Savings start |
|---|---|---|---|---|
| Omaha wave 1 | {{bn4.w1}} | {{bn4.agentCost|$}} an agent, {{bn4.mgrCost|$}} a manager | {{bn4.w1Cost|$}} | Month {{bn4.dW1}} |
| Omaha wave 2 | {{bn4.w2}} | {{bn4.agentCost|$}} | {{bn4.w2Cost|$}} | Month {{bn4.mW2}} |
| Remove the support manager layer | {{bn4.layer}} | {{bn4.mgrCost|$}} | {{bn4.layerCost|$}} | Month {{bn4.mLayer}} |
| Reading sales operations | {{bn4.ukN}} | {{bn4.ukCost|$}} | {{bn4.ukTotal|$}} | Month {{bn4.mUk}} |
| Munich services | {{bn4.muN}} | {{bn4.muCost|$}} | {{bn4.muTotal|$}} | Month {{bn4.mMu}} |
| Total | {{bn4.draftRoles}} | | {{bn4.draftRun|$}} | |

- Savings start at the start of the month shown: month {{bn4.dW1}} gives {{bn4.moDW1}} months of savings in year one.
- Year-one savings: {{bn4.draftY1|$}}. One-time costs, severance and outplacement at {{bn4.perRole|$}} per departing employee: {{bn4.draftRoles}} × {{bn4.perRole|$}} = {{bn4.draftOneTime|$}}. Year-one net savings: {{bn4.draftNet|$}}.

### The notice note from the VP of Support Operations

> Wave 1 is {{bn4.w1}} roles, under WARN's {{bn4.warnMin}}. Wave 2 is {{bn4.w2}} roles, {{bn4.waveGap}} days later, also under. Neither wave needs notice, so wave 1 leaves on the first day of month {{bn4.dW1}}.

### The CEO's announcement plan

> On the first Monday of month {{bn4.dW1}} I will tell all staff on one call that we are eliminating {{bn4.draftRoles}} roles in Omaha, Reading, Munich and support management. Managers meet their people straight after the call.

### Task

Hand back four stages.

1. Check the business case and the manager selection list.
2. Set out the notice and consultation each site needs, and correct the notice note.
3. Correct the year-one savings and rewrite the announcement plan, including the people who stay.
4. Write the note to the CEO, three sentences or fewer.

Planted: a business case that counts the Omaha managers twice (the CEO's call repeats its {{bn4.draftRoles}} roles), and a notice check that treats the two Omaha waves separately.

## Key

### Business case

- The {{bn4.omMgr}} Omaha managers sit in wave 1 and again in the layer line. Roles: {{bn4.draftRoles}} − {{bn4.omMgr}} = {{bn4.roles}}.
- Run-rate savings: {{bn4.draftRun|$}} − {{bn4.omMgr}} × {{bn4.mgrCost|$}} = {{bn4.draftRun|$}} − {{bn4.dbl|$}} = {{bn4.run|$}}.
- One-time costs: {{bn4.roles}} × {{bn4.perRole|$}} = {{bn4.oneTime|$}}.
- The CEO's call uses the draft's {{bn4.draftRoles}}; the corrected count is {{bn4.roles}}, and only the U.S. roles can be announced as decided.

### Selection rates

- Aged 40 and over: {{bn4.oCut}} ÷ {{bn4.oPool}} = {{bn4.oRate|%0}} of the pool selected. Under 40: {{bn4.yCut}} ÷ {{bn4.yPool}} = {{bn4.yRate|%0}}.
- Those aged 40 and over are {{bn4.oPoolShare|%0}} of the pool and {{bn4.oCutShare|%0}} of the roles removed.
- A gap this size, from a ranking with no written scores, needs an adverse impact review with counsel before any name is final. The fix is criteria agreed in advance, applied the same way to everyone in the pool, with written evidence for each score.

### Notice and consultation

- Omaha: the two waves come from one consolidation and fall within {{bn4.warnWindow}} days, so they count together: {{bn4.w1}} + {{bn4.w2}} = {{bn4.omN}}. That is at least {{bn4.warnMin}}, and {{bn4.omN}} ÷ {{bn4.ft}} = {{bn4.omShare|%1}} of full-time staff, above {{bn4.warnPct|%0}}. The {{bn4.pt}} part-time staff stay out of the count. It is a mass layoff under WARN: {{bn4.notice}} calendar days' written notice to each affected employee, the state dislocated worker unit and the local chief elected official. Check the state's own law for more.
- Notice served at the announcement in the first week of month {{bn4.dW1}} runs out early in month {{bn4.cW1}}, so wave 1 leaves with wave 2. This key counts wave 1 savings from the start of month {{bn4.cW1}}, a simplification of a few days.
- Reading: {{bn4.ukN}} roles is in the {{bn4.ukLo}} to {{bn4.ukHi}} band, so collective consultation with elected representatives starts at least {{bn4.ukDays}} days before the first dismissal, and form HR1 goes to the Redundancy Payments Service by the same deadline. Representatives must be elected first. No redundancy is decided before consultation.
- Munich: consult the works council before anything is final; local counsel sets the steps.
- Every U.S. employee aged 40 and over in the program who is asked to sign a release, Omaha agents and managers alike, gets {{bn4.waiverDays}} days to consider and {{bn4.revokeDays}} days to revoke, with written disclosure of the decisional unit, the eligibility factors, and the job titles and ages of those selected and not selected.

### Year-one savings

| Line | Annual savings | Months in year one | Year-one savings |
|---|---|---|---|
| Omaha wave 1, after notice | {{bn4.w1Cost|$}} | {{bn4.moCW1}} | {{bn4.w1Y1|$}} |
| Omaha wave 2 | {{bn4.w2Cost|$}} | {{bn4.moW2}} | {{bn4.w2Y1|$}} |
| Manager layer outside Omaha, {{bn4.layerOther}} roles | {{bn4.layerOtherCost|$}} | {{bn4.moLayer}} | {{bn4.layerY1|$}} |
| Reading | {{bn4.ukTotal|$}} | {{bn4.moUk}} | {{bn4.ukY1|$}} |
| Munich | {{bn4.muTotal|$}} | {{bn4.moMu}} | {{bn4.muY1|$}} |
| Total | {{bn4.run|$}} | | {{bn4.y1|$}} |

- This table changes only the two planted items: wave 1 moves to month {{bn4.cW1}} and the {{bn4.omMgr}} Omaha managers leave the layer line. It keeps finance's months for the other lines, though the key's own steps may delay them: Reading needs representatives elected and at least {{bn4.ukDays}} days of consultation before the first dismissal takes effect; the manager layer waits for scoring, counsel's review and the {{bn4.waiverDays}}- and {{bn4.revokeDays}}-day release periods; Munich waits for consultation and then notice. A solver who re-times these lines and shows the arithmetic gets full credit, and the year-one figure falls further.

- Year-one net: {{bn4.y1|$}} − {{bn4.oneTime|$}} = {{bn4.net|$}}, against the draft's {{bn4.draftNet|$}}.
- Skipping notice changes only wave 1, which would leave {{bn4.skipMonths}} months earlier: {{bn4.w1Cost|$}} × {{bn4.skipMonths}} ÷ {{bn4.monthsYear}} = {{bn4.skipGain|$}} more savings. WARN liability is back pay and benefits for up to {{bn4.notice}} days for each employee not given notice: for wave 1, about {{bn4.w1Cost|$}} × {{bn4.notice}} ÷ {{bn4.daysYear}} = {{bn4.warnLiab|$}}. Two assumptions: loaded cost stands in for pay and benefits, and the {{bn4.notice}} days are counted as calendar days of a {{bn4.daysYear}}-day year.
- The two figures are close, so the money does not decide it. Notice is the law, and skipping it adds the civil penalty for not notifying local government, the claims and the loss of trust among the people who stay. Give the notice.

## Model answer

### Stage 1

- The {{bn4.omMgr}} Omaha managers are counted twice. Corrected: {{bn4.roles}} roles, run-rate savings {{bn4.run|$}} (draft {{bn4.draftRun|$}}), one-time costs {{bn4.oneTime|$}}.
- Manager selection: {{bn4.oRate|%0}} of managers aged 40 and over selected against {{bn4.yRate|%0}} of those under 40, from an unscored ranking.
- Hold the manager list. Agree criteria in advance (performance, skills, record), score everyone in the pool with written evidence, and have counsel run an adverse impact review before names are final.

### Stage 2

- Omaha is one layoff of {{bn4.omN}}, {{bn4.omShare|%1}} of full-time staff: a WARN mass layoff. Give {{bn4.notice}} days' notice to employees, the state dislocated worker unit and the local chief elected official, and check state law. Wave 1 leaves in month {{bn4.cW1}}.
- Reading: arrange the election of representatives, consult at least {{bn4.ukDays}} days before the first dismissal, file HR1, and decide nothing before consultation.
- Munich: consult the works council first, with local counsel; plan for exits in month {{bn4.mMu}}.
- Every U.S. employee aged 40 and over in the program, agents and managers: {{bn4.waiverDays}} days to consider and {{bn4.revokeDays}} to revoke any release, with the decisional unit disclosure.
- Build the timeline backward from these dates in each country.

### Stage 3

- Year-one net savings are {{bn4.net|$}}, against the draft's {{bn4.draftNet|$}}; run-rate savings are {{bn4.run|$}}.
- Skipping notice for wave 1 gains {{bn4.skipGain|$}} and risks about {{bn4.warnLiab|$}} in back pay and benefits (loaded cost, calendar days, both assumptions). The money is close; the penalty, the claims and the trust it costs decide it. Give the notice.
- Reading, the manager layer and Munich may slip further once election, scoring, release periods and consultation are timed; re-time them when the dates are set.

### Communication plan

- One approved core message, with the corrected count of {{bn4.roles}} roles. In the U.S., affected people hear first, in person, from managers briefed the day before with a script and likely questions; then the all-staff call.
- On the call, Reading and Munich roles are proposals under consultation. Saying they are eliminated could breach the consultation duties.
- Each message says what is decided, what is still open and when people hear more.
- The CEO sponsors the change in person and stays visible after the call.
- The people who stay: team meetings within a day, answers for managers on workload and reporting lines, and survey scores and regretted exits tracked for the next quarter.

### Stage 4

- "Corrected for {{bn4.omMgr}} managers counted twice and for the notice the law requires, the restructuring saves {{bn4.run|$}} a year and {{bn4.net|$}} net in year one, against {{bn4.draftNet|$}} in the draft. The two Omaha waves count as one layoff of {{bn4.omN}}, so Omaha needs {{bn4.notice}} days' notice, and Reading and Munich stay proposals until consultation ends, so the all-staff call cannot announce them as decided. I am holding the manager list for a scored selection and a counsel review before any name is final, and I will bring you the revised timeline this week."

## Grading notes

- A strong hand-back finds the managers counted twice and corrects the roles, the run-rate savings and the one-time costs.
- It adds the two Omaha waves, tests both WARN thresholds with full-time staff and gives the notice.
- It sees consultation in Reading and Munich comes before any decision and rewrites the announcement to match.
- It reads the manager selection rates by age and holds the list for scored criteria and a counsel review.
- It plans for the people who stay and gives the CEO the corrected savings, the notice and the hold in three sentences.

# A workforce plan for the board

Corvane Software (fictional) sells business software from its U.S. headquarters, with offices in the UK and the EU, a sales force, engineering teams and a customer support center. Next year's business plan launches a new product for EU customers in quarter 4 and grows revenue {{bn2.revGrowth|%0}}. The board has asked whether Corvane will have the engineers to launch on time, and what they will cost. You are the Chief Human Resources Officer. Your workforce planning lead has drafted the engineering plan, and the board pack is due in two weeks. Figures, companies and people are invented.

## Packet

### Engineering today and next year

| Measure | Amount |
|---|---|
| Engineers at the start of next year | {{bn2.engStart}} |
| Engineers needed at full output in quarter 4, from the business plan (today's roadmap plus the EU product) | {{bn2.demand}} |
| Engineer attrition, last three years' average, share of starting headcount a year | {{bn2.attr|%0}} |
| Most hires the recruiting team can close in a quarter | {{bn2.recMax}} |
| Most contract engineers the staffing firm can supply, quarter 4 only | {{bn2.conMax}} |
| Attrition the head of engineering warns of if EU competitors keep hiring | {{bn2.attrHi|%0}} |
| Revenue this year | {{bn2.rev0|$}} |

- A new engineer produces half of a ramped engineer's output in the quarter they join and the quarter after, and full output from then on. The head of engineering confirms this from the last two years' onboarding data.
- Assume every leaver of the year has gone by quarter 4, and that hires start on the first day of their quarter.
- The board's conditions for any plan: {{bn2.demand}} engineers of output in quarter 4, and {{bn2.demand}} permanent engineers on payroll at year end, the headcount the budget carries. Contract engineers are for quarter 4 only and leave at year end.

### Costs

| Item | Amount |
|---|---|
| Average engineer base salary | {{bn2.base|$}} |
| Fully loaded cost as a multiple of base (benefits, payroll taxes, equity, equipment), the Chief Financial Officer's budget rate | {{bn2.loadF|x1}} |
| Recruiting cost per engineering hire (agency share, advertising, referral bonus) | {{bn2.recPerHire|$}} |
| Contract engineer, through a staffing firm, per quarter | {{bn2.conQ|$}} |
| A one-quarter course to move a support engineer into product engineering, per person | {{bn2.trainEach|$}} |

### What else is moving

- Customer support's self-service project, already funded, frees {{bn2.redeploy}} support engineers by the end of quarter 1, according to the head of support. Support plans to let them go at the end of quarter 1 unless another team takes them, and its budget books the saving from quarter 2: their loaded cost for the last {{bn2.forgoQ}} quarters of the year.
- Contract engineers work at full output from their first week, by the staffing firm's terms, and are released when hires ramp.
- After the course, a redeployed support engineer works at full output; the head of engineering has done this with smaller groups before.

### The draft plan

> Leavers next year: {{bn2.engStart}} × {{bn2.attr|%0}} = {{bn2.leavers}}. To reach {{bn2.demand}} we hire {{bn2.leavers}} + {{bn2.growth}} = {{bn2.hiresDraft}} engineers, {{bn2.perQ}} a quarter. Quarter 4 capacity: {{bn2.draftCap}} engineers, so the EU launch is covered.
>
> Cost: the {{bn2.growth}} added engineers cost {{bn2.growth}} × {{bn2.base|$}} = {{bn2.draftGrowthCost|$}} a year. Engineering people cost goes from {{bn2.share0Draft|%1}} of revenue this year to {{bn2.share1Draft|%1}} at next year's year-end run rate, so growth pays for itself.

### What the board chair asked

"Will we have the engineers for the EU launch? What will it cost, and what happens if attrition is worse than you think?"

### Task

Hand back four stages.

1. Check the draft plan's demand and supply, and say what quarter 4 capacity really is.
2. Check the cost and the people cost share, and correct them.
3. Compare ways to meet the board's conditions, test the plan at the attrition the head of engineering warns of, and choose one.
4. Write the note to the board, three sentences or fewer.

Planted: a capacity figure that counts every new hire at full output from day one, and a cost line priced at base salary against a budget built on fully loaded cost.

## Key

### Capacity

- Leavers: {{bn2.engStart}} × {{bn2.attr|%0}} = {{bn2.leavers}}, leaving {{bn2.stay}}. Hires: {{bn2.hiresDraft}}, {{bn2.perQ}} a quarter. Headcount at year end: {{bn2.yearEnd}}.
- Quarter 4 output: {{bn2.stay}} + {{bn2.q12}} hired in quarters 1 and 2 at full output + half of the {{bn2.q12}} hired in quarters 3 and 4 ({{bn2.q34half}}) = {{bn2.capA}}.
- Short {{bn2.demand}} − {{bn2.capA}} = {{bn2.gapA}} engineers of output in the launch quarter. The draft counts heads; the launch needs output.

### Cost

- Fully loaded cost per engineer: {{bn2.base|$}} × {{bn2.loadF|1}} = {{bn2.loaded|$}}.
- The {{bn2.growth}} added engineers cost {{bn2.growth}} × {{bn2.loaded|$}} = {{bn2.growthCost|$}} a year at run rate, {{bn2.missing|$}} more than the draft's {{bn2.draftGrowthCost|$}}.
- Engineering people cost on the Chief Financial Officer's definition: {{bn2.share0|%1}} of revenue this year ({{bn2.engStart}} × {{bn2.loaded|$}} ÷ {{bn2.rev0|$}}) and {{bn2.share1|%1}} at next year's year-end run rate ({{bn2.demand}} × {{bn2.loaded|$}} ÷ {{bn2.rev1|$}}), against the draft's {{bn2.share0Draft|%1}} and {{bn2.share1Draft|%1}}. The share still falls, because revenue grows faster than engineering headcount, but the draft's level would not match finance's budget.

### Scenarios

| | A: the draft | B: front-load and contract | C: redeploy, front-load and contract | D: redeploy, hire late and contract |
|---|---|---|---|---|
| Hires by quarter | {{bn2.perQ}}, {{bn2.perQ}}, {{bn2.perQ}}, {{bn2.perQ}} | {{bn2.recMax}}, {{bn2.recMax}}, {{bn2.hB3}}, 0 | {{bn2.recMax}}, {{bn2.recMax}}, {{bn2.hC3}}, 0 | {{bn2.hD1}}, {{bn2.hD2}}, {{bn2.hD3}}, {{bn2.hD4}} |
| Redeployed from support | 0 | 0 | {{bn2.redeploy}} | {{bn2.redeploy}} |
| Quarter 4 output before contractors | {{bn2.capA}} | {{bn2.capB0}} | {{bn2.capC0}} | {{bn2.capD0}} |
| Contract engineers in quarter 4 | 0 | {{bn2.conB}} | {{bn2.conC}} | {{bn2.conD}} |
| Quarter 4 output | {{bn2.capA}} | {{bn2.capBcon}} | {{bn2.capCcon}} | {{bn2.capDcon}} |
| Salary paid to this year's hires (hire-years × {{bn2.loaded|$}}) | {{bn2.salA|$}} | {{bn2.salB|$}} | {{bn2.salC|$}} | {{bn2.salD|$}} |
| Recruiting | {{bn2.recA|$}} | {{bn2.recB|$}} | {{bn2.recC|$}} | {{bn2.recD|$}} |
| Contractors | 0 | {{bn2.conCostB|$}} | {{bn2.conCostC|$}} | {{bn2.conCostD|$}} |
| Course | 0 | 0 | {{bn2.trainC|$}} | {{bn2.trainC|$}} |
| Support saving given up | 0 | 0 | {{bn2.forgo|$}} | {{bn2.forgo|$}} |
| In-year cost of the plan | {{bn2.totA|$}} | {{bn2.totB|$}} | {{bn2.totC|$}} | {{bn2.totD|$}} |
| Meets the board's conditions | No: output short | No: {{bn2.conBOver}} contractors over the firm's limit | Yes | Yes |

- Hire-years: {{bn2.hyA}} in A, {{bn2.hyB}} in B, {{bn2.hyC}} in C and {{bn2.hyD}} in D, counting a quarter 1 hire as a full year and a quarter 4 hire as a quarter. Hiring earlier pays salary earlier.
- Redeploying is priced in full: keeping the {{bn2.redeploy}} support engineers gives up support's booked saving, {{bn2.redeploy}} × {{bn2.loaded|$}} × {{bn2.forgoQ}} of 4 quarters = {{bn2.forgo|$}}. With that counted, C costs {{bn2.diffBC|$}} more in the year than B, and B breaks the staffing firm's limit. Severance for the {{bn2.redeploy}} support engineers, which the packet does not price, falls on A and B and is avoided by C and D.
- Every plan that meets the conditions ends the year with {{bn2.demand}} permanent engineers, so each adds {{bn2.growthCost|$}} a year at run rate against support's plan.
- D meets the conditions for {{bn2.diffCD|$}} less than C in the year, by moving hires into quarter 4 and using every contract place. It leaves no spare contract places and puts {{bn2.hD4}} engineers into next year at half output. Any plan that meets the conditions, with the arithmetic shown and its trade-offs named, is a sound answer; C is the model plan.
- C and D depend on the self-service project freeing the support engineers by the end of quarter 1. If it slips a quarter, they finish the course in quarter 3 and still count in quarter 4; if it slips two, the plan falls short. Name the head of support as owner of that date.

### Sensitivity

- At the {{bn2.attrHi|%0}} the head of engineering warns of, leavers rise to {{bn2.leaversHi}}, {{bn2.extraLeavers}} more; each point of attrition is {{bn2.perPoint}} engineers. Under the draft, quarter 4 output would fall to {{bn2.capAHi}}.
- Under C, replacing the {{bn2.extraLeavers}} extra leavers with quarter 3 hires ({{bn2.trigQ3}} that quarter, within the limit of {{bn2.recMax}}) adds only {{bn2.trigGain}} engineers of output in quarter 4, because they work at half output. The {{bn2.spareCon}} spare contract places add {{bn2.spareCon}} more, which leaves {{bn2.shortHi}} short.
- Trigger: if attrition is running at the higher rate at the half year, add the quarter 3 hires, book the spare contract places, and ask the staffing firm to lift its limit by {{bn2.shortHi}}; if it cannot, tell the board the launch quarter will be short and by how much.

## Model answer

### Stage 1

- Leavers {{bn2.leavers}}, hires {{bn2.hiresDraft}}, year-end headcount {{bn2.yearEnd}}: the draft's heads are right.
- Its output is wrong. Hires from quarters 3 and 4 work at half output in quarter 4, so output is {{bn2.capA}}, {{bn2.gapA}} short of the {{bn2.demand}} the launch needs.

### Stage 2

- The draft prices engineers at base salary. At finance's loaded rate of {{bn2.loadF|1}} times base an engineer costs {{bn2.loaded|$}}, and the {{bn2.growth}} added engineers cost {{bn2.growthCost|$}} a year, {{bn2.missing|$}} more than the draft says.
- Engineering people cost is {{bn2.share0|%1}} of revenue this year and {{bn2.share1|%1}} at next year's year-end run rate on finance's definition. The share still falls, but the board pack has to use the same definition as the budget.

### Stage 3

- Choose C. Redeploy the {{bn2.redeploy}} support engineers: they know the product, and Corvane avoids their severance. Hire {{bn2.recMax}} in each of quarters 1 and 2 and {{bn2.hC3}} in quarter 3, and bring in {{bn2.conC}} contract engineers for quarter 4.
- C meets both conditions at {{bn2.totC|$}} in the year, counting the {{bn2.forgo|$}} support saving it gives up, and adds {{bn2.growthCost|$}} a year at run rate. B costs {{bn2.diffBC|$}} less but needs {{bn2.conBOver}} more contract engineers than the firm can supply. D costs {{bn2.diffCD|$}} less than C but leaves no contract places for a bad attrition year; a learner who picks D and says so is also right.
- Risks: the support project's quarter 1 date (owner: head of support); recruiting at its limit for two quarters; contractors leaving with knowledge, so pair each with a permanent engineer.
- At {{bn2.attrHi|%0}} attrition, {{bn2.extraLeavers}} more engineers leave. Quarter 3 replacements and the {{bn2.spareCon}} spare contract places cover all but {{bn2.shortHi}}; set the half-year trigger, ask the staffing firm now whether it can supply more, and agree a contingency with the Chief Financial Officer.
- Agree the plan's figures and definitions with finance before the board pack goes, so the plan becomes the headcount and cost budget.

### Stage 4

- "The draft plan has the right headcount but counts new hires at full output from day one, so it would leave us {{bn2.gapA}} engineers short in the launch quarter, and it understates the added cost by {{bn2.missing|$}} a year. We recommend redeploying {{bn2.redeploy}} support engineers, front-loading hiring and using {{bn2.conC}} contract engineers in quarter 4, which covers the launch at {{bn2.totC|$}} this year, including the {{bn2.forgo|$}} support saving we give up, and adds {{bn2.growthCost|$}} a year at run rate. If attrition reaches {{bn2.attrHi|%0}}, quarter 3 hires and spare contract places still leave us {{bn2.shortHi}} engineers short, so a half-year trigger asks the staffing firm for more and brings the gap to you early."

## Grading notes

- A strong hand-back separates heads from output and applies the ramp before it accepts any capacity figure.
- It reprices the plan at fully loaded cost and uses the Chief Financial Officer's definition for the people cost share.
- It checks each plan against the board's conditions and the two limits, prices redeployment with the support saving given up, and compares in-year and run-rate costs.
- It tests the plan at the warned attrition rate, shows what quarter 3 hires can and cannot cover, and sets a trigger with an owner.
- The board note gives the gap, the choice, the cost and the risk in three sentences.

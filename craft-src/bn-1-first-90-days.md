# First 90 days as Chief Human Resources Officer

Corvane Software (fictional) sells business software from its U.S. headquarters, with offices in the UK and the EU, a sales force, engineering teams and a customer support center. It has about {{bn1.employees}} employees. You joined three weeks ago as its Chief Human Resources Officer, reporting to the CEO. Your HR business partners say they are drowning, the previous head of HR left a memo asking for more HR staff and a bigger budget, and nobody can say who would step into the roles the company depends on most. The CEO wants your 90-day plan. Figures, companies and people are invented. This packet is study material and not legal advice.

## Packet

### The HR team today

| Group | People |
|---|---|
| HR staff on Corvane's HR payroll (business partners, centers of excellence, HR operations) | {{bn1.hrStaff}} |
| Of whom HR business partners | {{bn1.hrbp}} |
| Contract recruiters, full time, paid through the HR vendor budget | {{bn1.contractRec}} |
| HR information system (HRIS) team, which sits in IT and works only on HR systems; its cost is in IT's budget | {{bn1.hrisTeam}} |

Payroll is outsourced. There is no employee help desk: employees email their business partner or the HR operations inbox, and nobody tracks what happens next.

### Benchmark note

From the lesson on HR ratios (hom1-3): SHRM's 2022 Human Capital Benchmark Report gives an average of {{bn1.bench|1}} HR staff per 100 employees, and an ADP Research Institute analysis of payroll data puts a sweet spot at {{bn1.adpLo|1}} to {{bn1.adpHi|1}} HR staff per 100. Both depend on industry, size and who counts as HR.

### The business partners' time

HR operations logged every query that reached a business partner for the last eight weeks.

| Measure | Amount |
|---|---|
| Hours a week each business partner works | {{bn1.hours}} |
| Share of business partner hours spent on routine queries (pay slips, leave balances, policy questions, address changes) | {{bn1.routinePct|%0}} |
| Share of those routine queries a self-service portal and a tier 1 service desk could resolve, HR operations' estimate from the log | {{bn1.resolvePct|%0}} |

### The memo from the previous head of HR

> Benchmark: SHRM reports {{bn1.bench|1}} HR staff per 100 employees. We have {{bn1.hrStaff}} HR staff for {{bn1.employees}} employees, {{bn1.memoRatio|2}} per 100, well below it. Reaching the benchmark takes {{bn1.memoAsk}} more HR staff at a loaded cost of {{bn1.loaded|$}} each, {{bn1.hireCost|$}} a year. The business partners need the help now.

The memo attaches this year's HR budget:

| Block | Line | Amount |
|---|---|---|
| People | HR team salaries, benefits and incentives ({{bn1.hrStaff}} × {{bn1.loaded|$}}) | {{bn1.bPeople|$}} |
| Programs | Learning | {{bn1.bLearn|$}} |
| Programs | Recognition | {{bn1.bRecog|$}} |
| Programs | Recruiting advertising and events | {{bn1.bAds|$}} |
| Programs | Recruiting agency fees | {{bn1.bAgency|$}} |
| Technology | HRIS licenses | {{bn1.bHris|$}} |
| Vendors | Outsourced payroll | {{bn1.bPayroll|$}} |
| Vendors | Benefits administration | {{bn1.bBenAdmin|$}} |
| Vendors | Recruiting agencies (one invoice line per agency) | {{bn1.bAgency|$}} |
| Vendors | Contract recruiters ({{bn1.contractRec}} × {{bn1.loaded|$}}) | {{bn1.bContract|$}} |
| Vendors | Consultants and outside counsel | {{bn1.bCounsel|$}} |
| Total | | {{bn1.budgetStated|$}} |

The memo's last line: "HR cost per employee is {{bn1.perEmpStated|$}}."

### A quote for a service desk

The HRIS vendor quotes a self-service portal with a knowledge base and case tracking at {{bn1.svcLic|$}} a year in licenses plus {{bn1.svcImpl|$}} to implement, once. HR operations says {{bn1.advisers}} tier 1 service desk advisers, at a loaded cost of {{bn1.advLoaded|$}} each, would answer what the portal cannot.

### Critical roles

At your request, each executive listed the roles where one departure would cost revenue, a customer or a working system. The list has {{bn1.crit}} roles. {{bn1.ready}} of them have a successor ready now. Among the rest:

- The engineer who alone understands the billing platform.
- The account director who holds Corvane's largest customer, {{bn1.topArr|$}} of annual recurring revenue, against company revenue of {{bn1.revenue|$}}. Nobody else at Corvane has met that customer's executives.
- The UK office's finance lead, the only person who has run the UK payroll year-end with the outsourced provider.

### What the CEO told you

"I hired you to make HR a partner to the business. I don't want a bigger HR department for its own sake. Tell me what you'll do in 90 days and how I'll know it's working."

### Task

Hand back four stages.

1. Assess the HR team's size and the business partners' workload, and say what the memo's benchmark argument gets wrong.
2. Read the HR budget, correct it, and compare the memo's hiring ask with the service desk.
3. Set out the people risks you will act on and your 90-day plan.
4. Write the note to the CEO, three sentences or fewer.

Planted: an HR-to-employee ratio that leaves out the contract recruiters and the HRIS team, and a budget that counts the recruiting agency fees twice.

## Key

### HR team size

- The memo counts only HR payroll: {{bn1.hrStaff}} ÷ {{bn1.employees}} × 100 = {{bn1.memoRatio|2}} per 100.
- Counting everyone who does HR work full time: {{bn1.hrStaff}} + {{bn1.contractRec}} + {{bn1.hrisTeam}} = {{bn1.hrAll}}, which is {{bn1.trueRatio|2}} per 100. The benchmark at Corvane's size is {{bn1.bench|1}} × {{bn1.employees}} ÷ 100 = {{bn1.benchHeads|1}} staff, so Corvane is already {{bn1.aboveBench|1}} above it, and inside ADP's range of {{bn1.adpLo|1}} to {{bn1.adpHi|1}} per 100.
- The benchmark is a median from one survey; it varies by industry and size and says nothing about service quality. A ratio is a prompt for questions.

### Business partner time

- {{bn1.hrbp}} partners × {{bn1.hours}} hours = {{bn1.hrbpHrs}} hours a week; {{bn1.routinePct|%0}} of it, {{bn1.routineHrs}} hours, goes on routine queries.
- A portal and a tier 1 desk could take {{bn1.resolvePct|%0}} of those: {{bn1.freedHrs}} hours a week, about {{bn1.freedFte|1}} partners' worth of time handed back to partner work.
- The workload problem is where queries go: with more staff behind the same inboxes, partners would still answer the same questions.

### Budget

- The recruiting agency fees, {{bn1.bAgency|$}}, appear under Programs and again under Vendors. Corrected total: {{bn1.budgetStated|$}} − {{bn1.bAgency|$}} = {{bn1.budgetTrue|$}}.
- HR budget per employee: {{bn1.budgetTrue|$}} ÷ {{bn1.employees}} = {{bn1.perEmpTrue|$}}, against the memo's {{bn1.perEmpStated|$}}. This covers the HR budget only: the HRIS team counted in the ratio is paid from IT's budget, so a full cost of HR work per employee would add it, and the packet does not give that cost.
- Agency fees belong in Vendors. Recruiting volumes come from the workforce plan, so tie the agency and advertising lines to planned hires.

### Hiring against the service desk

| Option | Each year | One-off |
|---|---|---|
| The memo's {{bn1.memoAsk}} hires × {{bn1.loaded|$}} | {{bn1.hireCost|$}} | none |
| Service desk: licenses {{bn1.svcLic|$}} + {{bn1.advisers}} advisers × {{bn1.advLoaded|$}} ({{bn1.advCost|$}}) | {{bn1.svcRun|$}} | {{bn1.svcImpl|$}} |

- The service desk costs {{bn1.saveRun|$}} a year less than the hires, {{bn1.svcYear1|$}} in its first year with implementation.
- The {{bn1.resolvePct|%0}} resolution share is HR operations' estimate. Measure it after launch and adjust staffing then.

### People risks

- {{bn1.noReady}} of {{bn1.crit}} critical roles, {{bn1.noReadyPct|%0}}, have no successor ready now.
- Three show key-person risk the list names: one engineer holding the billing platform, one account director holding {{bn1.topShare|%0}} of revenue in a single relationship, and one person who knows the UK payroll year-end.
- Each needs emergency cover now, written-down knowledge, and a second person on the customer relationship. The count of critical roles with no ready successor goes to the executive team monthly and onto the enterprise risk register with an owner.

## Model answer

### Stage 1

- The memo compares {{bn1.memoRatio|2}} per 100 with the benchmark, but leaves out {{bn1.contractRec}} contract recruiters and the {{bn1.hrisTeam}}-person HRIS team. Counted in, Corvane has {{bn1.hrAll}} people doing HR work, {{bn1.trueRatio|2}} per 100, above the {{bn1.bench|1}} benchmark and inside ADP's range.
- The case for {{bn1.memoAsk}} more HR staff falls away. The real problem is that partners spend {{bn1.routinePct|%0}} of their week, {{bn1.routineHrs}} hours, on routine queries.
- A portal and a tier 1 desk could hand back about {{bn1.freedHrs}} hours a week, roughly {{bn1.freedFte|1}} partners' time, if HR operations' {{bn1.resolvePct|%0}} estimate holds.

### Stage 2

- Correct the budget to {{bn1.budgetTrue|$}}: the agency fees of {{bn1.bAgency|$}} were counted twice. HR budget per employee is {{bn1.perEmpTrue|$}}, against the memo's {{bn1.perEmpStated|$}}; it leaves out the HRIS team's cost, which sits in IT.
- Fund the service desk: {{bn1.svcRun|$}} a year plus {{bn1.svcImpl|$}} once, against {{bn1.hireCost|$}} a year for {{bn1.memoAsk}} hires, a saving of {{bn1.saveRun|$}} a year.
- Show the one-off implementation apart from running costs, and agree with finance which budget holds each line.
- Set service measures before launch: the share of queries resolved at tier 0 and tier 1, first-contact resolution and time to close, with a baseline taken from the eight-week log.

### Stage 3

- People risk first: emergency cover and written-down knowledge for the billing platform engineer and the UK payroll year-end, and a second senior relationship with the largest customer, within 30 days.
- Report the {{bn1.noReady}} of {{bn1.crit}} critical roles with no ready successor to the executive team, and put the line on the enterprise risk register with an owner and a review date.

### 90-day plan

- Days 1 to 30: agree the mandate and three or four measures with the CEO in writing; one-on-ones across the executive team and a listening tour of the UK, EU and support center; meet the Chief Financial Officer to agree one headcount and people-cost baseline.
- Days 31 to 60: launch the service desk build and write the first knowledge articles from the eight-week log; assess the HR leadership team against what the business needs, and decide on changes once the evidence is in.
- Days 61 to 90: a visible quick win the business uses every week, here the service desk live for the most common queries; first measures reported; a talent and succession view of the critical roles taken to the CEO and then the board.
- Scorecard with three rows: business outcomes the people agenda supports, critical-role coverage and ready successors, and HR service quality and cost.

### Stage 4

- "Corvane already has {{bn1.hrAll}} people doing HR work, above the benchmark the old memo used, so we do not need the {{bn1.memoAsk}} extra HR hires it asked for. I am spending {{bn1.svcYear1|$}} this year on a portal and a {{bn1.advisers}}-adviser service desk that hands about {{bn1.freedHrs}} hours a week back to the business partners and saves {{bn1.saveRun|$}} a year against those hires. {{bn1.noReady}} of our {{bn1.crit}} critical roles have no successor ready, so cover for the three most exposed goes in within 30 days, and from day 90 you will see service, succession and HR cost measures each month against an HR budget corrected to {{bn1.budgetTrue|$}}."

## Grading notes

- A strong hand-back counts everyone doing HR work before it compares with a benchmark, and treats the benchmark as a prompt.
- It finds the double-counted agency fees and corrects the total and the HR budget per employee, with its scope stated.
- It moves routine queries off the business partners with tier 0 and tier 1, and compares that with hiring on a yearly and a one-off basis.
- It acts on key-person risk with named cover, and reports critical-role coverage with an owner.
- The 90-day plan agrees the mandate first, listens before it restructures, delivers a visible quick win and reaches the board on succession.
- The CEO note gives the decision, the cost, the risk and the measures in three sentences.

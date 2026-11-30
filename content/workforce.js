// Workforce plan (BNN-1). Design approved by Kristen Nov 30, 2026 (Phase 1 outline, decision 2A: scored on total cost
// against doing nothing). Engine: math/workforce.js, checked against math/workforce.py on every build.
// {key} placeholders are filled by build.js from the checked engine, and build.js asserts each claim the lesson makes.
// Corvane Software, its plan and its costs are fictional.
'use strict';
module.exports = {
  id: 'BNN-1', title: 'Workforce plan', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Staff {company}\'s engineering and support plan for four quarters by hiring, borrowing contractors, automating and upskilling, at the lowest total cost.',
  briefing: [
    'You are the Chief Human Resources Officer of {company} (a fictional company). The business plan needs {demandText} full-time equivalents (FTE) of engineering and support capacity in quarters 1 to 4. You start with {start} employees. At the end of each quarter {attritionPct} of fully productive employees leave; people still ramping up do not. Doing nothing (no hires, no contractors, no programs) leaves the plan short by {noneShortFte} FTE-quarters over the year.',
    'Each quarter you choose how many people to hire: {hireText}. A hire costs a {fee} recruiting fee, starts the next quarter at {rampPct} productivity, and is fully productive the quarter after that. Each quarter you also choose how many contractors to borrow: {conText}. Contractors start at once at full productivity and cost {conCost} a quarter each, against {salary} for an employee. Employees are paid from their first day, ramping or not.',
    'Once, you choose whether to fund an automation project ({autoCost}) and whether it starts in quarter 1 or quarter 2. It lowers the support need by {autoCut} FTE from {autoLag} quarters after it starts. You also choose whether to run an upskilling program ({upCost}): it adds {upFte} FTE of capacity from quarter {upFrom} by training current staff into the engineering roles the plan needs, at a {upUplift} pay rise a quarter for each of them from then on.',
    'Every FTE-quarter the plan is short costs {shortCost} in lost revenue. Total cost is everything you spend on people and programs plus the cost of the shortfall. Your plan scores 100 × (the cost of doing nothing − its total cost) ÷ (the cost of doing nothing − the best plan\'s total cost): the best plan scores 100 and doing nothing scores 0. There are {nPlans} plans. The demand, costs and rates are the simulation\'s assumptions.'
  ],
  lesson: [
    'The best plan hires {bestHire} in quarter 1 and no one after, borrows {bestCon}, funds automation from quarter {bestAutoQ} and runs the upskilling program. It spends {bestSpend} and leaves a shortfall worth {bestShort}: {bestTotal} in total, against {noneTotal} for doing nothing. (Computed)',
    'Lead time decides when to hire. A hire made in quarter 1 gives half a person in quarter 2 and a whole one in quarter 3. The best plan that hires no one in quarter 1 scores {lateScore}. Contractors cover the gap while the quarter 1 hires ramp. (Computed for the figures; Inferred for the rule)',
    'A plan built on headcount alone falls short. Hiring {naiveHire} a quarter in quarters 1 to 3 ({naiveTotal} in all, the rise in the plan\'s demand over the year) scores {naiveScore} and leaves a shortfall worth {naiveShort}: hires arrive late and ramp slowly, and {attritionPct} of staff leave every quarter. Plan the hires against the people you will lose as well as the growth. (Computed for the figures; Inferred for the rule)',
    'Buying (hiring), building (upskilling) and borrowing (contractors) each have a job. With no contractors at all, the best plan scores {noConScore}. With no hires at all, it scores {noHireScore}. Borrowing {conMax} contractors every quarter and doing nothing else scores {allConScore}. Contractors cost {conPremium} more a quarter than an employee, so they fill short gaps, and hires carry the steady demand. (Computed for the figures; Inferred for the rule)',
    'Automation pays when it starts early. The best plan without it scores {noAutoScore}. Started in quarter 2, it lowers the need only in quarter 4, and the best such plan scores {autoQ2Score}, below the best plan with no automation at all. (Computed)',
    'Upskilling pays for itself here. The best plan without it scores {noUpScore}: the program costs {upCost} plus {upUplift} a quarter for each person moved, and each moved person saves a hire or a contractor the plan would otherwise need. (Computed)',
    'Real plans do not come with exact demand. The habits carry over: start from the business plan\'s capacity, count lead time and ramp in every hire, plan for the people who leave, borrow for short gaps, and fund the projects that lower the need early. (Inferred)'
  ],
  links: [],
  outside: [],
  sources: []
};

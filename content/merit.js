// Merit and promotion budget (BNN-2). Design approved by Kristen Nov 30, 2026 (Phase 3 outline, decision 2A: merit by
// group, promotions and a pay-equity adjustment inside a fixed budget). Engine: math/merit.js, checked against
// math/merit.py on every build. {key} placeholders are filled by build.js from the checked engine, and build.js
// asserts each claim the lesson makes. Corvane Software, its people and its numbers are fictional.
'use strict';
module.exports = {
  id: 'BNN-2', title: 'Merit and promotion budget', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Split {company}\'s merit and promotion budget across four groups, fund promotions and a pay-equity adjustment, and keep the people the company can least afford to lose.',
  briefing: [
    'You are the Chief Human Resources Officer of {company} (a fictional company). The board approved a merit and promotion budget of {budget} for the year, the cost of a {baseRaise}% raise for everyone. The workforce falls into four groups: {groupText}.',
    'For each group you set a merit raise: {meritText}%. Each group has its own chance of losing a person over the next year, and a raise lowers it, down to a floor. {leaveText} Replacing someone who leaves costs {replaceText}.',
    'You also choose how many promotions to fund: {promoText}. Promotions go to high performers paid below market, who are enough for every option. A promoted person gets a raise of {promoRaise}%, with no merit raise on top, and leaves with a {promoLeavePct} chance.',
    'A pay-equity review found {gapN} people with an unexplained gap of {gapPoints} points against peers. You can close none of it, half ({halfAdj} points) or all of it. Each point left open is valued at {penalty} of risk and lost trust; closing a point costs {adjPerPoint}.',
    'The budget covers merit raises, promotion raises and the pay-equity adjustment. Total cost is the raises you pay, the expected cost of replacing the people who leave, and the value of the gap left open. A plan that spends more than the budget gets no score. Any other plan scores 100 × (the across-the-board plan\'s total cost − its total cost) ÷ (the across-the-board plan\'s total cost − the best plan\'s total cost): the best plan scores 100, a {baseRaise}% raise for everyone scores 0, and a plan that costs more than that scores below 0. {nWithin} of the {nPlans} plans fit the budget. The rates, costs and the value of the gap are the simulation\'s assumptions.'
  ],
  lesson: [
    'The best plan gives high performers paid below market {bestHb}% and promotes {bestPromo} of them, gives high performers at market {bestHa}%, solid performers {bestSo}% and low performers {bestLo}%, and closes the whole pay gap. It spends {bestPay} of the {budget} budget. Its total cost is {bestTotal}, against {baseTotal} for a {baseRaise}% raise for everyone, and it expects {bestCrit} high performers to leave, against {baseCrit}. (Computed)',
    'A raise of the same size for everyone spends the whole budget and scores 0. The best plan that gives every group the same merit raise scores {flatScore}, even with promotions funded and the gap closed. Spreading money evenly pays low performers who would stay anyway and leaves the people the market wants underpaid. (Computed for the figures; Inferred for the rule)',
    'Put the money where a raise changes behavior. In this plan the high performers paid below market respond most to pay. The best plan that gives that group a merit raise of no more than {hbCap}% scores {hbLowScore}. (Computed)',
    'The pay-equity adjustment belongs in its own budget line. Closing the whole gap costs {adjFull}. The best plan that closes none of it scores {noEqScore}: it spends the money on raises and keeps a gap valued at {gapPenFull}. (Computed for the figures; Inferred for the rule)',
    'Promotions are a retention lever. The best plan with no promotions scores {noPromoScore}: a promoted high performer costs more this year and is far less likely to leave. (Computed)',
    'The budget binds. The best plan leaves {bestUnspent} unspent because the next step, a {soNext}% raise for solid performers, would cost {soNextCost} more than the budget allows. With no budget at all, the lowest-cost plan would spend {uncPay}. (Computed)',
    'Real merit cycles do not come with exact leaving rates. The habits carry over: find the people whose leaving costs most and whose pay sits furthest below market, pay them first, keep the pay-equity fix in its own line, use promotions where they keep people, and explain to everyone else why the money went where it did. (Inferred)'
  ],
  links: [['pph1-3', 'Salary ranges and compa-ratio'], ['peq1-3', 'Remediation budgets']],
  outside: ['rr-rtn-3'],
  sources: []
};

// Craft packet BN-2 (study-kit loadCraft), Phase 4c, outline approved by Kristen Nov 30, 2026. Chief Human Resources
// Officer lane. Markdown source craft-src/bn-2-workforce-plan.md; numbers from math/num/bn2.js. Corvane Software and its
// people are fictional. Draft until Kristen reviews.
'use strict';
const FACTS = 'Every figure used traces to the packet or the lessons, or is labelled an assumption';
module.exports = { id: 'BN-2', file: 'bn-2-workforce-plan.md', status: 'Draft', lane: 'chief-human-resources-officer', section: 'cases', levels: ['director', 'vp', 'c-level'],
  kind: 'Board case', title: 'A workforce plan for the board: enough engineers for a quarter 4 launch?', role: 'Chief Human Resources Officer',
  stages: [
    { id: 'BN-2.1', level: 'director', title: 'Demand, supply and real capacity', parts: [1], model: ['Stage 1', 'Capacity'], lessons: ['wfp1-2', 'wfp1-1'],
      checklist: ['Confirms {{bn2.leavers}} leavers, {{bn2.hiresDraft}} hires and {{bn2.yearEnd}} engineers at year end', 'Applies the ramp: quarter 3 and 4 hires at half output in quarter 4', 'Gives quarter 4 output of {{bn2.capA}}, {{bn2.gapA}} short of the {{bn2.demand}} needed', 'Says the draft counts heads where the launch needs output', FACTS] },
    { id: 'BN-2.2', level: 'vp', title: 'Fully loaded cost and the people cost share', parts: [2], model: ['Stage 2', 'Cost'], lessons: ['hbc1-2', 'wfp1-5'],
      checklist: ['Reprices an engineer at {{bn2.loaded|$}} ({{bn2.base|$}} × {{bn2.loadF|1}})', 'Corrects the added cost to {{bn2.growthCost|$}} a year, {{bn2.missing|$}} above the draft', 'Gives the share on finance\'s definition: {{bn2.share0|%1}} this year, {{bn2.share1|%1}} at next year\'s year-end run rate', 'Says the board pack and the budget must use one definition', FACTS] },
    { id: 'BN-2.3', level: 'vp', title: 'Close the gap and test it', parts: [3], model: ['Stage 3', 'Scenarios', 'Sensitivity'], lessons: ['wfp1-3', 'wfp1-5', 'wfp1-2'],
      checklist: ['Checks each plan against the board\'s conditions ({{bn2.demand}} output in quarter 4, {{bn2.demand}} permanent engineers at year end) and the limits of {{bn2.recMax}} hires a quarter and {{bn2.conMax}} contract engineers', 'Prices redeployment in full: the {{bn2.trainC|$}} course and the {{bn2.forgo|$}} support saving given up', 'Chooses any plan that meets the conditions, with the arithmetic shown (model: C at {{bn2.totC|$}} in the year; D at {{bn2.totD|$}} is also sound)', 'Counts salary paid to front-loaded hires and gives the run-rate cost, {{bn2.growthCost|$}} a year', 'Tests {{bn2.attrHi|%0}} attrition: {{bn2.extraLeavers}} more leavers; under C, quarter 3 hires and spare contract places leave {{bn2.shortHi}} short', 'Names the support project date as a risk with an owner, and sets a trigger that turns to the staffing firm where quarter 3 hires cannot fill the gap', FACTS] },
    { id: 'BN-2.4', level: 'c-level', title: 'Note to the board', parts: [4], model: ['Stage 4'], lessons: ['wfp1-1', 'chr1-4'],
      checklist: ['Says the draft would leave the launch short, and by how much', 'Gives the recommended plan and its in-year and run-rate cost', 'Corrects the cost the draft understated', 'Answers the chair\'s attrition question with the remaining gap and a trigger', 'Fits in three sentences', FACTS] }
  ] };

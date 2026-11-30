// Craft packet BN-5 (study-kit loadCraft), Phase 4c, outline approved by Kristen Nov 30, 2026. Chief Human Resources
// Officer lane. Markdown source craft-src/bn-5-executive-pay.md; numbers from math/num/bn5.js. Corvane Software, its peers,
// its consultant and its people are fictional. Not legal advice. Draft until Kristen reviews.
'use strict';
const FACTS = 'Every figure used traces to the packet or the lessons, or is labelled an assumption';
module.exports = { id: 'BN-5', file: 'bn-5-executive-pay.md', status: 'Draft', lane: 'chief-human-resources-officer', section: 'cases', levels: ['vp', 'c-level'],
  kind: 'Board case', title: 'An executive pay proposal for the compensation committee: a stretched peer group and a weak vote', role: 'Chief Human Resources Officer',
  stages: [
    { id: 'BN-5.1', level: 'vp', title: 'Peer group, adviser and agenda', parts: [1], model: ['Stage 1', 'Peer group', 'The consultant and the agenda'], lessons: ['bcc1-2', 'bcc1-1'],
      checklist: ['Sets the size range at {{bn5.revLo|$}} to {{bn5.revHi|$}} and finds L, M and N above it', 'Corrects the median to {{bn5.medIn|$}} on {{bn5.nIn}} companies, against {{bn5.medAll|$}}', 'Notes {{bn5.nIn}} is below the typical {{bn5.peerMin}} and proposes in-range additions', 'Raises the firm\'s other services to management, worth {{bn5.feeOtherShare|%0}} of its Corvane fees, as an independence concern for the committee to weigh', 'Takes the CEO out of the discussion and vote on the CEO\'s own pay', FACTS] },
    { id: 'BN-5.2', level: 'vp', title: 'Pay mix and what it pays', parts: [2], model: ['Stage 2', 'Pay mix', 'A recommended design'], lessons: ['bcc1-2', 'inc1-1'],
      checklist: ['Separates pay at risk ({{bn5.atRisk1|%0}}) from pay tied to goals ({{bn5.perf1|%0}}) in the proposal', 'Says time-based RSUs pay for staying', 'Proposes a design at the corrected median with its goal-tied share shown ({{bn5.perf2|%0}} in the model, {{bn5.rise2|%0}} rise)', 'Shows pay below threshold, at target and at maximum for the proposal ({{bn5.low1|$}}, {{bn5.tot1|$}}, {{bn5.high1|$}}) and for its own design ({{bn5.low2|$}}, {{bn5.tot2|$}}, {{bn5.high2|$}} in the model)', 'Ties goals to the board\'s plan and writes the discretion rule down before the year starts', FACTS] },
    { id: 'BN-5.3', level: 'c-level', title: 'Answer the vote and recommend', parts: [3], model: ['Stage 3', 'Recommendation', 'Response to the vote'], lessons: ['bcc1-3', 'bcc1-2'],
      checklist: ['Reads {{bn5.sop|%0}} against the {{bn5.issLine|%0}} line and expects ISS to review the response', 'Plans meetings with the largest holders before the next proxy', 'Answers both named concerns: performance shares and disclosed bonus goals', 'Says what the next CD&A will report, including the peer group and its reasons', 'Gives a clear recommendation and declines the {{bn5.tot1|$}} proposal', FACTS] },
    { id: 'BN-5.4', level: 'c-level', title: 'Note to the committee chair', parts: [4], model: ['Stage 4'], lessons: ['bcc1-1', 'bcc1-3'],
      checklist: ['Corrects the median and says why', 'Corrects the performance-based figure', 'Gives the recommended target pay and its goal-tied share', 'Raises the adviser independence concern and the closed session', 'Fits in three sentences', FACTS] }
  ] };

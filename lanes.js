// Lanes, levels and planned topics. Ids are link ids: once published they never change (published-ids.json).
// Lane names use full titles (naming rule, claude/c-suite-series-plan.md); colliding acronyms never appear alone.
// Lane order is the build order in claude/people-app-plan.md (approved Nov 30): Chief Human Resources Officer, Talent,
// Total rewards, People and change.
'use strict';
module.exports = {
  // Level tags, the same three as the other executive apps. Items in leveled lanes carry one or more.
  levels: [
    { id: 'director', name: 'Director', scope: 'Runs an HR program or a business partner team' },
    { id: 'vp', name: 'VP', scope: 'Owns the function, the budget and the team' },
    { id: 'c-level', name: 'C-level', scope: 'Owns the people strategy, the board committee and executive succession' }
  ],
  lanes: [
    { id: 'chief-human-resources-officer', name: 'Chief Human Resources Officer', short: 'Chief Human Resources Officer', active: true, leveled: true, color: '--s-coral',
      blurb: 'The chair and the HR operating model, workforce planning, the HR budget and technology, the board and its compensation committee, people risk, mergers and restructuring.' },
    { id: 'talent', name: 'Talent', short: 'Talent', active: true, leveled: true, color: '--s-aqua',
      blurb: 'Talent acquisition and employer brand, performance management, leadership development and succession, internal mobility and skills, engagement and retention.' },
    { id: 'total-rewards', name: 'Total rewards', short: 'Total rewards', active: true, leveled: true, color: '--s-lime',
      blurb: 'Pay philosophy and structures, pay equity and transparency, incentive design, benefits strategy and cost, equity and executive pay. Not legal advice.' },
    { id: 'people-and-change', name: 'People and change', short: 'People and change', active: true, leveled: true, color: '--s-lilac',
      blurb: 'Org design, spans and layers, change management, employee relations and labor, workplace investigations, hybrid work and policy. Not legal advice.' }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. Phase 1 sections
  // approved Nov 30 (claude/bench-strength-phase1-proposal.md); Phase 2 sections approved Nov 30 (claude/bench-strength-phase2-proposal.md); Phase 3 sections approved Nov 30 (claude/bench-strength-phase3-proposal.md); Phase 4a sections approved Nov 30 (claude/bench-strength-phase4-proposal.md).
  sections: {
    'chief-human-resources-officer': [
      { id: 'operating-model', title: 'The HR operating model', kind: 'Deck', deck: 'hom1', phase: 1 },
      { id: 'workforce-sim', title: 'Workforce plan', kind: 'Simulation', route: '#run-bnn-1', phase: 1 },
      { id: 'workforce-planning', title: 'Workforce planning and talent strategy', kind: 'Deck', deck: 'wfp1', phase: 2 },
      { id: 'budget', title: 'The HR budget and the people business case', kind: 'Deck', deck: 'hbc1', phase: 2 },
      { id: 'board', title: 'The board and its compensation committee', kind: 'Deck', deck: 'bcc1', phase: 2 },
      { id: 'people-risk', title: 'People risk', kind: 'Deck', deck: 'prk1', phase: 2 },
      { id: 'mergers', title: 'The people side of mergers and restructuring', kind: 'Deck', deck: 'mar1', phase: 2 },
      { id: 'c-suite', title: 'The Chief Human Resources Officer in the C-suite', kind: 'Deck', deck: 'chr1', phase: 2 },
      { id: 'mock', title: 'SHRM-SCP-shaped timed mock', kind: 'Mock exam', route: '#mock-shrm', phase: 4 },
      // Phase 4c (decision 4, Nov 30): this lane's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 }
    ],
    'talent': [
      { id: 'acquisition', title: 'Talent acquisition strategy and employer brand', kind: 'Deck', deck: 'tac1', phase: 3 },
      { id: 'performance', title: 'Performance management that changes behavior', kind: 'Deck', deck: 'pfm1', phase: 3 },
      { id: 'succession', title: 'Leadership development and succession', kind: 'Deck', deck: 'lds1', phase: 3 },
      { id: 'mobility', title: 'Internal mobility, skills and careers', kind: 'Deck', deck: 'mob1', phase: 3 },
      { id: 'engagement', title: 'Engagement, retention and culture measurement', kind: 'Deck', deck: 'eng1', phase: 3 },
      // Phase 4c (decision 4, Nov 30): this lane's Craft packets and role-plays.
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    'total-rewards': [
      { id: 'structures', title: 'Pay philosophy and structures', kind: 'Deck', deck: 'pph1', phase: 3 },
      { id: 'pay-equity', title: 'Pay equity and pay transparency', kind: 'Deck', deck: 'peq1', phase: 3 },
      { id: 'incentives', title: 'Incentive design', kind: 'Deck', deck: 'inc1', phase: 3 },
      { id: 'benefits', title: 'Benefits strategy and cost', kind: 'Deck', deck: 'ben1', phase: 3 },
      { id: 'equity', title: 'Broad-based equity and long-term incentives', kind: 'Deck', deck: 'eqp1', phase: 3 },
      { id: 'merit-sim', title: 'Merit and promotion budget', kind: 'Simulation', route: '#run-bnn-2', phase: 3 },
      // Phase 4c (decision 4, Nov 30): this lane's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    'people-and-change': [
      { id: 'org-design', title: 'Org design, spans and layers', kind: 'Deck', deck: 'ogd1', phase: 1 },
      { id: 'change', title: 'Change management', kind: 'Deck', deck: 'chm1', phase: 4 },
      { id: 'labor-relations', title: 'Employee and labor relations', kind: 'Deck', deck: 'elr1', phase: 4 },
      { id: 'investigations', title: 'Workplace investigations and conduct', kind: 'Deck', deck: 'wpi1', phase: 4 },
      { id: 'hybrid', title: 'Hybrid work and workplace policy', kind: 'Deck', deck: 'hyb1', phase: 4 },
      // Phase 4c (decision 4, Nov 30): this lane's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ]
  },
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lanes and phases
  // (Read, claude/people-app-plan.md). Phase 1 is the approved taster; its outline comes next.
  planned: {},
  exam: {}
};

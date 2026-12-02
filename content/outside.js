// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address must be checked in that app's repo before it is added here (Measured, with the date and commit).
// build.js refuses a lesson or sim link whose key is not here.
'use strict';
const DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea',   // Dry Run
  GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC',        // Going Concern
  RR = 'https://claude.ai/artifact/KykV6ysX5EGn7ayaYZt6xy',        // Run Rate
  NS = 'https://claude.ai/artifact/1FgmjeWp3ourKLbQcoEDVA',        // North Star
  DD = 'https://claude.ai/artifact/9C4aqQE9MdSVUc8s8tY6gh',        // Due Diligence
  BR = 'https://claude.ai/artifact/QbeJDU4G7k8QAM4pEM5DJw',        // Blast Radius
  CO = 'https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN';        // Corner Office
module.exports = {
  // Blast Radius lessons (ids Read in kristenmartino/blast-radius at ac9e11a, Nov 30; route form #lesson-<id>, matched by its router).
  'br-om-1': ['Blast Radius: Who owns what: the technology chairs (om-1)', BR + '#lesson-om-1'],
  'br-om-2': ['Blast Radius: Centralized, decentralized, hybrid, hub-and-spoke (om-2)', BR + '#lesson-om-2'],
  'br-om-3': ['Blast Radius: Intake, councils and saying no (om-3)', BR + '#lesson-om-3'],
  'br-om-4': ['Blast Radius: Application and vendor inventory (om-4)', BR + '#lesson-om-4'],
  'br-om-5': ['Blast Radius: Paying for IT: showback and chargeback (om-5)', BR + '#lesson-om-5'],
  'br-om-6': ['Blast Radius: Choosing and changing the model (om-6)', BR + '#lesson-om-6'],
  'br-bd-1': ['Blast Radius: Oversight and management: what the board needs from you (bd-1)', BR + '#lesson-bd-1'],
  'br-bd-3': ['Blast Radius: The quarterly board update (bd-3)', BR + '#lesson-bd-3'],
  'br-bd-5': ['Blast Radius: Budget defense (bd-5)', BR + '#lesson-bd-5'],
  'br-pc-3': ['Blast Radius: ADKAR: how one person changes (pc-3)', BR + '#lesson-pc-3'],
  'br-pc-4': ['Blast Radius: The ACMP Standard for change management (pc-4)', BR + '#lesson-pc-4'],
  'br-pc-5': ['Blast Radius: Literacy and adoption programs (pc-5)', BR + '#lesson-pc-5'],
  'br-pc-6': ['Blast Radius: Communicating job impact (pc-6)', BR + '#lesson-pc-6'],
  'br-pc-1': ['Blast Radius: Org design for technology functions (pc-1)', BR + '#lesson-pc-1'],
  'br-pc-2': ['Blast Radius: Hiring, levelling and career ladders (pc-2)', BR + '#lesson-pc-2'],
  // Run Rate lessons (ids Read in kristenmartino/run-rate at 9130d4e, Nov 30; router accepts #lesson-<id>).
  'rr-tq1-2': ['Run Rate: Ramp, attrition and ramped-rep equivalents (tq1-2)', RR + '#lesson-tq1-2'],
  'rr-dv1-5': ['Run Rate: Hiring and managing out (dv1-5)', RR + '#lesson-dv1-5'],
  'rr-ic1-1': ['Run Rate: On-target earnings and pay mix (ic1-1)', RR + '#lesson-ic1-1'],
  'rr-ic1-5': ['Run Rate: What the plan pays for (ic1-5)', RR + '#lesson-ic1-5'],
  'rr-rtn-3': ['Run Rate: The comp plan simulation (RTN-3)', RR + '#run-rtn-3'],
  'rr-og1-1': ['Run Rate: Who reports to the Chief Revenue Officer (og1-1)', RR + '#lesson-og1-1'],
  'rr-og1-2': ['Run Rate: Span of control for first-line and second-line managers (og1-2)', RR + '#lesson-og1-2'],
  // Due Diligence lessons (ids Read in kristenmartino/due-diligence at f72be1f, Nov 30; router accepts #lesson-<id>).
  'dd-rap1-3': ['Due Diligence: The risk register, likelihood-times-impact scoring and heat maps (rap1-3)', DD + '#lesson-rap1-3'],
  'dd-inv1-1': ['Due Diligence: Intake and triage of reports (inv1-1)', DD + '#lesson-inv1-1'],
  'dd-inv1-2': ['Due Diligence: Anti-retaliation and whistleblower protection (inv1-2)', DD + '#lesson-inv1-2'],
  'dd-inv1-3': ['Due Diligence: Running an investigation: scope, independence and privilege (inv1-3)', DD + '#lesson-inv1-3'],
  'dd-rcu1-1': ['Due Diligence: What risk culture means (rcu1-1)', DD + '#lesson-rcu1-1'],
  'dd-rcu1-2': ['Due Diligence: Incentives and risk taking: compensation, malus and clawback (rcu1-2)', DD + '#lesson-rcu1-2'],
  'dd-rcu1-4': ['Due Diligence: Measuring culture: surveys, behavioral indicators and their limits (rcu1-4)', DD + '#lesson-rcu1-4'],
  // Going Concern decks (deck id "ma" Read in going-concern published-ids.json at e515eab, Nov 30; route #deck-<id> as linked by North Star).
  'gc-ma': ['Going Concern: Management accounting deck (budgeting and variances)', GC + '#deck-ma'],
  // North Star lessons (ids Read in kristenmartino/north-star at 9cc48d7, Nov 30; router accepts #lesson-<id>).
  'ns-pog1-1': ['North Star: Scope at each level, from product manager to Chief Product Officer (pog1-1)', NS + '#lesson-pog1-1'],
  'ns-pog1-2': ['North Star: Team topology: by customer, by journey or by platform (pog1-2)', NS + '#lesson-pog1-2'],
  // Corner Office, home of the shared first 90 days module (ids Read in kristenmartino/corner-office at a3489cd, Dec 1:
  // packet CX-1 in content/craft/cx-1.js, lesson fnd1-1 in content/fnd1.js; routes #packet-cx-1 and #lesson-<id>).
  'co-cx-1': ['Corner Office: First 90 days as CEO (CX-1)', CO + '#packet-cx-1'],
  'co-fnd1-1': ['Corner Office: Reading the situation: start-up, turnaround, realignment and sustaining success (fnd1-1)', CO + '#lesson-fnd1-1']
};
Object.defineProperty(module.exports, 'BASES', { value: { DR, GC, RR, NS, DD, BR, CO }, enumerable: false });

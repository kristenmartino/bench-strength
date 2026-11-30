// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address must be checked in that app's repo before it is added here (Measured, with the date and commit).
// build.js refuses a lesson or sim link whose key is not here.
'use strict';
const DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea',   // Dry Run
  GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC',        // Going Concern
  RR = 'https://claude.ai/artifact/KykV6ysX5EGn7ayaYZt6xy',        // Run Rate
  NS = 'https://claude.ai/artifact/1FgmjeWp3ourKLbQcoEDVA',        // North Star
  DD = 'https://claude.ai/artifact/9C4aqQE9MdSVUc8s8tY6gh',        // Due Diligence
  BR = 'https://claude.ai/artifact/QbeJDU4G7k8QAM4pEM5DJw';        // Blast Radius
module.exports = {
  // Blast Radius lessons (ids Read in kristenmartino/blast-radius at ac9e11a, Nov 30; route form #lesson-<id>, matched by its router).
  'br-om-1': ['Blast Radius: Who owns what: the technology chairs (om-1)', BR + '#lesson-om-1'],
  'br-om-2': ['Blast Radius: Centralized, decentralized, hybrid, hub-and-spoke (om-2)', BR + '#lesson-om-2'],
  'br-om-3': ['Blast Radius: Intake, councils and saying no (om-3)', BR + '#lesson-om-3'],
  'br-om-4': ['Blast Radius: Application and vendor inventory (om-4)', BR + '#lesson-om-4'],
  'br-om-5': ['Blast Radius: Paying for IT: showback and chargeback (om-5)', BR + '#lesson-om-5'],
  'br-om-6': ['Blast Radius: Choosing and changing the model (om-6)', BR + '#lesson-om-6'],
  'br-pc-1': ['Blast Radius: Org design for technology functions (pc-1)', BR + '#lesson-pc-1'],
  'br-pc-2': ['Blast Radius: Hiring, levelling and career ladders (pc-2)', BR + '#lesson-pc-2'],
  // Run Rate lessons (ids Read in kristenmartino/run-rate at 9130d4e, Nov 30; router accepts #lesson-<id>).
  'rr-og1-1': ['Run Rate: Who reports to the Chief Revenue Officer (og1-1)', RR + '#lesson-og1-1'],
  'rr-og1-2': ['Run Rate: Span of control for first-line and second-line managers (og1-2)', RR + '#lesson-og1-2'],
  // North Star lessons (ids Read in kristenmartino/north-star at 9cc48d7, Nov 30; router accepts #lesson-<id>).
  'ns-pog1-1': ['North Star: Scope at each level, from product manager to Chief Product Officer (pog1-1)', NS + '#lesson-pog1-1'],
  'ns-pog1-2': ['North Star: Team topology: by customer, by journey or by platform (pog1-2)', NS + '#lesson-pog1-2']
};
Object.defineProperty(module.exports, 'BASES', { value: { DR, GC, RR, NS, DD, BR }, enumerable: false });

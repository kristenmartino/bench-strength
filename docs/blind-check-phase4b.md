# Blind check, Phase 4b (SHRM-SCP-shaped held-out pool, 134 questions; the timed mock), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access.
- Two agents each opened one packet and the 62 lessons the pool names (`/tmp/bn4b_lessons.md`):
  - `/tmp/bn4b_blind_a.md`: leadership, business and organization, 73 questions.
  - `/tmp/bn4b_blind_b.md`: interpersonal, people and workplace, 61 questions.
- Both packets and the lessons file were built from the bank in `build/index.html` by `.scratch/mkpool.js`.
- A third agent answered the 11 questions changed after the fixes (`/tmp/bn4b_re.md`).

## Result
- 134 of 134 answers equal the key (Measured against `.scratch/blind4b/key.json`). After the fixes, 11 of 11 equal the key (`key2.json`).
- Neither checker found two equally good answers in any situational judgment item. They named LD-14, LD-21 and BU-07 as having a close second option.
- Key positions: A 18, B 18, C 19, D 18 in packet A (the checker's count). The build checks the spread in each file.

## Fixes
- **Overlaps replaced:**
  - BNM-OR-08 repeated LD-09's RAPID fact. It now asks about choosing one primary axis in a hybrid structure (ogd1-2).
  - BNM-OR-10 repeated LD-06's change-saturation mapping. It now asks about the first step toward skills-based planning (wfp1-4).
  - BNM-WP-14 repeated PE-24's Equal Pay Act fact. It now asks about EEOC record keeping once a charge is filed (wpi1-3).
- **BNM-IP-16:** the key no longer states its own reason.
- **BNM-IP-08:** "auction bargaining", which is not a recognized term, is replaced by distributive bargaining.
- **BNM-WP-06:** the why uses the BASK's risk-treatment terms (avoidance, reduction, sharing, retention). This is Relayed through WebFetch's reading of the PDF.
- **BNM-PE-20:** the key is kept. The 2026 BASK, p.61, lists needs analysis types as person, organization, training and cost-benefit (Read). The why now names the BASK and notes that the list differs from the older organization, task and person model.
- **Six organization stems reworded:** OR-05, -08, -10, -13, -14 and -22 no longer refer to "the lesson", since the mock shows no lessons.

## For Kristen's review
- **BASK lists not in the lessons:** IP-08 (negotiation approaches), IP-09 (conflict strategies), IP-18 (communication elements), PE-20 and WP-06 rest on lists in the 2026 BASK.
  - Helpers read the BASK through WebFetch. Its answers summarized the PDF, so most of these are Relayed.
  - PE-20's list was quoted with its page.
  - Checking these against the PDF would settle them.
- **Keys whose lesson passage is tagged Inferred:** OR-08 (ogd1-2), OR-22 (hom1-4) and several organization keys (hom1-1, hom1-5, chm1-3, hbc1-4, wpi1-4).
- **Items written from the BASK because no lesson covers the point:**
  - Conflict of interest and survey confidentiality (EP2, EP3).
  - Consulting steps (BU-10..12).
  - Reliability and validity (BU-23).
  - Repatriation, nearshoring, risk sharing and annualized loss expectancy (WP-04..07).
  - Systems thinking, the applicant-to-offer ratio, stay interviews and needs analysis (PE-05, PE-10, PE-15, PE-20).
- **Inferred lines in why-nots:**
  - IM3 item 24's two lines on precedent and accommodation.
  - BU-18 on engagement-linked pay.
  - BU-22's simple difference against comparison teams.
  - IP-02's headcount ownership split.
  - WP-16's two lawful-looking options.
- **Items that recall one study's finding:** several People items (Sackett, MIT Sloan, Martin and Schmidt, Kirkpatrick). The checker answered them, but they test knowledge of evidence more than applied judgment.
- **Topics the BASK lists and the decks do not teach**, so the pool does not test them:
  - group dynamics and the 7S model;
  - alternative dispute resolution, strikes and lockouts;
  - nontraditional staffing;
  - social media and data privacy policy.

Bare colliding acronyms: none. The build rejects "not X but Y", "rather than", "instead of" and "in place of" in every mock text; none remain. Many why-nots end with a sentence saying why the option fails ("It does not…"); they were kept because that sentence carries the reason.

After the fixes:
- Pool check clean in all six files.
- The blueprint is the same in `math/shrm.js` and `math/shrm.py` (Measured on every build).
- Playwright passed 1,788 of 1,788 (Measured), rerun after the final edits.

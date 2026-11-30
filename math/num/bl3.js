// BNL-3 numbers: the works council and the shift change (Corvane Software, fictional; costs in U.S. dollars).
// Python twin: bl3.py, written separately. Study material, not legal advice. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const staff = 120, lateSeats = 24, volunteers = 31, avgBase = 58000, premium = 0.2, vendorCost = 640000, pilotWeeks = 12, asked = 14;
  const premiumCost = lateSeats * avgBase * premium, saving = vendorCost - premiumCost, spare = volunteers - lateSeats;
  const volunteerShare = volunteers / staff;
  return { staff, lateSeats, volunteers, spare, volunteerShare, avgBase, premium, premiumCost, vendorCost, saving, pilotWeeks, asked };
} };

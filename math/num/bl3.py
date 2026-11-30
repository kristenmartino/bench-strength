"""BNL-3 numbers, written separately from bl3.js (exact fractions)."""
from fractions import Fraction as F


def values():
    staff, seats, volunteers = 120, 24, 31             # EU support center headcount, late-shift seats the plan needs, survey volunteers
    base, premium = 58000, F(1, 5)                      # average base salary (U.S. dollars) and the late-shift premium
    vendor = 640000                                     # yearly cost of the overnight outsourcing contract the plan ends
    cost = sum(base * premium for _ in range(seats))
    return {
        'staff': staff, 'lateSeats': seats, 'volunteers': volunteers, 'spare': volunteers - seats,
        'volunteerShare': F(volunteers, staff), 'avgBase': base, 'premium': premium, 'premiumCost': cost,
        'vendorCost': vendor, 'saving': vendor - cost, 'pilotWeeks': 12, 'asked': 14,
    }

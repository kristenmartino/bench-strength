"""BNL-2 numbers, written separately from bl2.js (exact fractions)."""
from fractions import Fraction as F


def values():
    # The nine flagged Customer Support employees: gap to predicted pay, and whether a documented rating of
    # "below expectations" (on counsel's agreed list) may explain it.
    gaps = [(4200, False), (3800, False), (5100, False), (2900, False), (3600, False), (4400, False), (3300, False),
            (2600, True), (3100, True)]
    acquired = [False, True, False, True, False, False, True, False, False]   # joined through the support-vendor acquisition
    payroll, merit = 14200000, F(3, 100)
    line = 250000
    unexpl = sum(g for g, r in gaps if not r)
    pool = payroll * merit
    return {
        'flagged': len(gaps), 'rated': sum(1 for _, r in gaps if r), 'unexplained': sum(1 for _, r in gaps if not r),
        'adjustUnexplained': unexpl, 'adjustRated': sum(g for g, r in gaps if r), 'adjustAll': sum(g for g, _ in gaps),
        'unitPayroll': payroll, 'meritRate': merit, 'meritPool': pool, 'poolShare': F(sum(g for g, _ in gaps)) / pool,
        'equityLine': line, 'lineShare': F(unexpl, line), 'payrollWeeks': 2, 'meritMonths': 5,
        'acquired': sum(1 for a in acquired if a),
    }

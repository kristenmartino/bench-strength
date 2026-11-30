"""BNL-1 numbers, written separately from bl1.js (exact fractions)."""
from fractions import Fraction as F


def values():
    star = {'base': 215000, 'competing_offer': 255000, 'range_midpoint': 230000}
    # Tom Reyes's organization over the last 12 months: one row per person, True if they left by choice.
    team = [True] * 4 + [False] * 10
    mentions = [True, True, True, False]               # exit interviews of the four leavers: does it mention little feedback from Tom?
    eng = F(11, 100)                                     # engineering voluntary attrition, last 12 months
    rate = F(sum(team), len(team))
    return {
        'starBase': star['base'], 'offerBase': star['competing_offer'], 'rangeMid': star['range_midpoint'],
        'offerGap': star['competing_offer'] - star['base'], 'offerGapPct': F(star['competing_offer'] - star['base'], star['base']),
        'starCompa': F(star['base'], star['range_midpoint']),
        'teamSize': len(team), 'teamExits': sum(team), 'teamAttrition': rate, 'engAttrition': eng, 'attritionMultiple': rate / eng,
        'reviewWeeks': 3, 'calibWeeks': 6, 'lookbackMonths': 12,
        'exitMention': sum(mentions),
    }

"""BNL-4 numbers, written separately from bl4.js (exact fractions)."""
from fractions import Fraction as F


def values():
    mid, spread = 220000, F(1, 2)
    # Spread is (max - min) / min and the midpoint sits halfway: solve min + max = 2 mid with max = min (1 + spread).
    lo = F(2 * mid) / (2 + spread)
    hi = lo + lo * spread
    offer = {'base': 230000, 'rsu': 240000}
    cap = {'base': 240000, 'rsu': 320000, 'sign_on': 60000}
    years = 4
    vest = [F(cap['rsu'], years)] * years               # equal yearly vesting; the one-year cliff releases year one's share
    extra = F(cap['rsu'] - offer['rsu'], years)
    return {
        'mid': mid, 'spread': spread, 'min': lo, 'max': hi, 'offerBase': offer['base'], 'offerCompa': F(offer['base'], mid),
        'askBase': 285000, 'askOverMax': 285000 - hi, 'askCompa': F(285000, mid), 'capBase': cap['base'], 'capCompa': F(cap['base'], mid),
        'peer1': 236000, 'peer2': 244000, 'offerRsu': offer['rsu'], 'capRsu': cap['rsu'], 'capSignOn': cap['sign_on'],
        'vestYears': years, 'forfeit': 80000, 'extraVest1': extra, 'replaced': cap['sign_on'] + extra, 'vest1': vest[0],
        'year1': cap['base'] + cap['sign_on'] + vest[0], 'rival': 270000, 'cliffYears': 1, 'reviewMonths': 12, 'seniorYears': 2,
    }

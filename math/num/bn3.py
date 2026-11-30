"""BN-3 numbers, written separately from bn3.js. Exact fractions; each derived value reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(men=1254, women=1026, avgMen=132000, avgWomen=118800, adjGap=F(26, 1000), adjNoLevel=F(64, 1000),
             senior=400, seniorWomen=124, gN=46, gGap=414000, rN=31, rGap=248000, both=9, bothGap=81000,
             onCost=F(18, 100), meritRate=F(35, 1000), meritMonths=5, offerN=30, premium=6000, premiumN=22,
             dublin=310, dublinGap=F(62, 1000), trigger=F(5, 100), sigLevel=F(1, 10), euMin=250)
    # Staff and payroll: build the headcount by sex, then pay
    staff = ['m'] * v['men'] + ['w'] * v['women']
    v['inScope'] = len(staff)
    v['payroll'] = sum(v['avgMen'] if s == 'm' else v['avgWomen'] for s in staff)
    v['rawGap'] = 1 - F(v['avgWomen'], v['avgMen'])
    v['womenShare'] = F(staff.count('w'), len(staff))
    v['levelPart'] = v['adjNoLevel'] - v['adjGap']
    v['levelPts'] = F(64 - 26, 10)  # the two gaps in percent, 6.4 and 2.6, subtracted
    v['seniorWomenShare'] = F(v['seniorWomen'], v['senior'])
    # Flagged people as sets: the gender list is ids 0..45, the race and ethnicity list overlaps it in its last nine ids
    g = set(range(v['gN']))
    start = v['gN'] - v['both']
    r = set(range(start, start + v['rN']))
    assert len(g & r) == v['both']
    v['draftCount'] = len(g) + len(r)
    v['unique'] = len(g | r)
    v['uniqueShare'] = F(v['unique'], v['inScope'])
    v['draftCost'] = v['gGap'] + v['rGap']
    v['uniqueGap'] = v['gGap'] + (v['rGap'] - v['bothGap'])
    v['avgAdj'] = F(v['uniqueGap'], v['unique'])
    v['trueCost'] = v['uniqueGap'] + v['uniqueGap'] * v['onCost']
    v['costGap'] = v['trueCost'] - v['draftCost']
    # Funding: merit after a carve-out is the merit rate less the fixes' share of payroll
    v['equityShare'] = F(v['uniqueGap'], v['payroll'])
    v['pool'] = v['payroll'] * v['meritRate']
    v['meritAfter'] = v['meritRate'] - v['equityShare']
    v['poolShare'] = v['equityShare'] / v['meritRate']
    v['offerShare'] = F(v['offerN'], v['gN'])
    v['onCostAmt'] = v['uniqueGap'] * v['onCost']
    v['trueShare'] = v['equityShare'] * (1 + v['onCost'])
    return v

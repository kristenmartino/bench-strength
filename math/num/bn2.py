"""BN-2 numbers, written separately from bn2.js. Exact fractions; capacity counted hire cohort by cohort."""
from fractions import Fraction as F


def capacity_q4(stay, cohorts, redeployed=0):
    """Each cohort is (quarter joined, people). Output in quarter 4 is half for a cohort that joined in quarter 3 or 4."""
    out = F(stay + redeployed)
    for q, n in cohorts:
        out += n * (F(1, 2) if q >= 3 else 1)
    return out


def hire_years(cohorts):
    """A hire who joins in quarter q is paid for (5 - q) of the 4 quarters."""
    return sum((n * F(5 - q, 4) for q, n in cohorts), F(0))


def values():
    v = {}
    v.update(engStart=800, attr=F(12, 100), growth=80, attrHi=F(15, 100), ramp=F(1, 2), recMax=60, conMax=20, redeploy=20)
    v.update(base=150000, loadF=F(13, 10), conQ=65000, recPerHire=20000, trainEach=8000, rev0=480000000,
             revGrowth=F(15, 100), forgoQ=3)
    v['leavers'] = v['engStart'] * v['attr']
    v['demand'] = v['engStart'] + v['growth']
    v['hiresDraft'] = v['demand'] - (v['engStart'] - v['leavers'])
    v['perQ'] = v['hiresDraft'] / 4
    v['stay'] = v['engStart'] - v['leavers']
    v['yearEnd'] = v['stay'] + v['hiresDraft']
    v['draftCap'] = v['yearEnd']
    v['loaded'] = v['base'] * v['loadF']
    v['trainC'] = v['redeploy'] * v['trainEach']
    # support's booked saving from quarter 2: one quarter's loaded cost per engineer, three times
    v['forgo'] = sum(v['redeploy'] * v['loaded'] / 4 for _ in range(v['forgoQ']))
    a = [(q, v['perQ']) for q in (1, 2, 3, 4)]
    b = [(1, v['recMax']), (2, v['recMax']), (3, v['hiresDraft'] - 2 * v['recMax'])]
    v['hiresC'] = v['hiresDraft'] - v['redeploy']
    c = [(1, v['recMax']), (2, v['recMax']), (3, v['hiresC'] - 2 * v['recMax'])]
    d = [(1, 56), (2, 60), (3, 0), (4, 40)]
    assert sum(n for _, n in d) == v['hiresC']
    v['hB3'], v['hC3'] = b[2][1], c[2][1]
    v['hD1'], v['hD2'], v['hD3'], v['hD4'] = (n for _, n in d)
    v['capA'] = capacity_q4(v['stay'], a)
    v['gapA'] = v['demand'] - v['capA']
    v['q12'] = sum(n for q, n in a if q <= 2)
    v['q34half'] = sum(n for q, n in a if q >= 3) / 2
    v['capB0'] = capacity_q4(v['stay'], b)
    v['capC0'] = capacity_q4(v['stay'], c, v['redeploy'])
    v['capD0'] = capacity_q4(v['stay'], d, v['redeploy'])
    for k in 'BCD':
        v['con' + k] = v['demand'] - v['cap' + k + '0']
        v['cap' + k + 'con'] = v['cap' + k + '0'] + v['con' + k]
        v['conCost' + k] = v['con' + k] * v['conQ']
    v['conBOver'] = v['conB'] - v['conMax']
    for k, cohorts in zip('ABCD', (a, b, c, d)):
        v['hy' + k] = hire_years(cohorts)
        v['sal' + k] = v['hy' + k] * v['loaded']
        v['rec' + k] = sum(n for _, n in cohorts) * v['recPerHire']
    v['totA'] = v['salA'] + v['recA']
    v['totB'] = v['salB'] + v['recB'] + v['conCostB']
    v['totC'] = v['salC'] + v['recC'] + v['conCostC'] + v['trainC'] + v['forgo']
    v['totD'] = v['salD'] + v['recD'] + v['conCostD'] + v['trainC'] + v['forgo']
    v['diffCD'] = (v['salC'] - v['salD']) + (v['conCostC'] - v['conCostD'])
    v['diffBC'] = (v['salC'] - v['salB']) + (v['recC'] - v['recB']) + (v['conCostC'] - v['conCostB']) + v['trainC'] + v['forgo']
    v['draftGrowthCost'] = v['growth'] * v['base']
    v['growthCost'] = v['growth'] * v['loaded']
    v['missing'] = v['growth'] * (v['loaded'] - v['base'])
    # Attrition at the higher rate, and the trigger under C: replace the extra leavers with quarter 3 hires, then contractors
    v['leaversHi'] = v['engStart'] * v['attrHi']
    v['extraLeavers'] = v['leaversHi'] - v['leavers']
    v['perPoint'] = F(v['engStart'], 100)
    v['capAHi'] = capacity_q4(v['engStart'] - v['leaversHi'], a)
    v['trigHire'] = v['extraLeavers']
    v['trigQ3'] = v['hC3'] + v['trigHire']
    assert v['trigQ3'] <= v['recMax']
    c_hi = [(1, v['recMax']), (2, v['recMax']), (3, v['trigQ3'])]
    out_hi = capacity_q4(v['engStart'] - v['leaversHi'], c_hi, v['redeploy'])
    v['trigGain'] = out_hi - (v['capC0'] - v['extraLeavers'])
    v['spareCon'] = v['conMax'] - v['conC']
    v['shortHi'] = v['demand'] - out_hi - v['conMax']
    v['rev1'] = v['rev0'] + v['rev0'] * v['revGrowth']
    v['share0Draft'] = F(v['engStart'] * v['base'], v['rev0'])
    v['share0'] = v['engStart'] * v['loaded'] / v['rev0']
    v['share1Draft'] = F(v['demand'] * v['base']) / v['rev1']
    v['share1'] = v['demand'] * v['loaded'] / v['rev1']
    return v

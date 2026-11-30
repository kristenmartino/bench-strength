"""BN-1 numbers, written separately from bn1.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(employees=2400, hrStaff=30, contractRec=8, hrisTeam=4, bench=F(17, 10), adpLo=F(3, 2), adpHi=F(9, 2))
    v.update(hrbp=6, hours=40, routinePct=F(3, 5), resolvePct=F(3, 4))
    v.update(loaded=130000, svcLic=120000, svcImpl=180000, advisers=4, advLoaded=85000)
    v.update(bLearn=1100000, bRecog=300000, bAds=400000, bAgency=900000, bHris=600000,
             bPayroll=350000, bBenAdmin=250000, bCounsel=300000)
    v.update(crit=16, ready=4, revenue=480000000, topArr=14400000)
    per100 = F(v['employees'], 100)                     # 24 hundreds of employees
    v['memoRatio'] = F(v['hrStaff']) / per100
    counted = {'HR payroll': v['hrStaff'], 'contract recruiters': v['contractRec'], 'HRIS team in IT': v['hrisTeam']}
    v['hrAll'] = sum(counted.values())
    v['trueRatio'] = F(v['hrAll']) / per100
    v['benchHeads'] = v['bench'] * per100
    gap = v['benchHeads'] - v['hrStaff']
    v['memoAsk'] = -((-gap.numerator) // gap.denominator)  # ceiling
    v['aboveBench'] = v['hrAll'] - v['benchHeads']
    # Partner time, partner by partner
    v['hrbpHrs'] = sum(v['hours'] for _ in range(v['hrbp']))
    v['routineHrs'] = v['hrbpHrs'] * v['routinePct']
    v['freedHrs'] = v['hrbp'] * v['hours'] * v['routinePct'] * v['resolvePct']
    v['freedFte'] = v['hrbp'] * v['routinePct'] * v['resolvePct']   # hours cancel
    v['hireCost'] = v['memoAsk'] * v['loaded']
    v['advCost'] = v['advisers'] * v['advLoaded']
    v['svcRun'] = v['svcLic'] + v['advCost']
    v['svcYear1'] = v['svcLic'] + v['advCost'] + v['svcImpl']
    v['saveRun'] = v['hireCost'] - v['svcRun']
    # Budget: list every line once, then add the duplicate the memo carried
    v['bPeople'] = v['hrStaff'] * v['loaded']
    v['bContract'] = v['contractRec'] * v['loaded']
    v['bPrograms'] = v['bLearn'] + v['bRecog'] + v['bAds'] + v['bAgency']
    v['bVendors'] = v['bPayroll'] + v['bBenAdmin'] + v['bAgency'] + v['bContract'] + v['bCounsel']
    lines_once = [v['bPeople'], v['bLearn'], v['bRecog'], v['bAds'], v['bAgency'], v['bHris'],
                  v['bPayroll'], v['bBenAdmin'], v['bContract'], v['bCounsel']]
    v['budgetTrue'] = sum(lines_once)
    v['budgetStated'] = v['budgetTrue'] + v['bAgency']
    v['perEmpStated'] = F(v['budgetStated'], v['employees'])
    v['perEmpTrue'] = F(v['budgetTrue'], v['employees'])
    v['noReady'] = v['crit'] - v['ready']
    v['noReadyPct'] = 1 - F(v['ready'], v['crit'])
    v['topShare'] = F(v['topArr'], v['revenue'])
    return v

"""BN-4 numbers, written separately from bn4.js. Builds the role list one role at a time; exact fractions."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(ft=180, pt=24, w1Agents=43, omMgr=5, w2=14, waveGap=60, warnMin=50, warnPct=F(33, 100), notice=60,
             mPool=60, layer=18, oPool=34, oCut=14, yPool=26, yCut=4, ukN=26, ukDays=30, muN=9, waiverDays=45, revokeDays=7,
             agentCost=78000, mgrCost=165000, ukCost=92000, muCost=110000, perRole=21000,
             dW1=1, cW1=3, mW2=3, mLayer=2, mUk=3, mMu=6)
    # One record per role: (id, cost, group, draft start month, corrected start month). The five Omaha managers are one
    # set of people; the draft lists them a second time under the layer line.
    roles = []
    for i in range(v['w1Agents']):
        roles.append(('om-a%d' % i, v['agentCost'], 'w1', v['dW1'], v['cW1']))
    for i in range(v['omMgr']):
        roles.append(('om-m%d' % i, v['mgrCost'], 'w1', v['dW1'], v['cW1']))
    for i in range(v['w2']):
        roles.append(('om-b%d' % i, v['agentCost'], 'w2', v['mW2'], v['mW2']))
    for i in range(v['layer'] - v['omMgr']):
        roles.append(('mg%d' % i, v['mgrCost'], 'layer', v['mLayer'], v['mLayer']))
    for i in range(v['ukN']):
        roles.append(('uk%d' % i, v['ukCost'], 'uk', v['mUk'], v['mUk']))
    for i in range(v['muN']):
        roles.append(('mu%d' % i, v['muCost'], 'mu', v['mMu'], v['mMu']))
    dup = [('om-m%d' % i, v['mgrCost'], 'layer', v['mLayer'], v['mLayer']) for i in range(v['omMgr'])]
    draft = roles + dup
    months = lambda m: 13 - m
    v['roles'] = len({r[0] for r in roles})
    v['draftRoles'] = len(draft)
    v['layerOther'] = sum(1 for r in roles if r[2] == 'layer')
    v['w1'] = sum(1 for r in roles if r[2] == 'w1')
    v['omN'] = sum(1 for r in roles if r[2] in ('w1', 'w2'))
    v['omShare'] = F(v['omN'], v['ft'])
    v['w1Cost'] = sum(r[1] for r in roles if r[2] == 'w1')
    v['w2Cost'] = sum(r[1] for r in roles if r[2] == 'w2')
    v['omCost'] = v['w1Cost'] + v['w2Cost']
    v['layerCost'] = sum(r[1] for r in draft if r[2] == 'layer')
    v['ukTotal'] = sum(r[1] for r in roles if r[2] == 'uk')
    v['muTotal'] = sum(r[1] for r in roles if r[2] == 'mu')
    v['run'] = sum(r[1] for r in roles)
    v['draftRun'] = sum(r[1] for r in draft)
    v['dbl'] = v['draftRun'] - v['run']
    v['draftOneTime'] = v['draftRoles'] * v['perRole']
    v['oneTime'] = v['roles'] * v['perRole']
    v['draftY1'] = sum(F(r[1] * months(r[3]), 12) for r in draft)
    v['y1'] = sum(F(r[1] * months(r[4]), 12) for r in roles)
    v['draftNet'] = v['draftY1'] - v['draftOneTime']
    v['net'] = v['y1'] - v['oneTime']
    v['oRate'] = F(v['oCut'], v['oPool'])
    v['yRate'] = F(v['yCut'], v['yPool'])
    v['skipGain'] = sum(F(r[1] * (months(r[3]) - months(r[4])), 12) for r in roles)
    v['warnLiab'] = sum(F(r[1] * v['notice'], 365) for r in roles if r[2] == 'w1')
    # Corrected year one by line, from the role records
    by = lambda grp: sum(F(r[1] * months(r[4]), 12) for r in roles if r[2] == grp)
    v['w1Y1'], v['w2Y1'], v['layerY1'], v['ukY1'], v['muY1'] = by('w1'), by('w2'), by('layer'), by('uk'), by('mu')
    assert v['w1Y1'] + v['w2Y1'] + v['layerY1'] + v['ukY1'] + v['muY1'] == v['y1']
    v['layerOtherCost'] = sum(r[1] for r in roles if r[2] == 'layer')
    v['moDW1'], v['moCW1'], v['moW2'] = months(v['dW1']), months(v['cW1']), months(v['mW2'])
    v['moLayer'], v['moUk'], v['moMu'] = months(v['mLayer']), months(v['mUk']), months(v['mMu'])
    v['oCutShare'] = F(v['oCut'], v['oCut'] + v['yCut'])
    v['oPoolShare'] = F(v['oPool'], v['oPool'] + v['yPool'])
    v.update(ukLo=20, ukHi=99, warnWindow=90, ptHours=20, monthsYear=12, daysYear=365)
    v['skipMonths'] = months(v['dW1']) - months(v['cW1'])
    return v

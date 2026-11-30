"""BN-5 numbers, written separately from bn5.js. Exact fractions; medians found by counting from both ends."""
from fractions import Fraction as F

PEERS = {  # company: (revenue, CEO target total pay), invented
    'A': (310, F(42, 10)), 'B': (390, F(48, 10)), 'C': (420, F(51, 10)), 'D': (455, F(54, 10)), 'E': (510, F(59, 10)),
    'F': (560, F(62, 10)), 'G': (610, F(66, 10)), 'H': (700, F(7)), 'I': (780, F(74, 10)), 'J': (880, F(79, 10)),
    'K': (260, F(39, 10)), 'L': (1200, F(105, 10)), 'M': (1600, F(128, 10)), 'N': (2100, F(146, 10)),
}
M = 10 ** 6


def middle(xs):
    """Median: drop the smallest and largest in pairs until one or two remain."""
    xs = sorted(xs)
    while len(xs) > 2:
        xs = xs[1:-1]
    return sum(xs, F(0)) / len(xs)


def values():
    v = {}
    for c, (r, p) in PEERS.items():
        v['rev' + c] = r * M
        v['pay' + c] = p * M
    v.update(revenue=480 * M, lo=F(1, 2), hi=2)
    v['revLo'] = v['revenue'] / 2
    v['revHi'] = v['revenue'] * 2
    inside = [c for c, (r, _) in PEERS.items() if v['revLo'] <= r * M <= v['revHi']]
    v['nAll'] = len(PEERS)
    v['nIn'] = len(inside)
    v['nOut'] = sum(1 for c, (r, _) in PEERS.items() if r * M < v['revLo'] or r * M > v['revHi'])
    v['medAll'] = middle([p for _, p in PEERS.values()]) * M
    v['medIn'] = middle([PEERS[c][1] for c in inside]) * M
    v['medRevAll'] = middle([F(r) for r, _ in PEERS.values()]) * M
    v['medRevIn'] = middle([F(PEERS[c][0]) for c in inside]) * M
    v.update(sal0=700000, bon0Pct=1, lti0=3600000, sal1=750000, bon1Pct=F(11, 10), sal2=725000, bon2Pct=1,
             psuPct=F(3, 5), maxPay=2, peerMin=12, peerMax=30, sop=F(68, 100), issLine=F(70, 100), feeExec=180000, feeOther=420000)
    v['bon0'] = v['sal0'] * v['bon0Pct']
    v['tot0'] = v['sal0'] + v['bon0'] + v['lti0']
    v['perf0'] = F(v['bon0'], v['tot0'])
    v['bon1'] = v['sal1'] * v['bon1Pct']
    v['tot1'] = v['medAll']
    v['lti1'] = v['tot1'] - v['sal1'] - v['bon1']
    v['rsu1'] = v['psu1'] = v['lti1'] / 2
    v['atRisk1'] = 1 - v['sal1'] / v['tot1']
    v['perf1'] = 1 - (v['sal1'] + v['rsu1']) / v['tot1']
    v['rise1'] = (v['tot1'] - v['tot0']) / v['tot0']
    v['bon2'] = v['sal2'] * v['bon2Pct']
    v['tot2'] = v['medIn']
    v['lti2'] = v['tot2'] - v['sal2'] - v['bon2']
    v['psu2'] = v['lti2'] * v['psuPct']
    v['rsu2'] = v['lti2'] * (1 - v['psuPct'])
    v['atRisk2'] = 1 - v['sal2'] / v['tot2']
    v['perf2'] = 1 - (v['sal2'] + v['rsu2']) / v['tot2']
    v['rise2'] = (v['tot2'] - v['tot0']) / v['tot0']
    v['salRise2'] = F(v['sal2'] - v['sal0'], v['sal0'])
    v['low2'] = v['tot2'] - v['bon2'] - v['psu2']                       # bonus and performance shares pay nothing
    v['high2'] = v['tot2'] + (v['maxPay'] - 1) * (v['bon2'] + v['psu2'])  # both pay at maximum
    v['thrPay'], v['tgtPay'] = 0, 1
    v['low1'] = v['tot1'] - v['bon1'] - v['psu1']
    v['high1'] = v['tot1'] + (v['maxPay'] - 1) * (v['bon1'] + v['psu1'])
    v['gapProp'] = v['medAll'] - v['medIn']
    v['feeAll'] = v['feeExec'] + v['feeOther']
    v['feeOtherShare'] = F(v['feeOther'], v['feeAll'])
    return v

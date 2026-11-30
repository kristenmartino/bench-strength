# Independent twin of math/shrm.js: exact fractions, Hamilton's method written as "hand out seats one at a time to the
# largest remaining fraction" with ties to the earlier item. Prints the same blueprint as JSON.
import json, os, sys
from fractions import Fraction as F
def hamilton(total, weights):
    w = [F(str(x)) for x in weights]; s = sum(w)
    quotas = [F(total) * x / s for x in w]
    seats = [int(q) for q in quotas]  # floor for non-negative
    rema = [(q - seats[i], -i) for i, q in enumerate(quotas)]
    while sum(seats) < total:
        k = max(range(len(rema)), key=lambda i: rema[i]); seats[k] += 1; rema[k] = (F(-1), rema[k][1])
    return seats
d = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'shrm.json')))
sj, fk, hr = hamilton(d['total'], [d['types']['sj'], d['types']['fk'], d['types']['hr']])
cl = hamilton(sj + fk, [c['weight'] for c in d['clusters']])
quota = [F(n) * sj / (sj + fk) for n in cl]
clsj = hamilton(sj, quota) if sum(quota) else [0]*len(cl)
dm = hamilton(hr, [x['weight'] for x in d['domains']])
out = {'total': d['total'], 'types': {'sj': sj, 'fk': fk, 'hr': hr}, 'clusters': {}, 'domains': {}, 'cells': {}}
for i, c in enumerate(d['clusters']):
    out['clusters'][c['id']] = {'n': cl[i], 'sj': clsj[i], 'fk': cl[i] - clsj[i]}
    a = hamilton(clsj[i], [1]*len(c['comps'])); b = hamilton(cl[i] - clsj[i], [1]*len(c['comps']))
    for j, name in enumerate(c['comps']): out['cells'][name] = {'group': c['id'], 'sj': a[j], 'fk': b[j], 'hr': 0}
for i, x in enumerate(d['domains']):
    out['domains'][x['id']] = {'n': dm[i]}
    a = hamilton(dm[i], [1]*len(x['areas']))
    for j, name in enumerate(x['areas']): out['cells'][name] = {'group': x['id'], 'sj': 0, 'fk': 0, 'hr': a[j]}
print(json.dumps(out))

"""Independent Python twin of math/workforce.js (BNN-1), written separately with exact fractions.

It tracks the starting staff and every hiring cohort as separate groups: a cohort hired in quarter q starts in quarter
q + 1 at the ramp rate, is fully productive from quarter q + 2, and only then begins to lose people to attrition. Prints
JSON: the plan count, every plan's [total, score], the do-nothing total, the best plan and the number of ties.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "workforce.json")))
Q = lambda x: F(str(x))
ATT, RAMP = Q(D["attrition"]), Q(D["ramp"])


def headcount(cohort_start, q, size):
    """Employees from a cohort of `size` that starts working in quarter cohort_start (1-based), seen in quarter q.
    Returns (full, ramping)."""
    if q < cohort_start:
        return F(0), F(0)
    if q == cohort_start and cohort_start > 1:
        return F(0), F(size)
    # starting staff are full from quarter 1; a hired cohort is full from cohort_start + 1
    first_full = 1 if cohort_start == 1 else cohort_start + 1
    return F(size) * (1 - ATT) ** (q - first_full), F(0)


def total(plan):
    hires = [D["hire"][plan[i]] for i in range(4)]
    cons = [D["contract"][plan[4 + i]] for i in range(4)]
    auto, up = plan[8], plan[9] == 1
    cost = F(0)
    if auto:
        cost += D["automation"]["cost"]
    if up:
        cost += D["upskill"]["cost"]
    for q in range(1, 5):
        full, ramping = headcount(1, q, D["start"])
        for k in range(1, 4):            # cohort hired in quarter k starts in quarter k + 1
            f, r = headcount(k + 1, q, hires[k - 1])
            full += f
            ramping += r
        up_fte = D["upskill"]["fte"] if up and q >= D["upskill"]["from"] else 0
        cut = D["automation"]["cut"] if auto and q >= auto + D["automation"]["lag"] else 0
        capacity = full + RAMP * ramping + cons[q - 1] + up_fte
        need = D["demand"][q - 1] - cut
        gap = max(F(0), need - capacity)
        cost += D["salary"] * (full + ramping) + D["fee"] * hires[q - 1] + D["contractCost"] * cons[q - 1]
        cost += D["upskill"]["uplift"] * up_fte + D["shortfall"] * gap
    return cost


def main():
    ranges = [range(4)] * 4 + [range(3)] * 4 + [range(3), range(2)]
    plans = {}
    for p in product(*ranges):
        plans["".join(map(str, p))] = total(p)
    t0 = plans["0" * 10]
    tb = min(plans.values())
    best = [k for k, v in plans.items() if v == tb]
    out = {k: [float(v), float(100 * (t0 - v) / (t0 - tb))] for k, v in plans.items()}
    print(json.dumps({"n": len(plans), "t0": float(t0), "best": best[0], "bestTotal": float(tb), "ties": len(best), "plans": out}))


if __name__ == "__main__":
    main()

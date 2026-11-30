"""Independent Python twin of math/merit.js (BNN-2), written separately with exact fractions.

It hands out promotions one person at a time down the eligible list, then prices each group: raises paid this year,
the expected number of leavers and their replacement cost, and the cost of the unexplained pay gap left. Prints JSON:
the plan count, the count within budget, the baseline (across-the-board) total, the best plan, ties, and every
within-budget plan's [total, score].
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "merit.json")))
q = lambda x: F(str(x))


def cost(levels):
    m = [D["merit"][levels[i]] for i in range(4)]
    promos = D["promo"][levels[4]]
    adj = D["gap"]["adjust"][levels[5]]
    promoted = {g["id"]: 0 for g in D["groups"]}
    order = [g for gid in D["promoFrom"] for g in D["groups"] if g["id"] == gid]
    for _ in range(promos):                      # one promotion at a time, to the first group with room
        for g in order:
            if promoted[g["id"]] < g["n"]:
                promoted[g["id"]] += 1
                break
    pay = F(0)
    replacement = F(0)
    for i, g in enumerate(D["groups"]):
        k = promoted[g["id"]]
        others = g["n"] - k
        leave = max(q(g["floor"]), q(g["base"]) - q(g["perPoint"]) * m[i])
        pay += F(others * g["salary"] * m[i], 100) + F(k * g["salary"] * D["promoRaise"], 100)
        expected_out = others * leave + k * q(D["promoLeave"])
        replacement += expected_out * q(g["replace"]) * g["salary"]
    pay += F(D["gap"]["n"] * D["gap"]["salary"] * adj, 100)
    penalty = (D["gap"]["points"] - adj) * D["gap"]["penalty"]
    return pay, pay + replacement + penalty


def main():
    ranges = [range(6)] * 4 + [range(4), range(3)]
    base_levels = [D["merit"].index(D["baseline"][i]) for i in range(4)] + [D["promo"].index(D["baseline"][4]), D["gap"]["adjust"].index(D["baseline"][5])]
    _, t0 = cost(base_levels)
    within = {}
    n = 0
    for lv in product(*ranges):
        n += 1
        pay, total = cost(lv)
        if pay <= D["budget"]:
            within["".join(map(str, lv))] = total
    tb = min(within.values())
    best = [k for k, v in within.items() if v == tb]
    print(json.dumps({"n": n, "within": len(within), "t0": float(t0), "best": best[0], "bestTotal": float(tb), "ties": len(best),
                      "plans": {k: [float(v), float(100 * (t0 - v) / (t0 - tb))] for k, v in within.items()}}))


if __name__ == "__main__":
    main()

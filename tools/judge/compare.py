#!/usr/bin/env python3
"""Решение по кругу: принять правку исправителя или откатить.

    python3 tools/judge/compare.py PREV_scores.json CUR_scores.json [--threshold 8.5]

Печатает JSON: {"decision": "accept"|"reject", "passed": bool, "reasons": [...], "table": "..."}.

Правила (одинаковые каждый круг, модель их не толкует):
- откат, если итог упал больше чем на NOISE (шум оценки судьи);
- откат, если критичных замечаний стало больше;
- откат, если любой аспект упал на 2 балла и больше;
- иначе правка принимается.
- «порог пройден» = итог >= threshold и критичных замечаний 0.
"""
import argparse
import json
import pathlib

NOISE = 0.2
DROP = 2


def load(p: str) -> dict:
    return json.loads(pathlib.Path(p).read_text())


def crit(s: dict) -> int:
    return sum(1 for i in s.get("issues", []) if i.get("severity") == "критично")


def score(s: dict, k: str):
    v = s["aspects"].get(k)
    return v.get("score") if isinstance(v, dict) else v


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("prev")
    ap.add_argument("cur")
    ap.add_argument("--threshold", type=float, default=8.5)
    a = ap.parse_args()
    prev, cur = load(a.prev), load(a.cur)
    reasons = []
    if cur["overall"] < prev["overall"] - NOISE:
        reasons.append(f"итог упал: {prev['overall']} → {cur['overall']}")
    if crit(cur) > crit(prev):
        reasons.append(f"критичных стало больше: {crit(prev)} → {crit(cur)}")
    rows = ["| Аспект | было | стало |", "|---|---|---|"]
    for k in sorted(set(prev["aspects"]) | set(cur["aspects"]), key=lambda x: int(x[1:])):
        p, c = score(prev, k), score(cur, k)
        rows.append(f"| {k} | {p} | {c} |")
        if isinstance(p, (int, float)) and isinstance(c, (int, float)) and p - c >= DROP:
            reasons.append(f"{k} упал на {p - c}: {p} → {c}")
    rows.append(f"| **итог** | {prev['overall']} | {cur['overall']} |")
    rows.append(f"| критичных | {crit(prev)} | {crit(cur)} |")
    decision = "reject" if reasons else "accept"
    passed = decision == "accept" and cur["overall"] >= a.threshold and crit(cur) == 0
    print(json.dumps({"decision": decision, "passed": passed, "reasons": reasons, "table": "\n".join(rows)},
                     ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()

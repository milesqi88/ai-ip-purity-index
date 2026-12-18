#!/usr/bin/env python3
"""
Example: Filter clean cloud/VPS providers from data/index.json (stdlib only).

Usage:
  python3 examples/query_index.py
  python3 examples/query_index.py --max-taint 15 --min-native 50
"""
import argparse
import json
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "index.json"


def main() -> None:
    parser = argparse.ArgumentParser(description="Filter AI IP Purity Index providers.")
    parser.add_argument("--max-taint", type=float, default=20.0, help="Max blacklist/abuse %%")
    parser.add_argument("--min-native", type=float, default=0.0, help="Min native IP %%")
    parser.add_argument("--min-samples", type=int, default=100, help="Min sample count")
    args = parser.parse_args()

    index = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    print(f"Snapshot: {index['generatedAt']} ({index['summary']['totalIpsAnalyzed']:,} total IPs)\n")

    matches = [
        p
        for p in index["providers"]
        if p["sampleCount"] >= args.min_samples
        and p["blacklistAbusePct"] <= args.max_taint
        and p["nativeIpPct"] >= args.min_native
    ]
    matches.sort(key=lambda p: (p["blacklistAbusePct"], -p["medianPurity"]))

    print(f"{'Provider':<22} {'Samples':>8} {'Med':>5} {'Taint%':>8} {'Native%':>8} {'AI Usable%':>11}")
    print("-" * 68)
    for p in matches:
        ai_pct = p["scenarios"]["ai"]["usablePct"]
        print(
            f"{p['name']:<22} {p['sampleCount']:>8,} {p['medianPurity']:>5} "
            f"{p['blacklistAbusePct']:>7.1f}% {p['nativeIpPct']:>7.1f}% {ai_pct:>10.1f}%"
        )


if __name__ == "__main__":
    main()

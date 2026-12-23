#!/usr/bin/env python3
"""Lists the credit ledger lines the app logged (getCreditHistory in the newest live logcat) from a given UTC time on, once each.
Serves TC-065, TC-163, TC-167 and the refund checks of R1-f. Open Credit Details on the phone first.
Usage: python3 tools/ledger-lines.py 2026-12-22T06:30 [--returned]   (phone time is UTC+8)"""
import sys, re, pathlib
D = pathlib.Path(__file__).resolve().parent.parent / 'logs/.live'
f = max(D.glob('logcat-*.txt'), key=lambda p: p.stat().st_mtime)
seen = set()
for l in open(f, errors='replace'):
    if 'getCreditHistory' not in l: continue
    for u, fe, cat, t, det in re.findall(r'creditUsage=(-?\d+), featureId=(\w+).*?category=(\w+),.*?createTime=([\d:T-]+).*?detail=(.*?), eventId', l):
        if t >= sys.argv[1] and ('--returned' not in sys.argv or cat != 'consume'): seen.add((t, u, cat, fe, det))
for s in sorted(seen): print(*s)

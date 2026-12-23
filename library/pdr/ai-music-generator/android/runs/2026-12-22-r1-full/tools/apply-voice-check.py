#!/usr/bin/env python3
"""Puts the user's voice check (REQ-004, 2026-12-22) on TC-068 to TC-105 through run-log.ts set. Run only between segments (run-log has no lock).
Pass where only the voice was open; TC-084, TC-085, TC-092, TC-093 stay Inconclusive for the language. Running it twice changes nothing.
Usage, from the repo root: python3 <run dir>/tools/apply-voice-check.py [--dry]"""
import csv, os, re, subprocess, sys
R = os.path.relpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
LANG = {'TC-084': 'Hindi', 'TC-085': 'Hindi', 'TC-092': 'Malay', 'TC-093': 'Malay'}
for x in list(csv.DictReader(open(R + '/results.csv', encoding='utf-8-sig'))):
    n = int(x['ID'][3:])
    if not 68 <= n <= 105 or 'REQ-004' in x['Actual']: continue
    v = 'Female' if n % 2 == 0 else 'Male'
    assert x['Result'] == 'Inconclusive' and re.search(rf'「Vocal」 on, {v},', x['Actual']), x['ID']
    body = re.sub(r'^(Only the voice by ear is open; the rest is as expected|The voice and the language by ear are open; the rest is as expected|The voice by ear is open, and a Malay speaker should confirm the language; nothing seen is wrong)\.\s*', '', x['Actual'])
    assert body != x['Actual'], x['ID']
    body = body.replace('Not settled: ', 'Tool reading, settled by the user below: ')
    heard = f'the singer is {v.lower()}, as asked (heard by the user 2026-12-22, REQ-004)'
    res, head = ('Inconclusive', f'Only the language is open: a {LANG[x["ID"]]} speaker should confirm it; {heard}.') if x['ID'] in LANG else ('Pass', f'As expected: {heard}.')
    ev = [e for e in re.split(r'[;\s|]+', x['Evidence']) if e]
    print(x['ID'], res, head, len(ev))
    if '--dry' not in sys.argv: subprocess.run(['node', 'scripts/run-log.ts', R, 'set', x['ID'], res, head + ' ' + body, *ev], check=True, stdout=subprocess.DEVNULL)

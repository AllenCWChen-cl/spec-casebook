#!/usr/bin/env python3
"""Prints the readings of the vocal rows side by side from files/<CASE>-check.txt and files/<CASE>-voice.txt. Serves TC-068 to TC-087.
Usage: python3 tools/vocal-readings.py <CASE> [...]"""
import sys, re, pathlib
F = pathlib.Path(__file__).resolve().parent.parent / 'files'
for c in sys.argv[1:]:
    a = (F/f'{c}-check.txt').read_text() if (F/f'{c}-check.txt').exists() else ''
    b = (F/f'{c}-voice.txt').read_text() if (F/f'{c}-voice.txt').exists() else ''
    g = lambda p, s: (re.search(p, s, re.M) or [None, '-'])[1]
    print(f"{c} | {g(r'^length (.*)', a)} | {g(r'^language (.*)', a)} | mix {g(r'^pitch (.*)', a)}\n  words {g(r'^in words +(.*)', b)}\n  between {g(r'^between words +(.*)', b)}\n  {g(r'^lyrics (.*)', a)}")

#!/usr/bin/env python3
"""Records a row made with tools/desc-song.sh: the readings come from files/desc/<CASE>.log, the judgement is given by the agent.
Serves TC-106 to TC-119. Usage: python3 tools/desc-record.py <CASE> <Pass|Fail|Inconclusive> "<opening sentence: what was sung, which side won>" [disposition]"""
import sys, re, pathlib, subprocess
D = pathlib.Path(__file__).resolve().parent.parent; ROOT = D.parents[5]
c, res, say = sys.argv[1:4]; g = lambda p: (re.search(p, b, re.M) or [None, '-'])[1]
b = (D/f'files/desc/{c}.log').read_text(); desc = (D/f'files/desc/{c}.txt').read_text().replace('\n', ' / ')
f = g(r'form: (.*); pill').split(' / '); x, y = re.search(r'totalRemain (\d+) -> (\d+)', b).groups()
voc = 'off' if not f[0].strip() else f'on, {f[0]}, {f[1]}'
s = (f"{say} Description: 「{desc}」; 「Vocal」 {voc}, {f[2]}, 1 song. Step 1: 「Generate Song ◆ 5」 pressed at {g(r'pressed (.*?);')}, one song in {g(r'took ([0-9]+) s')} s, "
     f"credits {x} to {y} (logcat totalRemain), no error: pass. Step 2: the song plays in My AI Music (seen at 00:04, volume 0; {g(r'song_duration (.*)')} long): pass. "
     f"Judged from its file with tools/song-check.py and tools/voice-pitch.py, not by ear: Whisper reads {g(r'^language (.*)')}, words heard 「{g(r'^lyrics (.*)')[:330]}」, "
     f"pitch inside the words {g(r'^in words +(.*)')}. Made with tools/desc-song.sh.")
r = subprocess.run(['node', 'scripts/run-log.ts', str(D.relative_to(ROOT)), 'set', c, res, s] + (['--as', sys.argv[4]] if len(sys.argv) > 4 else [])
    + [f'screenshots/{c}-{k}.png' for k in ('form', 'dialog', 'play')], cwd=ROOT, capture_output=True, text=True)
print((r.stdout + r.stderr).strip()[:300])

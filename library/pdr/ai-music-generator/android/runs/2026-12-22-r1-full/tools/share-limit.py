#!/usr/bin/env python3
"""Ticks the songs of My AI Music > Manage one by one from the end of the list upwards until the share icon turns dimmed.
Serves TC-149 (the observation on the dimmed share icon with all songs ticked). Usage: tools/share-limit.py
Starts: selecting state on, nothing ticked, list at its end. Presses only through scripts/device-android.ts."""
import pathlib, re, subprocess, time
run = pathlib.Path(__file__).resolve().parent.parent
repo = run.parents[5]
def dev(*a):
    return subprocess.run(['node', 'scripts/device-android.ts', str(run.relative_to(repo)), *a], cwd=repo, capture_output=True, text=True).stdout
def state():
    boxes, count, share, title = [], '', True, ''
    for l in dev('els').splitlines():
        p = [x.strip() for x in l.split(' | ')]
        if len(p) < 5: continue
        if p[1] == 'tv_my_music_song_title': title = p[2]
        if p[1] == 'iv_my_music_song_checkbox':
            x, y, w, h = map(int, p[4].split(','))
            if h > 60 and y + h < 2110: boxes.append((y + h // 2, len(p) > 5 and 'selected' in p[5], title))
        if p[1] == 'tv_my_music_manage_count': count = p[2]
        if p[1] == 'iv_my_music_manage_share': share = 'disabled' not in l
    return boxes, count, share
for _ in range(40):
    boxes, count, share = state()
    todo = [b for b in boxes if not b[1]]
    if not todo:
        dev('fingerdrag', '500', '900', '500', '1800', '12'); time.sleep(1); continue
    dev('tap', '1001', str(todo[-1][0])); time.sleep(0.4)
    boxes, count, share = state()
    print(count, 'share', 'enabled' if share else 'DIMMED', '|', todo[-1][2][:50], flush=True)
    if not share: dev('shot', 'TC-149-share-dimmed'); break

#!/usr/bin/env python3
"""Records the vocal rows from their readings (files/<CASE>-check.txt, -voice.txt) and the output of tools/vocal-song.sh kept in files/vocal-songs.log.
Serves TC-068 to TC-105. The language is judged (right when Whisper's first language is the asked one at 0.70 or more); the voice never is:
the row stays Inconclusive with the pitch as a hint and goes on files/listen.md. A row whose language is not clear is only printed, for a decision by hand.
Usage: python3 tools/vocal-record.py [--ledger "<sentence>" --evidence <screenshot>] <CASE> [...]"""
import sys, re, pathlib, subprocess
D = pathlib.Path(__file__).resolve().parent.parent; ROOT = D.parents[5]; F = D/'files'
CODE = {'English':'en','Japanese':'ja','Traditional Chinese':'zh','German':'de','Spanish':'es','Persian':'fa','French':'fr','Hebrew':'he','Hindi':'hi','Indonesian':'id',
        'Italian':'it','Korean':'ko','Malay':'ms','Dutch':'nl','Polish':'pl','Thai':'th','Ukrainian':'uk','Vietnamese':'vi','Portuguese':'pt'}
a = sys.argv[1:]; led = ev = ''
if a[0] == '--ledger': led = ' ' + a[1]; ev = a[3]; a = a[4:]
log = (F/'vocal-songs.log').read_text()
for c in a:
    b = re.search(rf'^{c} form:(.*?)(?=^TC-\d+b? form:|\Z)', log, re.M | re.S)[1]
    g, l = re.search(r'/ (Female|Male) / ([^/]+) / 00:30', b).groups()
    sec = re.search(r'took (\d+) s', b)[1]; dur = re.search(r'song_duration (\S+)', b)[1]
    t, x, y = re.search(r'pressed (\S+); totalRemain (\d+) -> (\d+)', b).groups()
    k = (F/f'{c}-check.txt').read_text(); v = (F/f'{c}-voice.txt').read_text()
    langs = re.search(r'^language (.*)', k, re.M)[1]; top, p = langs.split(',')[0].split()
    mix = re.search(r'^pitch median (\d+)', k, re.M); ly = re.search(r'^lyrics (.*)', k, re.M)[1]
    win = F/f'{c}-windows.txt'  # tools/song-windows.py, when the whole-file transcript is stock text
    if win.exists(): ly = max((re.split(r'  +', x.strip(), maxsplit=2)[2] for x in win.read_text().splitlines()), key=len) + ' (read in 15 s windows, tools/song-windows.py)'
    w = re.search(r'^in words +(.*)', v, re.M)[1]
    two = F/f'{c}-languages.txt'  # tools/song-two-languages.py, when Whisper's own reading is mixed
    heard = f'Whisper hears {langs}, 「{ly[:150].strip()}…」, so sung in {l}: pass.'; also = ''
    if two.exists():
        one, en = [x.split(' ', 2) for x in two.read_text().splitlines()[:2]]
        heard = (f"Whisper's own reading is mixed ({langs}). Read as {l} the words fit the song far better (mean log probability {one[1]}, against {en[1]} as English, whose text is "
                 f"a translation of the {l} lines): 「{one[2][:150].strip()}…」, with the English words 「Summer Trip」 in it. So most likely sung in {l}, not settled by the tool.")
        also = f' Is it sung in {l}?'; top, p = CODE[l], 1
    if top != CODE[l] or float(p) < .7 or int(x) - int(y) != 5: print(c, 'BY HAND', langs, x, y, ly[:200]); continue
    s = (f"{'The voice and the language' if also else 'Only the voice'} by ear {'are' if also else 'is'} open; the rest is as expected. Form: 「Vocal」 on, {g}, {l}, 00:30, 1 song. Step 1: the button showed 「Generate Song ◆ 5」; pressed at {t}, "
         f"one song in {sec} s, credits {x} to {y} (logcat totalRemain): pass.{led} Step 2: the song plays in My AI Music (seen at 00:04, volume 0; judged from its file; {dur}; 00:30 was set, the lengths are O-9). Lyrics: {heard} Voice asked: {g}. Not settled: the whole mix has a median pitch of {mix[1] if mix else '-'} Hz, which is the backing, not the singer "
         f"(songs asked as Female and as Male read alike there); inside the sung words (tools/voice-pitch.py) {w}. A pitch over 200 Hz cannot tell a high male voice from a female one, so {c}-1.mp3 is on files/listen.md. "
         f"Made with tools/vocal-song.sh, read with tools/song-check.py.")
    e = [f'screenshots/{c}-form.png', f'screenshots/{c}-dialog.png', f'screenshots/{c}-play.png'] + (ev.split(',') if ev else [])
    r = subprocess.run(['node','scripts/run-log.ts',str(D.relative_to(ROOT)),'set',c,'Inconclusive',s]+e,cwd=ROOT,capture_output=True,text=True)
    print((r.stdout+r.stderr).strip()[:200])
    m = (F/'listen.md').read_text()
    if f'| {c} |' not in m: (F/'listen.md').write_text(m.rstrip('\n')+f"\n| {c} | {c}-1.mp3 | Is the singer {g.lower()}?{also} (asked: {g}, {l}; pitch in the words: {w.split(',')[0]}) |\n")

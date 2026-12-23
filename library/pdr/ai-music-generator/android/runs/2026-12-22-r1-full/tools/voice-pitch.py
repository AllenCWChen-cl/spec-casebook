#!/usr/bin/env python3
"""Pitch of the singer rather than of the whole mix, for rows that name a male or female voice (song-check.py's median also counts bass and guitar).

Serves TC-068 to TC-087. Takes the word times Whisper hears, keeps the centre of the stereo picture (a mask of mid against side), removes
what repeats (librosa's nearest-neighbour vocal separation), and reads the pitch only inside the words. 「between words」 is the same reading where
nobody sings: when both are alike, the reading is the instruments' and proves nothing. Prints the share of frames under 165 Hz and over 200 Hz.

Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/voice-pitch.py <song file> [...]
"""
import sys, subprocess, numpy as np, librosa, mlx_whisper
SR = 22050
def desc(x):
    if len(x) < 15: return f'too few frames ({len(x)})'
    q = np.percentile(x, [25, 50, 75])
    return f'median {q[1]:.0f} Hz, 25-75 % {q[0]:.0f}-{q[2]:.0f}, <165 {np.mean(x<165)*100:.0f} %, >200 {np.mean(x>200)*100:.0f} %, {len(x)} frames'
for f in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    y = np.frombuffer(raw, np.float32).reshape(-1, 2).T
    L, Rr = librosa.stft(y[0]), librosa.stft(y[1])
    M, S = (L + Rr) / 2, (L - Rr) / 2
    centre = np.abs(M)**2 / (np.abs(M)**2 + 4*np.abs(S)**2 + 1e-9)
    mag = np.abs(M) * centre
    bg = np.minimum(mag, librosa.decompose.nn_filter(mag, aggregate=np.median, metric='cosine', width=int(librosa.time_to_frames(2, sr=SR))))
    mask = librosa.util.softmask(mag - bg, 4 * bg, power=2)
    fr = librosa.fft_frequencies(sr=SR); mask[(fr < 90)] = 0
    v = librosa.istft(M * centre * mask, length=y.shape[1])
    r = mlx_whisper.transcribe(f, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', condition_on_previous_text=False, word_timestamps=True)
    f0, vo, pr = librosa.pyin(v, fmin=85, fmax=700, sr=SR)
    t = librosa.times_like(f0, sr=SR); inw = np.zeros(len(t), bool)
    for s in r['segments']:
        for w in s.get('words', []): inw |= (t >= w['start']) & (t <= w['end'])
    ok = (~np.isnan(f0)) & (pr > .3)
    print(f"== {f.split('/')[-1]}\nin words      {desc(f0[ok & inw])}\nbetween words {desc(f0[ok & ~inw])}")

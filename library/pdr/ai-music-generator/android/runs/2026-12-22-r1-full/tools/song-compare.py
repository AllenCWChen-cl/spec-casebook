#!/usr/bin/env python3
"""Are songs different, and what are they like? Prints per song tempo, percussive share, spectral centroid; then for each pair the
chroma/mel correlation (same recording is about 1.00). Serves TC-052, TC-058, TC-060.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/song-compare.py <file> [...]"""
import sys, itertools, numpy as np, librosa
d = {}
for f in sys.argv[1:]:
    y, sr = librosa.load(f, sr=22050)
    h, p = librosa.effects.hpss(y)
    t = float(np.atleast_1d(librosa.beat.beat_track(y=y, sr=sr)[0])[0])
    c = librosa.feature.chroma_cqt(y=h, sr=sr).mean(axis=1)
    key = 'C C# D D# E F F# G G# A A# B'.split()[int(c.argmax())]
    print(f"{f.split('/')[-1]}: {len(y)/sr:.1f} s, tempo {t:.0f}, strongest note {key}, percussive share {np.sum(p**2)/np.sum(y**2):.2f}, centroid {librosa.feature.spectral_centroid(y=y, sr=sr).mean():.0f} Hz, high (>4k) share {(lambda S: S[librosa.fft_frequencies(sr=sr)>4000].sum()/S.sum())(np.abs(librosa.stft(y))**2):.3f}")
    d[f] = librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=sr, n_mels=40))
for a, b in itertools.combinations(d, 2):
    n = min(d[a].shape[1], d[b].shape[1])
    x, z = (d[k][:, :n] - d[k][:, :n].mean(axis=1, keepdims=True) for k in (a, b))
    print(f"{a.split('/')[-1]} / {b.split('/')[-1]}: frame correlation {np.corrcoef(x.ravel(), z.ravel())[0,1]:.2f}")

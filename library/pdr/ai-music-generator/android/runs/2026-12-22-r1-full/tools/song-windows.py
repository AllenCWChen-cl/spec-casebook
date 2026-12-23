#!/usr/bin/env python3
"""Reads a song in 15-second windows, for a song whose whole-file transcript is empty or stock text (「PYM JBZ」, 「Untertitelung des ZDF」).
Serves TC-079 and any vocal row like it. Per window: the language Whisper hears with its probability and the words, no language forced.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/song-windows.py <song file>"""
import sys, numpy as np, mlx.core as mx, mlx_whisper
from mlx_whisper.audio import load_audio, log_mel_spectrogram, pad_or_trim, N_FRAMES
from mlx_whisper.transcribe import ModelHolder
REPO = 'mlx-community/whisper-large-v3-turbo'
a = np.array(load_audio(sys.argv[1])); m = ModelHolder.get_model(REPO, mx.float16)
for s in range(0, max(1, len(a)//16000 - 5), 10):
    x = a[s*16000:(s+15)*16000]
    mel = pad_or_trim(log_mel_spectrogram(mx.array(x), n_mels=m.dims.n_mels), N_FRAMES, axis=-2).astype(mx.float16)
    _, p = m.detect_language(mel); k = max(p, key=p.get)
    r = mlx_whisper.transcribe(x, path_or_hf_repo=REPO, condition_on_previous_text=False)
    print(f"{s:3d}-{s+15} s  {k} {p[k]:.2f}  {r['text'].strip()[:160]}")

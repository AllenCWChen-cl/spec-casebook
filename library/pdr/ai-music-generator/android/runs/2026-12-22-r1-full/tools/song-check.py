#!/usr/bin/env python3
"""What a generated song sounds like, for rows that name a sung language, a voice, or no voice (the agent cannot hear).

Prints the length, the language Whisper hears (top three with probabilities over three windows), the lyrics it hears, and the
median pitch of the voiced frames after a harmonic split. A pitch is a hint, not a proof: clear male singing sits under about
165 Hz, clear female singing over about 200 Hz; between them, or with loud instruments, record the voice as unclear and put
the file on the list for the user to listen to. Instrumental music still gets a language and invented lyrics: a 17.0.0
instrumental read 「en 0.86」, 「Thank you. Thank you. Bye.」, no_speech 0.00, 12 % voiced (2026-12-22). So singing is shown only by lyrics
that are real lines on the song's subject; a few stock phrases and a low voiced share mean no singing.

Usage (Whisper lives outside the repo, installed 2026-12-22):
  ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/song-check.py <song file> [...]
"""
import sys, numpy as np, mlx.core as mx, mlx_whisper, librosa
from mlx_whisper.audio import load_audio, log_mel_spectrogram, pad_or_trim, N_FRAMES
from mlx_whisper.transcribe import ModelHolder
REPO = 'mlx-community/whisper-large-v3-turbo'
for f in sys.argv[1:]:
    a = np.array(load_audio(f)); n = len(a) / 16000
    print(f'== {f}\nlength {n:.1f} s')
    m = ModelHolder.get_model(REPO, mx.float16); tot = {}
    starts = sorted({0, int(max(0, n / 2 - 15)), int(max(0, n - 30))})
    for s in starts:
        mel = pad_or_trim(log_mel_spectrogram(mx.array(a[s * 16000:(s + 30) * 16000]), n_mels=m.dims.n_mels), N_FRAMES, axis=-2).astype(mx.float16)
        _, p = m.detect_language(mel)
        for k, v in p.items(): tot[k] = tot.get(k, 0) + v / len(starts)
    print('language', ', '.join(f'{k} {v:.2f}' for k, v in sorted(tot.items(), key=lambda x: -x[1])[:3]))
    r = mlx_whisper.transcribe(f, path_or_hf_repo=REPO, condition_on_previous_text=False)
    print(f"transcribed as {r['language']}; no_speech {np.mean([s['no_speech_prob'] for s in r['segments']] or [1]):.2f}")
    print('lyrics', r['text'].strip()[:900])
    h = librosa.effects.harmonic(a, margin=4)
    f0, v, pr = librosa.pyin(h, fmin=75, fmax=700, sr=16000)
    ok = f0[(~np.isnan(f0)) & (pr > .5)]
    print(f'pitch median {np.median(ok):.0f} Hz, 25-75 % {np.percentile(ok,25):.0f}-{np.percentile(ok,75):.0f} Hz, {len(ok)/len(f0)*100:.0f} % voiced' if len(ok) else 'pitch: no voiced frames')

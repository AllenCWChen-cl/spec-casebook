#!/usr/bin/env python3
"""Transcribes a song as each named language and prints the words with Whisper's mean log probability (nearer 0 = surer), for a song whose
language reading is mixed: Whisper can hear Hindi and write its English translation. Serves TC-084, TC-085.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/song-two-languages.py <song file> <code> <code>"""
import sys, mlx_whisper
for l in sys.argv[2:]:
    r = mlx_whisper.transcribe(sys.argv[1], path_or_hf_repo='mlx-community/whisper-large-v3-turbo', language=l, condition_on_previous_text=False)
    print(f"{l} {sum(s['avg_logprob'] for s in r['segments'])/max(1,len(r['segments'])):.2f} {r['text'].strip()[:600]}")

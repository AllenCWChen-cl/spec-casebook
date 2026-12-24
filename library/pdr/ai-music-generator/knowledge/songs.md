# Generated songs

## KF-008 Generated songs can be shorter or longer than requested
- kind: quirk · platform: android · use: run, ebug · tags: length, duration, vocal
- source: AI Music Generator Android run 2026-12-22-r1-full O-9, O-15, O-18, O-22, TC-061, TC-168 / AI Music Generator Android A53 2026-12-24-r2-full O-7, O-10, O-13, O-16, O-20 (I-412) · verified: 17.1.0 build 2612211 (2026-12-24)

At 00:30, 25 of 38 R2-d/e vocal songs exceeded 40 s. One R1 instrumental reached 02:24. DRA262612P0260 covers overlong 00:30 outputs.
At 01:30, R1 songs ran 01:22–01:29. One of five identical three-image requests in R2 produced just 68.937 s.
Measure each file separately. These observations establish no tolerance for the estimated length.

## KF-009 Whether the description or the settings win is not consistent
- kind: question · platform: android · use: analysis, run · tags: vocal, language, lyrics, prompt
- source: AI Music Generator Android run 2026-12-22-r1-full O-23, TC-106 – TC-119 (Q-25, for PM; one song each) / AI Music Generator Android A53 2026-12-24-r2-full O-17, TC-106–119 (I-409, Q-25) · verified: 17.1.0 build 2612211 (2026-12-24)

Plain prompts followed the language setting. Explicit language requests followed the prompt. Chinese lyrics with 「English」 stayed in Mandarin,
and English lyrics with 「Traditional Chinese」 were translated into Mandarin. 「Vocal」 off and prompts asking for no vocals both yielded
instrumentals. Length was closer to the setting. Both R2 singers sounded closer to the selected gender despite R1 pitch estimates suggesting
the prompt. The results are examples only. PM has yet to define precedence.

## KF-010 Whisper alone does not settle a song's language
- kind: howto · platform: both · use: run, ebug · tags: whisper, language, vocal, tools
- source: AI Music Generator Android run 2026-12-22-r1-full O-17, O-20, TC-079, TC-084, TC-085, TC-092, TC-093 / AI Music Generator Android A53 2026-12-24-r2-full TC-084, TC-085, TC-092, TC-093, TC-118 · verified: 17.1.0 build 2612211 (2026-12-24)

Whisper named Hindi songs English (and wrote a translation) and Malay ones Indonesian, and puts stock captions over music without words.
Before calling a language wrong, read the song as each candidate language and in 15 s windows (the run's `tools/song-two-languages.py`,
`tools/song-windows.py`). Check Malay vocabulary such as jom, hujung and tingkap. An instrumental in R2 produced 241 spurious words.
R2 listening judgments for Hindi and Malay lacked independent native-speaker confirmation.

## KF-011 Pitch is a hint, not proof, of the singer's gender
- kind: howto · platform: both · use: run, ebug · tags: pitch, voice, vocal, tools
- source: AI Music Generator Android run 2026-12-22-r1-full O-16, O-19, TC-068 – TC-105; the user's listening check (REQ-004, 2026-12-22) / AI Music Generator Android A53 2026-12-24-r2-full TC-084, TC-092, TC-114, TC-115 (I-409) · verified: 17.1.0 build 2612211 (2026-12-24)

The backing can dominate pitch even inside sung words. R1 songs the user checked by ear gave 327–441 Hz for Female and 223–332 Hz for Male.
In R2 the TC-114 lead sounded male at 347 Hz inside words and 350 Hz between them. Listen to the lead before judging a mismatch.
Neither the pitch of the mix nor a fixed pitch cutoff identifies the singer reliably.

## KF-015 Internal silence followed by more music in the original MP3
- kind: risk · platform: android · use: analysis, run, ebug · tags: ai-music, silence, audio, playback
- source: AI Music Generator Android A53 2026-12-24-r2-full O-11, O-18, O-23 (I-412, ISS-AMG-22) · verified: 17.1.0 build 2612211 (2026-12-24)

Seven of the first 55 R2 outputs at 00:30 through R2-g had internal silence followed by more audio, including both TC-121 instrumentals.
Check the original MP3 with FFmpeg `silencedetect=n=-55dB:d=1` and listen across each gap. These parameters describe the measurement only.
Track this separately from duration differences (KF-008).

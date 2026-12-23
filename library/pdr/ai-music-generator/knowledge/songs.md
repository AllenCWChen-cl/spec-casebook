# Generated songs

## KF-008 Songs often run past the length asked
- kind: quirk · platform: android · use: run, ebug · tags: length, duration, vocal
- source: AI Music Generator Android run 2026-12-22-r1-full O-9, O-15, O-18, O-22, TC-061, TC-168 · verified: 17.1.0 build 2612211 (2026-12-22)

At 01:30 songs came out 01:22–01:29. At 00:30, sung songs ran 00:29–01:22 (most over 00:35) and one instrumental 02:24; the same form can be right
on the next try. Drafted ISS-AMG-07: add new cases to it rather than filing again.

## KF-009 Whether the description or the settings win is not consistent
- kind: question · platform: android · use: analysis, run · tags: vocal, language, lyrics, prompt
- source: AI Music Generator Android run 2026-12-22-r1-full O-23, TC-106 – TC-119 (Q-25, for PM; one song each) · verified: 17.1.0 build 2612211 (2026-12-22)

The setting won over a description merely written in another language, for 「Vocal」 off and for the length. The description won when it names a
language or asks for no voice. Typed Chinese lyrics with 「English」 were sung as written; typed English lyrics with 「Traditional Chinese」 were
translated. No message says so. Who wins for the singer's gender is open (pitch suggests the description).

## KF-010 Whisper alone does not settle a song's language
- kind: howto · platform: both · use: run, ebug · tags: whisper, language, vocal, tools
- source: AI Music Generator Android run 2026-12-22-r1-full O-17, O-20, TC-079, TC-084, TC-085, TC-092, TC-093 · verified: 17.1.0 build 2612211 (2026-12-22)

Whisper named Hindi songs English (and wrote a translation) and Malay ones Indonesian, and puts stock captions over music without words.
Before calling a language wrong, read the song as each candidate language and in 15 s windows (the run's `tools/song-two-languages.py`,
`tools/song-windows.py`); tell Malay by its own words (hujung, tingkap, kurnia). A speaker still confirms Hindi and Malay.

## KF-011 Pitch is a hint, not proof, of the singer's gender
- kind: howto · platform: both · use: run, ebug · tags: pitch, voice, vocal, tools
- source: AI Music Generator Android run 2026-12-22-r1-full O-16, O-19, TC-068 – TC-105; the user's listening check (REQ-004, 2026-12-22) · verified: 17.1.0 build 2612211 (2026-12-22)

The pitch of the whole mix (`tools/song-check.py`) is the backing's and says nothing. Read inside the sung words (`tools/voice-pitch.py`),
songs whose singer the user confirmed by ear gave 327–441 Hz for Female and 223–332 Hz for Male: clear outside 325–335 Hz, but the ranges touch, so a
value near 330 Hz, or one that contradicts the setting, needs an ear.

# Observations — 2026-12-24-r2-full

## O-1 · tooling · TC-016 · R2-a
R2-a-04 replay left TC-015’s 334 characters in the field for TC-016, giving 344/5000 when 「Warm piano」 was typed. Cleared and reran the intended short text separately.
Evidence: screenshots/TC-016-replay-1.png screenshots/TC-016-short.png
Outcome: fixed — R2-a reset and re-entered TC-016 text, captured TC-016-short and used it for judgment. A future replay still needs an empty prompt check.

## O-2 · tooling · TC-026 · R2-a
TC-026 replay contained three screenshots but no delete actions. All three showed both words.
Evidence: screenshots/TC-026-replay-1.png screenshots/TC-026-replay-3.png
Outcome: fixed — Performed both deletions using the on-screen keyboard and recorded both source strings and chip states.

## O-3 · tooling · TC-033 · R2-b
The R1 replay flow for TC-033 contained an extra pick before the two required picks. TC-034 expected all ten slots occupied, TC-035 omitted setting up one photo, then TC-038 expected zero. Realigned the selections to each row and verified the resulting counts directly.
Evidence: screenshots/TC-033-replay-7.png screenshots/TC-033-base.png screenshots/TC-033-after.png screenshots/TC-034-one.png screenshots/TC-035-one.png screenshots/TC-038-start.png
Outcome: fixed — The R2 evidence corrects each replay setup mismatch. No changes to the approved rows. R2 setup steps are recorded in actions.jsonl.

## O-4 · finding · TC-043 · R2-c
In ja-JP, ru-RU and ar-SA, the language values are localized correctly, but the generator still shows English labels including 「Vocal Gender」, 「Language」, 「Import Reference Image」 and 「Generate Song」 after pricing loads. No separate MUI rows run.
Evidence: screenshots/TC-043-ready.png screenshots/TC-044-ready.png screenshots/TC-045-ready.png
Outcome: table — English strings are for the held MUI group. TC-043, TC-044 and TC-045 evaluate the default value only.

## O-5 · tooling · TC-056 · R2-c
After a Samsung Media-only recording on the A53, Appium record start returns HTTP 500 with “killall: screenrecord: No such process” even after a UiAutomator2 restart. The process list shows the idle Samsung smartcapture:screenrecorder process. Regular actions and Samsung recording still work.
Evidence: screenshots/TC-056-1b.png
Outcome: none — Recorded TC-056 with Samsung Screen recorder (Media only). Left shared Appium and system processes intact. Recheck Appium recording after the Samsung idle process exits.

## O-6 · knowledge · TC-058 · R2-c
Android 2612211 stores AI Music Generator metadata in the app shared files at AIMusicGenerator/Cache/ai_music_generator_task_cache.json. lyria3Run contains referenceImageCount, prompt, requestedSongCount and songs with status and durationMillis. Task and session timestamps here are identical. Use selected metadata only, the cache holds credentials. TC-058 verified a 3-photo request DONE and 87118 ms.
Evidence: files/TC-058-cache.jsonl
Outcome: knowledge — I-411. The sanitized task record confirms image count and duration. Identical timestamps do not separate upload time.

## O-7 · finding · TC-216 · R2-c
TC-216 trial 4 gave a 01:09 song (68.937 s measured by pull-songs.ts) from the same 01:30 prompt and three reference photos as three earlier 87–89 s songs. 21.06 s short. This extends KF-008 on the low side. The timing check addresses only time to play.
Evidence: screenshots/TC-216-3-next.png screenshots/TC-216-4-play.png files/TC-216-4-1.mp3
Outcome: knowledge — KF-008 and I-412. The 68.937-second result is separate short-duration evidence. DRA262612P0260 concerns overlong 30-second requests.

## O-8 · tooling · TC-084 · R2-d
On TC-084, scripts/song-check.ts --force hi,en reported a non-finite mean log probability for English on a Hindi file. Strict JSON encoding then lost the complete analysis. No repeated Generate.
Outcome: fixed — scripts/song-check.ts now reports null for a non-finite mean. Verified NaN, infinity and finite means in isolation. Typecheck passed. Offline rerun on the same file succeeded with finite scores.

## O-9 · tooling · TC-076 · R2-d
TC-076 reached My AI Music before its title node appeared. The first check stopped. The same job was recovered with no additional Generate. TC-073 also left a failed row below later songs.
Evidence: screenshots/do-fail-20261224-105233.png
Outcome: fixed — vocal-task.steps waits up to 12 s for the title. tools/vocal-check.sh --resume-list continues from a matching open wait and checks only the newest task for failure. Verified TC-076 through TC-084.

## O-10 · finding · TC-086 · R2-e
With 00:30 selected, 16 of 20 completed vocal songs exceeded 40 s. Files measured 29.048–76.199 s. Longest TC-086, 76.199 s. 21 charges and one TC-073 refund in Credit Details. Each finished song cost 5 credits. The vocal rows test voice, language and credits only.
Evidence: files/R2-d-lengths.csv screenshots/TC-086-form.png screenshots/TC-086-play.png screenshots/d-ledger-1.png screenshots/d-ledger-2.png screenshots/d-ledger-3.png screenshots/d-ledger-4.png screenshots/d-ledger-5.png
Outcome: ticket — DRA262612P0260 covers overlong songs at 00:30 (KF-008). Supplemental evidence only.

## O-11 · finding · TC-086 · R2-e
Four new single-song MP3s contained a silent gap before music resumed. FFmpeg silencedetect=n=-55dB:d=1.0 and listening confirmed TC-069 35.292–37.317 s, TC-076 29.736–32.402 s, TC-077 29.767–32.336 s and TC-086 29.866–36.076 s. These gaps are present in the files. They have no separate acceptance threshold in the vocal rows.
Evidence: files/R2-d-lengths.csv files/TC-069-1.mp3 files/TC-076-1.mp3 files/TC-077-1.mp3 files/TC-086-1.mp3
Outcome: ebug — ISS-AMG-22. Related 2.02–6.21 second pauses in four vocal outputs. Track duration separately under DRA262612P0260.

## O-12 · environment · TC-073 · R2-e
TC-073 initial request at 10:43:38 showed Dec 24 - Failed and View Details → An Error Has Occurred / Server error. Try again to proceed. UID logcat identified genaudio_1_music_google_lyria3pro_none and totalRemain 24576, no matching cause in the failure slice. Ledger −5 and +5 both 10:43. Identical retry at 10:46 succeeded at −5. The failed item was retained.
Evidence: screenshots/TC-073-details.png screenshots/TC-073-ledger.png screenshots/d-ledger-4.png
Outcome: none — Transient Stage error. No missing credits, identical retry worked. Keep the list entry for failed-task checks.

## O-13 · finding · TC-090 · R2-e
At 00:30, 9 of 18 R2-e vocal songs exceeded 40 s. Files measured 29.858–65.045 s, with TC-090 the longest. No silent interval of at least 1 s below −55 dB detected by FFmpeg silencedetect in these 18 files. Credit Details matched all 18 × −5 charges by minute. See O-10 for R2-d.
Evidence: files/R2-e-lengths.csv screenshots/TC-090-form.png screenshots/TC-090-play.png screenshots/e-ledger-1.png screenshots/e-ledger-2.png screenshots/e-ledger-3.png screenshots/e-ledger-4.png
Outcome: ticket — DRA262612P0260, additional duration evidence for KF-008. Voice, language and pricing are assessed separately.

## O-14 · knowledge · TC-105 · R2-e
At 12:16 CST, Mine > Credits > Details initially omitted December and began at 2026-11. Leaving Details and opening it again restored the correct 2026-12 group with all the current charges. This confirms KP-070 in daytime on 2612211.
Evidence: screenshots/e-ledger-view.png screenshots/e-ledger-1.png
Outcome: knowledge — KP-070 confirmed. Reopening Details restored December without changing the account.

## O-15 · environment · TC-088 · R2-e
All 18 R2-e slices showed two CreditSystemManager JsonSyntaxException entries before the Generate press (Expected BEGIN_OBJECT but was STRING). All charges and songs completed successfully, with no matching failure event in any slice.
Evidence: screenshots/R2-e-balance.png screenshots/e-ledger-1.png screenshots/e-ledger-2.png screenshots/e-ledger-3.png screenshots/e-ledger-4.png
Outcome: none — No user-facing or charge discrepancy, no evidence the pre-generation parse error affected any song.

## O-16 · finding · TC-117 · R2-f
In R2-f, five of ten 00:30 outputs exceeded 40 s: TC-106 40.098, TC-107 61.832, TC-111 46.054, TC-113 50.312, TC-117 62.642. TC-116 ran 26.645 s. All fourteen TC-106–119 charges matched the ledger by minute at −5 each, including 12:33 and 12:46 for presses immediately before each minute. Balance 24411 to 24341.
Evidence: screenshots/TC-117-form.png screenshots/TC-117-play.png files/TC-106-metrics.json files/TC-107-metrics.json files/TC-111-metrics.json files/TC-113-metrics.json files/TC-116-metrics.json files/TC-117-metrics.json screenshots/TC-162-ledger.png screenshots/f-ledger-2.png screenshots/f-ledger-3.png screenshots/f-ledger-4.png
Outcome: ticket — DRA262612P0260. Additional KF-008 timing evidence. Assessed requested language, settings and playback independently.

## O-17 · knowledge · TC-114 · R2-f
Q-25, KF-009. The setting won for TC-106/107 plain prompts. Both explicit language conflicts followed the description. TC-108 translated all eight supplied lines to Mandarin. TC-109 kept them in Mandarin despite English selection. TC-114/115 favored the selected voice by ear. Both Vocal-off prompts stayed instrumental, as did TC-117 explicitly asking for no voice with Vocal on. TC-119 was much closer to 90 s than the requested 30 s.
Evidence: screenshots/TC-108-form.png screenshots/TC-109-form.png screenshots/TC-114-form.png screenshots/TC-115-form.png files/TC-108-metrics.json files/TC-109-metrics.json files/TC-114-metrics.json files/TC-115-metrics.json files/TC-119-metrics.json
Outcome: knowledge — I-409 parked for KF-009 and Q-25. Voice precedence is a listening observation on these files only.

## O-18 · finding · TC-167 · R2-f
TC-167 track 3 contains a 5.007 s internal gap from 29.788 to 34.796 s at −55 dB (FFmpeg silencedetect=n=-55dB:d=1). Listening from 23 s confirmed a final guitar chord after silence. No other 1 s gaps across all 19 new R2-f files. Track 4 measured 79.673 s against 00:30. The partial-task row checks playback of one finished song, met by track 1.
Evidence: screenshots/TC-167-final.png files/TC-167-3.mp3 files/TC-167-4.mp3
Outcome: ebug — ISS-AMG-22. Another late return of music, after a 5.007-second pause in track 3.

## O-19 · environment · TC-167 · R2-f
In TC-106–119, the 2 CreditSystemManager JsonSyntaxException messages per case predate Generate. TC-167 had 2 on entry and 2 on reopening. No failure lines matched the music filter even though track 6 failed. The UI showed Server error, and the log records the net balance, with no more specific cause for that item.
Evidence: screenshots/TC-167-details.png screenshots/TC-167-ledger2.png
Outcome: none — No demonstrated link between the pre-press parse messages and the single failure. TC-167 net cost and refund match.

## O-20 · finding · TC-121 · R2-g
KF-008 recurred on the new 00:30 instrumental pair for TC-121. scripts/pull-songs.ts measured 39.863 and 57.391 s for the two original picnic MP3s, shown as 00:40 and 00:57. Display of these lengths was correct.
Evidence: screenshots/TC-121-pair.png screenshots/TC-121-1.png
Outcome: ticket — DRA262612P0260, lengths for two 30-second requests. The silent gaps are tracked separately.

## O-21 · spec · TC-123 · R2-g
TC-123 seek display updated at release. At 4 fps in recordings/TC-123.mp4 the waveform shifts during the drag, but the counter stays at 00:00 through ~4.5 s before jumping to 00:15 by ~4.8 s. The drag covered a 15 s jump, with ~1.5 s of visible motion before the counter changed. The expected result requires the jump and time to follow, with no continuously updating readout or lag limit specified. [PM] Should the counter preview the target during the drag?
Evidence: recordings/TC-123.mp4 screenshots/TC-123-gesture2.png screenshots/TC-123-gesture7.png screenshots/TC-123-gesture8.png
Outcome: table — R-066, TC-123. Keep continuous position updates during drag as an unsent PM question for the next Android draft.

## O-22 · finding · TC-131 · R2-g
KP-087 confirmed after renaming picnic #2 to a long name and then Project 01. Both Android Share previews still displayed the original 2. A cheerful ukul...a picnic (1).mp3, while the adjacent app row carried the new name. Back dismissed Share both times. No recipient selected.
Evidence: screenshots/TC-131-replay-6.png screenshots/TC-131-replay-8.png
Outcome: ticket — DRA262612P0267 covers the exported filename after Rename. No further report sent.

## O-23 · finding · TC-121 · R2-g
The two TC-121 ukulele test files have a false ending. After a chord decays the music stops, then returns for 1.126 s in song 1 and 25.410 s in song 2. FFmpeg silencedetect=n=-55dB:d=1 measured 31.155–38.737 s and 24.101–31.981 s. Both channels were digitally zero for 7.212 s and 5.344 s respectively within those intervals. Direct listening confirms the late bursts. This is in the MP3s themselves. The threshold describes the measurement, not an acceptance rule. See also O-11 and O-18.
Evidence: files/TC-121-1.mp3 files/TC-121-2.mp3 screenshots/TC-121-pair.png screenshots/TC-123-gesture8.png
Outcome: ebug — ISS-AMG-22, RD S3 draft, unintended ending then restarted audio in both TC-121 outputs. No ticket submitted.

## O-24 · tooling · TC-177 · R2-i
Optional Appium recording for TC-177 returned HTTP 500 before Generate. forceRestart attempted to stop an absent screenrecord process on the A53. No generation was interrupted or repeated.
Evidence: screenshots/TC-177-2.png screenshots/TC-177-3.png screenshots/TC-177-4.png
Outcome: none — The route verifies static percentages in each orientation, task count and billing. Paired landscape and portrait screenshots preserved all of these checks. No recording started and no shared service was changed.

## O-25 · knowledge · TC-203 · R2-j
Refines KP-097 on 2612211. In a 01:30 video project at 00:03 the 01:26 R2 guitar result from TC-177 fits the remaining video. + inside editor Audio › AI Music Generator › My AI Music showed “Processing audio...please wait.” then inserted at the playhead with no “Select Range” prompt. The shorter-project route from R1 needed a range.
Evidence: screenshots/TC-203-2.png screenshots/TC-203-loaded.png screenshots/TC-203-3.png screenshots/TC-203-4.png
Outcome: knowledge — I-414, qualifies KP-097 with the remaining length of the video.

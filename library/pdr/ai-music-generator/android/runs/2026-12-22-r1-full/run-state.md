# Run state — R1 Round 1: first full run of Android v1 on 17.1.0 (2612211, TR261221-0046), Samsung Galaxy A53

Table: library/pdr/ai-music-generator/android/cases.csv
Phases: library/pdr/ai-music-generator/android/drafts/20261222-104217/phases.json R1
Started: 2026-12-22T05:07:52.507Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-22T05:40:16.664Z · next TC-029 (R1-b)
{"Pass":19,"Fail":8,"Blocked":11,"Not run":178}

R1-a done: 19 Pass, 8 Fail, 6 Blocked. A53 on 2612211, Stage, English, signed in as qau2 CLT, tier Free, 24,526 credits read 13:39, nothing generated or bought. App data was CLEARED at 13:31 (pm clear, for TC-001) after a log pull, then signed in again; all runtime permissions and notifications granted. My AI Music is therefore empty: the 17.0.0 task of TC-160 (judged before) and two old test projects (Project 12-16, 12-16(1)) are gone from the app. First-use hints are fresh again until used. Volume 0, Wi-Fi on. Phone is on the empty generator page. Last log pull logs/R1-a-20261222-133955; capture running; no failure lines in the logs for the failed rows. Recipe recipes/open-generator.steps (Launcher or editor to generator), helper tools/tag-box.sh. ‹ and Back on the generator lead to an empty editor.

### 2026-12-22T05:53:55.148Z · next TC-049 (R1-c)
{"Pass":35,"Fail":12,"Blocked":12,"Not run":157}

R1-b done: 16 Pass, 4 Fail (TC-029, TC-030, TC-190 defect; TC-046 question), 2 Blocked (TC-037 no ⓘ, question; TC-048 low balance, by policy). A53 on 2612211, Stage, English restored after the Japanese, Russian and Arabic rows, signed in as qau2 CLT, tier Free (Mine, 13:53), 24,526 credits, nothing generated or bought. My AI Music still empty. Volume 0, Wi-Fi on. Phone is on the empty generator page with its price loaded (01:30, 2 songs, Vocal off). Last log pull logs/R1-b-20261222-135337; capture running; no failure lines in the logs for the failed rows. System Back with a Settings menu open leaves the page and loses the form: close menus with a tap outside. lbl Male hits Female: tap the menu row by position (641,1388) with the empty description. New recipe recipes/ai-magic-music-card-any-language.steps. Slider knobs (Vocal off, no images): length y 1545, songs y 1725, x 105 to 975 (30 s to 180 s; 1 to 6).

### 2026-12-22T06:46:57.205Z · next TC-052 (R1-c)
{"Pass":48,"Fail":17,"Blocked":12,"Inconclusive":2,"Not run":137}

R1-c done: 13 Pass, 5 Fail (TC-062, TC-065 defect; TC-056, TC-061, TC-064 question), 2 Inconclusive (TC-052, TC-060: only the sound by ear is open, files/listen.md). A53 on 2612211, Stage, English, signed in as qau2 CLT, 24,366 credits (14:46), 34 songs made or tried. My AI Music holds the tasks of this segment (all Dec 22): on top five timing songs of TC-216 and a Failed task between them, then a Failed task (TC-065, offline, 01:31), then 5000-character song, two 6-song tasks (the older one has a failed song 1 and identical songs 2 and 4), short ones, 「Happy, Travel, Jazz」, 「A short calm solo piano piece…」; keep the failed ones for the failed-generation rows. Read the ledger again for a late return of TC-065's 5 credits (charged 14:33:53). Phone on the empty generator page (01:30, 2 songs, Vocal off), airplane mode off, Wi-Fi on 17F-QAAPP-2.4G (was 17F_QA_Wifi_5G), volume 0. /sdcard/Pictures/neon-city adds three photos before rc-photo-01 in Add Media. Last log pull logs/R1-c-20261222-144602; capture running. A tap on a slider's end stops short (00:34): drag past the end (fingerdrag to x 30 or 1060) and read the value. texts drops repeated lines: count ledger rows on the screenshot. New: recipes/add-neon-images.steps, tools/pull-songs.sh, song-compare.py, gen-timing.sh, neon-photos.py.

### 2026-12-22T07:38:50.779Z · next TC-052 (R1-c)
{"Pass":48,"Fail":17,"Blocked":12,"Inconclusive":22,"Not run":117}

R1-d done: 20 Inconclusive (TC-068 to TC-087). All 20 songs were made at the first try, 5 credits each, and play; 18 are sung in the asked language, the two Hindi ones (TC-084, TC-085) most likely; whether the voice is female or male is open for all 20 (files/listen.md, O-16): a rerun does not help, the user's ear does. A53 on 2612211, Stage, English, qau2 CLT (Free in Mine), 24,266 credits (15:38). TC-065's 5 credits not returned at 14:48 nor 15:36: read again at the start of R1-f. My AI Music: the 20 songs 「1. A pop song about a summer trip with friends」 on top, the R1-c tasks below. Phone on the empty generator page, Wi-Fi on 17F-QAAPP-2.4G, volume 0. Last log pull logs/R1-d-20261222-153835; capture running. The rows were recorded together at the end, so by-case slices are empty for TC-069 on: use the press times in Actual. For R1-e: tools/vocal-batch.sh makes, plays, pulls and checks several rows in one background call (about 1 min 40 s a song); put its output in files/vocal-songs.log, run tools/voice-pitch.py per song, then tools/vocal-record.py (add the new language codes to CODE). Menu y after one drag (argument 1): French 1202, Hebrew 1315, Hindi 1428, Indonesian 1541; later languages need a further drag, look first. The gender and language menus are not in the page source; Back there leaves the page (TC-190). New recipe: recipes/vocal-form.steps.

### 2026-12-22T08:25:31.506Z · next TC-052 (R1-c)
{"Pass":48,"Fail":17,"Blocked":12,"Inconclusive":40,"Not run":99}

R1-e done: 18 Inconclusive (TC-088 to TC-105). 19 songs made (TC-092 twice), none failed, 5 credits each (24,266 to 24,171), all play. 16 are sung in the asked language; the two Malay rows (TC-092, TC-093) most likely, a Malay speaker should confirm (Whisper leans to Indonesian, O-20). Female or male is open for all 18: the user's ear, files/listen.md; O-19: the pitch ranges of the two voices now touch. O-18: songs up to 01:22 for 00:30. A53 on 2612211, Stage, English, account as R1-d (tier not read again), 24,171 credits (16:23). TC-065's 5 credits: read Mine > Credits > Details at the start of R1-f. Phone on the empty generator page, Wi-Fi on 17F-QAAPP-2.4G, volume 0, nothing generating. Last log pull logs/R1-e-20261222-162442; capture running. TC-092 and TC-093 were recorded last: the log lines of their first songs are in by-case/TC-094.txt. tools/vocal-rows.sh makes, checks and records vocal rows in order; language menu y in tools: 3 drags Italian 938, Korean 1050, Malay 1163; 5 drags (end) Dutch 945, Polish 1058, Thai 1171, Ukrainian 1284, Vietnamese 1397, Portuguese 1510.

### 2026-12-22T09:13:25.279Z · next TC-052 (R1-c)
{"Pass":64,"Fail":18,"Blocked":13,"Inconclusive":42,"Not run":79}

R1-f done: 20 rows run: 16 Pass, 1 Fail (TC-163 defect), 1 Blocked (TC-197, by TC-163), 2 Inconclusive (TC-114, TC-115: voice by ear, files/listen.md); TC-161, TC-164 to TC-166 were Blocked before (fixtures). TC-065's 5 credits still not returned at 16:30, two hours after the charge (added to its Actual). 17 generations: 15 songs (75 credits), 2 refused and refunded (24,171 to 24,096). O-21 Back with the error dialog open leaves My AI Music; O-22 a 02:24 song for 00:30; O-23 which side wins (Q-25). TC-163's two failed tasks were deleted in TC-153; the failed tasks of TC-065 and TC-216 and the partly failed six-song task of TC-062 are still in My AI Music. A53 on 2612211, Stage, English, account qau2 CLT (tier not read), 24,096 credits (17:12). Phone on the generator page, Wi-Fi as before, volume 0, nothing generating. Last log pull R1-f-20261222-171307; capture running. tools/desc-song.sh makes and checks one song from files/desc/<CASE>.txt, tools/ledger-lines.py lists ledger lines from logcat (Credit Details open first).

### 2026-12-22T09:32:52.942Z · next TC-052 (R1-c)
{"Pass":114,"Fail":22,"Blocked":14,"Inconclusive":8,"Not run":58}

R1-g done: 21 rows: 16 Pass, 4 Fail (defect: TC-126 no 「Report」 in ⋮; TC-194 and TC-196 system Back on the ⋮ sheet / 「Permanently Delete」 dialog leaves My AI Music, 3 of 3 each; TC-132 delete dialog text differs from the spec), 1 Blocked (TC-134, by TC-126). 6 songs, 30 credits (24,096 to 24,066, read 17:32 in Mine), none failed. O-24 renamed song shared under its old name, O-25 contradicts KP-087, O-26 delete also removes the song's file in Music. A53 on 2612211, Stage, English, account qau2 CLT, tier Free. My AI Music top: Jazz task (songs 1 and 2 left of three; its third song and the one-song copy deleted), ukulele task (song 2 renamed 「Project 01」), then R1-f's songs; no favourites. Phone on the generator page, Wi-Fi as before, volume 0, nothing generating. Last log pull R1-g-20261222-173204; capture running. ⋮ sheet by position: on a song whose ⋮ is at 1012,Y tap it, then Share 230,1829, Rename 250,1964, Delete 230,2097; dialog Cancel 348,1343, Delete 731,1343.

### 2026-12-22T09:49:48.555Z · next TC-052 (R1-c)
{"Pass":125,"Fail":29,"Blocked":14,"Inconclusive":8,"Not run":40}

R1-h done: 18 rows: 11 Pass, 7 Fail (all defect: TC-138, TC-140, TC-143, TC-144, TC-148, TC-154, TC-199). No generation, balance 24,066 (read 17:49 in Mine). O-27 to O-29. A53 on 2612211, Stage, English, account qau2 CLT, tier Free. My AI Music: 89 songs, no favourites, 「Sort By」 left on 「Name (Z → A)」; top: Jazz task (「2. Cherry」, song 2), ukulele task (「1. Apple」, 「Project 01」), 「1. Banana」, then R1-f's songs; 「apple」, 「Mango」, 「10. Date」 (three songs of R1-f/R1-g) deleted. One failed task near the end of the list. Rotation back to auto (free, default); landscape for R1-i: adb shell 'wm fixed-to-user-rotation enabled; wm user-rotation lock 1', back with 'wm user-rotation lock 0; wm fixed-to-user-rotation default' and accelerometer_rotation 1 (O-28). Phone on the generator page, volume 0, nothing generating. Last log pull R1-h-20261222-174906; capture running. Recipes added: rename-song.steps, sort-favorites.steps.

### 2026-12-22T10:18:03.130Z · next TC-052 (R1-c)
{"Pass":134,"Fail":34,"Blocked":15,"Inconclusive":8,"Not run":25}

R1-i done: 15 rows: 9 Pass, 5 Fail (defect: TC-171, TC-179; question: TC-174 as TC-046, TC-183, TC-185), 1 Blocked (TC-180, by TC-163). 2 songs, 10 credits, balance 24,056 (read 18:17 on the generator page; both charges in the log). O-30, O-31. A53 on 2612211, Stage, English, tier Free (as R1-h, not reread in Mine). My AI Music: 91 songs, no favourites, 「Sort By」 left on 「Oldest」; top: 1. A short instrumental… (01:30), then the same one renamed 「…warLandscape namem and relaxing.」 (00:29). The one failed task is the airplane-mode one near the end. Restored and read back: UI Edit Mode Portrait, rotation free / default / auto, Samsung keyboard selected, volume 0. The bubble 「Start creating with Lyria 3」 on the Music library tab was shown once (TC-208 needs fresh app data). Type long texts in parts of 100 characters or with setval (O-30). Phone on the generator page, nothing generating. Last log pull R1-i-20261222-181747; capture running.

### 2026-12-22T10:33:25.854Z · next TC-052 (R1-c)
{"Pass":146,"Fail":38,"Blocked":15,"Inconclusive":9,"Not run":8}

R1-j done: 17 rows: 12 Pass, 4 Fail (defect: TC-201, TC-205, TC-209, TC-213, all the missing demo page of TC-001), 1 Inconclusive (TC-212: steps 3 and 4 need fresh app data, to finish in R1-k after its clear and before any 「Try it」). No generation, no credits: balance 24,056 and tier Free, both read in Mine 18:32. O-32 to O-36. A53 on 2612211, Stage, English. Two projects made: 「Project 12-22」 (one 01:00 video) and 「Project 12-22(1)」 (one song); My AI Music unchanged. The Search Music notice is used up on this app data. Volume 0. Phone on the Mine tab, nothing generating. Last log pull R1-j-20261222-183250; capture running.

### 2026-12-22T10:52:38.259Z · next TC-052 (R1-c)
{"Pass":151,"Fail":41,"Blocked":16,"Inconclusive":8}

R1-k done: 8 rows: 4 Pass (TC-066, TC-067, TC-155, TC-178), 3 Fail (defect: TC-137, TC-120, TC-208), 1 Blocked (TC-184, by TC-001); TC-212 finished: Pass. App data cleared twice (18:36 and 18:43) and signed in to the same account (qau2 CLT, Free); My AI Music is empty. 2 songs, 10 credits, balance 24,046 read 18:50. TC-065 still not refunded at 18:52. A53 on 2612211, Stage, English, portrait, auto-rotate on, volume 0, editor open on an empty project, nothing generating. Last log pull R1-k-20261222-185220 (--end), capture stopped.

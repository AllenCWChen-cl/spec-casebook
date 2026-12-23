# Observations — 2026-12-22-r1-full

## O-1 · finding · TC-121 · R1-b
After `pm clear` and signing in to the same account (qau2 CLT, 24,526 credits), My AI Music is empty (「No Generated Music」), still so after about 20 s and a second opening, although the page says 「Tasks are stored on the cloud for 1 Year.」. Before the reset it listed the 17.0.0 task of 2026-12-22 with two songs, playable. The list seems to be kept on the phone only. The segment made this reset for TC-001 to TC-006, expecting the task to come back from the cloud; the 17.0.0 task (fixture of TC-160, already judged) is gone from the list and cannot be made again on this build. Its song files are still in /sdcard/Music.
Evidence: screenshots/TC-160-list.png screenshots/reset-mymusic.png
Outcome: ebug — DRA262612P0265 (ISS-AMG-12)

## O-2 · knowledge · TC-187 · R1-b
contradicts KP-086 (which describes the page up to 17.0.0): on 17.1.0 the form is new (description box, Vocal, reference images, 01:30 default, 「Generate Song」 10 for 2 songs); opened from AI Magic it still has an empty editor behind it, but no 「AI Music Generator <MM-DD>」 project is left in the Project tab after leaving.
Evidence: screenshots/TC-187-left.png screenshots/TC-187-project.png
Outcome: knowledge — KP-311 (KP-086 now up to 17.0.0)

## O-3 · knowledge · TC-015 · R1-b
The box holds about 285 characters exactly on the A53 (six lines), so TC-015 needs about 330 characters to show the expand icon.
Evidence: screenshots/TC-015-1.png screenshots/TC-015-1b.png
Outcome: knowledge — KF-007

## O-4 · environment · TC-001 · R1-b
Slow Wi-Fi (17F_QA_Wifi_5G, about 140 KB/s measured while loading): AI Magic pictures took over a minute and the generator page showed a spinner for 5 to 35 s before its price.
Evidence: screenshots/TC-001-card.png screenshots/TC-160-form.png
Outcome: none — slow Wi-Fi of the day, not the app

## O-5 · finding · TC-043 · R1-b
In Japanese (2612211) these texts of the generator page are still English: the placeholder 「Describe the music, Instrumentation, mood, BPM, structure, and lyrics direction」, 「Vocal」, 「Import Reference Image(0/10) (Optional)」, 「Add images to shape your music’s style and mood.」, 「Vocal Gender」, 「Language」, 「Number of song」, 「Generate Song」; the headings, tag boxes, 「推定曲の長さ」 and the field values are translated. The MUI rows judge this.
Evidence: screenshots/TC-043-1.png
Outcome: none — for the MUI rows, which are not in this phase; listed under Not raised in the drafts

## O-6 · finding · TC-045 · R1-c
In Arabic (2612211) the 「Estimated song length」 label is pushed against its value and reads 「المدة المقدرة للأغنية01:30」 with no gap, at the right end of the row; the same labels as in O-5 are English. For the MUI rows.
Evidence: screenshots/TC-045-1.png
Outcome: none — for the MUI rows, as O-5

## O-7 · knowledge · TC-046 · R1-c
AI Music Generator on 17.1.0 (2612211), contradicts KP-086 (17.0.0 values): length 00:30–03:00 (default 01:30), 1–6 songs at 5 credits each; description box 5000 characters; up to 10 reference images; Vocal with Female / Male and 19 languages. Add Media here is photos only, its panel with 「Next」 exists only while a photo is picked, and an eleventh pick gives the toast 「Only 10 photos can be uploaded at a time」.
Evidence: screenshots/TC-046-1.png screenshots/TC-031-2b.png
Outcome: knowledge — KP-311 (KP-086 now up to 17.0.0)

## O-8 · knowledge · TC-043 · R1-c
After a fresh launch the generator page shows a spinner and 「Generate Song」 with no price for a while: 23 s in English, over 12 s in Russian and Arabic, still spinning at the last look in Japanese; the settings can be used meanwhile. Wait for 「Charge 5 credits per song」 (id tv_credit_hint) before reading the price.
Evidence: screenshots/TC-043-2.png screenshots/TC-045-1.png
Outcome: knowledge — KF-002

## O-9 · finding · TC-061 · R1-c
Song length is mostly just under the setting but not always: with 「Estimated song length」 at 00:34 the same description gave a 61.4 s song (01:01) once and a 33.6 s one the next time (both 1 song, no vocal, no images, 5 credits). 01:30 gave 1:22 to 1:29 in 11 songs and 00:30 gave 29.2 s.
Evidence: screenshots/TC-061-form.png screenshots/TC-061-done.png screenshots/TC-061c-form.png screenshots/TC-061c-done.png
Outcome: ebug — DRA262612P0260 (ISS-AMG-07)

## O-10 · finding · TC-216 · R1-d
Credit Details opened once without the current month: at 14:44 the list began at 2026-11 although logcat getCreditHistory held the December lines; leaving and opening it again showed 2026-12. Like KP-070, but in the daytime.
Evidence: screenshots/TC-216-ledger.png screenshots/TC-216-ledger3.png screenshots/TC-216-ledger4.png
Outcome: none — one time only, as KP-070; right on reopening

## O-11 · knowledge · TC-049 · R1-d
AI Music Generator on 17.1.0 (2612211): the 「Generating...」 dialog is in the page source (btn_go_to_my_ai_music, btn_generating_cancel; contradicts KP-133) and opens 1 to 2 s after the press; 「Cancel」 and system Back only hide it. Songs are MP3, 44.1 kHz stereo, no longer 96 kHz AAC (contradicts KP-096), saved to Music by themselves (KP-087). The task's folder files/AIMusicGenerator/Results/<ms> is named by the time the dialog opened. One 5-credit ledger line per song, taken at the press; ready in 43 to 81 s. No completion banner or push (unlike KP-114).
Evidence: screenshots/TC-049-dialog-1.png
Outcome: knowledge — KP-311, KP-133, KP-096, KP-087, KP-114

## O-12 · knowledge · TC-065 · R1-d
When the dialog reaches its end while it is still open (seen offline), the app opens My AI Music by itself; a press meant for the history icon then lands on the Home icon at the same place and leaves for the AI Magic tab.
Evidence: screenshots/TC-065-online.png screenshots/TC-065-mymusic.png
Outcome: knowledge — KF-003

## O-13 · environment · TC-058 · R1-d
No night-city photo was in the fixtures: three pictures were drawn (tools/neon-photos.py) and put in /sdcard/Pictures/neon-city on the A53; they are the first three tiles of Add Media, before rc-photo-01.
Evidence: screenshots/TC-058-picker.png
Outcome: none — test pictures drawn for TC-058, kept in tools/neon-photos.py and recipes/add-neon-images.steps

## O-14 · environment · TC-216 · R1-d
2 of 34 songs of this segment failed on the server after about 30 s with 「Server error. Try again to proceed.」 (one of six in TC-062, one of the timing tries in TC-216); both were returned at once.
Evidence: screenshots/TC-062-details.png screenshots/TC-216-2-done.png
Outcome: none — random server failures, credits returned; rows re-run

## O-15 · finding · TC-068 · R1-e
Sung songs run well past the length asked: with 「Estimated song length」 00:30, 「Vocal」 on and one song, the 20 songs of TC-068 to TC-087 are 00:53 01:11 00:29 00:55 01:00 00:41 00:36 00:58 00:37 00:52 00:59 01:00 00:29 00:50 01:00 00:35 00:49 01:00 00:59 00:52  long, in that order (tv_my_music_song_duration; the files agree). Only two are 00:29; most are 00:35 to 01:11. Adds to O-9 (instrumental songs mostly just under the setting).
Evidence: screenshots/TC-069-form.png screenshots/TC-069-play.png
Outcome: ebug — DRA262612P0260 (ISS-AMG-07)

## O-16 · tooling · TC-068 · R1-e
tools/song-check.py's pitch is that of the backing in these pop songs, not of the singer: Female songs read 110 to 394 Hz and Male songs 75 to 280 Hz, so its 165 / 200 Hz limits settle no voice here. tools/voice-pitch.py (made in R1-d) reads only inside the sung words: the ten Female songs give 327 to 393 Hz, the ten Male songs 234 to 293 Hz, with no overlap, but no song of known voice has checked it, so all 20 rows wait for the user's ear (files/listen.md). If a few pairs heard by the user agree, the reading can settle the rest and R1-e.
Outcome: knowledge — KF-011, with the user's listening check (REQ-004)

## O-17 · tooling · TC-084 · R1-e
Whisper names Hindi songs as English (TC-084 en 0.89, TC-085 en 0.57) and writes an English translation of the lyrics; tools/song-two-languages.py, reading the song as each language, shows Hindi fits better. Whole-file text can also be stock text (「PYM JBZ」 in Persian): tools/song-windows.py reads it in 15 s windows. Use both before calling a language wrong.
Outcome: knowledge — KF-010

## O-18 · finding · TC-090 · R1-f
Adds to O-15: with 「Estimated song length」 00:30, 「Vocal」 on and one song, the 18 songs of TC-088 to TC-105 are 00:57 00:36 01:22 00:30 00:59 00:52 00:36 00:30 00:30 01:00 00:52 01:02 00:51 00:51 00:40 00:30 00:29 00:30  long, in that order, and the repeat of TC-092 is 00:39. The longest is 01:22 (TC-090, Korean), nearly three times the setting.
Evidence: screenshots/TC-090-form.png screenshots/TC-090-play.png
Outcome: ebug — DRA262612P0260 (ISS-AMG-07)

## O-19 · tooling · TC-101 · R1-f
Adds to O-16: in the 18 songs of R1-e the pitch inside the sung words is 328 to 441 Hz for Female and 223 to 332 Hz for Male. In each language the Female song reads higher than the Male one, but the two ranges now touch (TC-098 Female 328 Hz, TC-097 Male 330 Hz, TC-101 Male 332 Hz), so O-16's 「no overlap」 does not hold and no single limit separates the voices. Still not checked against a song of known voice.
Outcome: knowledge — KF-011

## O-20 · tooling · TC-092 · R1-f
Whisper tends to name Malay songs Indonesian (TC-092 id 0.84, its repeat id 0.96, TC-093 ms 0.59 / id 0.39), and forcing ms or id gives nearly the same text and score. Tell them apart by Malay-only words (hujung, tingkap, kurnia), and have a Malay speaker confirm.
Outcome: knowledge — KF-010

## O-21 · finding · TC-197 · R1-f
System Back with the 「An Error Has Occurred」 dialog of a failed song open in My AI Music closes the dialog and My AI Music together and lands on the generator page; expected only the dialog to close. 3 of 3: from ⓘ, from 「View Details」, and with the phone's on-screen Back button. 「OK」 closes only the dialog. Same kind as TC-189 (larger text view) and TC-190 (Language menu).
Evidence: screenshots/TC-197-dialog.png screenshots/TC-197-back.png screenshots/TC-197-navback.png recordings/TC-197-back.mp4
Outcome: ebug — DRA262612P0256 (ISS-AMG-03)

## O-22 · finding · TC-168 · R1-g
An instrumental song can be far longer than asked too: 「A calm solo piano piece about a quiet snowy morning」 with 「Vocal」 off, 「Estimated song length」 00:30 and one song came out 02:24 (143.6 s), nearly five times the setting. Adds to O-9, O-15 and O-18; the other 00:30 songs of R1-f are 00:27 to 01:00, and the three at 01:30 (TC-108, TC-109, TC-118) and TC-119 are 01:26 to 01:29.
Evidence: screenshots/TC-168-form.png screenshots/TC-168-play.png
Outcome: ebug — DRA262612P0260 (ISS-AMG-07)

## O-23 · spec · TC-109 · R1-g
Which side wins when the description and the settings differ (Q-25), one song each on 2612211: the setting wins when the description only happens to be in another language (TC-106, TC-107) and for 「Vocal」 off (TC-116, TC-118) and the length (TC-119); the description wins when it asks for a language in so many words (TC-110, TC-112), asks for no voice (TC-117), and by pitch for the singer's gender (TC-114, TC-115, not checked by ear). Own lyrics are not consistent: Chinese lyrics with 「English」 were sung as written (TC-109), English lyrics with 「Traditional Chinese」 were translated and sung in Chinese (TC-108). No message tells the user about any of it.
Outcome: knowledge — KF-009; Q-25 in question-status.json, for PM

## O-24 · finding · TC-127 · R1-g
A renamed song is still shared under its old name: after 「Rename」 to 「Project 01」, ⋮ › 「Share」 offers 「2. A cheerful ukulele tune about a picnic.mp3」 (the same with a 299-character new name), and the file in the phone's Music folder keeps the old name too. Expected (as TC-127 asks of an unrenamed song): a file named after the song.
Evidence: screenshots/O-renamed-list.png screenshots/O-renamed-share.png
Outcome: ebug — DRA262612P0267 (ISS-AMG-14)

## O-25 · knowledge · TC-126 · R1-h
My AI Music on 17.1.0 (2612211), contradicts KP-087 (its row menu on 17.0.0): the ⋮ sheet holds 「Share」, 「Rename」 and 「Delete」, and no longer 「Report」. The song's file is still written by itself to Music/cyberlink/PowerDirector/AI Music Generator with a 「 (1)」 suffix for a repeated name; renaming a song in the app does not rename that file, and deleting it was not checked against the file. The ⋮ sheet and the 「Permanently Delete」 dialog are not in UiAutomator's page source (tap by position), the 「Rename」 dialog is.
Evidence: screenshots/TC-126-sheet.png
Outcome: knowledge — KP-087, KF-006

## O-26 · finding · TC-132 · R1-h
Deleting a song in My AI Music also deletes its file from the phone's Music/cyberlink/PowerDirector/AI Music Generator folder: after TC-132 and TC-133 「3. A smooth evening song….mp3」 and 「1. A smooth evening song… (1).mp3」 are gone from it, the other two files stay. So that folder is not a copy that survives a delete, although the dialog tells the user to have saved one; a copy made with 「Share」 is the only one kept. Adds to KP-087 and O-25; bears on Q-14.
Evidence: screenshots/TC-132-deleted.png screenshots/TC-133-after.png
Outcome: knowledge — KP-087; Q-14 in question-status.json

## O-27 · finding · TC-139 · R1-h
Going from 「Favorite」 back to 「Generated」 opens the list scrolled to the song that was on top of 「Favorite」 instead of the top of 「Generated」 or where it was left: with 「1. Apple」 on top of 「Favorite」 the list opened at 「1. Apple」, with 「Mango」 on top at 「Mango」, so the newest songs and that song's own date heading are out of view until the list is pulled down.
Evidence: screenshots/TC-140-4.png screenshots/TC-147-portrait.png screenshots/TC-140-3.png
Outcome: none — no spec covers the list position; listed under Not raised

## O-28 · knowledge · TC-147 · R1-h
The AI Music Generator pages follow only the phone's sensor: 「settings put system user_rotation 1」 does not turn them. 「adb shell wm fixed-to-user-rotation enabled」 and 「wm user-rotation lock 1」 turn them to landscape; back with 「wm user-rotation lock 0」, 「wm fixed-to-user-rotation default」 and accelerometer_rotation 1.
Evidence: screenshots/TC-147-land-generated.png
Outcome: knowledge — KP-312

## O-29 · knowledge · TC-149 · R1-h
In 「Manage」 the share icon is dimmed as soon as a failed song (red triangle) is ticked, also together with finished ones, so 「Select All」 cannot share while the list holds a failed song; 19 finished songs ticked together keep it enabled. No message says why.
Evidence: screenshots/TC-149-share-dimmed.png screenshots/TC-149-2.png
Outcome: knowledge — KF-005

## O-30 · tooling · TC-170 · R1-i
device-android.ts type drops the end of a long text (374 characters: 323, 329 and 331 arrived, in both directions; parts of 100 arrive whole). Once it failed with HTTP 500 on the keyboard switch and left the Samsung keyboard disabled with Appium's UnicodeIME selected; restored with ime enable and ime set com.samsung.android.honeyboard/.service.HoneyBoardService.
Outcome: knowledge — KP-314

## O-31 · knowledge · TC-185 · R1-j
On Android the editor turns to landscape only when Preferences › 「Change UI Edit Mode」 is Landscape or Auto-rotate (⋯ in the editor › Preferences; default Portrait). In landscape the Audio library is a panel inside the editor (tabs Personal Library / Creator Music / Meta / AI Music Generator, no search box); in portrait it is its own page (AudioPickerActivity), which with Search Music is locked to portrait. The AI Music Generator pages turn in either mode. Forcing the rotation with adb letterboxes the locked pages, which a turned phone does not do.
Evidence: screenshots/TC-185-0.png screenshots/TC-185-setting.png
Outcome: knowledge — KP-312

## O-32 · knowledge · TC-212 · R1-k
Search Music's notice 「Can't find the right music? Generate one with Google Lyria 3.」 shows on every opening of the search until 「Try it」 is tapped; after that it never comes back (reopened search, reopened Music page, app relaunch: 3 of 3). It needs fresh app data. Whether 「Close」 does the same is open: TC-212 must run before TC-213, or behind its own clear (Q-20).
Evidence: screenshots/TC-213-0.png screenshots/TC-215-1.png screenshots/TC-212-relaunch.png
Outcome: knowledge — KF-001

## O-33 · finding · TC-135 · R1-k
In a project holding only a song (made by add in My AI Music opened from the AI Magic tab) the editor's total time reads 00:00 while the song plays (「00:19/00:00」, 「00:56/00:00」); the Project tab shows the right length, 00:00:56. Not compared with a project made from other music, so it may be the editor's own behaviour with an empty main track.
Evidence: screenshots/TC-135-2p2.png screenshots/TC-136-0.png screenshots/TC-135-proj.png
Outcome: knowledge — KP-313: another mp3 in an empty project also shows 00:00, so the editor's own behaviour (O-33-a, O-33-b)

## O-34 · finding · TC-135 · R1-k
A renamed song goes onto the timeline under its old name: 「1. Apple」 in My AI Music becomes the clip 「1. A cheerful ukulele tune about a picnic_6FAAA6374.m4a」. Same cause as O-24 (renaming leaves the file's name).
Evidence: screenshots/TC-135-0.png screenshots/TC-135-1a.png
Outcome: ebug — DRA262612P0267 (ISS-AMG-14)

## O-35 · knowledge · TC-203 · R1-k
Add in My AI Music behaves by entry on 17.1.0: inside an open project it opens 「Select Range」 (start 00:00, length limited to what is left of the project, 「Import Full Song」 unticked) and ✓ puts the song at the playhead; from the AI Magic tab it makes a new 16:9 project 「Project MM-DD(n)」 with the whole song at 00:00 and no 「Select Range」. Adds to KP-097. ‹ of the generator page returns to where it was opened in the editor, Music library and Search Music.
Evidence: screenshots/TC-203-2b.png screenshots/TC-203-2c.png screenshots/TC-135-1a.png
Outcome: knowledge — KP-097

## O-36 · spec · TC-201 · R1-k
PM draws a credit mark on the 「AI Music Generator」 button of the editor's Audio sheet; 17.1.0 shows none there or in the AI Magic sheet.
Evidence: screenshots/TC-201-1.png screenshots/TC-205-1.png
Outcome: none — the PM draws the mark, the Design does not; table wording for the next draft, listed under Not raised

## O-37 · knowledge · TC-208 · wrap-up
The three hints, for Q-20 (17.1.0, fresh app data): 「Start creating with Lyria 3」 shows on the first opening of the Music page only, also when nothing closed it; 「Your generated music is here!」 shows on the first return to the generator page after the first song and not after the second; the Search Music notice shows on every opening of the search until 「Close」 or 「Try it」 is tapped, then never. The bubble on the generator page is not in the page source: read it from a screenshot.
Evidence: screenshots/TC-208-1.png screenshots/TC-066-3.png screenshots/TC-212-k4.png
Outcome: knowledge — KF-001

## O-38 · knowledge · TC-066 · wrap-up
When the 「Generating...」 dialog is left open until the end, the app opens My AI Music by itself, where the song is still dimmed for a few seconds; 「Manage」 is missing there until the first song is finished.
Evidence: screenshots/TC-066-1.png screenshots/TC-066-2.png
Outcome: knowledge — KF-003

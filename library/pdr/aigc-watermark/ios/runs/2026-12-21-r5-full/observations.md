# Observations — 2026-12-21-r5-full

## O-1 · tooling · TC-116 · R5-c
Text to Image's result page shows its download icon (genImageBrowserVC.UIButton.ttiDownload) while the image is still being drawn (greyed, TC-116-04), so a waitfor on that id ends after 2 s and the run-log wait for TC-116 recorded 2 s for a generation that took about 45 s (18:10:39 → result by 18:11:26). Wait on a later sign (credit pill change or the Generate ◆ 3 button enabled) next time. Also: after setval on the prompt, a tap at (200,640) hit the keyboard's 「t」 key (the keyboard was English this time, not zh-Hant, KP-221); (200,565) above the keyboard closed it (KP-298).
Evidence: screenshots/TC-116-04-gen.png
Outcome: fixed — tools/ttiwait.sh waits on generationLoading, not on the download icon (R5-k); prompt boxes are closed with a tap above the keyboard

## O-2 · environment · TC-089 · R5-c
Image to Video › Seedance 2.0 refused the R5-b Text to Image tulip IMG_4786.JPG (prompt 「The tulip slowly sways in soft morning light」): Custom 61 ran 219 s (18:28:57 – 18:32:36) then showed 「Error」 / 「View Details」 › 「Try Different Content — The credits have been refunded. Your content may violate our terms of service…」. Ledger: −40 Image To Video 18:29, +40 「Generation failed, credits returned」 18:32 (refund correct). Veo 3.1 took the same photo and prompt at 18:25. R4's tulip IMG_4708 used for the retry. Cause from cl_myedit at the log pull.
Evidence: screenshots/c-089-list.png screenshots/c-089-err.png screenshots/c-089-ledger.png
Outcome: none — a provider failure on Seedance 2.0 with its refund; the row was run with another photo (cause: O-3)

## O-3 · knowledge · TC-089 · R5-d
Cause of O-2 (Seedance 2.0 Custom 61, task 28781267): cl_myedit 「get status result, status=Error … errorCode=4000,desc=External Error」 at 18:32:29 — a provider failure (KP-201), yet the app shows it as 「Try Different Content … Your content may violate our terms of service」. The same errored task's status was polled again at every later visit to the Image to Video task list (11 more lines 18:41 – 18:58). Similar to R4 O-14 (moderation checkFailed shown as a terms violation).
Outcome: knowledge — inbox I-399

## O-4 · tooling · TC-100 · R5-e
tools/ttv-gen.sh (new in R5-e) went on after its model pick failed: device.ts scrollto "Kling O3" in the Text to Video model sheet exited 1 (not found between y 120-780; the sheet's last row sits at y 808), but '| tail -1' hid the exit under set -e, so it generated the default Wan 3.0 (50 credits, Custom 19, 20:48:51) under case TC-100. Used as TC-104's result (Alibaba Wan 3.0, one charge, not a second generation); files and screenshots renamed to TC-104, the wait record moved to TC-104, its taps stay tagged TC-100. Fixed: pipefail, scrollto band 240-860, and a check that the form's model reads the asked model before Generate.
Outcome: fixed — tools/ttv-gen.sh: set -o pipefail, scrollto band 240-860, model check before Generate; TC-100's rerun picked Kling O3 correctly.

## O-5 · spec · TC-056 · R5-f
AI Music Generator's button reads 「Generate Song ◆ 10」 (5 credits per song, 2 songs by default) on 16.9.0 (190163); TC-056's Action still names 「Generate for ◆ 6」. The row passed on what it checks; its wording should follow the build at the next draft (as R4 saw).
Evidence: screenshots/f-056-typed.png
Outcome: table — TC-056: the button label follows the build, 「Generate Song ◆ 10」 (report › Table questions)

## O-6 · tooling · TC-014 · R5-g
Copying the folder Library/Application Support/AIMusic/Audio from the app container with xcrun devicectl device copy from (into a new folder) failed with 「No such file or directory (NSPOSIXErrorDomain error 2)」 twice, while copying each song file by its full name worked (KP-225 / KP-277 name the folder copy). New helper tools/song-start.sh reads how a song or export starts (duration, 0.5 s levels, silences, waveform) for the no-spoken-clip rows, since WDA records no sound.
Outcome: fixed — songs are copied one file at a time by full name (tools/song-pull.sh); tools/song-start.sh reads the start of a song; the folder copy is already KP-225 / KP-277

## O-7 · knowledge · TC-070 · R5-g
contradicts KP-211 (「on 16.9.0 it leaves the clip」): AI Anime Video started from the editor (New Project with IMG_2861, clip › Effects › AI Anime Video, Vivid 10 Sec) replaced the source clip. After View › Add to Timeline the project 「AI Anime Video 12-22」 held two anime clips (0:14) and no source clip; frames of the export at 1.0, 6.9, 8.0 and 13.0 s are all anime. No project with the original clip is left in the Project tab: besides it there is a second 「AI Anime Video 12-22」 card, 16:9, 0:00, with a broken thumbnail (「?」). R4 was the same: its export IMG_4743 (TC-154) is anime at 1.0 s although its result says the source clip was kept. Whether the replacement comes at the task's end or at Add to Timeline was not isolated.
Evidence: screenshots/TC-070-12-timeline.png screenshots/TC-070-14-projects.png
Outcome: knowledge — inbox I-400, corrects KP-211; whether Add to Timeline is what replaces the clip was not isolated (TC-220: the clip stayed after View and Save)

## O-8 · finding · TC-064 · R5-i
Text to Speech's Select Voice page showed a lower price than it charged: at the first opening (Global › Audio › Text to Speech, 41 characters, Sophie; app process running since 10:34:55) the button read 「Generate voice for ◆ 1」 with 「1 credit = 1,000 characters」, but Generate sent total_credit 2 (cl_myedit session 28792610, 10:44:05) and took 2 (pill 11762 → 11760; ledger 10:44 −2). Reopened at 11:33 and after an app relaunch at 11:35, it read 「◆ 2」 「2 credits for every 1,000 characters or less」 (as R4), so 1 of 3 openings showed the wrong price. The feature list was fetched as the page opened (cl_credit queryFeatureList 10:43:54, 200 at 10:43:55) and again at the tap (10:44:04); likely a built-in default shown until a price list is loaded and not refreshed on the page (inferred, not confirmed).
Evidence: screenshots/TC-064-06-voice.png screenshots/g-ttsprice-2.png screenshots/g-ttsprice-4.png screenshots/g-ledger.png

Repeated in R5-m (2026-12-23): seen again on the first opening after an app relaunch, see O-25.
Outcome: ebug — ISS-AWA-58 (with O-25; names the closed DRI261864-0023); not filed. The price rule: inbox I-406

## O-9 · tooling · TC-076 · R5-i
device.ts scrollto "AI Sketch" run in the editor after two refused presses dragged the selected photo out of the preview frame (its column x=210 crosses the preview; as KP-301 for titles); undone with Undo/Redo before TC-076's style was applied. Also: vwait-style loops that count 「Processing」 rows with one els can end early on an empty read (TC-070's first wait ended at 11:02:52 with 3 minutes left; its waits.jsonl end was corrected by hand to 11:07:18, the time tools/vwait.sh saw it done). New helpers tools/produce.sh (Produce, wait, pull, C2PA) and tools/style-project.steps (video + photo project up to Portrait).
Outcome: none — a finger slip undone in the run and a wait's end corrected by hand; the helpers written after it (produce.sh, style-project.steps) avoid both

## O-10 · finding · TC-156 · R5-i
Text to Image opened from the Image to Video result page's 「You might also like」 closes to the Launcher Home tab, not to the result page (‹ ttiEntryVC.UIButton.close), again on 190163 as in R4 (O-8 there, drafted as ISS-AWA-49, unfiled).
Evidence: screenshots/TC-156-15.png screenshots/TC-156-16.png
Outcome: ebug — R4's ISS-AWA-49 seen again on 190163: still unfiled in ebugs/2026-12-21-r4, not redrafted

## O-11 · finding · TC-182 · R5-i
AI Art's button reads 「Generate for ◆ 2」 while no photo is imported (greyed) and 「◆ 6」 once one is; the charge is 6 (cl_myedit total_credit 6 at 12:42:49). Seen on 1 opening, Baby Face, 16.9.0 (190163).
Evidence: screenshots/TC-182-00d.png screenshots/TC-182-01.png screenshots/TC-182-02.png
Outcome: none — not drafted, left to the user: 1 of 2 openings looked at (R4's TC-182-00 showed ◆ 6 with no photo), the button cannot be pressed at ◆ 2 and the charge, 6, is the price shown once it can

## O-12 · knowledge · TC-179 · R5-i
Image to Video keeps the option values when another model is picked, so a model's price depends on the models picked before it (Kling 3.0 ◆ 30 with sound On, ◆ 20 after a model left sound Off; Veo 3.1 20 or 32, Kling 2.6 40 or 25). Same from the Launcher and the editor: compare prices between entries only in the same picking order.
Evidence: screenshots/TC-179-23.png screenshots/TC-179-22.png
Outcome: knowledge — inbox I-401

## O-13 · tooling · - · R5-i
run-log.ts checkpoint --help writes a checkpoint whose text is --help; the junk block was removed from run-state.md by hand.
Outcome: none — the junk block was removed by hand; run-log.ts was not changed (checkpoint --help still writes a checkpoint): named in the report for the orchestrator

## O-14 · finding · TC-220 · R5-j
AI Anime Video from the editor: after leaving the trim page (‹) the task list's Retry reopens the price sheet, but the selected clip is no longer held: closing it, then Try it Now › 「Generate for ◆ 40」 showed the tips sheet and an empty Select Media instead of the trim page, already charged (11465 → 11425, task 「Vivid#2」 Error), and Select Media's ‹ only answers 「Please select a video to generate your AI Anime Video」 / OK, so the page cannot be left without picking a video or closing the app. Same charge-at-the-tap cause as DRI261900P0007 (TC-219); seen once.
Evidence: screenshots/TC-220-02.png screenshots/TC-220-03.png screenshots/TC-220-04.png screenshots/TC-220-08.png screenshots/TC-220-10.png
Outcome: ticket — second charge on Retry: DRI261900P0007 (Assigned); Select Media cannot be left: DRI261886-0063 (NewCreated). The lost clip was seen once and has no card of its own; both charges were refunded at 17:20 (O-20)

## O-15 · finding · TC-226 · R5-j
AI Anime Video from the editor: the style page's history icon, pressed right after the page opens, shows the task list with a ✕, and that ✕ closes the whole tool to the editor with nothing selected (main clip once, overlay clip once with screenshots and once more in passing), instead of returning to the style page. After the price sheet's own history has been opened first, the same icon shows the list with ‹ and home, and ‹ returns to the style page (TC-219-08, TC-224-08/09). No credits involved.
Evidence: screenshots/TC-226-04.png screenshots/TC-226-05.png screenshots/TC-220-08.png screenshots/TC-220-09.png screenshots/TC-224-08.png screenshots/TC-224-09.png
Outcome: ebug — ISS-AWA-59 (names the closed DRI241636-0021); not filed

## O-16 · tooling · - · R5-j
tools/vwait.sh printed 「done at」 while the task was still Processing, because its poll limit had been reached: read the task list before trusting it. R5-j used a check for 「View」 with no progress words instead.
Outcome: none — tools/vwait.sh was not changed; later segments checked for View with no progress words: read the task list before trusting it

## O-17 · finding · TC-264 · R5-k
AI Style Transfer panel, AI Sketch tab: with a style applied, open the tab's ⓘ (Create AI Sketch Photo) and close it with ✕: the ⌀ (None) button turns grey (enabled=false) and does nothing although the style is still applied; changing tabs does not bring it back, picking another style does. 2 of 2 from Launcher › AI Magic › AI Sketch and 1 of 1 from Editor › Photo › Portrait › AI Style Transfer. Not about the watermark; candidate for its own eBug (R4 O-16 saw the grey ⌀ too).
Outcome: ebug — ISS-AWA-60 (with O-23); not filed

## O-18 · tooling · TC-255 · R5-k
R5-k helpers and slips: device.ts page source hangs on the Recents album of Add Media, use album AT; a photo cell pressed by id does nothing, tap its coordinate; a toolbar label off screen is not found by lbl, drag the toolbar first. New in tools/: style-sweep.sh, stylepress.sh (styles), isave.sh (Save and pull), tti-controls.steps, ttiwait.sh (waits on generationLoading). waits.jsonl holds one false 'TC-255 start' at 16:27 (a chained script pressed Opacity instead of Tools, nothing generated); the later start is the real one. log-slice gives 0 lines per case because of the UTC windows (KP-302); charges were read by hand.
Outcome: fixed — the helpers written in R5-k; tti-controls.steps is now a recipe of the table; the false wait start is named in the observation

## O-19 · knowledge · TC-271 · R5-k
Text to Speech from Global › Text in the editor: the text is put on the timeline as soon as ✓ is pressed, before Select Voice; Select Voice's ‹ leaves it there, two Undo remove it. Generate adds the voice on a new music track from the text's start and sets the text object to the voice's length. Seen once on 16.9.0 (190163), iOS (TC-270, TC-271).
Outcome: knowledge — inbox I-402

## O-20 · finding · TC-219 · R5-l
The two refunds R5-j and R5-k were waiting for came: 「Generation failed, credits returned +40」 twice at 17:20 on 2026-12-22 for the AI Anime Video tasks charged at 14:07 (TC-219) and 14:12 (Vivid#2, O-14), about 3 h 10 min after the charge (R2 saw about 3 h too). Balance 11312 → 11392. So leaving the trim page costs nothing in the end, but the credits are missing for about 3 h: the TC-219 text 「no refund」 should be read with this at the wrap-up.
Evidence: screenshots/L-ledger-start.png
Outcome: ticket — DRI261900P0007 (Assigned) still matches; TC-219's text corrected at the wrap-up (refund at 17:20); refund time: inbox I-404

## O-21 · knowledge · TC-280 · R5-l
TC-277 and TC-280: the row's own title 「Hello, this is a test of the AI voice.」 holds the word 「a」, which 16.9.0's terms check still refuses from the text toolbar entry (「Try Different Content … Please use another photo or video」 after about 4 s, not ~2 min as KP-278 says; nothing charged; seen once this run). Confirms KP-278 / ISS-AWA-40; the table's title should be worded without 「a」 at the next draft, or a row of its own should hold the refusal. waits.jsonl holds one short TC-280 wait (4 s) that is this refused try.
Evidence: screenshots/TC-280-02.png
Outcome: table — TC-277, TC-280: a title without the word 「a」. Confirms R3's unfiled ISS-AWA-40; the time: inbox I-405

## O-22 · finding · TC-292 · R5-l
Extract Audio in the editor swaps out an audio clip already on the timeline: Project 12-22(17) held IMG_2863 on the main track and the clip 「IMG_2863(1)(5)」 (0:05) on music track 1, which every new project gets by itself (KP-227). Global › Audio › Extract Audio › IMG_2862.MP4 added the extracted sound as 「Cardi B Court_Soure.mp4」 on music track 2, and music track 1 then held 「IMG_2862(3)」, as long as IMG_2862, in place of 「IMG_2863(1)(5)」. One Undo brought 「IMG_2863(1)(5)」 back and removed the new clip; Redo put the swap back. Seen once, 16.9.0 (190163); R5-k's extract into Project 12-22(7) was not looked at for this. May be the cause behind KP-227 (an audio clip tied to the last extracted or added video). Not about the watermark.
Evidence: screenshots/TC-292-01.png screenshots/TC-292-04.png screenshots/TC-292-u1.png screenshots/TC-292-u3.png

Repeated in R5-m (2026-12-23): not seen again, the starting state (a stray clip on track 1) did not come up, see O-27.
Outcome: none — seen once, not reproduced (O-27): it needs a project that already carries the stray clip of KP-227; watch at the next run

## O-23 · finding · TC-304 · R5-m
O-17 (⌀ greyed after ⓘ › ✕ on AI Sketch) seen again from the overlay photo's toolbar › Portrait › AI Style Transfer in Project 12-22(19): Graffiti applied, ⓘ › ✕, ⌀ greyed, a tap at it does nothing; picking Sweet brings it back. So the third entry shows it, seen once there.
Evidence: screenshots/TC-304-c8-back.png screenshots/TC-304-c10-infoclosed.png screenshots/TC-304-c11-reset-after-info.png screenshots/TC-304-c12-style-Sweet.png
Outcome: ebug — ISS-AWA-60 (with O-17); not filed

## O-24 · tooling · TC-305 · R5-m
R5-l helpers in tools/: new-project.steps <last case> (share screen → balance → new project with IMG_2863), play-export.steps <case> (deselect, play from 0:00, open Produce), avc-controls.sh <case> (AI Voice Changer tabs, tiles, filter; about 5 min), avc-apply.sh <case> <x>, tts-controls.sh <case>, style-controls.steps <case> <heart x> (compare tap, Report, heart). AI Style Transfer gives back a style already made for the same photo in about 12 s without 「Working our magic」; a second press on the applied style makes it anew (about 35 s).
Outcome: fixed — helpers written in R5-l; the .steps ones are now recipes of the table

## O-25 · finding · TC-064 · R5-m
O-8 seen again, now on demand: after an app relaunch (terminate, launch 09:00:50) the first opening of Text to Speech (New Project › IMG_2863 › Audio › Text to Speech, 「Hello there, this is one short voice test.」, 42 characters, Sophie) showed 「Generate voice for ◆ 1」 and 「1 credit = 1,000 characters」 and kept showing it for the 5 s it was watched; Generate at 09:03:40 took 2 (pill 11388 → 11386; log session 28811095, credit 2). Reopened right after in the same app session it read 「◆ 2」 / 「2 credits for every 1,000 characters or less」. With the three openings of O-8, 2 of the 5 looked at for this showed the wrong price, here the first opening after the app was started; the first one after the 11:35 relaunch on 12-22 did not, so not every first opening does. Under-quoted price, own eBug candidate.
Evidence: screenshots/m-o8-0.png screenshots/m-o8-voice.png screenshots/m-o8-after.png screenshots/m-o8-voice2.png
Outcome: ebug — ISS-AWA-58 (with O-8); not filed

## O-26 · knowledge · TC-331 · R5-m
Correction to KP-303 (and R4's O-20): the editor's completion banner for Image to Video does show while the editor stays open, and it does not close by itself. Two tasks from Global › AI Magic (Vidu Q3): back in the editor at 10:04:52 and 10:09:40, banner at 10:05:21 (51 s after Generate) and 10:10:15 (55 s); it stayed 95 s until 「View」 was pressed. The difference to R3 / R4 is how it was watched: here only screenshots were taken, no page read (device.ts els / waitfor / tap look-up). R4 read the page while polling. Likely, not tested: a page read makes the banner go away or keeps it from showing. How to press it: View 355,213 and Close 56,213 pt on iPhone Air with `drag x y x y 30` (no look-up). Helper tools/banner-wait.sh. So Q-22 can be answered: this build shows the banner.
Evidence: screenshots/m-331-p51.png screenshots/m-331-p52.png screenshots/m-331-p225.png screenshots/m-333-banner5.png
Outcome: knowledge — inbox I-403, corrects KP-303 and KP-211; that a page read hides the banner is likely, not tested. Q-22 updated

## O-27 · finding · TC-307 · wrap-up
O-22 not seen again: after the 09:00:50 relaunch a new project from IMG_2863 had no stray music clip (O-22's 「IMG_2863(1)(5)」 / KP-227), so its starting state never came up. The nearest that could be built: a Text to Speech voice on music track 1, then Global › Audio › Extract Audio of IMG_2862 → 「Cardi B Court_Soure.mp4」 came on track 2 and the track 1 clip kept its name and place. The next new project was clean too. O-22 stays seen once; it needs a project that already carries the stray clip.
Evidence: screenshots/m-o22-0.png screenshots/m-o22-1.png screenshots/m-o22-2.png
Outcome: none — O-22 did not come up again; its starting state could not be built

## O-28 · finding · TC-309 · wrap-up
AI Music Generator, Genre / Mood chips are matched inside other words: with the chip 「Tech House」 chosen (description 「Tech House」), 「House」 already shows as chosen, and pressing it takes 「House」 out of the description, leaving 「Tech」, instead of adding a second genre; pressing it again gives 「Tech, House」. The same with 「Sexy Drill」 and 「Sexy」: 「Drill」 is left, the separator is lost (「Tech, House Drill」) and 「Sexy」 stays unchosen. So the prompt sent for the song is not the one picked. Every time, 4 of 4 entries: the AI Magic tab (10:36, minimal: description 「Tech House」, Genre › House), Global › Audio, Global › AI Magic, Global › Audio › Music. Not about the watermark: own eBug candidate, not filed.
Evidence: screenshots/m-chip-1.png screenshots/m-chip-house.png screenshots/m-chip-sexy.png screenshots/m-chip-tab-1.png screenshots/m-chip-tab-2.png screenshots/m-309-all-genre-end.png screenshots/m-309-all-mood-end.png
Outcome: ebug — ISS-AWA-61; not filed. The reviewer confirms the reading of the PM's 「whole match」

## O-29 · environment · TC-326 · wrap-up
Instagram target on Image to Video's result page: iOS asked 「wants to open “Instagram”」 for IG Reels both times but opened Instagram at once for the Instagram target (TC-326, TC-329). A press sent blind after it lands inside Instagram: here a swipe opened a saved profile's password page (nothing typed, backed out). Look at the screen after each share target before the next press.
Evidence: screenshots/m-326-ig.png screenshots/m-326-ig2.png
Outcome: none — how iOS opened Instagram from the share targets; nothing typed, backed out. Look at the screen after each share target

## O-30 · tooling · TC-321 · wrap-up
Segment tools for the next iOS run: tools/music-chips.sh (every Genre / Mood / Theme chip by id), music-controls.sh, music-rest.sh (about 2 min, no timeout wrapper), music-theme2.sh, song-gen.sh, song-save.steps, song-pull.sh, banner-wait.sh, artwork-tiles.sh. A page read cuts a text field's value at 500 characters, so compare the counter, not the text. After AI Magic is used the editor toolbar stays scrolled: drag 100,850 → 380,850 first.
Outcome: fixed — segment helpers kept in the run's tools/ folder; song-save.steps is now a recipe of the table

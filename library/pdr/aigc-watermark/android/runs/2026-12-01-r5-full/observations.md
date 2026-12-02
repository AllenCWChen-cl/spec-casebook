# Observations — R5 (AIGC Watermark Android, 16.9.0 2611301, Samsung SM-A5560)

- **O-1 (closest TC-046, R5-b).** AI Magic › My Artwork › 「AI Art」 group thumbnail (Dec 01) shows the 「Try with
  example」 source photo (a woman), not the Baby Face result (a doll); the group's list and result page show the
  result. No AI label either way, so TC-046 is unaffected. Evidence: screenshots/TC-046-myartwork.png. Not in any
  spec row; for the user at review.
- **O-2 (closest TC-051 / TC-089, R5-b) contradicts KP-080.** On 2611301 a Text to Image result saved a second time
  writes a new file every time (names `1_<task id>_<save ms>.jpg|png`), labelled when Off and unlabelled when On; the
  R1/R3 defect DRA262611P0216/P0217 (second Save writes nothing) no longer reproduces. KP-080's first sentence is out
  of date for this build.
- **O-3 (closest TC-121 / TC-048, R5-b) contradicts KF-001.** Text to Image and AI Art saved with the switch On now
  carry one CyberLink manifest (compositeWithTrainedAlgorithmicMedia, no ingredient), not Google's; DRA262611P0218
  no longer reproduces on 2611301. Off saves: one CyberLink manifest, trainedAlgorithmicMedia.
- **O-4 (tooling, R5-b).** On the Text to Image result page opened from My Artwork, `id iv_home` reported a click
  twice but the page stayed; `tap 1001 157` on the same icon went to the Launcher. Not an app finding.
- **O-5 (closest TC-020, R5-c) contradicts KF-004.** With the switch Off the Image to Video result page's still preview
  shows no 「AI」 badge on 2611301 (KF-004 saw one on 2611193), and the full-screen player shows none in its first
  seconds either (screen recording, recordings/TC-020-step5-sheet.png): DRA262611P0219 no longer reproduces. The
  saved file still carries the label 0–2 s (TC-021). KF-004 is out of date for this build.
- **O-6 (closest TC-091, R5-c).** Seedance 2.0 rejected the AI Art Baby Face photo (a doll held in a hand) with
  「Try Different Content / Credits have been refunded. Your content may violate our terms of service…」; the 40
  credits came back (the other four models took the same photo). The retry used the R5-b tulip Text to Image saved
  Off, whose burned-in AI label the model animated into the whole video (a fainter grey icon top-left throughout,
  besides the app's dark label at 0–2 s). Fixture note: feed Image to Video a non-AI photo (or an On save) when a
  row judges the label's timing. Evidence: screenshots/TC-091-seedance-details.png, TC-091-corner-timeline.png.
- **O-7 (closest TC-026, R5-d; network, refund in O-8).** On Wi-Fi 「QAU-Hinet」 (0% ping loss) the first Character
  Motion Swap (Wan 2.2 Animate, example photo + 13 s example video, 23:58) uploaded the photo but the video's S3 PUT
  failed twice (`java.io.IOException: unexpected end of stream on https://cl-aol-media-demo.s3-accelerate…` at
  00:01:01 and, after 「Retry」, 00:03:10): task 「Character Motion Swap - 1」 went to 「Retry」, then 「View Details」 ›
  「An Error Has Occurred / Credits have been refunded…」 with a 「Need Help?」 dialog. While that failed task was in the
  list, 「Create another one」 only flashed the toast 「Uploading Unsuccessful」 and stayed on the list
  (screenshots/O-7-cms-uploading-unsuccessful.png) until the app was relaunched. The phone was moved to
  「17F-QAAPP-2.4G」 (KP-105): every later upload took under 90 s. As KP-105, recheck the upload failure itself on a
  stable network before filing.
- **O-8 (closest TC-026, R5-d) — missing refund, defect.** The failed task of O-7 said 「Credits have been refunded」,
  but the 39 credits never came back: totalRemain 727 (23:58:30) → 688 (00:04:41) and stays there; logcat
  getCreditHistory at 00:42 and 01:09 lists `creditUsage=-39, featureId=MotionSwap,
  actionId=genvideo_1_sec_cyberlink_wan2.2animate_custom_videobg, createTime=2026-12-01T15:58:31Z` with no
  `returned` row after it (the Kling O3 Video Edit by Chat failures at 16:25 and 16:48 Z each got `returned +35`
  within 15 s). Mine › Credits › Details shows no December group after local midnight (KP-070). Needs its own eBug
  (run step 8) once the user files; log: logs/R5-d-20261202-011455/logcat-live.txt (S3 failure 00:01:01 / 00:03:10,
  getCreditHistory 00:42:37 and 01:09:45).
- **O-9 (closest TC-032 / TC-033, R5-d).** The first AI Storytelling story (「AI Storytelling 1202」, 00:39, ◆ 25) failed
  in the app after its status poll (every 0.5 s) got HTTP 429 `{"error":{"code":"TooManyRequests"}}` at 00:39:50
  (`StoryTellingRepository: executeMyCreationWorkflow: polling failed`), although FCM said 「Good news! Your AI
  Storytelling task is almost ready」 at 00:40:58. The history card offers only 「View Details」 › 「Need Help?」 and ⋮ ›
  Delete; the 25 credits were not returned (getCreditHistory 01:09: `-25 Storytelling genscript_60_sec_cyberlink
  16:39:03Z`, no `returned` row; the second story's -25 at 17:11Z has none either, totalRemain 365 at 01:12). A second story (「AI Storytelling 1202(1)」, 01:11) failed the same way (429 at 01:12:12, polling failed):
  2 of 2, TC-032/033/034/110 Blocked as defect. Candidate eBug for the user: stories charged and lost to the app's
  own 0.5 s polling rate.
- **O-10 (closest TC-114, R5-d).** Video Edit by Chat with Kling O3 on the non-AI 640 × 480 U_VIDEO clip
  (U_20250224163404216.mp4, 7 s) failed twice (00:25, 00:48) with `{"status":"Error","detail":{"desc":"External
  Error","error_code":4000,…"error_code":4001}}`, 「An Error Has Occurred / Credits have been refunded…」, each refunded
  (+35) within 15 s; Gemini Omni Flash 1.1 took the same clip. A third try used the 16 s U_VIDEO keyboard clip (first
  10 s, ◆ 50). As KP-120: a provider failure, refunded, not filed.
- **O-11 (setup, R5-d).** The Pro test subscription lapsed to Free during the segment (Launcher tab 「Mine」, Mine
  「Free」 「Claim offer」 at 00:05): TC-001/003/005/006 were run then (all Pass). AI Storytelling then read 「Subscribe Pro
  to Unlock」 (the account's free story already used), so the Pro test subscription was bought again at 00:38 on the
  Google Play test sheet (「測試卡片，一律核准」, SKU annualsubscription_bf_2610, renews every 30 min as a test,
  screenshots/r5d-play-test-sheet.png): Pro again, 「Monthly Credit Bonus」 +100 (365 → 465).
- **O-12 (closest TC-041, R5-d).** Talking Avatar is not on the Launcher's AI Magic tab on 2611301 (only in the
  editor's AI Magic panel and the Audio toolbar). On its script page 「Generate for ◆ 10」 stayed disabled after typing
  (estimate 「4 s」) until the keyboard's 「Next」 bar was tapped (estimate then 「7 s」); `hidekb` alone did not enable it.
- **O-13 (closest TC-036, R5-e).** After a Text to Video 「Save」 the result page's button reads 「Save Successful!」
  and is disabled; a second tap on the same page writes nothing (only the earlier 「Saved to Gallery」 toast was still
  up). Reopening the result from the task list enables 「Save」 again and each Save then writes a new file
  (KP-080). Not a finding: noted so the 「Save again」 rows reopen the page first.
- **O-14 (closest TC-035, R5-e) contradicts KF-004.** With the switch Off, the Text to Video result page's still
  preview has no aigc_badge_overlay and the full-screen player shows no label in its first 2 s (screencaps at 0.55 /
  1.28 / 2.02 s), as O-5 for Image to Video: DRA262611P0219 does not reproduce on Text to Video on 2611301 (R3 TC-035
  failed on it on 2611193). Text to Video models on 2611301: the same 9 as KP-117 (no Flux, Vidu, Hailuo, Pixverse).
  Prices: Kling O3 9:16 5s 1080p ◆30 (done in ~1.5 min), Veo 3.1 16:9 4s Fast ◆28, Seedance 2.0 9:16 5s Fast 720p
  ◆40, Wan 2.7 9:16 5s 1080p ◆40.
- **O-15 (closest TC-061, R5-f) contradicts KF-005.** On 2611301 a project of one non-AI camera photo plus an AI Music
  Generator song is treated as AI content on export: switch Off → the 「AIGC Watermark」 dialog at the editor's
  「Export」, the AI label at 0.0 / 1.9 s (gone at 2.1 s) and one CyberLink manifest (compositeWithTrainedAlgorithmicMedia);
  switch On → no dialog, no label, still one CyberLink manifest (TC-062). DRA262611P0223 (R1/R3 Fail on 2611161/2611193)
  no longer reproduces; TC-061 passes now. Unchanged: music 「Generate for ◆ 10」 still opens no AIGC dialog
  (DRA262611P0229; TC-054/057 Fail, TC-055/056 Blocked) and the songs themselves still carry no C2PA (TC-119, KF-008).
  Knowledge parked I-045.
- **O-16 (closest TC-123 – TC-127, R5-g) contradicts the plan's policy block (Q-13 「the asset stays inside the
  project」).** On 2611301 each timeline tool's generated asset is a readable file under
  /sdcard/Android/data/com.cyberlink.powerdirector.DRA140225_01/files/ (adb pull works, no root): AI Anime Video
  `AIVideoAnime/Cache/<style> - <date> - N - <ms>.mp4` (same name as the timeline clip), AI Cartoon
  `AICartoon/Cache/<style> - 1 - <ms>.jpg`, AI Sketch `AISketch/Cache/<style> - 1 - <ms>.jpg` (the timeline photo is
  renamed to that file), AI Text to Speech `TextToSpeechCloud/Cache/1_<ms>.mp3`, AI Voice Changer
  `AIAudioTools/<source>/<source>_voice_changer_preset_<lang>_<voice>_VoCh_<ms>.m4a`. c2patool: anime, cartoon, sketch
  (compositeWithTrainedAlgorithmicMedia) and TTS (trainedAlgorithmicMedia) each carry one CyberLink manifest
  (claim generator 「CyberLink C2PA」, Valid); the Voice Changer m4a has none (「No claim found」, TC-126 Fail, candidate
  eBug for the user). So TC-123 – TC-127 were run instead of left Blocked; the next draft can drop
  `observability-asset` from `unavailable` and write these paths into the rows. AI Cartoon / AI Sketch charged nothing
  (KP-091, KP-113); the Professional voice 「Jill」 charged nothing either (127 before and after, Pro).
- **O-17 (closest TC-070, R5-g) refines KF-006 / KP-079.** The AI Anime Video task started from the editor finished at
  02:01:55 (FCM), but its automatic gallery copy (Movies/cyberlink/PowerDirector/AI Video Anime/Vivid - Dec 02 - 1 -
  1796148444201.mp4) was written at 02:07, when the result was opened from the task list (View) and added to the
  timeline, not at finish. Switch Off at the time; the copy carries one CyberLink manifest (trainedAlgorithmicMedia).
  Other changes vs R3 on 2611193, both now passing: AI Style Transfer (AI Anime / AI Cartoon / AI Sketch tabs) is back
  under Photo › 「Portrait」 (TC-073 – TC-078 run, Q-22), and a Professional AI Voice Changer voice project gets the
  AIGC dialog and label on export (TC-068 Pass, as KF-005 for 2611251). The editor preview still never draws the AI
  label (TC-064/067/070/073/076, Q-10).
- **O-18 (closest TC-163, R5-i).** Video Edit by Chat on Kling O3 failed again at the provider on a short U_VIDEO
  source (keyboard clip U_20250227113507836.mp4, trimmed to 3.0 s, ◆20): the task went from 「Processing…」 to 「View
  Details」 → 「An Error Has Occurred / Credits have been refunded. Please adjust your video, prompts or image and then
  try again.」 within ~30 s of 「apply effect response code->200」; totalRemain stayed 125 (nothing charged, KP-120). As
  O-10, Kling O3 rejects these 640×480 clips; PixVerse V6 (3 credits a second) took the same clip and prompt and
  finished in ~2 min, so the entry rows in R5-i generate on PixVerse V6. Also: a 3.0 s selection is shown 「00:04」
  and billed 4 s (◆12) while the result lasts 2.94 s (DRA262611P0343). The Video Edit by Chat result page also carries 「You might also like」
  (another way into other tools, not in TC-159's list).
- **O-19 (closest TC-175, R5-i).** The balance rose by 39 with no action of the run: totalRemain 101 at 02:52:32, then
  128 at 03:00:36 after only TC-175's ◆12 charge (101 − 12 + 39). 39 is the Character Motion Swap charge whose refund
  was missing since R5-d (O-8, 23:58:31), so it is probably that refund arriving ~3 h late; Credit Details showed only
  2026-11 after local midnight (KP-070), so the row could not be read. Check Credit Details in daytime before filing
  O-8's missing refund. Also seen: in a project made by Launcher › New Project, system Back in the editor opened the
  New Project Add Media picker and Back there opened an empty untitled editor; the project 「Project 12-02(7)」 was
  intact on the Project tab (not a row of this table). The AI Art result page's image-to-video button (toI2v_button)
  shows only an icon on 2611301, with no text or content-desc 「Turn the image into a video」 (TC-190).
- **O-20 (closest TC-199, R5-j).** Credit pack bought on the Google Play test-card sheet at 03:42 (「200 Credits」 $540.00,
  「測試卡片，一律核准 / 這是測試訂單，您無須為此付費。」, 一鍵購買; `doVerifyPurchase … status=OK` 03:42:30): balance 32 → 232
  (BonusItem purchase_cp200). The app then offered 「想同時取得「500 Credits」嗎？」 (暫時不要) and 「Check Backup Protection」
  (Later; 「Don't show again」 left unticked). At 04:10 FCM logged 「Oh no .. Your VIP benefits have ended」 and 「Your
  benefits end in 1 days」, but the Pro tab still read 「Pro / You're on the highest plan」 at 04:13 (the 30-minute test
  renewal, O-11). R5-j used 80 + 200 − 48 × 3 − 28 = 108 credits left.
- **O-21 (closest TC-228, R5-j).** Text to Video on 2611301 keeps a prompt limit per model (Kling 4.0 3000, Wan 3.0 and
  Gemini Omni Flash 20000, Seedance 2.5 5000, Seedance 2.0 and Wan 2.7 4900, Veo 3.1 3900, Happy Horse 1.1 and Kling O3
  2400); Wan 2.7 adds 「Add up to 5 reference media (Optional)」 (Add Media All / Video / Photo) and 「Inspirations」 cards that
  fill the prompt, and its 「Generate Sound by AI」 Off is disabled. Wan 2.7 prices: 5 s ◆40, 10 s ◆80, 15 s ◆120, 720p ◆25.
  Identical from the editor's AI Magic and the Launcher's AI Magic tab; the editor entry opens the form with no intro page
  and resets the model to Kling 4.0 on each open. Cinematic Reel prices on 2611301 as KP-096: Horror Movie 70, Fast Cut 72,
  Micro Cinema / One-Take Shot / Time Lapse / Handheld Camera 48; every editor entry (Global › AI Magic, Photo and PIP Photo
  first layer) opens the same carousel and never takes the selected photo (KP-125, DRA262611P0342). Reels finished in ~4–6
  min on 17F-QAAPP-2.4G. Also: the table v9 has no TC-214 – TC-225 (the AI Remove Sections named in R5-j's title), so no AI
  Remove row was run; a `lbl "Pro"` on the Launcher matched 「New Project」 and its Add Media ‹ left one more empty untitled
  editor project (O-19).
- **O-22 (closest TC-233, R5-k).** AI Anime Video takes its credits on 「Generate for ~40」 (logcat `create session` 04:23:40,
  pill 208 → 168), before the trim page, its Next and the 「You bought 10 seconds…」 Continue. The trim page's ‹ then asks
  「Leave This Page? Your AI Anime Video isn't finished yet. Credits already used won't be refunded if you leave now.」;
  Leave kept the 40 and left a task 「Vivid · 0:10 · Retry」 in the task list (its Retry was not tried). The run lost
  40 credits to this while reading TC-233's source values; TC-239 used its session for TC-241 instead. Whether the
  Launcher entry also charges before the media picker was not checked (no spare credits). Not filed: the warning says so.
- **O-23 (setup, R5-k).** The Pro test subscription had lapsed again by 04:16 (Mine 「Free / Claim offer」, after R5-j's
  04:10 「VIP benefits have ended」 push): bought again at 04:19 on the Google Play sheet showing 「測試卡片，一律核准 / 這是
  測試用的訂閱項目…你無須真正付費」 (screenshots/r5k-play-test-sheet.png), Pro again with the 100 monthly bonus (108 → 208).
  Fixture made for TC-250: Speech_Recording_20261202.m4a (6.22 s English speech from the computer's `say`, AAC, no C2PA)
  pushed to /sdcard/Recordings/Voice Recorder/ and added to 「Project 12-02(7)」's audio track (files/r5k-fixture-speech.m4a).
  Talking Avatar's custom avatar (+) needs an over-18 / photo-rights declaration ticked; the run did not accept it, so
  the Talking Avatar rows used the first preset avatar. A first 「View」 tapped by position opened Talking Avatar 2 instead
  of 3 and saved it a second time (files/r5k-ta2-second-save.mp4, identical decoded content). Two more empty untitled
  editor projects may exist from `lbl Pro` / `lbl Project` matching 「New Project」 (O-19, O-21).
- **O-24 (closest TC-272, R5-l).** In 「Project 12-02(7)」 the non-AI keyboard photo 20250227_113730.jpg, inserted at the start of
  the main track for TC-268, was drawn in the editor preview only until the photo toolbar's 「Tools」 was first opened; from
  then on the preview shows black where the photo is (with the overlays drawn over it), also after reopening the project and
  while playing (screenshots/r5l-reopen.png, r5l-preview-play.png). An AI Images photo added later for a check drew normally
  before and after Tools › Text to Image (r5l-probe-pair.png, r5l-probe2-pair.png), so Tools alone does not cause it; not
  investigated further (not this feature's subject; no export was made of that project). Not filed.
- **O-25 (closest TC-274, R5-l).** The PIP Photo toolbar's Tools item is labelled 「Text to Image」 on 2611301, as on the main
  Photo toolbar; the toolbar sheet writes it 「AI Text to Image」 for the PIP toolbar only. The entry is where the sheet puts
  it, so TC-274 passes; the label difference is the sheet's own wording, noted for the wrap-up (Q-22 area).
- **O-26 (setup, R5-l).** Tooling: in 「Project 12-02(8)」 `clear editText` closed the title's text editor and the following
  `type` keystrokes went to the editor, which ended on the Launcher's Image to Video intro (nothing charged, no 「Don't show
  again」 ticked); it left one non-AI 「Tap to Edit」 title at 0:00 in that project. Use `setval editText` for the TTS title.
  Also: `lbl Project` still matches 「New Project」 (O-19); the Project tab is tapped by position (757, 2085). The viewer's
  home icon (iv_home) returns to My Artwork, not the Launcher, so the next position tap hit 「Image to Video」 on the viewer
  twice (left with ‹, nothing generated or charged). The AI Cartoon style taps were judged by screenshot (~10–20 s each);
  the R5-l loop waited ~100 s each by mistake. Credits 59 → 49 (Text to Image 3 ×2, TTS 2 ×2; AI Cartoon / AI Sketch free).
- **O-27 (closest TC-307, R5-m).** Text to Speech opened from the Text toolbar on a selected title replaces nothing and adds
  no title: after 「Generate voice for ◆ 2」 the title keeps its text, gains a TTS mark and is shortened to the voice's
  length (~3 s, from the default 5 s); the voice goes on audio track 1 at 0:00. Charge 49 → 47 seen only on the
  pill: logcat had no new `totalRemain` line after the charge for the rest of the segment (last 06:54:37 = 47; the
  Mine page read 47 at 07:22). Tooling: `waitfor "Saved to Gallery"` answered after 0 s on every Produce this segment
  (the files were complete: durations matched), and `lbl "Text to  Speech"` does not match the toolbar's wrapped
  label (tap by bounds, KP-134). New fixtures on the Samsung: 「Project 12-02(10)」 (clip + title 「Hello, this is a
  test of the AI voice.」 + its TTS voice), 「Project 12-02(11)」 (clip, stopwatch overlay U_1620580704931375023.mp4,
  Speech_Recording_20261202.m4a on audio 1; the three test voices (Jill, Kathleen, Margaret) undone after export),
  「Project 12-02(12)」 (clip + overlay photo 20261013_145613.jpg turned AI Sketch Oil Painting). No credits used by
  AI Voice Changer, AI Cartoon or AI Sketch from any entry.

## O-28 (R5-n, TC-355) A monthly giveaway arrived mid-segment
At 07:42:31 logcat `getMemberCreditRemain` listed a new bucket `remainCredit=40, category=give_away, eventId=giveaway_monthly` beside the 200-pack remainder (total 47 → 82, after the TC-343 song 42 → 82). No action of the run; probably the Stage server's monthly giveaway for the account.

## O-29 (R5-n, TC-358 / TC-363) The giveaway credits vanished 11 minutes later
At 07:53:12 the giveaway bucket (35 left after the TC-351 song took 5 from it) was gone: totalRemain 77 → 42 with only `purchase_cp200` 42 listed, while the phone sat on AI Music Generator pressing chips (no charge, no task). No ledger was read; whether the giveaway expires that fast or was withdrawn is unknown (shared account). Closest case TC-358; logs logs/.live (07:42–07:53).

## O-30 (R5-n, TC-372 / TC-373) Banner result › Back › Back left the editor for the Launcher
After the editor banner's View (task 「Custom 28」) and Save, Back from the result page opened the Image to Video task list and the next Back landed on the Launcher Home, not the editor (KP-115 says the editor). The first View tap had left a banner showing (probably Custom 27's queued banner), which may change the stack. Project 「Project 12-02(13)」 was intact when reopened from the Project tab. Also: a task generated from the editor and left with task list › Back lands on the Image to Video form (one more Back to the editor); a banner fired while that form was in front was never seen (Custom 27, 07:57).

## O-31 (R5-n, TC-365) Share targets reused one new file
On the already-saved 「Custom 27」 result, YouTube, TikTok, Facebook (not installed: system chooser) and More each opened their target with the same new file 「ImageToVideo - Dec 02 - 1 - 1796170424497.mp4」 (written once at the first share), not one new file per target as KP-080 recorded. YouTube and Facebook first showed 「Before sharing to … music copyright」 (「Don't show again」 left unticked, OK). Nothing was posted. In TC-369 (result 「Custom 29」, saved a moment before in TC-370) the four targets wrote no new file at all.

## O-32 (R5-n, TC-368) Mine › My Artwork has no left margin
Opened from the Pro (Mine) tab, My Artwork is a page of its own whose section titles and tile rows start at x 0 (flush with the screen edge), while the same content on the AI Magic tab's My Artwork (also reached from ☰ Menu) keeps a 45 px left margin (screenshots/TC-368-artwork.png vs TC-364-artwork.png). Not a watermark rule; a layout point for the Design check.

## O-33 (R5-h, TC-129) Free export of an AI Sketch project opens the Pro paywall at Produce
The Pro test subscription had lapsed again by 08:30 (Menu 「Upgrade」, 「Remove watermark」 row back). With the export 「Don't show again」 ticked, Export › Produce (1080p) on 「AI Sketch 12-02」 opened the 「PowerDirector Pro」 paywall instead of producing; after Pro was bought on the Google Play test-card sheet (08:37, annualsubscription_bf_2610) production finished by itself. Credits then 287 (192 − song 5 + 100 monthly), and 317 after the pm clear and sign-in (an extra +30 not explained by any action here; compare O-28/O-29).

## O-34 (R5-h, TC-008) Fresh install after pm clear
After pm clear the first screens were 「Welcome to PowerDirector」 › 「Get Started」, then the credits sheet 「Congrats! 100 monthly credits have been added with your Pro subscription」 (Play subscription restored before any sign-in), and on the first relaunch an 「AI Mini Drama」 promo (dismissed with Back). The Google button in Sign In went through Chrome straight to 「You Are All Set!」 without an account picker; the app then showed 「You're signed in」 › Continue. The switch was On both signed out and signed in (Q-1, DRA262611P0227). pm clear also reset the export 「Don't show again」 ticked in TC-129, so the export dialog shows again.

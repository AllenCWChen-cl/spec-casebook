
## A1 — Video Enhance (Samsung R5CXA1FBTFJ)

Build 16.9.0.2611301 (versionCode 2611301), Stage (yellow Launcher bar). Account: qaapp.pdra@gmail.com (Premium) — Pro tab
「You're on the highest plan」. The account is shared with phone B (AI Mini Drama rows in the same Credit Details), so the
balance moved during the run (830 → 557); only 「Video Enhancer」 ledger rows are read for charges. Phone A's system
language is zh-Hant-TW (found so); the segment ran the app with per-app language English (`launch --lang en`) and reset
it at the end (per-app locales `[]`). Fixtures: pushed `ve-023001-1080p30` (150.033 s), `ve-res8k` (synthetic 8K HEVC)
to `Movies/spec-agent-v2-ve/` and the real 8K Samsung clip to `Movies/spec-agent-v2-ve-real/ve-real-8k30.mp4`.
Evidence in `screenshots/16.9.0.2611301_<BugCode>_NN_*.png`; drag recordings in `A1/recordings/`; logs `A1/logs/A1-20261201-114426/`.

### DRA262611P0086 — FIXED
- Steps: Launcher › Video Enhance › read the Demo page description.
- What happened: 「Make blurry, noisy or dark videos look sharp and clear.」 (PM's string, comment 11-17), wraps to two lines, centred, no clipping.
- Evidence: `16.9.0.2611301_DRA262611P0086_01_demo_text.png`
- RD note: Demo description used AI Reframe's string → new Video Enhance string on the Demo page, old string kept for the old flow.
- Side effects: none seen (Demo page title, checkbox, Try It Now unchanged). AI Reframe's own Demo page was not reached (no AI Reframe entry found in the clip toolbar › Tools or AI Magic on this build), so its text is not checked.

### DRA262611P0277 — FIXED
- Steps: Timeline 3 s 720p30 clip › AI Video Enhance › Standard 30fps 720p, then 4K.
- What happened: 720p reads 「Charge 1 credit per second」 (Enhance 4); 4K reads 「Charge 3 credits per second」 (Enhance 12); 1080p 「Charge 2 credits per second」, Professional 「Charge 4 credits per second」.
- Evidence: `…P0277_01_rate_1_credit.png`, `…P0277_02_rate_4k_credits.png`
- RD note: one string with "credits" for every rate → plural string, 1 → "credit".
- Side effects: none seen (rate line one line, centred under the Enhance button at every rate).

### DRA262611P0338 — FIXED (English)
- Steps: panel › ⓘ next to Mode.
- What happened: 「• Standard: Great quality · up to 08:00 • Professional: Maximum detail · up to 02:30」, two lines, nothing cut.
- Evidence: `…P0338_01_mode_bubble.png`
- RD note: old Mode bubble wording → Design's 2026-11-26 wording; other languages when the Doc team updates the strings (not checked here).
- Side effects: none seen (bubble points at the ⓘ, does not cover the Mode buttons).

### DRA262611P0093 — FIXED
- Steps: panel with ve-1230-1080p30, drag the right handle past 08:00 (Standard); shorten to 01:40, Professional, drag past 02:30.
- What happened: Standard: 「Up to 8 minutes in Standard mode」 drops below the thumbnail strip, arrow on the stopped right handle, Preview 「08:00/12:30」 and ▶ visible; recording: shown 12 frames at 4 fps = 3.0 s, then gone. Professional: 「Up to 2m 30s in Professional mode」 below the strip, arrow on the handle at 02:30, Preview time and ▶ visible, gone by the next screenshot (≥ 3 s recorded, closed at +4 s).
- Evidence: `…P0093_01_std_bubble.png`, `…P0093_02_std_after3s.png`, `…P0093_03_pro_bubble.png`, `…P0093_04_pro_after3s.png`, `A1/recordings/P0093-std.mp4`, `P0093-pro.mp4`
- RD note: bubble anchored above Selected Length ⓘ, over the Preview bar → drops below the strip, arrow on the stopped handle, closes after 3 s; other bubbles unchanged.
- Side effects: Selected Length ⓘ bubble (「Max 2.5 minutes. Drag to choose which part.」) and Mode bubble unchanged (`…P0093_05_selected_length_info.png`). Finding (minor, for 3 s): the new limit bubble covers the ◀▶ seek knob under the strip, and in Professional it also covers the top of the 「Mode ⓘ」 heading (`…P0093_03_pro_bubble.png`).

### DRA262611P0117 — NOT FIXED
- Steps: Launcher › Video Enhance › ve-023001-1080p30 (150.033 s) › read the Preview time, then ⤢ full-screen.
- What happened: the full-screen player now reads 「00:36/02:31」 (rounded up, RD's fix), and Selected Length reads 02:31, but the panel's own Preview time still reads 「00:00/02:30」, which is the original symptom (TC-259, deduped to this bug: 「The Preview time reads 00:00/02:31」).
- Evidence: `…P0117_01_panel_preview_0230.png`, `…P0117_02_fullscreen_total.png`, `…P0117_03_editor_fullscreen.png`
- RD note: full-screen player rounded the total down → rounds up in the setup page's expanded player only. The inline Preview time (tv_preview_time) was not changed.
- Side effects: Editor full-screen preview of the same clip unchanged (「00:00/02:30」), as RD intended.

### DRA262611P0099 — FIXED
- Steps: New Project › ve-1230-1080p30 + a 3 s clip › select the 12:30 clip › Enhance › AI Video Enhance; then the 3 s clip.
- What happened: 12:30 clip: toast 「Split clips longer than 8 minutes first」, panel not opened, Timeline stays. 3 s clip: panel opens (30fps · 720p, Selected Length 00:04).
- Evidence: `…P0099_01_toast_over8min.png`, `…P0099_02_under8min_panel_opens.png`
- RD note: Timeline entry did not check the clip length → toast for clips over 8:00, no panel.
- Side effects: none seen (≤ 8:00 path opens normally; clip toolbar unchanged).

### DRA262611P0101 — HOLD (this phone cannot decode 8K)
- Steps: Video Enhance › Add Media › tap the 8K tiles (synthetic 2 s HEVC and the real 31 s Samsung 8K HEVC); then Editor › Add Media › same tiles.
- What happened: in Video Enhance both 8K tiles are greyed with the 「Unsupported File Format」 mask and an 「8K」 badge; a tap shows 「The media clip's file format is not supported.」, not RD's 「This video isn't supported. Try one up to 4K.」. But the Editor's Add Media on this SM-A5560 also rejects both files with the same toast (log 「isSupportedFormat: Format is not supported」), so the phone's decoder check fires before any >4K rule and the Video Enhance branch RD changed cannot be reached here. Needs a phone that decodes 8K HEVC (the SM-A5360 the bug was found on).
- Evidence: `…P0101_02_tap_8k_toast.png`, `…P0101_03_tap_real8k_toast.png`, `…P0101_04_editor_addmedia_8k.png`, `…P0101_05_editor_8k_tap.png`
- RD note: Add Media offered convert-to-Full-HD for >4K → greyed out + 「This video isn't supported. Try one up to 4K.」 for Video Enhance only.
- Side effects: not checkable here (the Editor's convert-to-Full-HD dialog is also unreachable on this phone).

### DRA262611P0077 — FIXED
- Steps: Timeline 3 s clip panel (720p, Enhance 4) › Wi-Fi off › Enhance.
- What happened: toast 「No connection available. Check your network connection and t…」, panel stays, no upload dialog, balance pill unchanged (830), no Video Enhancer ledger row.
- Evidence: `…P0077_01_panel_offline.png`, `…P0077_02_toast.png`
- RD note: Enhance did not check the network → network check on tap with the no-network toast; server-error toast on a failed credit query (not reachable without a fault switch).
- Side effects: the toast is cut at two lines (「…and t…」): a system toast limit on Android 17 Samsung, see Other observations. Wi-Fi turned on right after.

### DRA262611P0079 — HOLD (filed path fixed; refund on Cancel-after-upload-start not seen yet)
- Steps: (a) 01:30 clip, 720p (Enhance 90) › Enhance › Home at 「Video uploading… 0%」 › Wi-Fi off › reopen after 4 min; (b) Cancel › Leave while transcoding (twice); (c) 3 s clip (Enhance 4) › Cancel › Leave after the session was created.
- What happened: (a) the order is now transcode → create session → upload (log). With Home + no network the app transcoded, never created a session, and the task ended in Recent; Credit Details has no Video Enhancer row for it: not charged (the filed symptom is gone). (b) Cancel during the transcode: no session, no charge, no card. (c) Cancel after 「Create session 200」 (11:37:56, upload at 100%): charged 「Video Enhancer −4」 11:37; after Leave the S3 upload still finished in the background (upload 200 at 11:38:41); the card turned failed and its View Details says 「Credits have been refunded.」, but no refund row by 11:44 (6 min). RD's Solution says a failure after the session is created 「is still refunded by the server」; recheck Credit Details for a +4 row before the QR.
- Evidence: `…P0079_01_uploading.png`, `…P0079_02_return_offline.png`, `…P0079_03_credit_details_no_ve_row.png`, `…P0079_05_uploading_after_transcode.png`, `…P0079_06_credit_details_after_cancel.png`, `…P0079_07_credit_details_recheck.png`, `16.9.0.2611301_DRA262611P0079_log.txt`
- RD note: charged session created before transcode/upload → transcode first, session only right before upload; a failure after the session is refunded by the server.
- Side effects: the Leave dialog still says 「…the credits will not be restored」 (`…P0083_02_cancel_dialog.png`), which no longer matches either branch (no charge before upload; refund promised after). Leave does not stop the S3 upload.

### DRA262611P0083 — NOT FIXED
- Steps: same tasks as P0079 (a) and (c) › Recent task.
- What happened: (a) Home + no network task: card has the source frame with the 「Error」 mask and the date only (no 3961:06:40), but its button is still 「Retry」, not 「View Details」. (c) Cancel after upload start: for about 40 s the card showed the grey placeholder thumbnail, 「2026/12/01 · 0:04」 and 「Retry」 (the filed symptom); once the background upload ended it became the source frame + 「Error」, date only, 「View Details」 (as Figma). Cancel during the transcode leaves no card.
- Evidence: `…P0083_01_recent_failed_card.png`, `…P0083_04_recent_after_cancel_upload.png`, `…P0355_02_after_first_back.png` (both 12/01 cards after the switch), `…P0083_03_recent_after_cancel.png`
- RD note: task left during upload stayed upload-failed with no source → marked failed after its upload stops, source path kept, failed card per Figma (Error mask, date only, View Details). The Home-left task never becomes 「View Details」 and keeps 「Retry」 (spec: uploads have no retry).
- Side effects: other features' Recent cards unchanged (Image to Video).

### DRA262611P0292 — HOLD (server-failure path not reachable)
- Steps: Recent task after the P0079 tasks.
- What happened: both failed statuses reached show the source frame with the 「Error」 mask and the date only (no grey placeholder once failed). The filed path (a task that fails on the server, apply error / 401) cannot be produced without a fault switch, so the card it named is not checked. The Home-left card's 「Retry」 is P0083's symptom.
- Evidence: `…P0083_01_recent_failed_card.png`, `…P0355_02_after_first_back.png`
- RD note: failed card kept the grey placeholder, no source path → source path kept, every failed status shows the Error-masked frame, date only, View Details.
- Side effects: completed cards (「View」, length) unchanged.

### DRA262611P0293 — HOLD (ApplyFail / ClientError not reachable)
- Steps: Recent › 「View Details」 on the cancelled-after-upload failed card.
- What happened: dialog 「An Error Has Occurred / Credits have been refunded. The server may be busy. Please try again later or use a different video.」 with OK (not 「Need Help?」); OK closes it, Recent stays. The ApplyFail (the filed path) and ClientError cards RD changed cannot be produced without fault switches.
- Evidence: `…P0293_01_view_details_dialog.png`
- RD note: View Details on ApplyFail went to 「Need Help?」, ClientError opened nothing → refund dialog for both.
- Side effects: the dialog says credits were refunded while the −4 for that task had not come back 6 min later (see P0079).

### DRA262611P0355 — FIXED
- Steps: VE Recent › Manage › tick a card › system Back › system Back; same in AI Magic › My Artwork › Image to Video › Select.
- What happened: first Back leaves multiselect only (Manage / Select back, page stays, nothing deleted); second Back leaves the page. Same in Image to Video's Recent page (shared activity).
- Evidence: `…P0355_01_manage_ticked.png`, `…P0355_02_after_first_back.png`, `…P0355_04_i2v_select_ticked.png`, `…P0355_05_i2v_after_first_back.png`
- RD note: shared Recent Tasks Back handler navigated away in multiselect → Back cancels multiselect first.
- Side effects: none seen in the two Recent pages checked.

### Other observations (A1)
- The no-network toast is cut to two lines (「…Check your network connection and t…」); Android 12+ text toasts are limited to two lines, so a shorter string is needed to show it whole (`…P0077_02_toast.png`).
- While the app is in the background on this Samsung, the transcode stops (no log lines 11:28:16–11:31:55) and resumes only when the app is reopened.
- **Segment mix-up (fixed):** A1 and B1 shared one wrapper script in the scratchpad; B1 rewrote it at 11:25:24, so A1's commands from 11:25:41 to 11:26:05 ran on phone B (HQ61563393): `els`, `tap 540 1977`, several `texts`, `home` (11:26:04) and `wifi off` (11:26:05). A1 turned phone B's Wi-Fi back on at ~11:28 (`cmd wifi set-wifi-enabled enabled`) and left `B1/NOTE_FROM_A1.txt`; A1 then used its own guarded wrapper. B1 should check phone B's state at that time.
- Phone A reconnected to Wi-Fi 「QAU-Hinet」 after the offline steps (it was on 「CL-WiFi」 at the start); Wi-Fi is on.

## B1 — AI Mini Drama + Export (Sony HQ61563393)

Build 16.9.0.2611301 (versionCode 2611301) on the Sony Xperia 10 III / Android 12. This phone runs the TR build re-signed
debuggable (manifest flag only, dex unchanged), so no timing counts. Stage (yellow Launcher bar, `testserver.config`
present). Fresh install: 「Get Started」, every permission granted, signed in with the app's Google button (Chrome
「You Are All Set!」, no password). `Account: acda.test7@gmail.com (Free)` (☰ shows 「PowerDirector Pro · Upgrade」;
`16.9.0.2611301_B1_00_account_menu.png`). Credits: 98 at start; one 200-credit pack bought on the Google Play test sheet
(「Test card, always approves」); 112 at the end (spent: 4 look generations ×4, cast 4, storyboards 35 + 30, video
preview Fast 90, scene regenerates 3 + 4 + 4). The A1 wrapper mix-up (11:25:41–11:26:05) fell in B1's setup (first
paywall), before any judged step; Wi-Fi was on and every chat turn after it worked, so nothing was redone.
Dramas in History: 「Family ties」 (storyboard stage) and 「Lease Line」 (video preview stage). Editor project
「Lease Line」 (from Full Edit; captions deleted, a TTS title added) and one produced export of it in the gallery.

### DRA262610P0331 — HOLD
- Steps: new drama 「Lease Line」; asked 「Can you change one of the characters to look older?」 before and after the cast
  was set, then 「I want to change a character.」.
- What happened: all three times Iris asked an open text question (「Which character would you like to change—Mia, Leo,
  or Mrs. Park—and what changes…?」) with **no answer chips at all**, so the 2–4-chip display could not be reached. The
  only multi-answer question met, the video-settings card, showed every chip (Captions: both answers; Language: 7) and
  no 「More ideas」.
- Evidence: `…P0331_01_before_cast_open_question.png`, `…P0331_02_after_cast_open_question_no_chips.png`,
  `…P0331_03_video_settings_chips.png`.
- RD note: questions with more answers than recommended collapsed behind 「More ideas」 → 2–4 answers now all shown, no
  「More ideas」. Checked only on the video-settings card; the change-character question never came with chips (engine
  wording), so the fix is unconfirmed.
- Side effects: none seen (places checked: video-settings card chips).

### DRA262610P0329 — FIXED
- Steps: Choose Character, library looks for two, ✓, Generate (◆4) for Mrs. Park, 「Your characters are ready」 › closed
  by X, system Back, a tap outside and a downward swipe (four generations); then X › 「Leave」; then Generate › Confirm.
- What happened: every close returned to Choose Character with Mrs. Park's slot back to the empty placeholder (cast
  restored, look not applied). After Leave the chat had no cast reply and the slots were empty. Confirm posted the
  Characters Result card and 「The characters look great! Ready to create the storyboard?」 as before.
- Evidence: `…P0329_01_ready_sheet.png`, `…P0329_02_after_X_cast_restored.png`,
  `…P0329_03_after_swipe_cast_restored.png`, `…P0329_04_leave_no_cast_reply.png`.
- RD note: looks written to the slots and the cast reply posted before Confirm; closing only hid the sheet → closing
  without Confirm discards the looks and restores the cast; the cast reply waits for Confirm. All four close paths and
  Leave checked; Confirm works.
- Side effects: none on screen. Observation: every discarded generation is still kept in Choose Character › 「My
  characters only」 as a 「Mine」 look (4 copies after four closes; each charged ◆4)
  (`…P0329_05_discarded_looks_in_my_characters.png`); whether a discarded look should stay in the library is not
  in the bug.

### DRA262610P0339 — FIXED
- Steps: Choose Character › 「My characters only」 › enlarge a Mine look › ⋯ › Delete.
- What happened: 「Delete this character?」 / 「This character will be permanently deleted and can't be recovered.」 /
  Delete (red) · Cancel; Delete removed it (4 → 3 Mine looks).
- Evidence: `…P0339_01_delete_dialog.png`.
- RD note: developer text with an extra sentence → spec body; title and buttons unchanged. Matches word for word.
- Side effects: none seen (body on two centred lines, no clipping; Delete still works).

### DRA262610P0340 — FIXED
- Steps: Create storyboard › Generate (twice, two dramas); Choose your video settings › Fast · Preview 30 sec › Generate
  video; read the chat every second.
- What happened: storyboard: 「I'll create a storyboard — give me a moment...」, 「Preparing your scenes…」, then the
  engine's own status line for 2–11 s (「Creating the storyboard.」 / 「Generating the storyboard images for the
  scenes.」), then 「Creating your storyboard…」 until done, then 「Finishing your storyboard…」. Video: 「I'll create a
  video — give me a moment...」, 「Advancing the mini drama production.」, the engine line 「Generating video preview with
  Seedance 2.0 Mini.」 (~2 min), then the video card 「Making your video…」; the finished card is labelled 「Play drama」.
  No generic 「Thinking…」 skeleton and no fixed scene title. Per-image charging not judged (server billing).
- Evidence: `…P0340_01_sb_preparing_scenes.png`, `…P0340_02_sb_interim_creating_the_storyboard.png`,
  `…P0340_03_sb_creating_your_storyboard.png`, `…P0340_04_video_advancing.png`,
  `…P0340_05_video_interim_generating_preview.png`, `…P0340_06_video_making_your_video.png`,
  `…P0340_07_video_card_done.png`.
- RD note: generic thinking message and fixed scene title instead of the spec stages, unlabelled video card → spec stage
  messages shown; charge timing unchanged. Both storyboard and video paths checked.
- Side effects: no clipping or overlap. Observation: an engine-written status sentence shows between the spec stages
  (seconds for the storyboard, about two minutes for the video), not in the spec's list.

### DRA262610P0417 — HOLD
- Steps: open a storyboard scene (looked for Edit › Regenerate Image), the video room (looked for refilm), a chat-driven
  「Please regenerate the image for Scene 6.」 › Generate; then the same with Wi-Fi off before Generate and Wi-Fi off
  4 s into the turn.
- What happened: the user-stop path could not be reached: a scene that did not fail opens a read-only detail page (X,
  title, images, script; no Edit, no Regenerate Image), no scene failed in two storyboards and three regenerates, and the
  preview video room offers only Full Edit / Export Full Video / Save (no refilm). The chat regenerate has no stop or X.
  Real-failure branch still shows its error: Wi-Fi off before Generate → toast 「You're offline. Check your connection
  and try again.」 (nothing charged); Wi-Fi off mid-turn → the card 「You're offline. Check your connection and try
  again.」 with 「Try again」 (nothing charged), plus the Stage/debug diagnostic toast 「MiniDrama FAIL [engine]:
  target=beat_… | tool=pro…」 (a real failure, logged `MiniDramaFail: [engine] … Failed to read connection`).
- Evidence: `…P0417_01_scene_detail_no_edit.png`, `…P0417_02_video_room_no_refilm.png`,
  `…P0417_03_offline_regenerate_error_toast.png`, `…P0417_04_offline_midturn_diag_toast_real_failure.png`,
  `…P0417_05_offline_midturn_error_card.png`, `16.9.0.2611301_DRA262610P0417_log.txt`.
- RD note: a regenerate the user leaves (cancelled turn) was treated as a failure → debug + server-error toasts →
  user stop no longer a failure; real failures still show the error. Only the real-failure half is confirmed; the
  X › Leave anyway branch (scene regenerate and video room refilm) needs a failed scene or a refilm entry.
- Side effects: none seen on the paths reached.

### DRA262610P0346 — FIXED
- Steps: History › 「Lease Line」 (video stage) ×4 and 「Family ties」 (storyboard stage) ×4, the last one of each after
  a relaunch.
- What happened: 8 of 8 opens landed at the bottom on the latest stage (the video card and full-video offer; the
  Storyboard Preview and video settings), with no ↓ button.
- Evidence: `…P0346_01_video_drama_open1.png`, `…P0346_02_video_drama_open3.png`,
  `…P0346_03_storyboard_drama_open2.png`, `…P0346_04_video_drama_after_relaunch.png`.
- RD note: scroll restore could land on the outline (logic changed by P0350/P0296) → fixed by #3142/#3162. Confirmed on
  this build for both stages.
- Side effects: none seen (↓ absent at the bottom, cards whole).

### DRA262610P0351 — FIXED
- Steps: chat scrolled up (↓ shown) › History › ← and › system Back; scrolled up › video card › Full Edit › Back;
  scrolled up with the slot row half visible › Choose Character › X.
- What happened: each return showed the newest message at the bottom with no ↓ (History ←, History Back, Full Edit,
  Choose Character).
- Evidence: `…P0351_01_scrolled_up_outline.png`, `…P0351_02_back_from_history_bottom.png`,
  `…P0351_03_before_full_edit_scrolled.png`, `…P0351_04_back_from_full_edit_bottom.png`,
  `…P0351_05_before_choose_character_scrolled.png`, `…P0351_06_back_from_choose_character_bottom.png`.
- RD note: returning could keep the scrolled-up position → scroll restore fixed by #3142. All three branches checked.
- Side effects: none seen. (Back from Full Edit returns straight to the chat, not to the video room it was opened from.)

### DRA262611P0225 — FIXED
- Steps: ☰ › 「Remove AIGC Watermark」 Off; Project › 「Lease Line」 (captions deleted, an AI Text to Speech title added)
  › Export › Cancel; Export › Export › Produce.
- What happened: Export opened 「AIGC Watermark」 (body, 「Don't show again」, Cancel / Export) over the dimmed editor
  before any Produce sheet; Cancel left the editor open with no sheet; Export opened the Produce sheet, and Produce
  started without a second dialog (file saved to the gallery, not shared). Switch restored to On.
- Evidence: `…P0225_01_aigc_switch_off.png`, `…P0225_02_dialog_over_editor_on_export.png`,
  `…P0225_03_cancel_stays_in_editor.png`, `…P0225_04_export_opens_produce_sheet.png`.
- RD note: the dialog came after the Produce sheet → fixed by #3267, dialog over the editor before Produce. Confirmed.
- Side effects: none seen (dialog text whole, buttons aligned). On this Free account the Pro paywall (Auto Captions
  from the drama) blocks Export before any dialog; the captions were deleted to get past it.

### Other observations (B1)
- An editor project made from AI Mini Drama 「Full Edit」 (AI-generated drama clips only, captions deleted) exported
  with **no** AIGC Watermark dialog while the switch was Off; the dialog came only after a TTS title was added. Drama
  clips may not count as AI content on export (label not checked in the file).
- Discarded ready-sheet looks stay in 「My characters」 (see P0329).
- After the turn interrupted offline, the next turn (12:31) ended 「Something went wrong on my end. Let's try that
  again.」 (real failure, Try again).
- Engine status sentences between the spec stage messages (see P0340).
- Free chat limit was not reached in about 20 turns.
- Logs: `B1/logs/` (pull-logs B1).

| BugCode | Verdict | Reason |
| --- | --- | --- |
| DRA262610P0331 | HOLD | Engine asked open questions with no chips (3 tries); 2–4-chip display not reachable |
| DRA262610P0329 | FIXED | X, Back, outside tap, swipe all discard the look; Leave posts no cast; Confirm applies |
| DRA262610P0339 | FIXED | Body reads the spec sentence |
| DRA262610P0340 | FIXED | Spec stage messages shown for storyboard and video; card labelled |
| DRA262610P0417 | HOLD | No Edit on unfailed scenes, no refilm, so X › Leave anyway unreachable; offline error still shows |
| DRA262610P0346 | FIXED | 8/8 History opens land on the latest stage |
| DRA262610P0351 | FIXED | History, Full Edit, Choose Character returns land at the bottom |
| DRA262611P0225 | FIXED | Dialog before Produce over the editor; Cancel stays in the editor |

## B2 — Languages (Sony HQ61563393)

Build 16.9.0.2611301 (versionCode 2611301), TR build re-signed debuggable (manifest flag only) on the Sony Xperia 10 III /
Android 12, Stage, `Account: acda.test7@gmail.com (Free)`, 110 credits (none spent). System language switched with
`device-android.ts launch --lang <tag>` (Appium Settings helper) per language, then `locale reset`: Launcher back in
English (`16.9.0.2611301_B2_99_launcher_english.png`). The phone's font scale is **1.15** (Sony default), so every title
was judged at a larger size than the Samsung the bugs were filed on. Panel opened from Launcher › Video Enhance › Demo
page 「Try it now」 › the 00:30 1080p30 clip in Add Media (the Demo page shows on every entry; 「Don't show again」 never
ticked). Strings cross-checked in the build's APK (`node scripts/mui-strings.ts … --apk …2611301-original.apk`,
`B2/mui/`). Wi-Fi was on at start and end (A1's note checked).

### DRA262611P0280 (DEU) — FIXED
- Steps: de-DE › Videooptimierung › Jetzt testen › clip › panel title.
- What happened: 「Video optimieren mit KI」 whole on one line beside the credit pill (no 「…」).
- Evidence: `16.9.0.2611301_DRA262611P0280_01_de_panel_title.png`.
- RD note: title limited to 189 dp on one line → title fills ‹ to the pill and wraps to two lines, bar grows.
- Side effects: none seen (Preview, pill, history icon unchanged).

### DRA262611P0282 (PTB) — FIXED
- Steps: pt-BR › Otimização de vídeo › Experimentar › clip › panel title.
- What happened: 「Otimizador de vídeo / por IA」 on two lines, whole, no 「…」; title box 150–698 px, 4–135 px high
  inside the 138 px top bar, Preview starts at 138 px: no overlap (the bar did not need to grow at this length).
- Evidence: `…P0282_01_pt-BR_demo.png`, `…P0282_02_pt-BR_panel.png`.
- RD note: as P0280. Root cause gone.
- Side effects: none seen; the two lines sit tight to the bar top (4 px) and the Preview (3 px), nothing clipped.

### DRA262611P0283 (NLD) — FIXED
- Steps: nl-NL › Video verbeteren › Probeer nu › clip › panel title.
- What happened: 「Video verbeteren met / AI」 on two lines, whole, no 「…」, no overlap with the Preview.
- Evidence: `…P0283_01_nl_panel_title.png`.
- RD note: as P0280. Root cause gone.
- Side effects: none seen.

### DRA262611P0285 (ARA) — FIXED
- Steps: ar-SA › محسّن فيديو AI › جرّبه الآن › clip › panel title.
- What happened: 「تحسين الفيديو بالذكاء / الاصطناعي」 on two lines, whole; the top bar grew 138 → 141 px and the Preview
  moved down to 141 px, no overlap.
- Evidence: `…P0285_01_ar_panel_title.png`.
- RD note: as P0280 (bar grows). Confirmed.
- Side effects: none on the title. Seen on the way (not this fix): the fps chips and source info use Arabic-Indic
  digits (「٣٠fps」, 「٣٠fps · ١٠٨٠p」), see Other observations.

### DRA262611P0284 (THA) — NOT FIXED
- Steps: th-TH › panel (title, fps chips, swipe up); then Project › 「Lease Line」 › Timeline clip ›
  「ปรับปรุงประสิทธิภาพ」 › AI Video Enhance label.
- What happened: panel title 「เครื่องมือปรับปรุงวิดีโอ AI」 whole on one line ✓; fps chips 「30fps / 60fps / 120fps」, one line,
  98 px like the Resolution chips, clear of the 「ปลดล็อก Pro…」 button before and after the swipe ✓. **The clip toolbar
  label still loses 「AI」**: it shows 「เครื่องมือ / ปรับปรุงวิดีโอ」; the app's own view data gives maxLines 2, lineCount 3, size
  29.0 px, at font scale 1.15 and again at 1.0 (set for the check, restored). The neighbouring labels are the same
  29.0 px, so no smaller Thai label is applied.
- Evidence: `…P0284_01_th_panel_title_fps.png`, `…P0284_02_th_fps_chips_scrolled.png`,
  `…P0284_03_th_clip_toolbar_label.png`, `…P0284_04_th_clip_toolbar_label_fontscale1.0.png`,
  `16.9.0.2611301_DRA262611P0284_log.txt` (view data excerpt; dumps in `B2/viewdump-th-cliptoolbar*.json`).
- RD note: 189 dp title, long Thai fps string, clip label not reduced for Thai → title wraps, fps untranslated,
  smaller Thai label. Title and chips fixed; the toolbar label branch is not (expected 「…วิดีโอ AI」 whole).
- Side effects: none seen on the panel.

### DRA262611P0281 (RUS) — FIXED
- Steps: ru-RU › Улучшение видео › Попробовать › clip › fps chips; swipe the settings up.
- What happened: chips 「30 fps」 「60 fps」 「120 fps」 on one line, 98 px high like the Resolution chips, clear of
  「Разблокируйте Pro, чтобы улучшить」 before and after the swipe. They read with a space (「30 fps」), not 「30fps」 as RD
  wrote; the Latin 「fps」 is untranslated and the wrap is gone.
- Evidence: `…P0281_01_ru_panel_fps_chips.png`, `…P0281_02_ru_fps_chips_scrolled.png`.
- RD note: translated 「кадров/сек」 wrapped to two lines → chips untranslated in every language. Confirmed (with the
  space noted). The section heading stays 「кадров/сек」.
- Side effects: none seen; title 「ИИ-улучшение видео」 whole.

### DRA262611P0286 (NLD, ARA, TRK) — FIXED
- Steps: Launcher › Video Enhance Demo page in nl-NL, ar-SA and tr-TR.
- What happened: 「Niet meer tonen」, 「لا تظهر مرة أخرى」, 「Bir daha gösterme」, no apostrophe (APK key
  `ai_video_anime_checkbox` the same in all three).
- Evidence: `…P0286_01_nl_demo_checkbox.png`, `…P0286_02_ar_demo_checkbox.png`, `…P0286_03_tr_demo_checkbox.png`.
- RD note: extra apostrophe → removed (nld, ara, trk). Confirmed.
- Side effects: none seen (label on one line beside the box). The same key serves AI Anime; checked in the APK only.

### DRA262611P0287 (NLD) — HOLD
- Steps: nl-NL panel › trim to 00:16 › system Back, and again › ‹.
- What happened: both left straight to 「Media toevoegen」 with **no Leave dialog**; on this phone the dialog only comes
  from 「Annuleren」 during the upload (the filed path), which needs 「Verbeteren」, and Free shows 「Ontgrendel Pro om
  te verbeteren」. The build's APK holds `video_enhance_v2_leave_title` (nl) = 「Weet je zeker dat je deze pagina wilt
  verlaten?」, exactly RD's text, but it was not seen on screen.
- Evidence: `…P0287_01_nl_back_after_trim_no_dialog.png`, `B2/mui/mui-strings.json`.
- RD note: string maintenance → title updated to 「Weet je zeker dat je deze pagina wilt verlaten?」. The string is in the build;
  the screen needs a Pro account (test Pro subscription) and a short upload to Cancel.
- Side effects: not checked.

### DRA262611P0320 (TRK) — FIXED
- Steps: tr-TR › Sinematik Reel Oluşturucu › first card 「Korku Filmi」 › 「Fotoğraf ipuçlarını görüntüle」.
- What happened: first heading 「Öneri」 (capital Ö), second 「Kaçının」, button 「Anladım」; sentence 「En iyi sonuçlar
  için Korku Filmi şablonu ile şu önerileri izleyin:」.
- Evidence: `…P0320_01_tr_template_card.png`, `…P0320_02_tr_photo_tips_heading.png`.
- RD note: string maintenance → `ai_scene_recommendation` and `ai_video_anime_recommendation` = 「Öneri」. Both read
  「Öneri」 in the APK; on screen only the Cinematic Reel sheet was checked (AI Scene / AI Anime not opened).
- Side effects: none seen.

### DRA262611P0290 (繁中, 日本語) — FIXED
- Steps: zh-TW and ja-JP › AI Cinematic Reel › swipe to 「微電影畫境」 / 「マイクロシネマ」 › photo tips chip › sheet.
- What happened: zh-TW chip 「查看相片提示」, sentence 「為了讓「微電影畫境」範本呈現最佳效果，請參考以下建議：」; ja chip 「画像のヒントを見る」,
  sentence 「マイクロシネマ テンプレートでより良い結果を得るためのヒント:」. Headings, captions and buttons localized; nothing
  left in English except 「Logo」 / 「NG」 / 「OK」 (natural there).
- Evidence: `…P0290_01_zh-TW_card_chip.png`, `…P0290_02_zh-TW_sheet.png`, `…P0290_03_ja_card_chip.png`,
  `…P0290_04_ja_sheet.png`.
- RD note: new strings untranslated → translated in all languages. The zh-TW sentence on screen (and in the APK) is a
  newer wording than RD's list (「為求在 %1$s 範本中達到最佳效果…」); both are correct Traditional Chinese.
- Side effects: none seen (chip whole on the card, sentence wraps to two lines without clipping).

### Other observations (B2)
- ARA: the fps chips and the Preview's source info show Arabic-Indic digits (「٣٠fps」, 「٦٠fps」, 「١٢٠fps」,
  「٣٠fps · ١٠٨٠p」), while P0281's fix says the chips are 「30fps / 60fps / 120fps」 untranslated in every language
  (`…P0285_01_ar_panel_title.png`). For the MUI owner to decide; not judged as part of any bug here.
- RUS: the panel button 「Разблокируйте Pro, чтобы улучшить」 runs edge to edge in its pill at font scale 1.15
  (`…P0281_01_ru_panel_fps_chips.png`); not cut.
- The time bubble 「00:00」 sits over the descenders of the 「Selected Length」 label in every language (known MUI
  entry, e.g. PTB 「Comprimento」).
- No language case changed account, credits (110 before and after) or projects (one 「Lease Line」 project opened,
  not edited).
- Settings: system language en-US (`locale status`), font scale back to 1.15, Wi-Fi on. Logs: `B2/logs/` (pull-logs B2).

| BugCode | Verdict | Reason |
| --- | --- | --- |
| DRA262611P0280 | FIXED | DEU title whole, one line |
| DRA262611P0282 | FIXED | PTB title wraps to two lines, whole, no overlap |
| DRA262611P0283 | FIXED | NLD title wraps to two lines, whole |
| DRA262611P0285 | FIXED | ARA title wraps, bar grows, Preview pushed down |
| DRA262611P0284 | NOT FIXED | Title and fps chips fixed; Timeline clip label still 3 lines in maxLines 2, 「AI」 hidden |
| DRA262611P0281 | FIXED | RUS chips 「30 fps…」 one line, chip size, clear of the button |
| DRA262611P0286 | FIXED | NLD / ARA / TRK checkbox without apostrophe |
| DRA262611P0287 | HOLD | Leave dialog only from Cancel during upload (needs Pro); string correct in the APK |
| DRA262611P0320 | FIXED | TRK heading 「Öneri」 |
| DRA262611P0290 | FIXED | zh-TW and ja chip and sentence translated |

## A2 — follow-ups (Samsung R5CXA1FBTFJ)

Build 16.9.0.2611301, Stage, `Account: qaapp.pdra@gmail.com (Premium)`, Wi-Fi on throughout ("QAU-Hinet"). App language
at start: per-app locales `[]` (follows the system, zh-Hant-TW); P0287 ran with `launch --lang nl`, then a plain
`launch` restored it (per-app locales `[]`, Launcher in 繁中). Credits 557 → 553 (one 4-credit Enhance in A2). Only
「Video Enhancer / 影片畫質修復」 ledger rows are judged (phone B shares the account). Logs `A2/logs/A2-20261201-132307/`.

### DRA262611P0079 — NOT FIXED (charge after the session is created is not refunded)
- Steps: Pro › 點數 › 詳細資訊 at 13:06 (A1's 11:37 task, ~89 min later); then a new task in A2 (3 s clip, 720p, Enhance 4,
  13:08) and Credit Details again at 13:16 and 13:22.
- What happened: (1) A1's Cancel-after-upload-start task: still only 「影片畫質修復 −4 · 2026/12/01 11:37」, no +4 row at
  13:06 (balance 557 = A1's end; the only plus row is 「忠誠點數 (適用於威力導演訂閱用戶) +30 · 11:40」, a subscriber
  loyalty bonus, not a refund). Its card says 「Credits have been refunded.」 (A1). (2) A2 task: session created 13:08:33
  (200), charged 「影片畫質修復 −4 · 13:08」, S3 upload stuck at 100% and ended 13:11:40 with
  `SocketException: Connection reset`; the card turned 「Error」 with 「Opnieuw」 (Retry). No +4 refund by 13:22:38
  (11 min after the failure), balance 553. RD's Solution says a failure after the session is created 「is still
  refunded by the server」: neither post-session failure was refunded. The filed path (Home during upload + no network:
  no charge) stays fixed (A1).
- Evidence: `…P0079_08_credit_details_a2.png` (13:06, no refund for 11:37), `…P0079_09_credit_details_a2_task_charged.png`
  (13:16, −4 at 13:08), `…P0079_10_credit_details_recheck_1323.png` (13:22, still no refund),
  `16.9.0.2611301_DRA262611P0079_log.txt` (A2 block appended: create session 200 → upload start → Connection reset).
- RD note: charged session created before transcode/upload → transcode first, session only right before upload; a failure
  after the session is refunded by the server. First half confirmed (A1); the server refund is not happening.
- Side effects: the A2 upload-failed card offers 「Opnieuw」 (Retry), not 「Details Bekijken」 (see P0083, A1); the Leave
  dialog body still says the credits are not returned (「…wordt je tegoed niet teruggegeven」).

### DRA262611P0287 (NLD) — FIXED
- Steps: `launch --lang nl` › 「Video verbeteren met AI」 › 「Probeer nu」 › 00:03 clip › 「Verbeteren 4」 › 「Annuleren」 at
  「Video wordt geüpload… 0%」 › Leave dialog › 「Doorgaan met uploaden」.
- What happened: the dialog title reads exactly 「Weet je zeker dat je deze pagina wilt verlaten?」 (RD's text, sentence
  case), two centred lines, no clipping; body 「Je video wordt nog geüpload. Als je deze pagina verlaat, wordt het proces
  geannuleerd en wordt je tegoed niet teruggegeven.」, buttons 「Verlaten」 / 「Doorgaan met uploaden」. 「Doorgaan met
  uploaden」 closed the dialog and the upload went on (it later failed on the network, P0079 above; card in Recent
  「Video verbeteren met AI 1201」 · Fout · 「Opnieuw」).
- Evidence: `…P0287_02_nl_leave_dialog.png`, `…P0287_03_nl_recent_after_keep_uploading.png`.
- RD note: string maintenance → nl `video_enhance_v2_leave_title` updated to 「Weet je zeker dat je deze pagina wilt
  verlaten?」; seen on screen exactly.
- Side effects: none seen (places checked: dialog title wrap and centring, body, both buttons, Recent page in Dutch).

### Other observations (A2)
- The 3 s upload sat at 「100%」 for about 3 min (13:08:34 → 13:11:40) before failing with `Connection reset` while the
  phone's Wi-Fi stayed validated; right after, Credit Details and the balance (「--」) did not load for about 2 min
  (Stage server trouble at that time is likely). The Recent page's Home icon then led to the editor's Add Media page
  rather than the Launcher (one sighting, not rechecked).

| BugCode | Verdict | Reason |
|---|---|---|
| DRA262611P0079 | NOT FIXED | Post-session charges (11:37 −4, 13:08 −4) not refunded (checked 13:06 / 13:22); filed Home+offline path fixed |
| DRA262611P0287 | FIXED | NLD Leave title exactly 「Weet je zeker dat je deze pagina wilt verlaten?」 |

## QR

QR261201-0023 (https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261201-0023), filed 2026-12-01: OK 23, Fail 3 (P0083, P0117, P0284); held off the QR: P0101, P0292, P0293, P0331, P0417. Evidence uploaded to each of the 26 eBugs before Create; receipt in `qr-receipt.json`.

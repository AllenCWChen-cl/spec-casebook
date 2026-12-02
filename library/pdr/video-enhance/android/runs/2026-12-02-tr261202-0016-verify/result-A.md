## Segment A — Samsung SM-A5560 (R5CXA1FBTFJ, Android 17, 1080 × 2340, 450 dpi)

- Build: 16.9.0.2612021 (`build` versionCode 2612021; installed base.apk MD5 86695b2aed375bb715d3f6415e63d027 = the TR's original APK)
- Server: Stage (yellow `[AID]Stage_Server` bar on the Launcher)
- Account: qaapp.pdra@gmail.com (Free) — ☰ Menu shows the 「PowerDirector Pro / Upgrade」 card
- App language: per-app English via `launch --lang en` (system zh-Hant-TW), reset with `locale reset` at the end
- Measurements from page-source bounds, dp = px × 160 / 450 (1 dp = 2.81 px). Credits 229 → 35 (CRC Horror Movie 70, ITV Gemini Omni Flash 1.1 25, ITV Veo 3.1 32, Motion Swap example ~42, TTV Gemini Omni Flash 25).
- Fixture note: none of the 12-01 CRC / ITV / TTV tasks were in Recent on this account any more (CRC numbering restarted at 「Horror Movie 01」, ITV/TTV/Motion Swap Recent pages were empty), so one task per room was generated today.
- Key finding: the five Cinematic Reel Creator layout fixes (RD PRs 3909, 3920, 3937, 3943, 3953, 3964) are not in this build: every CRC measurement equals the filed build to the pixel, and the APK's string table still has only 「Import a photo」. The shared Recent task fixes (PR 3818: P0405, P0407, P0419, P0423) are in.

### DRA262611P0406 — NOT FIXED
- Steps: Launcher › Cinematic Reel Creator › template card (Horror Movie, then others) › read the button.
- What happened: the button still reads 「Import a photo」 (lower-case p) on every card (`tv_import`). `aapt2 dump strings` of the TR APK: 「Import a photo」 only, no 「Import a Photo」 (same as 2611301). Expected 「Import a Photo」.
- Evidence: 16.9.0.2612021_DRA262611P0406_01_import_a_photo_lowercase.png
- RD note: English string of the shared Import button was 「Import a photo」 → English now 「Import a Photo」, translations unchanged.
- Side effects: n/a (not fixed). Impact place checked: Image to Video › Template reads 「Import a Photo of 1 Character」 (its own string, already title case).

### DRA262611P0408 — NOT FIXED
- Steps: CRC template page › measure `card_container`, `template_video`, gap from `tv_description` to `btn_import`.
- What happened: card [138,337] 804 × 1638 px = 286 dp wide (74.4 % of 384 dp; expected 80 % ≈ 307 dp); preview 1072 px = 381 dp tall (Design 400); description bottom 1657 → Import top 1764 = 38 dp (Design 29). `btn_import` box [323,1764,434,114] is identical to the 12-01 run on 2611301.
- Evidence: 16.9.0.2612021_DRA262611P0408_01_template_card_286dp.png
- RD note: fixed side gutter made the card narrower than 80 % of the screen → card 80 % wide, taller preview, Design gap above Import.
- Side effects: n/a (not fixed).

### DRA262611P0410 — NOT FIXED
- Steps: CRC opened (the 「What is Cinematic Reel Creator?」 sheet opened by itself on first entry after the update), measured; closed; opened again from 「?」 (`iv_tutorial`), measured (multi-window page source, the sheet is its own window).
- What happened: `card_view` [68,855][1012,2115] both times: side margins 68 px = 24 dp (expected 32 dp = 90 px), 944 × 1260 px = 336 × 448 dp.
- Evidence: 16.9.0.2612021_DRA262611P0410_01_tutorial_auto_24dp.png, 16.9.0.2612021_DRA262611P0410_02_tutorial_from_help_24dp.png
- RD note: CRC reuses the shared tutorial sheet with 24 dp margins → CRC sheet 32 dp, other features keep 24 dp.
- Side effects: n/a (not fixed).

### DRA262611P0413 — NOT FIXED
- Steps: CRC › Horror Movie › Import a photo › 2nd photo in Add Media › preview › measure `btn_generate`.
- What happened: `btn_generate` [68,2008] 944 px wide: 24 dp side margins, 336 dp wide. Expected 43 dp margins (≈ 298 dp wide).
- Evidence: 16.9.0.2612021_DRA262611P0413_01_generate_24dp_margins.png
- RD note: Generate had 24 dp side margins, Design 43 → 43 dp margins.
- Side effects: n/a (not fixed).

### DRA262611P0416 — NOT FIXED
- Steps: generated a Horror Movie reel (70 credits) › 「View later」 task list while Processing › same list from My Artwork after it finished › template page history button.
- What happened: in all three states the card shows 「2026/12/02 · 0:10」 on the date line and the name 「Horror Movie 01」 below: two lines, no length line of its own. Expected date / template name / length on three lines.
- Evidence: 16.9.0.2612021_DRA262611P0416_01_processing_two_lines.png, _02_done_two_lines.png, _03_history_two_lines.png
- RD note: shared recent-task card puts the length on the date line → CRC card shows date, name and length on three lines; other features unchanged.
- Side effects: n/a (not fixed). ITV / TTV / Motion Swap cards keep the length on the date line, as RD intends.

### DRA262611P0418 — NOT FIXED
- Steps: same three CRC task-list states as P0416; read `hint` and the first `task_area`.
- What happened: storage note top 319 px, first card 467 px in all three states; the filed build (2026-11-30 capture of frame 107:2653) had 318 / 466 px (1 px status-bar difference between phones). Not moved; expected 16 pt higher.
- Evidence: 16.9.0.2612021_DRA262611P0418_01_processing_note_at_319px.png, _02_history_note_at_319px.png
- RD note: shared Recent task layout put note and card lower than the CRC Design → CRC list uses the Design spacing; other lists unchanged.
- Side effects: n/a (not fixed).

### DRA262611P0405 — FIXED
- Steps: read the notice on the Recent task page of CRC, Image to Video, Character Motion Swap and Text to Video (one task generated in each).
- What happened: all four read 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」
- Evidence: 16.9.0.2612021_DRA262611P0405_01_crc_notice_1_Year.png, _02_itv_notice_1_Year.png, _03_motion_swap_notice_1_Year.png, _04_ttv_notice_1_Year.png
- RD note: those rooms showed the shared 「1 year」 string → they set ITV's own 「1 Year」 string.
- Side effects: none seen (places checked: the four notices, two lines, not clipped, 「Select」 beside them unchanged). The all-features 「Recent」 page (My Artwork › Recent › View More) keeps the shared string 「…for 1 year.」, as RD said other rooms keep theirs; listed for the user in case the Design wants 「Year」 there too. Translations not checked (RD: when the doc team updates them).

### DRA262611P0407 — FIXED
- Steps: opened Recent task from My Artwork (ITV tile, CRC tile), AI Creation (AI Magic › Image to Video › history), Timeline toolbar (empty project › AI Magic › Image to Video › history) and Timeline More (⋯ › My Artwork › Image to Video / Text to Video / Cinematic Reel Creator / Character Motion Swap); tapped ‹ each time.
- What happened: every entry shows the back chevron ‹ (no ✕ seen anywhere). ‹ returns to where it came from: My Artwork → My Artwork; ITV room history → ITV room; Timeline toolbar → ITV room (then the timeline); Timeline More → the timeline (the More › My Artwork list is a popup menu over the timeline). Entries reached from a room or after Generate also show the Home button at the right.
- Evidence: 16.9.0.2612021_DRA262611P0407_01_from_my_artwork_chevron.png, _02_crc_from_my_artwork_chevron.png, _03_timeline_toolbar_chevron.png, _04_timeline_more_chevron.png, _05_all_entries_chevron.png (top bars of seven pages)
- RD note: entries that return to the previous page used ✕ → they show ‹; entries that go Home unchanged.
- Side effects: none seen (places checked: icon position and size equal on all pages, title not shifted, Home icon unchanged). Not found: an entry that still goes Home with ✕ (RD's unchanged branch); no such entry was reached.

### DRA262611P0419 — FIXED
- Steps: ITV, TTV Recent task pages and My Artwork's Recent list (View More); read `thumbnail_background` and `create_time` / `style_name` / `tv_model`.
- What happened: thumbnail ends at x 349, text column starts at 383: 34 px = 12.1 dp (filed build: 372 → 8 dp). Same on ITV, TTV, CRC, Motion Swap, VE cards and My Artwork's Recent list.
- Evidence: 16.9.0.2612021_DRA262611P0419_01_itv_card_text_12dp.png, _02_my_artwork_recent_12dp.png, _03_ttv_card_12dp.png
- RD note: text column had an 8 dp start margin → 12 dp after the thumbnail.
- Side effects: none seen (places checked: date, name, model tag and 「… minutes left」 line not clipped, long name 「AI Video Enhance 1202」 fits, View button not overlapped, all five rooms' cards).

### DRA262611P0423 — FIXED
- Steps: ITV tasks with 「Veo 3.1」 (short) and 「Gemini Omni Flash 1.1」 (long), TTV task with 「Gemini Omni Flash」; Recent task and My Artwork's Recent list; tag edges and glyphs measured from screenshot pixels.
- What happened: short tag 169 px = 60 dp (minimum width), text left-aligned 7.5 dp from the left edge, empty space on the right; long tags hug the text with ≈ 8 dp each side (7.8 / 9.6 dp; 7.8 / 7.8 dp), nothing clipped. Same in My Artwork's Recent list.
- Evidence: 16.9.0.2612021_DRA262611P0423_01_long_label_tag.png, _02_short_label_left_aligned.png, _03_my_artwork_recent_tags.png, _04_ttv_tag.png
- RD note: text was centred inside the 60 dp minimum width → left-aligned, 8 dp padding, 60 dp min.
- Side effects: none seen (places checked: ITV and TTV cards in Recent task and My Artwork's Recent list, processing and done states, tag colour unchanged, no overlap with the progress text).

### Other observations (not part of any verdict)
- O-1 Character Motion Swap hangs at 「Uploading 100% / Please keep the app open」: example photo + example reference video, Generate (3 credits/s). Logcat shows the photo uploaded and the video's S3 link fetched (15:41:31) and nothing after; Wi-Fi TX counter did not move; Back and Home + return did nothing for 8+ min. After a relaunch the task was in Motion Swap's Recent ("Character Motion Swap - 1") and credits were charged. Evidence: 16.9.0.2612021_OBS_motion_swap_upload_stuck_100.png, 16.9.0.2612021_OBS-motion-swap-upload_log.txt. Not deduped or filed.
- O-2 The ITV processing card's remaining-time text briefly showed 「21 minute left…」 (an old 「2」 left drawn under 「1 minute left…」) — one screenshot (A/screenshots/itv_two.png), not reproduced.
- O-3 12-01 tasks (five Micro Cinema reels, ITV/TTV tasks) are no longer listed for qaapp.pdra@gmail.com on Stage; whatever removed them is unknown.
- O-4 The CRC tutorial sheet opened by itself on the first CRC entry after the 2612021 update although it was dismissed on 12-01 (likely reset by the install).
- O-5 The CRC generation price is 70 credits now (48 on 12-01).

### Restored
Per-app language reset (`locale reset`); Wi-Fi untouched (on). No other setting changed. The app is left on the phone's home screen. Logs pulled: A/logs/A-20261202-155704.

CHECKPOINT A done 2026-12-02 15:58

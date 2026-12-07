## S0 setup

- **Build:** PowerDirector 16.9.0 versionCode **2611271** (`device-android.ts build`; lastUpdateTime 2026-11-30 13:01:31), sideloaded APK, fresh data.
- **Phone:** SM-A5560 R5CXA1FBTFJ, system language **Traditional Chinese (zh-TW)**, so the app runs in 繁體中文.
- **Server:** **Stage**. Launcher top bar yellow, toolbar content-desc `[AID]Stage_Server` (`16.9.0.2611271_00_launcher_stage.png`).
- **Account (as shown):** ☰ menu row 「PDRA / qaapp.pdra@gmail.com」; 我的 tab 「PDRA / qaapp.pdra@gmail.com」 (`_00_menu_account.png`, `_00_account.png`).
- **Tier:** **Free**. 我的 card says 「免費」 with 「領取優惠」, the ☰ Pro card shows 「升級」, and the 影片畫質增強 / AI 故事創作 / 自動字幕 / 尊享版素材 icons show locks.
- **Credits:** **1319** 點數 (log: `totalRemain=1319`; daily bonus 3 not yet received today).
- **Sign-in outcome:** OK on the second attempt, with no password typed. ☰ › 登入訊連科技 › Google button opens Chrome.
  - Attempt 1: Chrome's chooser listed only another person's account (mike_huang@cyberlink.com; not used). 「使用其他帳戶」 brought up Chrome's 「登入 Chrome」 sheet for PDRA / qaapp.pdra@gmail.com, and 「以「PDRA」的身分繼續」 was tapped (Chrome on the phone is now signed in to qaapp.pdra). Google then showed 「401. 發生錯誤。伺服器無法處理格式錯誤的要求，請勿重試。」 (`_00_05_google.png`, `_00_06_google_other.png`, `_00_07_after_continue.png`).
  - Attempt 2: same path, and stage.cyberlink.com showed 「登入成功！」 (`_00_09_google_try2.png`). The app came back signed in.
  - DRA262611P0253's failure did not show: the 401 was Google's OAuth page, caused by Chrome's own sign-in sheet in the middle of the flow.
- **Permissions:** no runtime prompt appeared. `phone-settings.ts permissions … status` shows everything already granted: POST_NOTIFICATIONS, READ_MEDIA_VIDEO/IMAGES/AUDIO (full, not only user-selected), READ/WRITE_EXTERNAL_STORAGE, RECORD_AUDIO, READ_PHONE_STATE, ACCESS_LOCAL_NETWORK.
- **First-launch screens seen:**
  1. GDPR welcome 「歡迎使用 威力導演」 › 「開始使用」 accepted (`_00_01_first_launch.png`).
  2. Black Friday subscription interstitial (「黑色星期五 特賣 … 現省 62.5%」) › 「關閉」 (`_00_02_offer.png`). It shows again on every relaunch.
  3. After the first Chrome round-trip, the relaunch showed OpenIntroActivity 「AI 短劇 將你的創意與角色，化為精彩短劇 › 繼續」, which opened the AI 短劇 Demo page (「立即試試」, 「不要再顯示此訊息」 left **unticked**). Backed out without using it (`_00_08_intro_ai_drama.png`).
- **Video Enhance entry:** Launcher 「影片畫質增強」 opens the Demo page 「AI 影片畫質增強」 (「不要再顯示此訊息」 left unticked, `_00_10_ve_demo.png`). 「立即試試」 opens 新增媒體 › 影片. All five spec-agent-v2-ve videos show (01:30, 00:03 ×2, 12:30 ×2) (`_00_11_ve_add_media.png`). No tutorial or tooltip appeared. Backed out with nothing enhanced.
- **Other observations:**
  - The Video Enhance Demo page subtitle is English (「Make blurry, noisy or dark videos look sharp and clear.」) on a zh-TW phone. This is MUI, for that phase only.
  - The ☰ 「移除 AIGC 浮水印」 switch is **On** by default after the fresh install (「移除浮水印」 is Off).
- **Tooling:** the Samsung had no Appium Settings helper (`io.appium.settings`), so `start` failed. It was installed from the local UiAutomator2 driver (`settings_apk-debug.apk`, `adb install -g`).
- **Logs:** `logs/s0-20261130-130733/`. It contains member tokens, so do not excerpt those lines.
- **State left:** app on the Launcher (首頁), signed in PDRA Free, 1319 credits. Nothing enhanced or generated, and no settings changed.

## S1 AI Mini Drama part 1

- **App language:** run in English with `launch --lang en` (per-app locale; `cmd locale get-app-locales` → `[en]`). The phone stays zh-TW. The per-app locale was **left on en** for later segments, and no `locale reset` was run. Relaunching with `--lang en` brought back the GDPR 「Welcome to PowerDirector › Get Started」 screen once. It was accepted, and the app was still signed in afterwards (Mine: PDRA / qaapp.pdra@gmail.com, Free, 1319 credits).
- **Drama:** a new chat with the idea 「A florist and a baker fight over the same corner stall」, English, Yes captions. The cast was picked from the character library for free: Maya, Leo and Superintendent Henderson. Then the storyboard (25 credits) and **Standard · Full Video - 90 sec** (450 credits).
- **History title:** **Corner Stall Rivalry** (2026/11/30 01:18 PM, 「Processing...」). Session `261130_130945_171cf597`. In the log the chat is titled 「Florist and baker stall rivalry」.
- **Credits:** 1319 → 1294 (storyboard) → **844** (full video).

### DRA262610P0325 — first outline card header
- **Verdict: FIXED**
- **Steps:** AI Mini Drama › Try It Now › Create Your Drama › idea › Send › English › Yes, include captions › Generate › wait for the outline card.
- **What happened:** the first outline card header (`text_mini_drama_outline_card_header`) reads 「Story Outline & Characters Result」. The card's inner label is 「Story Outline」, then six beats and Possible Characters.
- **Evidence:** `16.9.0.2611271_DRA262610P0325_01_format_selected.png`, `_02_header.png`.
- **RD note checked:** "The header always uses 'Story Outline & Characters Result'": confirmed on the first card, which is the case the bug names. The next card was 「Characters Result」 (after the cast was picked), which is unchanged.
- **Side effects:** none seen. Places checked: the header is on one line, legible, with no clipping and no overlap with the card. The card body and the cast slots below are laid out normally.

### DRA262610P0341 — no ■ stop after Generate (storyboard and video)
- **Verdict: FIXED**
- **Steps:** at 「The characters look great! Ready to create the storyboard?」 › Generate (25). Input bar checked right after the tap and during 「Creating your storyboard…」. Then 「Choose your video settings」 › Full Video - 90 sec › Generate video (450). Input bar checked right after the tap (stage ①, before the charge), after the charge (1294 → 844, 「Making your video…」), and again after reopening the drama from History.
- **What happened:** on every check the input bar holds only the field and the mic (`button_mini_drama_voice`). `button_mini_drama_send` is absent from the page source, and no ■ shows at any point of either job. The storyboard finished (6 scenes and a Storyboard Preview 0:34). The video job is running, and its turns ended `final_state=complete` with nothing cancelled from the bar.
- **Evidence:** `16.9.0.2611271_DRA262610P0341_01_storyboard_offer.png`, `_02_storyboard_after_generate.png`, `_03_storyboard_during.png`, `_05_video_after_generate.png`, `_07_video_charged.png` (also `_04_video_settings.png`, `_06_video_during.png`). Log: `16.9.0.2611271_DRA262610P0341_log.txt`.
- **RD note checked:** "hide send button when charging in flight": the send/stop button is hidden for the whole storyboard and video turns, including stage ① of the video before the charge (the original bug had ■ there) and after the session is restored.
- **Side effects:** none seen. Places checked: input bar layout (the field widens, and the mic sits at the right edge with no gap or overlap), the credit pill updating, the Storyboard Preview, and the video settings card. The send button comes back as normal when the turn is not charging: during the free outline turn it showed (next point).
- **Not part of the verdict (outline Generate):** during the free outline turn (format card › Generate, 「Developing the story…」), the blue ■ still sat beside the mic (`16.9.0.2611271_S1_obs_outline_generate_stop.png`). RD's fix covers charging turns only. The bug's Repro and Expect name the storyboard and video Generates, although its QA note and the 10/22 rule (「有 Generate 的都不提供暫停」) also mention the outline Generate. This is listed for the tester to decide; the ■ was not tapped.

### Other observations
- **Leaving the chat during the video job:** Back from the chat logs `[SYS] screen closing; releasing agent with turns in flight` and an `agent_tool_dispatch … did not deliver a result … or the turn was cancelled` event. Reopening the drama from History logs `restored session … (chars=3, shots=6)` and `pending_resume detected, resuming turn`, and shows 「Making your video…」 again. No credit was charged twice: the balance stayed at 844. Leaving again logs `turn cancelled during the request` for the video skill call. Whether the video keeps rendering while the chat is closed is for S5 to see (log excerpt in the P0341 log file).
- The top of the chat scrolls under the back, credit and History buttons, so the cast row's names (「Superintendent Henderson」) show through behind the credit pill (`_02_storyboard_after_generate.png`). This is cosmetic, not filed here.
- Back from the chat to AI Mini Drama briefly showed 「Find your video here in History.」 (a tip).

### State left for S5
- The app is on the Launcher, English (per-app `en`), Stage, PDRA Free, **844 credits**.
- Drama **Corner Stall Rivalry**: full video (Standard, 90 s) is **generating** (「Processing...」 in History). Reopen it from AI Mini Drama › Create Your Drama › History. Opening it resumes the pending video turn.
- Logs: `logs/s1-20261130-132214/`, `logs/s1-20261130-132324/` (member tokens inside, so do not excerpt those lines). No settings were changed.

## S2 Video Enhance panel

- **Entry:** Launcher › Video Enhance › Demo page (「Don't show again」 left unticked) › Try It Now › Add Media. App in English, Stage, PDRA **Free**, 844 credits. The panel opens on Free and shows 「Unlock Pro to Enhance」 with 「Charge N credits per second」, so nothing was bought: no Enhance was needed in this segment. On Free the CTA shows no 「Enhance N」 price, so prices were not read.
- **Gallery order on this phone:** ve-0130-1080p60, ve-000320, ve-000300, ve-1230-1080p30, ve-1230-1080p60. The badge confirmed which file was open each time.

### DRA262611P0074 — Preview time on opening
- **Verdict: FIXED**
- **Steps:** open ve-1230-1080p60 from Add Media. Read the Preview bar before touching play.
- **What happened:** `tv_preview_time` reads 「00:00/12:30」 as soon as the panel opens, at first under the 「Max 8 minutes…」 bubble and then in full once the bubble is gone. The same happened on every other panel opened (「00:00/01:30」, 「00:00/00:07」 for Pexels, 「00:00/01:30」 from the Timeline).
- **Evidence:** `16.9.0.2611271_DRA262611P0074_01_panel_open.png`, `_02_time_before_play.png`.
- **RD note checked:** "Show the Preview time as soon as the panel opens": confirmed.
- **Side effects:** none seen. Places checked: the time sits left of play with no overlap with the play or full-screen icons. The first-open bubble covers it only while the bubble shows. The ⓘ beside Selected Length is placed normally.

### DRA262611P0073 — source fps badge and chips
- **Verdict: FIXED**
- **Steps:** (a) gallery ve-1230-1080p60; (b) Add Media › Pexels › a 00:07 clip (downloaded); (c) New Project with ve-0130-1080p60 › clip › toolbar Enhance › AI Video Enhance.
- **What happened:**
  - (a) 「60fps · 1080p」, 60fps preselected, and 120fps and 60fps both selectable. ve-1230-1080p30 read 「30fps · 1080p」 with 30fps preselected.
  - (b) 「30fps · 2160p」, 30fps preselected, 60fps selectable, 4K preselected.
  - (c) 「60fps · 1080p」 with 60fps preselected, and 30fps selectable.
  - No 0fps anywhere, and no chip disabled.
- **Evidence:** `16.9.0.2611271_DRA262611P0073_01_gallery_60fps_chip120.png`, `_02_pexels_30fps_chips.png`, `_03_timeline_60fps.png`, `_04_timeline_chip30_selected.png`.
- **RD note checked:** "Read the frame rate from the file when the Setup page gets 0". The Timeline path, the one RD changed, reads the file's 60 fps.
- **Side effects:** none seen. Impact area (file read on the main thread when the page opens): from the Timeline the panel and its badge were up within about 1.4 s of the tap (the time includes one page-source read). logcat shows no `Choreographer: Skipped … frames` or Davey between the tap (13:32:58) and the end of the segment. The only frame skips in the segment (13:31:56–57, 56 and 36 frames) came while backing out to the Launcher, not on a panel open. The Pexels panel opened about 1.5 s after its download finished.

### DRA262611P0075 — Selected Length 「02:30」 and Professional
- **Verdict: FIXED**
- **Steps:** ve-1230-1080p60 › drag the right handle until Selected Length reads 「02:30」 › Professional. Then Standard › extend to 「02:31」 › Professional.
- **What happened:**
  - At 「02:30」 (playhead 「02:29/12:30」, bubble 02:29), Professional switched straight away with no toast. 「Charge 8 credits per second」 is shown and Professional is selected.
  - At 「02:31」 (playhead 「02:30」), Professional showed 「Professional supports clips up to 2:30. Shorten your selection to switch.」 and Mode stayed Standard.
  - Selected Length rounds up and the playhead time rounds down (02:29 vs 02:30, then 02:30 vs 02:31), as RD's Solution says.
- **Evidence:** `16.9.0.2611271_DRA262611P0075_01_selected_0230.png`, `_02_professional_switched.png`, `_03_selected_0231.png`, `_04_0231_professional_toast.png`.
- **RD note checked:** Selected Length rounds up and the playhead rounds down: confirmed at both values, and the 2:30 boundary holds (02:31 is refused).
- **Side effects:** none seen. Places checked: Selected Length, the playhead bubble and the Preview time stay legible and do not overlap. The toast covers the Selected Length row briefly (this is the existing toast).

### DRA262611P0087 — 1 s minimum between trim handles
- **Verdict: FIXED**
- **Steps:** ve-0130-1080p60 › right handle dragged past the left one (x 980 → 30) › read › right handle back to the end (01:30) › left handle dragged past the right one (x 100 → 1050) › read.
- **What happened:**
  - Right onto left: the handles stop apart with the selection reading 「00:01」 (Preview 「00:01/01:30」).
  - Left onto right: the selection reads 「00:01」 (Preview 「01:29/01:30」, the selection 01:29–01:30).
  - 「00:00」 never showed.
  - The CTA price could not be read on Free (「Unlock Pro to Enhance」, 「Charge 2 credits per second」).
- **Evidence:** `16.9.0.2611271_DRA262611P0087_01_panel_0130.png`, `_02_right_onto_left.png`, `_03_left_onto_right.png`.
- **RD note checked:** "Keep the trim handles at least 1 s apart": confirmed from both sides. The left-onto-right case stops at 01:29 against a 01:30 end.
- **Side effects:** none seen. Places checked: the collapsed handles are still drawn as ‹ › with the playhead between them, the bubble stays above them, and the ◀▶ knob sits below.

### DRA262611P0230 — Play with the playhead at the selection end
- **Verdict: FIXED**
- **Steps:** ve-1230-1080p30 › left handle to 「02:01」 (02:00 by hand landed at 01:59 or 02:01) › right handle until Selected Length reads 「02:00」, leaving the playhead at the end 「04:01/12:30」 (the bug's own state) › play › readings every 0.8 s and a screen recording.
- **What happened:** Play started from the selection start. The readings were 02:02, 02:04, 02:05, 02:06, and the screenshot at about 3.5 s shows 「02:07/12:30」, the pause icon and the frame moving.
- **Evidence:** `16.9.0.2611271_DRA262611P0230_01_playhead_at_end.png`, `_02_playing_after_3s.png`, recording `recordings/DRA262611P0230-play.mp4` (local only).
- **RD note checked:** the "at selection end" check now returns to the selection start: confirmed.
- **Side effects:** none seen. Places checked: the play/pause icon toggles, the bubble follows the playhead inside the selection, and Selected Length stays at 02:00.

### DRA262611P0081 — Recent from the panel: ‹, ⌂, Back
- **Verdict: FIXED**
- **Steps:** panel (ve-1230-1080p60, trimmed to 02:31) › Recent icon › ‹; Recent icon › system Back; Recent icon › ⌂.
- **What happened:**
  - Recent shows ‹ (`btnBack`) at the top left and ⌂ (`btnHome`) at the top **right**, with the title 「AI Video Enhance」.
  - ‹ and system Back both return to the panel, with the selection kept (Selected Length 02:31, Preview 02:30/12:30).
  - ⌂ goes to the Launcher.
- **Evidence:** `16.9.0.2611271_DRA262611P0081_01_recent_from_panel.png`, `_02_back_arrow_to_panel.png`, `_03_system_back_to_panel.png`, `_04_home_to_launcher.png`.
- **RD note checked:** "opens Recent as a feature page: ‹ and system Back return to the panel, ⌂ opens the Launcher": confirmed. Neither the bug nor the table says where ⌂ goes; it is at the top right here.
- **Side effects:** no 「Create another one」 on Recent opened from the panel. The list is empty on this account (「No Generated Videos」), so whether a populated list adds it is for S3 to see once a task exists.

### DRA262611P0082 — Recent notice and 「Manage」
- **Verdict: HOLD** (the notice is fixed; 「Manage」 could not be seen)
- **Steps:** panel › Recent icon. Read the notice.
- **What happened:** the notice reads exactly 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」 and still shows with the list empty. With no tasks, no right-hand button shows at all (neither 「Manage」 nor 「Select」), so the second half of the fix cannot be judged yet.
- **Evidence:** `16.9.0.2611271_DRA262611P0082_01_notice_empty_recent.png`.
- **RD note checked:** the 1 Year notice is confirmed. 「Manage」 is pending.
- **For S3:** after the first task, open Recent **from the panel's icon** and read the button beside the notice (expected 「Manage」), and check that no 「Create another one」 shows there.

### Other observations
- A stray tap at (540, 2000) while the panel was still loading hit 「Unlock Pro to Enhance」 and opened the Black Friday PowerDirector Pro page. It was backed out at once and nothing was bought.
- One new editor project was created for the Timeline path (ve-0130-1080p60 on the main track). It was left in Projects with nothing exported.

### State left
- The app is on the Launcher, English, Stage, PDRA **Free**, **844 credits**. Nothing was enhanced or bought. No phone or app setting was changed.
- One Pexels clip (00:07, 2160p30) was downloaded by the app, and one new editor project exists.
- Logs: `logs/s2-20261130-133353/`.

## S3 Video Enhance tasks

- **Step 0, Pro:** bought. Panel (ve-000300, Free) › 「Unlock Pro to Enhance」 › Black Friday PowerDirector Pro page › Continue. The Google Play sheet read 「年度訂閱 … $1,080.00/30 min」, payment 「測試卡片，一律核准」, and 「這是測試用的訂閱項目…你無須真正付費」 (`s3_04_play_sheet.png`). 訂閱 › 「付款成功」. Play then asked whether to turn on purchase authentication; 「不用了，謝謝」 was chosen, so the account setting is unchanged (`s3_05_after_subscribe.png`).
- **Tier after purchase:** **Pro**. The fifth tab now reads 「Pro」, and opening it shows 「Pro · You're on the highest plan…100 monthly credits」, PDRA / qaapp.pdra@gmail.com, 944 credits (`16.9.0.2611271_S3_00_mine_pro.png`). The panel CTA changed to 「Enhance 3」.
- **Credits:** 844 → 944 (+100 monthly Pro credits, `giveaway_monthly`). Task 1 cost 3 (ve-000300, 3.0 s, Standard 30 fps 720p, CTA 「Enhance 3」, 「Charge 1 credit per second」), leaving 941. Task 2 cost 4 (ve-000320, 3.2 s, Selected Length 00:04, CTA 「Enhance 4」), leaving **937**.
- **Settings:**
  - Notifications were turned off with `phone-settings.ts … off` (POST_NOTIFICATIONS revoked user-set|user-fixed, app-op ignore, channel NONE), then **restored on** (granted, app-op allow, channel DEFAULT; read back).
  - The gallery was hidden (29 → 0 videos) and then **restored** (29 videos, nothing held). The app had recreated an empty `Movies/cyberlink/PowerDirector/Video Enhance/` folder on launch, so that empty folder was removed before the restore.

### DRA262611P0232 — 「Turn on notifications」 after the first upload
- **Verdict: FIXED**
- **Steps:** notifications off › relaunch (`--lang en`) › Video Enhance › Try It Now › spec-agent-v2-ve › ve-000300 › Enhance 3 › wait for the upload › Later. Then Create another one › Try It Now › ve-000320 › Enhance 4, with notifications still off.
- **What happened:**
  - First upload: 「Video uploading… 0% → 100%」. About 0.7 s after `Upload to S3: finish` (13:46:00.656), a dark dialog appeared over the panel: 「Turn on notifications」 / 「We'll let you know when it's done.」 / 「Turn On」 (blue) / 「Later」.
  - 「Later」 opened Recent task with the task 「Processing… 4 minutes left…」.
  - Second upload: straight to Recent task, with no dialog. The log shows only the progress window open and close (13:46:52.6 → 13:46:57.1) before Recent opened.
  - Credit pill: the panel's pill read 944 when the page opened, 941 when it was reopened after task 1, and 937 after task 2. Each value matches `totalRemain`, which the log shows being queried on each entry.
- **Evidence:** `16.9.0.2611271_DRA262611P0232_01_panel_notifications_off.png`, `_02_dialog.png`, `_03_later_recent.png`, `_04_second_panel.png`, `_05_second_no_dialog.png`. Log: `16.9.0.2611271_DRA262611P0232_log.txt`.
- **RD note checked:**
  - One-time dialog after the first upload with notifications off: confirmed.
  - Later → Recent task: confirmed.
  - Not shown on the second upload: confirmed.
  - Credit pill shows the balance on entering: confirmed.
- **Paths not checked:** Turn On (optional in the brief) was not tapped. The permission was user-fixed by the off command, so Turn On would have taken the "denied before → settings" branch, and the dialog is one-time. Also not checked: the notifications-on and upload-failure cases.
- **Side effects:** none seen. Places checked:
  - The dialog is centred, legible white text on dark grey, and does not clip.
  - It covers the Selected Length row only while it shows.
  - The panel is intact after the dialog.
  - Recent task layout is normal.

### DRA262611P0098 — no automatic Movies copy; only Save Result writes
- **Verdict: FIXED**
- **Steps:** `ls -la "/sdcard/Movies/cyberlink/PowerDirector/Video Enhance/"`, plus `find` for new files in Movies, DCIM, Download and Pictures since 13:40, at four points:
  1. Before any task.
  2. While task 1 was processing.
  3. When task 1 showed 「View」 (13:47:41).
  4. After View › Save Result. The same was then done for task 2.
- **What happened:**
  - The folder existed and was empty before the tasks, during processing, and at completion of both tasks. No new file appeared anywhere, and the log shows no Movies scan at completion.
  - Task 1 View › 「Save Result」 added exactly one file, `VideoEnhance - Nov 30 - 1 - 1796017684239.mp4` (1,910,437 B, 13:48:04). MediaScanner logged that one path, followed by a toast.
  - Task 2 at completion: still only that one file. Save Result added exactly one more, `… - 2 - 1796017737250.mp4` (2,075,244 B).
  - **Toast text:** not captured. A toast is logged (`Toast: show` at 13:48:04 / 13:48:57), but it is not in the page source, and the screenshot burst missed it.
- **Evidence:** `16.9.0.2611271_DRA262611P0098_02_view_save_result.png`, `_03_result_after_save.png`. Listings: `s3_p0098_ls_at_completion.txt`, `s3_p0098_ls_after_save1.txt`, `s3_p0098_ls_after_save2.txt`. MediaScanner lines are in `16.9.0.2611271_DRA262611P0232_log.txt`.
- **RD note checked:** "Video Enhance turns off the automatic Movies copy, so only Save Result writes": confirmed on both tasks. This matches GARY_HSIEH's 11/17 ruling.
- **Side effects:** none seen. Places checked: the Result page (Original / Result, player, Save Result / Add to Timeline / Enhance More) is intact after a save, and the saved files play in the gallery's list. The file names count up per day (「- 1 -」, 「- 2 -」).

### DRA262611P0082 — Recent notice and 「Manage」 (completes S2's HOLD)
- **Verdict: FIXED**
- **Steps:** with two tasks in Recent: panel (ve-000300) › history icon (`iv_history`) › read › ‹.
- **What happened:**
  - The notice reads 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」.
  - The button beside it reads **「Manage」** (`btnMultiselect`).
  - Both cards show (one 「Processing… 4 minutes left…」, one 「View」).
  - ‹ (`btnBack`) is at the top left and ⌂ (`btnHome`) at the top right.
  - There is **no 「Create another one」** on Recent opened from the panel.
  - ‹ returned to the panel (credit pill 937, 00:00/00:03).
- **Evidence:** `16.9.0.2611271_DRA262611P0082_01_notice_empty_recent.png` (S2), `_02_recent_from_panel_manage.png`, `_03_back_to_panel.png`.
- **RD note checked:** "Video Enhance's Recent shows the 1 Year notice and Manage": confirmed.
- **Side effects:** none seen. Places checked:
  - 「Manage」 is blue, on one line, and does not overlap the two-line notice.
  - The cards lay out normally.
  - **P0081 side effect (populated list):** Recent from the panel has no 「Create another one」, and ‹ still returns to the panel. Recent opened after an upload (the post-Enhance path) shows only ⌂ at the top left plus 「Create another one」, which is the other entry and is unchanged.

### DRA262611P0231 — empty gallery shows 「No videos yet」
- **Verdict: FIXED**
- **Steps:**
  1. `permissions` status was full (S0).
  2. `gallery … hide` of DCIM/Camera, DCIM/Screen recordings, Download/U_DOWNLOAD, the 4 loose Download videos, Movies/U_VIDEO, Movies/spec-agent-v2-ve, and Movies/cyberlink/PowerDirector/Video Enhance. MediaStore went to 0 videos.
  3. Relaunch › Video Enhance › Try It Now › Add Media.
  4. `gallery … restore`.
  5. Add Media again.
- **What happened:**
  - Add Media › Video › All shows 「No videos yet」 centred, with no tiles and no partial-access prompt.
  - After the restore, MediaStore lists 29 videos again, and Add Media shows the tiles (00:03, 01:30, 12:30, 00:21…).
- **Evidence:** `16.9.0.2611271_DRA262611P0231_01_no_videos_yet.png`, `_02_gallery_restored.png`.
- **RD note checked:** "full access on the Video page shows "No videos yet"": confirmed on Android 17. The partial-access branch was not checked, because it needs partial access.
- **Side effects:** none seen. Places checked: the text is legible and centred, and the top bar is normal (Video tab, album 「All」, the getty/iStock tab with a 「Premium」 badge now that the account is Pro).

### Other observations
- When notifications were back on and the app relaunched, the Launcher showed the in-app hint 「Good news! Your AI Video Enhance task has been completed. Tap here to view your results.」 (View / Close). It was closed.
- When S3 started, the Launcher hint 「Good news! Your "Corner Stall Rivalry" is ready.」 showed and was closed. **The S1 drama's full video is finished (for S5).**
- A stray `lbl Pro` tap hit the Launcher's New Project and opened an empty editor project. It was left via ⌂ with nothing added, and one more empty project may be in Projects.
- On the Pro account, Add Media's third-party tab shows getty/iStock with a 「Premium」 badge where the Free account had showed Pexels.

### State left
- The app is on the Launcher, English (per-app `en`), Stage, PDRA **Pro** (test subscription, yearly plan on the test card), **937 credits**.
- Notifications **on**, gallery **restored** (29 videos), and nothing is held in `/sdcard/.spec-agent-v2-hidden`.
- Recent has 2 tasks, and the Video Enhance folder holds the 2 saved results.
- Logs: `logs/s3-20261130-135137/` (member tokens and S3 URLs inside, so do not excerpt those lines).

## S4 AIGC Watermark

- **Start state:** ☰ › Settings › 「Remove AIGC Watermark」 was **On** (`16.9.0.2611271_DRA262611P0214_00_menu_switch_on_start.png`). It was turned Off for P0216 (first save), P0217, P0215, P0219 and P0223, then back On for P0216 (second save), P0218 and P0226. It was **On** at the end (`_P0214_04_switch_restored_on.png`).
- **Generations:**
  - Text to Image ×2, both Nano Banana 2 (Gemini 3.1), 1:1, 1K, chosen because the bug's file was Google-signed: 3 credits each.
  - Image to Video ×1 (Kling 4.0, 5 s, from a camera photo of a cup): 70.
  - AI Music Generator ×1 batch (Acoustic, 4 songs): 20.
  - AI Style Transfer ×3 (Elf twice, AI Sketch 「Oil Painting」 once).
- **Credits:** 937 → 934 → 864 → 844 → 841 (server `totalRemain`). At 15:01 the server reported **934**, because the Pro 「Monthly Credit Bonus」 bucket showed 93 (it had been used up at 14:15). The style transfers took no visible deduction.
- **Tools on the computer:** ffmpeg/ffprobe frames, and c2patool 0.29.0. Every CyberLink manifest reports `signingCredential.untrusted` (the certificate is not on c2patool's trust list), as in R1.
- **Summary file:** `16.9.0.2611271_DRA262611P0218_c2pa.txt` summarises every file checked. The files themselves are in `files/` (local only).

### DRA262611P0214 — 「AIGC Watermark」 info sheet
- **Verdict: FIXED**
- **Steps:** ☰ › ⓘ beside 「Remove AIGC Watermark」. Read the sheet. Close it each of three ways, reopening between them: 「Got it」; a tap outside (540, 500); a drag down (`fingerdrag` 1600 → 2250).
- **What happened:**
  - The sheet holds the title 「AIGC Watermark」, the body text, and 「Got it」, with **no X**. No `button_aigc_watermark_info_close` is in the source.
  - The title and the body both span x 68–1012, so their side margins match.
  - Each of the three closes dismissed the sheet (`design_bottom_sheet` gone) and left the Menu with the switch unchanged.
- **Evidence:** `16.9.0.2611271_DRA262611P0214_01_sheet.png`, `_02_after_outside.png`, `_03_after_drag.png`.
- **RD note checked:** X removed, Got it / outside / drag-down close it, title margins match the description: all confirmed.
- **Side effects:** none seen. Places checked:
  - The title is centred and bold.
  - The body is centred, on 4 lines, with no clipping.
  - 「Got it」 is a full-width blue button.
  - The sheet sits at the bottom with the Menu dimmed behind it.

### DRA262611P0216 — each Text to Image save writes a new file that follows the switch
- **Verdict: FIXED**
- **Steps:**
  1. Switch Off › AI Magic › My Artwork › Text to Image › the result (「A red bicycle…」) › download icon.
  2. Switch On › the same path › the same result › download icon.
  3. Before and after each save, list `Pictures/cyberlink/PowerDirector/Text to Image/`, then pull the files.
- **What happened:**
  - The folder was empty before the first save.
  - **Off save:** toast 「Saved to Gallery」. New file `1_1796018341377_1796018420320.jpg` (1024², 955,558 B), with the **AI label at the top left**.
  - **On save:** toast 「Saved to Gallery」. A **new** file, `1_1796018341377_1796020417770.png` (1024², 2,110,393 B), with **no label**. The Off file is still there, unchanged.
  - The names carry a save timestamp.
- **Evidence:**
  - `16.9.0.2611271_DRA262611P0216_02_off_save_toast.png`, `_03_on_save_toast.png`, `_04_off_vs_on_topleft.png` (left Off, right On).
  - Listings `s4_p0216_ls_before_on_save.txt`, `s4_p0216_ls_after_on_save.txt`.
- **RD note checked:** "timestamped filenames for Save/Download so each save applies current watermark settings": confirmed.
- **Side effects:**
  - The toast is legible and the result page lays out normally.
  - The On save is a `.png` (a PNG provider output kept as PNG), while the Off save is a `.jpg`. Both open as images.
  - Also see "Other observations": 「Add to Timeline」 still writes a gallery copy.

### DRA262611P0217 — shared image follows Save (switch Off)
- **Verdict: FIXED**
- **Steps:** switch Off › the same result › share icon. Three targets were used to get the delivered file without sending anything to anyone:
  - **(a) Samsung Notes** › 「新增至新筆記」: the note was looked at, then moved to the Notes trash.
  - **(b) Gmail:** the compose screen showed the attachment; the draft was discarded, never sent.
  - **(c) Google Drive** › 「儲存」 into the test account's own My Drive (qaapp.pdra@gmail.com, private): downloaded to the phone, pulled, then moved to the Drive trash. The local download was deleted.
- **What happened:**
  - In both Samsung Notes and Drive's save preview, the image shows the **AI label at the top left**.
  - Gmail's attachment `image_….jpg` was 955 KB, the same size as the Off save.
  - The pulled shared file is 1024² with the AI label at the top left. It is 1 byte shorter than the Off save, with a different MD5, so it is a fresh preparation.
  - c2patool on the shared file: one manifest, **signed by CyberLink**, claim generator 「PowerDirector Mobile for Android 16.9.0」, `c2pa.created` / trainedAlgorithmicMedia, no ingredients. This is the same as the Off save.
  - Instagram is not on this phone, so that target was not used.
- **Evidence:** `16.9.0.2611271_DRA262611P0217_01_share_sheet.png`, `_02_samsung_notes_received.png`, `_04_drive_save_preview.png`, `_05_shared_file_topleft.png`. c2pa: `16.9.0.2611271_DRA262611P0218_c2pa.txt` (`p0217_shared_off.jpg`).
- **RD note checked:** "all four sharing paths through Save's image preparer … readable FileProvider URIs": confirmed on the system share sheet path. The other three of RD's four share paths were not separately identified.
- **Side effects:** none seen. Places checked:
  - The share sheet opens over the result.
  - The app returns to the result page after each target.
  - No file was added to the gallery by sharing (the folder listing was unchanged).

### DRA262611P0215 — 「Add to Timeline」 uses the app's own result
- **Verdict: FIXED**
- **Steps:** switch Off › My Artwork › Text to Image › the result that was saved Off › 「Add to Timeline」. Look at the preview at 00:00, then scrub to the end of the clip (00:04 of 00:05).
- **What happened:**
  - The timeline clip is `TimeLinePhoto_1_1796018341377.jpg`. Its base name is the app's result, not the labelled `…_1796018420320.jpg` gallery copy.
  - The preview shows **no AI label** at 00:00 or at 00:04.
- **Evidence:** `16.9.0.2611271_DRA262611P0215_01_timeline_0000.png`, `_02_timeline_end.png`.
- **RD note checked:** "pathFor() keeps the app's own result while it exists": confirmed.
- **Side effects:** 「Add to Timeline」 still writes a labelled gallery copy (see "Other observations"). That is RD's "existing behaviour", so the timeline is clean. Nothing else seen.

### DRA262611P0218 — switch On save is CyberLink-signed
- **Verdict: FIXED**
- **Steps:** switch On › AI Magic › Text to Image › Nano Banana 2 (Gemini 3.1), 1:1, 1K, 「A blue sailboat on a calm lake at sunset, photo」 › Generate › download icon. Pull the file and run `c2patool`. Run it again on the Off save and the On re-save from P0216.
- **What happened:**
  - New file `1_1796020506608_1796020521123.png`, no label.
  - c2patool: **one manifest, signer CyberLink / issuer CyberLink**, PowerDirector Mobile for Android 16.9.0, no ingredients, and **no Google manifest or SynthID claim**.
  - The P0216 Off save (`.jpg`) and On re-save (`.png`) are also CyberLink-only.
- **Evidence:** `16.9.0.2611271_DRA262611P0218_02_new_result_switch_on.png`, `16.9.0.2611271_DRA262611P0218_c2pa.txt`.
- **RD note checked:** "stage mismatched PNG/JPEG files losslessly before signing": confirmed. The On saves are delivered as PNG and are signed.
- **Side effects:** the On saves mark `digitalSourceType` as **compositeWithTrainedAlgorithmicMedia**, while the Off save and the shared file say **trainedAlgorithmicMedia**. Both mark AI content, so TC-121's "marks the content as AI-generated" holds. The difference is listed under "Other observations".

### DRA262611P0219 — no 「AI」 badge in the full-screen player
- **Verdict: FIXED**
- **Steps:**
  1. Switch Off. Image to Video (Kling 4.0, 5 s, camera photo of a cup; a non-AI input, so no label can come from the source) › wait for the task to finish.
  2. My Artwork › Image to Video › View › tap the preview.
  3. Record the screen with `adb screenrecord` and sample it at 10 fps from 1.2 s.
  4. Second tool: My Artwork › AI Video Enhance › View › Play (the result page's inline player), recorded the same way.
- **What happened:**
  - Full-screen playback starts about 1.6 s into the recording. Over the following ~2 s (frames 1.6–3.5 s) the video's top-left corner shows **no 「AI」 badge**, only the cup scene.
  - The result page's still preview showed no badge either.
  - AI Video Enhance playback: the top left shows only the fixture's own burned-in timecode, with no badge.
- **Evidence:** `16.9.0.2611271_DRA262611P0219_02_result_page.png`, `_03_player_frames_0-2s.png`, `_04_player_0.4s.png`, `_05_video_enhance_player_frames.png`. Recordings: `recordings/P0219-player.mp4`, `recordings/P0219-ve-player.mp4`.
- **RD note checked:** "in-app previews never show it (IN_APP_BADGE_ENABLED = false)": confirmed in two tools.
- **Side effects:** none seen. Places checked:
  - The player opens and plays normally.
  - The result page (Share Video, Full Editor, Save, Regenerate) is intact.

### DRA262611P0223 — AI Music Generator song gets the reminder and the 0–2 s label
- **Verdict: FIXED**
- **Steps:**
  1. Switch Off. New Project › Photo › a non-AI screenshot photo › Next.
  2. Audio › AI Music Generator › Acoustic › Generate (4 songs, 20 credits) › + on 「01. Acoustic」 › range 00:00–00:10 › ✓.
  3. Export › dialog 「Export」 › 1080p › Produce.
  4. Pull the file and grab frames at 0.0, 1.0, 1.9 and 2.1 s.
- **What happened:**
  - Export showed the 「AIGC Watermark」 dialog: 「Your exported file will include an AIGC watermark. To remove the watermark, go to Menu > Settings.」, with 「Don't show again」, Cancel and Export.
  - The produced file `Project_11-30(2)_Full HD 1080p_MEDIUM_FR30.mp4` is 1080 × 1920, 10.07 s, with audio.
  - The AI label is at the top left at 0.0, 1.0 and 1.9 s, and **gone at 2.1 s**.
  - c2patool: one CyberLink manifest, compositeWithTrainedAlgorithmicMedia.
- **Evidence:** `16.9.0.2611271_DRA262611P0223_01_project_photo_song.png`, `_02_aigc_dialog.png`, `_03_frames_0.0_1.0_1.9_2.1.png`.
- **RD note checked:** "map AIMusicGenerator to the policy; recognise the song from the clip": confirmed through Export. Share was not checked.
- **Side effects:** none seen. Places checked:
  - The dialog layout is normal.
  - The Produce sheet and 「Saved to Gallery」 page are normal.
  - The label is the standard artwork, top left, at the usual size.

### DRA262611P0226 — AI Style Transfer keeps a rotated-EXIF portrait upright
- **Verdict: FIXED** (orientation). One black render is listed under "Other observations".
- **Fixture:** the gallery had no rotated camera photo (every DCIM/Camera JPEG is 4080 × 3060 with no Orientation tag). A new photo was taken with the phone's front camera: `DCIM/Camera/20261130_143559.jpg`, stored 3264 × 2448 with **EXIF Orientation 8** (shown 2448 × 3264, portrait). It is the ceiling with a dark wedge at the top left, and is left in the gallery as a fixture.
- **Steps:** New Project › that photo › tap the clip › Portrait › AI Style Transfer. Two style runs, each followed by side-effect checks:
  - **AI Sketch 「Oil Painting」:** ✓, undo, redo, compare (style panel `btn_compare`), leave and reopen the project.
  - **AI Cartoon 「Elf」:** in a fresh project, the same checks.
- **What happened:**
  - The original shows upright on the timeline (wedge at the top left).
  - **AI Sketch:** the result is upright and portrait, with the wedge still at the top left. Undo shows the upright original, redo the upright sketch. Compare shows the upright original. Reopening keeps it upright.
  - **AI Cartoon Elf** (second run, project 11-30(5)): the result is a portrait elf scene (1024 × 1364), upright. Compare (held) shows the upright original, and release shows the upright Elf. Undo and redo are upright, and reopening keeps it upright.
  - Project metadata for the style clip: width 1024, height 1364, `orientation 0`, `originalSourceFilePath` = the camera photo. This matches RD's "switches to the upright result's orientation".
- **Evidence:**
  - `16.9.0.2611271_DRA262611P0226_01_original_on_timeline.png`.
  - Sketch: `_07_ai_sketch_oil.png`, `_08_sketch_applied.png`, `_09_sketch_undo.png`, `_10_sketch_redo.png`, `_11_compare_held.png`, `_12_sketch_reopened.png`.
  - Elf: `_13_elf_second_try.png`, `_14_elf_compare.png`, `_15_elf_applied.png`, `_16_elf_undo.png`, `_17_elf_redo.png`, `_18_elf_reopened.png`.
- **RD note checked:** path, dimensions and orientation are applied together for style results, undo/redo, comparison and reopened projects. Confirmed for both styles.
- **Side effects:** the first Elf run rendered **black** (see "Other observations"). Nothing else seen.

### Other observations
- **First AI Cartoon Elf result renders black (seen 1 of 2).**
  - **Where:** project 「Project 11-30(3)」, 14:40. Elf on the EXIF-8 camera photo.
  - **Preview:** the timeline thumbnails show the upright Elf, but the editor preview stayed **black**. It stayed black after ✓, playing, scrubbing, undo (the original was also black then) and redo, after leaving and reopening the project, and again when reopened at ~15:00.
  - **Export:** a 1080p export of that project is entirely black: 1080 × 1350, 5.08 s, 96 KB.
  - **The files look normal:** the result file `AICartoon/Cache/Elf - 1 - 1796020804948.jpg` is a valid 1024 × 1364 JPEG showing the elf upright. Its project metadata (path, 1024 × 1364, orientation 0) is identical to the second run's, which renders fine.
  - **Context:** the phone's network was very slow around 14:48–14:52 (ping ~1 s, `SocketTimeoutException` in `GW`, and the AI Cartoon style list loaded empty until it recovered). No error line explains the black render.
  - **Not reproduced:** the second Elf run (14:54, fresh project) and AI Sketch both render normally.
  - **Evidence:** `16.9.0.2611271_DRA262611P0226_02_first_elf_preview_black.png`, `_03_first_elf_undo_black.png`, `_04_first_elf_redo_black.png`, `_05_first_elf_reopened_black.png`, `_19_first_elf_project_later.png`, `_20_first_elf_export_black.png`. Files: `files/p0226_elf_result.jpg`, `files/p0226_elf_export.mp4`.
  - **Next step:** a recheck candidate, not a filing yet (1/2).
- **「Add to Timeline」 still writes a gallery copy.** At 14:10, 「Add to Timeline」 (switch Off) wrote `Pictures/…/Text to Image/1_1796018341377.jpg` (955,558 B, CyberLink-signed, same size as the labelled Off save). The timeline itself uses the app's clean result. RD's P0215 root cause names this gallery save, and the P0216 note keeps "existing Import and Add to Timeline behavior", so this is listed for information only.
- **Content Credentials source type differs by switch.** Off saves and shares say `trainedAlgorithmicMedia`. On saves, and the AI Music export, say `compositeWithTrainedAlgorithmicMedia`. Both are AI types; whether a pure Text to Image save with the switch On should be "composite" is for PM or RD.
- **Phone network** was slow for a few minutes around 14:48–14:52 (above).
- **Cleanup:**
  - Samsung Notes note: moved to the Notes trash.
  - Gmail draft: discarded.
  - Drive upload: moved to the Drive trash (auto-deleted in 30 days).
  - Local Drive download: deleted.
  - Nothing was sent to anyone.

### State left
- The app is on the Launcher (Pro tab was last), English, Stage, PDRA **Pro**, **934 credits** (server, after the monthly-bonus refill).
- 「Remove AIGC Watermark」 is **On**, its starting value.
- **New on the phone:**
  - DCIM/Camera `20261130_143559.jpg` (portrait EXIF-8 fixture).
  - Four files in `Pictures/cyberlink/PowerDirector/Text to Image/`.
  - Two produced videos in `Movies/cyberlink/PowerDirector/` (Project_11-30(2), (3)).
  - Projects 11-30(1)–(5), plus one empty project.
  - My Artwork: 2 Text to Image results and 1 Image to Video task.
  - My AI Music: 4 songs.
- Logs: `logs/s4-20261130-150212/`.

## S5 AI Mini Drama part 2

- **Start state (15:05):** the S1 full video had **not** finished. Opening 「Corner Stall Rivalry」 from History logged `pending_resume detected, resuming turn` and showed 「Preparing video generation for the drama」 (`16.9.0.2611271_DRA262610P0356_00_s1_video_resumed.png`). With the chat kept open the turn ended at 15:07:50 (`final_state=complete`, 6 clips, 90 s) with no new charge (934). The S1 note that Back cancels a running video turn stands; the finished video only arrived once the chat was reopened.
- **Download folder:** before the run there was no Mini Drama folder (`s5_p0356_ls_01_before.txt`). Drama downloads go to `/sdcard/Movies/cyberlink/PowerDirector/Mini Drama/` (created by the first save). Each listing also lists every file under `/sdcard` newer than a marker made at 15:05.
- **Credits:** 934 → 931 (storyboard update, 3) → **856** (「Create the rest of the video (15 sec)」, 75).

### DRA262610P0356 — download during a scene video update
- **Verdict: NOT FIXED** (chat video card). The video room path is fixed.
- **Steps:** History › Corner Stall Rivalry › 「In the video, change scene 2 only: Leo stands up from his chair」 › Send › storyboard Generate (3) › 「Create the rest of the video (15 sec)」 Generate (75) at 15:25:57 › while 「Generating the updated video clip for scene 2」: (a) the old video card's download icon in the chat, twice; (b) tap the old card › video room › its download icon. After the update finished (15:39:27): the card's download icon once.
- **What happened:**
  - (a) **Chat card download during the update (15:26:45 and 15:27:39):** a spinner, then 「Saved to Gallery」, and each tap wrote the old 90 s video (720 × 1280, 90.35 s, 57.9 MB) to `Mini Drama/`: `Corner_Stall_Rivalry - 1796023629539.mp4` (15:27:09) and `… - 1796023686404.mp4` (15:28:06). The first tap was before the clip job was dispatched (`RefToVideo` 15:26:52) and the second after the charge (856), so both phases of the update save. Expected: 「Your video is still updating. Try again when it's done.」 and nothing saved. This is the bug's original symptom (its QA note: 「the old video card's download icon saved at once」).
  - (b) **Video room download during the update (15:28:52):** the toast 「Your video is still updating. Try again when it's done.」 and **no** new file (listing `s5_p0356_ls_03_after_room_download.txt` still holds only the two files from (a)).
  - **After the update finished:** the card's download showed 「Saved to Gallery」 and wrote `… - 1796024408477.mp4` (57.9 MB, 15:40:08). A normal download still works.
- **Evidence:**
  - `16.9.0.2611271_DRA262610P0356_01_finished_video.png`, `_03_video_offer.png`, `_04_update_running.png`.
  - `_05_download_during_update.png` (spinner after the card's download tap), `_06_toast_during_update.png` (「Saved to Gallery」 during the update).
  - `_07_video_room.png`, `_08_room_toast_during_update.png` (「Your video is still updating…」).
  - `_09_update_done.png`, `_10_download_after_update.png`.
  - Recordings: `recordings/s5_p0356_download_during_update.mp4` (card), `recordings/s5_p0356_room_download_during_update.mp4` (video room).
  - Listings: `s5_p0356_ls_01_before.txt`, `_02_after_download_during_update.txt`, `_03_after_room_download.txt`, `_04_after_download_when_done.txt`. Log: `16.9.0.2611271_DRA262610P0356_log.txt` (turn lines, toast times, md5 / size / time of each saved file).
- **RD note checked:** the root cause names only 「the video room download」, and the fix covers only that path: the video room blocks the download with the expected message, but the download icon on the chat's video card (the place the bug's QA note and screenshot name) still saves the old video during the update.
- **Side effects:** none seen in the video room (the toast is on two lines, legible, over the scene strip; Back returns to the chat and the update continued). Normal download after the update works.

### Other observations
- **Captions failed on both videos.** 「Captions couldn't be added. Try again」 under the S1 video (resumed 15:07; the log shows the clip uploads for transcription failing, `[STT] … upload failed` / `poll status failed`) and again under the updated video at 15:39. 「Try again」 was not tapped. Network was fine at the time (ping 20–30 ms). A recheck candidate, not filed.
- **First update message failed:** at 15:11:53 the turn ended `final_state=block`, `HTTP request to cc team gateway failed: Could not establish connection`, and the chat showed 「Something went wrong on my end. Let's try that again.」. Sending the same text again at 15:15 worked. Transient; not filed.
- **The scene update offers the storyboard first:** 「Script updated! Regenerate the storyboard to match?」 (3 credits), then 「Create the rest of the video (15 sec)」 (75), not the 「Create the full episode」 card named in the bug's steps.
- **Driver:** the shared live logcat stopped writing at 15:20 although `logcat status` said running; this segment kept its own capture in `logs/s5-own/` (it holds member tokens, so do not excerpt it). `pull-logs s5` → `logs/s5-20261130-154028/`.

### State left
- The app is in the AI Mini Drama chat 「Corner Stall Rivalry」 (updated video done, nothing running), English, Stage, PDRA Pro, **856 credits**.
- **New on the phone:** three videos in `Movies/cyberlink/PowerDirector/Mini Drama/` (two saved during the update, one after).
- No settings changed (`stay_on_while_plugged_in` was already 2).

## S6 Cinematic Reel Creator

- **Start (15:43):** from the AI Mini Drama chat, Back twice (an 「AI Mini Drama」 promo dialog closed with Back) to the Launcher. First entry showed the 「What is Cinematic Reel Creator?」 tutorial; closed with X. No credits spent (856 throughout); no photo picked, Generate never pressed.
- **Language route:** per-app locale (`launch --lang ar|fa|iw|da|en`, i.e. `cmd locale set-app-locales`, Android 17). The system language stayed 中文(繁體) (`persist.sys.locale` zh-Hant-TW) the whole time. Template order on this build: Horror Movie, Micro Cinema, One-Take Shot / Hurtigt Klip (Danish order: Gyserfilm, Mikrobiograf, Hurtigt Klip).

### DRA262611P0289 — 「?」 in Add Media opened from a template
- **Verdict: FIXED**
- **Steps:** Launcher 「Cinematic Reel Creator」 › swipe to 「Micro Cinema」 › 「Import a photo」 › Add Media header 「?」 › 「Got it」; then the same from 「One-Take Shot」.
- **What happened:** Add Media's header is ‹, 「Add Media」, 「?」 (`btn_cine_story_photo_tips`, 813,122) and the camera (`btn_camera`, 914,89), so the 「?」 sits directly left of the camera. Tapping it opens the photo tips sheet over Add Media: 「For best results with the **Micro Cinema** template…」 (Mid-Distance Framing, Rich Visual Details / Flat Composition, Visible Text or Logos, Extreme Close-up). 「Got it」 returns to Add Media. From One-Take Shot the 「?」 opens One-Take Shot's own tips (Mid-Distance Framing, **Layered Depth**…).
- **Evidence:** `16.9.0.2611271_DRA262611P0289_01_micro_cinema_card.png`, `_02_add_media_header_question.png`, `_03_micro_cinema_tips.png`, `_04_one_take_shot_tips.png`.
- **RD note checked:** the template's tips are passed to Add Media and the 「?」 left of the camera opens `CineStoryPhotoTipsSheetFragment` with that template's content: confirmed for two templates.
- **Side effects:** none seen (places checked: Add Media header spacing and the camera button, Photo tab / album row behind the sheet, 「Got it」 back to Add Media, Back to the same template card).

### DRA262611P0317 — photo tips headings in Arabic, Persian, Hebrew
- **Verdict: FIXED**
- **Steps:** per app language ar, fa, he › Launcher Cinematic Reel entry (「منشئ الريلز」 / 「کلیپ‌ساز سینمایی」 / 「יוצר רילסים קולנועיים」) › 「View photo tips」 on the first card (Horror Movie).
- **What happened:** in all three, the Recommendation and Avoid words (「توصية」/「تجنّب」, 「پیشنهاد」/「اجتناب کنید」, 「המלצה」/「הימנע」) are drawn directly right of their coloured bars at the left (bar x 68–74, word starts at ~x 95), no longer at the right edge. The intro is left-aligned too (gravity left), its RTL text wrapping normally. The picture rows and Avoid row unchanged (from the left).
- **Evidence:** `16.9.0.2611271_DRA262611P0317_01_ar_sheet.png`, `_02_fa_sheet.png`, `_03_he_sheet.png` (each with a `.txt` of the visible strings).
- **RD note checked:** gravity="left" on the intro and both headings (the app stays LTR-only): matches what is drawn.
- **Side effects:** none seen (places checked: intro wrapping and punctuation in each language, heading colours and sizes, captions under the pictures, 「Got it」 button text). The card name/description left alignment named as context in the bug is unchanged (LTR app).

### DRA262611P0318 — Danish caption 「Bevægelsesfornemmelse」
- **Verdict: FIXED**
- **Steps:** app language da › Launcher 「Filmiske reels」 › swipe to 「Hurtigt Klip」 › 「Vis fototips」 › first Anbefaling caption.
- **What happened:** 「Bevægelsesfornemmelse」 is drawn whole on one line (`tv_photo_tip_name` 68,1319,388,46: one line high, like its neighbours), slightly smaller than 「Rige Visuelle Detaljer」 beside it and still clearly legible; no lone 「e」. Note: this phone (Samsung SM-A5560) gives the caption 388 px, narrower than the 397 px box on the Sony where the bug was found, so the word would wrap here without the shrink.
- **Evidence:** `16.9.0.2611271_DRA262611P0318_01_hurtigt_klip_card.png`, `_02_da_fast_cut_sheet.png`, `_03_caption_zoom.png` (2× crop of the caption row), `_04_da_avoid_scrolled.png`, `_05_da_other_template.png`.
- **RD note checked:** shrink only when an unbreakable word is wider than the caption: Hurtigt Klip's other captions keep the normal size, and on 「Mikrobiograf」 the multi-word 「Indramning på mellemlang afstand」 wraps between words on two lines at the normal size (not shrunk), as the note says.
- **Side effects:** none seen (places checked: the other Hurtigt Klip captions incl. the Avoid row scrolled to 「Ekstremt nærbillede」, the Mikrobiograf sheet in Danish).

### Other observations
- None new. No crash or error line in `logs/s6-20261130-154913/` for these screens.

### State left / settings restored
- App per-app locale set back to **en** (`get-app-locales` → [en]); Launcher English (`screenshots/s6_launcher_english_restored.png`). Phone system language unchanged: zh-Hant-TW.
- The app is on the Launcher, Stage, PDRA Pro, **856 credits** (nothing spent in S6).
- Logs: `pull-logs s6` → `logs/s6-20261130-154913/`; the live logcat capture is **stopped**.

## QA Report

Filed **QR261130-0049** (https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261130-0049) on 2026-11-30 16:49:
OK 23, Fail 1 (DRA262610P0356). Evidence uploaded to each eBug before Create (64 files, `upload-bugs.log`); the QR
read back field for field; on the TR the 23 OK bugs are Close and P0356 is Fail, all 24 verified
(`qr-receipt.json`). Operation System left unticked (the form lists Android 11–15; the phone is Android 17).

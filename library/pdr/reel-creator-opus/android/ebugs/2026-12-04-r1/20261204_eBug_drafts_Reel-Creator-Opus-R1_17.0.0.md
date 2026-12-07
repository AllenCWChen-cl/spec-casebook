# Reel Creator — Opus5.5 templates (Android) — eBug drafts, round R1, PDR-A 17.0.0 build 2612041

**Source:** pdr-spec-agent-v2 run `library/pdr/reel-creator-opus/android/runs/2026-12-04-r1-full/` — round R1 (first full run of the approved v1 table, MUI aside: 112 rows), 2026-12-04 16:31 → 19:09 (UTC+8) on Samsung SM-A5560 / adb R5CXA1FBTFJ, Android 17, build 17.0.0 (2612041, adb install from TR261204-0027), Stage server, account qaapp.pdra@gmail.com (Pro; credits 89 at the end, nothing charged by the run: Generate never started). Tally: see `runs/2026-12-04-r1-full/report.md`.

**Status:** drafts only, nothing filed. Filing waits for the reviewer's decisions, the account and the TR (TR261204-0027, build 2612041: confirm before filing).

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log excerpt on a failure-related entry, no video). Entries to file come first; the ISS-ID, not the number, identifies an entry. The pool was searched (PowerDirector Mobile for Android, 「Reel Creator」, 「An error has occurred」, 「My Cloud」, 「gettyimages」, 「Media Picker」, 17.0.0): no ticket on this feature or build yet (`dedupe.txt`).

**What is drafted:** 10 entries. Seven defects for RD or PM (ISS-RCO-01 – 07) and three open questions filed to PM (ISS-RCO-08 Q-19, ISS-RCO-09 Q-21, ISS-RCO-10 Q-11). ISS-RCO-01 (Generate always fails) blocked 42 of the run's rows: every generation, task, result, performance and too-few-credits row is Blocked until it is fixed.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-RCO-01 — 「Generate」 always shows 「An error has occurred」 and starts no reel, from every entry  ·  Class: Functional  ·  Severity: S1  ·  Owner: RD

**Report step:** TC-055, TC-057, TC-088, TC-092, TC-095, TC-098 (also TC-084)  ·  **Reproduce:** 12/12  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** One cause for six failed rows (the Launcher entry TC-055 / TC-057, AI Magic TC-088, editor Global › AI Magic TC-092, Photo toolbar TC-095, PIP Photo toolbar TC-098) and the confirmation in R1-f (TC-084, 19:08): 12 taps between 18:26 and 19:08, two after a force-stop and relaunch, network fine (ping 0 % loss). Each tap: a spinner for about 1 s, the toast 「An error has occurred」, the preview page stays, no task in Recent Task (「No videos yet. Choose a template to create!」), nothing charged (totalRemain=89 before and after). Right before every toast CreditSystemManager logs `checkFeatureCredit … getCreditSystemFeatureListByFeature … JsonSyntaxException: Expected BEGIN_OBJECT but was STRING`, although the feature list it logs a moment later carries CreativeReel genvideo_60_sec_anthropic_claudeopus5.5 credit=70 (and 120 s = 90), matching the 「Generate ◆70」 label. The same exception is logged at every launch since R1-a, so the per-feature credit lookup may be what fails (app parsing or the Stage server's answer). A 50-credit Google Play test pack was bought in R1-c (39 → 89) to rule out the balance; it changed nothing. 42 rows stay Blocked behind this (generation, Recent Task, completion notice, result page, Send Feedback, five timed generations, too few credits and the purchase from the credit page). Severity S1: the feature cannot make a single reel.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Generate always shows 「An error has occurred」 and starts no reel
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Tap 「Video」
6. Tap four 5-second clips
7. Tap 「Photo」
8. Tap six photos
9. Tap 「Next」
10. Tap 「Generate」

Result:
Every Generate tap shows the toast 「An error has occurred」; no task is created and nothing is charged.
摘要：每次點 Generate 都跳出「An error has occurred」，不會建立任務，也不扣點。
{17.0.0_rco01_generate_error_launcher.jpg} {17.0.0_rco01_generate_error_ai_magic.jpg}
{17.0.0_rco01_generate_error_log.txt}

Expect Result:
Generate with enough credits opens Recent Task at once with the new task 「Processing...」, with no toast.
摘要：點數足夠時點 Generate 應直接進 Recent Task 並顯示新任務，不跳 toast。
Spec string: 「Generate 後直接進這頁，不跳 toast」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Main Flow · 2-10 Photos board (Generate opens Recent Task directly, no toast) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38244
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/01_ISS-RCO-01/`

---

## 2. ISS-RCO-02 — The Launcher shortcut and the AI Magic card still read 「Cinematic Reel Creator」, with no 「NEW」 badge  ·  Class: UI  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-001, TC-086  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Checked before drafting (brief): the build's own string for the tool is already the new name: APK string resources `menu_cine_story` and `main_title_page_4` read 「Reel Creator」 (zh-rTW 「AI 電影感運鏡」), and the APK holds no 「Cinematic Reel Creator」 string at all. The editor entries, which use the app's strings, already read 「Reel Creator」 (Global › AI Magic sheet, Photo / PIP Photo toolbars, TC-090 – TC-097). So the Launcher shortcut tile (page 1, old icon, no badge) and the AI Magic tab's AI Creation card come from the CMS (shortcut tiles are CMS-driven, KP-012; the zh-Hant tile reads 「AI電影感運鏡」 without the APK's space). Owner PM because the fix is the CMS entry (name, icon, NEW badge), not app code; the reviewer may move it to RD if RD owns that CMS. Both entries open the new Reel Creator correctly (Demo at first entry, then the Home). Stage CMS only; Production not checked.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Launcher/AI Magic: Reel Creator shortcut and card still read 「Cinematic Reel Creator」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Check the shortcut grid on the Launcher
3. Tap 「AI Magic」
4. Check the cards under 「AI Creation」

Result:
The Launcher shortcut and the AI Magic card read 「Cinematic Reel Creator」, with the old icon and no NEW badge.
摘要：首頁捷徑與 AI Magic 卡片仍顯示「Cinematic Reel Creator」，舊圖示且沒有 NEW 標籤。
{17.0.0_rco02_launcher_old_name.jpg} {17.0.0_rco02_ai_magic_old_name.jpg}

Expect Result:
Both read 「Reel Creator」 with the Reel Creator icon, and the Launcher shortcut carries a 「NEW」 badge.
摘要：兩處都應顯示「Reel Creator」與新圖示，首頁捷徑並加上「NEW」標籤。
Spec string: 「Reel Creator」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Entry Points board (Launcher shortcut 「Reel Creator」 with NEW; AI Creation card 「同 Launcher」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37789
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/02_ISS-RCO-02/`

---

## 3. ISS-RCO-03 — A template description cut at two lines shows 「…」 but no 「More」, so it cannot be read in full  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-018 (TC-019, TC-020, TC-129 Blocked behind it)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** 「Paper Play」 (Trending 1): full text 「Turn your photos into a warm paper collage with cutouts and stamp-style frames.」 shows as two lines ending 「stamp-style…」, with no 「More」 on screen or in the page source; a tap on the cut text pauses the video like a tap on the video, and nothing expands it. A two-line description (「Color Rush」) shows in full with no 「More」, as the Design says. Design changelog 1124 added the collapse.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Long template description is cut with 「…」 but has no 「More」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Check the description under the template name

Result:
The description is cut at the end of line 2 with 「…」 and no 「More」, and nothing expands it.
摘要：說明在第二行結尾以「…」截斷，沒有「More」，也無法展開。
{17.0.0_rco03_description_no_more.jpg}

Expect Result:
A description over two lines ends line 2 with 「… More」, and 「More」 shows the full description.
摘要：超過兩行的說明應在第二行結尾顯示「… More」，點 More 顯示完整說明。
Spec string: 「… More」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Template Preview board (說明超過兩行 · 收合 with 「… More」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-36606
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/03_ISS-RCO-03/`

---

## 4. ISS-RCO-04 — Add Media shows no bottom panel, counter or 「Next」 until the first file is picked  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-024 (part)  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** On every photos & videos template (20 surveyed in R1-b) Add Media opens with no bottom panel: no 「Select photos & videos」 line in a panel, no 「0/40 files · Video 00:00 / 05:00」 and no 「Next」. The panel appears with the first pick (「1/40 files · Video 00:00 / 05:00」 and 「Next」). The Design's 0/20 frame draws the panel with its title and the zero counter, so the user sees the limits (40 files, 05:00 of video) before picking. TC-025's step 1 (Next at 0 picks) could not be done for this reason.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media has no panel or counter until a file is picked
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Check the bottom of Add Media

Result:
With nothing picked there is no bottom panel: no 「Select photos & videos」, no file and video counter, no Next.
摘要：未選素材時下方沒有面板：沒有「Select photos & videos」、檔案與影片計數，也沒有 Next。
{17.0.0_rco04_no_panel_at_0.jpg}

Expect Result:
The panel shows 「Select photos & videos」 and 「0/40 files · Video 00:00 / 05:00」 before any pick.
摘要：未選素材時就應顯示面板標題，以及檔案與影片計數。
Spec string: 「Select photos & videos」
Spec string: 「0/20 files · Video 00:00 / 01:00」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Add Media board (Photos & Videos · 0/20: panel title and zero counter) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37201
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/04_ISS-RCO-04/`

---

## 5. ISS-RCO-05 — Add Media has no 「Recents」 / 「My Cloud」 sources, only the album dropdown 「All」  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-024 (part), TC-042  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** The only device source is the existing album dropdown 「All ▾」 (Downloaded, All 278, AI Video Anime, Camera, Download, Edit by Chat, Image to Image, Image to Video … Video Enhance); `scrollto` through the list finds no 「My Cloud」, and there is no Recents / My Cloud row anywhere on Add Media. Both specs agree: Design 「來源 Recents ＋ My Cloud」, PM 「保留 Recents + My Cloud」. The camera button, the sort sheet and the album list themselves work (TC-042 steps 1–6 pass). My Cloud on iOS may need the corporate Wi-Fi (KP-034), but here the source is not offered at all.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Add Media has no Recents or My Cloud source, only an album dropdown
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Tap 「All」 under the type row
6. Check the sources

Result:
Add Media offers only the album dropdown 「All」; there is no 「Recents」 or 「My Cloud」 source anywhere.
摘要：Add Media 只有相簿下拉「All」，沒有「Recents」或「My Cloud」來源。
{17.0.0_rco05_album_dropdown.jpg} {17.0.0_rco05_album_list_no_my_cloud.jpg}

Expect Result:
The sources are 「Recents」 and 「My Cloud」, and My Cloud lists the user's cloud photos and videos.
摘要：來源應為「Recents」與「My Cloud」，My Cloud 列出雲端的照片與影片。
Spec string: 「來源 Recents ＋ My Cloud」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Add Media board (sources Recents and My Cloud) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37201
Spec Link: Reel Creator PM spec, Add Media board (keep Recents + My Cloud, stock off) -
https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/05_ISS-RCO-05/`

---

## 6. ISS-RCO-06 — Add Media's Video and Photo tabs show the 「gettyimages | iStock」 and 「Premium」 stock sources  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-024 (part); seen in TC-025, TC-027, TC-038  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** On 「All」 no stock source shows; on 「Video」 and 「Photo」 the source row adds 「gettyimages | iStock」 and 「Premium」 (pickerGetty / pickerGettyPro in thirdPartyMediaTabsArea). The PM turns stock off for this feature (「關閉 Getty / iStock 等 stock」); the Design's note brings stock in only when the type row is on 「All」, and its photos & videos phones on 「All」 draw only Recents and My Cloud. Either way stock on 「Video」 / 「Photo」 is against both specs, so it is filed as a visible defect; whether stock belongs on 「All」 is open question Q-10 (the table assumes no stock source at all, PM). Not tapped: Getty files were not picked.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Add Media Video and Photo tabs show gettyimages | iStock and Premium
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Tap 「Video」
6. Tap 「Photo」
7. Check the source row

Result:
On the Video and Photo tabs the source row shows 「gettyimages | iStock」 and 「Premium」.
摘要：在 Video 與 Photo 分頁，來源列出現「gettyimages | iStock」與「Premium」。
{17.0.0_rco06_stock_on_photo_tab.jpg} {17.0.0_rco06_stock_on_video_tab.jpg}

Expect Result:
No stock source is offered on a photos & videos template; the sources are Recents and My Cloud only.
摘要：照片＋影片範本不提供 stock 來源，只有 Recents 與 My Cloud。
Spec string: 「保留 Recents + My Cloud；關閉 Getty / iStock 等 stock」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator PM spec, Add Media board (keep Recents + My Cloud, Getty / iStock stock off) -
https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2
Spec Link: Reel Creator Design spec, Add Media board (stock sources only when the type row is on All) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37201
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/06_ISS-RCO-06/`

---

## 7. ISS-RCO-07 — At 40/40 the preview page removes the ＋ cell instead of showing it faded with the full-limit toast  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-048  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Paper Play with 40 files (photos added through ＋ from 10 to 40): 「40/40」, 40 items in 8 rows of 5 and no ＋ cell anywhere (grid scrolled top to bottom; not in the page source). So the Design's faded ＋ and its toast 「You can add up to 40 files for this template.」 cannot be reached. Deleting one item brings the ＋ cell back as the first cell, and it opens Add Media (steps 3–4 pass). The Add Media full-limit toast itself works (TC-031).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview page hides the ＋ cell at the file limit instead of fading it
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Tap 40 photos
6. Tap 「Next」
7. Check the first cell of 「Your media」

Result:
At 40/40 the ＋ cell is gone from 「Your media」, so there is nothing to tap and no full-limit toast.
摘要：40/40 時「Your media」的 ＋ 格消失，無法點擊，也看不到已達上限的 toast。
{17.0.0_rco07_full_no_plus_cell.jpg}

Expect Result:
At 40/40 the ＋ cell stays at 30% opacity; tapping it shows the full-limit toast and Add Media stays closed.
摘要：40/40 時 ＋ 格應以 30% 透明度保留，點擊跳出上限 toast，不開啟 Add Media。
Spec string: 「＋ 格 disable（30% 透明度），刪掉任一個後恢復」
Spec string: 「You can add up to 40 files for this template.」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Preview board (達到上限: ＋ cell disabled at 30% opacity, toast as Add Media) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-42078
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/07_ISS-RCO-07/`

---

## 8. ISS-RCO-08 — Photos & videos templates need at least 10 files; the PM board sets the minimum at 1  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-025, TC-029, TC-046, TC-047  ·  **Reproduce:** 4/4  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Open question Q-19 filed to PM (Jira TBD, PM §4 TBD). Every photos & videos template on Stage (20) needs 10 files: 「Next」 below 10 looks dimmed and answers 「At least 10 files are required.」 (TC-025, one clip; TC-029, three photos); on the preview page deleting below 10 turns the counter red, shows the same toast and disables 「Generate」 (TC-046, TC-047). The PM board writes 「最少 1 個素材」 and proposes 「At least 1 photo or video is required.」; the Design draws no below-minimum state for photos & videos. With 10 files (photos only, videos only, or mixed) the preview opens and 「Generate」 is enabled (Q-26). The below-minimum behaviour itself follows the Design (Q-9, Q-13, Q-14: determined). If 10 is intended, the spec and the table follow it at the next draft; the proposal below is PM's own board.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UX] Reel Creator: Photos & videos templates need 10 files, the PM spec says 1
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Tap 「Video」
6. Tap a 5-second clip
7. Tap 「Next」

Result:
Next with one clip shows 「At least 10 files are required.」 and stays; the preview needs 10 files.
摘要：只選一段影片點 Next 會跳 toast，要求至少 10 個檔案。
{17.0.0_rco08_one_file_next_dimmed.jpg} {17.0.0_rco08_toast_10_files.jpg}

Expect Result:
Proposal: a photos & videos template goes on from 1 file, as the PM board sets (PM to confirm).
摘要：建議依 PM 規格，照片＋影片範本選 1 個檔案即可繼續（請 PM 確認）。
Spec string: 「最少 1 個素材」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator PM spec, Add Media board (photos + videos: 最少 1 個素材) -
https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/08_ISS-RCO-08/`

---

## 9. ISS-RCO-09 — Photo and PIP Photo toolbars show Reel Creator as a first-layer button, not under 「Effects」 as the toolbar sheet places it  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-093, TC-096  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Open question Q-21 filed to PM. The toolbar sheet (tab 「2026/11 Auto Reframe」) lists the tool under Photo Toolbar › Effects and PIP Photo Toolbar › Effects (7/E). On 2612041, with the main-track photo (TC-093) or the overlay photo (TC-096) selected, 「Effects」 opens Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects only, and 「Reel Creator」 is a first-layer button between 「Split」 and 「Duration」 (KP-110, disputed). The rest of Q-21 is determined: the entries are renamed 「Reel Creator」, open the new Reel Creator Home directly, bring nothing in, and ‹ returns to the unchanged editor (TC-090 – TC-097). **Same question as Cinematic Reel Recommendation ISS-CRA-08** (batch 2026-12-01-r4, drafted on 16.9.0, not filed; DRA262611P0341 cancelled for its AI Remove part only): file one of the two, not both.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UX] Timeline (Photo/PIP Photo): Reel Creator is on the first layer, not under Effects
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project with a photo on the main track and a photo on an overlay track
3. Tap the photo on the main track
4. Tap 「Effects」 on the toolbar
5. Close the Effects menu
6. Tap the photo on the overlay track
7. Tap 「Effects」 on the toolbar

Result:
Effects has no Reel Creator on either photo toolbar; it is a first-layer button after Split.
摘要：兩種相片工具列的 Effects 都沒有 Reel Creator，它在第一層 Split 之後。
{17.0.0_rco09_photo_toolbar_first_layer.jpg} {17.0.0_rco09_photo_effects_menu.jpg} {17.0.0_rco09_pip_toolbar_first_layer.jpg} {17.0.0_rco09_pip_effects_menu.jpg}

Expect Result:
Proposal: Reel Creator sits under Effects on both photo toolbars, as the toolbar sheet lists (PM to confirm).
摘要：建議依工具列表格放在兩種相片工具列的 Effects 底下（請 PM 確認）。

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Photo Toolbar and PIP Photo Toolbar, Effects column (7/E) -
https://docs.google.com/spreadsheets/d/1OvToKsZ6tTkROzuznVnVfUfU3oRCY8SQHrMk0xGuIes/edit?gid=366131507#gid=366131507
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/09_ISS-RCO-09/`

---

## 10. ISS-RCO-10 — The spec does not say which files are 「Unsupported」; no file on the phone gets the mask  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-038 (Pass as recorded; Q-11 not settled by the run)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Open question Q-11 filed to PM (no failing row: the question list requires it, `ebugs.md` step 1). The Design marks the conditions ⚠️ TBD (a video too short, too long, ≥4K) and the PM lists them only as possibilities, and the two specs word the mask differently (Design 「Unsupported File Format」, PM 「Unsupported format」). On 2612041 none of the candidates gets a mask: a 4K 30 fps and a 4K 60 fps 5-s clip, a 1-s and a 0.5-s clip, a 9000 × 6000 photo and a HEIC photo are all selected normally; the 30-min clip is only refused by the video total. Whether these files then generate could not be checked (ISS-RCO-01). The proposal follows the Design's own list and wording.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Unsupported-file conditions undefined; 4K and very short clips are accepted
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Tap 「Use」
5. Tap 「Video」
6. Tap a 4K 60 fps 5-second clip
7. Tap a 0.5-second clip
8. Check the thumbnails

Result:
No file gets the 「Unsupported File Format」 mask; 4K 30/60 fps, 0.5-s, 9000 × 6000 and HEIC files are all accepted.
摘要：沒有任何檔案顯示「Unsupported File Format」，4K、0.5 秒、超大與 HEIC 檔都能選。
{17.0.0_rco10_4k_clips_selected.jpg}

Expect Result:
Proposal: the spec lists unsupported files (e.g. ≥4K, too short), masked 「Unsupported File Format」 (PM to confirm).
摘要：建議規格列出不支援的檔案條件，並顯示「Unsupported File Format」（請 PM 確認）。
Spec string: 「Unsupported File Format」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Add Media board (unsupported file: mask, cannot be selected, conditions TBD) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37201
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0_images/10_ISS-RCO-10/`

---

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| 42 Blocked rows (TC-019, TC-020, TC-129 upstream of TC-018; TC-058 – TC-070, TC-072 – TC-083, TC-085, TC-137 – TC-139, TC-089, TC-084, TC-064, TC-065, TC-066, TC-136 behind ISS-RCO-01) | Not tested | Blocked `defect`: retest once Generate works (`run-log.ts retest`). TC-064: the balance stayed 89, above the price 70; not spent down while Generate fails. |
| TC-039, TC-043, TC-052, TC-053, TC-054, TC-135 | No template with other limits, with Aspect Ratio, or without Language | Blocked `test-data`: every one of the 20 photos & videos templates on Stage is 40 files / 05:00 with Language only (CMS data, Q-4 / Q-16). Not a defect of the app; listed for PM in report.md. |
| TC-071 | Moderation refusal | Blocked by policy: no moderation fixture. |
| O-1 | Mute icon once wrong after a swipe | Seen once, right on the repeat. Recheck before filing. |
| O-2 | Credit pill stays 「--」 after an offline launch until relaunch | Close to KP-067; no spec states a refresh. For the reviewer. |
| O-3 | Black frame for ~0.5 s on the very first template opened | First open only; later opens clean (TC-013 Pass). For the reviewer. |
| O-4 | 0.5-s clip tagged 「00:01」 adds nothing to the video total | Q-27 determined from it (total counts real length, tags round up); for the reviewer, no spec rule broken. |
| O-5 | Tabs reopen scrolled to the top | Harmless; recipes only. |
| O-6 | Preview ✕ tap target 31 × 26 px | For the design check (not run yet). |
| O-7 | zh-Hant leaves several Reel Creator strings English | MUI phase (not part of a full run). |

## Reconciliation against the report

112 rows: 52 Pass, 18 Fail (12 `defect`, 6 `question`), 42 Blocked (35 defect, 7 test-data); 7 observations. 10 entries; the run counts failed cases and this file defects, so the numbers differ by design.

### Delta

| Change | Cases | Running total |
|---|---|---|
| Start: failed cases | 18 | 18 |
| Merge: one Generate cause | TC-055, TC-057, TC-088, TC-092, TC-095, TC-098 → ISS-RCO-01 | 13 |
| Merge: old name on two entries | TC-001, TC-086 → ISS-RCO-02 | 12 |
| Split: TC-024 holds three defects | TC-024 → ISS-RCO-04, ISS-RCO-05, ISS-RCO-06 | 14 |
| Fold: TC-042 into the sources defect | TC-042 → ISS-RCO-05 | 13 |
| Merge: one open question Q-19 | TC-025, TC-029, TC-046, TC-047 → ISS-RCO-08 | 10 |
| Merge: one open question Q-21 | TC-093, TC-096 → ISS-RCO-09 | 9 |
| Add: open question with no failing row | Q-11 → ISS-RCO-10 | 10 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | 2. ISS-RCO-02 |
| TC-018 | Fail | defect | 3. ISS-RCO-03 |
| TC-024 | Fail | defect | 4. ISS-RCO-04, 5. ISS-RCO-05, 6. ISS-RCO-06 |
| TC-025 | Fail | question | 8. ISS-RCO-08 |
| TC-029 | Fail | question | 8. ISS-RCO-08 |
| TC-042 | Fail | defect | 5. ISS-RCO-05 |
| TC-046 | Fail | question | 8. ISS-RCO-08 |
| TC-047 | Fail | question | 8. ISS-RCO-08 |
| TC-048 | Fail | defect | 7. ISS-RCO-07 |
| TC-055 | Fail | defect | 1. ISS-RCO-01 |
| TC-057 | Fail | defect | 1. ISS-RCO-01 |
| TC-086 | Fail | defect | 2. ISS-RCO-02 |
| TC-088 | Fail | defect | 1. ISS-RCO-01 |
| TC-092 | Fail | defect | 1. ISS-RCO-01 |
| TC-093 | Fail | question | 9. ISS-RCO-09 |
| TC-095 | Fail | defect | 1. ISS-RCO-01 |
| TC-096 | Fail | question | 9. ISS-RCO-09 |
| TC-098 | Fail | defect | 1. ISS-RCO-01 |
| Q-11 (TC-038) | open question | — | 10. ISS-RCO-10 |
| O-1 | observation | — | not raised |
| O-2 | observation | — | not raised |
| O-3 | observation | — | not raised |
| O-4 | observation | — | not raised |
| O-5 | observation | — | not raised |
| O-6 | observation | — | not raised |
| O-7 | observation | — | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 3, 4, 5, 6, 7 |
| PM | 2, 8, 9, 10 |

### Filing order

**1**, **5**, **4**, **6**, **7**, **3**, **2**, **8**, **9**, **10**. Nothing is filed until the review page's decisions come back.

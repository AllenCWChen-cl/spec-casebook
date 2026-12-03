# Cinematic Reel Creator — Photo Tips (Android) — eBug drafts, design check, PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 design check run `library/pdr/cinematic-reel-recommendation/android/runs/2026-11-30-design-2/` (`design/ebug-findings.md`, `design/findings.json`), captured 2026-11-30 16:53 → 17:08 (UTC+8) on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, adb R5CTB22S05Y, build 16.9.0 (2611251) re-signed debuggable copy, Stage server, test account cltqauiap2. The earlier run 2026-11-30-design was discarded and is not used. Each image is the run's comparison sheet: Figma on the left, the app on the right, the problem area boxed in red.

**Status:** nothing filed, uploaded or commented. Target: TR261125-0064 (16.9.0.2611251, template Generic v16.9), Creator ETHAN_HSU, method API — confirm on the review page.

Rules: figma `conformance.md` §5, spec-agent-v2 `ebugs.md` and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and a boxed image on every entry, no video). Design-check findings are `[AIAgent][UI]`, owner RD; two reviewer questions about controls the Design draws and the app lacks are filed to PM for a decision as `[AIAgent][UX]` with a proposal (AGENTS.md 2026-11-11 and 2026-11-27). None is failure-related (layout, copy and missing controls), so no log excerpt is attached. The six screens reached only by the Design's arrows (240:6516, 110:15624, 107:2675, 111:24942, 111:24460; 361:16292 has no finding) are reached in the Repro steps from the app's start, as the run did.

**What is drafted:** 12 entries from the user's 14 ticked findings (「file everything」, 2026-11-30): the template card's size and its text-area gap are one problem (merged), the task card layout on 3 screens is one problem (merged by the check), and the Add Media 「?」 is left off (the same-OS ticket DRA262611P0289 settled it; `dedupe.txt`).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-CRA-13 — The template card button reads 「Import a photo」, not 「Import a Photo」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 107:2500 copy (TC-081)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 3. Text RD: the Design (107:2500, and the PM spec R-005 「Import a Photo」) states the string and the app shows another (AGENTS.md 2026-11-11, text rule). Builder and reviewer both called it a bug; the iOS app writes 「Import a Photo」. The same dimmed label on the card behind the photo tips sheet (1106:5162) was judged once here, not filed twice.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Template card button reads 「Import a photo」, not 「Import a Photo」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Check the button at the bottom of the card

Result:
The button on every template card reads 「Import a photo」 with a lower-case 「p」.
摘要：每張範本卡片上的按鈕顯示「Import a photo」，photo 為小寫。
{16.9.0_cra13_import_a_photo.jpg}

Expect Result:
The button reads 「Import a Photo」 in title case, as the Design writes it.
摘要：按鈕應如 Design 顯示「Import a Photo」（P 大寫）。
Spec string: 「Import a Photo」

[AI Recommendation]
Button: Import a Photo

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (template page) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2500
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/01_ISS-CRA-13/`

---

## 2. ISS-CRA-14 — The template card is narrower than drawn, with a shorter preview and empty space above the button  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 107:2500 visual:1 + padding (TC-081)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Findings 4 and 5 merged: one problem. The card keeps about the Design's height but is about 274 pt wide (Design 298 pt; builder measured 279 against 300), so its preview is about 371 pt tall (Design 399–400 pt) and the text area grows by the same amount: the gap between the description and 「Import a photo」 is about 52 pt (Design 29 pt), and the neighbouring cards show about 40 pt at each side (Design about 28 pt). The reviewer's read: the app sizes the card from the screen height rather than its width. The padding finding was builder bug / reviewer ok (title 18 pt under the preview, against 15 pt); the user decided bug. Same on every template card.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Template card is narrower than drawn; preview too short
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Check the card's width, its preview and the space above 「Import a photo」

Result:
Cards are about 274 pt wide (Design 298), preview about 371 pt tall (400), gap above the button about 52 pt (29).
摘要：卡片寬約 274 pt（Design 298），預覽高約 371 pt（400），按鈕上方空白 52 pt（29）。
{16.9.0_cra14_template_card_size.jpg}

Expect Result:
Each card is about 298 pt wide with a 400 pt preview and a 29 pt gap above the button, as the Design draws it.
摘要：每張卡片應如 Design 寬約 298 pt、預覽高 400 pt、按鈕上方間距 29 pt。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (template page) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2500
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/02_ISS-CRA-14/`

---

## 3. ISS-CRA-15 — The tutorial sheet's video is wider than drawn  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 185:13809 visual:r1 (TC-081)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 2 (cosmetic in the check; builder skipped, reviewer bug, user bug). The tutorial was opened from the template page's 「?」 (iv_tutorial). Only the video's size is raised; the sheet's title and subtitle match.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Tutorial sheet video has 24 pt side margins, not 32 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Tap 「?」 at the top right of the template page
5. Check the video in 「What is Cinematic Reel Creator?」

Result:
The tutorial video has about 24 pt side margins and is about 436 pt tall (Design 32 pt and 414 pt).
摘要：教學面板中的影片左右邊距約 24 pt、高約 436 pt（Design 為 32 pt、414 pt）。
{16.9.0_cra15_tutorial_video.jpg}

Expect Result:
The video has 32 pt margins on each side and is about 414 pt tall, as the Design draws it.
摘要：影片應如 Design 左右各留 32 pt、高約 414 pt。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (tutorial sheet) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=185-13809
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/03_ISS-CRA-15/`

---

## 4. ISS-CRA-16 — The photo tips sheet's tiles are 3 pt narrower, so the second column sits left  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1106:5162 position (TC-081)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 1 (minor). Builder bug / reviewer ok: the reviewer read the caption as correctly centred under a tile that is itself narrower (135 pt against 138 pt, same 12 pt gap), so the defect is the tile width, and the second and third columns (「Rich Visual Details」, 「Visible Text or Logos」) start 4–6 pt left. The user decided bug; the entry names the tile width as the cause.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Photo tips tiles are 135 pt wide, not 138 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「View photo tips」 on the card
6. Check the second column of photos and its captions

Result:
The photo tiles are about 135 pt wide (Design 138 pt), so the second column and its captions sit 4–6 pt left.
摘要：拍照建議面板的圖片寬約 135 pt（Design 138 pt），第二欄與其說明因此左移 4–6 pt。
{16.9.0_cra16_tips_tiles.jpg}

Expect Result:
The tiles are 138 pt wide with a 12 pt gap, so each column and caption sits where the Design draws it.
摘要：圖片應寬 138 pt、間距 12 pt，各欄與說明位置與 Design 相同。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (photo tips sheet) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/04_ISS-CRA-16/`

---

## 5. ISS-CRA-17 — The preview's 「Generate」 button is wider than drawn  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 107:2615 visual:r9 (TC-010)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 9 (cosmetic; builder skipped, reviewer bug, user bug). The Design frame shows another template (Soulful Indie Cinema) and 「xx」 credits; only the button's size is raised. The capture was taken with `--anyway` because the bright template preview made the light/dark test read light; the app was in dark mode as the frame.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Preview 「Generate」 button is 327 pt wide, not 293 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Check the 「Generate」 button on the preview

Result:
The 「Generate」 button is about 327 pt wide, 24 pt from each screen edge (Design 293 pt, 43 pt).
摘要：預覽頁「Generate」按鈕寬約 327 pt、距螢幕邊緣 24 pt（Design 為 293 pt、43 pt）。
{16.9.0_cra17_generate_button.jpg}

Expect Result:
The 「Generate」 button is about 293 pt wide, 43 pt from each screen edge, as the Design draws it.
摘要：「Generate」按鈕應如 Design 寬約 293 pt、距兩側邊緣 43 pt。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (preview with Generate) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2615
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/05_ISS-CRA-17/`

---

## 6. ISS-CRA-18 — The task card puts the length on the date line instead of its own line  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 110:15624 visual:r6, 107:2653 visual:r7, 240:6516 visual:r6 (TC-010; 240:6516 and 110:15624 by the Design's arrows)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 8, one problem on 3 screens (problem_key e51158a7): the task list while the task processes (110:15624), after it finished (107:2653) and opened from the template page's history button (240:6516). The Design stacks 「2026/06/06」, the template name and 「00:12」 on three lines; the app shows 「2026/11/30 · 0:08」 above the name. The length format also differs (Design 「00:12」, app 「0:08」); it is named in the Expect as part of the same line. The processing state otherwise matches (「Processing…」 over the thumbnail, progress bar, minutes left).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Task card shows the length on the date line, not on its own line
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Tap 「Generate」 on the preview
8. Tap 「I Agree」 if a notice opens
9. Wait until the task list opens with the task 「Processing…」
10. Check the task card
11. Wait until the task shows 「View」
12. Check the task card
13. Tap ‹ at the top left
14. Tap the history button at the top right of the template page
15. Check the task card

Result:
On all three task list states the card shows 「2026/11/30 · 0:08」 and the name on two lines.
摘要：三種任務清單狀態下，卡片都把日期與長度合為一行「2026/11/30 · 0:08」，只顯示兩行。
{16.9.0_cra18_card_lines_processing.jpg}
{16.9.0_cra18_card_lines_done.jpg}
{16.9.0_cra18_card_lines_history.jpg}

Expect Result:
The card shows the date, the template name and the length (「00:08」) on three lines, as the Design draws it.
摘要：卡片應如 Design 分三行顯示日期、範本名稱與長度（「00:08」）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list, processing) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=110-15624
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list, done) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2653
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list from history) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=240-6516
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/06_ISS-CRA-18/`

---

## 7. ISS-CRA-19 — The task list's storage note and task card sit 16 pt lower than drawn  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 107:2653 visual:r8 (TC-010; same on 110:15624 and 240:6516)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 10 (cosmetic; builder skipped, reviewer bug, user bug). The reviewer measured it on 107:2653 and saw the same offset on 110:15624 and 240:6516 (the check did not link them by problem_key, so all three screens are named here). Not the same problem as ISS-CRA-18 (card layout), so not merged. The note's own text differs too (Design 「1 Year」, app 「1 year」); that was not ticked and is not raised here.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Task list storage note and task card start 16 pt lower than drawn
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Tap 「Generate」 on the preview
8. Tap 「I Agree」 if a notice opens
9. Wait until the task list opens with the task 「Processing…」
10. Check where the storage note starts
11. Wait until the task shows 「View」
12. Check where the storage note starts
13. Tap ‹ at the top left
14. Tap the history button at the top right of the template page
15. Check where the storage note starts

Result:
On all three states the storage note starts at about 118 pt (Design 102 pt) and the task card follows 16 pt lower.
摘要：三種狀態下，雲端儲存說明第一行約在 118 pt（Design 102 pt），任務卡片也隨之下移 16 pt。
{16.9.0_cra19_note_offset_done.jpg}
{16.9.0_cra19_note_offset_processing.jpg}
{16.9.0_cra19_note_offset_history.jpg}

Expect Result:
The note's first line starts at about 102 pt under the same title bar, with the task card below it as drawn.
摘要：說明第一行應如 Design 位於約 102 pt，任務卡片位置隨之相同。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list, done) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2653
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list, processing) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=110-15624
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list from history) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=240-6516
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/07_ISS-CRA-19/`

---

## 8. ISS-CRA-20 — The task list from the history button has no 「Edit another one」 button  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** design check 240:6516 visual:r5 (by the Design's arrows)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 7, a reviewer question filed to PM for a decision (AGENTS.md 2026-11-11: a missing button the Design draws goes to PM with a proposal). The proposal names the button 「Create another one」: on Android the GAI Recent Task button 「Edit another one」 was renamed 「Create another one」 by DRA262606-0227 (16.5.0, VIP request, RD 「new spec」, closed), which is newer than this Design label; AI Storytelling's Recent Task had the button hidden (DRA262602-0172 / -0207, 「No need to show」), so whether this list shows it is PM's call. The Design draws two copies of the task list: 240:6516, reached by the Design's arrows through the history icon, with 「Edit another one」 at the bottom, and 107:2653, reached after a generation, without it; the app shows no button on either. Which entry shows the button is a flow decision, so `[AIAgent][UX]`, BugBelong PM. Proposal follows 240:6516. Related: the Design's 「Create another one」 on Analyzing & Generating returns to the template page (R-023).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Cinematic Reel Creator: Task list from the history button has no 「Edit another one」 button
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Tap the history button at the top right of the template page
5. Check the bottom of the task list

Result:
The task list opened from the history button has no 「Edit another one」 button at the bottom.
摘要：從歷史紀錄按鈕開啟的任務清單底部沒有「Edit another one」按鈕。
{16.9.0_cra20_no_edit_another_one.jpg}

Expect Result:
Proposal: The task list from the history button shows 「Create another one」, back to the template page (PM to confirm).
摘要：建議：從歷史紀錄開啟的任務清單底部顯示「Create another one」，點擊回到範本頁（請 PM 確認）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list from history, with 「Edit another one」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=240-6516
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (task list after generation, without it) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2653
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/08_ISS-CRA-20/`

---

## 9. ISS-CRA-21 — 「Share to」 has no Shorts button although YouTube is installed  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 107:2675 visual:r10 (by the Design's arrows)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 11. The reviewer asked whether the Android list depends on the installed apps or should match the Design. Closed same-OS tickets answer it: DRA262607-0155 (16.5.5, RD, ALLENCW_CHEN 2026-07-23; fixed in 2607241, 「Add more button and revise the order of list」) requires More, Shorts, IG Reels and FB Reels 「when the apps are installed」, and DRA262607-0156 syncs the order with PDR-I. The SM-A5360 has YouTube and Facebook installed and no Instagram or TikTok (`adb shell pm list packages`, 2026-11-30), so TikTok, IG Reels and Instagram are absent as expected; Shorts, which P0155 requires with YouTube installed, is missing: a closed ticket whose bug is back (overlay rule 7), so filed to RD as `[UI]` rather than as a PM question. The app also shows 「Facebook」 where P0155 named 「FB Reels」 and the Design draws no Facebook: left for RD to judge with this ticket. The panel hugging its three items follows DRA262607-0073's relayout; not raised.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: 「Share to」 has no Shorts button although YouTube is installed
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Tap 「Generate」 on the preview
8. Tap 「I Agree」 if a notice opens
9. Wait until the task shows 「View」 in the task list
10. Tap 「View」
11. Check 「Share to」 on the result page

Result:
With YouTube and Facebook installed, 「Share to」 shows only YouTube, Facebook and More, with no Shorts button.
摘要：已裝 YouTube 與 Facebook，「Share to」卻沒有 Shorts 按鈕。
{16.9.0_cra21_share_to.jpg}

Expect Result:
With YouTube installed, 「Share to」 shows Shorts before YouTube, as the Design draws it.
摘要：已安裝 YouTube 時，「Share to」應如 Design 在 YouTube 前顯示 Shorts。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (result page) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2675
Related: DRA262607-0155 (closed, 16.5.5): Shorts, IG Reels, FB Reels and More missing when the apps are installed; fixed in 2607241.
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/09_ISS-CRA-21/`

---

## 10. ISS-CRA-22 — Add Text from the result page shows a black preview, not the reel  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 111:24942 visual:r11 (by the Design's arrows)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 12, a reviewer question (does the clip fail to draw when Add Text opens from the result page, or is the playhead on a black frame?) filed to RD as a visible defect: RD can tell which. The capture note reads 「preview at the reel's black first frame」, so the reel may open on a black frame; the run did not scrub or play it there. Not tried: Add Text on the same reel from the full editor. No log: nothing failed.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Add Text from the result page shows a black preview, not the reel
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Tap 「Generate」 on the preview
8. Tap 「I Agree」 if a notice opens
9. Wait until the task shows 「View」 in the task list
10. Tap 「View」
11. Tap 「Add Text」 under Quick actions
12. Check the preview behind 「Tap to Edit」

Result:
The preview behind 「Tap to Edit」 is black, with only the PowerDirector watermark.
摘要：從結果頁開啟 Add Text 時，「Tap to Edit」後方的預覽全黑，只有 PowerDirector 浮水印。
{16.9.0_cra22_black_preview.jpg}

Expect Result:
The preview shows the generated reel's frame behind 「Tap to Edit」, as the Design draws it.
摘要：預覽應如 Design 在「Tap to Edit」後方顯示生成影片的畫面。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (Title_template) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=111-24942
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/10_ISS-CRA-22/`

---

## 11. ISS-CRA-23 — Add Text's title template categories have no search button  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** design check 111:24942 visual:r12 (by the Design's arrows)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 13, a reviewer question filed to PM: this is the editor's shared title panel, so search may be dropped there on purpose. A control the Design draws and the app lacks, with no spec saying which wins: `[AIAgent][UX]`, BugBelong PM, proposal follows the Design. The first category also reads 「Favorites」 in the app against 「Favorite」 in the Design; not ticked, not raised.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Cinematic Reel Creator: Add Text title template categories have no search button
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Tap 「Generate」 on the preview
8. Tap 「I Agree」 if a notice opens
9. Wait until the task shows 「View」 in the task list
10. Tap 「View」
11. Tap 「Add Text」 under Quick actions
12. Check the start of the category row under 「Template」

Result:
The category row starts at 「Favorites」; there is no search button before it.
摘要：「Template」分類列直接從「Favorites」開始，前面沒有搜尋按鈕。
{16.9.0_cra23_no_title_search.jpg}

Expect Result:
Proposal: A search button and a divider come before 「Favorites」, as the Design draws (PM to confirm).
摘要：建議：如 Design 在「Favorites」前加上搜尋按鈕與分隔線（請 PM 確認）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (Title_template) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=111-24942
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/11_ISS-CRA-23/`

---

## 12. ISS-CRA-24 — The music library's By Theme and By Mood grids stop short of the right margin  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 111:24460 visual:r13 (by the Design's arrows)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Finding 14 (cosmetic; builder skipped, reviewer bug, user bug). The tiles' content (themes and moods) comes from the server and differs from the Design's sample; only the grid's right margin is raised. The Personal Library row below keeps 16 pt on both sides.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Music library grids end 25 pt from the right, not 16 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Cinematic Reel Creator?」 if it opens
4. Swipe the template cards to the 「Micro Cinema」 card
5. Tap 「Import a photo」
6. Tap a photo in Add Media
7. Tap 「Generate」 on the preview
8. Tap 「I Agree」 if a notice opens
9. Wait until the task shows 「View」 in the task list
10. Tap 「View」
11. Tap 「Edit Music」 under Quick actions
12. Check the right edge of the By Theme and By Mood grids

Result:
The By Theme and By Mood grids end about 25 pt from the right edge while starting 16 pt from the left.
摘要：By Theme 與 By Mood 圖格右側距邊緣約 25 pt，左側為 16 pt。
{16.9.0_cra24_music_grid_margin.jpg}

Expect Result:
The grids keep 16 pt margins on both sides, like the Design and the Personal Library row below.
摘要：圖格應如 Design 及下方 Personal Library 左右各留 16 pt。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Cinematic Reel Creator Design spec, CineStory 26.07_v2 board (Music library) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=111-24460
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-Design_16.9.0_images/12_ISS-CRA-24/`

---

## Not raised (for the record)

| Finding | Screen | Why not raised |
|---|---|---|
| 6. Add Media — visual r3 (the app's 「?」 beside the camera button, not drawn by the Design) | 107:2556 | Same-OS ticket DRA262611P0289 (Q-1, 「Add Media opened from a template has no 「?」 for the photo tips」) asked PM for that 「?」 and RD added it (RDResolved; E1 confirmed it opens the template's tips, R-004). The Design not drawing it is that ticket's subject; kept in `dedupe.txt` only (overlay rule 7). |

## Reconciliation against the report

Source: `design/ebug-findings.md` of run 2026-11-30-design-2, 14 ticked findings.

| Step | Count |
|---|---|
| Ticked findings | 14 |
| Finding 4 (padding) merged into finding 5 (card size): one problem | −1 → 13 |
| Finding 6 left off: DRA262611P0289 (same OS) | −1 → 12 |
| Entries drafted | **12** |

Finding 8 was already one problem on three screens (240:6516, 110:15624, 107:2653) in the findings list.

| Finding | Entry |
|---|---|
| 1. 1106:5162 position (tiles) | 4 — ISS-CRA-16 |
| 2. 185:13809 visual r1 (tutorial video) | 3 — ISS-CRA-15 |
| 3. 107:2500 copy (Import a photo) | 1 — ISS-CRA-13 |
| 4. 107:2500 padding (gap above the button) | folded into 2 — ISS-CRA-14 |
| 5. 107:2500 visual 1 (card size) | 2 — ISS-CRA-14 |
| 6. 107:2556 visual r3 (Add Media 「?」) | not raised (DRA262611P0289) |
| 7. 240:6516 visual r5 (Edit another one) | 8 — ISS-CRA-20 |
| 8. 240:6516 / 110:15624 / 107:2653 task card lines | 6 — ISS-CRA-18 |
| 9. 107:2615 visual r9 (Generate width) | 5 — ISS-CRA-17 |
| 10. 107:2653 visual r8 (note and card 16 pt lower) | 7 — ISS-CRA-19 |
| 11. 107:2675 visual r10 (Share to) | 9 — ISS-CRA-21 (reworded: DRA262607-0155 answers the question; Shorts is back missing) |
| 12. 111:24942 visual r11 (black preview) | 10 — ISS-CRA-22 |
| 13. 111:24942 visual r12 (no search) | 11 — ISS-CRA-23 |
| 14. 111:24460 visual r13 (music grid margin) | 12 — ISS-CRA-24 |

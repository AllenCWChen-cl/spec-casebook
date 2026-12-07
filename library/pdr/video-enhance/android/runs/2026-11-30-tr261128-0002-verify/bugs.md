# TR261128-0002 — ETHAN_HSU's bugs: filed descriptions (from the spec agent v2 drafts)


## DRA262610P0325

PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: First outline card is titled 「Story Outline Result」

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 2. ISS-AMDA-02 — First outline card is titled Story Outline Result  ·  Class: UI  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-024  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-021 (PM main flow): the result card is 「Story Outline & Characters Result」. A2-a 17:24:40 (and A1): the first outline card header (text_mini_drama_outline_card_header) reads 「Story Outline Result」; body correct (Story Outline, six beats, Possible Characters, slot row). Later cards in the same chat after a character update are titled 「Story Outline & Characters Result」 (TC-349), so the build uses both names. Not DRA262610P0126 (outline editor, ProposeNAB).

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: First outline card is titled 「Story Outline Result」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap Create Your Drama
4. Type an idea (e.g. A florist and a baker fight over the same corner stall)
5. Tap Send
6. Tap English
7. Tap Yes, include captions
8. Tap Generate
9. Wait for the Story Outline card
10. Check the result

Result:
The first outline card header reads 「Story Outline Result」.
摘要：第一張大綱卡標題為「Story Outline Result」。
{16.8.0_amda02_header.jpg}

Expect Result:
The header reads 「Story Outline & Characters Result」, as later cards in the same chat do.
摘要：標題應為「Story Outline & Characters Result」，與同一聊天後續卡片一致。
Spec string: 「Story Outline & Characters Result」

[AI Recommendation]
Story Outline & Characters Result

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), Main flow board - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/02_ISS-AMDA-02/`

---


## DRA262610P0341

PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Stop button stays in the input bar after Generate (10/22: only the mic)

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 18. ISS-AMDA-21 — Stop button stays in the input bar after Generate  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-512, TC-157  ·  **Reproduce:** 4/4  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-315 (PM Figma 10/22 §13.24, node 4422:2: 「有 Generate 的都不提供暫停」 — after any Generate the input bar shows only the mic; the RD build's ■ stop is to be removed; RD to confirm). A2-d1 19:21:38 / 19:22:08 / 19:24:31: a blue ■ stop button beside the mic during 「Thinking…」 and 「Creating your scene…」; also during video generation (A2-g1 TC-405) and the outline Generate (A2-h TC-153). Retest A2-r1 (TC-157, R-138, 10/28 12:33:19, Storm Warning Fast preview): the ■ is there in video stage ① too; a tap ends the video turn at once with no warning or message (logcat 「MyCreation cancel … calls=0」, 「turn_complete: final_state=cancelled」) and the chat shows the video settings card again; once the video is charged the ■ is gone. Nothing charged (18445 before and after). With the 10/22 rule (no stop control) the silent cancel goes away with the button. Existing Android tickets: tapping it cancels with no note (DRA262610-0049 outline, DRA262610-0057 storyboard, DRA262610P0213); typing keeps it as Stop (DRA262610P0211).

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Stop button stays in the input bar after Generate (10/22: only the mic)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama at 「Ready to create the storyboard?」
5. Read the balance on the credit pill
6. Tap Generate on the Create storyboard card
7. Look at the input bar
8. Check the result

Result:
A blue ■ stop button sits beside the mic during storyboard and video jobs; a tap cancels a video with no warning.
摘要：分鏡準備與生成期間，輸入列麥克風旁仍顯示藍色 ■ 停止鈕；影片準備時亦同，點擊即無警告取消影片。
{16.8.0_amda21_stop_stage1.jpg} {16.8.0_amda21_stop_stage2.jpg} {16.8.0_amda21_video_stop.jpg} {16.8.0_amda21_video_cancelled.jpg}

Expect Result:
After Generate the input bar shows only the mic, with no stop or pause control.
摘要：依 10/22 規格，Generate 後輸入列只顯示麥克風，不提供停止。

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec, Figma 10/22 update §13.24 (Storyboard / Video in two stages) - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=4422-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/18_ISS-AMDA-21/`

---


## DRA262610P0356

PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Download during a scene video update saves the old clips at once

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 33. ISS-AMDA-38 — Download during a scene video update saves the old clips at once  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-096  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-085 / R-281 (PM 1002 update: while the video updates, download shows 「Your video is still updating. Try again when it's done.」). A2-g2 23:44 (Corporate rivals, scene 2 regenerating): the old video card's download icon saved at once with 「Saved to your device.」 (4 old clips written to Movies/…/Mini Drama). Export Full Video stayed enabled too — that part is DRA262610P0192 (Assigned). iOS lead DRI261895P0028 is iOS.

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Download during a scene video update saves the old clips at once
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama with a finished full episode
5. Type In the video, change scene 2 only: Lauren stands up from her chair
6. Tap Send
7. Tap Generate on the Create the full episode card
8. Tap the old video card
9. Tap the download icon
10. Check the result

Result:
While a scene regenerates, download saves the old clips at once with 「Saved to your device.」
摘要：場景重新生成中點下載，立即儲存舊片段並顯示已儲存。
{16.8.0_amda38_saved_old.jpg}

Expect Result:
Download shows 「Your video is still updating. Try again when it's done.」 and saves nothing.
摘要：更新中下載應顯示「Your video is still updating…」且不儲存。
Spec string: 「Your video is still updating. Try again when it's done.」

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), 1002 update board - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/33_ISS-AMDA-38/`

---


## DRA262611P0073

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Badge reads 「0fps」 and fps chips are disabled for stock and Timeline clips

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 3. ISS-VEA-03 — Panel badge reads 「0fps」 and every fps chip is disabled for stock downloads and Timeline clips  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-2  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-021 (Design ds-main-flow 「1005_preview 右下加上影片的來源資訊」: the Preview's lower right shows the source frame rate and resolution) and R-043 (fps defaults from the source fps). Off-case observation O-2, seen on every source of these kinds: Pexels / Pixabay / gettyimages downloads (「0fps · 2160p」, 「0fps · 720p」), the Timeline clip ve-022999-1080p30 opened from the clip toolbar (「0fps · 1080p」), the 8K file after conversion. The same kind of local 30 fps file picked in Add Media reads 「30fps · 1080p」 with the 30fps chip selected. With 0 fps every fps chip is drawn disabled, so the output fps cannot be chosen.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Badge reads 「0fps」 and fps chips are disabled for stock and Timeline clips
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Swipe the provider tab row left until 「Pexels」 shows
4. Tap 「Pexels」
5. Tap a Pexels video
6. Read the badge at the Preview's lower right
7. Read the 「fps」 chips
8. Check the result

Result:
The badge reads 「0fps · 2160p」 and 30fps / 60fps / 120fps are all disabled (Timeline clips: 「0fps · 1080p」).
摘要：角標顯示「0fps」，30/60/120fps 全部無法點選；從 Timeline 進入的片段也一樣。
{16.9.0_vea03_pexels_0fps.jpg} {16.9.0_vea03_timeline_0fps.jpg} {16.9.0_vea03_getty_0fps.jpg}

Expect Result:
The badge shows the source fps (「30fps · …」) and the fps chips can be chosen.
摘要：角標應顯示來源影片的 fps，fps 選項依來源正常可選。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 01, label 「1005_preview 右下加上影片的來源資訊」) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance (settings) board (預設值規則 fps lookup) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/03_ISS-VEA-03/`

---


## DRA262611P0074

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Panel Preview shows no 「00:00/12:30」 time until play is tapped

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 4. ISS-VEA-04 — Preview shows no time 「00:00/<length>」 until play is tapped  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-033, TC-215  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-020 (Design ds-main-flow VE · 01 / VE · 02 draw 「00:00/12:30」 in the Preview bar on entry) and R-192. On opening, preview_bar holds only iv_play and iv_full_screen; tv_preview_time appears only after play is first tapped (or the playhead is dragged), then reads e.g. 「00:01/02:30」. Seen on every panel opened in R1-b (12:30 1080p60 and 1080p30, 02:30.01).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Panel Preview shows no 「00:00/12:30」 time until play is tapped
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 12:30 1080p 60 fps video in Add Media
4. Read the Preview bar
5. Check the result

Result:
The Preview bar shows only play and full screen; no 「00:00/12:30」 until play is tapped.
摘要：預覽列只有播放與全螢幕鍵，未按播放前不顯示「00:00/12:30」。
{16.9.0_vea04_no_preview_time.jpg} {16.9.0_vea04_playhead_no_time.jpg} {16.9.0_vea04_time_after_play.jpg}

Expect Result:
The Preview shows 「00:00/12:30」 as soon as the panel opens.
摘要：進入面板即應顯示「00:00/12:30」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 01 / VE · 02 Preview 「00:00/12:30」) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/04_ISS-VEA-04/`

---


## DRA262611P0075

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: A selection shown as 「02:30」 cannot switch to Professional

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 5. ISS-VEA-05 — Lengths are cut down while the 2:30 limit rounds up: a selection reading 「02:30」 cannot switch to Professional  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-263, TC-259, O-8, O-5  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-053 (Design ds-ai-video-enhance Mode 長度上限: shortened to 2:30 or less, tapping Professional switches), R-056 (PM 9/29: the selection is rounded up before the comparison) and R-199 (user requirement 2026-10-21 via spec agent v1 TC-VE2-276: the Preview total is rounded up, 150.01 s reads 「02:31」). The panel truncates every length while the price and the limit round up: ve-023001 (150.033 s) reads 「02:30」 in Selected Length and 「00:01/02:30」 in the Preview but is priced 「Enhance 302」 (151 s × 2). On ve-1230 every handle position that reads 「02:30」 is 150.x s (Enhance 302) and Professional answers with its 2:30 toast; only 「02:29」 (Enhance 300) switches. So the user is told the clip is too long while the panel shows exactly the limit. Step 1–2 of TC-263 (02:31 refused) passed. O-5b: 05:42 → 686, 02:00 → 242 (always one second over the shown length when the fraction is not zero).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: A selection shown as 「02:30」 cannot switch to Professional
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 12:30 video in Add Media
4. Drag the right trim handle left until 「Selected Length」 reads 「02:30」
5. Tap 「Professional」
6. Check the result

Result:
A selection shown as 「02:30」 gets the 「Professional supports clips up to 2:30」 toast; Mode stays Standard.
摘要：選取長度顯示「02:30」時點 Professional 仍跳出超過 2:30 提示，無法切換。
{16.9.0_vea05_selected_0230.jpg} {16.9.0_vea05_professional_refused.jpg} {16.9.0_vea05_0229_switches.jpg} {16.9.0_vea05_preview_total_0230.jpg}

Expect Result:
A selection shown as 「02:30」 switches to Professional (shown lengths round up like the limit).
摘要：顯示「02:30」的選取應可切換 Professional，顯示長度與上限同樣進位。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance (settings) board (Mode 長度上限) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
Spec Link: AI Video Enhance PM spec, 主線 - 選片到拿到成品 board (9/29 limit rule: rounded up before the comparison) - https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=369-438
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/05_ISS-VEA-05/`

---


## DRA262611P0081

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Recent task has no ‹ and system Back exits to the Launcher, not the panel

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 11. ISS-VEA-11 — Recent task has no ‹ and system Back goes to the Launcher: nothing returns to the panel  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-141, TC-208, TC-140, O-9, O-15  ·  **Reproduce:** 6/6  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-110 (Design ds-main-flow Recent · processing / Recent · 完成: back ‹ and ⌂ at the top), R-114 (arrow 3293-13718 and PM arrow 383-2678: ‹ returns to the panel) and R-190 (Android system Back does what the screen's ‹ does). Recent task draws only ⌂ (btnBack, a Home icon) at the top left; ⌂ and system Back both land on the Launcher (TC-142 Pass for ⌂). Seen every time in R1-d, R1-e and R1-f (6 times, O-9 / O-15), whether Recent task was opened from the panel's icon or by itself after an upload. The panel and its selection are lost.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Recent task has no ‹ and system Back exits to the Launcher, not the panel
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a video in Add Media
4. Tap the Recent task icon at the panel's top right
5. Look for a back button ‹ at the top left
6. Press system Back
7. Check the result

Result:
Only ⌂ is at the top left (no ‹); system Back lands on the Launcher and the panel is gone.
摘要：Recent task 只有 Home 鍵沒有返回鍵；系統返回直接回到首頁，無法回到設定面板。
{16.9.0_vea11_recent_home_only.jpg} {16.9.0_vea11_back_to_launcher.jpg}

Expect Result:
Recent task shows ‹ and ⌂; ‹ and system Back return to the panel (⌂ opens the Launcher).
摘要：Recent task 應有返回鍵與 Home 鍵；返回鍵與系統返回應回到設定面板。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (arrow 3293-13718: Recent task ‹ → panel) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13718
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Recent · processing / Recent · 完成) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/11_ISS-VEA-11/`

---


## DRA262611P0082

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Recent task notice reads 「1 year」 and 「Select」, not 「1 Year」 and 「Manage」

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 12. ISS-VEA-12 — Recent task notice reads 「1 year」 and offers 「Select」 instead of 「Manage」  ·  Class: UI  ·  Severity: S3  ·  Owner: Doc

**Report step:** TC-140  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-110 (Design ds-main-flow Recent · processing / Recent · 完成: 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」 with 「Manage」). The app reads 「…for 1 year. …」 (lower-case) with 「Select」. What 「Manage」 opens is Q-8 (TC-144, PM question: the app's 「Select」 offers only Delete); this entry is the copy only. Also a 「Create another one」 button at the bottom that the Design does not draw (not raised).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Recent task notice reads 「1 year」 and 「Select」, not 「1 Year」 and 「Manage」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a video in Add Media
4. Tap the Recent task icon at the panel's top right
5. Read the notice at the top
6. Check the result

Result:
「Tasks are stored on the cloud for 1 year. Please download any you want to keep in local storage.」 with 「Select」.
摘要：提示文字為小寫「1 year」，右側按鈕為「Select」。
{16.9.0_vea12_notice_select.jpg}

Expect Result:
「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」 with 「Manage」.
摘要：應為「…for 1 Year…」，右側按鈕為「Manage」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Recent · processing / Recent · 完成 notice 「Manage」) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/12_ISS-VEA-12/`

---


## DRA262611P0087

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Trim handles can meet, leaving a 「00:00」 selection under the 1 s minimum

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b`

## 2. ISS-VEA-18 — Dragging one trim handle onto the other leaves a selection under 1 s (「00:00」, priced as 1 s)  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-046, TC-217, O-27  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** Held in batch 1 (PQ-7); filed under the 2026-11-11 rule (a selection going under the spec's minimum is the rule's own example). R-035 (PM pm-draft-logic B1 [建議]: the shortest selection is 1 s, whichever handle is dragged), named as a PM proposal. ve-0130-1080p60 (01:30, Enhance 180): the right handle dragged onto the left one (TC-046) and the left onto the right (TC-217) both stop with the handles touching, 「Selected Length」 「00:00」 and 「Enhance 2」 (2 credits per second = one billed second). The panel truncates lengths (02:30.05 reads 02:30, ISS-VEA-05 / DRA262611P0075), so 「00:00」 is under 1 s. O-27: the same in every R1-g1 row on the 3.2 s video (「Enhance <rate × 1>」). No task was sent at 00:00.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Trim handles can meet, leaving a 「00:00」 selection under the 1 s minimum
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 1:30 1080p 60 fps video in Add Media
4. Drag the right trim handle left onto the left handle
5. Read 「Selected Length」 and the CTA
6. Drag the right trim handle back to the end
7. Drag the left trim handle right onto the right handle
8. Read 「Selected Length」 and the CTA
9. Check the result

Result:
With the handles touching, 「Selected Length」 reads 「00:00」 and the CTA 「Enhance 2」 (one billed second).
摘要：兩個裁切把手可以疊在一起，選取長度顯示「00:00」，價格以 1 秒計。
{16.9.0_vea18_right_handle_0000.jpg} {16.9.0_vea18_left_handle_0000.jpg} {16.9.0_vea18_after_release.jpg}

Expect Result:
The handles stop 1 s apart, so the selection is never under 「00:01」 (PM B1 proposal, R-035).
摘要：兩把手應至少相距 1 秒，選取長度不得小於 1 秒（PM B1 提案）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance PM spec, Logic 補充 · 對齊 Design 26.09 v2 (9/29) board (B1 [建議]: shortest selection 1 s) -
https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=405-1108
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance (settings) board (trim handles) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
<Claude Reviewed>
```

**Images:** `20261111_eBug_drafts_Video-Enhance-R1b_16.9.0_images/02_ISS-VEA-18/`

---


## DRA262611P0098

PDR-A 16.9.0 - [AIAgent][UX] AI Video Enhance: Each finished task is auto-saved to Movies; Save Result makes a second copy

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b`

## 15. ISS-VEA-31 — Every completed task is also written to Movies by itself, so 「Save Result」 makes a second copy  ·  Class: Functional  ·  Severity: S2  ·  Owner: PM

**Report step:** O-23, O-21  ·  **Reproduce:** 36/36  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** **Open question filed to PM for a decision.** Report PQ-16 (O-23, with O-21); filed to PM under the 2026-11-11 rule. The Design's routing says results are stored on the cloud (Recent task) and 「Save Result → 存到手機」 (R-122); nothing says a result is written to the phone without Save Result. In R1-g every task wrote 「VideoEnhance - Nov 10 - <n> - <ms>.mp4」 into Movies/cyberlink/PowerDirector/Video Enhance/ at the 「Done」 moment (no MediaScanner scan, so not in the gallery; logcat DownloadUriTask 「URI is not absolute」, O-21), and Save Result wrote a second identical file. The Timeline entry did not (TC-162, ISS-VEA-33). Intended (a cache) or not?

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Each finished task is auto-saved to Movies; Save Result makes a second copy
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 3 s video in Add Media
4. Tap 「Enhance」
5. Wait on Recent task until the card shows 「View」
6. List Movies/cyberlink/PowerDirector/Video Enhance/ on the phone
7. Tap 「View」
8. Tap 「Save Result」
9. List the same folder again
10. Check the result

Result:
A result file appears in Movies at completion without Save Result; Save Result then adds a second identical file.
摘要：任務完成時結果已自動寫入 Movies 資料夾，再按 Save Result 會多存一份相同檔案。
{16.9.0_vea31_saved_listed.jpg} {16.9.0_vea31_saved_file.jpg}

Expect Result:
PM to decide whether a finished task is written to the phone only by 「Save Result」 (R-122) or also by itself.
摘要：請 PM 決定結果是否只在按 Save Result 時存到手機。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Routing Logic board (Save Result → 存到手機; results stored on the cloud) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-14560
<Claude Reviewed>
```

**Images:** `20261111_eBug_drafts_Video-Enhance-R1b_16.9.0_images/15_ISS-VEA-31/`

---


## DRA262611P0214

PDR-A 16.9.0 - [AIAgent][UI] Settings (AIGC Watermark): Info sheet shows an X close button the Design does not draw

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 1. ISS-AWA-01 — The 「AIGC Watermark」 info sheet has an X close button the Design does not draw  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-003  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** R-004 / R-007 (Design 2608_AIGC Watermark, arrow 3816:10913): the sheet has title, body and 「Got it」 only. The PM Essential mockup draws an X, but the Design is the newer source and wins (pass 7; AGENTS.md Design first). Title and body match the Design word for word; 「Got it」 and system Back work (TC-004 reference on Free, TC-005). The X is button_aigc_watermark_info_close. Seen at TC-003 and again at TC-004's Free reference.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Settings (AIGC Watermark): Info sheet shows an X close button the Design does not draw
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Tap ⓘ next to 「Remove AIGC Watermark」
4. Check the result

Result:
The 「AIGC Watermark」 sheet shows an X close button at its top left.
摘要：「AIGC Watermark」說明面板左上角多了一個 X 關閉鈕。
{16.9.0_awa01_info_sheet_x.jpg}

Expect Result:
The sheet shows the title, the body and 「Got it」 only, with no X, as the Design draws it.
摘要：面板應只有標題、說明文字與「Got it」，不應有 X（依 Design）。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Related: The PM spec's Essential mockup does draw an X on this sheet; the Design spec, which is newer, draws none.
Related: PM spec 的 Essential mockup 有畫 X；較新的 Design spec 沒有畫 X。
Spec Link: AIGC Watermark Design spec (Settings), 2608_AIGC Watermark board (ⓘ sheet, arrow 3816:10913; no X) -
https://www.figma.com/design/AZLFwVhAzTopBQn3eXMGAF/Settings?node-id=3815-9037
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/01_ISS-AWA-01/`

---


## DRA262611P0215

PDR-A 16.9.0 - [AIAgent] Text to Image: 「Add to Timeline」 puts the labelled saved image on the timeline

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 3. ISS-AWA-03 — Text to Image 「Add to Timeline」 puts the saved, labelled file on the timeline  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-049  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** R-024 (PM My Artwork Page › Image 類: 「Full Editor: timeline 不會有 watermark」). The Text to Image result page's editor button is 「Add to Timeline」 (its Full Editor). Switch Off. The clip on the timeline is TimeLinePhoto_1_1794896846878.jpg, the same name as the file 「Save」 wrote before (Pictures/cyberlink/PowerDirector/Text to Image/1_1794896846878.jpg, labelled), and the AI label shows in the editor preview at 00:00 and still at 00:05 (baked into the photo, not a 2 s overlay). Thumbnail and View are clean. Video results opened with 「Full Editor」 are clean (TC-020 step 6).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Text to Image: 「Add to Timeline」 puts the labelled saved image on the timeline
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap 「My Artwork」
4. Tap 「Text to Image」
5. Tap a result that was saved with the switch Off
6. Tap 「Add to Timeline」
7. Look at the top-left of the preview
8. Check the result

Result:
The timeline photo carries the AI label at its top left (00:00 and 00:05): it is the labelled gallery copy.
摘要：加入時間軸的圖片左上角有 AI 標籤（0 秒與 5 秒皆有），是已存的含標籤檔。
{16.9.0_awa03_t2i_result.jpg} {16.9.0_awa03_timeline_label.jpg} {16.9.0_awa03_timeline_label_later.jpg}

Expect Result:
The image placed on the timeline has no AI label (PM: Full Editor timeline has no watermark).
摘要：加入時間軸的圖片不應有 AI 標籤。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-rules (My Artwork Page) board (Image 類: Full Editor, timeline 不會有 watermark) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/03_ISS-AWA-03/`

---


## DRA262611P0216

PDR-A 16.9.0 - [AIAgent] Text to Image: A second save of a result writes no new file; the switch change is lost

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 4. ISS-AWA-04 — Saving a Text to Image result a second time writes no new file, so the switch is ignored  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-051, TC-089, O-6  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** R-025 (image Save follows the switch; Global Rule, Jira 「consistently across export/share/save」) and R-049 (PM Note + Save rule: saving again after changing the switch applies the new value to the new file). TC-051: saved Off at TC-009 (1_1794896846878.jpg, labelled), switch turned On, download again: toast 「Saved to Gallery」, no new file; the gallery copy is byte-identical (MD5 in the attached check), so the user who turned the label off still has only a labelled image. TC-089: the reverse (saved On, then Off: no labelled file). AI Art (TC-048) and Image to Video (O-10) write a new file on each save, so only Text to Image reuses the old one (O-6). The file check is computed from the pulled copies.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Text to Image: A second save of a result writes no new file; the switch change is lost
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Turn 「Remove AIGC Watermark」 Off
4. Tap the back button
5. Tap 「AI Magic」
6. Tap 「My Artwork」
7. Tap 「Text to Image」
8. Tap a result
9. Tap the download icon
10. Tap the back button
11. Tap ☰ on the Launcher
12. Turn 「Remove AIGC Watermark」 On
13. Tap the back button
14. Tap 「AI Magic」
15. Tap 「My Artwork」
16. Tap 「Text to Image」
17. Tap the same result
18. Tap the download icon
19. Open the saved image in the gallery
20. Check the result

Result:
The second save shows 「Saved to Gallery」 but writes no file: the gallery keeps only the first, labelled copy.
摘要：第二次儲存顯示「Saved to Gallery」卻沒寫入新檔，相簿只有第一次含標籤的檔案。
{16.9.0_awa04_switch_on.jpg} {16.9.0_awa04_saved_toast_on.jpg} {16.9.0_awa04_gallery_copy_labelled.jpg} {16.9.0_awa04_saved_toast_off.jpg} {16.9.0_awa04_file_check.txt}

Expect Result:
Each save writes a new file that follows the switch at that moment (On: no label, Off: label).
摘要：每次儲存都應寫出新檔，並依當下開關決定是否有浮水印。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-rules (Global Rule, Note) board (Image watermark; downloaded content is not updated, a new save follows the setting) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/04_ISS-AWA-04/`

---


## DRA262611P0217

PDR-A 16.9.0 - [AIAgent] Text to Image: Image shared with the switch Off has no AI label; saved copy has one

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 5. ISS-AWA-05 — Sharing an image result with the switch Off gives Instagram an image without the AI label  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-052  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** Question for PM, filed for a decision (Q-4): the PM lists Save / Share only under Video; for images it lists thumbnail, View and Full Editor. The Jira's acceptance criterion says the watermark 「appears consistently across export/share/save flows」, and the same 1:1 result saved seconds earlier (TC-011) carries the label, so Save and Share disagree today. RD may take it directly if PM confirms the Jira line. Nothing was posted (composer left with Back › 「Not now」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Text to Image: Image shared with the switch Off has no AI label; saved copy has one
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Turn 「Remove AIGC Watermark」 Off
4. Tap the back button
5. Tap 「AI Magic」
6. Tap 「My Artwork」
7. Tap 「Text to Image」
8. Tap a 1:1 result
9. Tap the share icon
10. Tap 「Instagram」
11. Tap 「Feed」
12. Look at the top-left of the image in the composer
13. Check the result

Result:
The image in Instagram's composer has no AI label; the same result saved with 「Save」 has one.
摘要：分享到 Instagram 的圖片沒有 AI 標籤，但同一結果用「Save」存下的有。
{16.9.0_awa05_ig_composer_no_label.jpg} {16.9.0_awa05_saved_copy_labelled.jpg}

Expect Result:
PM to decide: does image Share follow the switch like Save (Jira: consistent across export/share/save)?
摘要：請 PM 決定：圖片分享是否應如儲存一樣依開關加上浮水印。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-rules (Global Rule, My Artwork Page) board (Image: 左上角壓上 AIGC Watermark; Save / Share listed under Video only) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
Spec Link: Jira PDRIOS-722 acceptance criteria (consistently across export/share/save) -
https://cyberlinkcorp.atlassian.net/browse/PDRIOS-722
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/05_ISS-AWA-05/`

---


## DRA262611P0218

PDR-A 16.9.0 - [AIAgent] Text to Image: Image saved with the switch On is signed by Google, not CyberLink (C2PA)

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 6. ISS-AWA-06 — An image saved with the switch On carries Google's C2PA manifest, not CyberLink's  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-121, O-3  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** R-050 / R-052: the sheet lists Text to Image (Apt3 TextToImage) as 有簽章 (CyberLink), and the switch only controls the visible watermark (Jira 「UI setting 是控 visible watermark是否開or關」). With the switch Off the same model's file carries a CyberLink manifest (TC-118, Pass). With the switch On the app saves the provider's raw file: c2patool shows signer 「Google Media Processing Services」 / 「Google LLC」, 「Created by Google Generative AI.」, SynthID. AI Art On does the same (O-3; no row of its own, included as a second file in the attachment). Link needed: the sheet has no URL; the Spec Link points at the Jira the sheet belongs to.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Text to Image: Image saved with the switch On is signed by Google, not CyberLink (C2PA)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Turn 「Remove AIGC Watermark」 On
4. Tap the back button
5. Tap 「AI Magic」
6. Tap 「Text to Image」
7. Enter a prompt
8. Tap Generate
9. Wait for the result
10. Tap the download icon
11. Read the saved file's Content Credentials (c2patool)
12. Check the result

Result:
The On save carries a Google-signed manifest (Created by Google Generative AI) and no CyberLink manifest.
摘要：開關開啟時存下的圖片帶的是 Google 簽章的 C2PA，而非 CyberLink。
{16.9.0_awa06_t2i_result_on.jpg} {16.9.0_awa06_c2pa.txt}

Expect Result:
The saved image carries the CyberLink-signed manifest whatever the switch says, as the Off save does.
摘要：不論開關，存下的圖片都應帶 CyberLink 簽章的 C2PA（同關閉時）。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: [C2PA] GAI effects.xlsx (sheet a, row Apt3 TextToImage 有簽章 (CyberLink)), the C2PA list for Jira PDRIOS-722 -
https://cyberlinkcorp.atlassian.net/browse/PDRIOS-722
Spec Link: Remove AIGC Watermark PM spec, pm-rules (Global Rule) board (the switch controls the visible watermark only, per Jira) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/06_ISS-AWA-06/`

---


## DRA262611P0219

PDR-A 16.9.0 - [AIAgent][UI] My Artwork: Full-screen player of a video result shows the 「AI」 badge over the first ~1 s

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 7. ISS-AWA-07 — The full-screen player of a video result shows the 「AI」 badge over its first seconds  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-020, TC-017, TC-023, TC-026, TC-035, TC-038, TC-041, O-15  ·  **Reproduce:** 7/7  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** R-018 (PM My Artwork Page › Video 類: thumbnail no, View no watermark, Full Editor timeline no). Switch Off. Seen in all seven video tools that ran: Image to Video (Veo 3.1, TC-020), Video Edit by Chat (TC-017), Cinematic Reel Creator (TC-023), Character Motion Swap (TC-026), Text to Video (TC-035), AI Anime Video (TC-038), Talking Avatar (TC-041). The badge is the app's own view aigc_badge_overlay, over 00:00–00:01, gone from 00:02 (rapid screencaps; Appium's recorder stops after ~1.5 s in this player, O-11). The result page's still preview also draws it when the switch is Off and none when On (O-15; Character Motion Swap's draws none). Tiles and the Full Editor timeline are clean in every tool. TC-023's tile mark is the input photo's own label (test data), not part of this entry.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] My Artwork: Full-screen player of a video result shows the 「AI」 badge over the first ~1 s
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Turn 「Remove AIGC Watermark」 Off
4. Tap the back button
5. Tap 「AI Magic」
6. Tap 「My Artwork」
7. Tap 「Image to Video」
8. Tap 「View」 on a finished task
9. Tap the preview
10. Watch the top-left corner during the first 2 seconds
11. Check the result

Result:
The full-screen player shows an 「AI」 badge at the top left over 00:00–00:01 (all 7 video tools).
摘要：全螢幕播放器開頭約 1 秒左上角出現「AI」標章（7 個影片功能皆同）。
{16.9.0_awa07_i2v_player_badge.jpg} {16.9.0_awa07_i2v_player_strip.jpg} {16.9.0_awa07_vebc_player_strip.jpg} {16.9.0_awa07_t2v_player_badge.jpg} {16.9.0_awa07_anime_result_preview.jpg}

Expect Result:
The View player shows no watermark (PM: My Artwork video View has no watermark).
摘要：View 播放器不應顯示任何浮水印。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-rules (My Artwork Page) board (Video 類: View 不會有 watermark) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/07_ISS-AWA-07/`

---


## DRA262611P0223

PDR-A 16.9.0 - [AIAgent] Export: Project with an AI Music Generator song exports with no AIGC dialog or AI label

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 12. ISS-AWA-12 — A project holding an AI Music Generator song exports with no AIGC dialog and no AI label  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-061, O-23  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** R-035 (PM 純 Audio 類, red = newest: 「Export, Share: 會根據 Preference 設定來決定 Project 0~2 秒有沒有 icon 的 watermark」) and R-043. Switch Off. Project: a camera photo plus song 1 (00:00–00:10). 「Export」 › 「Produce」 gave no 「AIGC Watermark」 dialog, and the file (1080 × 1920, 10.07 s) has no AI label at 0.0 / 1.9 s (only the Free 「PowerDirector」 watermark); c2patool: no claim. The same export path shows the dialog and the label for Text to Speech, AI Anime, AI Cartoon and AI Sketch projects with 「Don't show again」 unticked (TC-065/071/074/077, O-23), so the music is simply not treated as AI content.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Export: Project with an AI Music Generator song exports with no AIGC dialog or AI label
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Turn 「Remove AIGC Watermark」 Off
4. Tap the back button
5. Tap 「New Project」
6. Add a photo
7. Tap 「Audio」
8. Tap 「AI Music Generator」
9. Tap + on a generated song
10. Tap 「Export」
11. Tap 「Produce」
12. Open the produced video
13. Check the result

Result:
No 「AIGC Watermark」 dialog opens and the produced video has no AI label in its first 2 seconds.
摘要：匯出時沒有「AIGC Watermark」對話框，成品前 2 秒也沒有 AI 標籤。
{16.9.0_awa12_produce_no_dialog.jpg} {16.9.0_awa12_export_0s_no_label.jpg} {16.9.0_awa12_tts_export_label_control.jpg}

Expect Result:
With the switch Off the export shows the dialog and the video carries the label over 0–2 s.
摘要：開關關閉時匯出應跳出對話框，成品前 2 秒左上角有 AI 標籤。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-rules (純 Audio 類) board (Export, Share: Project 0~2 秒 icon watermark by the setting, red = newest) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
Spec Link: Remove AIGC Watermark PM spec, pm-export (Export Flow) board (AIGC Watermark dialog, arrow 86:955) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=86-955
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/12_ISS-AWA-12/`

---


## DRA262611P0226

PDR-A 16.9.0 - [AIAgent] Editor (AI Style Transfer): AI Cartoon and AI Sketch results of a portrait photo are turned 90°

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 15. ISS-AWA-15 — AI Cartoon and AI Sketch return a portrait photo turned 90°  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-22  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** Off-case observation O-22 (R1-g, closest TC-073 / TC-076): AI Style Transfer › 「AI Cartoon」 (Elf) and 「AI Sketch」 (Oil Painting) on the portrait camera photo DSC_0047.JPG return the styled image lying sideways, in the preview and in both exports (files/TC-074-cartoon-off.mp4 at 11 s, TC-077-sketch-off.mp4); the original photo shows upright on the same timeline. Likely the EXIF orientation is dropped in the style-transfer path. Not an AIGC watermark rule: no spec states it, so the basis is the editor's own display of the source photo. No Android ticket matches (dedupe.txt).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Editor (AI Style Transfer): AI Cartoon and AI Sketch results of a portrait photo are turned 90°
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「New Project」
3. Add a portrait photo taken with the phone camera
4. Tap the photo clip
5. Tap 「Effects」
6. Tap 「AI Style Transfer」
7. Tap 「AI Cartoon」
8. Tap 「Elf」
9. Wait for the result
10. Look at the preview
11. Check the result

Result:
The styled photo is drawn turned 90° (face lying sideways); the original photo shows upright.
摘要：套用 AI Cartoon / AI Sketch 後，直式照片被轉 90 度（人臉橫躺）。
{16.9.0_awa15_cartoon_rotated.jpg} {16.9.0_awa15_sketch_rotated.jpg}

Expect Result:
The styled photo keeps the original photo's orientation.
摘要：套用風格後的照片應維持原照片方向。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-rules (Scope) board (AI Cartoon, AI Sketch are timeline AI content tools) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
Basis: In-product — Editor: the same portrait photo shows upright on the timeline before the style is applied
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/15_ISS-AWA-15/`

---


## DRA262611P0230

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Play does nothing when the playhead sits at the selection's end

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-18-r2`

## 1. ISS-VEA-35 — Play does nothing when the playhead sits at the end of the selection  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-037, O-8  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611181

> **QA note — not pasted into eBug.** New in R2 (R1 recorded TC-037 Pass without trimming first). R-027 (Design ds-main-flow VE · 02: the Preview's play button plays the video from the selection). ve-1230-1080p30 trimmed with the right handle to 02:00–04:01: the trim leaves the playhead at the selection end (「04:01/12:30」); play there does nothing for 2.4 s of readings and a screen recording (time stays 04:01, the icon never changes, the frame does not move). With the playhead dragged back to the selection start, play runs 02:00 → 02:03. The full-screen part of the row is DRA262611P0092 (not repeated). Rechecked on 16.9.0.2611181 (TR261118-0074), 2026-11-19 09:17–09:28, recheck-2611181/verdicts.md: CONFIRMED: selection 02:00–04:01 with the playhead at 04:01, play does nothing for 3 s (screen recording; logcat shows the decoder start and the TextureView frame rate drop back to 0 within ~0.14 s); positive control from the selection start plays 02:00 → 02:04. The Repro order is now left handle first, then right (moving the left handle last collapsed the selection on 2611181).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Play does nothing when the playhead sits at the selection's end
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 12:30 1080p 30 fps video in Add Media
4. Drag the left trim handle right to 02:00
5. Drag the right trim handle left until 「Selected Length」 reads 「02:00」
6. Tap play under the Preview
7. Wait 3 seconds
8. Check the result

Result:
The playhead sits at the selection end (「04:01/12:30」) and play does nothing: time, frame and icon stay the same.
摘要：修剪後播放頭停在選取範圍結尾，點播放沒有任何反應（時間、畫面、圖示都不變）。
{16.9.0_vea35_playhead_at_end.jpg} {16.9.0_vea35_play_no_change.jpg} {16.9.0_vea35_log.txt}

Expect Result:
Play plays the video from the selection (R-027), e.g. from the selection start when the playhead is at its end.
摘要：點播放應從選取範圍內播放（例如播放頭在結尾時從選取起點開始）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02: play under the Preview) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
<Claude Reviewed>
```

**Images:** `20261119_eBug_drafts_Video-Enhance-R2_16.9.0_images/01_ISS-VEA-35/`

---


## DRA262611P0231

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Empty gallery: Add Media shows the partial-access prompt, not an empty state

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-18-r2`

## 2. ISS-VEA-37 — With no video on the phone, Add Media shows the partial-access prompt although access to all media is granted  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-023  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611181

> **QA note — not pasted into eBug.** Blocked in R1 (needs an empty gallery); run in R2-x with every video folder moved out of MediaStore (885 → 0 videos, restored after). R-016 (PM pm-draft-logic A2 [建議]: the empty state 「No videos yet」), quoted as the proposal. Whatever the copy, the screen is plainly wrong: PowerDirector holds full video access (READ_MEDIA_VIDEO granted, Android 15), yet Add Media shows the partial-access text and the album list only 「Downloaded 0」. A visible defect is filed even when the exact wording is a proposal (ebugs.md step 1). Rechecked on 16.9.0.2611181 (TR261118-0074), 2026-11-19 09:17–09:28, recheck-2611181/verdicts.md: CONFIRMED with 887 → 0 videos (restored after): same text, albums only 「Downloaded」 0.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Empty gallery: Add Media shows the partial-access prompt, not an empty state
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Allow PowerDirector access to all photos and videos
3. Remove every video from the phone's gallery
4. Tap 「Video Enhance」 on the Launcher
5. Tap 「Try It Now」 on the Demo page
6. Check the result

Result:
No tiles; text 「To select photos and videos, add more media from the gallery or allow access to all media.」
摘要：已允許存取全部媒體卻顯示部分存取提示，而非無影片的空狀態。
{16.9.0_vea37_partial_access_text.jpg} {16.9.0_vea37_albums_downloaded_0.jpg}

Expect Result:
An empty state for a phone with no videos (PM A2 proposal: 「No videos yet」; R-016), not the partial-access prompt.
摘要：應顯示無影片的空狀態（PM A2 提案「No videos yet」），而非部分存取提示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance PM spec, Logic 補充 · 對齊 Design 26.09 v2 (9/29) board (A2 [建議]: Add Media empty state 「No videos yet」) -
https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=405-1108
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Add Media) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
<Claude Reviewed>
```

**Images:** `20261119_eBug_drafts_Video-Enhance-R2_16.9.0_images/02_ISS-VEA-37/`

---


## DRA262611P0232

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: With notifications off, no 「Turn on notifications」 dialog after the upload

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-18-r2`

## 3. ISS-VEA-38 — With notifications off, no 「Turn on notifications」 dialog appears after the first upload  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-118, TC-119, TC-120, TC-211, O-32  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611181

> **QA note — not pasted into eBug.** Blocked in R1 (system setting); run in R2-x after a pm clear with PowerDirector notifications turned off (permission revoked, channel off; user go-ahead 2026-11-18). R-093 (PM pm-main-flow §4.2 step 6 / §9 / §10.4, arrow 397-1241; PM-only, no Design frame yet): after the first upload the dialog 「Turn on notifications」 / 「We'll let you know when it's done.」 with 「Turn On」 / 「Later」. Two first-install tasks (04:40:12 and 04:42:55, ve-real-000320-720p30, −4 each): the upload ended, Recent task opened, and no dialog showed (also not in the 8 s after; no dialog in logcat). O-32: the app instead raised Android's own 「Allow PowerDirector to send you notifications?」 prompt once, when the first task finished (notify(2) at 04:42:22). TC-119, TC-120 and TC-211 (Turn On / Later) stay Blocked behind it. Notifications were turned back on afterwards. Rechecked on 16.9.0.2611181 (TR261118-0074), 2026-11-19 10:41–10:55, recheck-2611181/verdicts.md: CONFIRMED 2/2 on Pro (test subscription bought by the user), after a pm clear with notifications off (permission revoked, channel NONE): ve-real-000320-720p30, 「Enhance 4」, uploads 10:46:34 → 10:47:39 and 10:48:30 → 10:49:35, Recent task opened each time and no dialog in 14–15 s of readings or later (watched to 10:54). Android's own prompt showed once at first launch, before notifications were turned off, so O-32's prompt-after-the-task did not repeat; logcat shows the app still posting its done notifications, which Android blocks. Notifications turned back on after.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: With notifications off, no 「Turn on notifications」 dialog after the upload
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Turn off notifications for PowerDirector in Android Settings
3. Tap 「Video Enhance」 on the Launcher
4. Tap 「Try It Now」 on the Demo page
5. Tap a 3 s 720p video in Add Media
6. Tap 「Enhance」
7. Wait until the upload finishes
8. Check the result

Result:
The upload finishes and Recent task opens; no 「Turn on notifications」 dialog appears, on the first task or the second.
摘要：關閉通知後第一次上傳完成，未出現「Turn on notifications」對話框。
{16.9.0_vea38_panel_notifications_off.jpg} {16.9.0_vea38_no_dialog_recent_task_1.jpg} {16.9.0_vea38_no_dialog_recent_task_2.jpg} {16.9.0_vea38_log.txt}

Expect Result:
After the upload, 「Turn on notifications」 with 「Turn On」 and 「Later」 appears (R-093).
摘要：上傳完成後應出現「Turn on notifications」對話框（Turn On / Later）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance PM spec, 主線 - 選片到拿到成品 board (§4.2 step 6 / §9, arrow 397-1241: notification prompt after the first upload) -
https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=397-1241
<Claude Reviewed>
```

**Images:** `20261119_eBug_drafts_Video-Enhance-R2_16.9.0_images/03_ISS-VEA-38/`

---


## DRA262611P0289

PDR-A 16.9.0 - [AIAgent][UX] Cinematic Reel Creator: Add Media opened from a template has no 「?」 for the photo tips

Batch: `library/pdr/cinematic-reel-recommendation/android/ebugs/2026-11-24`

## 1. ISS-CRA-01 — Add Media opened with 「Import a photo」 has no 「?」 that opens the photo tips  ·  Class: UX  ·  Severity: S2  ·  Owner: PM

**Report step:** TC-010, TC-011, TC-012, TC-013, TC-014, TC-015  ·  **Reproduce:** 6/6  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** Open question filed to PM for a decision (Q-1), proposed Type UX (a PM decision on a user-experience problem: where the tips are reachable from, AGENTS.md 2026-11-11). R-004 rests on Jira PDRA-661 only: 「每個 template 會有 chip & media room "?" 都可以打開 recommendation page」. The Design 26.07_v2 (the frame PDRA-661 links) draws Add Media (107:2556) with ‹, 「Add Media」 and a camera button; its round/ic_info layer is hidden and no 「?」 is drawn; the template page's own 「?」 is the tutorial (arrow 230:4451). So the Jira and the Design disagree and the build follows the Design. Under Design first (AGENTS.md 2026-11-13) the Design would win unless the PM item is newer; the Jira (Alpha 2026-11-13) is likely newer than the 26.07_v2 frame, but the dates cannot settle it, hence PM. One finding, not six: on each of the six template cards 「Import a photo」 opened the same Add Media room (header ‹ top_toolbar_back, 「Add Media」, btn_camera; Photo switch with sort, 「All」 album, getty images | iStock (Pro), Pexels, grid); page source has no help/tip/info element; scrolling the grid shows nothing more. TC-016 (「Got it」 returns to Add Media) and TC-021 (system Back on the sheet in Add Media) are Blocked behind it and rerun once PM decides. O-1 (system Back from Add Media returns to the same card) and O-2 (Android Add Media opens on 「All」, no 「Recents」 tab: TC-016's wording for Android) are for the rerun, not this ticket. No log: a missing control, nothing failed.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Cinematic Reel Creator: Add Media opened from a template has no 「?」 for the photo tips
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the template cards to the 「Micro Cinema」 card
4. Tap 「Import a photo」 on that card
5. Check the Add Media header

Result:
Add Media shows only ‹, 「Add Media」 and the camera button; no 「?」 or other entry opens the photo tips sheet.
摘要：從範本進入的 Add Media 只有 ‹、標題與相機鈕，沒有可開啟拍照建議的「?」。
{16.9.0_cra01_add_media_header.jpg} {16.9.0_cra01_add_media_scrolled.jpg}

Expect Result:
PM to decide whether Add Media has a 「?」 that opens this template's photo tips, as Jira asks; the Design draws none.
摘要：請 PM 決定 Add Media 是否要有開啟該範本拍照建議的「?」（Jira 要求，Design 未畫）。
Spec string: 「每個 template 會有 chip & media room "?" 都可以打開 recommendation page」

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Jira PDRA-661 description (UI: the chip and the media room 「?」 both open the recommendation page) -
https://cyberlinkcorp.atlassian.net/browse/PDRA-661
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), Add Media board (no 「?」 drawn, ic_info layer hidden) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2556
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Cinematic-Reel-Recommendation-R1_16.9.0_images/01_ISS-CRA-01/`

---


## DRA262611P0317

PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Photo tips headings are split from their bars in Arabic, Persian and Hebrew

Batch: `library/pdr/cinematic-reel-recommendation/android/ebugs/2026-11-25`

## 2. ISS-CRA-04 — In Arabic, Persian and Hebrew the photo tips headings sit at the right while their bars stay at the left  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-054, TC-055, TC-064, TC-065, TC-066, TC-067 (observations; the rows passed as written)  ·  **Reproduce:** 18/18 sheets  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** Visible layout defect, RD. In the three right-to-left languages the app carries (APK sets ar, fa, iw; run with ar-EG, fa-IR, he-IL) the sheet is drawn half mirrored: the heading text view spans the sheet's width (page source: tv_cine_story_photo_tips_recommendation / …_avoid at x 75, width 936) and its word is aligned to the right edge (「توصية」 / 「تجنّب」, 「پیشنهاد」 / 「اجتناب کنید」, 「המלצה」 / 「הימנע」), while the coloured bar that marks the heading stays at the left edge, about 900 px away from its word; the picture rows still start from the left and the Avoid row still scrolls from the left. The Design draws each heading as a bar with its word directly beside it. Either mirror the whole sheet (bar beside the word at the right, rows from the right) or keep the heading beside its bar; the half state is wrong either way, so it is filed although the Design draws no right-to-left frame. Same family on the template page: the card's name and description are left-aligned (attached as context, cra04_ar_card). The rows passed because they quote no alignment. All six sheets in each language (18/18). No log: layout.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Photo tips headings are split from their bars in Arabic, Persian and Hebrew
```

**Description:**

```
Repro Steps:
1. Set the phone's system language to العربية
2. Launch the APP
3. Tap 「منشئ الريلز」 on the Launcher
4. Tap 「View photo tips」 on the first template card
5. Check the two headings on the sheet

Result:
Each heading word is at the sheet's right edge while its coloured bar stays at the left edge (ar, fa, he).
摘要：阿拉伯文、波斯文、希伯來文下，兩個標題文字靠右，標題色條卻留在最左邊。
{16.9.0_cra04_ar_sheet.jpg} {16.9.0_cra04_fa_sheet.jpg} {16.9.0_cra04_he_sheet.jpg} {16.9.0_cra04_ar_card.jpg}

Expect Result:
Each heading word sits directly beside its coloured bar, as the Design draws, in right-to-left languages too.
摘要：由右至左的語系下，標題文字也應如 Design 緊鄰其色條。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (each heading drawn as a bar with its word beside it) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Cinematic-Reel-Recommendation-R2_16.9.0_images/02_ISS-CRA-04/`

---


## DRA262611P0318

PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Danish photo tips caption 「Bevægelsesfornemmelse」 breaks mid-word

Batch: `library/pdr/cinematic-reel-recommendation/android/ebugs/2026-11-25`

## 3. ISS-CRA-05 — In Dansk the photo tips caption 「Bevægelsesfornemmelse」 is broken inside the word, leaving a lone 「e」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-071  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** Visible layout defect, RD (the caption's words are the sheet's and correct: I2V Recommendation › Localization, column DAN, 「Bevægelsesfornemmelse」; what is wrong is how it is drawn). On the 「Hurtigt Klip」 (Fast Cut) sheet the first Anbefaling caption is one word wider than its 397 px caption box (page source: tv_photo_tip_name 69,1448,397,88) and wraps inside the word with no hyphen: 「Bevægelsesfornemmels」 on line 1 and 「e」 alone on line 2. Every other caption in Danish and in the other 27 languages wraps between words or fits (Norsk 「Bevegelsesfølelse」 fits on one line). A smaller text size for a single long word, hyphenation, or a wider caption box would fix it; RD's choice. No log: layout.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Danish photo tips caption 「Bevægelsesfornemmelse」 breaks mid-word
```

**Description:**

```
Repro Steps:
1. Set the phone's system language to Dansk
2. Launch the APP
3. Tap 「Filmiske reels」 on the Launcher
4. Swipe the template cards to the 「Hurtigt Klip」 card
5. Tap 「View photo tips」 on that card
6. Check the caption under the first picture

Result:
The caption is drawn 「Bevægelsesfornemmels」 with a lone 「e」 on a second line, broken inside the word.
摘要：丹麥文第一張圖的說明在單字中間斷行，第二行只剩一個「e」。
{16.9.0_cra05_da_caption.jpg}

Expect Result:
The caption 「Bevægelsesfornemmelse」 is drawn whole, not broken inside the word.
摘要：說明文字「Bevægelsesfornemmelse」應完整顯示，不在單字中間斷行。
Spec string: 「Bevægelsesfornemmelse」

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: I2V Recommendation, Localization tab (column DAN, Sense of Motion) -
https://docs.google.com/spreadsheets/d/1YyFe5x8zboz3YefOwZDGz05z1Az1a1W-R4bzkUaM1YE/edit?gid=1314494718#gid=1314494718
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (caption under each picture) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Cinematic-Reel-Recommendation-R2_16.9.0_images/03_ISS-CRA-05/`

---

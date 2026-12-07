# TR261130-0104 — ETHAN_HSU's 31 bugs: filed descriptions (from the spec agent v2 drafts)

## DRA262610P0329

PDR-A 16.8.0 - [AIAgent] AI Mini Drama: X on 「Your characters are ready」 still applies the looks and commits the cast

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 6. ISS-AMDA-08 — Closing the ready sheet with X still applies the looks and commits the cast  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-121, O-1  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-106 (Design flow arrow 2811-90144: X on Finish your characters closes back to Choose Character and the generated looks are not applied). TC-121 (The Final Reel, 17:45): 「Your characters are ready」 › X → Leo's slot keeps the new look; Choose Character X › 「Leave without finishing?」/「…your picks won't be saved.」 › Leave → the chat had already committed the whole cast and moved on (「The characters look great! Ready to create the storyboard?」 + Create storyboard ◆31). O-1 (Corner Stall Rivalry, 17:36): after Leave anyway and Choose Character X › Leave the picks were saved anyway and no Characters Result card was posted (also after reopening). Charged 4 for the look (TC-121), as expected.

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent] AI Mini Drama: X on 「Your characters are ready」 still applies the looks and commits the cast
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama at 「Choose your characters」
5. Pick looks for all but one character
6. Tap ✓
7. Tap Generate
8. Wait for 「Your characters are ready」
9. Tap X on the sheet
10. Tap X in Choose Character
11. Tap Leave
12. Check the result

Result:
X keeps the new look in the slot, and after Leave the chat has already committed the whole cast.
摘要：點 X 後新外觀仍套用到角色，離開後聊天已確認整組角色。
{16.8.0_amda08_ready.jpg} {16.8.0_amda08_applied_after_x.jpg} {16.8.0_amda08_cast_committed.jpg} {16.8.0_amda08_o1_no_cast_card.jpg}

Expect Result:
X closes the sheet back to Choose Character without applying the generated looks; Leave saves no picks.
摘要：X 應回到選角畫面且不套用生成外觀；選擇 Leave 不應儲存選角。

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama Design spec, flow arrow 2811-90144 (R-106) - https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90144
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/06_ISS-AMDA-08/`

---


## DRA262610P0331

PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Asking to change a character shows a different question and a single chip

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 8. ISS-AMDA-10 — Asking to change a character: wrong question and a single chip  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-348  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-254 (PM update board 7, 10/16: 「Sure! Which character would you like to change?」 with 2–4 option chips). A2-b 18:03: Iris first says 「Updating character appearance to look older.」, then 「Which character would you like to make older?」 with ONE chip 「Leo Vance (currently 18)」 and 「More ideas」; the other two cast members appear only after More ideas. Related, not duplicate: DRA262610P0092 ([SPEC], TRCreated: AI prompts to modify characters in chat).

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Asking to change a character shows a different question and a single chip
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama whose characters are all set (no storyboard yet)
5. Type Can you change one of the characters to look older?
6. Tap Send
7. Wait for Iris's question
8. Check the result

Result:
Iris asks 「Which character would you like to make older?」 with one chip (Leo Vance) and More ideas.
摘要：Iris 的提問文案與規格不同，且只提供一個角色選項。
{16.8.0_amda10_one_chip.jpg} {16.8.0_amda10_more_ideas.jpg}

Expect Result:
Iris asks 「Sure! Which character would you like to change?」 with 2–4 character chips.
摘要：應以規格文案詢問要改哪位角色，並提供 2–4 個選項。
Spec string: 「Sure! Which character would you like to change?」

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), Update board 7 board (10/16) - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/08_ISS-AMDA-10/`

---


## DRA262610P0339

PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Delete character dialog body differs from the spec text

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 16. ISS-AMDA-19 — Delete character dialog body differs from the spec  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-058  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-049 (PM main flow: 「Delete this character?」 / 「This character will be permanently deleted and can't be recovered.」, Cancel / Delete). A2-c1 18:48: title and buttons match; the body reads 「This character and its images will be deleted and can't be recovered. Projects already using it are not affected.」 (Cancel tapped, nothing deleted). Related, not duplicate: DRA262610P0130 (no edit / version actions).

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Delete character dialog body differs from the spec text
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama at 「Choose your characters」
5. Tap a character slot
6. Tap a Mine character
7. Tap ⋮
8. Tap Delete
9. Check the result

Result:
The body reads 「This character and its images will be deleted and can't be recovered. Projects already…」
摘要：刪除角色對話框內文與規格不同，多了圖片與專案的說明。
{16.8.0_amda19_body.jpg}

Expect Result:
The body reads 「This character will be permanently deleted and can't be recovered.」
摘要：內文應與規格一致：角色將永久刪除且無法復原。
Spec string: 「This character will be permanently deleted and can't be recovered.」

[AI Recommendation]
Title: Delete this character?
Body: This character will be permanently deleted and can't be recovered.
Buttons: Cancel / Delete

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), Main flow board - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/16_ISS-AMDA-19/`

---


## DRA262610P0340

PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Storyboard and video generation skip the 10/22 stage messages and charge per image

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 17. ISS-AMDA-20 — Storyboard and video jobs skip the 10/22 stage messages and charge per image  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-377, TC-405  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-279 / R-317 / R-320 / R-316 (PM Figma 10/22 §13.24, node 4422:2, RD to confirm per PM Open questions #20). Storyboard (A2-d1 19:21:37, Quiet Sanctuary ◆31): no 「I'll create a storyboard - give me a moment...」; the skeleton reads 「Thinking…」 (stage ①, pill unchanged — correct) then 「Creating your scene…」 (not 「Preparing your scenes…」 / 「Creating your storyboard…」); the pill drops 3 per image (1209, 1206 … 1181) and Credit Details books 10 Text to Image −3 + 1 Text to Speech −1 rather than one charge. Video (A2-g1 21:56:44, Workplace Romance (2)): 「Thinking…」 then 「Configuring video settings and generating video.」 (not 「I'll create a video - give me a moment...」 / 「Advancing the mini drama production.」), no 「Making your video…」 at the charge. Existing Android tickets, not this entry: the 「Create storyboard」 user bubble (DRA262610P0122 / P0197), the blank 「Here's your drama.」 card (DRA262610P0226), the 3-credit image rate (DRA262610P0198).

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Storyboard and video generation skip the 10/22 stage messages and charge per image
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
7. Watch the chat and the credit pill until the storyboard is shown
8. Check the result

Result:
No 「I'll create a storyboard…」; the card reads 「Thinking…」 then 「Creating your scene…」; the pill drops per image.
摘要：分鏡生成未顯示 10/22 規格的兩階段訊息，點數逐張扣除。
{16.8.0_amda20_thinking.jpg} {16.8.0_amda20_creating_scene.jpg} {16.8.0_amda20_video_stage1.jpg} {16.8.0_amda20_video_stage2.jpg}

Expect Result:
「I'll create a storyboard - give me a moment...」, 「Preparing your scenes…」, 「Creating your storyboard…」.
摘要：應依 10/22 規格顯示兩階段訊息，於「Creating your storyboard…」時一次扣點。
Spec string: 「Preparing your scenes…」 / 「Creating your storyboard…」 / 「Advancing the mini drama production.」 / 「Making your video…」

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), 1002 update board - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
Spec Link: AI Mini Drama PM spec, Figma 10/22 update §13.24 (Storyboard / Video in two stages) - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=4422-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/17_ISS-AMDA-20/`

---


## DRA262610P0346

PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Storyboard and video dramas reopen at the outline, not their latest stage

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 23. ISS-AMDA-27 — Saved dramas reopen at the outline instead of their latest stage  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-113  ·  **Reproduce:** 2/3  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-098 (Design Recent Task: each drama reopens at its latest stage). A2-e 21:2x: Bitter Cold (storyboard + 「Characters updated!…」 ◆19 card) and Quiet Sanctuary (video + full episode, 「Create Next Episode」) open at the top of the outline / Characters Result with ↓ shown; their storyboard / video stage is reached only with ↓. Corporate rivals (storyboard + video settings) opens at the bottom, as expected. iOS lead DRI261896P0032 (iOS, closed) reproduces on Android. The lost cast / characters card is ISS-AMDA-28.

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Storyboard and video dramas reopen at the outline, not their latest stage
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama with a finished video
5. Check the result

Result:
Storyboard- and video-stage dramas reopen at the top of the outline with ↓ shown, not at their latest stage.
摘要：已有分鏡或影片的劇從歷史開啟時停在大綱頂部，而非最新階段。
{16.8.0_amda27_storyboard_drama.jpg} {16.8.0_amda27_video_drama.jpg}

Expect Result:
Each drama reopens at its latest stage (the storyboard or the video), at the bottom of the chat.
摘要：每部劇應開啟在最新階段（分鏡或影片），即聊天底部。

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama Design spec, Recent Task board - https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=116-7873
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/23_ISS-AMDA-27/`

---


## DRA262610P0351

PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Returning from History, Choose Character or Full Edit keeps the old scroll position

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2`

## 28. ISS-AMDA-32 — Returning from History, Choose Character or Full Edit keeps the old scroll position  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-101, TC-102, TC-311  ·  **Reproduce:** 4/4  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** R-089 / R-173 (PM 1002 update §13.2 as changed 10/20: after History, Character Library or Full Edit the chat opens at the bottom, replacing 「keep the position」). A2-e: History ← and system Back (TC-101), Choose Character › Cancel (TC-102); A2-g3: Full Edit › Back (TC-311): each time the chat came back at the earlier scrolled-up position with ↓ shown. iOS lead DRI261896P0029 (iOS, TRCreated) asked for the old rule.

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Returning from History, Choose Character or Full Edit keeps the old scroll position
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama with a finished storyboard
5. Scroll up to the outline card
6. Tap History
7. Tap ←
8. Check the result

Result:
Coming back from History, Choose Character or Full Edit, the chat stays at the earlier scrolled-up position.
摘要：從歷史、選角或完整編輯返回時，聊天停在先前捲動的位置。
{16.8.0_amda32_history.jpg} {16.8.0_amda32_choose_character.jpg} {16.8.0_amda32_full_edit.jpg}

Expect Result:
The chat opens at the bottom (newest message) after History, Character Library or Full Edit.
摘要：依 10/20 規格，返回後聊天應顯示在底部（最新訊息）。

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), 1002 update board - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
<Claude Reviewed>
```

**Images:** `20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0_images/28_ISS-AMDA-32/`

---


## DRA262610P0417

PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Leaving a scene regenerate shows a raw 「MiniDrama FAIL」 debug toast

Batch: `library/pdr/ai-mini-drama/android/ebugs/2026-10-30-a7`

## 3. ISS-AMDA-62 — Scene regenerate shows a raw debug toast to the user  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-428, TC-275, O-2  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.8.0.2610212

> **QA note — not pasted into eBug.** QA rule 7 (R-149, team rule: every product-authored text is free of errors and untranslated strings) on the PM update 6 / Design storyboard failure states, which give the user-facing copy (「Couldn't create image」 card) and no toast. Seen twice in A7-d1/d2: (1) Art of Falling Scene 4 regenerating › X › Leave anyway 19:16:45 → toast 「MiniDrama FAIL [scene regenerate]: turn failed」 (logcat cancel_turn, final_state=cancelled; nothing charged); (2) Romance (1) Scene 5 › Edit › Done › Regenerate Image with Wi-Fi off 20:14:40 → toast 「MiniDrama FAIL [scene regenerate]: shot=beat_1bcf94cc | turn failed」 (logcat final_state=block; the service-busy copy on that path is DRA262610P0123, not repeated). Related, closed: DRA262610P0212 (Close — the same raw 「MiniDrama FAIL」 toast after stopping the outline); the toast is back on the scene-regenerate path, so this is a new entry naming it (closed-ticket rule, user 2026-10-28).

**Short Description:**

```
PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Leaving a scene regenerate shows a raw 「MiniDrama FAIL」 debug toast
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Mini Drama on the Launcher
3. Tap History
4. Tap a drama whose storyboard has a failed scene
5. Tap the failed scene on the Storyboard Result card
6. Tap Edit
7. Tap Regenerate Image
8. Tap X while the image regenerates
9. Tap Leave anyway
10. Look at the bottom of the chat
11. Check the result

Result:
Back in the chat a toast reads 「MiniDrama FAIL [scene regenerate]: turn failed」.
摘要：聊天出現除錯 toast「MiniDrama FAIL … turn failed」。
{16.8.0_amda62_debug_toast.jpg} {16.8.0_amda62_log.txt}

Expect Result:
No debug text reaches the user; a stopped regenerate shows no error toast.
摘要：不應向使用者顯示除錯文字。

Note:
Device: Sony Xperia 10 III (XQ-BT52) / Android 12
Spec Link: AI Mini Drama PM spec (AI Mini Drama - PM Spec 20261021.pdf), Update board 6 (Error) board - https://www.figma.com/design/44RyrcOcWi2MvhGci9bO5F/AI-Mini-Drama?node-id=2016-2
Spec Link: AI Mini Drama Design spec, Storyboard board - https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=116-7873
Related: DRA262610P0212 (Close)
<Claude Reviewed>
```

**Images:** `20261030_eBug_drafts_AI-Mini-Drama-A7_16.8.0_images/03_ISS-AMDA-62/`

---


## DRA262611P0077

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Tapping Enhance with no network shows nothing at all

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 7. ISS-VEA-07 — Offline, 「Enhance」 does nothing: no message, no dialog  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-100  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-079 (PM pm-draft-logic C2 order Pro → network → balance; C3 [建議] toast 「Upload failed. Check your connection and try again.」). The copy is a PM proposal, so a different message would be a PM question; the finding is that there is none: both taps (18:19:27, 18:19:55) left the panel unchanged with no toast or dialog (6 screencaps over 4 s identical, dumpsys window only VideoEnhanceSetupActivity), while logcat logs getCreditRemain UnknownHostException on credit-stage. Nothing uploaded or charged (balance 27852 before and after), so only the feedback is missing. Wi-Fi turned off over USB with no mobile data; on again right after. Reviewer: hold as a PM question if you read C3 as the only basis.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Tapping Enhance with no network shows nothing at all
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a short video in Add Media
4. Turn Wi-Fi off
5. Tap 「Enhance」
6. Wait 5 seconds
7. Check the result

Result:
Nothing happens: no toast, no dialog; the panel stays as it was.
摘要：離線時按 Enhance 完全沒有反應，沒有任何提示或對話框。
{16.9.0_vea07_panel_offline.jpg} {16.9.0_vea07_after_tap_nothing.jpg} {16.9.0_vea07_log.txt}

Expect Result:
A message says the upload cannot start; the panel stays and nothing is charged.
摘要：應提示無法上傳，面板保留且不扣點。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance PM spec, Logic 補充 · 對齊 Design 26.09 v2 (9/29) board (C2 check order, C3 offline toast [建議]) - https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=405-1108
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/07_ISS-VEA-07/`

---


## DRA262611P0079

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Home during upload ends the task but charges 30 credits, refunded 3 h later

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 9. ISS-VEA-09 — Home during the upload ends the task but charges 30 credits; the refund comes about 3 h later  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-115, O-13, O-29  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-089 (Design ds-main-flow arrow 3293-13681 and PM §8 「成功上傳＝commit 點・扣 credit」: the balance drops when the upload finishes) and R-142 / KP-007 (a failed generation refunds at once, team rule). R-090 (backgrounding = cancel, no charge) is PM C3 [建議] (Q-18; the row note says decide with the user before filing). ve-real-gopro-1080p50 (14.26 s, Enhance 30): Enhance 18:44:32, Home 18:44:35 at 0%, reopened from Recents 18:45:16: no processing dialog and no new card, as expected, but 27638 → 27608 and Credit Details 「Video Enhancer -30 / 2026/11/10 18:44」. Logcat: create session 200 at 18:44:34 (the charge, O-13: every charge is stamped at the Enhance tap, before transcode and upload), transcode on in the background until 18:44:47, then UnknownHostException 「demo.myedit.online」, no S3 upload. A 「Generation failed, credits returned +30」 row came only at 22:00 (and one at 21:40 for the TC-113 Leave task; these are the account's only two Video Enhancer −30 rows), with no app call in logcat around them: about 3 h 16 min after the charge. The task also left a failed 「Retry」 card (ISS-VEA-13). The TC-113 Leave charge itself follows the Design dialog (Q-2, PM question).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Home during upload ends the task but charges 30 credits, refunded 3 h later
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 14 s 1080p video in Add Media
4. Read the credit balance on the pill
5. Tap 「Enhance」
6. Press Home while 「Video uploading...」 shows
7. Wait 10 seconds
8. Reopen PowerDirector from Recents
9. Tap the Pro tab
10. Tap the credit balance
11. Tap 「Details」
12. Check the result

Result:
No task is made, but 30 credits are taken at once; the refund row appears only at 22:00, 3 h later.
摘要：按 Home 後任務未上傳也沒有結果，卻立即扣 30 點；退款約 3 小時後才出現。
{16.9.0_vea09_home_during_upload.jpg} {16.9.0_vea09_reopened_no_task.jpg} {16.9.0_vea09_ledger_minus30.jpg} {16.9.0_vea09_refund_2200.jpg} {16.9.0_vea09_refund_2140.jpg} {16.9.0_vea09_log.txt}

Expect Result:
Nothing is charged until the upload reaches the server; a task that never uploads costs nothing.
摘要：上傳完成前不應扣點；未上傳的任務不應扣點（或立即退款）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (arrow 3293-13681: upload done → Recent task, balance drops) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13681
Spec Link: AI Video Enhance PM spec, 失敗與退款 board - https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=369-441
Spec Link: AI Video Enhance PM spec, 主線 - 選片到拿到成品 board (§8 成功上傳＝commit 點・扣 credit) - https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=369-438
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/09_ISS-VEA-09/`

---


## DRA262611P0083

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Cancelled task leaves a card of length 「3961:06:40」 with Retry

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-10-r1`

## 13. ISS-VEA-13 — A task cancelled during the upload stays in Recent task as a card of length 「3961:06:40」 with 「Retry」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** O-11, O-18  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-140 / R-142 (Design ds-alt-exception Generation Failed and ds-routing 失敗卡片: a failed task's card shows an 「Error」 thumbnail and 「View Details」; there is no Retry) and R-111 (a card shows its video length). Both gopro tasks of R1-e that never finished uploading (TC-113 「Leave」 18:38, TC-115 Home 18:44) stay in Recent task as cards with a blank placeholder thumbnail, the length 「3961:06:40」 (not the 14 s source) and 「Retry」, no 「View Details」 (Retry not tapped). The server later treated both as failed (「Generation failed, credits returned +30」 21:40 / 22:00, ISS-VEA-09). TC-113 expects no completed result, which holds.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Cancelled task leaves a card of length 「3961:06:40」 with Retry
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 14 s 1080p video in Add Media
4. Tap 「Enhance」
5. Tap 「Cancel」 while 「Video uploading...」 shows
6. Tap 「Leave」
7. Tap the Recent task icon at the panel's top right
8. Check the result

Result:
A card with a blank thumbnail, length 「3961:06:40」 and 「Retry」 is listed for the cancelled task.
摘要：取消的任務在 Recent task 留下長度「3961:06:40」、空白縮圖並帶 Retry 的卡片。
{16.9.0_vea13_cancelled_card.jpg} {16.9.0_vea13_two_failed_cards.jpg}

Expect Result:
A failed card shows the 「Error」 thumbnail, 「View Details」 and no Retry, with a real length.
摘要：失敗卡片應顯示 Error 縮圖與 View Details（無 Retry），長度正確。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Alternative & Exception board (Generation Failed card) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-15052
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Routing Logic board (失敗卡片) - https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-14560
<Claude Reviewed>
```

**Images:** `20261110_eBug_drafts_Video-Enhance-R1_16.9.0_images/13_ISS-VEA-13/`

---


## DRA262611P0086

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Demo page description is AI Reframe's text, not Video Enhance's

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b`

## 1. ISS-VEA-16 — The Demo page description is AI Reframe's text, not a description of Video Enhance  ·  Class: UI  ·  Severity: S2  ·  Owner: PM

**Report step:** TC-011  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** Held in batch 1 (PQ-4); filed under the 2026-11-11 rule (a visible defect is filed, not held). R-007 (Design ds-main-flow Demo frame and PM pm-draft-logic A1 [衝突]). The app's tv_sub_title reads AI Reframe's description, which is plainly another feature's text whatever Q-1 decides. Owner PM by the text rule (user, 2026-11-11): the Design frame itself carries the same AI Reframe sentence, so the spec's own text must change before RD can fix the app; PM A1's proposal is quoted as a proposal. This entry also carries Q-1 (not filed separately). Seen on the first Demo page of R1-a and again after the TC-014 reset (2026-11-11).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Demo page description is AI Reframe's text, not Video Enhance's
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Read the description under the title 「AI Video Enhance」 on the Demo page
4. Check the result

Result:
The Demo page describes AI Reframe: 「AI reframe your video for any aspect ratio, then fine-tune the crop in real time.」
摘要：Demo 頁說明文字為 AI Reframe 的文案，並非 Video Enhance 的說明。
{16.9.0_vea16_demo_reframe_text.jpg}

Expect Result:
It describes Video Enhance (PM A1 proposal: 「Make blurry, noisy or dark videos look sharp and clear.」; Q-1).
摘要：說明文字應描述 Video Enhance（PM 提案文案見上，Q-1）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Demo page frame: the description is AI Reframe's text) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
Spec Link: AI Video Enhance PM spec, Logic 補充 · 對齊 Design 26.09 v2 (9/29) board (A1 [衝突]: proposed description) -
https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=405-1108
<Claude Reviewed>
```

**Images:** `20261111_eBug_drafts_Video-Enhance-R1b_16.9.0_images/01_ISS-VEA-16/`

---


## DRA262611P0093

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: 「Up to 8 minutes in Standard mode」 bubble covers Preview time and play

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b`

## 9. ISS-VEA-25 — The 「Up to 8 minutes in Standard mode」 bubble covers the Preview time and play button  ·  Class: UI  ·  Severity: S2  ·  Owner: PM

**Report step:** O-5, TC-044  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** **Open question filed to PM for a decision.** Report PQ-15 (O-5c); filed to PM under the 2026-11-11 rule. R-054 (Design ds-ai-video-enhance: the bubble when the handle reaches the limit) does not place it against the Preview bar. ve-1230 in Standard, right handle dragged to the screen edge: the bubble shows while held and after release, over the Preview's time and play button (TC-044 Pass on the bubble itself).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: 「Up to 8 minutes in Standard mode」 bubble covers Preview time and play
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 12:30 video in Add Media
4. Drag the right trim handle to the right screen edge
5. Look at the Preview bar
6. Check the result

Result:
The bubble 「Up to 8 minutes in Standard mode」 sits over the Preview's time and play button.
摘要：「Up to 8 minutes in Standard mode」提示泡泡蓋住預覽列的時間與播放鍵。
{16.9.0_vea25_bubble_covers_preview.jpg}

Expect Result:
PM to decide where the bubble sits so the Preview time and play stay visible (no frame places it).
摘要：請 PM 決定提示泡泡的位置，避免遮住預覽時間與播放鍵。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance (settings) board (Mode 長度上限 bubble) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
<Claude Reviewed>
```

**Images:** `20261111_eBug_drafts_Video-Enhance-R1b_16.9.0_images/09_ISS-VEA-25/`

---


## DRA262611P0099

PDR-A 16.9.0 - [AIAgent][UX] AI Video Enhance: Timeline clip over 8:00 opens the panel capped at 08:00, no split toast

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b`

(draft section not matched by title: the filed text is in `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b/` (filed_bugcodes.md) and the R2 / R3 / R4 drafts there; grep the bug code or its title)

## DRA262611P0101

PDR-A 16.9.0 - [AIAgent] AI Video Enhance: 8K video is converted to Full HD; panel shows a black Preview, 「0fps · 1080p」

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-11-r1c`

## 1. ISS-VEA-34 — An 8K video is converted to Full HD before the panel, which then shows a black Preview, 「0fps · 1080p」 and disabled fps chips  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-022 (step 3)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611091

> **QA note — not pasted into eBug.** R-196 / R-044 (Design ds-ai-video-enhance 預設值規則: Resolution 「選不低於來源解析度的最小選項；來源超過最高選項時取最高」, lookup 1081p → 4K; REQ-011). The same row's 1440p and 4K steps open the panel with 4K and the right badge (「30fps · 1440p」, 「30fps · 2160p」), so only 8K goes wrong. ve-res8k.mp4 is HEVC 7680 × 4320, 30 fps, 2.000 s; tapping it shows the editor's 「Converting for Better Performance」 dialog (its text is about the editor's overlay track), the log shows the HEVC source re-encoded to H.264 (17:19:12–17:19:16), and the panel then opens on the converted copy: black Preview, badge 「0fps · 1080p」, every fps chip disabled, 1080p price (「Charge 2 credits per second」, Enhance 4). PM E1 [待確認] (≤ 4K, larger greyed with a toast) is older than the Design and still open (Q-13); either way the panel shown is wrong, so this is filed as a defect, not held. Related, not duplicates: DRA262611P0073 (「0fps」 for stock and Timeline sources, another cause), DRA262611P0089 (Q-13 for under 1 s and MKV). Reproduced once (R1-a); not rerun since.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: 8K video is converted to Full HD; panel shows a black Preview, 「0fps · 1080p」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 2 s 8K (7680 × 4320) HEVC 30 fps video in Add Media
4. Tap 「OK」 on 「Converting for Better Performance」
5. Wait for the panel
6. Check the result

Result:
After a Full HD conversion the panel shows a black Preview, 「0fps · 1080p」, no fps chips and the 1080p rate.
摘要：8K 影片先轉成 Full HD，面板預覽全黑、顯示「0fps · 1080p」，fps 不可選，以 1080p 計價。
{16.9.0_vea34_8k_converting_dialog.jpg} {16.9.0_vea34_8k_panel_black.jpg} {16.9.0_vea34_4k_panel_ok.jpg} {16.9.0_vea34_log.txt}

Expect Result:
The panel opens like for a 4K video: Preview shows it, badge 「30fps · 4320p」, fps chips enabled, 「4K」 selected.
摘要：8K 影片應如 4K 影片正常開啟：預覽正常、標示「30fps · 4320p」、可選 fps，解析度預設 4K。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance (settings) board (預設值規則: Resolution takes the highest option when the source is above it) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
<Claude Reviewed>
```

**Images:** `20261111_eBug_drafts_Video-Enhance-R1c_16.9.0_images/01_ISS-VEA-34/`

---

# Not raised in this batch

| Item | Where it stands |
|---|---|
| TC-022 steps 1–2 (1440p, 4K) | Pass under table v5: 4K selected, right badge |
| TC-022 steps 4–5 (under 1 s, MKV) | Filed in batch 2 as DRA262611P0089 (Q-13) |
| The editor dialog's text on the Video Enhance path (「…on the video overlays track…」) | Part of this entry's Result (the dialog belongs to the conversion); not a separate bug |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-022 | Fail | defect | 1. ISS-VEA-34 (step 3); steps 4–5 filed DRA262611P0089 (ISS-VEA-21) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1 |
| PM | — |


## DRA262611P0117



Batch: `None`

(draft section not matched by title: the filed text is in `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b/` (filed_bugcodes.md) and the R2 / R3 / R4 drafts there; grep the bug code or its title)

## DRA262611P0225

PDR-A 16.9.0 - [AIAgent][UX] Export: AIGC dialog opens after 「Produce」, not on 「Export」; Cancel returns to Produce

Batch: `library/pdr/aigc-watermark/android/ebugs/2026-11-17-r1`

## 14. ISS-AWA-14 — The export 「AIGC Watermark」 dialog opens after 「Produce」, and its 「Cancel」 returns to the Produce sheet  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-084, TC-085  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611161

> **QA note — not pasted into eBug.** Question for PM, filed for a decision (user-experience order of the flow, [AIAgent][UX] with BugBelong PM). R-043 / R-044 / R-045 (PM Export Flow, arrows 86:955 / 86:956; PM-only, no Design frame): Editor 「Export」 › dialog › 「Export」 › Produce sheet; 「Cancel」 stays in the editor (Q-7). The app opens the Produce sheet on 「Export」 and shows the dialog only after 「Produce」 (on Free after the Pro paywall when it shows), over the dimmed sheet; 「Cancel」 leaves the user on the Produce sheet. The dialog's content matches the PM word for word. Same order in TC-033 and TC-065.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Export: AIGC dialog opens after 「Produce」, not on 「Export」; Cancel returns to Produce
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap ☰ on the Launcher
3. Turn 「Remove AIGC Watermark」 Off
4. Tap the back button
5. Open a project that holds AI Anime content
6. Tap 「Export」
7. Tap 「Produce」
8. Tap 「Cancel」 on the dialog
9. Check the result

Result:
The dialog shows only after 「Produce」, and 「Cancel」 returns to the Produce sheet, not the editor.
摘要：對話框在按「Produce」之後才出現，按「Cancel」回到 Produce 面板而非編輯器。
{16.9.0_awa14_produce_sheet_first.jpg} {16.9.0_awa14_dialog_after_produce.jpg} {16.9.0_awa14_cancel_back_to_sheet.jpg}

Expect Result:
PM to decide: should 「Export」 open the dialog first (PM flow), with 「Cancel」 back to the editor?
摘要：請 PM 決定：是否應按「Export」即先出對話框，「Cancel」回編輯器。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Remove AIGC Watermark PM spec, pm-export (Export Flow) board (Export, then the AIGC Watermark dialog, then the Produce sheet; arrow 86:955) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=86-955
<Claude Reviewed>
```

**Images:** `20261117_eBug_drafts_AIGC-Watermark-R1_16.9.0_images/14_ISS-AWA-14/`

---


## DRA262611P0277



Batch: `None`

(draft section not matched by title: the filed text is in `library/pdr/video-enhance/android/ebugs/2026-11-11-r1b/` (filed_bugcodes.md) and the R2 / R3 / R4 drafts there; grep the bug code or its title)

## DRA262611P0280

PDR-A 16.9.0 - [AIAgent][DEU] AI Video Enhance: Panel title 「Video optimieren mit KI」 is truncated

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 1. ISS-VEA-47 — DEU: the panel title 「Video optimieren mit KI」 is cut to 「Video optimieren mit…」 beside the credit pill  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-327  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** de-DE as the per-app language (system en-US). The page source holds the whole title 「Video optimieren mit KI」; the view ellipsizes it to 「Video optimieren mit…」 on every panel visit (DEU-04-panel with the credit pill still empty, DEU-08-toast-pro and DEU-11-panel-trimmed with 30550; the image is DEU-11, after trimming to 00:09). Design VE · 02 draws the title 「AI Video Enhance」 between ‹ and the credit pill. The same title fits in 20 other languages (CHT … UKR); PTB, NLD, THA and ARA truncate it too, each its own bug (mui.md §4: one truncation bug per language). The Selected Length time bubble over the 「g」 of 「Ausgewählte」 is entry 9 (one layout bug).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][DEU] AI Video Enhance: Panel title 「Video optimieren mit KI」 is truncated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to German (de-DE) in Android's per-app language settings
3. Tap 「Videooptimierung」 on the Launcher
4. Tap 「Jetzt testen」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Check the panel title

Result:
The panel title reads 「Video optimieren mit…」: the end of 「Video optimieren mit KI」 is cut off beside the credit pill.
摘要：德文介面中，面板標題被截斷成「Video optimieren mit…」。
{16.9.0_vea47_deu_panel_title_ellipsized.jpg}

Expect Result:
The whole title 「Video optimieren mit KI」 shows beside the credit pill, as the Design's title 「AI Video Enhance」 does.
摘要：面板標題應完整顯示「Video optimieren mit KI」，不被截斷。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — DEU
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02 預設（已訂閱）: panel title 「AI Video Enhance」 beside the credit pill) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-31104
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/01_ISS-VEA-47/`

---


## DRA262611P0281

PDR-A 16.9.0 - [AIAgent][RUS] AI Video Enhance: fps chips 「30 кадров/сек」 wrap, grow and hide under 「Улучшить」

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 2. ISS-VEA-48 — RUS: the fps chips 「N кадров/сек」 wrap to two lines, grow taller than the Resolution chips and hide under 「Улучшить」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-330  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** ru-RU as the per-app language. RUS is the only language besides THA that localizes the fps value (「30 кадров/сек」; UKR keeps 「30fps」). The three fps chips wrap to two lines and grow to 145 px high against 96 px for the Resolution chips; on the panel as it opens their second line 「сек」 sits under the 「Улучшить ◆ 960」 button, so they read 「30 кадров/」, 「60 кадров/」, 「120 кадров/」 (RUS-04-panel); scrolled up, the whole text shows on two lines in taller chips (RUS-04c-panel-scrolled). Design VE · 02 draws one-line chips 「30fps」 「60fps」 「120fps」 the same height as the Resolution chips. The test's expectation (TC-330): the chips keep their size and place. Whether RUS should localize 「fps」 at all is TD-A12's question for THA (doubts table); the fix may be either a shorter value or a chip that fits it.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][RUS] AI Video Enhance: fps chips 「30 кадров/сек」 wrap, grow and hide under 「Улучшить」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Russian (ru-RU) in Android's per-app language settings
3. Tap 「Улучшение видео」 on the Launcher
4. Tap 「Попробовать」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Check the fps chips
7. Swipe the settings up
8. Check the fps chips

Result:
The fps chips wrap to two lines, taller than the Resolution chips; on opening, 「сек」 is hidden under 「Улучшить」.
摘要：俄文介面中，fps 選項換成兩行、比解析度選項高，剛開啟時第二行「сек」被「Улучшить」按鈕擋住。
{16.9.0_vea48_rus_fps_chips_under_enhance.jpg} {16.9.0_vea48_rus_fps_chips_two_lines.jpg}

Expect Result:
Each fps chip shows its whole label on one line, the Resolution chips' size (Design 「30fps」 「60fps」 「120fps」).
摘要：fps 選項應單行完整顯示，大小與解析度選項一致。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — RUS
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02 預設（已訂閱）: fps chips 30fps / 60fps / 120fps beside Resolution) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-31104
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/02_ISS-VEA-48/`

---


## DRA262611P0282

PDR-A 16.9.0 - [AIAgent][PTB] AI Video Enhance: Panel title 「Otimizador de vídeo por IA」 is truncated

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 3. ISS-VEA-49 — PTB: the panel title 「Otimizador de vídeo por IA」 is cut to 「Otimizador de vídeo …」 beside the credit pill  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-331  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** pt-BR as the per-app language. Page source 「Otimizador de vídeo por IA」, shown 「Otimizador de vídeo …」 beside the pill (30464) on every panel visit (PTB-04-panel, PTB-08-toast-pro, dimmed behind PTB-12 / PTB-13). Same defect as DEU, NLD, THA and ARA, filed per language (mui.md §4). The time bubble over the 「p」 of 「Comprimento」 is entry 9.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][PTB] AI Video Enhance: Panel title 「Otimizador de vídeo por IA」 is truncated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Portuguese (Brazil) (pt-BR) in Android's per-app language settings
3. Tap 「Otimização de vídeo」 on the Launcher
4. Tap 「Experimentar」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Check the panel title

Result:
The panel title reads 「Otimizador de vídeo …」: 「por IA」 is cut off beside the credit pill.
摘要：巴西葡萄牙文介面中，面板標題被截斷成「Otimizador de vídeo …」，看不到「por IA」。
{16.9.0_vea49_ptb_panel_title_ellipsized.jpg}

Expect Result:
The whole title 「Otimizador de vídeo por IA」 shows beside the credit pill, as Design's 「AI Video Enhance」 does.
摘要：面板標題應完整顯示「Otimizador de vídeo por IA」，不被截斷。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — PTB
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02 預設（已訂閱）: panel title 「AI Video Enhance」 beside the credit pill) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-31104
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/03_ISS-VEA-49/`

---


## DRA262611P0283

PDR-A 16.9.0 - [AIAgent][NLD] AI Video Enhance: Panel title 「Video verbeteren met AI」 is truncated

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 4. ISS-VEA-50 — NLD: the panel title 「Video verbeteren met AI」 is cut to 「Video verbeteren me…」 beside the credit pill  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-332  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** nl-NL as the per-app language. Page source 「Video verbeteren met AI」, shown 「Video verbeteren me…」 beside the pill (30444) on every panel visit (NLD-04-panel, NLD-05 … NLD-08, NLD-11, dimmed behind NLD-13). Same defect as DEU, PTB, THA and ARA, filed per language (mui.md §4). NLD's translation bugs are entries 7 and 8.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][NLD] AI Video Enhance: Panel title 「Video verbeteren met AI」 is truncated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Dutch (nl-NL) in Android's per-app language settings
3. Tap 「Video verbeteren」 on the Launcher
4. Tap 「Probeer nu」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Check the panel title

Result:
The panel title reads 「Video verbeteren me…」: the end of 「Video verbeteren met AI」 is cut off beside the credit pill.
摘要：荷蘭文介面中，面板標題被截斷成「Video verbeteren me…」。
{16.9.0_vea50_nld_panel_title_ellipsized.jpg}

Expect Result:
The whole title 「Video verbeteren met AI」 shows beside the credit pill, as the Design's title 「AI Video Enhance」 does.
摘要：面板標題應完整顯示「Video verbeteren met AI」，不被截斷。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — NLD
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02 預設（已訂閱）: panel title 「AI Video Enhance」 beside the credit pill) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-31104
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/04_ISS-VEA-50/`

---


## DRA262611P0284

PDR-A 16.9.0 - [AIAgent][THA] AI Video Enhance: Panel title, fps chips and clip toolbar label are truncated

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 5. ISS-VEA-51 — THA: the panel title is cut, the fps chips wrap and hide under the Enhance button, and the clip toolbar label loses 「AI」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-334  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** th-TH as the per-app language; one bug for all three Thai truncations (mui.md §4: a truncation bug lists every truncated string of its language). (1) Panel title: page source 「เครื่องมือปรับปรุงวิดีโอ AI」, shown 「เครื่องมือปรับปรุงวิดี…」 beside the pill (THA-04-panel … THA-08). (2) fps chips 「30 / 60 / 120 เฟรมต่อวินาที」 wrap to two lines and grow to 155 px against 100 px for the Resolution chips; on the opening view their second line 「วินาที」 is under 「ปรับปรุงประสิทธิภาพ ◆ 960」 (THA-04-panel; scrolled, THA-04b-panel-scrolled), as in RUS (entry 2). (3) Clip toolbar › 「ปรับปรุงประสิทธิภาพ」 group: the AI Video Enhance tool's label shows 「เครื่องมือ / ปรับปรุงวิดีโอ」 and loses its third line 「AI」 (THA-19b-enhance-group; page source 「เครื่องมือปรับปรุงวิดีโอ AI」). Design: VE · 02 for the title and chips, Entry Points › Timeline_default for the clip toolbar item 「AI Video Enhance」. The project was made in English with ve-0130-1080p60.mp4 (run-state.md setup). Whether Thai should localize 「fps」 is doubt TD-A12.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][THA] AI Video Enhance: Panel title, fps chips and clip toolbar label are truncated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Thai (th-TH) in Android's per-app language settings
3. Tap 「เครื่องมือปรับปรุงวิดีโอ AI」 on the Launcher
4. Tap 「ลองใช้เลย」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Check the panel title and the fps chips
7. Swipe the settings up
8. Check the fps chips
9. Tap ‹ on the panel
10. Tap ‹ on Add Media
11. Open a project with a video clip
12. Tap the clip on the timeline
13. Tap 「ปรับปรุงประสิทธิภาพ」 in the clip toolbar
14. Check the AI Video Enhance label

Result:
Title cut to 「…วิดี…」; fps chips wrap, grow and hide under the CTA; toolbar label loses its last line 「AI」.
摘要：泰文介面中，面板標題被截斷、fps 選項換兩行變高且被按鈕擋住、剪輯工具列標籤少了最後一行「AI」。
{16.9.0_vea51_tha_title_and_fps_chips.jpg} {16.9.0_vea51_tha_fps_chips_two_lines.jpg} {16.9.0_vea51_tha_toolbar_label_loses_ai.jpg}

Expect Result:
Title, fps chips and toolbar label show in full; the chips keep the Resolution chips' size (Design VE · 02).
摘要：標題、fps 選項與工具列標籤都應完整顯示，fps 選項大小與解析度選項一致。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — THA
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02 預設（已訂閱）: panel title and fps chips) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-31104
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Entry Points board (Timeline_default: clip toolbar 「AI Video Enhance」) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-14941
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/05_ISS-VEA-51/`

---


## DRA262611P0285

PDR-A 16.9.0 - [AIAgent][ARA] AI Video Enhance: Panel title 「تحسين الفيديو بالذكاء الاصطناعي」 is truncated

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 6. ISS-VEA-52 — ARA: the panel title 「تحسين الفيديو بالذكاء الاصطناعي」 is cut to 「تحسين الفيديو بالذكاء الا…」 beside the credit pill  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-338  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** ar-SA as the per-app language. The panel title is cut mid-word, 「تحسين الفيديو بالذكاء الا…」, beside the pill (30312) (ARA-04-panel); the Demo page shows the whole title on one line. The panel is not mirrored for RTL (‹ left, labels left-aligned) — that is doubt TD-W9 (Launcher, Demo and panel not mirrored while Recent task, Result and the bubbles are), not part of this bug. ARA's checkbox apostrophe is entry 7. Same truncation as DEU, PTB, NLD and THA, filed per language.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][ARA] AI Video Enhance: Panel title 「تحسين الفيديو بالذكاء الاصطناعي」 is truncated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Arabic (ar-SA) in Android's per-app language settings
3. Tap 「محسّن فيديو AI」 on the Launcher
4. Tap 「جرّبه الآن」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Check the panel title

Result:
The panel title reads 「تحسين الفيديو بالذكاء الا…」: the last word is cut off beside the credit pill.
摘要：阿拉伯文介面中，面板標題最後一個字被截斷。
{16.9.0_vea52_ara_panel_title_ellipsized.jpg}

Expect Result:
The whole title 「تحسين الفيديو بالذكاء الاصطناعي」 shows beside the credit pill, as Design's 「AI Video Enhance」 does.
摘要：面板標題應完整顯示，不被截斷。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — ARA
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (VE · 02 預設（已訂閱）: panel title 「AI Video Enhance」 beside the credit pill) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-31104
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/06_ISS-VEA-52/`

---


## DRA262611P0286

PDR-A 16.9.0 - [AIAgent][NLD][ARA][TRK] AI Video Enhance: Demo page 「Don't show again」 checkbox shows a stray apostrophe

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 7. ISS-VEA-53 — NLD, ARA, TRK: the Demo page checkbox 「Don't show again」 shows a stray apostrophe  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-321, TC-332, TC-338, TC-341  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** TC-321 (APK strings) flagged key `ai_video_anime_checkbox` in three languages; the walks saw each exactly as in the APK on the Video Enhance Demo page: NLD 「Niet' meer tonen」 (NLD-02-demo), ARA 「لا تظهر مرة أخرى'」 (ARA-02-demo), TRK 「Bir daha gösterme'」 (TRK-02-demo). The apostrophe is left over from the English 「Don't」. Tags in product.json order (NLD, ARA, TRK), one bug for the set (mui.md §4). TC-341 (TRK) was recorded Pass because the walk judged truncation; the string itself is TC-321's fail. No translation sheet: the expectation is the English string's meaning (Design 「Don’t show again」) without the stray mark. The same apostrophe is in `dont_show_message_again` for NLD 「Niet' meer weergeven」 and ARA 「لا' تظهر مرة أخرى」, but that key is not on any Video Enhance screen (held, below); RD may want to fix both keys together.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][NLD][ARA][TRK] AI Video Enhance: Demo page 「Don't show again」 checkbox shows a stray apostrophe
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Dutch (nl-NL) in Android's per-app language settings
3. Tap 「Video verbeteren」 on the Launcher
4. Check the checkbox label on the Demo page
5. Repeat steps 2–4 in Arabic (ar-SA) and Turkish (tr-TR)

Result:
The label has a stray apostrophe: NLD 「Niet' meer tonen」, ARA 「لا تظهر مرة أخرى'」, TRK 「Bir daha gösterme'」.
摘要：荷蘭文、阿拉伯文、土耳其文的 Demo 頁「Don't show again」勾選框文字多了一個撇號。
{16.9.0_vea53_nld_checkbox_apostrophe.jpg} {16.9.0_vea53_ara_checkbox_apostrophe.jpg} {16.9.0_vea53_trk_checkbox_apostrophe.jpg}

Expect Result:
The label means 「Don't show again」 with no stray mark (e.g. 「Niet meer tonen」, 「لا تظهر مرة أخرى」, 「Bir daha gösterme」).
摘要：勾選框文字應為正確翻譯，不應有多餘的撇號。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — NLD, ARA, TRK
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Demo page_Straight video: 「Don’t show again」 checkbox) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3294-23969
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/07_ISS-VEA-53/`

---


## DRA262611P0287

PDR-A 16.9.0 - [AIAgent][NLD] AI Video Enhance: Leave dialog title means 「stop editing?」, not 「leave?」

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-mui`

## 8. ISS-VEA-54 — NLD: the leave dialog asks 「…Stoppen Met Bewerken?」 (stop editing?) instead of whether to leave  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-321, TC-332  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** Key `video_enhance_v2_leave_title`. English 「Sure You Want to Leave?」 (Design, Cancel board: 「Cancel」 on VE · 03 Generating opens it, with 「Leave」 / 「Keep Uploading」); NLD shows 「Weet Je Zeker Dat Je Wilt Stoppen Met Bewerken?」 — 「Are you sure you want to stop editing?」 — over a body about leaving the page while the video uploads and buttons 「Verlaten」 / 「Doorgaan met uploaden」 (NLD-13-leave). It also keeps English title case (Dutch capitalises only the first word; doubt TD-E28 lists the same habit elsewhere). Seen exactly as in the APK. The run trimmed to a 10 s selection so a cancelled upload costs little; the dialog is the same at any length. Board: the user named node 3393-18282 「VE · 03 Generating」 on the Cancel board, from which the dialog opens.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][NLD] AI Video Enhance: Leave dialog title means 「stop editing?」, not 「leave?」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Dutch (nl-NL) in Android's per-app language settings
3. Tap 「Video verbeteren」 on the Launcher
4. Tap 「Probeer nu」 on the Demo page
5. Tap a 12:30 1080p 60 fps video in Add Media
6. Drag the right trim handle left to a 10 s selection
7. Tap 「Verbeteren」
8. Tap 「Annuleren」 on the upload dialog
9. Check the dialog title

Result:
The title reads 「Weet Je Zeker Dat Je Wilt Stoppen Met Bewerken?」 (stop editing?), not a question about leaving.
摘要：荷蘭文的離開對話框標題意思是「確定要停止編輯嗎？」，而不是「確定要離開嗎？」。
{16.9.0_vea54_nld_leave_title.jpg}

Expect Result:
The title asks whether to leave, as 「Sure You Want to Leave?」 (e.g. 「Weet je zeker dat je deze pagina wilt verlaten?」).
摘要：標題應譯為「確定要離開嗎？」的意思，與「Verlaten」按鈕一致。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — NLD
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Cancel board (VE · 03 Generating: 「Cancel」 opens 「Sure You Want to Leave?」) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3393-18282
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Video-Enhance-MUI_16.9.0_images/08_ISS-VEA-54/`

---


## DRA262611P0290

PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Photo tips chip and sheet sentence stay English in 繁中 and 日本語

Batch: `library/pdr/cinematic-reel-recommendation/android/ebugs/2026-11-24`

## 2. ISS-CRA-02 — In 繁體中文 and 日本語 the photo tips chip and the sheet's first sentence stay English  ·  Class: UI  ·  Severity: S2  ·  Owner: PM

**Report step:** TC-017, TC-018, O-3  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** Open question filed to PM for a decision (Q-2), text → `[AIAgent][UI]`, BugBelong PM (the spec must supply the text: no sheet gives a translation of the chip or the sentence; AGENTS.md 2026-11-11, text rule). TC-017 / TC-018 passed as written (the template name follows the app language, R-015; the rest is recorded under Q-2), but the mixed screen is plainly visible: in 繁體中文 the chip reads 「View photo tips」 and the sheet 「For best results with the 微電影畫境 template, follow this advice:」, while the headings (「建議」 / 「避免使用」), captions (「中距離取景」, 「畫面視覺豐富」, 「平面單調構圖」, 「有明顯文字或 Logo」, 「過度近景」) and button (「瞭解」) are Chinese; in 日本語 the chip and the sentence (「For best results with the マイクロシネマ template, follow this advice:」) stay English while headings 「推奨」 / 「NG」, captions 「中距離の構図」, 「細部が多い」, 「平面的な構図」, 「文字またはロゴが見える」, 「超クローズアップ」 and 「OK」 are Japanese. The Japanese captions show although the CMS picture list's JP column is empty, so the app holds translations the spec does not list; PM to confirm them too. Language set with `launch --lang zh-Hant|ja` (system locale; Launcher read 「AI電影感運鏡」 / 「AI シネマ動画」), reset to en-US after. Seen only on the Micro Cinema card; the sentence frame and the chip are shared by all six cards. No log: text, nothing failed.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Photo tips chip and sheet sentence stay English in 繁中 and 日本語
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set the phone's system language to 中文（繁體）
3. Switch back to PowerDirector
4. Tap 「AI電影感運鏡」 on the Launcher
5. Swipe the template cards to the 「微電影畫境」 card
6. Tap 「View photo tips」 on that card
7. Check the result

Result:
The chip and the sheet's first sentence stay English while headings, captions and the button are localized (zh-TW, ja).
摘要：繁中與日文下，提示標籤與面板首句仍是英文，標題、說明與按鈕則已翻譯。
{16.9.0_cra02_zh_card_chip.jpg} {16.9.0_cra02_zh_sheet.jpg} {16.9.0_cra02_ja_card_chip.jpg} {16.9.0_cra02_ja_sheet.jpg}

Expect Result:
PM to supply the chip and sentence in each app language; no spec gives them, and the JP captions are not in the CMS.
摘要：請 PM 提供標籤與首句的各語系文字；規格未提供，日文說明亦不在 CMS。

[AI Recommendation]
Chip (zh-TW): 「查看拍攝建議」
Sentence (zh-TW): 「想讓「微電影畫境」範本效果最好，請參考以下建議：」
Chip (ja): 「撮影のヒント」
Sentence (ja): 「「マイクロシネマ」テンプレートで最適な結果を得るためのアドバイス：」

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (chip and sentence drawn in English only) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
Spec Link: Cinestory CMS, Recommendation tab (picture list: JP and EN columns empty) -
https://docs.google.com/spreadsheets/d/1XoLgFmZ4YGRPIcfG6xRTtx_3HJ63-Xo5O3uKFWJaRGI/edit?gid=1744053327#gid=1744053327
<Claude Reviewed>
```

**Images:** `20261124_eBug_drafts_Cinematic-Reel-Recommendation-R1_16.9.0_images/02_ISS-CRA-02/`

---


## DRA262611P0292

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Failed task card shows the grey placeholder, not the 「Error」 thumbnail

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-r3`

## 1. ISS-VEA-39 — A task that failed on the server shows the grey placeholder, not the 「Error」 thumbnail  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-170  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611231

> **QA note — not pasted into eBug.** Held in R2 (found on 2611091, not re-exercised on 2611181), never filed; R3 reproduced it on 16.9.0.2611231 (TR261123-0070) on two real server failures (Android has no fault switch for Video Enhance): (1) the 21:54 task (ve-0130-1080p30, 01:30, ◆ 180, TC-152's run) uploaded for 70 min, then 「apply effect response code->401」 at 23:05:23; its card reads 「2026/11/24 · 1:30」 / 「View Details」 with the grey placeholder (TC-152-failed.png); (2) the 21:04 task (3.2 s 720p, ◆ 4) ended 「applyEffect status: Error null」 at 21:08:03 after a retried upload (O-8); its card (TC-170, 21:25) has 「View Details」 and no Retry, as expected, but the same placeholder. R-140 (Design Alternative & Exception, Generation Failed: Recent frame 3293:15910 draws an 「Error」 thumbnail with 「View Details」; Routing Logic 失敗卡片 「Error 縮圖 + View Details」; PM 失敗與退款). The placeholder is the one the upload-failed 「Retry」 cards use. Dedupe (Android, 2026-11-25): related, not the same, DRA262611P0083 (open, RD: a cancelled task's card with a nonsense length and Retry; its Expect also names the Error thumbnail, but its Result is the cancelled card): the 「888:53:20」 length on card (2) is P0083's symptom and is not repeated here; this entry is the server-failed card, whose length (1:30) and button (View Details) are right. Closed DRA262604-0094 (same failed task twice) and DRA242410-0021 (no View details button) are other symptoms.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Failed task card shows the grey placeholder, not the 「Error」 thumbnail
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 1:30 1080p video in Add Media
4. Tap 「Enhance」
5. Wait until the task fails on the server
6. Look at the failed task's card in Recent task
7. Check the result

Result:
The failed task's card (「View Details」, no Retry) shows the grey placeholder thumbnail, not the 「Error」 thumbnail.
摘要：伺服器端失敗的任務卡片顯示灰色預設縮圖，而非「Error」縮圖。
{16.9.0_vea39_401_card_placeholder.jpg} {16.9.0_vea39_error_card_placeholder.jpg} {16.9.0_vea39_log.txt}

Expect Result:
The failed task's card shows the 「Error」 thumbnail with 「View Details」 (R-140).
摘要：失敗任務卡片應顯示「Error」縮圖與 View Details。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Alternative & Exception board (Generation Failed: Recent card with the Error thumbnail) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-15910
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Routing Logic board (失敗卡片: Error 縮圖 + View Details) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-14560
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Video-Enhance-R3_16.9.0_images/01_ISS-VEA-39/`

---


## DRA262611P0293

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Failed task's 「View Details」 opens 「Need Help?」, not the error dialog

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-24-r3`

## 2. ISS-VEA-40 — 「View Details」 on a failed task opens 「Need Help?」 instead of the error dialog that says the credits were refunded  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-171  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611231

> **QA note — not pasted into eBug.** Held in R2, never filed; reproduced in R3 on 16.9.0.2611231 (TR261123-0070) on both real failed cards of ISS-VEA-39: TC-171 (21:26) on the 21:04 task (applyEffect status Error) and again on the 21:54 task (apply effect 401, TC-152-viewdetails.png). R-141 / R-191 (Design Alternative & Exception flow arrow 3393-18071: the failed card's 「View Details」 → Recent 3393:18196 with the dialog; PM 失敗與退款 arrow 377-1127): 「An Error Has Occurred」 / 「Credits have been refunded.」 / 「The server may be busy. Please try again later or use a different video.」 with 「OK」. The app opens a customer-service dialog 「Need Help?」 / 「For further assistance, please contact customer service.」 with 「Not now」 and 「Send Feedback」; 「Not now」 closes it and Recent task stays (TC-210 Pass on system Back); 「Send Feedback」 was not tapped. Nothing tells the user the credits come back: the 21:04 task was refunded at the failure (+4 at 21:08:03, log), the 401 task only 2 h 14 min later (ISS-VEA-41). Text owner RD: the Design and PM state the dialog text and the app shows another dialog (text rule, 2026-11-11). Dedupe (Android, 2026-11-25): no open ticket on this dialog; DRA242410-0021 (closed, 14.5.0: no View details button) is another symptom.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Failed task's 「View Details」 opens 「Need Help?」, not the error dialog
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap a 1:30 1080p video in Add Media
4. Tap 「Enhance」
5. Wait until the task fails on the server
6. Tap 「View Details」 on the failed task's card in Recent task
7. Check the result

Result:
A dialog 「Need Help?」 with 「Not now」 and 「Send Feedback」 opens; it says nothing about the error or the credits.
摘要：點失敗卡片的 View Details 開啟「Need Help?」客服對話框，未說明錯誤與點數退還。
{16.9.0_vea40_need_help_dialog.jpg} {16.9.0_vea40_need_help_dialog_401_card.jpg} {16.9.0_vea40_log.txt}

Expect Result:
The dialog 「An Error Has Occurred」 / 「Credits have been refunded.」 with 「OK」 opens (R-141).
摘要：應開啟「An Error Has Occurred」對話框，說明點數已退還，並有 OK 按鈕。
Spec string: 「An Error Has Occurred」
Spec string: 「Credits have been refunded.」
Spec string: 「The server may be busy. Please try again later or use a different video.」

[AI Recommendation]
Title: An Error Has Occurred
Body: Credits have been refunded. The server may be busy. Please try again later or use a different video.
Buttons: OK

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Alternative & Exception board (flow arrow 3393-18071: View Details to 「An Error Has Occurred」) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3393-18071
Spec Link: AI Video Enhance PM spec, 失敗與退款 board (arrow 377-1127: failure dialog) -
https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=377-1127
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Video-Enhance-R3_16.9.0_images/02_ISS-VEA-40/`

---


## DRA262611P0320

PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Turkish photo tips heading reads 「öneri」 with a small first letter

Batch: `library/pdr/cinematic-reel-recommendation/android/ebugs/2026-11-25`

## 5. ISS-CRA-07 — In Türkçe the first photo tips heading reads 「öneri」 with a small first letter  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-061 (observation; the row passed as written)  ·  **Reproduce:** 6/6 sheets  ·  **Verified on:** 16.9.0.2611201

> **QA note — not pasted into eBug.** Text, no spec states it (no sheet gives the headings' translations), so `[AIAgent][UI]`, BugBelong PC-Doc as a translation problem (user, 2026-11-26); the Doc team may hand it to RD, the string is the app's own (APK resource, tr: 「öneri」; the same resource is 「Rekommendation」, 「Recomendación」, 「Рекомендація」, 「Aanbeveling」 … with a capital in the other languages that have capitals). On all six Turkish sheets the first heading is 「öneri」 while the second is 「Kaçının」 and the button 「Anladım」. The row passed because it quotes no heading text. Severity S4. No log: text.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Turkish photo tips heading reads 「öneri」 with a small first letter
```

**Description:**

```
Repro Steps:
1. Set the phone's system language to Türkçe
2. Launch the APP
3. Tap 「Sinematik Reel Oluşturucu」 on the Launcher
4. Tap 「View photo tips」 on the first template card
5. Check the first heading on the sheet

Result:
The first heading reads 「öneri」 with a small first letter; the second heading 「Kaçının」 is capitalised.
摘要：土耳其文第一個標題「öneri」首字母小寫，第二個標題「Kaçının」則為大寫。
{16.9.0_cra07_tr_heading.jpg}

Expect Result:
Doc team to confirm the Turkish heading; other languages and the second heading start with a capital.
摘要：請 Doc team 確認土耳其文標題；其他語系與第二個標題皆以大寫開頭。

[AI Recommendation]
Heading (tr): 「Öneri」

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (first heading drawn 「Recommendation」, capitalised) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Cinematic-Reel-Recommendation-R2_16.9.0_images/05_ISS-CRA-07/`

---


## DRA262611P0338

PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Mode bubble reads 「up to 8 min」 / 「up to 2:30」, not 「up to 08:00」 / 「up to 02:30」

Batch: `library/pdr/video-enhance/android/ebugs/2026-11-26-r4`

## 1. ISS-VEA-60 — The Mode bubble reads 「up to 8 min」 / 「up to 2:30」, not the redrawn 「up to 08:00」 / 「up to 02:30」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-035, TC-354, TC-360, TC-367  ·  **Reproduce:** 4/4  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** The Design board 3300:32003 (「AI Video Enhance」, section AI Video Enhance_26.09_v2) was redrawn on 2026-11-26: its Mode bubble now reads 「Standard: Great quality · up to 08:00」 / 「Professional: Maximum detail · up to 02:30」 (Figma change check 2026-11-26, `figma-text-diff.json`). R3 passed TC-035 against the old wording. On 2611251 the ⓘ next to 「Mode」 (iv_mode_info) shows bubbleMessage 「•  Standard: Great quality · up to 8 min •  Professional: Maximum detail · up to 2:30」 from the Launcher (TC-035, ve-023001-1080p30), the AI Magic tab (TC-354), the main-track clip toolbar (TC-360) and the PIP Video toolbar (TC-367). Text rule: the Design states the text and the app differs → RD. PM 1002 / PM 9/29 wording is older and loses (TC-035 Notes). No log cause (text).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Mode bubble reads 「up to 8 min」 / 「up to 2:30」, not 「up to 08:00」 / 「up to 02:30」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap 「Try It Now」 on the Demo page
4. Tap a 2:30 1080p video in Add Media
5. Tap ⓘ next to 「Mode」
6. Check the result

Result:
The bubble reads 「… up to 8 min」 and 「… up to 2:30」, from every entry.
摘要：Mode 泡泡顯示「up to 8 min」/「up to 2:30」，各入口皆同。
{16.9.0_vea60_mode_bubble_launcher.jpg} {16.9.0_vea60_mode_bubble_ai_magic.jpg}

Expect Result:
The bubble reads 「Standard: Great quality · up to 08:00」 / 「Professional: Maximum detail · up to 02:30」.
摘要：泡泡應為「up to 08:00」與「up to 02:30」，依 Design。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance board (Mode ⓘ bubble, redrawn 2026-11-26) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
<Claude Reviewed>
```

**Images:** `20261127_eBug_drafts_Video-Enhance-R4_16.9.0_images/01_ISS-VEA-60/`

---


## DRA262611P0355

PDR-A 16.9.0 - [AIAgent][UX] Recent task: System Back in edit mode leaves the page, not just edit mode — PM to decide

Batch: `library/pdr/recent-task-model-info/android/ebugs/2026-11-27-r1`

## 4. ISS-RTM-04 — PM decision: system Back in Recent task edit mode leaves the page instead of closing edit mode (Q-5)  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-045, TC-077, TC-081, TC-085, TC-089, TC-097, TC-102, TC-119, TC-124, TC-133, TC-138, TC-148, TC-152  ·  **Reproduce:** 13/13  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Q-5: the Design draws only 「Cancel」 in edit mode (1794:3217); the table assumed system Back acts like 「Cancel」 (R-070, QA's Android rule). On 2611251 system Back in edit mode, with a card ticked, leaves the whole Recent page (to My Artwork, the tool page, or the Launcher when the page came from a completion banner); nothing is deleted, and reopening the page shows the same cards and tags. Not plainly wrong (nothing lost), so it is a PM decision, `[UX]`.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Recent task: System Back in edit mode leaves the page, not just edit mode — PM to decide
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Tap the checkbox of the first card
7. Press the system Back key

Result:
The app leaves the Recent page and returns to My Artwork; edit mode is not closed first. Nothing is deleted.
摘要：編輯模式下按系統返回鍵直接離開最近任務頁回到 My Artwork，未先關閉編輯模式；未刪除任何任務。
{16.9.0_rtm04_edit_ticked.jpg} {16.9.0_rtm04_after_back.jpg}

Expect Result:
PM to decide what system Back does in edit mode. QA's assumption: it closes edit mode like 「Cancel」.
摘要：請 PM 決定編輯模式下系統返回鍵的行為；QA 假設等同「Cancel」。

Note:
Device: Sony XQ-BT52 (Xperia 10 III) / Android 12
Spec Link: AI Magic Design Figma, Video · 編輯模式 board (edit mode with Cancel only) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3217
Related: Q-5
<Claude Reviewed>
```

**Images:** `20261127_eBug_drafts_Recent-Task-Model-Info-R1_16.9.0_images/04_ISS-RTM-04/`

---


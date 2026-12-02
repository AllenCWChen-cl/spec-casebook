==============================================================================
DRA262611P0101  —  PDR-A 16.9.0 - [AIAgent] AI Video Enhance: 8K video is converted to Full HD; panel shows a black Preview, 「0fps · 1080p」
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611091   fixed in 16.9.0.2611271
  Severity   2   Priority 2   BugBelong RD
  Creator    ETHAN_HSU   2026-11-11T12:45:39
  TR         TR261109-0041
  Reproduce  1/1   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-11-17T16:11  GARY_HSIEH: Please follow below behavior（依 Figma AI Video Enhance PM spec「Logic 補充」board 405-1108 E1／A2） - 來源解析度超過 4K 的影片不支援：在 Add Media 縮圖上反灰，點擊跳 toast「This video isn't supported. Try one up to 4K.」，不進設定面板 - 4K 以下的影片維持現行流程

==============================================================================
DRA262611P0079  —  PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Home during upload ends the task but charges 30 credits, refunded 3 h later
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611091   fixed in 2611301
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-11T09:15:25
  TR         TR261109-0041
  Reproduce  1/1   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-11-17T16:09  GARY_HSIEH: Follow spec（Figma AI Video Enhance PM spec「主線 - 選片到拿到成品」board 369-438，§8；Design spec Main Flow arrow 3293-13681） - commit 點＝成功上傳到 server，成功上傳才扣 credit - 上傳尚未送達 server 時不扣款、不建立任務；上傳中按 Home 導致任務沒有建立時，不應扣 30 點

==============================================================================
DRA262611P0292  —  PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Failed task card shows the grey placeholder, not the 「Error」 thumbnail
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611231   fixed in 2611271
  Severity   2   Priority 2   BugBelong RD
  Creator    ETHAN_HSU   2026-11-25T11:34:43
  TR         TR261123-0070
  Reproduce  2/2   previous build: Unknown

==============================================================================
DRA262611P0293  —  PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Failed task's 「View Details」 opens 「Need Help?」, not the error dialog
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611231   fixed in 2611271
  Severity   2   Priority 2   BugBelong RD
  Creator    ETHAN_HSU   2026-11-25T11:34:46
  TR         TR261123-0070
  Reproduce  2/2   previous build: Unknown

==============================================================================
DRA262610P0417  —  PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Leaving a scene regenerate shows a raw 「MiniDrama FAIL」 debug toast
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.8
  Version    16.8.0 / build 2610212   fixed in 16.9.0.2611271
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-10-30T14:52:49
  TR         TR261021-0082
  Reproduce  2/2   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-11-03T22:43  VINSON_HSIEH: [RD 分析] 可確認原因，develop 未修；正式版雖然不會出現除錯訊息，但會跳出錯誤的「伺服器錯誤」提示 原因： 使用者在重產中按 X → Leave anyway，turn 以 final_state=cancelled 結束（附件 log：cancel_turn -> 0 → turn_complete: final_state=cancelled）。但程式仍把這次判定為失敗： - MiniDramaViewModel.kt:5142-5147 呼叫 finishBeatImageRegeneration(hasFailed = failureReason != null || ……

==============================================================================
DRA262610P0331  —  PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Asking to change a character shows a different question and a single chip
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.8
  Version    16.8.0 / build 2610212   fixed in 16.9.0.2611271
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-10-28T16:08:30
  TR         TR261021-0082
  Reproduce  1/1   previous build: Unknown



# Filed descriptions (from the local draft files; the API returns no body)

## DRA262611P0101  (draft: library/pdr/video-enhance/android/ebugs/2026-11-11-r1c/20261111_eBug_drafts_Video-Enhance-R1c_16.9.0.md)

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

## DRA262611P0079  (draft: library/pdr/video-enhance/android/ebugs/2026-11-10-r1/20261110_eBug_drafts_Video-Enhance-R1_16.9.0.md)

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

## DRA262611P0292  (draft: library/pdr/video-enhance/android/ebugs/2026-11-24-r3/20261125_eBug_drafts_Video-Enhance-R3_16.9.0.md)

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

## DRA262611P0293  (draft: library/pdr/video-enhance/android/ebugs/2026-11-24-r3/20261125_eBug_drafts_Video-Enhance-R3_16.9.0.md)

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

## DRA262610P0417  (draft: library/pdr/ai-mini-drama/android/ebugs/2026-10-30-a7/20261030_eBug_drafts_AI-Mini-Drama-A7_16.8.0.md)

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

## DRA262610P0331  (draft: library/pdr/ai-mini-drama/android/ebugs/2026-10-27-a2/20261027_eBug_drafts_AI-Mini-Drama-A2_16.8.0.md)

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

==============================================================================
DRA262610P0333  —  PDR-A 16.8.0 - [AIAgent][UI] AI Mini Drama: Character update shows other progress and result messages than the spec
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.8
  Version    16.8.0 / build 2610212   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-10-28T16:08:36
  TR         TR261021-0082
  Reproduce  2/2   previous build: Unknown


==============================================================================
DRA262610P0356  —  PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Download during a scene video update saves the old clips at once
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.8.0 / build 2610212   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-10-28T16:09:23
  TR         TR261021-0082
  Reproduce  1/1   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-11-30T16:51  ETHAN_HSU: Verify Fail with build (v16.9.0.2611271) on Samsung Galaxy A55 (SM-A5560) / Android 17 Result: While a scene updates, the old video card's download icon in the chat still shows 「Saved to Gallery」 and saves the old video; only the video room's download shows the still-updating message. Expected Resu…
  2026-12-01T17:38  ECYBERLINK: Moved from - Generic v16.8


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
DRA262611P0113  —  PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Clarification: allowed Preview delay while trimming
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611091   fixed in 2612011
  Severity   2   Priority 2   BugBelong RD
  Creator    ETHAN_HSU   2026-11-12T15:58:23
  TR         TR261109-0041
  Reproduce  1/1   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-11-27T15:46  YUTUNG_LEE: RD assessment: when a trim handle or the seek handle stops, the preview shows the exact frame within 0.3 s (Pixel 9a, 720p 16:40 source); while dragging, it runs behind the handle because each exact frame takes time to decode (AI Video Upscaler's trim preview takes about 1 s to catch up).


==============================================================================
DRA262611P0284  —  PDR-A 16.9.0 - [AIAgent][THA] AI Video Enhance: Panel title, fps chips and clip toolbar label are truncated
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611201   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-24T17:33:19
  TR         TR261123-0015
  Reproduce  1/1   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-12-01T15:59  ETHAN_HSU: Verify Fail with build (v16.9.0.2611301) on Samsung Galaxy A55 (SM-A5560) / Android 17 (Video Enhance); Sony Xperia 10 III (XQ-BT52) / Android 12 (AI Mini Drama, Export, languages) Result: In Thai, the Timeline clip toolbar label 「เครื่องมือปรับปรุงวิดีโอ AI」 shows only 「เครื่องมือ / ปรับปรุงวิดีโอ…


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
DRA262611P0353  —  PDR-A 16.9.0 - [AIAgent] Recent task (Text to Image): Closing a Text to Image item from My Artwork skips the Text to Image list
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-27T10:45:34
  TR         TR261125-0064
  Reproduce  2/2   previous build: Unknown


==============================================================================
DRA262611P0377  —  PDR-A 16.9.0 - [AIAgent][ARA/FAR/HEB] Recent task: Should not apply RTL in the description
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T11:53:04
  TR         TR261125-0064
  Reproduce  3/3   previous build: Unknown

--- Comments -----------------------------------------------------------------
  2026-11-30T18:13  SAM_CHANG: Update: For RTL-language countries, PDRA does not support RTL; therefore, the task card layout is correct, while applying RTL to the text is incorrect. Modify description


==============================================================================
DRA262611P0403  —  PDR-A 16.9.0 - [AIAgent][UI] My Artwork: Feature row titles are Bold; Design uses Semibold (Medium on Android)
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:19
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0404  —  PDR-A 16.9.0 - [AIAgent][UI] My Artwork: Selected tab 「My Artwork」 is Bold; Design uses Semibold (Medium on Android)
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:24
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0405  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Cloud-storage notice reads 「1 year」; Design writes 「1 Year」
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:29
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0406  —  PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Template card button reads 「Import a photo」, not 「Import a Photo」
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:29
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0407  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Top-left button is a close ✕; Design draws a back chevron ‹
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:34
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0408  —  PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Template card is narrower than drawn; preview too short
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:35
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0410  —  PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Tutorial sheet video has 24 pt side margins, not 32 pt
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:38
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0411  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode 「Delete」 label is 10 dp Regular; Design uses 11 pt Semibold
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:42
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0413  —  PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Preview 「Generate」 button is 327 pt wide, not 293 pt
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:47
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0414  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode 「Cancel」 is blue Regular; Design uses primary text colour, Semibold
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:47
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0415  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode keeps the cloud-storage notice; Design replaces it with edit actions
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:50
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0416  —  PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Task card shows the length on the date line, not on its own line
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:51
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0417  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode has no bottom bar behind 「Delete」
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:55
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0418  —  PDR-A 16.9.0 - [AIAgent][UI] Cinematic Reel Creator: Task list storage note and task card start 16 pt lower than drawn
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:56
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


  (429 — backing off 15s)
==============================================================================
DRA262611P0419  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Gap between card thumbnail and text is 8 dp; Design uses 12 pt
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:01:59
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0421  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Selected card is dimmed with a grey outline; Design draws a blue outline
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:02:04
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown


==============================================================================
DRA262611P0423  —  PDR-A 16.9.0 - [AIAgent][UI] Recent task: Model tag text has about 11 dp side padding; Design uses 8 pt
==============================================================================
  Status     TRCreated
  Product    PowerDirector Mobile for Android  ·  Generic v16.9
  Version    16.9.0 / build 2611251   fixed in 2612011
  Severity   3   Priority 3   BugBelong RD
  Creator    ETHAN_HSU   2026-11-30T18:02:09
  TR         TR261125-0064
  Reproduce  1/1   previous build: Unknown



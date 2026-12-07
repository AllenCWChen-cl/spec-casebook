# Reel Creator — AI Transition (Android) — eBug drafts, round R1, PDR-A 17.0.0 build 2612041

**Source:** pdr-spec-agent-v2 run `library/pdr/reel-creator-ai-transition/android/runs/2026-12-04-r1-full/` — round R1 (first full run of the approved table, MUI aside: 108 rows), 2026-12-04 16:38 → 2026-12-07 11:47 (UTC+8); R1-a on the Samsung A53, R1-b – R1-d on the Samsung SM-A5560 (A55) / adb R5CXA1FBTFJ, Android 17, build 17.0.0 (2612041, TR261204-0027), Stage server, account PDRA (qaapp.pdra@gmail.com). Tally: see `runs/2026-12-04-r1-full/report.md`.

**Status:** reviewed 2026-12-07 (`decisions.md`); all 11 entries filed over the API on TR261204-0027 (build 2612041), source tag [AIAgent]: DRA262612P0090 – P0100 (`filed_bugcodes.md`).

**Filed by:** ETHAN_HSU on 2026-12-07 (Creator read back on every ticket).

**Reviewer changes (2026-12-07):** ISS-RCAT-02 Severity S4 → S3; ISS-RCAT-03 Severity S4 → S3; ISS-RCAT-05 Severity S3 → S2. Every other Severity, Owner, Class and Short Description stands as drafted.

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log excerpt on a failure-related entry, no video). The pool (PowerDirector Mobile for Android) was searched; findings that match an open same-OS ticket are kept off these drafts and listed only in `dedupe.txt` (nine of them, from the Reel Creator Opus batch DRA262612P0080 – P0089 and DRA262611P0422).

**What is drafted:** 11 entries. Ten defects for RD (ISS-RCAT-01, 03 – 11) and one open question filed to PM (ISS-RCAT-02, Q-7).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-RCAT-01 — Add Media's bottom panel reads 「N clips selected」 instead of 「Select … photos (n/max)」 on photo templates  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-028, TC-029, TC-033  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-047 (Design ds-add-media 「2-10 Photos · 0/10」, PM §5): the panel reads 「Select {min}–{max} photos ({n}/{max})」 and counts each pick. No photo-range template exists on Stage (O-2), so the rows ran on the fixed-count Transitions templates Snap & Sway (6 Photos) and Travel Recap (3 Photos): the title reads 「Select 6 photos」, and the panel, once a photo is picked, reads 「1 clip selected」 … 「6 clips selected」, calling photos clips and with no {n}/{max} counter. The pick numbers 「1」…「6」 (Design draws 「01」) are not raised: the Design note says the numbers follow Media Room (Q-8 determined). No panel at 0 picks is DRA262612P0083 (dedupe.txt).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media panel reads 「N clips selected」, not 「Select … photos (n/max)」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the 「Transitions」 row to 「Snap & Sway」
4. Tap 「Snap & Sway」
5. Tap 「Use」
6. Tap one photo
7. Tap five more photos

Result:
The panel reads 「1 clip selected」 … 「6 clips selected」: photos are called clips, with no (n/max) counter.
摘要：面板顯示「N clips selected」，把相片稱為 clip，且沒有 (n/max) 計數。
{17.0.0_rcat01_one_clip_selected.jpg} {17.0.0_rcat01_six_clips_selected.jpg}

Expect Result:
The panel reads 「Select … photos (n/max)」 and counts each pick, e.g. 「Select 6 photos (1/6)」 … 「(6/6)」.
摘要：面板應顯示「Select … photos (n/max)」並即時計數。
Spec string: 「Select 2–10 photos (0/10)」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Add Media board (2-10 Photos · 0/10 panel) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37201
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/01_ISS-RCAT-01/`

---

## 2. ISS-RCAT-02 — While the template timeline is dragged fast, the video frame holds one picture until release  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-017  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Open question Q-7 filed to PM: R-029 says the frame follows the drag but no allowed lag is stated. On Paper Play a fast continuous drag (300 → 810 → 270 px in about 2.7 s, recordings/TC-017-drag.mp4) shows the same frame from press to release while the handle crosses about 45 % of the video; a slower drag (100-px steps every 0.4 s) follows within about 0.5 s. The thicker-while-dragged line and the playback from the released point work (TC-017 steps 1 – 3).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UX] Reel Creator: Template preview frame does not follow a fast timeline drag
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)
4. Hold the blue timeline at the bottom
5. Drag it quickly to the right and back to the left without lifting the finger
6. Lift the finger

Result:
A fast drag shows one picture for about 2.7 s, until release; a slow drag follows within about 0.5 s.
摘要：快速拖曳時間軸時畫面約 2.7 秒停在同一張，放開才更新；慢拖約 0.5 秒內會跟上。
{17.0.0_rcat02_fast_drag_frames.jpg}

Expect Result:
Proposal: the frame follows the drag within about 0.5 s at any speed, as a slow drag already does (PM to confirm).
摘要：建議任何拖曳速度下畫面都在約 0.5 秒內跟上（請 PM 確認）。

Note:
Device: Samsung SM-A5560 / Android 17
Basis: In-product — a slow drag of the same timeline follows within about 0.5 s; the spec states no lag (Q-7)
Spec Link: Reel Creator Design spec, Template Preview board (拖曳時間軸) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-36606
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/02_ISS-RCAT-02/`

---

## 3. ISS-RCAT-03 — Opening a template preview shows a black page before the cover picture  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-013  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-026 (Design ds-template-preview 播放中, PM §3.4): a still cover picture shows until the video has loaded. Frame by frame (recordings/TC-013-open.mp4) the Home is followed by a black page with only the info row for about 0.2 – 0.3 s (0.31 – 0.50 s), then the still cover from 0.51 s, then the video from about 0.9 s. The 「Photos & Videos」 label on the same row is Q-3 (determined, not raised).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Template preview flashes a black page before the cover picture
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the first card of 「Trending」 (Paper Play)

Result:
For about 0.2-0.3 s the preview area is black with only the info row, before the cover picture appears.
摘要：開啟範本預覽時，封面出現前約 0.2-0.3 秒畫面全黑，只有下方資訊列。
{17.0.0_rcat03_black_frame_before_cover.jpg}

Expect Result:
The cover picture shows at once and stays until the example video has loaded.
摘要：應立即顯示封面圖，直到範例影片載入完成。

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Template Preview board (播放中: cover until the video loads) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-36606
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/03_ISS-RCAT-03/`

---

## 4. ISS-RCAT-04 — A new task's card first shows 「Retry」, then 「Processing…」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-056 (also seen in TC-063, TC-080 and the R1-d generations)  ·  **Reproduce:** 6/6  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-072 / R-078 (Design main-flow 「Generate 後直接進這頁，不跳 toast」, Recent Task · Processing): Recent Task opens with the new task 「Processing...」. On every generation the new card shows the 「Retry」 pill (the network-error state) for about 0.5 – 1 s before 「Processing…」 (Micro Cinema 01 at 09:26:21, captured twice; Snap & Sway three captures; Travel Recap 05 in R1-d). The log has no error in that window: the photos are still uploading and the first apply status comes 10 s later.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: New task card shows 「Retry」 for about 1 s before 「Processing…」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the 「Cinematic」 row to 「Micro Cinema」
4. Tap 「Micro Cinema」
5. Tap 「Use」
6. Tap one photo
7. Tap 「Next」
8. Tap 「Generate」
9. Watch the new card in Recent Task

Result:
The new card shows a 「Retry」 button for about 0.5-1 s before it changes to 「Processing…」; no error happened.
摘要：新任務卡片先顯示「Retry」約 0.5-1 秒才變成「Processing…」，期間沒有錯誤。
{17.0.0_rcat04_new_card_retry.jpg}
{17.0.0_rcat04_new_card_retry_log.txt}

Expect Result:
Recent Task opens with the new task already 「Processing...」; 「Retry」 shows only after a network error.
摘要：Recent Task 應直接顯示新任務「Processing...」；只有網路錯誤時才顯示「Retry」。
Spec string: 「Generate 後直接進這頁，不跳 toast」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Main Flow board (Recent Task · Processing) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38244
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/04_ISS-RCAT-04/`

---

## 5. ISS-RCAT-05 — The task card's progress stands still for about 9.5 minutes  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-062  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-078: the card shows 「N minutes left ...」 with a progress bar, then 「Downloading...」, then 「View」. On Micro Cinema 01 (TC-056) the card read 「14 minutes left…」 at 09:26:30, then 「7 minutes left…」 with the bar at half from 09:27:15 to 09:36:32 (reads every ~50 s); the server answered 「Applying 50」 the whole time and 「Done」 at 09:37:16, so the estimate ran out 3 min early and nothing moved for 9.5 min. Seen once (Micro Cinema is the only 10-minute template run); the Snap & Sway and Travel Recap tasks finish in about 4 min and moved normally. The run's wait rule (a wait over 10 s needs a moving indicator) is a team rule, not spec text.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Task card stays at 「7 minutes left…」 and half progress for 9.5 min
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the 「Cinematic」 row to 「Micro Cinema」
4. Tap 「Micro Cinema」
5. Tap 「Use」
6. Tap one photo
7. Tap 「Next」
8. Tap 「Generate」
9. Wait on Recent Task until the card shows 「View」

Result:
The card stayed at 「7 minutes left…」 with the bar at half from 09:27 to 09:36 (9.5 min), then turned to 「View」 at 09:37.
摘要：卡片停在「7 minutes left…」與一半進度約 9.5 分鐘，09:37 才變成 View。
{17.0.0_rcat05_countdown_stuck.jpg}
{17.0.0_rcat05_countdown_stuck_log.txt}

Expect Result:
The time left and the progress bar keep moving until 「Downloading...」 and 「View」.
摘要：剩餘時間與進度條應持續更新，直到「Downloading...」與「View」。

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Main Flow board (Recent Task · Processing / 完成) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38244
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/05_ISS-RCAT-05/`

---

## 6. ISS-RCAT-06 — Leaving Recent Task right after Generate stops the upload; the task only starts on return  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-063  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-080 (Design alt-exception 生成中離開 「生成在雲端進行」「使用者可以離開 Reel Creator 做其他事」). Snap & Sway 04, Generate 10:03:25: photos 1 – 5 uploaded by 10:03:30.5, then Recent Task's home icon took the user to the Launcher and Image to Video for about 1.5 min; the log has no upload or apply call meanwhile. On return through AI Magic › My Artwork the card read 「Processing…」 「4 minutes left…」, and only then (10:05:03 – 10:05:05.6) did the app upload all six photos again and send Apply Effect. One charge, no extra task. Seen once; the card said 「Processing…」 the whole time although nothing was being generated.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Leaving Recent Task during upload stops the task until Recent Task is reopened
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the 「Transitions」 row to 「Snap & Sway」
4. Tap 「Snap & Sway」
5. Tap 「Use」
6. Tap six photos
7. Tap 「Next」
8. Tap 「Generate」
9. Within 5 s, tap the home icon on Recent Task
10. Tap 「Image to Video」 on the Launcher
11. Wait 1 minute
12. Tap Back
13. Tap 「AI Magic」
14. Tap 「My Artwork」
15. Tap a 「Reel Creator」 thumbnail

Result:
Nothing was uploaded or generated while away; the task started (photos sent again) only when Recent Task reopened.
摘要：離開期間沒有上傳也沒有生成；直到重新開啟 Recent Task，App 才重新上傳六張相片並開始任務。
{17.0.0_rcat06_processing_after_return.jpg}
{17.0.0_rcat06_upload_stops_log.txt}

Expect Result:
The generation goes on in the cloud while the user is outside Reel Creator.
摘要：離開 Reel Creator 後生成應在雲端繼續進行。
Spec string: 「生成在雲端進行」「使用者可以離開 Reel Creator 做其他事」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Alternative & Exception board (生成中離開) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45278
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/06_ISS-RCAT-06/`

---

## 7. ISS-RCAT-07 — With the network lost the card never shows 「Retry」 and stops updating after the network returns  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-065  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-081 (Design main-flow 「失敗 / Retry / View Details 照 Guideline」, PM §3.7 「Retry（網路）」). Snap & Sway, Generate 10:19:16, Apply Effect accepted 10:19:22.9, Wi-Fi off 10:19:23 (no SIM). Read every 15 s for 5.5 min: always 「Processing…」 「4 minutes left…」; the log has one `UnknownHostException: Unable to resolve host "demo.myedit.online"` at 10:19:28 and then no status query at all. Wi-Fi back at 10:25:20: still no query; the FCM push at 10:26:01 brought the 「Good news!」 notice, yet the card still read 「Processing…」 20 s after 「Close」. Only leaving Recent Task and reopening it showed 「View」. One charge (124 → 70 over the two runs of the row).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Offline task card never shows 「Retry」 and stays 「Processing…」 after reconnecting
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the 「Transitions」 row to 「Snap & Sway」
4. Tap 「Snap & Sway」
5. Tap 「Use」
6. Tap six photos
7. Tap 「Next」
8. Tap 「Generate」
9. Turn Wi-Fi off when the photos have uploaded
10. Wait 5 minutes on Recent Task
11. Turn Wi-Fi on
12. Wait 1 minute on Recent Task

Result:
Offline the card stays 「Processing…」 over 5 min with no 「Retry」, and stays so online until Recent Task is reopened.
摘要：斷網超過 5 分鐘仍是 Processing，無 Retry；恢復網路後也不更新，需重開頁面。
{17.0.0_rcat07_offline_processing.jpg} {17.0.0_rcat07_back_online_processing.jpg}
{17.0.0_rcat07_offline_no_retry_log.txt}

Expect Result:
A network error shows 「Retry」 on the card; 「Retry」 brings back the result, and online the card turns 「View」.
摘要：網路錯誤時卡片應顯示「Retry」，點 Retry 可取回完整成品；恢復網路後應更新為「View」。
Spec string: 「Retry（網路）」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Main Flow board (失敗 / Retry / View Details) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38244
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/07_ISS-RCAT-07/`

---

## 8. ISS-RCAT-08 — The result page's 「Share to」 has no 「IG Reels」 or 「Instagram」 target  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-072, TC-076  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-089 / R-093 (Design main-flow 「Share to ＋ Quick actions」): Share to lists 「Shorts」, 「Youtube」, 「TikTok」, 「IG Reels」, 「Instagram」. The app lists YouTube, TikTok, Facebook and More. The missing 「Shorts」 is already DRA262611P0422 (dedupe.txt), so this entry is about IG Reels and Instagram only; Facebook and More (extra targets) are mentioned for the reviewer. Instagram is not installed on the phone; the spec still draws both buttons. YouTube and TikTok open their apps with the reel (TC-076 pass).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Result page 「Share to」 lacks 「IG Reels」 and 「Instagram」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the history icon at the top right
4. Tap 「View」 on a finished task
5. Look at 「Share to」

Result:
「Share to」 shows YouTube, TikTok, Facebook and More; there is no 「IG Reels」 or 「Instagram」.
摘要：「Share to」沒有 IG Reels 與 Instagram。
{17.0.0_rcat08_share_to_targets.jpg}

Expect Result:
「Share to」 shows 「Shorts」, 「Youtube」, 「TikTok」, 「IG Reels」 and 「Instagram」.
摘要：「Share to」應有 Shorts、Youtube、TikTok、IG Reels、Instagram。

Note:
Device: Samsung SM-A5560 / Android 17
Related: DRA262611P0422 (Shorts missing)
Spec Link: Reel Creator Design spec, Main Flow board (Share to ＋ Quick actions) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38244
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/08_ISS-RCAT-08/`

---

## 9. ISS-RCAT-09 — Back from 「Add Text」 or 「Edit Music」 skips the result page and lands on Recent Task  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-075  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-092 (PM §3.7 Add Text / Edit Music): they open their tools on the reel and return to the result page. On Snap & Sway 06, 「Add Text」 opens the full editor with the title tool; Back closes the tool, Back again stays in the editor, a third Back opens Recent Task. 「Edit Music」 opens the editor's Music library; Back → the editor, Back → Recent Task. Neither returns to the result page.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Back from 「Add Text」 / 「Edit Music」 goes to Recent Task, not the result page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the history icon at the top right
4. Tap 「View」 on a finished task
5. Tap 「Add Text」
6. Tap Back
7. Tap Back
8. Tap Back
9. Tap 「View」 on the same task
10. Tap 「Edit Music」
11. Tap Back
12. Tap Back

Result:
Both tools open the full editor, and Back from the editor goes to Recent Task; the result page is skipped.
摘要：兩者都開啟完整編輯器，從編輯器返回會到 Recent Task，跳過成品頁。
{17.0.0_rcat09_add_text_back_recent_task.jpg} {17.0.0_rcat09_edit_music_back_recent_task.jpg}

Expect Result:
「Add Text」 and 「Edit Music」 open their tools on the reel and Back returns to the result page.
摘要：Add Text 與 Edit Music 結束後返回應回到成品頁。

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator PM spec (CineStory), §3.7 Result page (Add Text / Edit Music) -
https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/09_ISS-RCAT-09/`

---

## 10. ISS-RCAT-10 — Send Feedback from the result page attaches no screenshot of the result  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-079  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-097 (Design alt-exception Send Feedback 「AI Issues 分頁」「自動帶入 AI Feature Name = Reel Creator」「自動附上成品截圖」). The form opens on 「AI Issues」 with 「AI Feature Name*」 = 「Reel Creator」 and the contact prefilled (pass), but 「Attach Screenshots (Images)」 reads 「0 MB of 5 MB used」 with only the empty ＋ tile. Submit was not pressed.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Send Feedback from the result page attaches no result screenshot
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap the history icon at the top right
4. Tap 「View」 on a finished task
5. Tap the feedback icon at the top right
6. Look at 「Attach Screenshots (Images)」

Result:
No screenshot is attached: 「0 MB of 5 MB used」 with only the empty ＋ tile.
摘要：沒有自動附上截圖，只顯示「0 MB of 5 MB used」與空白的 ＋。
{17.0.0_rcat10_no_screenshot_attached.jpg}

Expect Result:
Send Feedback opens on 「AI Issues」 with a screenshot of the result already attached.
摘要：Send Feedback 應自動附上成品截圖。
Spec string: 「自動附上成品截圖」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator Design spec, Alternative & Exception board (Send Feedback) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45278
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/10_ISS-RCAT-10/`

---

## 11. ISS-RCAT-11 — A failed generation is shown as a content violation (「Try Different Content」) for photos that generate fine  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-091  ·  **Reproduce:** 1/2  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** R-082 (PM §3.7 「View Details（moderation，退點）」): 「View Details」 is the moderation failure. Travel Recap 03 (Transitions, 3 Photos, ◆90) from the editor's Photo toolbar entry, Generate 11:17:28: at 11:20:51 the card turned to 「View Details」 with 「Try Different Content / Credits have been refunded. Your content may violate our terms of service. Modify the image and then try again.」; the log has only `applyEffect status: Error null` (no moderation reason). The same three test-pattern photos had generated as Travel Recap 02 at 11:05 (TC-088), and a retry with them at 11:28 (Travel Recap 04) generated. The refund is correct (ledger 「Generation failed, credits returned +90」 at 11:20), so only the message is wrong: an unexplained server error is reported as a content violation. Seen 1 time in 2 tries; 6 other Travel Recap / Snap & Sway generations with the same photos succeeded.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Generation error shows 「Try Different Content」 for photos that generate fine
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project with a photo on the main track
3. Tap the photo on the main track
4. Tap 「Reel Creator」 on the toolbar
5. Swipe the 「Transitions」 row to 「Travel Recap」
6. Tap 「Travel Recap」
7. Tap 「Use」
8. Tap three photos
9. Tap 「Next」
10. Tap 「Generate」
11. Wait until the card changes
12. Tap 「View Details」

Result:
「Try Different Content」 blames the content, but the log has only 「Error null」; the same photos generate fine.
摘要：對話框說內容可能違規，但 log 只有「Error null」；同樣的相片都能成功生成。
{17.0.0_rcat11_view_details_card.jpg} {17.0.0_rcat11_try_different_content.jpg}
{17.0.0_rcat11_error_null_log.txt}

Expect Result:
「View Details」 shows only for a moderation failure; other failures show their own message or 「Retry」.
摘要：只有審核不通過才顯示 View Details；其他失敗應顯示對應訊息或 Retry。
Spec string: 「View Details（moderation，退點）」

Note:
Device: Samsung SM-A5560 / Android 17
Spec Link: Reel Creator PM spec (CineStory), §3.7 failure states (View Details: moderation, refund) -
https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0_images/11_ISS-RCAT-11/`

---

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| TC-052, TC-054 | Generate on 「Photos & Videos」 templates shows 「An error has occurred」 | Same-OS open ticket DRA262612P0080 (dedupe.txt). |
| TC-001, TC-082 | Launcher tile and AI Magic card still read 「Cinematic Reel Creator」 | DRA262612P0081 (dedupe.txt). |
| TC-019 (TC-020, TC-021, TC-125 Blocked) | No 「More」 on a long description | DRA262612P0082 (dedupe.txt). |
| TC-027, TC-033 (0 picks) | No panel or Next at 0 picks | DRA262612P0083 (dedupe.txt). |
| TC-025, TC-027, TC-037 | No Recents / My Cloud; stock tabs on photo templates | DRA262612P0084, DRA262612P0085 (dedupe.txt; Q-10). |
| TC-044 | ＋ cell removed at the maximum | DRA262612P0086 (dedupe.txt). |
| TC-034 | No 「Unsupported File Format」 mask | DRA262612P0089 (dedupe.txt; Q-11). |
| TC-089, TC-092 | Reel Creator first-layer on the Photo / PIP Photo toolbars | DRA262612P0088 (dedupe.txt; Q-21). |
| TC-072, TC-076 (Shorts) | No 「Shorts」 target | DRA262611P0422 (dedupe.txt); IG Reels / Instagram are ISS-RCAT-08. |
| TC-038, TC-045 | No settings card on photo templates | Q-16 determined: Design layout, Language only on 「Photos & Videos」 templates. Not a defect. |
| TC-043 | Last photo of a template can be deleted | Q-14 determined: the Design behaviour shipped (0/6 red, toast, Generate disabled). |
| TC-047 | Language names in their own wording | Q-17 determined. |
| TC-048, TC-131, TC-053, TC-055, TC-057 | No template with Aspect Ratio on Stage | Blocked `test-data` (CMS data), retest when one exists. |
| TC-066 | Moderation refusal | Blocked by policy (no moderation fixture); TC-091 showed the dialog and refund on a non-violation (ISS-RCAT-11). |
| O-1 – O-10 | Observations | O-7 (Free short of credits opens the Pro paywall) is for PM with TC-059 in report.md; the others are environment notes (shared account, lapsed test subscription, stock tabs by language). |

## Reconciliation against the report

108 rows: 69 Pass, 29 Fail (21 `defect`, 8 `question`), 10 Blocked (4 defect, 6 test-data); 10 observations. 11 entries; the run counts failed cases and this file defects, so the numbers differ by design.

### Delta

| Change | Cases | Running total |
|---|---|---|
| Start: failed cases | 29 | 29 |
| Off the drafts: same-OS open tickets | TC-001, TC-082, TC-019, TC-025, TC-027, TC-037, TC-034, TC-044, TC-052, TC-089, TC-092 | 18 |
| Determined questions, not raised | TC-038, TC-043, TC-045, TC-047 | 14 |
| Merge: panel text on three rows | TC-028, TC-029, TC-033 → ISS-RCAT-01 | 12 |
| Merge: Share to on two rows | TC-072, TC-076 → ISS-RCAT-08 | 11 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | dedupe DRA262612P0081 |
| TC-013 | Fail | defect | 3. ISS-RCAT-03 |
| TC-017 | Fail | question | 2. ISS-RCAT-02 |
| TC-019 | Fail | defect | dedupe DRA262612P0082 |
| TC-025 | Fail | defect | dedupe DRA262612P0084 / P0085 |
| TC-027 | Fail | defect | dedupe DRA262612P0083 / P0084 / P0085 |
| TC-028 | Fail | defect | 1. ISS-RCAT-01 |
| TC-029 | Fail | defect | 1. ISS-RCAT-01 |
| TC-033 | Fail | defect | 1. ISS-RCAT-01 (0-pick part DRA262612P0083) |
| TC-034 | Fail | question | dedupe DRA262612P0089 |
| TC-037 | Fail | defect | dedupe DRA262612P0084 |
| TC-038 | Fail | question | not raised (Q-16) |
| TC-043 | Fail | question | not raised (Q-14) |
| TC-044 | Fail | defect | dedupe DRA262612P0086 |
| TC-045 | Fail | question | not raised (Q-16) |
| TC-047 | Fail | question | not raised (Q-17) |
| TC-052 | Fail | defect | dedupe DRA262612P0080 |
| TC-056 | Fail | defect | 4. ISS-RCAT-04 |
| TC-062 | Fail | defect | 5. ISS-RCAT-05 |
| TC-063 | Fail | defect | 6. ISS-RCAT-06 |
| TC-065 | Fail | defect | 7. ISS-RCAT-07 |
| TC-072 | Fail | defect | 8. ISS-RCAT-08 (Shorts: DRA262611P0422) |
| TC-075 | Fail | defect | 9. ISS-RCAT-09 |
| TC-076 | Fail | defect | 8. ISS-RCAT-08 (Shorts: DRA262611P0422) |
| TC-079 | Fail | defect | 10. ISS-RCAT-10 |
| TC-082 | Fail | defect | dedupe DRA262612P0081 |
| TC-089 | Fail | question | dedupe DRA262612P0088 |
| TC-091 | Fail | defect | 11. ISS-RCAT-11 |
| TC-092 | Fail | question | dedupe DRA262612P0088 |
| O-1 – O-10 | observation | — | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 3, 4, 5, 6, 7, 8, 9, 10, 11 |
| PM | 2 |

### Filing order

**6**, **7**, **11**, **4**, **5**, **9**, **10**, **8**, **1**, **3**, **2** (proposed). Filed 2026-12-07 in entry order 1 – 11 after the decisions.

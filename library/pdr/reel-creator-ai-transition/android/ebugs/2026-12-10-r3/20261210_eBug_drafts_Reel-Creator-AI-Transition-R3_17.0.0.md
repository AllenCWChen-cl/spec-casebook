# Reel Creator — AI Transition (Android) — eBug drafts, round R3, PDR-A 17.0.0 build 2612081

**Source:** pdr-spec-agent-v2 run `library/pdr/reel-creator-ai-transition/android/runs/2026-12-10-r3-full/` — round R3 (full rerun of the approved table, MUI aside: 108 rows), 2026-12-10 20:29 → 23:31 (UTC+8), Samsung SM-A5360 (A53) / adb R5CT32Q3WQN, Android 12, build 17.0.0 (2612081, TR261208-0047), Stage server, account acda.test6@gmail.com (Free). Tally: see `runs/2026-12-10-r3-full/report.md`.

**Status:** drafted 2026-12-10, not filed; updated 2026-12-11 after segment R3-e (REQ-011: the nine rows Blocked for credits rerun on the same phone and build, 2026-12-11 10:04 → 11:20; run now 108 rows: 62 Pass, 28 Fail, 18 Blocked). Filing waits for the reviewer's decisions on the review page.

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log excerpt on a failure-related entry, no video). The pool (PowerDirector Mobile for Android) was searched; findings that match a same-OS ticket are kept off these drafts and listed only in `dedupe.txt` (the R1 batch DRA262612P0090 – P0099, the Reel Creator Opus batch DRA262612P0081 – P0089, the design-check and exploration tickets DRA262612P0105 – P0131, DRA262612P0137 and DRA262611P0422). Filed entries come first; the ISS-ID, not the number, identifies an entry.

**What is drafted:** 4 entries. Three for RD (ISS-RCAT-12, ISS-RCAT-14, ISS-RCAT-15) and one decision for PM (ISS-RCAT-13). ISS-RCAT-15 (TC-080, processing time over the 5-minute average) is new from R3-e; no ticket in the Android pool covers it. A further finding (TC-058, Selfie Shake leaves out photos) matched DRA262612P0131 / P0130 at dedupe, and R3-e's other Fail (TC-065, offline card) is DRA262612P0096 (RDResolved, still reproduces on 2612081): both are kept only in `dedupe.txt`, listed for information, and DRA262612P0096 gets no comment, reopen or reject (overlay rule 6).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-RCAT-12 — After ✕ in Add Media's bottom panel, the panel keeps the removed photo's thumbnail  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-030  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612081

> **QA note — not pasted into eBug.** R-051 (Design ds-add-media, Media Room behaviour): ✕ on a photo in the panel deselects it and the count drops. New on 2612081 (TC-030 passed on 2612041 in R1). Snap & Sway (Transitions, 6 Photos) as the photo-range stand-in: with picks 1–3, ✕ on the panel's first photo unmarked it in the grid and left the third as 「1」 with 「1 clip selected」, but the panel still showed the removed photo; the page source held two pickerStoryboardItemThumbnail views stacked at (42, 2032). Reproduced at once with two picks (olive, then pink; ✕ on olive): the grid shows only pink as 「1」, the panel still the olive photo (the frame is before ✕ on the left, after on the right). Which photos reach the preview page is right (TC-029 step 3), so this is the panel only. The 「N clips selected」 wording is DRA262612P0090 (dedupe.txt). Observation O-3.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Add Media panel keeps the removed photo's thumbnail after ✕
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the 「Transitions」 row to 「Snap & Sway」
4. Tap 「Snap & Sway」
5. Tap 「Use」
6. Tap one photo in the grid
7. Tap a second photo in the grid
8. Tap ✕ on the first photo in the bottom panel

Result:
The grid unmarks the removed photo, but the panel still shows its thumbnail instead of the photo still selected.
摘要：格線已取消該相片，但下方面板仍顯示被移除的相片，而非仍選取的相片。
{17.0.0_rcat12_panel_keeps_removed_photo.jpg}

Expect Result:
The removed photo leaves the panel and the grid; the panel shows only the photos still selected.
摘要：被移除的相片應同時離開面板與格線，面板只顯示仍選取的相片。

Note:
Device: Samsung SM-A5360 / Android 12
Spec Link: Reel Creator Design spec, Add Media board (picked photos in the bottom panel with ✕, Media Room behaviour) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37201
<Claude Reviewed>
```

**Images:** `20261210_eBug_drafts_Reel-Creator-AI-Transition-R3_17.0.0_images/01_ISS-RCAT-12/`

---

## 2. ISS-RCAT-13 — A Free account short of credits gets the Pro paywall at 「Generate」, not the credit page  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-059  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612081

> **QA note — not pasted into eBug.** R-074 (Design ds-alt-exception 預覽頁 · credits 不足 「點 Generate 時檢查 credits」「不夠 → 跳 Credit 頁購買」「沒有免費試用」). Filed to PM for a decision, not to RD: on a Pro account the credit page opened (R1 O-7, TC-059 on 2612041), so the paywall for Free looks like an app-wide sales rule the Design does not mention; whether a Free user short of credits should see the Pro offer first is a product call. The account holds credits from a 200-credit pack (logcat `eventId=purchase_cp200`), so Free accounts can buy packs. Seen at TC-059 (22:44:03, Selfie Shake ◆36, balance 25) and again at TC-084 (from AI Magic, 23:01); no task created, nothing charged (totalRemain 25 before and after). The logcat also shows `checkFeatureCredit … JsonSyntaxException` before `checkCreditRemain:REMAIN_NOT_ENOUGH`, the same exception as DRA262612P0080 (Generate on Photos & Videos templates); here the app falls back and the balance check itself is right. Proposal follows the Design.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UX] Reel Creator: Free account short of credits gets the Pro paywall, not the credit page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Mine」 and check a Free account with fewer than 36 credits
3. Tap 「Home」
4. Tap 「Cinematic Reel Creator」 on the Launcher
5. Tap 「Selfie Shake」 in the 「Transitions」 row
6. Tap 「Use」
7. Tap four photos
8. Tap 「Next」
9. Tap 「Generate」

Result:
With 25 credits and 「Generate ◆36」, a Free account gets the 「PowerDirector Pro」 subscription paywall.
摘要：Free 帳號 25 credits、Generate 需 36 時，跳出「PowerDirector Pro」訂閱頁。
{17.0.0_rcat13_balance_25_generate_36.jpg} {17.0.0_rcat13_pro_paywall.jpg} {17.0.0_rcat13_pro_paywall_log.txt}

Expect Result:
Proposal: open the credit page (My Credits, 「Buy More」) as the Design draws, for Free accounts too (PM to confirm).
摘要：建議：依 Design，Free 帳號也開啟 Credit 頁（My Credits）（請 PM 確認）。
Spec string: 「不夠 → 跳 Credit 頁購買」

Note:
Device: Samsung SM-A5360 / Android 12
Spec Link: Reel Creator Design spec, Alternative & Exception board (預覽頁 · credits 不足: 不夠 → 跳 Credit 頁購買) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45278
<Claude Reviewed>
```

**Images:** `20261210_eBug_drafts_Reel-Creator-AI-Transition-R3_17.0.0_images/02_ISS-RCAT-13/`

---

## 3. ISS-RCAT-14 — Send Feedback has nothing under 「Attach Screenshots (Images)」: no screenshot and no ＋ tile  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-079  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612081

> **QA note — not pasted into eBug.** Related to DRA262612P0099 (Assigned: Send Feedback attaches no result screenshot, filed from R1 on 2612041), which stays in dedupe.txt and gets no comment (overlay rule 6). What is new on 2612081: on 2612041 the section had an empty ＋ tile and 「0 MB of 5 MB used」, so a user could add an image by hand; now the page source holds only the label 「Attach Screenshots (Images)」 followed directly by btn_submit, so nothing can be attached at all. The Design (ds-alt-exception Send Feedback phone) draws an attachment under the label and states 「自動附上成品截圖」. Opened from Micro Cinema 01's result page; Submit was not pressed. If the reviewer judges this the same defect as P0099, drop the card (it then goes to dedupe.txt).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Send Feedback shows no ＋ tile or screenshot under 「Attach Screenshots (Images)」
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
Nothing is under 「Attach Screenshots (Images)」: no screenshot, no ＋ tile and no size line, so no image can be added.
摘要：「Attach Screenshots (Images)」下方空白，沒有截圖、＋ 或容量文字，無法附加任何圖片。
{17.0.0_rcat14_no_attach_tile.jpg}

Expect Result:
The result's screenshot is attached under 「Attach Screenshots (Images)」, with a ＋ tile to add images as on 2612041.
摘要：應自動附上成品截圖，並保留 2612041 上的 ＋ 以加入圖片。
Spec string: 「自動附上成品截圖」

Note:
Device: Samsung SM-A5360 / Android 12
Basis: In-product — build 2612041 showed a ＋ tile and 「0 MB of 5 MB used」 here (DRA262612P0099's frame)
Spec Link: Reel Creator Design spec, Alternative & Exception board (Send Feedback: 自動附上成品截圖) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45278
<Claude Reviewed>
```

**Images:** `20261210_eBug_drafts_Reel-Creator-AI-Transition-R3_17.0.0_images/03_ISS-RCAT-14/`

---

## 4. ISS-RCAT-15 — Five Selfie Shake generations average 5 min 28 s of processing, over the 5-minute limit  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-080  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612081

> **QA note — not pasted into eBug.** R-098: the team's GAI performance rule (KP-140, measured as KP-141): over five runs on a stable network the average processing time (uploads done → result ready) is under 5 minutes; a single slow run alone is not a failure. No PM or Design board states a time, so the Spec Link names the rule and points at the Recent Task processing → done arrow of the Design. R3-e, 2026-12-11, Stage, Wi-Fi 17F-QAAPP-2.4G: Selfie Shake (Transitions, 4 Photos, 0:04, ◆36, the cheapest template; no 「2-10 Photos」 template with Language / Aspect Ratio on the Home, so not six photos), the same four photos, each run started after the previous finished. Generate → `Apply Effect: start` → server Done (FCM 「Good news!」 push or `applyEffect status: Done`): 10:28:25 → 10:28:30 → 10:33:44 (5:13.6); 10:37:24 → 10:37:29 → 10:41:22 (3:53.1); 10:45:00 → 10:45:06 → 10:53:23 (8:16.8); 10:58:01 → 10:58:06 → 11:04:02 (5:56.6); 11:09:07 → 11:09:11 → 11:13:09 (3:57.9). Upload average 5.1 s (photos have no upload limit, KP-139), processing average 327.6 s = 5 min 28 s, Generate → done 5 min 33 s. The run numbers here leave out the TC-084 / TC-065 task (offline 7 min, not a stable network), which the rows' own texts count as run 1. The card estimated 「3 minutes left…」 at the start of the 8:17 run (left frame). For comparison: R1 on 2612041 (A55, Snap & Sway ◆54) averaged 4:07, and R3-c on 2026-12-10 took 2:57 and 3:30 for this template, so the time varies with server load; the slowness is on the server side (the app only polls). RD's comment on DRA262611P0084 (AI Video Enhance, ProposeNAB) says the vendor's model time can be the limit; RD may forward this to the server team. The reviewer may add the 「[Performance]」 tag as on DRA262612P0133 and DRA262611P0084. Whole-pool dedupe: no Android ticket on Reel Creator / AI Transition processing time (DRA262612P0094 is the card's estimate standing still, DRA262612P0133 the template thumbnails).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator: Five Selfie Shake generations average 5 min 28 s of processing, over 5 min
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Tap 「Selfie Shake」 in the 「Transitions」 row
4. Tap 「Use」
5. Tap four photos
6. Tap 「Next」
7. Tap 「Generate」
8. Wait on Recent Task until the card shows 「View」
9. Repeat steps 2 to 8 four more times with the same photos
10. Check the processing time of each task

Result:
Processing took 3 min 53 s to 8 min 17 s over five generations, 5 min 28 s on average, over the 5-minute limit.
摘要：連續生成 5 次，處理時間 3 分 53 秒至 8 分 17 秒，平均 5 分 28 秒，超過 5 分鐘。
{17.0.0_rcat15_run3_processing_8min17.jpg} {17.0.0_rcat15_five_generations_log.txt}

Expect Result:
Over five generations on a stable network, processing after the upload averages under 5 minutes.
摘要：穩定網路下連續生成 5 次，上傳後的平均處理時間應少於 5 分鐘。

Note:
Device: Samsung SM-A5360 / Android 12
Spec Link: Reel Creator Design spec, Main Flow · 2-10 Photos board (Recent Task · Processing → 完成; time standard: team GAI performance rule, average processing under 5 minutes over five runs) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-40476
<Claude Reviewed>
```

**Images:** `20261210_eBug_drafts_Reel-Creator-AI-Transition-R3_17.0.0_images/04_ISS-RCAT-15/`

---

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| TC-001, TC-082 | Launcher tile and AI Magic card still read 「Cinematic Reel Creator」 | DRA262612P0081 (NewCreated) and, for the missing 「NEW」 badge, DRA262612P0118 (NewCreated) (dedupe.txt). The app's own strings read 「Reel Creator」 (KP-184): CMS name. |
| TC-013 | Black page before the preview cover | DRA262612P0092 (NeedCodeReview; dedupe.txt). |
| TC-017 | Fast timeline drag holds one frame | DRA262612P0091 (NeedCodeReview; dedupe.txt; Q-7 filed). |
| TC-019 (TC-020, TC-021, TC-125 Blocked) | No 「More」 on a long description | DRA262612P0082 (NeedCodeReview; dedupe.txt). |
| TC-025, TC-027, TC-037 (sources) | 「All ▾」 album list, stock tabs, no Recents / My Cloud | Ruling: DRA262612P0084 and DRA262612P0085 closed NAB (2026-12-08 bug review: My Cloud is iOS-only; Android Add Media is Local + 3rd party). No newer spec contradicts it; the rows' expectations change at the next draft (Q-10 determined). |
| TC-027, TC-033 (0 picks) | No panel or Next at 0 picks | DRA262612P0083 (NeedCodeReview; dedupe.txt). |
| TC-028, TC-029, TC-033 (wording) | 「N clips selected」, no (n/max) | DRA262612P0090 (Assigned; dedupe.txt). Numbers 「1」 not 「01」: DRA262612P0105 (Assigned, design check) (dedupe.txt). |
| TC-034 | No 「Unsupported File Format」 mask | DRA262612P0089 (Assigned) and DRA262612P0111 (Assigned: no 「Unsupported File Format」 label) (dedupe.txt; Q-11 filed). |
| TC-043 | The last photo can be deleted | Q-14 determined: the Design behaviour shipped. |
| TC-044 | ＋ cell removed at the maximum | DRA262612P0086 (NeedCodeReview; dedupe.txt). |
| TC-045 | No settings card on a 1-photo template | Q-16 determined: Design 「兩個都沒有 → 整張卡拿掉」. |
| TC-056 | New card shows 「Retry」 before 「Processing…」 | DRA262612P0093 (NeedCodeReview; dedupe.txt). |
| TC-058 (O-5) | Selfie Shake 01 leaves out two of the four photos; a generated woman fills the shots | DRA262612P0131 (Assigned: Selfie Shake skips photos) and DRA262612P0130 (NewCreated, PM: invents a person when photos contain no people) (dedupe.txt). |
| TC-062 (O-4) | Micro Cinema card stuck at 「7 minutes left…」 50 % | DRA262612P0094 (Assigned; dedupe.txt). Polling stopping off Recent Task is DRA262612P0095's area. |
| TC-065 (R3-e) | Offline the card never shows 「Retry」 and stays 「Processing…」 after reconnecting until Recent Task is reopened | DRA262612P0096 (RDResolved on 2612041, fix in PR 4305; still reproduces on 2612081, 2026-12-11). Same-OS ticket, not closed: dedupe.txt only, for information; no comment, reopen or reject (overlay rule 6). |
| TC-072, TC-076 | No 「Shorts」 / 「IG Reels」 in 「Share to」 | DRA262611P0422 (Shorts) and DRA262612P0097 (IG Reels; 「Instagram」 is now listed) (dedupe.txt). |
| TC-075 | Back from Add Text / Edit Music skips the result page | DRA262612P0098 (NewCreated; dedupe.txt). |
| TC-079 (screenshot) | No result screenshot attached | DRA262612P0099 (Assigned; dedupe.txt); the missing ＋ tile is ISS-RCAT-14. |
| TC-089, TC-092 | Reel Creator first-layer on the Photo / PIP Photo toolbars | DRA262612P0088 (NewCreated; dedupe.txt; Q-21 filed). |
| O-1 | Non-first cards open frozen, no timeline | DRA262612P0137 (Assigned; dedupe.txt). |
| O-2 | System Back after 「View」: result → Recent Task → Home → Add Media → Home | No row expects system Back from Recent Task after a generation (Q-6 covers ‹); recorded for the next draft, not raised. |
| O-6 | Cold start on the Free account shows the AI Mini Drama intro and the Pro paywall | Outside this feature's spec (launch flow); not raised. |

## Reconciliation against the report

108 rows (after R3-e, 2026-12-11): 62 Pass, 28 Fail (20 `defect`, 8 `question`), 18 Blocked (3 defect, 15 test-data); 6 observations. R3-e reran the nine credit-blocked rows: TC-069, TC-070, TC-071, TC-084, TC-088, TC-091 Pass, TC-065 and TC-080 Fail, TC-094 still Blocked (9 credits, 27 short). 4 entries; the run counts failed cases and this file defects, so the numbers differ by design.

### Delta

| Change | Cases | Running total |
|---|---|---|
| Start: failed cases | 28 | 28 |
| Off the drafts: same-OS tickets cover the whole row | TC-001, TC-013, TC-017, TC-019, TC-027, TC-028, TC-029, TC-033, TC-034, TC-044, TC-056, TC-062, TC-065, TC-072, TC-075, TC-076, TC-082, TC-089, TC-092 | 9 |
| Ruled NAB (DRA262612P0084 / P0085), not raised | TC-025, TC-037 | 7 |
| Determined questions, not raised | TC-043, TC-045 | 5 |
| Off the drafts at dedupe: DRA262612P0131 / P0130 | TC-058 | 4 |
| Entries (TC-079 keeps a new part beside DRA262612P0099) | TC-030, TC-059, TC-079, TC-080 | 4 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | dedupe DRA262612P0081 |
| TC-013 | Fail | defect | dedupe DRA262612P0092 |
| TC-017 | Fail | question | dedupe DRA262612P0091 (Q-7) |
| TC-019 | Fail | defect | dedupe DRA262612P0082 |
| TC-025 | Fail | defect | not raised (ruling: DRA262612P0084 / P0085 NAB) |
| TC-027 | Fail | defect | dedupe DRA262612P0083 (sources: ruling NAB) |
| TC-028 | Fail | defect | dedupe DRA262612P0090 |
| TC-029 | Fail | defect | dedupe DRA262612P0090 |
| TC-030 | Fail | defect | 1. ISS-RCAT-12 |
| TC-033 | Fail | defect | dedupe DRA262612P0083 / P0090 |
| TC-034 | Fail | question | dedupe DRA262612P0089 (Q-11) |
| TC-037 | Fail | defect | not raised (ruling: DRA262612P0084 NAB) |
| TC-043 | Fail | question | not raised (Q-14) |
| TC-044 | Fail | defect | dedupe DRA262612P0086 |
| TC-045 | Fail | question | not raised (Q-16) |
| TC-056 | Fail | defect | dedupe DRA262612P0093 |
| TC-058 | Fail | question | dedupe DRA262612P0131 / P0130 |
| TC-059 | Fail | question | 2. ISS-RCAT-13 |
| TC-062 | Fail | defect | dedupe DRA262612P0094 |
| TC-065 | Fail | defect | dedupe DRA262612P0096 (RDResolved, reproduces; information only) |
| TC-072 | Fail | defect | dedupe DRA262611P0422 / DRA262612P0097 |
| TC-075 | Fail | defect | dedupe DRA262612P0098 |
| TC-076 | Fail | defect | dedupe DRA262611P0422 / DRA262612P0097 |
| TC-079 | Fail | defect | 3. ISS-RCAT-14 (screenshot part: dedupe DRA262612P0099) |
| TC-080 | Fail | defect | 4. ISS-RCAT-15 |
| TC-082 | Fail | defect | dedupe DRA262612P0081 |
| TC-089 | Fail | question | dedupe DRA262612P0088 (Q-21) |
| TC-092 | Fail | question | dedupe DRA262612P0088 (Q-21) |
| O-1 | observation | — | dedupe DRA262612P0137 |
| O-2 | observation | — | not raised |
| O-3 | observation | — | folded into 1. ISS-RCAT-12 |
| O-4 | observation | — | dedupe DRA262612P0094 |
| O-5 | observation | — | dedupe DRA262612P0130 / P0131 |
| O-6 | observation | — | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 3, 4 |
| PM | 2 |

### Filing order

**1**, **3**, **4**, **2** (proposed). Nothing is filed until the review page's decisions come back.

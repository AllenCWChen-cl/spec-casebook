# AI Video Enhance (Android) — eBug drafts, round R5, PDR-A 16.9.0 build 2611301

**Source:** pdr-spec-agent-v2 run `library/pdr/video-enhance/android/runs/2026-12-01-r5-full/` — round R5 (table Android v16, draft 20261126-170000, 246 rows), 2026-12-01 17:53 → 2026-12-02 05:00 on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, build 16.9.0.2611301 (CL_Deluxe.16.9.0.2611301_DRA261109-01_R10, SR DRA261109-01; re-signed debuggable APK of the same build, MD5 of the original 14D66DF377B8DCB471DADE8EC7C22FB3), Stage server, account cltqauiap2@gmail.com (Pro test subscription on the Play test sheet).

**TR:** TR261130-0104 (header 「16.9.0.2611301 (Deluxe) … (R10)」, product PowerDirector Mobile for Android, template Generic v16.9; read 2026-12-02).

**Status:** FILED 2026-12-02 on the reviewer's decisions (`decisions.md`; ISS-VEA-63 raised to S2): ISS-VEA-63 → DRA262611P0433, ISS-VEA-64 → DRA262611P0434, ISS-VEA-65 → DRA262611P0435 (`filed_bugcodes.md`).

Filed by: ETHAN_HSU on 2026-12-02

Rules: spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log on failure-related entries, no video); Design links only from 「AI Video Enhance_26.09_v2」 (REQ-010); PM decisions propose a solution (2026-11-27).

**What is drafted:** 3 entries for failures new in R5 or no longer carried by an open ticket (2 RD, 1 PM). Every other R5 failure sits on an Android ticket or a ruling (`dedupe.txt`). Deduped against the whole Android pool on 2026-12-02 (`dedupe-query.txt`).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-VEA-63 — The no-network toast is cut off after two lines  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-100  ·  **Reproduce:** 2/2 (two taps)  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** DRA262611P0077 (offline 「Enhance」 showed nothing) is fixed on 2611301 and closed: each tap now shows a toast, nothing is uploaded or charged and no card is made (TC-100 passes on those points). The toast is a two-line system toast that ends in 「…」: 「No connection available. Check your network connection and …」, so the user never reads the end of the sentence (the TR verify on the SM-A5560 saw 「…and t…」). The only copy the spec gives is PM C3 [建議] 「Upload failed. Check your connection and try again.」 (R-079), a proposal, quoted as such; the truncation is wrong whatever the wording, so it goes to RD (truncation stays RD). Reviewer: if PM must first settle the wording, switch Owner to PM. Log: `16.9.0_vea63_offline_toast_log.txt` (two toast calls, no network calls).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: The no-network toast is cut off after two lines
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap 「Try It Now」 on the Demo page
4. Tap a 1 s 720p video in Add Media
5. Turn Wi-Fi off on the phone
6. Tap 「Enhance」
7. Check the result

Result:
The toast reads 「No connection available. Check your network connection and …」; its end is cut off.
摘要：離線點「Enhance」的提示被截斷，只顯示兩行並以「…」結尾，無法看到完整訊息。
{16.9.0_vea63_offline_toast_cut.jpg} {16.9.0_vea63_offline_toast_log.txt}

Expect Result:
The whole message is readable, e.g. PM's proposed 「Upload failed. Check your connection and try again.」
摘要：提示訊息應完整顯示，例如 PM 建議的文字。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Related: DRA262611P0077 (no toast at all, fixed in 16.9.0.2611271, Close)
Spec Link: AI Video Enhance PM spec, Logic 補充 board (C2 ② network check, C3 [建議] 「Upload failed. Check your connection and try again.」) -
https://www.figma.com/design/mppB4GYkuVMVvHrdBeSAAU/AI-Video-Enhance?node-id=405-1108
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Video-Enhance-R5_16.9.0_images/01_ISS-VEA-63/`

---

## 2. ISS-VEA-64 — A long video's thumbnail strip stays empty for 2–3 s when opened from Add Media  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-371, TC-372 (Q-34; compared with TC-373, TC-374)  ·  **Reproduce:** 4/4 (2 videos × 2 entries)  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** **Open question Q-34 filed to PM for a decision** (`[AIAgent][UX]`, BugBelong PM). REQ-047 (user, 2026-11-26): from Add Media a long video takes a while to show its thumbnails, from the timeline they show at once; no source gives an allowed delay or a loading state. R4 (2611251) did not reproduce it (strip full ~0.5–1.0 s). On 2611301, screen-recorded at 10 fps: from the Launcher (TC-371) the strip of ve-0800-1080p30 stays an empty white box ~1.4 s after the panel and is full ~3.4 s after it (ve-1230-1080p30: ~2.6 s); from the AI Magic tab (TC-372) empty ~1.3 s, full ~3.2 s (12:30: ~2.0 s). From the main-track clip toolbar (TC-373) the same 08:00 video's strip is full ~0.7 s after the panel, from the PIP Video toolbar (TC-374) at once. The Preview's first frame shows within ~0.3 s from every entry. No loading state shows on the empty strip. Proposal from the editor entry's own behaviour. No log cause (UI timing; the recordings stay in the run folder).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] AI Video Enhance: Long video's thumbnail strip stays empty 2–3 s from Add Media
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap the AI Magic tab
3. Tap 「Video Enhance」
4. Tap 「Try It Now」 on the Demo page
5. Tap an 8:00 1080p video in Add Media
6. Watch the thumbnail strip under 「Selected Length」
7. Check the result

Result:
The strip is empty, with no loading state, and full only ~3.2 s after the panel opens; from the editor ~0.7 s.
摘要：從 Add Media 開啟長影片時，縮圖條約 2–3 秒才填滿，期間為空白；從時間軸開啟則立即顯示。
{16.9.0_vea64_strip_empty_from_ai_magic.jpg} {16.9.0_vea64_strip_full_from_editor.jpg}

Expect Result:
Proposal: the strip fills within ~1 s as from the editor, else shows a loading state (PM to confirm).
摘要：建議縮圖條約 1 秒內填滿，否則顯示載入中（請 PM 確認）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Related: Open question Q-34 (thumbnail delay on a long video, REQ-047)
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), AI Video Enhance board (Selected Length thumbnail strip; no delay or loading state drawn) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3300-32003
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Video-Enhance-R5_16.9.0_images/02_ISS-VEA-64/`

---

## 3. ISS-VEA-65 — Recent task after 「Enhance」 has no ‹ back to the panel; its top-left button goes to the Launcher  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-141 step 1 (O-11, O-13; R4 O-9, O-20, O-29)  ·  **Reproduce:** 3/3 (21:38, 21:49 from the Launcher; R5-j from the clip toolbars it goes to the editor)  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** **Closed ticket, bug back on the other path.** DRA262611P0081 (Close, fixed in 16.9.0.2611251) fixed Recent task opened from the panel's history icon: it now has ‹ and ⌂ and ‹ / system Back return to the panel (TC-140, TC-208 pass). Its verify (2026-11-30, SM-A5560) noted that the Recent task that opens by itself after 「Enhance」 is "the other entry and is unchanged". The Design's Main Flow draws exactly that page (VE · 03 Generating → Recent · processing, 3293-13681) with ‹ (→ VE · 02, arrow 3293-13718) and ⌂. On 2611301 that page shows only one top-left button, drawn as ⌂ (resource btnBack), plus 「Manage」, the 1 Year notice and 「Create another one」; tapping it closes Recent task and opens the Launcher (logcat `onBackInvoked` on VideoEnhanceRecentTasksActivity, then Project2Activity), so the panel and its settings are lost; from the clip toolbars it returns to the editor. So this is a new card naming P0081 as related, not a comment on it. Log: `16.9.0_vea65_top_left_log.txt`.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Video Enhance: Recent task opened after 「Enhance」 has no ‹; its ⌂ goes to the Launcher
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap 「Try It Now」 on the Demo page
4. Tap a 30 s 720p video in Add Media
5. Tap 「Enhance」
6. Wait until Recent task opens by itself with the 「Processing…」 card
7. Tap the button at the top left of Recent task
8. Check the result

Result:
Recent task has only ⌂ at the top left, no ‹; ⌂ opens the Launcher and the panel is lost.
摘要：自動開啟的 Recent task 只有 ⌂ 沒有 ‹，點擊回到 Launcher。
{16.9.0_vea65_recent_after_enhance.jpg} {16.9.0_vea65_launcher_after_tap.jpg} {16.9.0_vea65_top_left_log.txt}

Expect Result:
Recent task shows ‹ and ⌂ as drawn; ‹ returns to the panel, ⌂ opens the Launcher.
摘要：自動開啟的 Recent task 應同時有 ‹ 與 ⌂；‹ 回到設定面板，⌂ 回到 Launcher。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Related: DRA262611P0081 (Close, fixed in 16.9.0.2611251 for Recent task opened from the panel's icon only)
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Recent · processing ‹ → VE · 02, arrow 3293-13718) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13718
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Video-Enhance-R5_16.9.0_images/03_ISS-VEA-65/`

---

## Already filed on Android or ruled (dedupe.txt only, not drafted)

Every other R5 failure repeats an Android ticket or a ruling; the list with rows is `dedupe.txt`. Highlights for the reviewer:

- TC-022 step 3 (8K now greyed 「Unsupported File Format」, toast 「This video isn't supported. Try one up to 4K.」): the DRA262611P0101 fix (Close) follows PM's ruling on that ticket (GARY_HSIEH 2026-11-17, PM spec 405-1108 E1 / A2: over 4K is not supported). A ruling newer than the Design's 預設值規則: not a bug; TC-022 changes at the next draft. Steps 4–5 (under 1 s, MKV) stay on DRA262611P0089.
- TC-352 / TC-357 (‹ and Back on Add Media from the AI Magic Demo page go to the AI Magic tab): DRA242410-0142 (Close, Q-9 ruling), as TC-021 / TC-201 from the Launcher.
- TC-354 / TC-360 / TC-367 (no ⓘ by 「Selected Length」 within the Mode limit): DRA262611P0340 (Assigned). Their Mode-bubble part is fixed (DRA262611P0338, Close).
- TC-115 (Home during the upload: the task goes on and is charged): DRA262611P0079 closed with PM's rule (charge only once the upload reaches the server; GARY_HSIEH 2026-11-17): Q-18 determined, TC-115 changes at the next draft.
- TC-229, TC-245, TC-251, TC-254 (O-14, O-18): 4 of the 36 combination results, all 4K at 60 / 120 fps, opened a blank Result page (no frame, no time) on the first 「View」 and loaded only after Back and 「View」 again; logcat: download 200, `VideoCrypto: Decryption completed`, then a toast call (`qqm.invoke:33`). Same symptom as the open DRA262611P0080 (Assigned; 「black Result page that never loads or plays」, from the completion banner; RD 2026-11-27: cannot reproduce on Pixel 9a), so not drafted. R5 gives a reliable repro (Pro, 3.2 s 720p 30 fps source, Professional / 4K / 120fps, card 「View」); commenting on P0080 is blocked (overlay rule 6): the user decides whether to pass it on.
- TC-371 – TC-374 knob lag (frame holds during the drag): DRA262611P0208 / P0113 (Q-27). The strip delay of TC-371 / TC-372 is ISS-VEA-64.

## Not filed (observations of the run)

- O-23 / O-12: left tasks become 「Error」 / 「View Details」 cards; their refunds come on the server's schedule (KF-003): read in the run-end ledger (report.md). The upload going on after 「Leave」 (O-24): DRA262611P0094.
- O-1 Google Drive error 10 on the re-signed debuggable APK only: Drive works on the original-signed build (TC-255 recheck 2026-12-02).
- O-4 / O-7 credit moves at the Pro lapse and re-buy: the Monthly Credit Bonus taken back (−100, 「refund」) at the lapse and two AI Mini Drama refunds (+75 ×2 at 20:00) from the TR verify on the shared account: not this feature.
- O-5 「Charge 1 credit per second」 singular: correct English for X = 1; the Design draws only the template 「Charge X credits per second」 (TC-274 Pass).
- O-8 Demo page back after `pm clear`: knowledge (KF-019). O-11 / O-13: the post-Enhance Recent task's top-left button (ISS-VEA-65). O-2 Getty 「Premium」 tab: another feature. O-3, O-6, O-9, O-10, O-15 – O-17, O-19 – O-22, O-25: fixes, knowledge, recipes or account state (report.md).

## Reconciliation against the run

246 rows: 147 Pass, 93 Fail (44 defect, 49 question), 6 Blocked; 25 observations.

| Item | Rows | Became |
|---|---|---|
| No-network toast cut | TC-100 | 1. ISS-VEA-63 (RD, UI) |
| Q-34 strip delay from Add Media | TC-371, TC-372 | 2. ISS-VEA-64 (PM, UX) |
| Post-Enhance Recent task: no ‹ to the panel | TC-141 step 1; O-11, O-13 | 3. ISS-VEA-65 (RD, Functional; P0081 related) |
| 4K 60 / 120 fps result blank on the first View | TC-229, TC-245, TC-251, TC-254; O-14, O-18 | dedupe DRA262611P0080 (open: black Result page that never loads) |
| Every other failure | 85 rows | existing tickets or rulings (`dedupe.txt`) |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-002 | Fail | defect | dedupe DRA262611P0071 |
| TC-201 | Fail | defect | cited DRA242410-0142 (Q-9 ruling) |
| TC-021 | Fail | question | cited DRA242410-0142 (Q-9 ruling) |
| TC-371 | Fail | question | ISS-VEA-64 (strip, Q-34); dedupe DRA262611P0208 (knob lag, Q-27) |
| TC-315 | Fail | question | dedupe DRA262611P0233 |
| TC-316 | Fail | question | dedupe DRA262611P0234 |
| TC-317 | Fail | question | dedupe DRA262611P0235 |
| TC-022 | Fail | defect | dedupe DRA262611P0089 (under 1 s, MKV); 8K: ruling on DRA262611P0101 |
| TC-013 | Fail | question | cited DRA262611P0088 (PM, Close) |
| TC-351 | Fail | question | dedupe DRA262611P0326 (Q-14) |
| TC-259 | Fail | question | dedupe DRA262611P0117 |
| TC-037 | Fail | defect | dedupe DRA262611P0092 |
| TC-350 | Fail | question | cited DRA262611P0325 (Q-28, Cancelled by PM) |
| TC-270 | Fail | defect | dedupe DRA262611P0076 |
| TC-042 | Fail | question | dedupe DRA262611P0113 (Q-27) |
| TC-214 | Fail | question | dedupe DRA262611P0113 (Q-27) |
| TC-043 | Fail | question | dedupe DRA262611P0091 |
| TC-215 | Fail | question | dedupe DRA262611P0208 (Q-27) |
| TC-044 | Fail | question | dedupe DRA262611P0113 (Q-27) |
| TC-216 | Fail | question | dedupe DRA262611P0113 (Q-27) |
| TC-272 | Fail | question | dedupe DRA262611P0113 (Q-27) |
| TC-045 | Fail | question | dedupe DRA262611P0090 (Q-24) |
| TC-264 | Fail | question | dedupe DRA262611P0090 (Q-24) |
| TC-052 | Fail | defect | dedupe DRA262611P0115 |
| TC-260 | Fail | defect | dedupe DRA262611P0076 |
| TC-269 | Fail | defect | dedupe DRA262611P0089 / P0076 |
| TC-096 | Blocked | test-data | not filed: Blocked low balance |
| TC-320 | Blocked | test-data | not filed: Blocked low balance |
| TC-207 | Blocked | test-data | not filed: Blocked low balance |
| TC-098 | Blocked | test-data | not filed: Blocked low balance |
| TC-100 | Fail | question | ISS-VEA-63 (DRA262611P0077 fixed) |
| TC-110 | Fail | defect | dedupe DRA262611P0078 |
| TC-112 | Fail | defect | dedupe DRA262611P0236 |
| TC-115 | Fail | question | ruling on DRA262611P0079 (Close; Q-18) |
| TC-211 | Fail | question | dedupe DRA262611P0339 (Q-20) |
| TC-133 | Fail | question | dedupe DRA262611P0095 (Q-16) |
| TC-141 | Fail | defect | ISS-VEA-65 (DRA262611P0081 related, Close) |
| TC-152 | Fail | defect | cited DRA262611P0096 (PM, Cancelled) |
| TC-144 | Fail | defect | cited DRA262611P0097 (PM, Close; Q-8) |
| TC-265 | Fail | defect | dedupe DRA262611P0084 |
| TC-266 | Fail | defect | dedupe DRA262611P0084 |
| TC-267 | Fail | defect | dedupe DRA262611P0084 |
| TC-268 | Blocked | test-data | not filed: Blocked test-data (no task 2 days old) |
| TC-174 | Blocked | observability | not filed: Blocked observability (no server fault switch) |
| TC-223 | Fail | question | cited DRA262611P0096; dedupe DRA262611P0116 |
| TC-219 – TC-238 (17 rows, TC-223 above) | Fail | defect | dedupe DRA262611P0084, P0116; cited P0096; TC-229 also DRA262611P0080 (O-14) |
| TC-239 – TC-254 (16 rows) | Fail | question | cited DRA262611P0096; dedupe DRA262611P0116; TC-245 / TC-251 / TC-254 also DRA262611P0080 (O-18) |
| TC-162 | Fail | question | dedupe DRA262611P0100 (Q-11) |
| TC-165 | Fail | question | dedupe DRA262611P0100 (Q-11) |
| TC-352 | Fail | question | cited DRA242410-0142 (Q-9 ruling) |
| TC-357 | Fail | question | cited DRA242410-0142 (Q-9 ruling) |
| TC-372 | Fail | question | ISS-VEA-64 (Q-34); dedupe DRA262611P0208 (Q-27) |
| TC-353 | Fail | defect | dedupe DRA262611P0076 |
| TC-354 | Fail | question | dedupe DRA262611P0340 |
| TC-355 | Fail | defect | dedupe DRA262611P0092, P0113 / P0208; cited P0097 |
| TC-356 | Fail | defect | cited DRA262611P0096 |
| TC-358 | Fail | defect | dedupe DRA262611P0076 |
| TC-373 | Fail | question | dedupe DRA262611P0208 (Q-27) |
| TC-360 | Fail | question | dedupe DRA262611P0340 |
| TC-361 | Fail | defect | dedupe DRA262611P0092, P0113 / P0208; cited P0097 |
| TC-362 | Fail | defect | dedupe DRA262611P0100 (Q-11); cited P0096 |
| TC-374 | Fail | question | dedupe DRA262611P0208 (Q-27) |
| TC-365 | Fail | defect | dedupe DRA262611P0076 |
| TC-367 | Fail | question | dedupe DRA262611P0340 |
| TC-368 | Fail | defect | dedupe DRA262611P0092, P0113 / P0208; cited P0097 |
| TC-369 | Fail | defect | dedupe DRA262611P0100 (Q-11 / Q-30); cited P0096 |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 3 |
| PM | 2 |

### Filing order

3, 1, 2 (ISS-VEA-65, ISS-VEA-63, ISS-VEA-64), on TR261130-0104 (build 2611301), template Generic v16.9.

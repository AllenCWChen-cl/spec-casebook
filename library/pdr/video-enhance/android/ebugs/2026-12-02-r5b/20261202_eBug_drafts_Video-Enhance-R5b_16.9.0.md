# AI Video Enhance (Android) — eBug drafts, round R5 addendum, PDR-A 16.9.0 build 2611301

**Source:** pdr-spec-agent-v2 run `library/pdr/video-enhance/android/runs/2026-12-01-r5-full/` — round R5 (table Android v16, draft 20261126-170000, 246 rows), 2026-12-01 17:53 → 2026-12-02 05:00 on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, build 16.9.0.2611301 (CL_Deluxe.16.9.0.2611301_DRA261109-01_R10), Stage server, account cltqauiap2@gmail.com (Pro test subscription on the Play test sheet).

**TR:** TR261130-0104 (header 「16.9.0.2611301 (Deluxe) … (R10)」, product PowerDirector Mobile for Android, template Generic v16.9; the TR the R5 batch was filed on).

**Status:** DRAFT 2026-12-02, waiting for review. Not filed.

Rules: spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, no video); Design links only from 「AI Video Enhance_26.09_v2」 (REQ-010); PM decisions propose a solution (2026-11-27); closed tickets from before the feature's newest update do not stand in for a failure today (user, 2026-12-02).

**What is drafted:** 1 entry, from four R5 rows the R5 batch cited to the closed DRA242410-0142 instead of filing (user, 2026-12-02: 「Closed and failed again → new bug (old feature new update)」).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-VEA-66 — ‹ and Back on Add Media skip the Demo page  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-021, TC-201 (from the Launcher), TC-352 step 6, TC-357 (from the AI Magic tab); Q-9  ·  **Reproduce:** 4/4 (‹ and system Back, from both entries; same in R1 – R4)  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** **Closed ticket from the old feature, failing again after the update.** DRA242410-0142 (PDR-A 14.5.1, 「AI Video Enhancer」, HAUSEN_LIN, Close; fixed in 15.1.0.2503311, RD TACO_CHANG 2025-03-27: 「Spec changed」, Recent-task Figma 1-79) made ‹ on the media picker go to the Launcher instead of the Demo page. The 2026 update (Design 「AI Video Enhance_26.09_v2」) draws ‹ on Add Media with no arrow (Q-9), so the old ruling is not carried over: PM decides again. On 2611301: from the Launcher, 「Try It Now」 on the Demo page → Add Media → ‹ (top_toolbar_back) or system Back → the Launcher; from AI Magic › AI Enhance, the same → the AI Magic tab. Back from the Result page returns to Recent task as the Design draws (TC-155 Pass). No log cause (navigation; R5-a / R5-j log slices hold no failure, error or credit line in the case windows). Proposal follows the spec agent v2's R-014 assumption (the previous page). Reviewer: if PM's 2025 rule should stand, mark it Not raised and TC-021 / TC-201 / TC-352 / TC-357 change at the next draft instead.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] AI Video Enhance: ‹ and Back on Add Media skip the Demo page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Enhance」 on the Launcher
3. Tap 「Try It Now」 on the Demo page
4. Tap ‹ at the top left of Add Media
5. Check the result

Result:
The Launcher opens; the Demo page is skipped. System Back does the same, and from the AI Magic tab both go to AI Magic.
摘要：Add Media 的 ‹ 或系統返回略過 Demo 頁，直接回到 Launcher 或 AI Magic。
{16.9.0_vea66_demo_page_try_it_now.jpg} {16.9.0_vea66_launcher_after_back.jpg}

Expect Result:
Proposal: ‹ and Back on Add Media return to the Demo page it was opened from (PM to confirm).
摘要：建議 Add Media 的 ‹ 與系統返回回到開啟它的 Demo 頁（請 PM 確認）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Related: DRA242410-0142 (Close, 14.5.1, fixed in 15.1.0: Back to the Launcher by the spec of that time; the feature was updated since)
Spec Link: AI Video Enhance Design spec (Video Enhance, section AI Video Enhance_26.09_v2), Main Flow (Free user → IAP) board (Add Media ‹ drawn, no arrow) -
https://www.figma.com/design/HceGLJVaxnKsv7gXSXzKWh/Video-Enhance?node-id=3293-13054
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Video-Enhance-R5b_16.9.0_images/01_ISS-VEA-66/`

---

## Reconciliation against the run

| Item | Rows | Became |
|---|---|---|
| ‹ / Back on Add Media skip the Demo page (Q-9) | TC-021, TC-201, TC-352, TC-357 | 1. ISS-VEA-66 (PM, UX; DRA242410-0142 related) |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-021 | Fail | question | ISS-VEA-66 (was: cited DRA242410-0142) |
| TC-201 | Fail | defect | ISS-VEA-66 (was: cited DRA242410-0142) |
| TC-352 | Fail | question | ISS-VEA-66 (was: cited DRA242410-0142) |
| TC-357 | Fail | question | ISS-VEA-66 (was: cited DRA242410-0142) |

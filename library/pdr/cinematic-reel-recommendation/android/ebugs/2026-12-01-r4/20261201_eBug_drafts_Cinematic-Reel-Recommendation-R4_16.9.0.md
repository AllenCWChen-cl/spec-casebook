# Cinematic Reel Recommendation — photo tips (Android) — eBug drafts, round R4, PDR-A 16.9.0 build 2611301

**Source:** pdr-spec-agent-v2 run `library/pdr/cinematic-reel-recommendation/android/runs/2026-12-01-r4-full/` — round R4 (full run of the approved v5 table, MUI aside: TC-010 – TC-075, TC-077 – TC-099), 2026-12-01 17:51 → 20:20 (UTC+8) on Samsung SM-A5560 / adb R5CXA1FBTFJ, Android 17, build 16.9.0 (2611301, adb install), Stage server, account qaapp.pdra@gmail.com (Free; credits 249 → 29: five Micro Cinema reels × 48). Tally: see `runs/2026-12-01-r4-full/report.md`.

**Status:** drafts only, nothing filed. Filing waits for the reviewer's decisions, the account and the TR (build 2611301).

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log excerpt on a failure-related entry, no video). Only new findings are drafted: every failure that matches a filed ticket is cited below, and tickets that ended with a ruling are not refiled (AGENTS.md *Ended tickets: read why*).

**What is drafted:** 2 entries. ISS-CRA-08 refiles open questions Q-8 / Q-9 to PM: their ticket DRA262611P0341 was cancelled on 2026-11-27 only for its wrong 「no AI Remove」 part (AI Remove is iOS only), so the Cinematic Reel Creator place has no live ticket. ISS-CRA-09 is a new finding (observation O-1): a task's progress and time left go backwards in the task list.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-CRA-08 — Photo and PIP Photo toolbars show Cinematic Reel Creator as a first-layer button, not under 「Effects」 as the toolbar sheet places it  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-092, TC-096  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** Open questions Q-8 (Photo Toolbar) and Q-9 (PIP Photo Toolbar) filed to PM for a decision. They were first filed inside DRA262611P0341 (AIGC Watermark E1, with Video Edit by Chat and 「no AI Remove」), which PM cancelled on 2026-11-27 because AI Remove is iOS only (SAM_CHANG: 「AI Remove is a PDR-iOS-exclusive feature; PDR-A does not support it.」). The cancel was about that part only, so this entry asks the Cinematic Reel Creator part again, without AI Remove. The product team's toolbar sheet, newest tab 「2026/11 Auto Reframe」, lists Cinematic Reel Creator under Photo Toolbar › Effects and PIP Photo Toolbar › Effects (7/E). On 2611301, with the main-track photo (TC-092) or the overlay photo (TC-096) selected, 「Effects」 opens Auto Mosaic (Pro), Filter, Effects, Effect Overlay, Body Effects only, and 「Cinematic Reel Creator」 is the 2nd first-layer button after Split, as on 2611251. The first-layer button was added for DRA262608-0041 (closed, 16.6.0), which did not say where. The rest of Q-8 / Q-9 is determined (same template page as the Launcher, the selected photo not brought in, ‹ / system Back to the editor). No log: nothing failed.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Timeline (Photo/PIP Photo): Cinematic Reel Creator is on the first layer, not under Effects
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
Effects has no Cinematic Reel Creator; it is a first-layer button after Split.
摘要：兩種相片工具列的 Effects 都沒有 Cinematic Reel Creator，它在第一層。
{16.9.0_cra08_photo_toolbar_first_layer.jpg} {16.9.0_cra08_photo_effects_menu.jpg} {16.9.0_cra08_pip_toolbar_first_layer.jpg} {16.9.0_cra08_pip_photo_effects_menu.jpg}

Expect Result:
Proposal: Cinematic Reel Creator sits under Effects on both photo toolbars, as listed (PM to confirm).
摘要：建議依工具列表格放在兩種相片工具列的 Effects 底下（請 PM 確認）。

Note:
Device: Samsung SM-A5560 / Android 17
Related: open questions Q-8 (Photo Toolbar) and Q-9 (PIP Photo Toolbar); first asked in DRA262611P0341, cancelled for its AI Remove part only (AI Remove is iOS only); the button was added for DRA262608-0041 (closed), which did not name a place. From that button the template page opens as from the Launcher and the selected photo is not brought in.
Spec Link: PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Photo Toolbar and PIP Photo Toolbar, Effects column (Cinematic Reel Creator 7/E) -
https://docs.google.com/spreadsheets/d/1OvToKsZ6tTkROzuznVnVfUfU3oRCY8SQHrMk0xGuIes/edit?gid=366131507#gid=366131507
<Claude Reviewed>
```

**Images:** `20261201_eBug_drafts_Cinematic-Reel-Recommendation-R4_16.9.0_images/01_ISS-CRA-08/`

---

## 2. ISS-CRA-09 — A reel task's progress and time left go backwards in the task list (50 % / 7 minutes left, then an empty bar / 14 minutes left)  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-1 (seen in TC-082, TC-083)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** Observation O-1 of the run. Two Micro Cinema reels were generated a minute apart (「Micro Cinema 01」 at 17:53:38, 「Micro Cinema 02」 at 17:54:51, the same sailboat photo). Each Generate handed over to the task list by itself. At 17:55 the task list showed both at Processing… with a half bar and 「7 minutes left…」. At 18:03:45 「Micro Cinema 02」 showed 「View」 while 「Micro Cinema 01」, started first, showed Processing… with an empty bar and 「14 minutes left…」; it reached 「View」 about two minutes later. Both finished, each charged 48 once. The log shows the app's status polls for the running tasks alternating between 「Applying 0」 and 「Applying 50」 every second or so at 17:55 (two polls per task), so the bar can be fed the wrong task's or a stale value. Not a spec rule: a progress bar and a time estimate must not go backwards. Seen once; not retried (29 credits left, short of 48).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Cinematic Reel Creator: Task progress and time left go backwards while the reel is made
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher
3. Swipe the template cards to the 「Micro Cinema」 card
4. Tap 「Import a photo」
5. Tap a photo
6. Tap 「Generate」
7. Wait for the task list to open
8. Press system Back
9. Tap 「Import a photo」
10. Tap the same photo
11. Tap 「Generate」
12. Wait for the task list to open
13. Check the bar and time left of 「Micro Cinema 01」
14. Press system Back
15. Wait 8 minutes
16. Tap the history icon

Result:
The first task went from a half bar and 7 minutes left to an empty bar and 14 minutes left.
摘要：第一個任務的進度從一半、剩 7 分鐘，倒退成空進度條、剩 14 分鐘。
{16.9.0_cra09_tasklist_50_percent.jpg} {16.9.0_cra09_tasklist_back_to_0.jpg}
{16.9.0_cra09_progress_log.txt}

Expect Result:
A task's progress bar only moves forward and its time left only goes down until it shows 「View」.
摘要：任務的進度條只會前進，剩餘時間只會減少，直到出現 View。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the second task (started a minute later) showed 「View」 at the same time; the first one reached 「View」 about two minutes later and both were charged once; the log shows the status polls alternating between Applying 0 and Applying 50.
Spec Link: Cinematic Reel Creator Design spec (CineStory), Analyzing & Generating 「View later」 to recent tasks arrow -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=111-17798
<Claude Reviewed>
```

**Images:** `20261201_eBug_drafts_Cinematic-Reel-Recommendation-R4_16.9.0_images/02_ISS-CRA-09/`

---

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| TC-025, TC-028, TC-030, TC-032, TC-040, TC-052, TC-062 (and any R4-f full-stop row) | Template descriptions end with a full stop the Cinestory CMS sheet's string lacks | Already filed as DRA262611P0316, which PM cancelled on 2026-11-26 as a ruling (SAM_CHANG: 「Follow CMS string table」): the app serves the CMS's strings. Dropped, not refiled; the rows' expected strings follow the ruling at the next draft. |
| TC-063 (TC-062's English UI) | Filipino sheet half translated: captions Filipino, headings, button and sentence English | Already filed as DRA262611P0319: QA Propose Won't Fix (REMUS_CHIANG: 「We don't support Filipino now.」; SAM_CHANG: 「WF per FPO is not support language」). Not refiled; TC-062 / TC-063 to leave the table at the next draft (Filipino is not a supported language). |
| TC-077 | A tap on the dimmed page and a swipe down close the sheet | Q-3 ruled intended (user, 2026-11-26, REQ-011); the row's expectation follows at the next draft. |
| TC-078, TC-079 | Offline template page and sheets | Q-4, filed as DRA262611P0321 (open). Cited. |
| TC-082, TC-083, TC-087, TC-091, TC-095 | System Back during and after a generation | Q-10, filed as DRA262611P0359 (open). Cited. |
| TC-019 | CMS template data not observable | Blocked (observability): the app logs no template data. |
| TC-099 | Generate from the PIP Photo Toolbar entry | Blocked (test-data): 29 credits, short of 48; buying is the user's call. |
| O-2 | Credit Details 「Generation failed, credits returned +20」 at 18:20 with no failed task | The ledger names no feature; on a shared account it may belong to another device. Not raised unless seen again. |
| O-3 | Chip and sheet sentence translated in every language on 2611301 | DRA262611P0290 (Close) / Q-2 no longer reproduce. Information only. |
| O-4 | Forced es-419 shows España CMS card texts | Not a user path (the app lists es-MX). Recorded only. |

## Reconciliation against the run

98 rows: 77 Pass, 19 Fail (11 `question`, 8 `defect`), 2 Blocked; 4 observations. 2 entries; every other failure cited (above).

### Row-by-row map

| Item | Result | Became |
|---|---|---|
| TC-092 | Fail (question), Q-8 | ISS-CRA-08 |
| TC-096 | Fail (question), Q-9 | ISS-CRA-08 (merged) |
| O-1 (TC-082, TC-083) | observation | ISS-CRA-09 |
| TC-025, TC-028, TC-030, TC-032, TC-040, TC-052, TC-062, TC-074 | Fail (defect), closing full stop | cited: DRA262611P0316, cancelled as a ruling (not refiled) |
| TC-063 | Fail (question), Filipino | cited: DRA262611P0319, Won't Fix (not refiled) |
| TC-077 | Fail (question), Q-3 | ruled intended (REQ-011) |
| TC-078, TC-079 | Fail (question), Q-4 | cited: DRA262611P0321 |
| TC-082, TC-083, TC-087, TC-091, TC-095 | Fail (question), Q-10 | cited: DRA262611P0359 |
| TC-019 | Blocked (observability) | not raised |
| TC-099 | Blocked (test-data) | not raised |
| O-2, O-3, O-4 | observations | not raised (above) |

### Owner split

| Owner | Entries |
|---|---|
| PM | 1 |
| RD | 2 |

### Filing order

| Order | Entry |
|---|---|
| 1 | ISS-CRA-08 |
| 2 | ISS-CRA-09 |

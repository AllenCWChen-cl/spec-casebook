# AI Replace: Reference image UX (Android) — eBug drafts, run R1 (table v1), PhotoDirector 20.19.5 build 90201950

**Source:** spec-agent-v2 run `library/phd/ai-replace-ref-image-ux/android/runs/2026-12-03-r1/` — phase R1 of draft `drafts/20261111-164954` (table v1, 10 rows), 2026-12-03 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server, Free tier. Tally: 5 Pass, 3 Fail, 2 Blocked, 0 Not run.

**Status:** nothing filed, uploaded or commented. No TR was named for this build (20.19.5); the review page offers the newest filed batch's account and TR to confirm. Dedupe: `dedupe.txt` (Android pool only, per OS).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), an image on every entry, a logcat excerpt on the behaviour entry, no video. RD findings are `[AIAgent]` / `[AIAgent][UI]`.

**What is drafted:** nothing. The two drafts ISS-ARR-01 and ISS-ARR-02 were withdrawn on 2026-12-03: the user ruled the behaviour expected (REQ-004, REQ-005; PM has not updated the spec), and the table is being updated in draft 20261203-153732.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## Not raised — determined or ruled

| Cases | Finding | Why |
|---|---|---|
| TC-001 | No 「NEW」 tag on either option | Q-1 answered by the team (「指的是「NEW」標籤」); Pass |
| TC-006, TC-009 (TC-008, TC-010 upstream) | Back / system Back on the reference image page return to the mask step, not the reference image photo picker (was ISS-ARR-01) | User ruling 2026-12-03, REQ-004: 「TC-006、TC-009這兩個是預期的, PM沒有更新spec」 |
| TC-003 | Button 「Replace」 with 「6」, section title 「Reference image」 (was ISS-ARR-02) | User ruling 2026-12-03, REQ-005: 「TC-003 也是預期的」 |
| TC-003 | Price 6 credits | Q-3 determined: 6, as the mockup draws; charged 6 per generation (TC-004, TC-005) |

## Observations

- O-1: Not raised: reference tips sheet intro 「For the best results, we recommend photos with the following:」 and its items differ from the mockup's image of the sheet; the spec marks the sheet unchanged and the items vary per feature (KP-135).
- O-2: Not raised: 「Replace More」 opens the reference image page with the original photo and no visible mask; outside this spec's rows, for the reviewer.
- O-3: Not raised: after 「Replace」 the app moves to My AI Artwork where the result appears ≈ 50 s later (existing long-task behaviour, KP-029).

## Reconciliation against the run

| Case | Result | Where |
|---|---|---|
| TC-001 | Pass | — |
| TC-002 | Pass | — (O-1; section title: REQ-005) |
| TC-003 | Fail defect | not raised (REQ-005) |
| TC-006 | Fail defect | not raised (REQ-004) |
| TC-007 | Pass | — |
| TC-008 | Blocked defect | not raised (REQ-004) |
| TC-009 | Fail defect | not raised (REQ-004) |
| TC-010 | Blocked defect | not raised (REQ-004; Q-2 moot) |
| TC-004 | Pass | — |
| TC-005 | Pass | — |

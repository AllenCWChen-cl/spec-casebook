# Recent Task Model Info (Android) — eBug drafts, round R2 (table v6), PDR-A 16.9.0 build 2611301

**Source:** pdr-spec-agent-v2 run `library/pdr/recent-task-model-info/android/runs/2026-12-01-r2-full/` — round R2 of the approved v6 table (128 rows, MUI aside), 2026-12-01 20:20 → 22:57 (UTC+8) on Samsung SM-A5560 / adb R5CXA1FBTFJ, build 16.9.0 (2611301, adb install), Stage server, account qaapp.pdra@gmail.com (Pro test subscription). Tally: 85 Pass, 30 Fail (12 `defect`, 18 `question`), 13 Blocked. Credits 129 + 2000 test pack → 917.

**Status:** drafts only, nothing filed. Filing waits for the reviewer's decisions, the account and the TR (build 2611301: TR261130-0104 names 「16.9.0.2611301 (Deluxe)」, to confirm).

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, no video). The entry is not failure-related (no failed generation, error, charge or refund; the sliced logs hold only the KP-067 `checkFeatureCredit` noise), so no log excerpt is attached. Only new findings are drafted: every failure that matches a filed ticket is cited below.

**What is drafted:** 1 entry, RD, Functional.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD, PM or PC-Doc.

---

## 1. ISS-RTM-10 — Text to Image Recent tasks put the 「Nov 30」 group above 「Dec 1」, so the newest images are last  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-105, TC-107, TC-109, TC-113  ·  **Reproduce:** 5/5  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** Observation O-2. The Text to Image Recent tasks (its history) group items by day; within a group the newest item is first, and in R1 (Nov 26 → Nov 27, 2611251) the new day's group came first. Across the month boundary the order flips: 「Nov 30」 (sailboat, red bicycle) stays on top and every Dec 1 item (umbrella, teapot, owl, balloon) goes under 「Dec 1」 below it, so the groups look sorted by day number (30 before 1), not by date. Seen from AI Magic › Text to Image › history (R2-d recheck 22:57), the editor's Global › AI Magic › Text to Image (TC-105), Photo › Tools (TC-107, TC-109) and PIP Photo › Tools (TC-113). No spec states the list order; the expectation is the app's own newest-first order (within each group, and across groups in the same month) and the rows' 「newest first」. Dedupe: no same-OS ticket (「Text to Image」, 「date group」, 「sorted」, 「oldest first」, 「history order」); DRA262611P0361 is the same header's English date in zh-TW (MUI), not its order.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] Text to Image: Recent tasks list Nov 30 above Dec 1, newest images last
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap Text to Image
4. Tap the history icon at the top right
5. Check the order of the date groups

Result:
The 「Nov 30」 group is listed above 「Dec 1」, so the newest images come last.
摘要：「Nov 30」群組排在「Dec 1」之上，最新的圖片排在最後；同月份內則新日期在前。
{16.9.0_rtm10_tti_recent_dec1_below.jpg} {16.9.0_rtm10_tti_recent_editor.jpg}

Expect Result:
Date groups are newest first across months too: 「Dec 1」 above 「Nov 30」.
摘要：日期群組跨月份也應新到舊排列，「Dec 1」在「Nov 30」之上。

Note:
Device: Samsung SM-A5560 / Android 17
Basis: In-product — within a date group, and across days of one month (Nov 27 above Nov 26), the newest comes first. Needs results from Nov 30 and Dec 1.
Related: the same order from Editor AI Magic, Photo Tools and PIP Photo Tools.
Spec Link: AI Magic Design Figma, My Artwork › Recent task › Preview page path (Text to Image) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3221
<Claude Reviewed>
```

**Images:** `20261201_eBug_drafts_Recent-Task-Model-Info-R2_16.9.0_images/01_ISS-RTM-10/`

---

## Cited, not re-drafted (same OS, already filed)

| Rows | What was seen | Ticket |
|---|---|---|
| TC-035, TC-037 and the Select All step of TC-084, 088, 095, 100, 117, 122, 131, 136, 147, 151 | Edit mode has no 「Select All」 / 「Deselect All」 | DRA262609-0033 |
| TC-043 | Image to Video Recent page stays dark in light mode | DRA262611P0352 |
| TC-076, TC-080 | Closing a Text to Image item from My Artwork skips the Text to Image list | DRA262611P0353 |
| TC-101, TC-123, TC-137 | Text to Video ‹ on Recent tasks after Generate skips the tool page | DRA262611P0354 |
| TC-076, 080, 084, 088, 095, 100, 117, 122, 131, 136, 147, 151 | Tapping the model tag opens the result page | DRA262611P0356 |
| TC-110, TC-114 (and that point of TC-109, TC-113) | Leaving Text to Image clears the editor photo selection (Q-10) | DRA262611P0345 |
| TC-111 | PIP Photo Tools entry reads 「Text to Image」, not 「AI Text to Image」 (Q-10) | DRA262611P0357 |
| TC-148, TC-152 | Recent tasks opened from the completion banner have a Home icon, no ‹ | DRA262611P0358 |
| TC-081 | My Artwork from Home ☰ has no way back to the Menu | DRA262611P0350 |

## Not raised (for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| TC-045, 077, 085, 089, 097, 102, 119, 124, 133, 138, step 5 of TC-148 / TC-152 | System Back in edit mode now closes edit mode like 「Cancel」 (Pass; O-1) | The Q-5 assumption holds on 2611301; DRA262611P0355 (R1) is answered by the build. Not commented on. |
| TC-139, TC-153 | Fail `question`: no Text to Image AI-Powered Creation card or completion banner (and no Home shortcut tile, TC-125 Blocked) | As R1: the Home lists are CMS-set (KP-012), Text to Image runs in the foreground and sends no completion message. Analysis gap (report.md). |
| TC-125 – TC-128, TC-140 – TC-142, TC-154, TC-155 | Blocked `test-data`: their entries are absent | Follow TC-139 / TC-153; the Home shortcut tile list is CMS-set (KP-012). |
| TC-030, TC-144 | Blocked `test-data`: no Text to Video template in the build | Not a finding. |
| TC-038, TC-039 | Blocked `test-data`: no failed / flagged Image to Video task | Not a finding (no fault switch on Android). |
| O-3 | 「Ghost Step」 template failed with a photo without a person, credits refunded | Likely the template needs a person; not this feature. Its failed card has no tag and 120 dp (as expected). |
| O-4 | Text to Video ‹ after Generate from AI Magic goes to AI Magic | DRA262611P0354. |

## Reconciliation against the run

30 Fail (12 `defect`, 18 `question`), 13 Blocked. Entries: 1.

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-035, TC-037 | Fail | defect | cited DRA262609-0033 |
| TC-043 | Fail | defect | cited DRA262611P0352 |
| TC-076, TC-080 | Fail | defect | cited DRA262611P0353 / P0356 |
| TC-081 | Fail | question | cited DRA262611P0350 |
| TC-084, 088, 095, 100, 117, 122, 131, 136, 147, 151 | Fail | question | cited DRA262611P0356 (+ DRA262609-0033) |
| TC-101, TC-123, TC-137 | Fail | defect | cited DRA262611P0354 |
| TC-105, TC-107, TC-109, TC-113 | Fail | defect | 1. ISS-RTM-10 (TC-109 / TC-113 also DRA262611P0345) |
| TC-110, TC-114 | Fail | question | cited DRA262611P0345 |
| TC-111 | Fail | question | cited DRA262611P0357 |
| TC-139, TC-153 | Fail | question | not raised (analysis gap) |
| TC-148, TC-152 | Fail | question | cited DRA262611P0358 |
| Blocked (13) | Blocked | test-data | not raised |

# AI Replace: Reference image UX (Android) — R1 report, 2026-12-03

Table v1 (10 rows), Pixel 8a (42201JEKB02229, Android 16), PhotoDirector 20.19.5 (90201950), Test Server, Free tier
(not changed). No TR. Wall time 14 min (07:02 – 07:16 UTC), one segment R1-a. Usage at start: 5-hour 45 %, weekly
46 % (shared Team account, 1.25× Pro seat).

## Tally
5 Pass · 3 Fail (defect) · 2 Blocked (upstream defect) · 0 Not run.

| Case | Result | What was seen |
|---|---|---|
| TC-001 | Pass | 「Choose how to replace the selected area.」 with both options, no NEW tag, cost or other badge (Q-1 answer: NEW tag) |
| TC-002 | Pass | Tips sheet → picker (「Sample Photos ⌄」 / 「Stock」) → reference image page; tips intro wording differs from the PM image (O-1) |
| TC-003 | Fail | Button reads 「Replace」 with 「6」, not 「Generate」 「-6」; title 「Reference image」 vs 「Reference Image」. Enabled with nothing typed, price 6 matches |
| TC-006 | Fail | Back (top left) returns to the mask step, not the reference image photo picker (PM note 14565:1576) |
| TC-007 | Pass | Replace button → tips sheet → the reference image picker |
| TC-008 | Blocked | Upstream TC-006. Via the replace button's picker: new photo shown, same mask, 「Replace」 enabled |
| TC-009 | Fail | System Back also returns to the mask step (same cause as TC-006) |
| TC-010 | Blocked | Upstream TC-006. Via the replace button's picker: its back and system Back both return to the page with the previous image (Q-2 not reached) |
| TC-004 | Pass | Replace with the reference image produced a result; 877 → 871 (one 「AI Replace -6」) |
| TC-005 | Pass | Three quick taps: one job, one result; 871 → 865 (one 「AI Replace -6」) |

## Credits
877 → 865: two 「AI Replace -6」 rows in Credits › Detail (featureId AIReplacementV3_1), one per generation. No
failure, so no refund check was needed.

## Open questions (`android/question-status.json`)
- Q-1 determined: the NEW tag (team answer 2026-11-11, REQ-003); none shown. TC-001 narrowed in draft 20261203-153732.
- Q-2 moot (REQ-004): back returns to the mask step as expected; TC-010 now reaches the picker by the replace button.
- Q-3 determined: 6 credits, charged as shown.

## eBug drafts (`android/ebugs/2026-12-03-r1/`, nothing filed)
Two drafts were written and withdrawn the same day on the user's rulings: ISS-ARR-01 (back / system Back return to
the mask step; TC-006, TC-009, TC-008 / TC-010 upstream) is expected, PM has not updated the spec (REQ-004);
ISS-ARR-02 (「Replace」 / 「6」 / 「Reference image」; TC-003) is expected (REQ-005). Results stay as recorded; the
table is updated in draft 20261203-153732 (v2 after review). Nothing to file from this run.

## Observations (`observations.md`)
- O-1 Tips sheet intro 「For the best results, we recommend photos with the following:」 against the PM image's
  「For the best results, follow this advice:」; sheet unchanged by this spec, not filed.
- O-2 「Replace More」 opens the reference image page with no mask shown; its back lands on the mask step with
  「Next」 disabled. Outside this spec's rows.
- O-3 After 「Replace」 the page spins 14–18 s, then moves to My AI Artwork › 「AI Replace」, result tile 35–45 s later.

## Coverage
No control counts: the Figma inventory (step 10) is still owed (`figma-pending.json`, qa1 has a Dev seat only).

## Tool notes
- `log-slice.ts` windows are UTC while the Pixel's logcat is local time (+8), so `by-case/` excerpts are offset;
  causes were quoted from `logcat-live.txt`.
- New recipe `android/recipes/to-ref-page.steps`.

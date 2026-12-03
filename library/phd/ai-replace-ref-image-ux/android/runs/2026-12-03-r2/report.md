# AI Replace: Reference image UX (Android) — R2 report, 2026-12-03

Table v2 (10 rows, draft 20261203-153732, after REQ-003 – REQ-005), Pixel 8a (42201JEKB02229, Android 16),
PhotoDirector 20.19.5 (90201950), Test Server, Free tier (Mine 「Upgrade to Premium!」, not changed). No TR.
Wall time 9 min (07:44 – 07:53 UTC), one segment R2-a, no idle gaps.

## Tally
10 Pass · 0 Fail · 0 Blocked · 0 Not run.

| Case | Result | What was seen |
|---|---|---|
| TC-001 | Pass | 「Choose how to replace the selected area.」 with both options, no NEW tag (no other badge or cost) |
| TC-002 | Pass | Tips sheet (intro wording as R1, O-1) → picker (「Sample Photos ⌄」 / 「Stock」) → reference image page with the mask and the tram |
| TC-003 | Pass | 「Replace」 enabled with the credit icon and 「6」 (REQ-005) |
| TC-006 | Pass | Back (top left) → mask step, mask kept, sheet not reopened (REQ-004) |
| TC-007 | Pass | Replace button → tips sheet (「Don’t show again」 unchecked) → reference image picker |
| TC-008 | Pass | New photo under 「Reference image」, same mask, 「Replace」 enabled |
| TC-009 | Pass | System Back → mask step, mask kept, as TC-006 |
| TC-010 | Pass | Picker back and system Back both return to the page with the previous image (tram); 「Replace」 enabled |
| TC-004 | Pass | One result (cup replaced by the reference photo's clock tower); 865 → 859 |
| TC-005 | Pass | Three quick taps: one job, one result (3 → 4 tiles); 859 → 853 |

R1 → R2: TC-003, TC-006, TC-009 (Fail in R1) and TC-008, TC-010 (Blocked in R1) pass against table v2, whose rows
were reworded on the user's rulings (REQ-003 – REQ-005); the app behaves as in R1.

## Credits
865 → 853: Credits › Details lists four 「AI Replace -6」 rows dated 2026/12/03 (two from R1, one each for TC-004 and
TC-005); log ledger featureId AIReplacementV3_1. One charge per generation, no duplicate from the triple tap.

## Open questions (`android/question-status.json`)
None open in v2: Q-1, Q-2 and Q-3 were determined in R1; R2 saw nothing that reopens them.

## eBug drafts
None: no row failed. Nothing filed, uploaded or commented.

## Observations (`observations.md`)
- O-1 Tips sheet intro wording differs from the PM image (same as R1 O-1; sheet unchanged by this spec, not filed).
- O-2 Generation wait ≈ 12–18 s spinner, then the result in My AI Artwork ≈ 40–70 s later (as R1 O-3).
- O-3 The model takes an object from the reference image (clock tower in one result, tram in the other); AI quality, not judged.

## Knowledge
Inbox: 0 open items, and no observation contradicts an entry, so no knowledge wrap-up subagent was needed.

## Coverage
No control counts: the Figma inventory (step 10) is still owed (`figma-pending.json`, qa1 has a Dev seat only).

## Logs and tool notes
- Logs: `logs/R2-a-20261203-155252/` (logcat-live, logcat-buffer, `by-case/`). No app crash or exception tied to the
  rows; log-slice's "fail" counts are keyword hits on passing rows.
- As in R1, `log-slice.ts` windows are UTC while the Pixel's logcat is local time (+8), so `by-case/` excerpts are offset.

---

## Already filed (same OS, not drafted; `dedupe.txt`)

| Items | Finding | Ticket |
|---|---|---|
| 6, 24 | Edit mode has no 「Select All」 / 「Deselect All」 (1036:3106, 1285:13531, 1036:3124, 1285:13549, 1036:3142, 1285:13567) | DRA262609-0033 (QA Propose Won't Fix, RD; Propose Won't Fix by RD 2026-09-23, QA agreed the same day; no reason recorded). Left off as the R1 batch did. |
| 14, 31 | The Recent page, its edit mode and the card close-ups stay dark with the phone in light theme (1285:13513, 1285:13531, 1285:13549, 1285:13567, 1789:3717, 1789:3720) | DRA262611P0352 (ISS-RTM-01, R1, Assigned, this TR) |

## Not raised (for the record)

| Item | Why |
|---|---|
| 11 (View colour sampled as the card background) | Consequence of the missing 「View」: folded into ISS-RTM-35. |
| Light-frame colour items 15, 20, 28 | Measured on dark captures against light frames; the theme-free part (「Cancel」 blue, not the primary text colour) folded into ISS-RTM-37. |
| Light tint on a selected card (part of 23, 30) | Theme-dependent (light theme ignored, DRA262611P0352); the outline and the dimming are in ISS-RTM-41. |
| Result page 1036:3224 / 1285:13586 | The frame draws another feature's result page (Cinematic Reel); no item from it is drafted. |

## Reconciliation against the report

### Delta

| Step | Count |
|---|---|
| Items in `ebug-findings.md` | 33 |
| Same OS, already filed: 6, 24 (DRA262609-0033); 14, 31 (DRA262611P0352) | −4 → 29 |
| Merged same problem on other screens / themes: 32→34, 11→35, 8→36, 10, 15, 20, 28→37 (with 9), 16→38, 19→39, 21, 25, 29→40 (with 17), 22, 23, 26, 27, 30→41 (with 18) | −17 → 12 |
| Entries | **12** |

### Item-by-item map

| Item | Where it went |
|---|---|
| 1 | 1. ISS-RTM-31 |
| 2 | 2. ISS-RTM-32 |
| 3 | 3. ISS-RTM-33 |
| 4, 32 | 4. ISS-RTM-34 |
| 5, 11 | 5. ISS-RTM-35 |
| 6, 24 | DRA262609-0033 (not drafted) |
| 7, 8 | 6. ISS-RTM-36 |
| 9, 10, 15, 20, 28 | 7. ISS-RTM-37 |
| 12, 16 | 8. ISS-RTM-38 |
| 13, 19 | 9. ISS-RTM-39 |
| 14, 31 | DRA262611P0352 (not drafted) |
| 17, 21, 25, 29 | 10. ISS-RTM-40 |
| 18, 22, 23, 26, 27, 30 | 11. ISS-RTM-41 |
| 33 | 12. ISS-RTM-42 |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
| PM | — (3 may move to PM if the Design's 「1 Year」 is the one to change) |

### Filing order

On TR261125-0064 (16.9.0.2611251), after your decisions: 1 – 12 in order.

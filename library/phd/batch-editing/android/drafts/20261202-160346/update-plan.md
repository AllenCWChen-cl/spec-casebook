# Update plan — phd/batch-editing / android: approved v13 → draft 20261202-160346

Request REQ-030 (user, 2026-12-02): 「figma上面有更新 請把最新版拉下來做比對 並更新test case」.

## What changed in Figma (PM page 584:2617, checked 2026-12-02)
- **New:** two sections at the left of the page, 「Spec - Flow」 703:4440 (four flows, 18 screens, 19 arrows) and
  「Spec - UI」 703:9077 (9 screens), spelling out deleting photos: D1-01 – D1-20, D2-01, D2-02, D3-01.
- **Changed:** p2-flow-delete and p2-ui-iap lost the placeholder 「Premium IAP」 phone; the paywall rule (R-270) is
  unchanged.
- Unchanged: the other 12 boards.

## Requirement changes
| Requirement | Change | What |
|---|---|---|
| R-272 | modified | D1-20: × on every thumbnail |
| R-273 | modified | D1-19: delete mode stays after 「Remove」 / 「Cancel」 until 「Done」 (answers Q-31) |
| R-275 | modified | D1-13: removing the current photo → the one to its right; the last photo → the one to its left |
| R-276 | modified | D1-10: the 「Don't show again today」 tick is cleared at 00:00 |
| R-277 | modified | D1-02: Crop & Rotate and AI Enhance named |
| R-295 | new | D1-03 / D1-04: removal is permanent and no Undo / Redo step |
| R-296 | new | D1-05 / D1-16 / D1-17: 2 left, remove 1 → single Edit Room, toast 「Switched to single photo editing」, ✓'d edits kept; in a feature room auto ✓ first |
| R-297 | new | D1-08 / D1-12: feature-room 「Discard」 does not bring removed photos back |
| R-298 | new | D1-14: removal alone is no edit in a feature room (✕ returns at once) |
| R-299 | new | D1-06: Home after edits from a batch with a photo removed (Q-33: removal alone?) |
| R-300 | new | D2 / D3: input, output and credits as 11/E (not testable: nothing new) |
| R-301 – R-319 | new | the 19 flow arrows of 703:4440 |

## Case changes
- Modified (9): TC-178, TC-180, TC-186 (flow arrows), TC-181, TC-182 (stay in delete mode), TC-183 (the photo to the
  right), TC-184 (was a PM question; now the 2-left switch to the single Edit Room, P3 → P1), TC-185, TC-187 (D1-02).
- New (8): TC-259 (remove the last photo → left), TC-260 (Undo / Redo never restore a removal), TC-261 (Adjustment
  flow: Cancel, Remove, Undo, Keep Editing, Discard), TC-262 (removal alone, ✕ returns at once), TC-263 (2 left in
  a feature room: auto ✓ then switch), TC-264 (tick cleared at 00:00, runs last), TC-265 (Home → Keep Editing /
  Discard after a removal), TC-266 (Q-33: removal alone, then Home).
- Unchanged: 248.

## Not added (value check)
- D2-01 / D2-02 / D3-01 (input and output as 11/E, credits unaffected): the 11/E rows already check them; the batch
  shows no credits (R-113).
- Delete mode in Text, Sticker, Filter, Background: already TC-188 – TC-191; the Remove dialog in a feature room is
  walked once (Adjustment, TC-261).

## Questions for you
- **Q-31 answered** by the redraw (D1-19).
- **Q-33 new:** on the main screen, does removing a photo alone count as an edit for Home? The feature rooms say no
  (D1-14); the main-screen flow starts from a batch with other edits. TC-266 records it.

## Not done here
- Board screenshots for the two new sections are not captured yet (the coverage page shows the boards without images).
- `figma-text.ts --accept` runs once this draft is approved.

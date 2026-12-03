# Swipe Collage Android — R2 report (run 2026-12-02-r2-pixel8a)

Table v5 (187 rows, draft `20261202-164000`, spec set 2026-11-05: PM PDF + Design Figma `iUy5kOrVNG7IjcyxGGnp9t`),
PhotoDirector 20.19.5 (90201950, as installed), Test Server; Google Pixel 8a (Android 16, 1080 × 2400), dark theme.
Plan: `runs/RUN-PLAN-20261202-R2.md` (REQ-019). Not signed in; Premium by 「Set to subscriber」 for R2-a – R2-f, Free
for R2-g and R2-h. Nothing filed, uploaded or commented.

## Tally

| Segment | Area | Pass | Fail | Blocked | Test time |
|---|---|---|---|---|---|
| R2-a | Entry, Template Page / Preview, picker | 24 | 7 | 5 (4 up front) | 0h 22m |
| R2-b | Canvas, undo / redo, Discard, focus, swap | 25 | 6 | 0 | 0h 29m |
| R2-c | Frame styles, locks, Removal / Enhance (Premium) | 17 | 8 | 0 | 0h 29m |
| R2-d | Background, Add Layer, Layers | 19 | 10 | 0 | 0h 32m |
| R2-e | Ratio, Pages | 19 | 6 | 0 | 0h 21m |
| R2-f | Export, Save & Share, sharing | 13 | 3 | 4 (3 up front) | 0h 25m |
| R2-g | Free rows, IAP, export counter | 8 | 4 | 2 | 0h 38m |
| R2-h | Restore after a kill, app language, dark / light | 4 | 3 | 0 | 0h 28m |
| **Total** | | **129** | **47** | **11** | **3h 44m** |

Fail dispositions: 34 defect, 13 question. Blocked: 9 test-data (deeplinks, NEW tag not confirmable, Instagram / X /
LINE / TikTok not installed), 2 defect (upstream of ISS-SWC2-13). Not run: 0. Inconclusive queue: empty.

## Time, credits

- Wall 3h 44m (16:40 – 20:24 CST), test time 3h 44m, no idle gap over 15 min (`run-log.ts time --cases`).
- Credits (Test Server, purchase_cp2000): 2000 → 1998 (Removal, R2-c) → 1992 (Advanced Enhance 6, R2-c) → 1990
  (journey Removal 2, R2-f); the `pm clear` in R2-g reset the Test Server balance to 901 (O-22); R2-h spent none.
- Tokens and plan usage: no `tokens.jsonl` / usage snapshot in this run folder; the orchestrator reports them.

## R2-h (last segment)

- TC-036 Fail, TC-037 Fail, TC-038 Pass, TC-039 Fail: 20.19.5 has a Swipe Collage restore (P0106 is closed), but it
  snapshots the canvas only when the app leaves the foreground. A force-stop while editing in the foreground offered
  nothing; with an earlier Home the dialog (the Edit Room's 「Do you want to continue editing?」, shown on entering
  Swipe Collage, Q-16) restored the Home-time state and lost later edits. After an Edit Room edit was killed, both
  restores were offered one after the other (R-035). Cancel works and the dialog does not return.
- TC-018 Pass: zh-Hant and ja show the East thumbnail set, en and de the West set in all 5 categories, phone region
  unchanged (Q-12: app language). The Template Page is now translated (R1's O-27 fixed).
- TC-186 / TC-187 Pass: every screen dark, then light; phone left dark.

## Main findings (20 eBug drafts: 15 RD, 5 PM)

Batch `ebugs/2026-12-02-r2/`, review page `20261202_eBug_review_Swipe-Collage-R2_20.19.5.html`, format check 0 errors.
RD: no Stock tab in the picker (01); no 20-photo cap (02, P0074 back); top 「‹」 on the Canvas (03, P0075); Background /
Layers without ✕ / ✓ (04, P0087); a placed text cannot be edited again (05, P0078 back); locked frame / image disable
Delete, no locked label, no Duplicate on a locked image (06); eyedropper pin fixed (07, P0088 back); Pages selects no
page on entry (08, P0094 back); Pages ↔ tap selects, no reorder hint (09, P0097); Back ignored once on 「Discard
changes?」 (10, P0077, 1/2); no PRO icon on a PRO template's preview (11); no 「Paid style applied」 on the export IAP
(12); PRO frames / textures gated at the tap on Free (13, S2); restore brings back an older state (14, S2, P0106);
both restores offered (15). PM: Launcher tile and hero banner entries (16); page backgrounds as photo slots (17);
unedited ✕ without a dialog (18, Q-17); sheet ✕ semantics (19, Q-5); Removal / Enhance credits (20, Q-27).
Same-OS tickets left off (open or ruled): P0092 (ratios), P0101 (Image Quality), P0100 (one-page 「You might also
like」), P0082 (swap hint), P0083 (frame counts). R1 fixes confirmed on 20.19.5: thumbnails, 「1 page」, frame count,
image Lock, Removal room, Back on Custom color, Discard target, Pages ✕ / ✓ and stepper, Save & Share Save / counter,
PRO template preview, every-3-exports IAP.

## Observations O-1 – O-28

In `observations.md`; R2-h added O-25 (tool: activate clears the task), O-26 (hero banner kept German text until a
relaunch), O-27 (resume dialog lost as WindowLeaked when the activity is recreated under a per-app language), O-28
(white / cream swatches without outline on the light sheet). Mapping in the drafts' *Observations* section.

## Coverage

`android/coverage.html` (`coverage-page.ts phd/swipe-collage android --runs 2026-12-02-r2-pixel8a`): control groups
58 pressed by their rows, 14 n/a, 4 blocked (share targets not installed, deeplinks); board notes 80 / 80 (73 ran,
5 n/a, 2 blocked). Android runs log presses to `actions.jsonl`, not `taps.jsonl`, so the page shows no tap proofs.

## Open questions

All 29 settled (`android/question-status.json`): 22 determined (Q-2, 3, 4, 6, 7, 9, 12, 13, 15, 16, 18, 19, 20, 21,
22, 23, 24, 26, 28, 29, 30, 31; Q-12 app language, Q-16 on Swipe Collage entry, Q-20 crown on Free and none in the
Design, Q-24 by P0083's ruling, Q-28 by the Design-first rule); 6 filed (Q-5 ISS-SWC2-19, Q-8 P0101, Q-14
ISS-SWC2-10, Q-17 ISS-SWC2-18, Q-25 P0092, Q-27 ISS-SWC2-20); 1 not reached (Q-10: deeplink URLs not supplied).
Rows to change at the next draft: TC-056 (no PRO tag on Premium, Q-20), TC-073 (the style switch is 「Replace」, Q-3).

## Knowledge

Inbox and media trim are left to the orchestrator. Candidates: O-22 (pm clear reset the Test Server balance on this
phone), the restore snapshot timing (TC-036 / 037), East / West set by app language (Q-12).

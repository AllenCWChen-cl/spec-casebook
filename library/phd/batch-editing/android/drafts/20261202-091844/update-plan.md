# Update plan — phd/batch-editing / android: approved v10 → draft 20261202-091844

Request: REQ-027 (user, 2026-12-02) — Batch Editing phase 2 from the PM Figma page 584:2617 「27 1M UI/UX optimization &
Support new features」, right half 「1/M support new features」 only; merged into the existing table; Android only.

## Spec files
- Unchanged: spec set 2026-11-09-figma (PM page 0:1, Design page 12:2321) stays the source of every 11/E requirement.
- New: spec set 2026-12-02 = text snapshot 「Batch Edit 1M - PM Figma.md」 of PM page 584:2617, right half (sections
  594:1044 notice, 594:1047 Spec - Flow, 596:2356 Spec - UI), read through figma-pm (qa1) in one inventory call
  (5 groups, 13 boards, 31 screens, 17 flow arrows); board screenshots committed in `extracted/figma/`.
- Not read: the page's left half 「UI/UX Optimization」 (outside the request). No Design frames exist for phase 2 yet.

## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-001, R-022 | modified | Batch Edit from the Edit / AI Enhance pickers; shortcut landing unknown (Q-15) | also the Batch edit shortcut, whose Picker opens on 「Batch」 (D0-04c); Q-15 keeps only the deeplink |
| R-003, R-030 | modified | three tools | seven tools: + Filter, Text, Sticker, Background (D1-01) → R-244 |
| R-033 | modified | photos can never be removed | removal through delete mode (刪除 D1-01) → R-272 – R-277 |
| R-085, R-102, R-130 | modified | ✕ drops the room's changes at once (Crop, Adjustment); AI Enhance asks with no copy given | every feature room asks first: 「Discard changes?」 / 「Changes made in this tool will be lost.」 (刪除 D1-07/08/15) → R-247 |
| R-242 – R-271 | new | — | entry, seven tools, carried 11/E rules, Filter, Text, Sticker, Background Art, paid content |
| R-272 – R-277 | new | — | delete mode, Remove dialog, 「Don't show again today」, delete mode in every room |
| R-278 – R-294 | new | — | one per phase-2 flow arrow (17), each walked by a row |
| R-243 | new, NOT TESTABLE | — | success metrics (analytics) |

## Case changes
- New (81): TC-178 – TC-258
  - Delete photo (17): TC-178 – TC-194 (delete mode, Done, Remove dialog copy, Cancel, Remove + Save count, current photo removed, smallest batch, delete mode in each of the 7 rooms, removal inside a room, 「Don't show again today」 ticked in the main room / in a room).
  - Filter (14): TC-195 – TC-207, TC-258 (room contents, CMS thumbnails, same filter + strength to all, 「All」 states, shared history, Reset, main-screen per-photo Undo, Custom Filter, ✕ with / without edits, paid filter → IAP, Save, system Back).
  - Text (20): TC-208 – TC-227 (Text / Text bubble menu, room contents, no-object / selected-object 「All」, relative position and short-side size, font / colour / rotation / mirror, out-of-bounds shrink, whole-set overwrite, ⊕ menu and whole layer, Text bubble, text input, shared history, 「All」 after apply, ✓ → main, ✕ / Keep Editing / Discard, system Back, paid preset → IAP).
  - Sticker (12): TC-228 – TC-239 (the Text rules for stickers, ✓ → main, ✕, paid sticker → IAP and back).
  - Background Art (13): TC-240 – TC-252 (tabs, own cutout per photo, wait, Brush / Eraser not carried, Template, no-subject skip with red !, stock images Premium / Free, free background for Free, shared history, ✕, system Back).
  - Others (5): TC-253 Crop Keep Editing, TC-254 / TC-255 Adjustment / Crop ✕ with no edit, TC-256 / TC-257 system Back in delete mode and on the Remove dialog.
- Modified (9): TC-018 (seven tools), TC-022 (shortcut lands on the Picker 「Batch」 tab), TC-023 (seven tools in order), TC-028 (no × until a long press), TC-067 / TC-080 (✕ now asks, then Discard), TC-100 (dialog copy, Keep Editing and Discard results), TC-140 / TC-141 (system Back as ✕ now asks).
- Removed: none.
- Unchanged: 168.

## Found by the analysis
- Annotation trace: 42 blocks of the 14 new boards traced (`annotation-trace.json`); every block names its requirement, a label or a Q.
- Control trace: 49 control groups (148 controls) for Android; the PM mockups draw 「All」, 「Done」, ×, the dialog buttons, the Text menu, the tabs and the ⊕ items as plain text, so 21 controls were added in `specs/2026-12-02/extracted/inventory-overrides.json` and every group is pressed or marked n/a.
- Flow arrows: 17, all PM; the read took the wrong end of each line (the arrowhead is a separate 「· head」 vector), so `arrows.json` edges were set from the arrow names. Script fix: `scripts/figma/inventory.js` no longer crashes on a 「-->」-named vector without a free end.
- Pass 8 / 10b: every new room gets ✕ with and without an edit, Discard and Keep Editing, and system Back; Filter 「All」 follows the 11/E Adjustment states (on entering, after a change, after Apply, Undo, Redo, per photo).
- Pass 9 hidden clauses: Custom Filter free (TC-203), stock images counted per photo (TC-246, app log), a removed photo is not saved (TC-182).
- Pass 10 variants: R-247 × 7 rooms, R-277 × 7 rooms, R-270 × Text preset / Sticker / Filter, R-268 × Premium / Free, R-276 × where it was ticked, R-260 × each Text rule.
- Pass 9 one-way state: 「Don't show again today」 (TC-193, TC-194) runs after every row that needs the Remove dialog; TC-194 behind its own reset.
- Job states: Background Art 「All」 (per-photo cutouts) added.

## Not added (value check)
- R-243 success metrics: analytics, not testable on the phone.
- A full roster of every filter, preset, sticker and background: CMS content, not a batch rule; the rows use named examples and one paid item per type.
- Text bubble room rows beyond one (TC-219): the spec draws only the Text Room (Q-28).
- The left half of the page (「UI/UX Optimization」): outside REQ-027.

## PM-only rows
- TC-178 – TC-258 and the phase-2 parts of the 9 modified rows (PM page 584:2617): no Design frame yet (Design 12:2321, read 2026-11-18). Re-check them when the Design draws phase 2.
- Run note: every phase-2 row needs a 1/M build. On an 11/E build (20.19.x) TC-018, TC-023, TC-028, TC-067, TC-080, TC-140, TC-141 show the 11/E state their Notes describe.

## Questions for PM
- Q-15 (updated) Where the deeplink `phd://navigate/page?name=batch_edit` lands (the shortcut is now stated).
- Q-24 Filter thumbnails: CMS images (UI note) or photo 1 (flow callout)?
- Q-25 Background Art waiting time (「⭐ waiting time?」).
- Q-26 Removing the current photo; the smallest batch.
- Q-27 What Reset clears in the new rooms.
- Q-28 Does the Text bubble room follow the Text Room 「All」 rules?
- Q-29 Background Art toast after a plain 「All」.
- Q-30 What 「套 N 張算 N 次」 counts and where it shows.
- Q-31 Delete mode after Cancel / Remove.
- Q-32 Free user, stock background blocked: does photo 1 keep it?

## Questions for you
- Fixtures added to `fixtures.md`: 12 photos of people, two photos with no subject, a small logo image, the Free tier by the debug switch. A run also needs a 1/M build.
- `board-lint.ts` (macOS Vision OCR) was not run: this computer is Windows.

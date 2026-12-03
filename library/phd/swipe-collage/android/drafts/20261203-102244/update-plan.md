# Update plan — phd/swipe-collage / android: approved v5 → draft 20261203-102244

Request: REQ-022 (user, 2026-12-03, 「更新表格」): update the Android table from the reviewer's rulings of 2026-12-03 on
the R2 eBug review (REQ-021; full text with the user's own words in `ebugs/2026-12-02-r2/decisions.md`, findings in
`ebugs/2026-12-02-r2/20261202_eBug_drafts_Swipe-Collage-R2_20.19.5.md`, run `runs/2026-12-02-r2-pixel8a/`, build
20.19.5). Rebuild the rows with `node library/phd/swipe-collage/android/drafts/20261203-102244/build-draft.ts`.

## Spec files
- Unchanged: spec set `specs/2026-11-05` (`Swipe Collage PhDM Spec.pdf` + the Design Figma page 0:1); `new-draft.ts`
  reused the folder. No Figma call was made: the rulings change the expectations, not the spec reading.
- New or changed: none. No longer supplied: none.
- Standing inputs: request ledger (REQ-021 rulings, REQ-022 this update), the R2 run results and wrap-up
  (`question-status.json`: Q-3, Q-16, Q-20 determined), domain knowledge re-read into `knowledge.md` (KP-134 added to
  Domain rules as n/a).

## Requirement changes
Every changed line says 「Ruling REQ-021 (2026-12-03), F-n 「…」」; IDs kept.

| Requirement | Change | Before | After |
|---|---|---|---|
| R-001 | modified | Collage banner the only entry | primary entry; Launcher entries in R-005 (F-16) |
| R-005 | reversed | no Launcher shortcut | Launcher tile 「Swipe Collage」 (「NEW」) and hero banner 「Swipe Collages」 open the Template Page (F-16) |
| R-031 | modified | no top bar | top-left 「‹」 may stay (F-3) |
| R-033 | modified | every exit asks | unedited Canvas leaves on ✕ without the dialog (F-18, Q-17) |
| R-034 | modified | dialog after a kill, latest restored | dialog on entering Swipe Collage; Continue restores the state saved at the last Home (F-14, Q-16) |
| R-035 | reversed | only the latest record restored | Edit Room and Swipe Collage keep separate records (F-15) |
| R-036 | modified | tabs 「Photo」 / 「Stock」 | no tabs (F-1) |
| R-037 | modified | tray 「Please select 3 photos…」 | tray 「Select 1 to N photos to continue.」, N = empty slots (F-2); page backgrounds are photo slots (F-17) |
| R-038 | reversed | capped at 20 | limit = empty slots, no 20 cap (F-2) |
| R-214 | reversed | Stock tab offers stock photos | no Stock tab, by design (F-1) |
| R-054 | modified | PRO tag on Removal / Enhance (Q-20) | none on Premium, crown on Free (R2, Design first) |
| R-066 | modified | style-switch entry TBD (Q-3) | frame tool bar 「Replace」 (R2) |
| R-072, R-073, R-076, R-077 | modified | Delete works on locked items | Delete disabled on locked frame / image; Duplicate works; locked labels stay (F-6) |
| R-079, R-095 | modified | sheet with ✕ / ✓ | Background and Layers: ⌄ only, no ✕ / ✓ (F-4) |
| R-080 | modified | swatch applies to every page | hidden where a page-background slot covers the page (F-17) |
| R-082, R-094 | reversed | Free may apply PRO texture / frame, IAP at export | Free tap opens the IAP, nothing applied (F-13) |
| R-086 | reversed | TBD-4: ✕ keeps (Q-5) | ✕ / Back discard on Ratio, Sticker, Frame, Text Bubble, text style sheet; Background / Layers ⌄ / Back keep (F-19, F-4) |
| R-206 | modified | ✓ on every sheet | not on Background / Layers (F-4) |
| R-089, R-216 | modified | Text opens the editor; floating edit icon | Text adds a box + style sheet, a tap on the text opens the editor; no floating edit icon needed (F-5) |
| R-104 | modified | Pages opens on the current page with 「Page n / N」 | may open with none selected; 「Page n / N」 after a tap (F-8) |
| R-106, R-107 | modified | hint while dragging; tap on ↔ does nothing | hint once the page reaches its place; a tap selects the page (F-9) |
| R-128 | modified | IAP 「Paid style applied」 for PRO template / frame / texture | IAP without that text; only a PRO template reaches it on Free (F-12, F-13) |
| R-130, R-211 | reversed | no credits; Enhance 5 (Q-27) | Removal 2, Advanced Enhance 6, Standard free, export free (F-20) |
| R-134 | modified | Back = ✕ everywhere | Back = ⌄ on Background / Layers (F-19, F-4) |

Also: `### Entry points` added (pass 12), `### Repeated screens` added (pass 10 rule of 2026-11-27, now enforced by
`check.ts`: the two background_panel_solid copies), Variants (R-054 Free / Premium; R-128 frame and texture now TC-105 /
TC-093), Hidden clauses (R-035, R-130, R-211), System back, flow arrows R-181 / R-184, ledger REQ-022.

## Case changes
- New (9):
  - TC-188 (R-031, R-033) after TC-032: the kept top 「‹」 pressed on an edited Canvas, expected like ✕ (assumption in Notes, F-3).
  - TC-189 – TC-192, Section 「Entry › Launcher › Swipe Collage tile」 (after TC-008): landing; Template Page / Preview
    controls and 「Use Template」; every Canvas tool once and the export (✓, 「Save」); every exit and Back (F-16, pass 12).
  - TC-193 – TC-196, Section 「Entry › Launcher › hero banner」: the same UI pass from the 「Swipe Collages」 banner.
- Modified (37):
  - TC-004 (F-16): finds the Launcher tile with 「NEW」 and the 「Swipe Collages」 hero banner; P3 → P2.
  - TC-026 (F-3): top-left 「‹」 accepted. TC-035 (F-18): no dialog on an unedited Canvas.
  - TC-029, TC-101, TC-175 (F-5): text editing through the style sheet and a second tap; TC-101 keeps 「Add text」 as a hint.
  - TC-036, TC-037 (F-14): dialog on entering Swipe Collage; Continue restores the Home-time state. TC-039 (F-15): separate records.
  - TC-040 (F-1, F-2): no Photo / Stock tabs, tray 「Select 1 to 3 photos to continue.」. TC-045 (F-2): limit N = empty
    slots. TC-046 (F-17): photos fill frames and page-background slots.
  - TC-056 (Q-20): no PRO tag on Premium. TC-073 (Q-3): style switch is 「Replace」.
  - TC-079, TC-081, TC-082, TC-085, TC-087, TC-088 (F-6): Delete disabled on locked items, Duplicate works, labels kept.
  - TC-090, TC-108 (F-4): no ✕ / ✓. TC-098, TC-113, TC-173 (F-4, F-19): close by ⌄ / Back, change kept (TC-173 now a texture + ⌄, as Background has no ✓).
  - TC-091 (F-17): swatch hidden under a page-background slot, shown once the slot is deleted.
  - TC-093, TC-105 (F-13): Free tap on PRO texture / frame opens the IAP, nothing applied.
  - TC-117, TC-162 (F-19): ✕ / Back discard on Ratio, Sticker, Frame, Text Bubble; keep on Background / Layers.
  - TC-118 (F-8), TC-120, TC-121 (F-9). TC-149 (F-12): IAP without 「Paid style applied」.
  - TC-154 (F-12): reversed 「Paid style applied」 wording found by the wording search (not on your list).
  - TC-155, TC-172 (F-20): Removal −2, Advanced Enhance −6.
  - Inherited one-line Preconditions of modified rows were split one item per line (formats.md).
- Removed (2): TC-150, TC-151 (F-13): a Free user can no longer export with a PRO frame / texture.
- Unchanged: 148. TC-095 (F-7 「滴管可以正常運作」) and TC-159 (F-10 「System Back會關閉dialog」) stay as written; F-11 was filed (PHA262026P0187), no row change.
- Control trace: Photo tab → n/a (F-1); ⌄ pressed by TC-098 / TC-108 / TC-113 / TC-173; sheet ✕ by TC-102 / TC-117; sheet ✓ by TC-043 / TC-101 / TC-103 / TC-176.

## Found by the analysis
- Reversed-wording search over every Precondition / Action / Expected Result (「Stock」, 20, 「Paid style applied」,
  「without an IAP」, 「locked」」, Launcher, restore, credits, ✕ / ✓ on Background / Layers, 「Page n /」, move button):
  TC-154 was the only hit outside your list.
- Pass 12: two Launcher entries → two UI-pass Sections (8 rows); their checklist is the primary rows' controls.
- Pass 10: Repeated screens grid (background_panel_solid ×2, light and dark).

## Read differently from the brief
- F-1: TC-040 also changes its tray copy to the app's 「Select 1 to 3 photos to continue.」 under F-2 (the R1 reviewer
  had held that copy, F-5 of R1).
- F-2: R-037's tray text changes too (not only R-038).
- F-4: TC-173 is modified to close a texture with ⌄ instead of tapping a ✓ that does not exist (kept as a row, not removed).
- F-5: TC-175 now expects no floating edit icon (edit = style sheet + second tap); R-216 changed with it.
- F-13: the requirements that change are R-082 (texture) and R-094 (frame) with R-128, not R-093 / R-105 (those are
  「new element shown」 and 「Pages thumbnail selects」, unaffected).
- F-17: the swatch rule is R-080 (R-081 is texture looping, unchanged).
- F-8: only R-104 changes; R-103 (the strip) is unaffected.
- F-19: Frame is grouped with Ratio / Sticker / Text Bubble (it has ✕ / ✓; R2 did not test a Frame discard).
- Q-3, Q-16 and Q-20 are moved to 「Answered」 as determined by R2 (their rows changed); Q-5, Q-17, Q-27 as answered by the ruling.

## Not added (value check)
- TC-073 / TC-104 photo-count labels (「1 photo」, 「3 photos」): PHA262026P0083 was closed (the slot layout shows the
  count, Q-24); not changed here since no REQ-021 ruling covers it — park for the next draft or tell me to apply it.
- TC-090 「Custom color」 as a colour-wheel swatch first: R2 found an 8 × 4 grid with a 「Custom color +」 pill (Q-22
  determined); no ruling, kept.
- An extra Free row for the Launcher entries: tiers stay with the primary entry (pass 12).

## PM-only rows
- None changed.

## Questions for PM
- None new.

## Questions for you
- F-14 「有正常還原」: TC-036 / TC-037 now accept that Continue restores the state saved when the app last left the
  foreground (edits after returning are lost, ISS-SWC2-14). Is that the intended reading, or did the reviewer mean the
  latest edits are restored?
- F-6: on a locked image the app shows Delete / Replace / Unlock (no Duplicate). TC-085 / TC-088 expect Duplicate per
  「鎖住的可以正常duplicate」; should a locked image offer Duplicate, or is Replace in its place accepted?
- TC-188: the top 「‹」 is assumed to leave like ✕; confirm or give its intended behaviour.

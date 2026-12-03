# Update plan — phd/batch-editing-phase2 / android: new table (draft 20261202-162746)

Request REQ-001 (user, 2026-12-02): phase 2 of Batch Editing as its own feature under PhotoDirector Android 20.20.0
(Kanban: 「Batch editing: add text, filter, backgound, sticker」, 「Batch editing UX Refinement」).

## Where the rows come from
- phd/batch-editing Android v14: its 89 phase-2 rows (TC-178 – TC-266) and the 1/M wording of the ten 11/E rows that
  phase 2 changed (TC-018, 022, 023, 028, 067, 080, 100, 140, 141, 155). The 11/E wording of those ten stays in
  Batch Editing.
- Renumbered TC-001 – TC-099 in the same order; `id-map.json` gives old → new. Each row's Notes names its old ID.
  「Batch Editing #nnn」 is a row that stays in Batch Editing.
- One new row, TC-100 (Entry): the 「Edit」 Picker opens on 「Single」 and switches to 「Batch」 (R-242, arrows
  606-1902 / 606-1905). Before, only 11/E rows walked those arrows.

## Requirements
- R-242 – R-319 keep their IDs (phase 2 and the delete sections), plus the 11/E rules that carry a 「1/M」 note, and
  the 11/E rules these rows cite, as context. R-320: scope.
- Open questions: Q-11 (system Back, phase-2 rows), Q-25, Q-27, Q-30, Q-32, Q-33. Answered: Q-24, Q-26, Q-28, Q-29,
  Q-31.

## Also here
- Spec set 2026-12-02 (PM Figma page 584:2617, right half and the delete sections), copied from Batch Editing with
  its Figma reads and board images; traces carried from Batch Editing draft 20261202-160346.
- `release.json`: Android 20.20.0. `fixtures.md`: the phase-2 fixtures plus the shared phone setup. `knowledge/`:
  copied from Batch Editing. `requests.md`: REQ-001.

## Not added (value check)
- Nothing new beyond TC-100.

## Questions for you
- None.

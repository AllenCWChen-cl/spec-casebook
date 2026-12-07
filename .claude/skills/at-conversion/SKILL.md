---
name: at-conversion
description: Convert a finished agentic spec agent v2 run into automated tests (AT) for the Android AT repo (rdqe-android-autotest-pdrm, Appium + pytest) — the table's cases of the priorities the user picks (P1, P2, P3 or a combination) become a checklist in the team's sheet format (one action and one check per row), wired into continuous flows along the last completed run with repeated checks merged and a generation tapped only once, and the checklist becomes pytest code (test file + page object) whose locators come from what the run recorded on the phone (actions.jsonl). Use when the user asks to convert a table, test cases or a run plan to AT, to make an AT checklist, to write the AT code or script for a feature, or to "automate" a spec agent v2 table. Android only for now. Not for running the AT suite or reading its Jenkins results (Dashboard, regression.ts).
---

# Spec Agent v2 table → AT checklist → AT code

A table that an agentic run has finished is the input. The output is what the AT team's own tools produce by hand
today: a checklist (a sheet in their workbook's format, plus the same steps as their plain-text outline) and a pytest
file in their repo's shape, plus the feature's page object. Three things make it more than a rewrite:

- **The user picks the priorities.** P1, P2, P3 or any combination. Ask when they did not say; never pick for them.
- **The checklist is a flow**, not the table case by case: the chosen cases are wired together along the segments of
  the last completed run, repeated checks are merged, a generation is tapped once, and every row is **one action and
  one check** as in the team's sheet (`references/checklist.md`, *Turning rows into a flow*).
- **The code is written from the run's record.** Every press the run made is in `<run dir>/actions.jsonl` with the
  element it hit (`device-android.ts`); locators come from there, never from a guess (`references/code.md`).

All commands are `node scripts/at.ts <product>/<feature> <command>`; files live in
`at/android/<feature>/` at the repo root, apart from the library (header of `scripts/at.ts`; user, 2026-12-04); the
`at/…` names below are inside that folder. Android only: the AT structure the team gave
(2026-12-01) is the Android repo, and only the Android device script records elements. For an iOS table, say so and
ask for the iOS AT structure first.

**Product profile.** This skill is product-neutral; a product's own rules for it are in
`library/<product>/profile/`. Before starting, run `node scripts/profile.ts <product>/<feature> at-conversion` and follow
what it prints; where it differs from this skill, the profile wins.

## What is never converted

**MUI and Figma (design) checks (user, 2026-12-01).** Only the table's functional cases become AT:

- the table's `MUI` section (translation and truncation rows) is never chosen, whatever priorities are asked for,
  and MUI runs are not a source of results or actions (`at.ts` drops both);
- nothing from the design check becomes a step: not its items, its captures' findings, its `[UI]` eBugs or its runs
  (`figma` skill, the Design tab). A functional row is still converted when its expected result is about behaviour;
  where part of a row only says how something looks against the Design (colour, spacing, size, exact position), that
  part gets no row and the case is listed in `partial` saying so.

The design captures' saved page sources remain a source of **locators** (below): that is reading the app's
element ids, not converting a design check.

## 0. Before starting

1. `at.ts <feature> status`: the table version, whether the newest full run is finished, Pass / Fail / Blocked per
   priority, whether any run has `actions.jsonl`, and what the `at/` folder already holds. A table with no finished
   run is not converted (`material` refuses; `--anyway` only when the user says to convert what has a result).
2. **Ask the user for the priorities** (question card where there is one, else in chat), showing the counts from
   `status`: P1, P2, P3, several allowed. Skip when their request already named them.
   **Cases that failed in the run are always included (user, 2026-12-03)**, asserted as the spec expects, so AT
   reports the bug until it is fixed; do not ask. A failing step skips every later step of its class, so each
   failing check is asserted at its section's end (`references/checklist.md` rule 7). `--failed leave-out` only when
   the user asks for it for one conversion.
3. **The checklist format.** `references/checklist.md` holds the team's sheet format (their workbook, named in
   the product's profile; given by the user 2026-12-01) and the AT repo's plain-text outline. If that file or its format section
   is missing, or the user says the checklist looks different now, **ask the user for one sample checklist** and write
   the format from it before going on; do not invent one.
4. Log the request in `library/<product>/<feature>/requests.md` (AGENTS.md, *Request ledger*).

## 1. Material

`at.ts <feature> material --priority P1,P2` writes:

- `selection.json`: the chosen cases in the order the newest full run walked them, each with its run segment, its
  newest result from any run and the eBugs that result names; `not_ready` lists cases no run walked (Blocked, never run) and, with
  `--failed leave-out`, the failed ones. MUI rows are never part of it (their own phase).
- `material.md` (generated, not committed): the cases grouped by run segment (one continuous walk each), and per
  case the row, what the run saw, and each recorded action with the locator it gives (`⇒ id_('tv_title')`).

Read `material.md` whole before writing the flow; for a large selection read it section by section.

## 2. The checklist

Write `at/flow.json` (shape and rules: `references/checklist.md`), then `at.ts <feature> checklist`. The rules that
decide its size and shape, all from the user (2026-12-01):

1. **Wire the cases along the last completed run**: one section per run segment or per run of segments that
   continue on the same screens, never a section per case.
2. **Merge what repeats**: a check several cases share is one row naming them all; a grid of combinations is one
   walk that changes one setting at a time, one tap per combination from the screen's defaults, each checked by its
   selected options and the value they set (the price); such a case is covered (user, 2026-12-03).
3. **Generate once**: one tap that starts a generation for the whole checklist; every other generating case stops
   at the row before the tap. Such a case is **covered**, not partial, when what its row expects after the tap is the
   same check as on the one generation (same values; a picture-quality judgement no script makes is no difference);
   only a case with something different to check after the tap (another saved resolution, frame rate or debit, another
   screen) is in `partial`, naming exactly what differs (user, 2026-12-03).
4. **One action and one check per row**, in the sheet's wording; no image link.

Before writing, decide and note which task is the one generation (the one that serves the most cases), and tell the
user at hand-over. `checklist` refuses the
flow until every chosen case is in a step or in `left_out` with a reason, warns when a segment's cases are spread over
many sections or a row holds several checks, and writes `at/checklist.xlsx` (the team's
sheet: title bar, Step / Expected Result / Note, a pink row per section, one numbered row per step, the cases in
Note, no image link) and
`at/checklist.txt` (the outline). Never edit either; change `flow.json` and render again. Look at the sheet once
rendered (`qlmanage -t -s 1400 -o <scratchpad> checklist.xlsx` gives an image) before handing it over.

Show the user the checklist (send `checklist.xlsx`) with the counts: sections, rows, cases covered, cases covered
partly (and what the one generation is), left out and why. Go on
to the code in the same turn unless they asked for the checklist only.

## 3. The code

1. `at.ts <feature> code` writes, under `at/code/` laid out as in the AT repo: the test file as an empty skeleton
   (`tests/<feature>/test_<feature>.py`), the start of the page object with every recorded resource-id
   (`src/pages/<feature>_page.py`), and `steps.md` (generated, not committed): per step, its cases' recorded actions.
   An existing test file is kept; `--force` resets it to the skeleton.
2. Fill the page object and every test body from `steps.md`, following `references/code.md`. Media come only from
   the AT material album listed at the end of `steps.md`, never the run's own fixture files. When the AT checkout is
   on this computer (ask for its folder once; never clone or pull it yourself), read its current `src/pages/` and
   `src/flows/` for the methods that exist today; else use the snapshot in `references/code.md`.
3. `at.ts <feature> check [--at-repo <AT checkout>]` until it prints 「No errors」: the test file still equals the
   checklist (classes, numbering, dependency chain with `Check …` steps as no links, docstrings), pages import no other page, every `id_()` was seen
   in a run, every media file the code names is in the product's AT material album (`references/code.md`, *Test
   files*), the Python parses. Read every warning; an `id_()` no run saw is removed or confirmed on a phone.

**Steps with no recorded element.** A run made before 2026-12-01 has only `activity.log`: `id` presses still give
their resource-id, `lbl` gives a text, `tap X Y` gives nothing. **Look in the runs' saved page sources first**
(`runs/*/screenshots/design/*.xml`, `runs/*/design/captures/*.xml`, from the design captures): they hold every
resource-id, text and content-desc of the screens the run passed, and `check` counts them as seen (on the first
conversion, 2026-12-01, all panel, dialog, Recent task and Result locators came from there; `HISTORY.md`). For what is still missing either
- do a **locator pass** when a phone with the same build is free and the user agrees: a run folder
  `runs/<date>-at-locators/`, `device-android.ts <run dir> case <ID>` then the row's presses again with `id` / `lbl` /
  `tap` (each is now recorded with its element), no results recorded; then `material` and `code` again; or
- leave `# TODO: locator not recorded (<what is pressed>)` in the body, followed by
  `pytest.fail('locator not recorded')`, never a guessed id, and list those steps in the hand-over.

## 4. Hand-over

- Say plainly what exists: the checklist, how many steps have code, how many carry a TODO, which cases are left out
  or not ready, and that **the code has not been run** (it runs in the AT repo with its own Appium and pytest, not
  here) unless a dry run was done there.
- `at.ts <feature> export <AT checkout>` copies `at/code/` into the AT repo only when the user says to; it refuses to
  replace a file that differs (`--overwrite` on their word) and commits nothing there.
- **The Dashboard picks the conversion up by itself** (user, 2026-12-01). `checklist` and `check` write
  `at/conversion.json`; from then on the table is listed under Regression (AT) as 「Waiting to be confirmed」 with a
  link to its AT pages (`/<product>/<feature>/android/at/`: Checklist, Coverage, AT results), and its AT cell under
  Agentic runs is a 「Confirm AT」 button. Confirming is the user's step and means the checklist is accepted: it sets
  the AT mark and takes the whole table off Agentic runs, whatever priorities were converted. Never press it or run
  `regression.ts` for them. The Jenkins link is added only when they give the job or folder (AGENTS.md, *Dashboard*).
  Open the AT pages from the pages server for the user at hand-over; another computer sees them once `at/` is
  committed and pulled.
- Commit `selection.json`, `flow.json`, `conversion.json`, `checklist.xlsx`, `checklist.txt` and `code/`.
- **More priorities later** extend the same flow, they do not start a second one: `material` with the wider set, put
  each new case's rows where the existing walk already passes its screen (most need only `Check …` rows there, not
  new navigation), keep the one generation, render, `code`, `check`. A table already confirmed stays confirmed; the
  AT pages show the new figures.

## What the run records (`actions.jsonl`)

`device-android.ts` appends one JSON line per press, gesture, text entry, wait and check: time, the case running
(`case <ID>`), the command with its whole arguments, and the element as the page source had it: `id` (resource-id,
package dropped), `text`, `desc`, `cls`, `box`, `flags`, `of` / `index` when several elements share the id, `label`
(the first text inside an element that has none), `click` (the clickable element around a tapped spot).
`waitfor` / `expect` record the element they found, which is the element an assertion should read. A `tap X Y` reads
the page source first to name the element, so runs should prefer `id` and `lbl`, and must call `case <ID>` at every
row (they already do for design captures). `SPEC_AGENT_V2_NO_ACTION_LOG=1` turns the recording off.

# Design check: plan and scope review

Part of the design check (`conformance.md`, which has the flow, the files and the other stages). Sections keep
their numbers there: this file is §1 and §1b.

Contents: §1 Plan (the source read comes first · routes · *What counts as a screen* · dialogs, groups and lone
boards · Android popups) · §1b Scope review (the Design tab's Plan view, `design.ts … scope`).

## 1. Plan (automatic)

**The source read comes first (2026-11-04).** A Design board the spec agent v2 inventories
(`figma-inventory-*.json` on the Design file) with no merged board file, or one `merge` left incomplete, is a
*source gap*: `status` names it and stops there (the next step is reading it, `source.md`), `check` warns, `plan`
prints it and the Capture plan view lists it under the boards read with a warning. It clears when the board is read whole or
excluded on the Capture plan view with a reason. Boards only the page `list` names are shown, not blocking. Never walk a
board's rows as a design pass before its read is whole: their captures match other boards' frames.

`design.ts … status` (or any other command) builds `plan.json` when it is missing or older than its inputs; `plan`
builds it on demand and takes `--skip <board or screen ids> --skip-reason "<why>"` for superseded boards (kept on
every rebuild). For each Design screen of the source read, the route that reaches it:

- **A spec agent v2 row** (when the feature has a table): the row pressing a control on the screen (`how: on`) or walking
  a flow arrow into it (`how: arrow`), with the best `fit` — `high` for an arrow or a control on at most 3 screens,
  `mid` up to 10, `low` for a shared control (back, a tab bar: the row only reaches the area) — then the best latest
  result, then journey order. `by_case` lists each row's screens.
- **A row citing the frame** (`how: cited`, fit `high`): a row whose Notes or Spec Ref name the screen's node id
  (「Design 5366:70814」). The analysis writes it for a frame the spec agent v2 inventory does not list (drawn after the
  inventory read, or a page the inventory knows only by a card inside it); a screen holding a smaller inventory
  screen inside it takes that screen's controls.
- **A row quoting the screen's own text** (`how: quoted`, fit `high`), only for a screen no other way reaches at
  high fit: a row whose Action or Expected Result quotes 「…」 a line (12+ characters) that this screen alone draws.
  A state drawn open over shared controls (a tooltip on a close-up of the panel) is reached this way.
- **The Design's own arrows** (no table, or no row reaches it): the shortest path along the flow arrows from the first
  screen of the flow (`how: figma`, `steps`: each screen and the control pressed on it; `fit: entry` for a first
  screen). A screen no arrow reaches takes the path of the nearest reached screen on its board (`fit: variant`: a
  failure, an empty list or a loading state drawn beside it), then the state its name says is brought about there.
- With a spec agent v2 table, a screen only the Design's arrows reach is a **gap**: the table has no row for a screen the
  Design draws. Report it; the analysis fixes it in the reading step or pass that missed it (`preferences/analysis.md` *What the repo
  is for*), never the design check.
- A screen with none of these is `no-route`: when a row does reach it (a frame the inventory does not list), name it
  with `plan --route <screen id>=<TC-…>` (2026-12-24, `how: given`, kept on every rebuild); else ask the user how it is
  reached.

**What counts as a screen (user, 2026-11-19).** A phone frame (300–450 pt wide, 600 pt or taller),
and a **partial screen**: a close-up of part of a phone (the settings panel with a tooltip open, 375 × 494), as wide
as a phone on its board and 300 pt or taller, flagged `partial`. The check places a partial screen where the capture
shows its texts (else at the window's bottom) and measures only that part. Every other frame of 150 × 150 pt or more
on a read board, neither a screen nor inside one, is listed in `plan.json` `not_screens` and by `status`
(`CHECK … frame(s) not taken as screens`) until it becomes a screen or is skipped with a reason
(`plan --also-skip <ids> --skip-reason "<why>"`; `--skip` replaces the whole list). A state of the feature in that
list is a missed screen, never skipped: `plan --as-screen <ids>`, and when a whole kind of frame is missed, fix
`findScreens` (figma-source.ts). When `figma-source.ts`
changes, every feature's `screens.json` is found again from its board files on the next command (no Figma call), and
screens left without an image get theirs cut from the board images already on disk.
**Landscape frames (2026-12-24).** A phone turned to landscape (640–960 pt wide, 320–450 pt tall, and long pages as wide
as it on that board) is a screen flagged `landscape`; a capture taken with the phone turned the other way is refused.
**Dialogs, groups and lone boards (2026-11-19).** A dialog drawn beside the phones (named like the inventory's panels,
100 pt or taller, with text; a 270 pt iOS alert) is a partial screen flagged `dialog` with `phone_w`
(the board's phone width, else 375 pt): the check scales the capture by the phone and places the dialog across and
down where its texts are (else centred). Toasts and snackbars under 100 pt stay out: too brief to capture reliably.
`not_screens` also lists GROUPs and boards that are one frame on their own (an icon sheet, a close-up drawn as its own
board). One that is a screen after all becomes one with `plan --as-screen <ids>` (kept in `plan.json` `as_screens`,
planned as a partial screen); no code change and no Figma call. None of this changes the inventory (`inventory.js`
runs inside Figma: changing it would mean reading boards again).
On Android a tooltip or other popup that has focus hides the app's main window from UiAutomator2's source (even with
`enableMultiWindows`): such a screen is captured by hand (the watch cannot match it), and the check takes the texts
the source lacks from the capture's view data when the source holds under half of them. The watch takes a screen
whose short texts another screen also holds only when a line it alone draws is on the phone too (2026-11-19), and never takes the screen it covers (the plain panel) while that
line is on the phone. Capture at font scale 1.0 and the default display size, and
relaunch the app after changing them: a running app keeps its old scale in the view data.

## 1b. Scope review (user, 2026-11-03)

Before the first capture the user sees what the check covers and what it leaves out, on the Design tab's **Plan**
view (it opens by default until a run has captures):

- **Scope**: the boards read (each linked to Figma, with its screen count and read date), how many screens are
  included and excluded, the flags below, what every capture measures, what the two review passes look at, and what
  is not covered (excluded screens, animation and timing, other languages and appearances, states that cannot be
  brought about).
- **Order** (user, 2026-11-04): boards in app-flow order by default (where the row reaching their earliest screen
  sits in `cases.csv`, screens in flow order within each), or by screen count, by screens needing a look, or as Figma
  lists them. A screen's image opens full size; a click outside it closes it.
- **One line per screen, by board**: its image, its route (row and fit, or Design path) and its `flags` (plan.json),
  the reasons to look at it: `area` ("approximate route": the row only taps a control shared by many screens, so the
  run must set up the frame's state by hand), `variant` (a state drawn beside a reached screen), `drawing` (narrower
  than 360 pt: a card or detail drawn on its own), `gap`. Each screen and each board has **Include / Exclude** with a
  reason (required; common ones are offered).
- **Needs your decision** (user, 2026-11-04): before the scope review every flagged or unroutable screen, after it
  only the screens new since, is red with a plain note saying what to decide, and neither button is pressed until the
  user picks one.
- **Save** (served live) sends the choices to `node scripts/design.ts <product>/<feature> <platform> scope` and reloads; the
  block ends with `reviewed` only once nothing is red. Opened as a file, the button copies the block for the chat
  instead, and the agent passes it to the same command (stdin or a file):

```
DESIGN SCOPE <product>/<feature> both
exclude 5366:70814: Drawing only, not a screen
include 2820:113367
reviewed
```

  `both` applies it to every platform with a plan (the Design screens are the same). It writes the skip list, a
  reason per screen or board (`skip_reasons`) and `scope_review` (date and the screen ids it covered) into plan.json;
  every rebuild keeps them, and a screen added later shows as **new since the review** until the next one. `status`
  says whether the scope was reviewed and names the review as the next step until it is.

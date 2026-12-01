# Design check (conformance)

Part of the figma skill (`../SKILL.md`): does the app match the Design, screen by screen? One command,
`node scripts/design.ts <product>/<feature> <ios|android> <command>`, carries every step after the Figma read, and
`status` always names the next one. The flow:

```
plan (automatic) ─► scope review ─► capture while running (automatic) ─► check ─► two review passes ─► settle ─► your decisions ─► eBugs ─► recheck on the next build
```

What makes it light: the navigation comes from what is already known (the casebook's rows, else the Design's own
arrows), captures ride on runs that already reach the screens, the Figma side is the committed source read (no Figma
call here), and a machine measures every screen before anyone looks at it, so the reviewers read one image per screen.

## Files (same feature folder as the casebook)

| File | Written by | Shared in git |
|---|---|---|
| `<table>/design/plan.json` | `design.ts` (built again whenever its inputs change) | yes |
| `<run dir>/design/captures.jsonl` | `device.ts` / `device-android.ts` `design` | yes |
| `<run dir>/design/captures/<id>.webp`, `<id>.xml` | `check`: a 750 px copy of each capture and its page source | yes |
| `<run dir>/design/compare.json` | `check` | yes |
| `<run dir>/design/builder.json`, `reviewer.json` | the two review subagents | yes |
| `<run dir>/design/findings.json` | `settle`, then `decide` | yes |
| `<run dir>/design/ebug-findings.md` | `ebugs` | yes |
| `<run dir>/screenshots/design/<id>.png`, `.xml`, `-sheet.png` | the capture and `check` | no (local, like every run screenshot) |
| `specs/<set>/extracted/figma-source/design/out/` | `figma-source.ts merge` and `crop`, run by `design.ts` itself after a pull | no (rebuilt from committed files) |

`<table>` is `library/<product>/<feature>/<platform>/`, the casebook's table folder; a feature with no casebook table
gets the same folders. A computer that pulls the repo needs no Figma call and no phone file: `design.ts` rebuilds the
Figma output from the committed responses and board images, and every later step reads the committed copies.

## 1. Plan (automatic)

**The source read comes first (REQ-080, 2026-11-04).** A Design board the casebook inventories
(`figma-inventory-*.json` on the Design file) with no merged board file, or one `merge` left incomplete, is a
*source gap*: `status` names it and stops there (the next step is reading it, `source.md`), `check` warns, `plan`
prints it and the Capture plan view lists it under the boards read with a warning. It clears when the board is read whole or
excluded on the Capture plan view with a reason. Boards only the page `list` names are shown, not blocking. Never walk a
board's rows as a design pass before its read is whole: their captures match other boards' frames
(1016_Chat navigation was walked unread and its captures landed on main flow frames).

`design.ts … status` (or any other command) builds `plan.json` when it is missing or older than its inputs; `plan`
builds it on demand and takes `--skip <board or screen ids> --skip-reason "<why>"` for superseded boards (kept on
every rebuild). For each Design screen of the source read, the route that reaches it:

- **A casebook row** (when the feature has a table): the row pressing a control on the screen (`how: on`) or walking
  a flow arrow into it (`how: arrow`), with the best `fit` — `high` for an arrow or a control on at most 3 screens,
  `mid` up to 10, `low` for a shared control (back, a tab bar: the row only reaches the area) — then the best latest
  result, then journey order. `by_case` lists each row's screens.
- **A row citing the frame** (`how: cited`, fit `high`): a row whose Notes or Spec Ref name the screen's node id
  (「Design 5366:70814」). The analysis writes it for a frame the casebook inventory does not list (drawn after the
  inventory read, or a page the inventory knows only by a card inside it); a screen holding a smaller inventory
  screen inside it takes that screen's controls.
- **A row quoting the screen's own text** (`how: quoted`, fit `high`), only for a screen no other way reaches at
  high fit: a row whose Action or Expected Result quotes 「…」 a line (12+ characters) that this screen alone draws.
  A state drawn open over shared controls (a tooltip on a close-up of the panel) is reached this way (REQ-030).
- **The Design's own arrows** (no table, or no row reaches it): the shortest path along the flow arrows from the first
  screen of the flow (`how: figma`, `steps`: each screen and the control pressed on it; `fit: entry` for a first
  screen). A screen no arrow reaches takes the path of the nearest reached screen on its board (`fit: variant`: a
  failure, an empty list or a loading state drawn beside it), then the state its name says is brought about there.
- With a casebook table, a screen only the Design's arrows reach is a **gap**: the table has no row for a screen the
  Design draws. Report it; the analysis fixes it in the reading step or pass that missed it (AGENTS.md *What the repo
  is for*), never the design check.
- A screen with none of these is `no-route`: ask the user how it is reached.

**What counts as a screen (video-enhance REQ-030, 2026-11-19).** A phone frame (300–450 pt wide, 600 pt or taller),
and a **partial screen**: a close-up of part of a phone (the settings panel with a tooltip open, 375 × 494), as wide
as a phone on its board and 300 pt or taller, flagged `partial`. The check places a partial screen where the capture
shows its texts (else at the window's bottom) and measures only that part. Every other frame of 150 × 150 pt or more
on a read board, neither a screen nor inside one, is listed in `plan.json` `not_screens` and by `status`
(`CHECK … frame(s) not taken as screens`) until it becomes a screen or is skipped with a reason
(`plan --also-skip <ids> --skip-reason "<why>"`; `--skip` replaces the whole list). A state of the feature in that
list is a missed screen, never skipped: `plan --as-screen <ids>`, and when a whole kind of frame is missed, fix
`findScreens` (figma-source.ts). Both rules took only full-height frames until 2026-11-19, so the two Video Enhance tooltip states
(3479:106886, 3494:106998) were in both reads but never planned; the Figma Agent checked them. When `figma-source.ts`
changes, every feature's `screens.json` is found again from its board files on the next command (no Figma call), and
screens left without an image get theirs cut from the board images already on disk.
**Dialogs, groups and lone boards (2026-11-19).** A dialog drawn beside the phones (named like the inventory's panels,
100 pt or taller, with text; AI Mini Drama's 270 pt iOS alerts) is a partial screen flagged `dialog` with `phone_w`
(the board's phone width, else 375 pt): the check scales the capture by the phone and places the dialog across and
down where its texts are (else centred). Toasts and snackbars under 100 pt stay out: too brief to capture reliably.
`not_screens` also lists GROUPs and boards that are one frame on their own (an icon sheet, a close-up drawn as its own
board). One that is a screen after all becomes one with `plan --as-screen <ids>` (kept in `plan.json` `as_screens`,
planned as a partial screen); no code change and no Figma call. None of this changes the inventory (`inventory.js`
runs inside Figma: changing it would mean reading boards again).
On Android a tooltip or other popup that has focus hides the app's main window from UiAutomator2's source (even with
`enableMultiWindows`): such a screen is captured by hand (the watch cannot match it), and the check takes the texts
the source lacks from the capture's view data when the source holds under half of them. The watch takes a screen
whose short texts another screen also holds only when a line it alone draws is on the phone too (the plain panel was
saved as both tooltip screens before; 2026-11-19), and never takes the screen it covers (the plain panel) while that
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
- **Save** (served live) sends the choices to `node scripts/design.ts <feature> <platform> scope` and reloads; the
  block ends with `reviewed` only once nothing is red. Opened as a file, the button copies the block for the chat
  instead, and the agent passes it to the same command (stdin or a file):

```
DESIGN SCOPE pdr/ai-mini-drama both
exclude 5366:70814: Drawing only, not a screen
include 2820:113367
reviewed
```

  `both` applies it to every platform with a plan (the Design screens are the same). It writes the skip list, a
  reason per screen or board (`skip_reasons`) and `scope_review` (date and the screen ids it covered) into plan.json;
  every rebuild keeps them, and a screen added later shows as **new since the review** until the next one. `status`
  says whether the scope was reviewed and names the review as the next step until it is.

## 2. Capture while running

`node scripts/device.ts <run dir> design <screen id> [--part N] [--anyway "<why>"] ["note"]` (Android: `device-android.ts`) saves the
screenshot and page source of the screen on the phone and logs it with the case running. Both are of one moment
(user, 2026-11-04): the source is read again after the screenshot and the pair kept only when no text moved, up to 5
tries; a screen that never holds still is saved `unsettled` and the check flags it (`state`), so capture it again
once still. A capture taken while a chat was still scrolling put every app box on the wrong thing.
The capture is refused when it is not in its frame's state (user, 2026-11-04): dark or light (from the frame's fill,
else its image) and the keyboard up or down, as `design.ts … screens` lists for each screen; `--anyway "<why>"` keeps
it with the reason (the app ignores dark mode: then it is a finding). The automatic watch skips a screen shown in the
wrong state the same way. Never copy one frame's capture to another frame of different state.

- **In a casebook run (default): automatic (user, 2026-11-04).** `device.ts <run dir> case <TC-…>` (both platforms)
  arms a watch (`scripts/lib/design-watch.ts`, local `.design-watch.json`) of the screens the row reaches and of every
  other routed screen the run has not captured. Every page source the device script reads anyway (taps, `els`,
  `texts`, `scrollto`, the end of a `waitfor`; on Android every read) is matched against their short Figma texts, and a
  match is saved like `design <id>` with `auto` and the match in `captures.jsonl`, printed as one `design: captured …`
  line: no extra call, navigation or tokens. A match is the check's arrival rule made stricter: the row's own screens
  60 % of 3+ texts, any other screen 80 % of 4+ texts with a clear lead over the next best (a loading or failure state
  drawn beside it is not taken for it); frames drawn with the same texts share one capture. A match is never saved over
a screen already captured in the run (a hand `design <id>` after `case` takes it off the watch), and a frame with a
dark or light background (a board drawing each screen in both) is only taken from a screenshot of the same appearance
(the screenshot's brightness; an unreadable one is not filtered). At `case` the script names
  the row's screens with too few texts to match, and at the next `case` (or `case -`) the ones the row passed without:
  capture those by hand (`design <id>`) if they did show, else a later round does. The `state` check and the review
  passes still catch a wrong state. A computer without the Figma data (`out/`) gets one line saying so and captures by
  hand (`design.ts … screens <TC-…>` lists a row's screens).
- **All or again (user, 2026-11-11).** A design check is made on one complete set of captures. When a run leaves any
  routed screen uncaptured or in the wrong state (or, on Android, captured without view data), do not check or review
  it and do not top it up from `--left`: discard its design captures (`git rm` its `captures.jsonl`, move its
  `screenshots/design/` to `screenshots/design-discarded/`) and, once the phone is free, run a design pass on the
  re-signed debuggable build (`android-viewdump.ts prepare`) that captures every routed screen. A screen that cannot be
  brought about on the platform (no fault switch) is excluded on the Plan view with that reason first.
- **A design pass** (asked for on its own, or a feature with no table): its own run folder `runs/<date>-design/`.
  After a casebook run on the same build, `design.ts … screens --left <run>` lists only what that run did not capture,
  and the pass walks just those (check both run folders; the Design tab shows the newest capture of each screen).
  Otherwise `design.ts … screens` lists every routed screen in journey order with its row or Design path. Walk them segment by
  segment (one board or at most 40 screens, each in a clean subagent context) under the casebook's run rules
  (spec-casebook `references/run.md`: device restart, `scrollto` / `pink`, fixtures, needs, no reinstall on the QA
  iPhone, nothing charged beyond what the run allows).
- **Both asked at once** (a casebook run and the design check): one run. The casebook run captures as it goes; the
  check and the review run at the phase wrap-up on that run folder, and a design pass covers only `--left`.
- **Only the frame's state.** Match the frame's language (English unless it says otherwise), appearance, tier and the
  state its name says. A screen whose state cannot be brought about is not captured under its id: name it in the
  segment reply with the reason. A frame taller than the phone: capture the top, scroll, `--part 2` (3, …).

## 3. Check

**Android: the app's own view data (user, 2026-11-04, REQ-085/086).** When the app on the phone is the debuggable
build, every Android design capture (`device-android.ts … design` and the automatic watch) also saves the app's view
data: the full dump locally (`<id>.viewdump.json`, git-ignored) and the texts and fills the check reads
(`<id>.views.json`, shared with the capture). The check then takes each matched text's colour (ΔE over 6), size in sp
against Figma's points (6 % and 0.5 sp), weight (100 apart) and line count, and each fill's colour and corner radius
(over 2 dp) from it, marked `src: app` (「app data」 on the Design tab); OCR and pixels only where the view data has no
match. **Set and drawn (user, 2026-11-05):** every colour the check compares is also sampled as drawn, on the capture
and on the Figma image, and a colour item lists both on each side: Figma's fill with its token (`Text/PimaryHigh`) and
the colour on Figma's image; the app's value with its resource (`@color/textPrimary`, a view's combined alpha when
below 1) and the colour on the screenshot (`figma.drawn`, `app.drawn`, `delta.dE_drawn`). An app value the screen does
not show (alpha, a layer over the view, another view matched) is named on the item, and `check` prints how many set
values it checked and which were drawn differently: a sanity check on the view data's matching. Sizes are compared in sp, before the phone's font scale; a phone not at font scale 1.0 (the SM-A5360 is at 1.1)
wraps differently, which the `lines` note says.

**Secure screens are not captured black (2026-11-11, ported from rdqe-spec-contract-agent).** A window the app marks
FLAG_SECURE (PhotoDirector's editor does for free accounts) screenshots black or empty. Every Android design capture
(and `android-viewdump.ts dump`) first asks `dumpsys window` whether a visible app window is secure; if so, the view
dumper clears the flag on the app's own windows for the moment of the screenshot and puts it back, confirmed by
dumpsys both ways (`secure_cleared` on the capture). Without the debuggable build the capture is refused and says so;
a flag that will not come back stops with `adb shell am force-stop <package>`, which restores it. A screenshot that is
still empty, not a PNG or one flat colour below the status bar is refused too, whatever the cause.
`node scripts/android-viewdump.ts` gets what no outside dump holds, from inside the app: each view's text colour,
size (px and sp), weight (100–900) and typeface, line count, alpha and visibility, background and outline, elevation,
on-screen bounds (they match the page source's) and the layout file's own attributes (`@dimen/…`, `@color/…`,
`@string/…`), for every window. It is the rdqe-spec-contract-agent's viewdump (copied with the user's approval into
`assets/viewdump/`), attached with `cmd activity attach-agent`, which needs a debuggable app: `prepare` re-signs the
installed release build debuggable (only `android:debuggable` added, the dex unchanged; their shared QA key from
`~/.casebook/android/`, not committed) and installs it, which takes an uninstall the first time (the app's data,
sign-in included, is cleared: only with `--yes-uninstall` once agreed); `restore` puts the original back. Commands:
`build` (javac, d8, NDK clang; local), `prepare`, `dump <out.json>` (+ the screenshot of the same moment), `restore`.
Needs the Android SDK build-tools, a platform 31+, an NDK and JDK 17+. Tried on the SM-A5360 with 16.8.0 (2611021):
the GDPR screen read 「Welcome to⏎PowerDirector」 #FFFFFFFF 40.08 sp weight 800, 2 lines. A debuggable build is
slower: no timing taken on it counts.

**Exact data first (user, 2026-11-04).** Figma's side is exact from the source read: texts, fonts, colours and each
text's drawn glyph bounds (`render`). The phone's page source is exact for texts and bounds; on Android UiAutomator2
also gives each view's `drawing-order`, so a text a later layer draws over (the chat behind a sheet or page) is left
out as `hidden` (`layer`), as is an icon's accessibility name (`name`), and a design capture also holds the keyboard's
window (`enableMultiWindows`, switched off again at once). No dump on either platform holds font size, weight, family
or text colour (checked 2026-11-04: Appium UiAutomator2 6.3 and WebDriverAgent attributes, `dumpsys activity top`;
the app is not debuggable, and the Figma Agent repo has no phone collector), so the screenshot fills only that: colours
as drawn, and by OCR (`scripts/ocr-images.swift`, macOS Vision; cached in `design/captures/<id>.ocr.json` and
`extracted/figma/design-ocr/`, committed) glyph bounds for lines, size and position, plus a cross-check of the layers
(a covered text the OCR clearly reads is kept and listed in `layers_disagree`: a see-through layer). Without layers
(iOS, older captures) a text the OCR does not read is `hidden` (`not on the screenshot`). Exact font data needs RD: a
debuggable build (Layout Inspector) or a UI dump in the app's debug menu.

Also measured from the capture against its frame: dark or light (`appearance`) and the keyboard up or down (`state`);
text size against the platform's own rendering of Figma's font (Android draws SF Pro about 6 % narrower; the check
reports `font_width` once and flags a text 12 % off it); a date's digit counts (`copy`, number format). Shapes holding
an image are not colour-checked, and a shape's colour is the most common colour inside it.

**What the check holds the app to (full check, the default; user, 2026-11-19).** (1) The padding and border of a
text's box (button, chip, card, tag) the same as Figma's, (2) font size and the text's centring in its box, (3) the
gaps between buttons, and (4) a text's words (`copy`: a text paired with other words, one holding the other, or a
number in another format; a text cut short stays `truncated` only) and (5) its place (`position`: an exactly matched
text more than 4 pt from Figma's place after the projection, in a half with a fit). The run keeps its rule set
(`rules: "full"` or `"standard"` in compare.json and on each screen; the Design tab names it on each screen).

**Standard check, on request (user, 2026-11-06; optional since 2026-11-19).** Only when the user asks for it ("standard
check", "don't check the words", "ignore positions"), add `--standard` to `check`: no `copy` and no `position` items,
and a text is paired by its words when they match, else by its place (the app text on the same line where Figma draws
one), so other wording is neither `missing` nor `extra` and its box is still measured. A later `check` of the same
run stays standard until `--full`. A run checked before 2026-11-19 has no `rules` in its compare.json: it was checked
standard and stays so until `--full`. Never switch a run's rule set on your own judgment.

`node scripts/design.ts … check <run dir> [--screen <ids>] [--recheck <earlier run>] [--standard | --full]` measures every new capture
against the Figma screen and draws its review sheet (`screenshots/design/<id>-sheet.png`: Figma and app side by side
at one width, every candidate numbered on both). The script header has the rules; in short, Figma's width maps to the
window width, each half of the screen is aligned on its matched texts (that fit only places shapes and icons), and
what is left is a candidate:

| Kind | Candidate | Default |
|---|---|---|
| `state` | under 40 % of the frame's short texts found: probably another state (every candidate of the screen is in doubt) | major |
| `missing` | a Figma text with no app text with its words, nor any on its line where Figma draws it (`sample` when over 60 characters) | major |
| `truncated` | the app text ends in an ellipsis Figma does not have, or runs past the screen edge | major |
| `lines` | the app text wraps into more or fewer lines (the app's lines counted on the screenshot) | minor |
| `size`, `weight` | font size (6 % in sp from view data, else 12 % in width against the platform's font) and weight (view data). Figma is drawn for iOS in SF Pro; on Android the weight is held to the PDRM guideline's Roboto equivalent (Regular 400 → 400, Medium 500 → 500, Semibold 600 → Medium 500; KP-066), and the item names both | minor |
| `padding` | the inset from a text's letters to the edge of its box more than 2 pt off Figma's (the letters found on the screenshot in the text's own colour inside the box, Figma's render bounds on the other side; 3 pt on OCR boxes, 4 pt on text boxes where no letters were found): the aligned side and the top; where the box hugs its content (a chip, a tag) and the words are the same, also left and right together (and top and bottom), their sum more than 3 pt off, centred text or not;  top and bottom only for one line on both sides, measured to the middle of the line | minor |
| `align` | a text Figma centres in its box more than 2 pt off centre (its letters; 3 on OCR boxes, 4 on text boxes), across or down | minor |
| `border` | the box's border: Figma's stroke (a see-through one blended over the fill) against the app's own stroke (view data) or the border read on the screenshot; one drawn and not the other, ΔE > 18, or over 1 pt wider or narrower | minor |
| `spacing` | the gap (up to 32 pt in Figma) between neighbouring buttons on a row or in a column, more than 2 pt off edge to edge (3 pt centre to centre where an app box is a touch area larger than the drawing). An Android icon button with view data is measured by the box its icon is painted in (its scaleType inside the padding, when its own background paints nothing; ported from rdqe-spec-contract-agent, 2026-11-11), so padding around the icon is not a gap | minor |
| `radius` | a fill's corner radius over 2 dp from Figma's (view data) | minor |
| `colour` | a filled shape (buttons, chips, cards, and badges and tags from 12 × 8 pt) ΔE > 12 from its Figma fill, or a text ΔE > 18 from its Figma colour | minor |
| `control` | an icon control of the inventory (no label) with no tappable app element where Figma draws it | major |
| `unspecced` | Android: a tappable app control (clickable and enabled in the page source, not under a later layer, under 30 % of the window) where Figma draws no node of about its size (overlapping half of the smaller, 1/25 to 4 times its area): not in the Design, or drawn elsewhere; the outer one of nested controls. Only on a capture in the frame's state, outside other features' areas (ported from rdqe-spec-contract-agent COVER-02, 2026-11-11: two misplaced Replace buttons passed every Figma-first item) | minor |
| `extra` | short app text Figma does not draw, on no line where Figma draws a text | info |
| `copy` | full check (default; not with `--standard`): other words than Figma's (minor when one holds the other or only a number's format differs) | major |
| `position` | full check (default; not with `--standard`): an exactly matched text more than 4 pt from where Figma puts it | minor |

Letters, not OCR boxes (user, 2026-11-06): OCR boxes run about 2 pt wide on each side, which put the language chips
3–5 pt short of padding in all where their letters sit 12–13 pt in from each edge, as in Figma; both review passes
measured the pixels and called them OK. A chip narrower around the same padding (Roboto sets the word narrower) is
not a padding item, and neither is the next chip sitting further left. Padding, centring and border items are measured
before the sheets are drawn, so they are numbered on them, and a recheck judges every item of a screen.
A text's box is the smallest Figma shape around it with a fill or a stroke (no image); on the app it is the view
background (view data) or page-source element around the paired text of that size within a quarter, the closest. A
box from edge to edge of the screen (a tab bar) is not measured across: an inset there is only the text's place. A
padding, centring or gap over 24 pt off is another box taken for this one: no item, counted as `layout_unmatched`. The
border on the screenshot is read at the middle of each side; a mix of the outside and inside colours (anti-aliasing,
the webp copy) is not a border, and a side blurred by a shadow or gradient is unclear: a border needs 3 sides, no
border 3 clean ones, else no item. Tried on the AI Mini Drama Android design run (36 screens): 49 padding, 6 border,
2 spacing items, most of them one difference repeated (the credit pill's number 6 pt nearer its left edge).

A shape is found on the app by the nearest matched text's offset, then the app element of about its size there (a
badge's own image view); a badge is sampled by its most common inner colour, not its edge (user, 2026-11-04). A
candidate made after the passes settled (the check run again) shows as Unreviewed until they judge it.

Not measured: how icons and images are drawn, shadow, and spacing between shapes that are not buttons; the reviewers
judge those on the sheet as `visual` items. Not checked at all (user, 2026-11-06): a text's words and its own place on
the screen; reviewers raise neither, as a candidate or a `visual` item. A run checked before 2026-11-06 may still hold
`copy` and `position` items: run `check` on it again and they go (a verdict on a candidate the check no longer makes
is not shown, settled or drafted).

**Only this feature's part of a shared screen (user, 2026-11-04).** On a screen other features share (the Launcher),
the controls the control trace marks `n/a: other feature: <why>` (spec-casebook `scripts/controls.ts`; a group's
single instances in its `other` list) are left out with the area around each: the largest Figma node around it that
holds none of this feature's controls and under 60 % of the screen (a shortcut tile with its label, a 「What's
Trending」 section with its heading, a header of other features' buttons). Their texts, fills and icons are not
measured, app texts in those areas or equal to their texts are not `extra`, and `compare.json` lists the areas
(`out`), drawn dashed on the Design tab. Mark other features' controls that way when tracing a shared screen.

## 4. Two review passes, then settle

Two subagents, each over at most 15 screens with a self-contained brief; the second is never shown the first's file.
Each brief starts with `node scripts/design.ts <feature> <platform> status <run dir>` (it marks the pass's start for
the Design tab's token use).

- **Texts are quoted from the data, never read off an image (user, 2026-11-04).** Each screen's `compare.json` entry
  lists `texts.figma` (the Figma source), `texts.app` (the page source, hidden ones left out), `texts.app_ocr` and
  `texts.figma_ocr` (what the screenshot and the Figma image show): a reviewer read 「26/08/19」 off a sheet where a
  number tag covered 「20」 of 「2026/08/19」. Tags now sit beside their boxes, but the lists are what a note quotes.
- **Builder.** For each screen, its `compare.json` entry and its sheet: a verdict for every candidate except `extra`
  / `sample` (those only when they matter), plus `visual:<n>` items for what the measure cannot see, each with `kind`,
  `figma.box` (screen points) and a note. Writes `design/builder.json`.
- **Notes Design and RD can read (user, 2026-11-06).** The Design tab opens each item with a plain sentence the page
  writes itself (「「AI Mini Drama」 的字重：Design 為 Medium (510)，App 為 Regular (400)。」); the raw values, the colour
  table and ΔE are folded under 「量測細節 / How it was measured」, and the second pass's note shows only when it differs.
  So a note says what that sentence cannot: why it matters or why it is fine, and where else it repeats (「Launcher 上
  所有圖塊標籤都一樣」). Write it for a designer or an RD engineer: no ΔE, no 「app data」 or 「view data」, no
  candidate ids; name a weight (Medium, Regular), a colour by how it looks with its value (淺灰 #CCD5E1), a size in
  pt or sp.
- **Notes in both languages (user, 2026-11-04).** Every note is written twice, `note` in English and `note_zh` in
  Traditional Chinese (the same content, 「」 around quoted UI text in both); the Design tab shows the one for its
  language switch, and the eBug drafts use the English.
- **Reviewer.** The same inputs plus only the ids, kinds and boxes of the builder's `visual` items: judges every
  candidate and visual item afresh. Writes `design/reviewer.json`.
- `design.ts … settle <run dir>` → `findings.json`: the same verdict on both stands; a split, or a candidate either
  pass skipped, is a `question`, except OK against N/A: neither pass found a bug, so it settles as `n/a` with the split
  kept (user, 2026-11-30: a question must be a problem to decide). Settling again keeps every user decision. On the
  Design tab every question shows what is wrong (the first pass's note, else the second's) and both crops; an item with a
  Figma box only gets the same area on the app, placed by the screen's fit and labelled 「App · same area」.

```json
{ "screens": { "3946:72100": {
  "copy:3946:72105": { "verdict": "bug", "severity": "minor", "note": "App adds 「now」 to the format question.", "note_zh": "App 在格式問題多加了「now」。" },
  "visual:1": { "kind": "visual", "verdict": "bug", "severity": "cosmetic", "figma": { "box": [16, 88, 40, 40] }, "note": "Back icon is a chevron, Figma draws an arrow.", "note_zh": "返回圖示是 V 形，Figma 畫的是箭頭。" } } } }
```

Verdicts: `bug` (the app departs from the frame), `ok` (sample content such as names, credits or generated text; a
wider phone's reflow that keeps the same lines), `n/a` (the capture is not the frame's state), `question`. A bug's
severity: `major` (missing text, a missing control, truncation), `minor` (padding, centring, border, spacing, size,
colour, wrapping), `cosmetic`. In the full check (the default since 2026-11-19) `copy` and `position` items are judged
like any other, with the severities of the table in §3 (`copy` major, minor when one text holds the other or only a
number's format differs; `position` minor); only a run checked `--standard` leaves wording and a text's own place out
(user, 2026-11-06). The frame is the spec under the casebook's rules: a dated frame older than the newest PM file loses to it,
a superseded frame is not the spec, and a conflict is a question (AGENTS.md *Design vs PM*).

## 5. Decisions and eBugs

- The user answers on the Design tab: Bug / OK / N/A on every measured item (the passes' verdict pressed), an eBug
  tick on each bug to file (or taken off), and a reason once an item is OK or N/A, required when it overturns a bug
  (user, 2026-11-04), then **Save decisions** (served live; opened as a file it copies the block and the agent passes
  it to `design.ts … decide`, stdin or a file: `<run> <screen> <id>: bug|ok|n/a[: <why>]`, `…: eBug`, `…: no eBug`).
  It writes each choice into the run's `findings.json` with `decided: user <date>` and the reason as `why`. A verdict
  on a candidate the check no longer makes (an area left out since) is not shown, settled or drafted.
- **One problem, one eBug (user, 2026-11-30).** The same problem on several screens is filed once. `settle` gives
  the bugs and questions that repeat on two or more screens one `problem_key`: a pass may name a repeated problem
  itself (`"problem": "<short name>"` on each verdict), else the same kind on the same Figma text with the same app
  value (words, colour, rounded measures), else, for a visual item, the same first sentence of its note. On the
  Design tab a linked item names the other screens, and a verdict, eBug tick or reason set on one is set on all of
  them. `ebugs` writes one entry per problem, listing every screen and image; the eBug names them all.
- `design.ts … ebugs <run dir>` writes `design/ebug-findings.md`: each ticked bug with the screen, its Figma link, the
  row (or Design path) that reaches it, Figma against the app, both review notes, the build and the sheet. Draft from
  it through spec-casebook `references/ebugs.md` and the casebook overlay: `[UI]`, owner RD (PM when the spec's own text must change), never
  `[UX]`; Spec Link = the Figma node; image = the sheet; dedupe per OS. Filing waits for the user.

## 6. Recheck on the next build

Capture the screens of the earlier run's bugs on the new build, then `check <new run> --recheck <earlier run>`: each
bug is `fixed` (its candidate is gone), `still` (same id: candidate ids are `<kind>:<node>` on every build) or `check`
(a visual item: both review passes look again). The Design tab shows it on each screen.

## The Design tab

`scripts/pages.ts` (`/design/`) or `design-page.ts --serve`, with two views: **Plan** (the scope review above) and
**Results**: one card per Design screen, coloured by status
(**Differs**, **Question**, **Unreviewed**, **Matches**, **Not captured**, **No route**), filtered by board and kind of
difference. A card opens Figma and the app side by side (click either to see it full size over the page, with its
boxes; boxes can be hidden; clicking a box or an item selects both) with the
build, the route (row, or Design path and any gap), an arrival warning, the recheck, and every difference boxed on
both sides with its verdict and decision buttons. Info items stay folded. Every computer that pulled the repo sees
both images: the shared board images and the shared capture copies.

**Time and plan usage** (user, 2026-11-04): above both views, the Progress page's table (account seat, wall, test,
idle gaps, Claude tokens, the token-rate estimate with seat equivalents, the shared account total, and what fell
outside), one row per run folder with design work, figured by the same code (`scripts/lib/usage-estimate.ts`
`spanStats`: the same price weights, `usage-calibration.json` estimate and the run folder's `tokens.jsonl` ledger). Design work is the messages of sessions naming the run folder
inside the design check's active spans: `design/activity.log` (every `design.ts` command on the run writes a line) and
the first sight of `compare` / `builder` / `reviewer` / `findings.json`; for a design pass on its own, also the run's
own activity (captures, taps). A casebook run's automatic captures cost nothing of their own, so under such a run the
panel shows that run's own figure (the same as Progress, not to be added). Served live, the page polls `usage.json`
every 10 s and redraws only the panel. A review subagent starts with `design.ts … status <run dir>`, which marks the
start of its span.

## Coverage of the Figma Agent

Everything the Figma Agent's QA covers is covered here, by a different route:

- **Scope and versions**: Design link and page in `figma-frames.json`; `scope.json` (boards listed, read, not found);
  the build of every check.
- **Figma source**: every node, style, variable, component and arrow from one source read (`source.md`), with saved
  returns checked for freshness and board images checked for size.
- **Per-state plan and arrows**: the plan above; arrow crops and pointer arrows in the source read; arrow traces and
  walked arrows on the casebook's coverage page.
- **Capture and arrival**: captures in runs or a design pass, scrolled parts, the `state` check.
- **Measurement**: presence (texts and icon controls), padding and centring in each box, borders, gaps between
  buttons, font size and weight, colour, radius, wrapping, truncation, unspecified text; the rest visual, on the sheet.
  Text content (`copy`) and a text's own position (`position`) too, in the default full check (user, 2026-11-19);
  a `--standard` check leaves them out (user, 2026-11-06).
- **Independent review**: builder and reviewer passes, every candidate answered, splits to the user.
- **Report and decisions**: the Design tab with filters, zoom, boxes and per-item decisions.
- **eBugs and fix verification**: `ebugs` into the casebook's eBug flow; `--recheck` on the next build.
- **Resume**: `status`, from committed files on any computer.

Not carried over: the Windows-only collection (UIA, QML dumper, dialog sweep, registry), React / Tailwind code
generation and expiring asset links (the source read holds more), phase timing, and its Traditional Chinese report rule
(the Design tab has both languages).

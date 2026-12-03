# Design check: the check

Part of the design check (`conformance.md`). This file is §3: what `design.ts … check` measures and how. The Android
view data it reads first, secure screens and the view dumper are in `conformance-android.md`.

Contents: where each value comes from (*Exact data first*, *Set and drawn*) · the rule set (full check, *Standard
check, on request*) · the command and the table of candidates · how boxes, borders and shapes are measured · what is
not measured · *Only this feature's part of a shared screen*.

## 3. Check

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

**Set and drawn (user, 2026-11-05):** every colour the check compares is also sampled as drawn, on the capture
and on the Figma image, and a colour item lists both on each side: Figma's fill with its token (`Text/PimaryHigh`) and
the colour on Figma's image; the app's value with its resource (`@color/textPrimary`, a view's combined alpha when
below 1) and the colour on the screenshot (`figma.drawn`, `app.drawn`, `delta.dE_drawn`). An app value the screen does
not show (alpha, a layer over the view, another view matched) is named on the item, and `check` prints how many set
values it checked and which were drawn differently: a sanity check on the view data's matching.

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
| `size`, `weight` | font size (6 % in sp from view data, else 12 % in width against the platform's font) and weight (view data). Figma is drawn for iOS in SF Pro; on Android the weight is held to the Roboto equivalent in the product's design guideline (Regular 400 → 400, Medium 500 → 500, Semibold 600 → Medium 500; the product profile names the guideline), and the item names both | minor |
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

Letters, not OCR boxes (user, 2026-11-06): OCR boxes run about 2 pt wide on each side, which reads chips as short of padding where their letters sit exactly as in Figma, so padding is measured from the letters. A chip narrower around the same padding (Roboto sets the word narrower) is
not a padding item, and neither is the next chip sitting further left. Padding, centring and border items are measured
before the sheets are drawn, so they are numbered on them, and a recheck judges every item of a screen.
A text's box is the smallest Figma shape around it with a fill or a stroke (no image); on the app it is the view
background (view data) or page-source element around the paired text of that size within a quarter, the closest. A
box from edge to edge of the screen (a tab bar) is not measured across: an inset there is only the text's place. A
padding, centring or gap over 24 pt off is another box taken for this one: no item, counted as `layout_unmatched`. The
border on the screenshot is read at the middle of each side; a mix of the outside and inside colours (anti-aliasing,
the webp copy) is not a border, and a side blurred by a shadow or gradient is unclear: a border needs 3 sides, no
border 3 clean ones, else no item. (What a first run of these items found is in `../HISTORY.md`.)

A shape is found on the app by the nearest matched text's offset, then the app element of about its size there (a
badge's own image view); a badge is sampled by its most common inner colour, not its edge (user, 2026-11-04). A
candidate made after the passes settled (the check run again) shows as Unreviewed until they judge it.

Not measured: how icons and images are drawn, shadow, and spacing between shapes that are not buttons; the reviewers
judge those on the sheet as `visual` items. Not checked at all (user, 2026-11-06): a text's words and its own place on
the screen; reviewers raise neither, as a candidate or a `visual` item. A run checked before 2026-11-06 may still hold
`copy` and `position` items: run `check` on it again and they go (a verdict on a candidate the check no longer makes
is not shown, settled or drafted).

**Only this feature's part of a shared screen (user, 2026-11-04).** On a screen other features share (the app's home screen),
the controls the control trace marks `n/a: other feature: <why>` (spec-agent-v2 `scripts/controls.ts`; a group's
single instances in its `other` list) are left out with the area around each: the largest Figma node around it that
holds none of this feature's controls and under 60 % of the screen (a shortcut tile with its label, a promoted section with its heading, a header of other features' buttons). Their texts, fills and icons are not
measured, app texts in those areas or equal to their texts are not `extra`, and `compare.json` lists the areas
(`out`), drawn dashed on the Design tab. Mark other features' controls that way when tracing a shared screen.

# The AT checklist: Android format

The format the Android AT team reads a checklist in: a sheet of their workbook, and the plain-text outline their
repo's `test-case-transition` skill turns into a test file. The flow rules (what goes in a section, merging, the one
generation) are in `checklist.md`; this file is only how the result is laid out and worded.

## The sheet (the team's format, from the user 2026-12-01)

The checklist is a sheet in the AT team's workbook (its name and where it is kept: the product's profile,
`library/<product>/profile/at-conversion.md`; the user gave the link on 2026-12-01, read in the browser pane): one
sheet per feature, named after it (「Image to Video」, 「AI Art」, 「AI Video
Upscaler」…). `at.ts checklist` writes the feature's sheet as `at/checklist.xlsx` in the same layout:

| Row | Column B | Column C | Column D | Column E |
|---|---|---|---|---|
| 1, white on black | `<Product> Android <Feature> Standard Functional Test` (across B–D; the product's name as its workbook writes it: the profile) | | | |
| 2, grey | `Step` (across B–C) | | `Expected Result` | `Note` |
| section, pink and bold | `<Feature> from <entry>` (across B–D), e.g. `Image to Video from shortcut` | | | empty (the workbook's 「Image」 link is no longer used: user, 2026-12-01) |
| step | the step's number, from 1 in every section | the action | the expected result | empty in the team's sheets; ours names the spec agent v2 cases (`TC-001`) |

Column A is a narrow black bar; each section's steps are grouped (outline) under its row. Wording as the team writes
it:

- The first step of every section is `Launch AP` → `Enter launcher`.
- **UI names in double quotes**: `Tap "Try it Now"`, `Show "Create Now" button`, `Title is "Settings"`. Elements
  without a visible name are described: `Tap back button`, `Tap credit button`, `Tap recent task button`,
  `Tap home button`.
- **Each step is its own row (user, 2026-12-01): one action and one short expected result.** Actions: `Tap`,
  `Select`, `Switch to`, `Input`, `Set … as`, `Drag … to`, `Wait for …`, `Check …`. Expected results a script can
  check: `Enter Demo page`, `Back to launcher`, `Pop up confirm dialog`, `"10s" is selected`,
  `Button changes to "Cancel"`, `Show "08:00"`. A row never lists several checks: what a screen must show is one
  `Check …` row per thing (`Check the title` → `Show "AI Video Enhance"`, `Check "Selected Length"` →
  `Show "08:00"`, `Check the price` → `Show "960"`), each naming its spec agent v2 case in Note. Only values of one
  control may share a row (`Check "fps"` → `Show "30fps", "60fps" and "120fps"`). `checklist` warns on an expected
  result that is long or names more than three things outside one quoted message.
- No image column or link: nothing is put in Note on a section row.
- The main section walks the whole feature from its first entry in one long chain (107 steps in 「Image to Video from
  shortcut」); every other entry gets a short section of its own (`… from launcher AI Magic`, `… from timeline AI
  Magic`).

The sheet is copied into the team's workbook by a person; the agent never edits the shared workbook.

`at.ts checklist` also writes `at/checklist.txt`, the same steps as the plain-text outline the AT repo's
`test-case-transition` skill reads, with single quotes (a docstring cannot hold `"` safely):

```
AI Video Enhance from launcher
	Launch AP → Enter launcher
	Tap shortcut 'Video Enhance' → Demo page title is 'AI Video Enhance'
	Tap 'Try It Now' → Enter 'Add Media' with only the 'Video' tab
AI Video Enhance from timeline
	Launch AP → Enter launcher
	Tap 'New Project' button → Enter media picker
	Select a video → Video selected
	Tap 'Next' button → Enter timeline
	Tap the clip on the timeline → Clip toolbar shows 'Split'
```

- A line with **no indent** is a class title: a plain phrase saying the feature and where the walk starts
  (「<Feature> from <entry>」). It becomes `Test_<title in snake_case>`, so titles must differ.
- Each **tab-indented** line below it is one step, which becomes one test method `test_NNN` whose docstring is the
  line, word for word: `<action> → <expected result>`.
- One line per step. In `flow.json` UI names are written in **double quotes** as in the sheet, never 「」 or single
  quotes; the outline and the docstrings get single quotes by themselves (`'Try It Now'`). No 「Step N:」 prefix, no
  numbering, no case IDs in the text. English.
- The action is one user action in the imperative (`Tap`, `Select`, `Input keyword 'FIFA'`, `Drag the slider to 50`,
  `Scroll timeline`, `Wait for the task to finish`). The expected result is what a script can check on the screen
  after it: a title, an element shown or gone, a value, a selected or enabled state, a count that changed.

If the team's sheet changes, replace this section with what the new sample shows, dated, and change
`checklistSheet` (`scripts/lib/at-convert.ts`) and `writeSheet` (`scripts/at.ts`) to match.

## Fixed opening steps

Every class starts with `Launch AP → Enter launcher` (the AT fixture relaunches the app for each class). A class
that works in the editor uses the AT repo's fixed four steps, word for word:
`Launch AP → Enter launcher`, `Tap "New Project" button → Enter media picker`, `Select a video → Video selected`,
`Tap "Next" button → Enter timeline`.

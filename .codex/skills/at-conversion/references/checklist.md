# The AT checklist: format and flow rules

## Format (the team's sheet, from the user 2026-12-01)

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

## `flow.json`

The checklist is rendered from `at/flow.json`, which also keeps the trace from each step to its spec agent v2 cases:

```json
{
  "feature": "video_enhance",
  "classes": [
    { "title": "AI Video Enhance from launcher",
      "steps": [
        { "action": "Launch AP", "expect": "Enter launcher" },
        { "action": "Tap shortcut \"Video Enhance\"", "expect": "Demo page title is \"AI Video Enhance\"", "cases": ["TC-001"] },
        { "action": "Tap \"Try It Now\"", "expect": "Enter \"Add Media\" with only the \"Video\" tab", "cases": ["TC-010"] }
      ] }
  ],
  "left_out": [ { "case": "TC-096", "why": "needs a credit balance below the price; the test account cannot be put there by a script" } ]
}
```

- `title` (optional): the feature's name on the sheet and in its title row (`"AI Art"`); left out, it is made from
  `feature` (`video_enhance` → `Video Enhance`).
- `feature`: the snake name of the AT test folder and file (`tests/video_enhance/test_video_enhance.py`). When the
  AT repo already has a folder for the feature, use its name; a look-alike is not the same feature
  (a folder named after a similar tool is that other tool's; known look-alikes are in the product's profile and
  knowledge).
- `cases`: the spec agent v2 IDs the step's expected result checks. A step without `cases` is a linking step (launch,
  navigation, setup, cleanup). One step may check several cases; a case may be checked by several steps.
- `pages` (optional): `[{ "module": "ai_magic_page", "class": "AiMagicPage", "attr": "ai_magic" }]`, the page objects
  beside the four default ones. Left out, the feature's own `<feature>_page.py` is assumed.
- `partial`: cases that have steps but not for everything their row expects, each saying what is not checked. A
  check the case shares with another case and that is made there (a merged row, the one generation's results when
  they are the same for this case) is checked, not missing; such a case is not partial.
- `left_out`: chosen cases that get no step, each with the real reason.

## Turning rows into a flow

The table is written for a person or an agent reading one row at a time; a chained test class is one continuous
walk. So:

1. **Wire the cases together along the last completed run (user, 2026-12-01).** The run plan walked the table in
   segments, each one continuous flow; `material.md` lists the chosen cases under their segment, in the order the run
   walked them, with the presses it made between them. A section of the checklist is that walk: the cases of one
   segment, or of several consecutive segments that continue on the same screens, joined by linking steps taken from
   the recorded actions. **Never one section per case with a launch each.** Start a new section only where the walk
   itself restarts: another entry point, another account tier, a fresh install or cleared app data. `checklist` warns
   when a segment's cases are spread over many sections.
1b. **Merge what repeats (user, 2026-12-01).** A check several cases share is one row naming all of them in Note
   (the switch at 02:20 that three rows of the table each ask for). Cases that differ only by a value (a combination
   grid) are one walk on the same screen that changes one setting at a time and checks what that setting changes;
   settings already in place are not tapped again, and steps the grid's rows all repeat (opening the panel, the
   trim) are done once.
   **The grid walk (user, 2026-12-03).** Start at the closest point to the screen the grid lives on (the screen's
   default values count as the first combination) and order the combinations so that each next one is **one tap**
   away (a snake: the last setting runs up, then back down after the next setting changes), so every option is
   pressed and N combinations take N − 1 taps. At each combination check, each its own row: the tapped option
   selected, the full set of selected options, that no option is disabled, and what proves the combination is
   applied (the price and the rate line, a value the app derives from all the settings). A grid case walked this
   way is **covered** even when its row goes on to generate: the generation is the one generation's, and what the
   walk checks is enough for the rest (not in `partial`).
1c. **Generate once (user, 2026-12-01).** Anything that starts a generation (an upload, an AI task: time and
   credits) is tapped **once** in the whole checklist, for one task that completes; everything a row expects after the
   tap (processing, notification, Recent task, Result, saved file, debit) is checked on that one task, its rows naming
   every case they settle. Every other case that generates is walked **to the row just before the tap** (settings,
   price, the button enabled) and stops there. Pick the one generation so it serves the most cases (the shortest
   input, the settings a result case needs). A case about another outcome of the tap (cancelling the upload) may tap
   again when that tap generates nothing; say so in the step's Note.
   **Covered or partial (user, 2026-12-03).** A generating case stopped before the tap is **covered** when everything
   its row expects after the tap is the same check, with the same values, as the one generation makes (the same
   screens, saved length, resolution, frame rate, debit). A judgement of picture or sound quality is no difference:
   no script makes it on any case (*What is left out*). Only a case with something different to check after the tap
   (another saved resolution or frame rate, another debit amount, another screen or outcome) goes in `partial`, its
   `why` naming exactly what differs from the one generation, not a blanket "what follows the tap".
2. **Every class starts with `Launch AP → Enter launcher`** (the AT fixture relaunches the app for each class). A
   class that works in the editor uses the AT repo's fixed four steps, word for word:
   `Launch AP → Enter launcher`, `Tap "New Project" button → Enter media picker`, `Select a video → Video selected`,
   `Tap "Next" button → Enter timeline`.
3. **A row's Precondition becomes steps or the class's start**, not a comment: what an earlier step can produce is
   an earlier step; what must already be on the phone or account (a file, a tier, a credit balance) is said in the
   class title (「… as a Free user」) and in the test module's docstring.
4. **A row's numbered Action becomes one step per action, and each expected line its own step.** The first expected
   line goes with the action that produces it (`Tap "Try It Now"` → `Enter "Add Media" room`); every further line is a
   `Check …` step right after it. Never join expected lines with 「and」. Add linking steps so that every step starts
   on the screen the previous step ended on, including going back. In the code, a `Check` step that judges something
   seen at an earlier tap (a toast, a saved file) reads what that step kept on the test class.
5. **Each case is checked once**, where the walk first reaches its screen in its state.
6. **One-way state last.** A step that leaves a state the UI cannot undo (「Don't show again」) comes after every
   step that needs the old state, or in a class that resets the app (`reset_app`, `references/code.md`).
7. **Failed cases, when included**, keep the spec's expected result. A failing step skips the rest of its section,
   so the failing check itself is a row at the section's end (`Check the save toast` → `Toast showed "Saved to your
   device"`): the walk sees the thing where it happens and the last rows judge it. `checklist` names the failed cases
   that other cases' steps follow, to be checked against this.
8. **Section length follows the team's sheets**: one long section per entry is normal (theirs pass 100 steps);
   `checklist` warns past 500.

## What is left out, and how

Put a chosen case in `left_out` (with the reason a colleague would accept) when a script cannot do or judge it:

- it needs a purchase, a real payment sheet, or a state of the shared account no script can set (a low balance);
- its expected result is a judgement of picture or sound quality with no element or value behind it;
- it needs the network or a server fault switched by hand, a second device, or a fresh install mid-class;
- it takes longer than a test step should (a generation of many minutes) and a shorter input does not show the
  same thing; when a shorter input does, use it and say so in the step.

Wording differences between the table and the app are not a reason: the step states what the table expects.
Cases in `selection.json` › `not_ready` need no entry; they return when a run has walked them.

## Before rendering

Read the flow once as the AT engineer who will run it: could each step be done from the screen the previous one
left, with nothing assumed? Does each expected result name something visible? Then `at.ts <feature> checklist`.

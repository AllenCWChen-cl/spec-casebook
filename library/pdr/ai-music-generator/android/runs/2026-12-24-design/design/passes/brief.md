# Brief for a review pass — AI Music Generator (Lyria 3), Android, Pixel 10

Run folder R = `library/pdr/ai-music-generator/android/runs/2026-12-24-design`.
Read only this brief, `.claude/skills/figma/references/conformance-review.md` §4, and, for how each kind is measured,
`.claude/skills/figma/references/conformance-check.md`. No Figma call, no phone, no eCL, no git, no nested subagents.
Python: set `PYTHONIOENCODING=utf-8`; give paths relative to the repo root (never `/c/...` inside code).

Inputs per screen: its entry in `R/design/compare.json` (`screens[]`, by `id`: candidates, texts.figma, texts.app,
texts.app_ocr) and its sheet `R/screenshots/design/<id with : as ->-sheet.png` (Figma beside the app, numbered). LOOK at every
sheet, and at the full captures `<id>.png` (`.p2.png`, `.p3.png` for the parts) or the crop under
`library/pdr/ai-music-generator/specs/2026-12-22/extracted/figma-source/design/out/crops/` where the sheet is too small.

## Facts of this capture
- App 17.1.0 (2612232), Stage, English, dark, Pixel 10 (411 dp wide, 923 dp tall; Figma draws 375 x 812 iOS). Font scale 1.0.
  Roboto on Android stands for the Figma font: a weight is wrong only when Roboto's equivalent differs. The status bar
  is blank in captures because the app draws none there: not a finding. A wider/taller phone's reflow is `ok`.
- Sample content, `ok`: credit balance (1069 ...), dates (Dec 24 for Aug 18), song lengths (01:25 for 01:30), number of songs
  per task and selected count, song title ellipsis place, pictures and template order from the server, 292/5000 for 285/5000, percent.
- Prompt used: the Figma text exactly. `2907:21315` and `3007:20054` hold it four times (292 characters).
- `2914:25001`: older finished tasks are listed below the generating one (nothing was deleted). `2900:16692` was captured with one
  generating task only.
- `2971:8176`: all songs of the task failed (Figma mixes failed and done); its songs carry another title. `2971:7169`: six generating.
- `2914:25649`, `2995:59254` p2: playing, so time and waveform move. `2899:15649`: the percent moves.
- Landscape long frames are captured in parts (p1 top, p2, p3), so a sticky bar repeats and text cut by the fold is not a finding.
- `3007:20054`: with Genre open in landscape only one tag shows (「Acoustic」, cut at the right), also after closing and reopening it.
- In `2907:22598` the languages below the fold depend on scrolling; the ORDER seen is English, Japanese, Traditional Chinese,
  German, Spanish, Persian, French; Figma English, Japanese, Traditional Chinese, German, French, Italian, Korean (order: `question`).
- `missing` candidates below the fold or hidden behind a sheet or menu are `n/a`.

## Judging
Think like a designer who wants real departures, not measurement noise. `bug` when the frame states it and the app clearly departs on
the look (control or text missing, wrong icon or illustration, colour, weight, visibly different size or spacing that is not just the
wider phone). A 1–3 dp padding or place difference, or a proportional shift from the wider phone, is `ok`. A thing the frame draws
two ways, or where PM and Design may conflict, is `question`. Check the control itself on the image before calling it missing: icon controls (back, history, trash) are often
found on the capture although the measure lists them.
The same problem on several screens gets the same short `"problem"` name (kebab-case) and the same severity on each.
Besides every candidate (except `extra`, `sample`; `unspecced` too: give it a verdict only when it matters), add `visual:<n>` items for what the measure cannot see: icon drawings,
illustrations, colour of icons, fills, radius, dimming, dividers, missing menu rows, bottom bars. Compare carefully; every
visible difference counts once per screen.
Notes: `note` (English) and `note_zh` (Traditional Chinese), written for Design and RD, no ΔE, no ids, no 「app data」.

Write your answers with a small Python script to keep them valid JSON (UTF-8). Reply with: counts per verdict, and one line per distinct bug or
question (screens, what differs). No other files.

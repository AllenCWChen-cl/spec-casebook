# Why the rules exist

Provenance for the rules in this skill: who asked and what showed them. Not needed to convert a table; read it when
a rule looks arbitrary or someone proposes dropping one. Add a line here, not in the instructions, when a rule
changes. `scripts/skill-lint.ts` does not check this file, so it may name products, features and tickets.

| Date | Rule | What showed it |
|---|---|---|
| 2026-11-27 | A look-alike AT folder is not the same feature (`references/checklist.md`, `feature`) | `ai_video_upscaler` is AI Video Upscaler, not Video Enhance (KP-138, `library/pdr/knowledge/automation.md`) |
| 2026-12-01 | The checklist follows the team's sheet format | User gave the link to the PDR Android AT team's workbook 「PDR-A SFT.xlsx」 (AllenCW Chen's OneDrive), read in the browser pane; its title row is `PowerDirector Android <Feature> Standard Functional Test` |
| 2026-12-04 | Test files only from the AT material album (`references/code.md`, *Test files*; `check` refuses others) | User gave the link to the album the team's AT tests use (「00PDRa_Testing_Material」, AllenCW Chen's OneDrive, 48 files, read in the browser pane) and said the created scripts must use it too; the Video Enhance conversion had named 22 spec agent v2 fixture videos (`ve-*.mp4`) that are not on the AT phones |
| 2026-12-01 | Android only | The AT structure the team gave is the Android repo `rdqe-android-autotest-pdrm`, and only the Android device script records elements |
| 2026-12-01 | Saved page sources are read for locators before a locator pass (`SKILL.md`, *Steps with no recorded element*) | Video Enhance P1: the run predated `actions.jsonl`, and all panel, dialog, Recent task and Result locators came from the design captures' page sources |
| 2026-12-01 | Skill made product-neutral | The workbook, title row, AT repo and look-alike folders moved to `library/pdr/profile/at-conversion.md` |
| 2026-12-03 | A generating case stopped before the tap is covered unless something different must be checked after the tap; `partial` names what differs (`references/checklist.md` 1c) | User on the Video Enhance P1 conversion: 41 cases were partial, 35 of them grid cases listed with one blanket reason although some expect exactly what the one generation checks |
| 2026-12-03 | A combination grid is one walk with one tap per combination, each checked by its selected options, no option disabled and the price; its cases are covered (`references/checklist.md` 1b) | User on the Video Enhance P1 grid: start from a minimal point, press every option, and let the credit cost show each combination was applied, since generation is done only once |
| 2026-12-03 | Failed cases are always included, never asked (`SKILL.md` step 0) | User, starting the P1 conversions of AIGC Watermark, Cinematic Reel Recommendation and Recent Task Model Info: 「failed cases should always be included」 |
| 2026-12-07 | A `Check …` step is no link of the dependency chain; positional presses are not turned into XPath axes; first-use screens of the AT phones are closed where the module asks them passed (`references/code.md`) | User on the PDRA SFT results: the four converted tables ran 152 of 1,944 steps on 17.0.0 (#799) — one failure per class skipped up to 227 later steps. Failures came from a `following::` XPath that crashes UiAutomator2, a launcher tile id used for the AI Magic card, the 4K album video's conversion notice, intro and advice sheets the run phone had passed, and missing fixtures (old `casebook-*` album name, saved projects, a Free account) |

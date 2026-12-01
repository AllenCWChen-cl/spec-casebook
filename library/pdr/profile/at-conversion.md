# PowerDirector: tables to AT

Read with `at-conversion` (`node scripts/profile.ts pdr at-conversion`). Android only: the AT team's structure is
the Android repo.

- **AT repo:** `rdqe-android-autotest-pdrm` (Appium + pytest, Page Object + Flow); the snapshot of how its tests are
  written is `at-conversion/references/code.md`.
- **The team's workbook (user, 2026-12-01):** the checklist is a sheet in 「PDR-A SFT.xlsx」 (AllenCW Chen's
  OneDrive; the user gave the link on 2026-12-01, read in the browser pane): one sheet per feature, named after it
  (「Image to Video」, 「AI Art」, 「AI Video Upscaler」…).
- **Title row** of a sheet: `PowerDirector Android <Feature> Standard Functional Test` (across B–D).
- **Look-alike folders:** `ai_video_upscaler` is AI Video Upscaler, not Video Enhance (KP-138). A converted
  feature's `feature` is the AT repo's own folder name when it has one.
- **Suite and results:** `product.json` › `at` (Jenkins `PDR_Android_SFT`, ReportPortal project pdra); reading
  them is the Dashboard's job, not this skill's.

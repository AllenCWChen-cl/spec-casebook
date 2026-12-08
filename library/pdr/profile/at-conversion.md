# PowerDirector: tables to AT

Read with `at-conversion` (`node scripts/profile.ts pdr at-conversion`). Android only: the AT structure the team
gave is the Android repo (framework `pom-chain`). No iOS AT repo was given for PowerDirector: an iOS table is not
converted until one is (ask the user; do not write it in the Android shape or in another product's).

- **AT repo:** `rdqe-android-autotest-pdrm` (Appium + pytest, Page Object + Flow); the snapshot of how its tests are
  written is `at-conversion/references/code-android.md`; the checklist format is `references/checklist-android.md`.
- **The team's workbook (user, 2026-12-01):** the checklist is a sheet in 「PDR-A SFT.xlsx」 (AllenCW Chen's
  OneDrive; the user gave the link on 2026-12-01, read in the browser pane): one sheet per feature, named after it
  (「Image to Video」, 「AI Art」, 「AI Video Upscaler」…).
- **Test material (user, 2026-12-04):** the AT phones' album 「00PDRa_Testing_Material」 (AllenCW Chen's OneDrive,
  link and file list in `product.json` › `at.material`, read 2026-12-04, 48 files) is the source every AT test uses;
  converted tests pick their videos, photos and audio from it only (`at.ts check` refuses other names).
- **Title row** of a sheet: `PowerDirector Android <Feature> Standard Functional Test` (across B–D).
- **Look-alike folders:** `ai_video_upscaler` is AI Video Upscaler, not Video Enhance (KP-138). A converted
  feature's `feature` is the AT repo's own folder name when it has one.
- **Suite and results:** `product.json` › `at` (Jenkins `PDR_Android_SFT`, ReportPortal project pdra); reading
  them is the Dashboard's job, not this skill's.

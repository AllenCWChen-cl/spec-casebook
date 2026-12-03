# Run plan — Cinematic Reel Creator (Recommendation page) Android, MUI phase (2026-11-30)

Table: approved v5 (`library/pdr/cinematic-reel-recommendation/android/cases.csv`, 99 rows, 1 MUI), phase `MUI` of
`drafts/20261126-111221/phases.json` (REQ-017: the user asked "run the mui cases on the cinematic reel and recent
task"). Run folder: `runs/2026-11-30-mui/`. MUI is its own phase, never part of a full run
(`.claude/skills/spec-agent-v2/references/mui.md`). Truncation per language is walked by the table's Language rows in
full runs, so this phase is the APK read alone. Nothing is filed: filing waits for the user.

Rules: `.claude/skills/spec-agent-v2/SKILL.md`, `references/run.md`, `references/run-android.md`, `references/mui.md`;
AGENTS.md team preferences.

## Setup
- No phone. Build: 16.9.0 (2611251), the build installed on the Samsung SM-A5360 (R5CTB22S05Y) on 2026-11-30; APK in
  `~/.spec-agent-v2/android/apks/2611251/`. The table's TC-076 names build 2611231 for DRA262611P0290 (chip and sentence
  untranslated, Q-2): read 2611251 and say whether that is still so; cite P0290, never refile it.
- Languages: `library/pdr/product.json` › `mui` (26 tags, ENU base). No translation sheet: doubts in `mui-doubts.md`.

## Segments
| Segment | Cases | Status |
|---|---|---|
| MUI-apk | TC-076 | Done 2026-11-30: 1 Fail (P0290, P0320 cited), 6 doubts |

## Log
- 2026-11-30 MUI-apk (TC-076, APK 2611251, no phone): Fail — chip and sentence still English in all 26 languages (DRA262611P0290, RDResolved, cited); TRK 「öneri」 still there (DRA262611P0320, cited); 6 translation doubts (mui-doubts.md). Phase wrap-up: report.md, Q-2 note updated, eBug batch ebugs/2026-11-30-mui (0 entries, review page built). Nothing filed.
- 2026-11-30 Translation doubts captured on the SM-A5360 (2611251, cltqauiap2; language per capture by `launch --lang`, put back to English): TD-1 – TD-5 shown (`runs/2026-11-30-mui/screenshots/TD-*`, English base `ENU-base-*`); PLK 「Kreator filmowych rolek」 is the tutorial sheet's title, 「Filmowe rolki」 the Launcher, AI Magic card and Recent title. eBug drafts `ebugs/2026-11-30-mui-translations/` (ISS-CRA-08 – 12, one PC-Doc entry per language: KOR, ITA, JPN, MAY, PLK), frames red-boxed, format check 0 errors, no same-OS duplicate, review page built. TD-6 DEU left for the user. Nothing filed.
- 2026-11-30 eBugs (translations, REQ-018): DRA262611P0398 – P0402 filed on TR261125-0064 (ebugs/2026-11-30-mui-translations/).

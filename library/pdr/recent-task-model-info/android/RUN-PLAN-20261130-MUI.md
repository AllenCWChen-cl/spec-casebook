# Run plan — Recent Task Model Info Android, MUI phase (2026-11-30)

Table: approved v3 (`library/pdr/recent-task-model-info/android/cases.csv`, 155 rows, 27 MUI), phase `MUI` of
`drafts/20261126-111212/phases.json` (added 2026-11-30 for this run, REQ-007: the user asked "run the mui cases on the
cinematic reel and recent task"). Run folder: `runs/2026-11-30-mui/`. MUI is its own phase, never part of a full run
(`.claude/skills/spec-agent-v2/references/mui.md`). Nothing is filed: filing waits for the user.

Rules: `.claude/skills/spec-agent-v2/SKILL.md`, `references/run.md`, `references/run-android.md`, `references/mui.md`;
AGENTS.md team preferences; `fixtures.md`. Orchestrator: the chat the user started the run in; every segment is a
subagent; no questions between segments. Model for the walks: the AIGC Watermark MUI run
(`library/pdr/aigc-watermark/android/runs/2026-11-25-mui/`, its `recipes/mui-walk.steps`).

## Setup
- Phone: **Samsung SM-A5360, adb serial R5CTB22S05Y** (the only phone on USB on 2026-11-30; fixtures.md names the
  Sony XQ-BT52, which R1 used). Pin the serial in the run folder's `.serial`.
- Build: installed 16.9.0 (2611251), TR261125-0064. APK for TC-047: `~/.spec-agent-v2/android/apks/2611251/`.
- Account: the Samsung's Google account by the app's account button (cltqauiap2@gmail.com; never a password). R1's
  tasks are on acda.test7 (Sony), so they are not on this account. The first phone segment checks My Artwork: the
  walk needs, on this account, a finished Image to Video task with a model tag, a finished Text to Video task with a
  model tag, a template task, a Cinematic Reel Creator task and a Text to Image task. Any that is missing is generated
  once before the first walk, by the cheapest model (R1: Vidu Q2 15, Wan 2.7 40, Text to Image 3), and its credits
  recorded (AGENTS.md › Credits). A kind that cannot be made (no template, no credits) leaves those walk steps not
  walked, named in each result.
- Languages: `library/pdr/product.json` › `mui` (26 tags, ENU base). No translation sheet: translations judged by the
  run, doubts in `mui-doubts.md` (TD-n), not fails.
- The walk never taps 「Delete」 and never ticks 「Don't show again」. Each language ends with `locale reset`.
- Phone settings changed (language, font) are restored and recorded.

## Segments
| Segment | Cases | Status |
|---|---|---|
| MUI-apk | TC-047 | Done: Pass (TD-1 – TD-18) |
| MUI-CHT-KOR | TC-048 – TC-052 | Done: 5 Pass (TD-19 – TD-21 new) |
| MUI-DEU-PTB | TC-053 – TC-057 | Done: 5 Pass (TD-22 – TD-24 new) |
| MUI-NLD-ESM | TC-058 – TC-063 | Done: 6 Pass (TD-25 – TD-28 new) |
| MUI-ARA-HEB | TC-064 – TC-069 | Done: 3 Pass, 3 Fail question (ARA, FAR, HEB re-recorded: RTL not mirrored, O-10); TD-29 – TD-33 |
| MUI-SVE-UKR | TC-070 – TC-073 | Done: 4 Pass (TD-34 – TD-38 new; O-12, O-13). Phase wrap-up done |

## Log
- 2026-11-30 MUI-apk: TC-047 Pass from the APK of 2611251 (no phone): 14 feature strings × 26 languages, none missing, English or with placeholder differences; 20 short-label resources read for the walks. Doubts TD-1 – TD-18 in `runs/2026-11-30-mui/mui-doubts.md` (one feature name, two translations: TD-1 – TD-3; HIN Deselect All resource cut off mid-word: TD-11, a fail if the walk shows it). Next: MUI-CHT-KOR.
- 2026-11-30 MUI-CHT-KOR: TC-048 – TC-052 Pass on the SM-A5360 (2611251, Stage, cltqauiap2 Free): nothing truncated, clipped or overlapping in CHT, CHS, JPN, ESP, KOR; cards as tall as in English, tags whole. The account held no tasks, so the walk's five were made first by the cheapest choice that fits the row (I2V Gemini Omni Flash 1.1 ◆25 for the longest tag, I2V template Breakthrough ◆25, Cinematic Reel Micro Cinema ◆48, T2V Wan 2.7 720p ◆25, Text to Image ◆3): 126 credits, 29068 → 28942. Steps 5–6 not walkable (no Select All, KF-004); processing / failed / flagged cards not reached. Doubts TD-1, TD-4, TD-17 seen on the phone; new TD-19 – TD-21. Observations O-1 – O-5 (`runs/2026-11-30-mui/observations.md`). Recipes: `recipes/mui-myartwork.steps <ID> <code>` (prints the row order, which differs per language) then `recipes/mui-walk.steps <ID> <I2V y> <T2V y> <CRC y> <TTI y>` (580 / 1029 / 1478 / 1900 by place). Logs `logs/MUI-CHT-KOR-20261130-101413`. Next: MUI-DEU-PTB.
- 2026-11-30 MUI-DEU-PTB: TC-053 – TC-057 Pass on the SM-A5360 (2611251, Stage, cltqauiap2 Free; nothing generated, 28942 credits): nothing truncated, clipped or overlapping in DEU, FRA, ITA, RUS, PTB; ITA 「Creatore di Reel Cinematografiche」 (longest) on one line; RUS 「Просмотреть」 shortens the I2V tag to 「Gemini Omni Flas…」, clear of the button as R-014 allows (O-6). The I2V Model row loads ~30 s late after a language launch (O-7): RUS and PTB pickers read after a reopen; `mui-walk.steps` now waits for 「Kling 4.0」. Doubts seen: TD-5, TD-6, TD-7 (also the Text to Image notice), TD-16, TD-17; TD-20 extended to FRA, RUS, PTB; new TD-22 – TD-24 (FRA/ITA AI Magic tab, ITA name family, ITA gender). Status showed two Appium servers (4724, 4725), left alone. Logs `logs/MUI-DEU-PTB-20261130-102944` (sliced by case). Next: MUI-NLD-ESM.
- 2026-11-30 MUI-NLD-ESM: TC-058 – TC-063 Pass on the SM-A5360 (2611251, Stage, cltqauiap2 Free; nothing generated, 28942 credits): nothing truncated, clipped or overlapping in NLD, IND, THA, MAY, HIN, ESM; THA and HIN glyphs whole on the screenshots; THA 「เครื่องสร้างรีลสไตล์ภาพยนตร์」 one line. TD-11 (HIN Deselect All cut in the resource) not reachable: no Select All on the video Recent pages nor in the Text to Image selection mode; stays a doubt. Doubts seen: TD-8 HIN, TD-10 ESM (tú notice shown), TD-17 NLD (tab 「Mijn Ontwerp」), TD-20 extended to ESM; new TD-25 – TD-28 (NLD title case, THA Pixverse description typos, THA name family, ESM Regenera). Observations O-8 (THA line break inside ผลงาน), O-9 (recipe now taps the AI Magic I2V card image at 290,700). Model row loaded at once (O-7 not repeated). Logs `logs/MUI-NLD-ESM-20261130-104810` (sliced by case). Next: MUI-ARA-HEB.
- 2026-11-30 MUI-ARA-HEB: TC-064 – TC-069 Pass on the SM-A5360 (2611251, Stage, cltqauiap2 Free; nothing generated, 28942 credits): nothing of this feature truncated, clipped or overlapping in ARA, VIT, PLK, TRK, FAR, HEB; Arabic, Persian, Hebrew and Vietnamese glyphs whole on the screenshots; TRK 「Sinematik Reel Oluşturucu」 one line. RTL: text right to left and titles right-aligned, but the layout is not mirrored in ARA / FAR / HEB (O-10, as AIGC Watermark's O-8; row expectation 8 left to the user). O-11: PLK result page 「Wygeneruj ponownie」 cut at its button's bottom edge (other feature's control, worth filing). Doubts seen: TD-2 TRK (row Metinden Video Oluştur / title Metinden Videoya), TD-3 PLK (Filmowe rolki on row and title), TD-16 PLK / TRK, TD-17 VIT; TD-20 extended to ARA; new TD-29 – TD-33 (ARA, VIT ×2, PLK, HEB). Model row loaded at once. Logs `logs/MUI-ARA-HEB-20261130-110339` (sliced by case, no crash). Next: MUI-SVE-UKR.
- 2026-11-30 MUI-SVE-UKR: TC-070 – TC-073 Pass on the SM-A5360 (2611251, Stage, cltqauiap2 Free; nothing generated, 28942 credits): nothing of this feature truncated, clipped or overlapping in SVE, DAN, NOR, UKR. Result page (other feature): UKR 「Перегенерувати」 breaks mid-word (O-13), SVE / NOR labels fill their buttons (O-12). Model row 44 s after the first launch (O-7 again). Doubts TD-6 confirmed in all four; new TD-34 – TD-38. Logs `logs/MUI-SVE-UKR-20261130-111648` (sliced, no crash).
- 2026-11-30 Verdict correction (orchestrator): TC-064, TC-068, TC-069 re-recorded Fail `question` (Expected 8, RTL mirroring, fails: O-10). Final tally 24 Pass, 3 Fail.
- 2026-11-30 Phase wrap-up: `runs/2026-11-30-mui/report.md`; eBug drafts `ebugs/2026-11-30-mui/` (3 entries: ISS-RTM-10 PM `[AIAgent][UX]` RTL layout, ISS-RTM-11 `[AIAgent][PLK]` and ISS-RTM-12 `[AIAgent][UKR]` Regenerate on the result page, RD; 38 translation doubts), format check 0 errors, no same-OS duplicate, review page `20261130_eBug_review_Recent-Task-Model-Info-MUI_16.9.0.html`. Q-4 determined (TC-056). Knowledge processed (KP-146 – KP-154, KF-005, KF-009). Wall 1 h 37 m, idle 0. Nothing filed: filing waits for the user.
- 2026-11-30 eBugs filed (user: 「Yes, file them」, after red boxes were added to every frame): DRA262611P0377 (ISS-RTM-10, PM, RTL layout), P0378 (ISS-RTM-11, PLK truncation), P0379 (ISS-RTM-12, UKR mid-word) on TR261125-0064 as ETHAN_HSU over the API, 7 boxed frames, read back; OS Language left for the web edit form. Translation doubts TD-1 – TD-38 undecided.
- 2026-11-30 eBugs (translations, REQ-008): 18 PC-Doc bugs, one per language, filed DRA262611P0380 – P0397 on TR261125-0064 (ebugs/2026-11-30-mui-translations/); doubts with no capture or a possible brand form stay for the user.

# Cinematic Reel Creator (Recommendation page) Android — MUI phase report (table v5, TC-076)
- Build 16.9.0 (2611251), read from the APK in `~/.spec-agent-v2/android/apks/2611251/` (no phone, no account, no credits).
  Table v5, draft 20261126-111221, phase MUI (REQ-017). 2026-11-30. Nothing filed, commented or committed.

## Final tally
**0 Pass, 1 Fail (TC-076, defect, both findings on existing Android tickets), 0 Blocked, 0 Not run.**

| Segment | Rows | Pass | Fail | Notes |
|---|---|---|---|---|
| MUI-apk (APK strings, no phone) | TC-076 | 0 | 1 | chip and sentence untranslated (P0290); TRK 「öneri」 (P0320); TD-1 – TD-6 |

`mui-strings.ts`: 8 strings × 26 languages, 52 missing (the chip `cine_story_view_photo_tips` and the sentence
`cine_story_photo_tips_description`, every language), 0 identical to English, 0 placeholder differences. The sheet's
headings 「Recommendation」 / 「Avoid」 (`ai_scene_*`, identical to `ai_video_anime_*`) and button 「Got it」
(`tooltips_dialog_btn_got_it`, the one seen on screen: JPN 「OK」) are translated in all 26 languages.

## Fail details (cited, not drafted)
| Row | Finding | eBug |
|---|---|---|
| TC-076 | The chip 「View photo tips」 and the sentence 「For best results with the %1$s template, follow this advice:」 are English in all 26 languages of 2611251 | DRA262611P0290 (RDResolved, PC-Doc; RD's resolve note lists translations for all languages, not yet in 2611251: verify on the next build) |
| TC-076 | TRK first heading 「öneri」 starts lower case | DRA262611P0320 (RDResolved, PC-Doc; still so in 2611251) |

## Translation doubts (`mui-doubts.md`, your call on the review page)
6: TD-1 KOR 「알았음」 on 「Got it」; TD-2 ITA 「Fatto」 on 「Got it」 (both = AIGC Watermark TD-5 / TD-8, no decision yet);
TD-3 JPN 「NG」 beside 「推奨」; TD-4 MAY 「Syor」; TD-5 PLK menu 「Filmowe rolki」 vs title 「Kreator filmowych rolek」;
TD-6 DEU 「Reel Creator」 (English, 「Cinematic」 dropped).

## Open questions
TC-076 touches only **Q-2** (chip and sentence translation): filed, DRA262611P0290; still untranslated on 2611251, note
added in `question-status.json`. Every other question (Q-1, Q-3 – Q-5, Q-8 – Q-10) is outside this phase and keeps its
status; none is open. No question was opened by this run.

## Coverage
No coverage page: the APK row presses no control.

## Knowledge
No observation names a knowledge entry and nothing was parked by this run; the one open product inbox item (I-003,
AIGC Watermark C2PA, pending PM ruling Q-13) is another feature's, so no knowledge subagent was started.

## Time and tokens
- `run-log.ts time`: one recorded case, wall about 0 m between init and record (the APK read and judging took a few
  minutes of agent time).
- Tokens: not summed (`token-usage.ts` found no messages in the run's spans for this subagent's transcript).

## eBugs
`ebugs/2026-11-30-mui/`: 0 entries, 2 cited (dedupe.txt), 6 doubts; review page
`20261130_eBug_review_Cinematic-Reel-Recommendation-MUI_16.9.0.html` (TR261125-0064 prefilled, confirm).

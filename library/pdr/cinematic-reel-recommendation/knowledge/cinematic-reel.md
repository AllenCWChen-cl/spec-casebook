# Cinematic Reel Creator

## KF-004 Template descriptions follow the CMS string table, full stop included
- kind: decision · platform: both · use: analysis, run, ebug · tags: mui, cms, description, punctuation, language
- source: PM SAM_CHANG cancelling DRA262611P0316 on 2026-11-26 (「Follow CMS string table」), read at the Android R4 wrap-up 2026-12-01 (inbox I-054)

A template description is right when it matches what the CMS string table serves, closing full stop included, even
where the Cinestory CMS sheet's text lacks it. The Language rows' expected descriptions follow the CMS (with the stop)
from the next draft; a full-stop difference is never a finding.

## KF-005 The task list has no 「Edit another one」 button
- kind: fact · platform: android · use: analysis, run, ebug · tags: task-list, design-check, button
- source: Cinematic Reel Recommendation Android design pass 2026-11-30, SM-A5360 (inbox I-038) · verified: 16.9.0 build 2611251 (2026-11-30)

Design 240:6516 draws a bottom 「Edit another one」 button on the task list; the Android app has none.

## KF-006 Task progress can go backwards while two reels run
- kind: quirk · platform: android · use: run, ebug · tags: task-list, progress, logs, timing
- source: Cinematic Reel Recommendation Android run 2026-12-01-r4-full O-1 (TC-083, TC-081; inbox I-056) · verified: 16.9.0 build 2611301 (2026-12-01)

With two Micro Cinema tasks running, one showed 「Processing… 50%」 / 「7 minutes left…」, then an empty bar and
「14 minutes left…」, and finished about two minutes after the other. The app polls each task twice and logs alternating
`applyEffect status: Applying 0` / `Applying 50` (ImageToVideoRepository). Run one reel at a time when a row reads the
progress.

## KF-007 Photo tips in other languages: what past bugs say to check
- kind: risk · platform: android · use: analysis, run · tags: mui, photo-tips, rtl, line-break, translation
- source: Cinematic Reel Recommendation Android run 2026-12-01-r4-full O-3, O-5 (R4-f; inbox I-056): DRA262611P0317, P0318, P0290 no longer reproduce · verified: 16.9.0 build 2611301 (2026-12-01)

Earlier builds put the photo tips headings away from their bars in Arabic, Persian and Hebrew (DRA262611P0317), broke
Danish 「Bevægelsesfornemmelse」 mid-word (P0318) and left the chip and the sheet's first sentence in English (P0290).
All three are fixed on 2611301 (on the SM-A5560, Android 17); keep those languages and the long Danish compound in
each MUI walk.

## KF-008 Template cards show 「Use」, not 「Import a Photo」, from 2612081
- kind: fact · platform: android · use: analysis, run · tags: templates, cta, reel-creator, strings
- source: TR261208-0047 verify on SM-A5360 Segment A (inbox I-106) · verified: 17.0.0 build 2612081 (2026-12-09)

On 17.0.0 every template card (1-photo ones such as Horror Movie and Micro Cinema, and the Photos & Videos ones) shows
the blue 「Use」 of the Reel Creator layout, then Add Media; 「Import a Photo」 (string `add_a_photo`) is now used only by
AI Art's import box.

# Cinematic Reel Recommendation (Android) — round R4 (full run, MUI aside) — report

Run folder `runs/2026-12-01-r4-full/` · plan `runs/RUN-PLAN-20261201-R4.md` · 2026-12-01 17:51 – 20:16 (UTC+8), six segments (R4-a – R4-f).
Build 16.9.0 (2611301, adb install) · Stage (yellow Launcher bar) · Samsung SM-A5560 (R5CXA1FBTFJ, Android 17, 1080 × 2340) ·
account qaapp.pdra@gmail.com (Free) · credits 249 → 29 (five Micro Cinema reels × 48; an unmatched +20 return, O-2).
The run moved from the Sony to the Samsung before any case was recorded (user, 2026-12-01).

## Tally (98 rows of phase R4)
| Result | Count | Cases |
|---|---|---|
| Pass | 77 | every row not listed below |
| Fail | 19 | `question` 11: TC-077 (Q-3), TC-078, TC-079 (Q-4), TC-082, TC-083, TC-087, TC-091, TC-095 (Q-10), TC-092, TC-096 (Q-8, Q-9), TC-063 (Filipino); `defect` 8: TC-025, TC-028, TC-030, TC-032, TC-040, TC-052, TC-062, TC-074 (closing full stop) |
| Blocked | 2 | TC-019 (observability: the app logs no CMS template data), TC-099 (test-data: 29 credits < 48; buying is the user's call) |

Per segment: R4-a template page and entries 23 / 10 / 2; R4-b Add Media 「?」 8 Pass; R4-c languages 1: 9 / 4; R4-d languages 2: 15 / 1;
R4-e languages 3: 11 / 1; R4-f languages 4 (Filipino, فارسی, עברית, Svenska, Dansk, Norsk bokmål, Українська): 11 / 3.

## What changed since R2 / E1
- The Add Media 「?」 opens each template's tips (DRA262611P0289 / Q-1, closed: fixed).
- The chip and the sheet's first sentence are translated in all 27 supported languages (DRA262611P0290 / Q-2, closed: fixed; O-3).
- Persian / Hebrew headings beside their bars (DRA262611P0317) and the Danish mid-word break (DRA262611P0318) no longer reproduce (O-5).

## Fail, with disposition
- **Closing full stop (TC-025, TC-028, TC-030, TC-032, TC-040, TC-052, TC-062, TC-074), `defect` as recorded.** Descriptions
  end with a full stop the Cinestory CMS sheet's string lacks. The ticket for it, DRA262611P0316, was cancelled by PM on
  2026-11-26 as a ruling (「Follow CMS string table」): not a finding, not refiled. The rows' expected strings should
  follow the ruling at the next draft (knowledge inbox I-054).
- **Filipino (TC-063, `question`; TC-062's English UI).** Captions Filipino, headings, button, sentence and chip English: the APK
  has no Filipino app strings (「tl」 240 library strings, fil not in localeConfig). DRA262611P0319 is QA Propose Won't Fix
  (「We don't support Filipino now.」): not refiled; TC-062 / TC-063 should leave the table (I-055).
- **Q-3 (TC-077).** Dim tap and swipe down close the sheet: ruled intended (REQ-011); row expectation at the next draft.
- **Q-4 (TC-078, TC-079).** Offline the page and sheets show from the phone's data: DRA262611P0321 (open), cited.
- **Q-10 (TC-082, TC-083, TC-087, TC-091, TC-095).** Back during / after a generation: DRA262611P0359 (open), cited.
- **Q-8 / Q-9 (TC-092, TC-096).** Cinematic Reel Creator is a first-layer button, not under 「Effects」: its ticket
  DRA262611P0341 was cancelled for its AI Remove part only → drafted again as ISS-CRA-08 (PM).

## Open questions (`android/question-status.json`)
| Q | Outcome |
|---|---|
| Q-1 | filed DRA262611P0289 (Close); R4-b: fixed on 2611301 |
| Q-2 | filed DRA262611P0290 (Close); R4: fixed in all 27 supported languages |
| Q-3 | determined (user ruling 2026-11-26) |
| Q-4 | filed DRA262611P0321 |
| Q-5 | determined (R1) |
| Q-8 | filed: drafted ISS-CRA-08 (this batch, not yet filed; P0341 cancelled) |
| Q-9 | filed: drafted ISS-CRA-08 (merged with Q-8) |
| Q-10 | filed DRA262611P0359 |

None open. Rows to change at the next draft: the eight full-stop rows (ruling), TC-062 / TC-063 (Filipino out), TC-077 (Q-3),
TC-092 – TC-099 「Effects」 wording unless PM moves the button.

## eBug drafts
`android/ebugs/2026-12-01-r4/20261201_eBug_drafts_Cinematic-Reel-Recommendation-R4_16.9.0.md`: 2 entries —
ISS-CRA-08 (`[AIAgent][UX]`, PM, Q-8/Q-9) and ISS-CRA-09 (`[AIAgent]` Functional, RD: task progress and time left go
backwards, O-1, with a log excerpt). Format check 0 errors; red boxes drawn (`boxes.json`); `verify_ebug_drafts.py`
flags only the toolbar sheet's Google Sheets Spec Link (it accepts Figma URLs only; the same link went through on E1).
Dedupe (Android pool, 105 「Cinematic Reel Creator」 candidates + toolbar / progress searches): no same-OS duplicate
(`dedupe.txt`). Review page `20261201_eBug_review_Cinematic-Reel-Recommendation-R4_16.9.0.html` (not opened). No TR is
named for build 2611301: confirm one before filing. Nothing filed, nothing commented on.

## Observations (`observations.md`)
O-1 progress backwards (→ ISS-CRA-09) · O-2 unmatched +20 credit return (not raised) · O-3 chip/sentence translated
everywhere · O-4 forced es-419 shows España CMS texts (not a user path) · O-5 P0317 / P0318 no longer reproduce.

## Time, tokens, coverage
- `run-log.ts time`: wall 2h 29m, test time 2h 29m, idle 0 (R4-a 1h 12m, R4-b 7m, R4-c 19m, R4-d 19m, R4-e 15m, R4-f 17m).
- Tokens (`token-usage.ts --since 2026-12-01T09:45:32Z`, the orchestrator session and its segment subagents, including the
  stopped Sony start): 578 messages, Opus 5.5, input 1,252, cache write 1.63 M, cache read 114.2 M, output 266 k.
  Usage-card percentages are the orchestrator's (`usage-log.ts`).
- Coverage page: not built — `coverage-page.ts` stops because `specs/2026-11-25/extracted/inventory.json` is missing
  (sheets-only spec set, as in R2 and E1).

## Phone state at the end
App in English (per-app locale en-US; system zh-Hant-TW), Launcher Home, Stage, Wi-Fi on, no debug toggles. Fixtures kept:
sailboat photo (Add Media › All, 2nd tile), project 「Project 12-01(2)」 (bicycle main, pink-bottle overlay). Logs R4-a – R4-f
pulled and sliced (git-ignored). Knowledge inbox I-054 – I-056 parked.

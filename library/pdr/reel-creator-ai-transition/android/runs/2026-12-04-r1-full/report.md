# Reel Creator — AI Transition templates (Android) — round R1 (first full run, MUI aside) — report

Table: approved v1 (`android/cases.csv`, 135 rows), phase `R1` of `drafts/20261204-153133/phases.json` (108 rows in four
segments R1-a … R1-d). Build 17.0.0 (2612041), TR261204-0027, Stage server (yellow bar at every segment start).
R1-a ran on the Samsung A53 SM-A5360 (adb R5CTB22S05Y, account cltqauiap2, Pro) on 2026-12-04 16:50 → 17:40; the A53
could not be signed in again after its resets, so R1-b … R1-d ran on the Samsung A55 SM-A5560 (adb R5CXA1FBTFJ,
account qaapp.pdra@gmail.com, PDRA) on 2026-12-07 08:46 → 12:10 (user, 2026-12-07). Nothing filed.

## Tally (108 rows of phase R1)

| Result | Rows | Disposition |
|---|---|---|
| Pass | 69 | |
| Fail | 29 | 21 defect, 8 question (TC-017, TC-034, TC-038, TC-043, TC-045, TC-047, TC-089, TC-092) |
| Blocked | 10 | 4 defect (TC-020, TC-021, TC-125 behind TC-019; TC-054 behind the TC-052 gate), 6 test-data (TC-048, TC-131, TC-053, TC-055, TC-057 no Aspect Ratio template on Stage; TC-066 no moderation fixture) |
| Not run | 0 | |

Per segment (Pass / Fail / Blocked): R1-a 22 / 4 / 3 (A53) · R1-b 17 / 12 / 3 · R1-c 20 / 9 / 5 · R1-d 9 / 4 / 0.

**Gate (TC-052):** every 「Photos & Videos」 (CreativeReel) template, Paper Play included, fails at Generate with 「An error
has occurred」: `checkFeatureCredit → getCreditSystemFeatureListByFeature … JsonSyntaxException`, no task, nothing
charged (open ticket DRA262612P0080). Micro Cinema (◆48), Snap & Sway (◆54) and Travel Recap (◆90) generate, so the
generation, Recent Task, result and other-entry rows ran on those stand-ins and say so; only Language / 16:9 rows stay
Blocked. Stage has no 「2-10 Photos」 template; range rows used Snap & Sway (6 Photos), Travel Recap (3 Photos) and Paper
Play (10–40 files).

## Fail, with disposition

| Case | Disposition | What |
|---|---|---|
| TC-001, TC-082 | defect | Launcher tile and AI Creation card still 「Cinematic Reel Creator」, no NEW (DRA262612P0081) |
| TC-013 | defect | Black page for 0.2–0.3 s before the preview cover (ISS-RCAT-03) |
| TC-019 | defect | Cut description shows 「…」 but no 「More」 (DRA262612P0082) |
| TC-025, TC-027, TC-037 | defect | Add Media: 「All ▾」 + gettyimages / iStock / Premium instead of Recents / My Cloud (DRA262612P0084, P0085) |
| TC-027, TC-033 | defect | No panel / counter / Next at 0 picks (DRA262612P0083) |
| TC-028, TC-029 | defect | Panel reads 「N clips selected」, not 「Select … photos (n/max)」 (ISS-RCAT-01) |
| TC-044 | defect | ＋ cell removed at the maximum instead of faded (DRA262612P0086) |
| TC-052 | defect | Generate on 「Photos & Videos」 templates: 「An error has occurred」 (DRA262612P0080) |
| TC-056 | defect | New task card shows 「Retry」 ~1 s before 「Processing…」 (ISS-RCAT-04) |
| TC-062 | defect | Micro Cinema countdown stood still ~9.5 min (ISS-RCAT-05) |
| TC-063 | defect | Leaving Recent Task during upload stops the task until it is reopened (ISS-RCAT-06) |
| TC-065 | defect | Offline the card never shows 「Retry」 and doesn't update after reconnecting (ISS-RCAT-07) |
| TC-072, TC-076 | defect | 「Share to」: YouTube / TikTok / Facebook / More; no Shorts (DRA262611P0422), no IG Reels / Instagram (ISS-RCAT-08) |
| TC-075 | defect | Back from Add Text / Edit Music skips the result page (ISS-RCAT-09) |
| TC-079 | defect | Send Feedback attaches no screenshot (ISS-RCAT-10) |
| TC-091 | defect | First Photo-toolbar generation `applyEffect status: Error null` shown as 「Try Different Content」, refunded; retry generated (ISS-RCAT-11) |
| TC-017 | question | A fast timeline drag holds one frame ~2.7 s (Q-7, ISS-RCAT-02 to PM) |
| TC-034 | question | No 「Unsupported File Format」 mask; refuse dialog after the tap (Q-11, DRA262612P0089) |
| TC-038, TC-045 | question | No settings card on photo templates (Q-16 determined: Design layout) |
| TC-043 | question | The last photo can be deleted (Q-14 determined: Design behaviour) |
| TC-047 | question | Language names in their own wording (Q-17 determined) |
| TC-089, TC-092 | question | Reel Creator first-layer on the Photo / PIP Photo toolbars, not under Effects (Q-21, DRA262612P0088) |

## Open questions (`android/question-status.json`)

23 questions: 17 determined, 5 filed, 1 not reached.

- Filed: Q-7 (DRA262612P0091, ISS-RCAT-02 to PM), Q-10 (DRA262612P0084 / P0085), Q-11 (DRA262612P0089), Q-19
  (DRA262612P0087), Q-21 (DRA262612P0088).
- Not reached: Q-22, a Figma Guideline reading question for the design check.
- Determined: Q-1 – Q-6, Q-8, Q-9, Q-12 – Q-18, Q-20, Q-23 (notes in the file).

## eBug drafts

`android/ebugs/2026-12-07-r1/20261207_eBug_drafts_Reel-Creator-AI-Transition-R1_17.0.0.md`, review page
`20261207_eBug_review_Reel-Creator-AI-Transition-R1_17.0.0.html` (built by `ebug-review.ts`, not opened; format check 0
errors). Red boxes on 15 frames. Nine findings match open same-OS tickets and are kept only in `dedupe.txt`
(DRA262612P0080 – P0089, DRA262611P0422). TR261204-0027, build 2612041: all 11 filed 2026-12-07 by ETHAN_HSU over the API, DRA262612P0090 – P0100
(`filed_bugcodes.md`; reviewer raised ISS-RCAT-02 and 03 to S3 and ISS-RCAT-05 to S2).

| ISS | BugCode | Owner | Class / Sev | Short |
|---|---|---|---|---|
| ISS-RCAT-01 | DRA262612P0090 | RD | UI S3 | Add Media panel 「N clips selected」, no (n/max) |
| ISS-RCAT-02 | DRA262612P0091 | PM | UX S3 | Fast timeline drag holds one frame (Q-7) |
| ISS-RCAT-03 | DRA262612P0092 | RD | UI S3 | Black page before the preview cover |
| ISS-RCAT-04 | DRA262612P0093 | RD | UI S3 | New card shows 「Retry」 before 「Processing…」 |
| ISS-RCAT-05 | DRA262612P0094 | RD | Functional S2 | Progress stands still ~9.5 min |
| ISS-RCAT-06 | DRA262612P0095 | RD | Functional S2 | Leaving Recent Task stops the upload |
| ISS-RCAT-07 | DRA262612P0096 | RD | Functional S2 | Offline: no 「Retry」, no update after reconnect |
| ISS-RCAT-08 | DRA262612P0097 | RD | UI S3 | 「Share to」 has no IG Reels / Instagram |
| ISS-RCAT-09 | DRA262612P0098 | RD | Functional S3 | Back from Add Text / Edit Music skips the result |
| ISS-RCAT-10 | DRA262612P0099 | RD | Functional S3 | Send Feedback attaches no screenshot |
| ISS-RCAT-11 | DRA262612P0100 | RD | Functional S3 | 「Error null」 generation shown as a content violation |

## Observations (`observations.md`)

O-1 – O-10: CMS-dependent Launcher grid, Stage template survey, mute kept per template, stock tabs by app language,
refuse dialog for unusable photos, Back from a 1-photo preview, Pro test subscription lapsed (twice: O-7, O-9; Free
short of credits opens the Pro paywall, for PM with TC-059), only 「Photos & Videos」 templates fail Generate (O-8), and
an Image To Video −25 at 11:34 from another device on the shared account (O-10). None drafted.

## Credits

Bought on Google Play test sheets (REQ-003): Pro monthly test subscription (+100), the 50, 200 and 500 packs. Charges
once per generation (−48, −54 ×6, −90s), TC-091 refunded +90, no double charge. Balance at the end: 185.
TC-080: five Snap & Sway generations averaged 4:07 Generate → done (under 5 min, release-signed build).

## Time, tokens, coverage

- Test time 3 h 56 m (R1-a 50 m on 2026-12-04; R1-b … R1-d and the wrap-up on 2026-12-07 08:46 → 12:10).
- Tokens (`tokens.jsonl`, segments): about 246.6 M processed, 243.9 M of them cache read, 460 k output.
- Usage (`runs/usage.jsonl`, seat 6.25): weekly 86 % → 88 % on 2026-12-04 (R1-a); after the weekly reset 0 % → 5 % on
  2026-12-07; 5-hour window 2 % → 25 %.
- Coverage page: controls 70 pressed / 65 n/a / 4 blocked; arrows 50 walked / 6 n/a / 2 blocked.
- `blocked-reasons.json` written. Knowledge parked: I-063 – I-066.

## Phone state at the end

A55 R5CXA1FBTFJ, PDRA, Stage, Pro test subscription lapsed again (O-9), credits 185. A few editor projects from Full
Edit, Add Text, Edit Music and the editor entries are left on the Project tab. The A53 R5CTB22S05Y is signed out of
the app after R1-a's resets.

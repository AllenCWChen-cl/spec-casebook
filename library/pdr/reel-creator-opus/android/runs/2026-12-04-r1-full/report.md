# Reel Creator — Opus5.5 templates (Android) — round R1 (first full run, MUI aside) — report

Table: approved v1 (`android/cases.csv`, 139 rows), phase `R1` of `drafts/20261204-153133/phases.json` (112 rows in six
segments R1-a … R1-f). Build 17.0.0 (2612041), TR261204-0027, Samsung SM-A5560 (adb R5CXA1FBTFJ, Android 17), Stage
server (yellow bar at every segment start), account qaapp.pdra@gmail.com (PDRA, Pro), app language per-app en-US
(system zh-Hant-TW). 2026-12-04 16:31 → 19:09. Nothing filed.

## Tally (112 rows of phase R1)

| Result | Rows | Disposition |
|---|---|---|
| Pass | 52 | |
| Fail | 18 | 12 defect, 6 question |
| Blocked | 42 | 35 defect (behind Generate, TC-018), 7 test-data (TC-039, TC-043, TC-052, TC-053, TC-054, TC-135 CMS data; TC-071 policy) |
| Not run | 0 | |

Per segment (Pass / Fail / Blocked): R1-a 23 / 2 / 3 · R1-b 16 / 4 / 1 · R1-c 8 / 4 / 5 · R1-d 0 / 1 / 27 · R1-e 5 / 7 / 1 · R1-f 0 / 0 / 5.

**R1-f (19:06–19:09):** TC-084 one Generate to confirm at 19:08:14 (Paper Play, 4 clips + 6 photos, 「Generate ◆70」 at
89) → 「An error has occurred」, `checkFeatureCredit … JsonSyntaxException` at 19:08:15.486, no task, nothing charged:
Blocked (defect, gate generate). TC-064 / TC-066 / TC-136: balance 89 ≥ ◆70, not spent down while Generate is broken:
Blocked (defect) with the balance. TC-065 upstream, nothing bought.

**Blocker:** Generate fails on every tap from every entry (TC-055; gate `generate` failed in R1-d). Retest queue:
`run-log.ts … retest` (generation, Recent Task, completion notice, result page, Send Feedback, performance, too few
credits and purchase rows).

## Fail, with disposition

| Case | Disposition | What |
|---|---|---|
| TC-055, TC-057, TC-088, TC-092, TC-095, TC-098 | defect | 「Generate ◆70」 → 「An error has occurred」, no task, no charge; `checkFeatureCredit … getCreditSystemFeatureListByFeature … JsonSyntaxException Expected BEGIN_OBJECT but was STRING` before every toast (Launcher, AI Magic, Global AI Magic, Photo, PIP Photo) |
| TC-001, TC-086 | defect | Launcher shortcut and AI Magic card still 「Cinematic Reel Creator」, no NEW badge. Checked: the APK's own string is already 「Reel Creator」 and it holds no 「Cinematic Reel Creator」, so the name comes from the CMS (drafted to PM) |
| TC-018 | defect | A two-line cut description shows 「…」 with no 「More」 |
| TC-024 | defect | Add Media: no panel / counter / Next at 0 picks; album dropdown instead of Recents / My Cloud; gettyimages / Premium on the Video and Photo tabs |
| TC-042 | defect | No My Cloud source |
| TC-048 | defect | At 40/40 the ＋ cell disappears instead of fading with the toast |
| TC-025, TC-029, TC-046, TC-047 | question | 10-file minimum (toast 「At least 10 files are required.」) against the PM board's 1 (Q-19) |
| TC-093, TC-096 | question | Reel Creator is a first-layer button on the Photo / PIP Photo toolbars, not under Effects (Q-21) |

## Open questions (`android/question-status.json`)

28 questions: 20 determined, 4 filed (drafted to PM, not filed yet), 4 not reached.

| Q | Outcome |
|---|---|
| Q-1 | Determined: Demo at the first entry only, per app data (TC-001, TC-003, TC-004, TC-126) |
| Q-2 | Determined: no label rows (TC-002) |
| Q-3 | Determined: Design strings 「Photos & Videos」, 「Use」, no card labels |
| Q-4 | Determined: six themes; 20 photos & videos templates, all 40 / 05:00, minimum 10, ◆70 |
| Q-5 | Determined: cached shelf offline, pill 「--」 until relaunch |
| Q-6 | Not reached: credit page ‹, Recent Task 「Select」 / home icon, result page ‹ (Generate fails); the reached controls hold |
| Q-7 | Determined: stays at both ends; no visible drag lag |
| Q-8 | Determined: Media Room numbers, one sequence, single digit 「1」 (Design draws 「01」: design check) |
| Q-9 | Determined: Design (dimmed Next with toast) |
| Q-10 | Filed: ISS-RCO-06 (stock on Video / Photo tabs) |
| Q-11 | Filed: ISS-RCO-10 (no file gets the mask) |
| Q-12 | Determined: ＋ cell, selection kept |
| Q-13 | Determined: Design below-minimum state, toast 「At least 10 files are required.」 |
| Q-14 | Determined: the last item can be deleted (Design) |
| Q-15 | Determined: selection not kept after ‹ / Back |
| Q-16 | Determined: Design layout; no template offers Aspect Ratio (CMS) |
| Q-17 | Determined: 28 languages in their own wording |
| Q-18 | Not reached: ◆70 shown everywhere but nothing could be charged |
| Q-19 | Filed: ISS-RCO-08 (minimum 10 vs 1) |
| Q-20 | Determined: file total, no photo limit, faded long video with the total toast, Design wording |
| Q-21 | Filed: ISS-RCO-09 (placement); renaming and routing determined |
| Q-22 | Not reached: Figma Guideline pages, before the design check |
| Q-23 | Not reached: no reel generated |
| Q-24 | Determined: exactly 40 files and exactly 05:00 accepted |
| Q-25 | Determined: All / Video / Photo, All selected |
| Q-26 | Determined: either kind alone at 10 files reaches Generate |
| Q-27 | Determined: total counts real length cut to the second, tags round up (O-4) |
| Q-28 | Determined: ＋ opens, photos selectable, unfitting videos faded |

## eBug drafts

`android/ebugs/2026-12-04-r1/20261204_eBug_drafts_Reel-Creator-Opus-R1_17.0.0.md`, review page
`20261204_eBug_review_Reel-Creator-Opus-R1_17.0.0.html` (built by `ebug-review.ts`, not opened; format check 0 errors,
one warning: confirm S1). Red boxes on all 18 frames (`boxes.json`). Dedupe (PowerDirector Mobile for Android, whole
pool + manual searches): no duplicate, 0 open tickets on 17.0.0 (`dedupe.txt`). TR261204-0027, build 2612041: nothing filed.

| ISS | Owner | Class / Sev | Short |
|---|---|---|---|
| ISS-RCO-01 | RD | Functional S1 | Generate always shows 「An error has occurred」 and starts no reel (TC-055/057/088/092/095/098) |
| ISS-RCO-02 | PM | UI S3 | Launcher shortcut and AI Magic card still read 「Cinematic Reel Creator」 (CMS) |
| ISS-RCO-03 | RD | Functional S3 | Long description cut with 「…」 but no 「More」 |
| ISS-RCO-04 | RD | UI S3 | Add Media has no panel or counter until a file is picked |
| ISS-RCO-05 | RD | Functional S2 | No Recents / My Cloud source, only an album dropdown |
| ISS-RCO-06 | RD | Functional S3 | Video and Photo tabs show gettyimages / iStock and Premium (Q-10) |
| ISS-RCO-07 | RD | UI S3 | Preview page hides the ＋ cell at the file limit instead of fading it |
| ISS-RCO-08 | PM | UX S3 | Photos & videos templates need 10 files, the PM spec says 1 (Q-19) |
| ISS-RCO-09 | PM | UX S3 | Reel Creator on the first layer of the photo toolbars, not under Effects (Q-21); same question as the unfiled Cinematic Reel Recommendation ISS-CRA-08: file one |
| ISS-RCO-10 | PM | Functional S3 | Unsupported-file conditions undefined; 4K and very short clips accepted (Q-11) |

`verify_ebug_drafts.py` flags entry 9's Spec Link only because it is the toolbar Google Sheet (the verifier knows Figma
URLs only); the format check accepts it.

## Observations (`observations.md`)

O-1 (mute icon once wrong), O-2 (pill 「--」 after an offline launch), O-3 (black frame on the first-ever preview), O-4
(0.5-s clip tag vs total), O-5 (tabs reopen at the top), O-6 (preview ✕ target 31 × 26 px), O-7 (zh-Hant strings left
English, for MUI). None drafted (Not raised table of the drafts).

## Time, tokens, coverage

- Time (`run-log.ts time`): wall 2 h 38 m (16:31 → 19:09), test time 2 h 38 m, no idle gap; R1-a 38 m, R1-b 41 m,
  R1-c 39 m, R1-d 13 m, R1-e 21 m, R1-f 5 m.
- Tokens (`tokens.jsonl`, as far as the pages server has stamped it, last 09:34Z): 349 messages, input 712, cache write
  0.56 M, cache read 70.4 M, output 125 k. `token-usage.ts` found no transcript in the run window under this project's
  transcript folder; the Progress page has the live figure.
- Usage (`runs/usage.jsonl`, orchestrator readings): weekly 86 % at the start → 90 % at R1-f's start; 5-hour window 1 %
  at 19:05 after its reset. Seat 6.25.
- Coverage page (`coverage-page.ts … --runs 2026-12-04-r1-full`, local `android/coverage.html`): 139 controls, 0
  pressed / 79 not run / 60 n/a; 58 arrows, 0 walked / 49 not run / 9 n/a; notes 13 / 127. The 0 is a tool gap, not
  the run: Android runs log presses to `actions.jsonl` (1509 lines), and `coverage-page.ts` reads only `taps.jsonl`.

## Knowledge

Inbox item parked at the wrap-up: I-062 (the APK string check behind ISS-RCO-02). The domain-knowledge subagent's reply,
condensed to 10 lines:

> Processed all 6 inbox items and the R1 observations; `knowledge.ts --check` passes (193 entries), nothing committed.
> Filed, product: KP-183 Reel Creator rename · KP-184 check a tool's name in the APK before calling a tile name a bug ·
> KP-185 every 17.0.0 entry opens the Home, brings nothing in · KP-186 empty My Artwork · KP-187 long swipes on the
> SM-A5560 · KP-188 counting toasts in logcat.
> Filed, feature (new `reel-creator-opus/knowledge/`): KF-001 40 files / 05:00 · KF-002 10-file minimum (disputed, Q-19)
> · KF-003 no picks kept · KF-004 Language only · KF-005 70 credits · KF-006 grid moves after tab switch · KF-007 ✕ target.
> Corrected: KP-067 (offline 「--」; the JsonSyntaxException behind Generate is the TC-055 defect, not the quirk), KP-071,
> KP-110, KP-125, KP-012. Verified on 2612041: KP-003, 012, 067, 071, 110 (still disputed), 112, 164, 171, 173.
> Not filed: TC-024 defects (eBug drafts), O-1 / O-3 / O-4 / O-6 (reviewer), O-7 (MUI). Nothing promoted.
> The feature's run brief is ~61 KB against a ~20 KB guide: a later pass to merge entries would help.

## Phone state at the end

Launcher Home, nothing half-done, no Reel Creator task. Credits 89 (19:08), nothing bought or charged in R1-f. App
language per-app en-US; media volume 1/15; Wi-Fi and data on. Editor project 「Project 12-04」 left on the Project tab.
Appium: `status` reports four servers, two of them on port 4723 (pids 12145, 12148); the run uses 4724. Left alone, for
the user. Local run media: this is the feature's first run, so nothing older to prune.

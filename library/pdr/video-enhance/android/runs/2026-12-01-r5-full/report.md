# Video Enhance Android — R5 report (table v16, full run on a clean install)

- **Build:** PowerDirector Mobile for Android 16.9.0 (2611301), `CL_Deluxe.16.9.0.2611301_DRA261109-01_R10` (SR DRA261109-01), re-signed debuggable APK of the same dex (original MD5 14D66DF377B8DCB471DADE8EC7C22FB3 checked); fresh install at setup. **TR:** TR261130-0104 (template Generic v16.9).
- **Server:** Stage. **Phone:** Samsung SM-A5360, Android 15, USB, Wi-Fi 17F-QAAPP-2.4G. **Account:** cltqauiap2@gmail.com (Google button, no password), Pro test subscription.
- **Table:** Android v16, draft 20261126-170000, phases.json R5 (246 rows, 12 segments). **When:** 2026-12-01 17:53 → 2026-12-02 05:00 (UTC+8); wrap-up from 05:00. **Status:** nothing filed, nothing committed.

## Final tally

**147 Pass, 93 Fail, 6 Blocked, 0 Not run** (246 rows). Fail: 44 defect, 49 question. Blocked: 5 test-data (4 low balance, TC-268), 1 observability (TC-174, no server fault switch).

| Segment | Rows | Pass | Fail (defect / question) | Blocked | Wall |
|---|---|---|---|---|---|
| R5-a Entry points, Demo, Add Media | 25 | 15 | 10 (3 / 7) | 0 | 50 m |
| R5-i Free rows, Pro purchase | 5 | 5 | 0 | 0 | 26 m |
| R5-b Panel layout and trim | 30 | 17 | 13 (2 / 11) | 0 | 30 m |
| R5-c Defaults, chips, Mode limits | 28 | 26 | 2 (2 / 0) | 0 | 26 m |
| R5-d Price, eligibility, credit pack | 11 | 5 | 2 (1 / 1) | 4 | 10 m |
| R5-d2 Price grid | 36 | 36 | 0 | 0 | 21 m |
| R5-e Generating, cancel, background, notifications | 20 | 15 | 5 (2 / 3) | 0 | 50 m |
| R5-f Recent task, Result, failure | 23 | 15 | 6 (6 / 0) | 2 | 41 m |
| R5-g1 Standard combinations | 18 | 0 | 18 (17 / 1) | 0 | 1 h 27 m |
| R5-g2 Professional combinations | 18 | 0 | 18 (2 / 16) | 0 | 2 h 45 m |
| R5-h Timeline entry | 10 | 8 | 2 (0 / 2) | 0 | 1 h 07 m |
| R5-j Other entry points | 22 | 5 | 17 (9 / 8) | 0 | 1 h 29 m |

(TC-004 counts in R5-a and TC-261 / TC-262 in R5-c, though they ran in R5-i; R5-0 setup took 4 m.)

## Compared with R4 (2611251)

| R4 → R5 | Rows | Which |
|---|---|---|
| Fail → Pass | 3 | TC-011 (DRA262611P0086), TC-035 (P0338), TC-161 (P0099, Q-10) |
| Blocked → Pass | 4 | TC-170, TC-171, TC-173, TC-210 (a natural Error card, O-12) |
| Fail defect → Fail question | 4 | TC-100 (P0077 fixed; toast cut, ISS-VEA-63), TC-354 / TC-360 / TC-367 (Mode bubble fixed; no ⓘ, P0340) |
| Blocked → Fail | 1 | TC-352 (Demo page reachable again; Q-9 ruling) |
| Pass → Fail | 1 | TC-357 (same: R4 passed with the Demo page off) |
| Fail → Fail | 87 | same causes (TC-022: 8K now refused per the P0101 ruling; steps 4–5 still P0089) |
| Pass → Pass | 140 | |
| Blocked → Blocked | 6 | TC-096, TC-098, TC-207, TC-320, TC-268, TC-174 |

- **Fixed on 2611301:** DRA262611P0086 (Demo description), P0338 (Mode bubble 「up to 08:00」 / 「up to 02:30」, from every entry), P0099 (Timeline clip over 8:00 refused with 「Split clips longer than 8 minutes first」), P0077 (offline Enhance shows a toast), P0101 (sources over 4K greyed, 「This video isn't supported. Try one up to 4K.」, PM's ruling), P0079 (charge only when the task is created; Home keeps the upload going). Better, still failing: TC-371 (Preview now updates once mid-drag, P0208).
- **Still failing:** on open Android tickets (`ebugs/2026-12-01-r5/dedupe.txt`): P0071, P0076, P0078, P0084, P0089, P0090, P0091, P0092, P0095, P0100, P0113 / P0208, P0115, P0116, P0117, P0233 – P0236, P0326, P0339, P0340; rulings P0088, P0096, P0097, P0325, DRA242410-0142.
- **New:** no-network toast cut after two lines (TC-100); thumbnail strip empty 2–3 s from Add Media (Q-34 now reproduced, TC-371 / TC-372; R4 ~0.5–1.0 s); Recent task opened after Enhance has no ‹ to the panel (TC-141; P0081 closed for the icon path only); 4K 60 / 120 fps results blank on the first 「View」 (TC-229, TC-245, TC-251, TC-254; O-14 / O-18; matches open P0080); ‹ / Back from Add Media via the AI Magic Demo page (TC-352 / TC-357; Q-9 ruling).

## eBugs: 3 filed (DRA262611P0433 – P0435)

`ebugs/2026-12-01-r5/`: `20261202_eBug_drafts_Video-Enhance-R5_16.9.0.md`, review page `20261202_eBug_review_Video-Enhance-R5_16.9.0.html`. Format check 0 errors 0 warnings; `verify_ebug_drafts.py` all pass. TR TR261130-0104 (16.9.0.2611301, template Generic v16.9). **Filed 2026-12-02** over the IF3 API by ETHAN_HSU on the user's decisions (`decisions.md`; VEA-63 raised to Sev 2), re-deduped before filing (`dedupe-prefile.txt`: no same-OS open match), each read back (Sev, Belong, TR, 16.9.0 / 2611301, Creator, every attachment on its page) — `filed_bugcodes.json` / `.md`. Status BugNeedReview; OS Language still to tick on the web form.

| # | ISS | Finding | Type · Owner | BugCode |
|---|---|---|---|---|
| 1 | VEA-63 | The no-network toast is cut off after two lines (「…network connection and …」) — TC-100 | [UI] · RD, Sev 2 | [DRA262611P0433](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262611P0433) |
| 2 | VEA-64 | A long video's thumbnail strip stays empty 2–3 s from Add Media, ~0.7 s from the editor (Q-34; Proposal: fill within ~1 s or show a loading state) — TC-371, TC-372 | [UX] · PM | [DRA262611P0434](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262611P0434) |
| 3 | VEA-65 | Recent task opened after 「Enhance」 has no ‹; its ⌂ goes to the Launcher (Design arrow 3293-13718; P0081 related, Close) — TC-141 | Functional · RD | [DRA262611P0435](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262611P0435) |

Dedupe: 225 candidates, 36 open on 16.9.0, every one read against every entry. Not drafted: 4K first-View blank → DRA262611P0080 (open, RD cannot reproduce on Pixel 9a; R5 has a 4-of-36 repro, commenting is blocked: the user's call), TC-022 8K → P0101 ruling, TC-115 → P0079 ruling, TC-352 / TC-357 → DRA242410-0142.

## Open questions (all settled: 0 open, 0 not reached)

Determined: Q-1 (fixed, P0086), Q-2, Q-5, Q-6, Q-7, Q-8 (P0097), Q-9 (DRA242410-0142; also from AI Magic), Q-10 (fixed as PM D4, P0099), Q-12, Q-15, Q-17, Q-18 (P0079 ruling, changed), Q-19, Q-22, Q-28 (P0325), Q-29, Q-33. Filed: Q-11 / Q-30 P0100, Q-13 P0089 (≤ 4K decided by the P0101 ruling), Q-14 P0326, Q-16 P0095, Q-20 P0339, Q-24 P0090, Q-27 P0113 / P0208, Q-34 drafted as ISS-VEA-64 (not filed yet). Rows to change at the next draft: TC-022 step 3, TC-115, TC-274 and the 1-credit price-grid rows (singular 「credit」), TC-021 / TC-201 / TC-352 / TC-357 (Q-9), TC-350, TC-144 and the Manage steps of TC-355 / TC-361 / TC-368.

## Wrap-up checks

- **TC-255 Google Drive (O-1, O-26):** rechecked on the original-signed 2611301 (uninstall, install, Stage, consent, Google-button sign-in): Drive signed in at once, listed the folders, a 15:05 video downloaded in 187 s and opened the panel. **Pass** (Drive included). The debuggable build went back on after (Stage before first launch, consent, permissions, Google-button sign-in): Pro, 27918.
- **TC-274 rate line (O-5, O-28):** the Design draws only the template 「Charge X credits per second」 (no X = 1 frame); 「Charge 1 credit per second」 is singular agreement: **Pass** stands, the row's wording changes at the next draft.
- **Credit log (O-27):** O-4's −100 at 19:32:51 is the Pro Monthly Credit Bonus taken back at the lapse (category 「refund」); O-7's +150 is two AI Mini Drama refunds (+75 × 2, 20:00:00 / 20:00:01) of the TR verify's Seedance charges on the shared account, then +100 bonus at 20:07:16. No row changed (TC-095 note added).
- **Refunds of R5-j's three left tasks (O-23, O-29):** read once at 08:20: +4 at 07:00:00, 07:20:00 and 08:20:00 for the −4 charges of 03:50:38, 04:19:14 and 04:51:36 (3 h 09 m – 3 h 28 m later, KF-003 schedule). All refunded; no row changes. Also −80 Pro bonus taken back at 07:03:56 (the test subscription lapsed again); balance 27,850, account now lapsing to Free.

## Credits and purchases

Charged ≈ 1,640 (R5-a 2, R5-e 212, R5-f 45, R5-g1 208, R5-g2 1,008, R5-h 124, R5-j 24, plus small ones); returned +180 (00:00) and +4 (00:40) for R5-e's left tasks; R5-j's 3 × 4 returned 07:00 – 08:20 (above). Pro test subscription bought 20:07:08, 23:48:18, 03:33:47 (lapses after ~3 h 35 – 3 h 40 m), 500-credit pack 20:17:22, all on the Play test sheet with no password. Balance 28,245 → 27,888 at R5-j's end → 27,850 at 08:20 (+30 loyalty bonus, +12 refunds, −80 Pro bonus taken back at the lapse).

## Time, tokens, usage, coverage

- Wall 11 h 07 m for setup and the 12 segments (17:53 → 05:00), no idle gap over 15 min (`run-log time`: 11 h 17 m with the wrap-up's start).
- Tokens (orchestrator + 15 subagents incl. this wrap-up, from 2026-12-01 17:50): 2,076 messages; input 4.5 k, cache write 5.01 M, cache read 440.0 M, output 862 k; ≈ 54.6 M weighted.
- Est. from token rate: ≈ 441 % of a 1× Pro 5-hour window, ≈ 74 % weekly; ≈ 71 % / 12 % of the 6.25× seat. Account total (usage.jsonl, upper bound on a shared account): 5-hour increments ≈ 96 % of the seat (≈ 600 Pro-%), weekly 41 → 59 % (≈ 113 Pro-%).
- Coverage (`coverage-page.ts pdr/video-enhance android --runs 2026-12-01-r5-full`, `android/coverage.html`): controls 76 ran, 2 blocked, 50 n/a; arrows 33 ran, 2 blocked; notes 99 / 112 (72 ran, 3 blocked, 24 n/a); board images 11 / 12.

## Local run media

2,560 files, 1,745.3 MiB to the Trash under `run-media-prune-20261202/pdr-spec-casebook/`: R4 2,444 / 1,661.5 MiB, P0085 recheck 35 / 33.5, TR261130-0104 verify (SM-A5360) 81 / 50.3 (PNG 991.9, MP4 479.7, logs over 1 MiB 273.7). R5 keeps its media (newest complete full run). APK cache: 2611251 and 2611301 only (the two newest PowerDirector builds), nothing moved. The user empties the Trash.

## Knowledge

Not processed here: another agent processes the inbox and the observations (O-1, O-8 → KF-019, O-9 → KF-020, O-10 → KF-002, O-11 / O-13 → KF-014, O-17 → KP-070, O-20 / O-22 → KP-068, O-26 – O-28).

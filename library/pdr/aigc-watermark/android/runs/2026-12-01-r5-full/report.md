# AIGC Watermark (Android) — round R5 report

Full run of the approved v9 table (phase R5 of `drafts/20261201-130000/phases.json`, 333 rows, MUI aside) on 16.9.0
build 2611301, Samsung SM-A5560 (adb R5CXA1FBTFJ), Stage server, account qaapp.pdra@gmail.com (Pro test subscription,
bought again on the Play test sheet each time it lapsed). 2026-12-01 23:01 → 2026-12-02 08:42 (UTC+8). Plan:
`../RUN-PLAN-20261201-R5.md`. Nothing is filed.

## Tally (333 rows, MUI aside)

| Segment | Cases | Pass | Fail | Blocked |
|---|---|---|---|---|
| R5-a | Settings (7) | 3 (+4 in R5-d) | 0 | 0 |
| R5-b | Image results (15) | 13 | 0 | 2 |
| R5-c | Image to Video (16) | 12 | 0 | 4 |
| R5-d | Other video results (31) | 23 | 0 | 8 |
| R5-e | Text to Video (13) | 9 | 0 | 4 |
| R5-f | Music Generator (14) | 8 | 3 | 3 |
| R5-g | Editor, export, C2PA (30) | 21 | 7 | 2 |
| R5-i | Launcher, Video Edit by Chat, Image to Video entries (37) | 30 | 7 | 0 |
| R5-j | Cinematic Reel, Text to Video entries (24) | 20 | 4 | 0 |
| R5-k | AI Anime Video, Talking Avatar, AI Art, Text to Image entries (36) | 36 | 0 | 0 |
| R5-l | Photo Tools, AI Cartoon, AI Sketch, Text to Speech entries (36) | 20 | 16 | 0 |
| R5-m | Text toolbar TTS, Voice Changer, PIP AI Style Transfer entries (36) | 28 | 8 | 0 |
| R5-n | AI Music Generator entries, My Artwork, banner (35) | 25 | 4 | 6 |
| R5-h | One-way states, fresh install (3), run last | 1 | 1 | 1 |
| **Total** | 333 | **253** | **50** (38 question, 11 defect, 1 spec-addition) | **30** (17 test-data, 13 defect) |

0 Not run, no Inconclusive. Against R3 (2611193, full, 127 rows): 77 / 19 / 31; against E1 (2611251, entries): 159 / 41 / 16.

## Findings

- **No longer reproduce on 2611301** (all Close): a second Text to Image Save writes a new file (P0216 / P0217), On
  saves are signed by CyberLink, not Google (P0218), no 「AI」 badge in the result player (P0219, also Text to Video),
  a photo + song project exports with the dialog and label (P0223), the export dialog opens over the editor (P0225).
  Not commented on.
- **New, drafted** (batch `../../ebugs/2026-12-02-r5/`):
  - ISS-AWA-33 (RD, Functional, S2): AI Storytelling fails after one HTTP 429 on its 0.5 s status poll and keeps the
    25 credits (O-9; 2/2; no refund 7 h later). Blocks TC-032 – TC-034, TC-110.
  - ISS-AWA-32 (RD, Functional, S3): the AI Voice Changer Professional voice file carries no C2PA manifest while the
    C2PA sheet says VoiceChangerV2 is CyberLink-signed (TC-126; O-16 found the tool files readable).
  - ISS-AWA-31 (PM, [UX], S3): Q-22 refiled for Video Edit by Chat on the Video / PIP Video toolbars' first layer
    (TC-172, TC-178). Cinematic Reel Creator's half is ISS-CRA-08 in the Cinematic Reel R4 batch.
  - ISS-AWA-17 (PM, Functional, S3): songs carry no C2PA (TC-119, TC-343, TC-351, TC-359); the R2 draft that never
    reached a review page, now to PM because the sheet and RD's scope list disagree with Jira PDRA-649.
- **Dropped by rulings read today:** P0229 (music dialog, QA Propose Won't Fix: 「不做」), P0342 (clip-toolbar entries
  do not take the selected item: expected), P0343 (source length rounded up: expected). Their rows change at the next
  draft.
- **Cited, not re-drafted (same OS, open):** P0224 (Q-10 preview label, 13 rows), P0322 (Q-13 export manifest),
  P0227 (Q-1 switch On after a fresh install), P0345 (Text to Image drops the photo selection, TC-272/273/278/279;
  the segment took it for new), P0346, P0347, P0348, P0349, P0350, P0351.
- **Credits (not raised):** O-8 / O-19 the Character Motion Swap upload failure's 39 came back ~3 h later
  (`returned +39`, 19:00:05Z), not lost; O-22 AI Anime Video charges at Generate (the leave dialog warns) and the 40
  came back ~3 h later, then expired with the bonus bucket; O-28/29/33 are the 30-minute test-subscription bonus
  buckets arriving and expiring.

## Open questions (../../question-status.json)

| Q | Outcome |
|---|---|
| Q-1 | Filed (DRA262611P0227): switch On after pm clear, TC-008. |
| Q-2, Q-3, Q-9, Q-17, Q-19 | Determined (R3 / Q1); R5 the same. |
| Q-4 | **Determined in R5**: image Save follows the switch (TC-047/048/050/051; P0216/P0217 Close). |
| Q-6, Q-20 | **Determined in R5** by the ruling on DRA262611P0229: no music dialog. Rows TC-054 – 057, TC-128, TC-343 – 361 change. |
| Q-7 | **Determined in R5**: dialog on Export over the editor, only Off with AI content (TC-082/084/085; P0225 Close). |
| Q-8 | **Determined in R5**: no music dialog, so no shared 「Don't show again」; the export's own works (TC-129). |
| Q-10 | Filed (DRA262611P0224). |
| Q-11 | Determined (R3); R5 note added (Storytelling blocked by 429, Video Object Removal absent). |
| Q-12 | **Determined in R5**: every image / video result carries one CyberLink manifest whatever the sheet line. |
| Q-13 | Filed (DRA262611P0322). |
| Q-22 | Filed as draft ISS-AWA-31 (+ ISS-CRA-08), waiting for the reviewer; P0341 was cancelled for its AI Remove part only. |
| Q-14 | Not reached: the PM 「AIGC Watermark Spec.pptx」 was never supplied. |
| Q-16 | Not reached: no result under 2 s exists on 2611301. |

Dashboard after the wrap-up: 2 open (Q-14, Q-16, not reached), 4 filed.

## eBugs

Batch `../../ebugs/2026-12-02-r5/`: 4 drafts, format check 0 errors, red boxes on all 6 frames (`boxes.json`), log
excerpt on ISS-AWA-33 (tokens redacted). Dedupe on the Android pool: 627 candidates, 3 open on 16.9.0, plus text
searches; no same-OS duplicate (`dedupe.txt`). Review page `20261202_eBug_review_AIGC-Watermark-R5_16.9.0.html`
(TR261130-0104 named for 2611301, to confirm). Filing waits for the reviewer.

## Analysis gaps for the next draft

- Music rows follow P0229's ruling (no dialog): TC-054 – TC-057, TC-128, TC-343 – TC-361.
- Clip-toolbar entry rows follow P0342 (selected item not taken) and P0343 (rounded-up length): TC-161, TC-167,
  TC-173, TC-179, TC-203, TC-209.
- TC-123 – TC-127 can name the asset paths O-16 found (drop `observability-asset` from `unavailable`).
- TC-159 entry gaps (Launcher small tiles, AI-Powered Creation, AI Magic AI Anime / Voice Changer, 「You might also
  like」, Text to Image's 「Image to Video」) go into requirements.md › Entry points.
- TC-032 – TC-034, TC-110 stay Blocked until AI Storytelling can finish a story (ISS-AWA-33).

## Coverage

`../../coverage.html` rebuilt with this run: controls 9 not run, 32 n/a; arrows 10 not run; notes 32/32. Taps 0: on
Android the presses are in `actions.jsonl`, which the coverage page does not read yet (as in the sibling wrap-ups).

## Time, tokens, usage

- `run-log.ts time`: wall 9h 40m (15:01 → 00:41 UTC), test time 9h 40m, no idle gap over 15 min. Per segment: R5-a
  14m, b 22m, c 29m, d 1h07m, e 15m, f 19m, g 36m, i 1h05m, j 44m, k 1h18m, l 1h13m, m 38m, n 1h05m, h 15m.
- Tokens (`token-usage.ts --since 2026-12-01T15:01Z --until 2026-12-02T00:42:30Z`, the orchestrator transcript and
  its segment subagents; an upper bound): 2,724 messages, 5,950 input, 4,070,084 cache-write, 632,020,882
  cache-read, 1,047,563 output (Opus).
- Usage card (`runs/usage.jsonl`, seat 6.25): R5-a start 5-hour 45 %, weekly 50 %; wrap-up start 5-hour 34 %,
  weekly 64 % (14 weekly points over the run).
- Credits: 917 at R5-a → 317 at the end. Purchases on the Play test-card sheet: the Pro test subscription at 00:38,
  04:19 and 08:37 after each lapse, 200-credit packs at 03:42 and 08:08.

## Housekeeping

Phone left signed in as qaapp.pdra@gmail.com (Google button), Pro, 317 credits, switch Off, Launcher Home, Wi-Fi
17F-QAAPP-2.4G; pm clear in R5-h wiped local projects and History (O-34). Logs pulled per segment; logcat stopped.
Knowledge: inbox I-044 – I-053 and the observations processed by a fresh subagent (domain-knowledge): KF-001, KF-004,
KF-005/008, KF-006/KP-079, KF-007, KP-080 corrected; KF-010 – KF-015 and KP-167 – KP-177 added (the P0229 / P0342 /
P0343 rulings as decisions, the refund sweep, the Storytelling 429); about 25 entries stamped verified on 2611301;
inbox empty, `knowledge.ts --check` clean. Older run media trimmed: `2026-11-26-e1-entries` (1,003 files, 938 MB)
moved to the Trash under `run-media-prune-20261202/pdr-spec-casebook/`; this run (complete) keeps its media.

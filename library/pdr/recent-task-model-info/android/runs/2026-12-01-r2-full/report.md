# Recent Task Model Info (Android) — round R2 report

Full run of the approved v6 table (phase R2 of `drafts/20261201-130000/phases.json`, 128 rows, MUI aside) on 16.9.0
build 2611301, Samsung SM-A5560 (adb R5CXA1FBTFJ), Stage server, account qaapp.pdra@gmail.com. 2026-12-01 20:20 → 22:57
(UTC+8). Plan: `../RUN-PLAN-20261201-R2.md`. Nothing is filed.

## Tally (128 rows, MUI aside)

| Segment | Cases | Pass | Fail | Blocked |
|---|---|---|---|---|
| R2-a | TC-001 – TC-039 | 34 | 2 | 3 |
| R2-b | TC-040 – TC-106 | 30 | 10 | 0 |
| R2-c | TC-107 – TC-144 | 17 | 13 | 8 |
| R2-d | TC-145 – TC-155 | 4 | 5 | 2 |
| **Total** | 128 | **85** | **30** (12 defect, 18 question) | **13** (test-data) |

0 Not run, no Inconclusive. Against R1 (2611251, Sony): 78 / 39 / 11. The gain is Q-5: system Back in edit mode now
closes edit mode like 「Cancel」 (O-1), so the Back rows that failed in R1 pass.

## Findings

- **New — O-2 / ISS-RTM-10 (RD, Functional, S3):** the Text to Image Recent tasks list their date groups oldest first
  across the month boundary (「Nov 30」 above 「Dec 1」), on every entry (AI Magic, editor Global AI Magic, Photo / PIP
  Tools; TC-105, 107, 109, 113 and an R2-d recheck). Within November (R1) the newest day came first.
- **Changed — O-1:** Back in edit mode closes edit mode on 2611301 (DRA262611P0355's behaviour gone); Q-5 determined.
- **Cited, not re-drafted (same OS):** DRA262609-0033 (no Select All), DRA262611P0352 (Recent page dark in light mode,
  TC-043), P0353 (Text to Image close skips the list, TC-076/080), P0354 (Text to Video ‹ after Generate skips the tool
  page, TC-101/123/137, also O-4), P0356 (tag tap opens the result, 10 rows), P0345 and P0357 (Q-10, TC-109 – 114),
  P0358 (banner-opened Recent tasks have a Home icon, TC-148/152), P0350 (☰ › My Artwork, TC-081).
- **Not raised:** O-3 (「Ghost Step」 template fails with a photo without a person, refunded; not this feature); TC-139 /
  TC-153 as R1 (CMS lists, Text to Image in the foreground).
- Completion banners (R2-d): Image to Video on AI Magic 17 s after leaving the tool, Text to Video on the Launcher Home
  after 157 s; none while the tool's own pages are open (as R1 O-19); Text to Image sends none (TC-153).

## Open questions (../question-status.json)

| Q | Outcome |
|---|---|
| Q-1 | Determined (R1): no tag on Text to Image; R2 the same on every entry. |
| Q-2 | Determined (R1). |
| Q-3 | Determined (R1); R2: the failed Ghost Step template card has no tag either. |
| Q-4 | Determined (MUI run). |
| Q-5 | **Determined in R2** (was filed DRA262611P0355): Back closes edit mode on 2611301, the assumption holds. |
| Q-9 | Determined (R1); R2 the same. |
| Q-10 | Filed (DRA262611P0345, DRA262611P0357); R2 the same. |

None open, none not reached.

## eBugs

Batch `../../ebugs/2026-12-01-r2/`: 1 draft (ISS-RTM-10), format check 0 errors, red boxes on both frames, dedupe 357
candidates, no same-OS match (`dedupe.txt`). Review page `20261201_eBug_review_Recent-Task-Model-Info-R2_16.9.0.html`
(TR261130-0104 named for 2611301, to confirm). Filing waits for the reviewer.

## Analysis gaps for the next draft

- The Text to Image banner rows (TC-153 – TC-155), the Home shortcut tile rows (TC-125 – TC-128) and AI-Powered
  Creation's Text to Image rows (TC-139 – TC-142) still assume entries the build / CMS does not have (as R1).
- Text to Image Recent rows should name the date-group order across a month boundary (O-2).

## Coverage

`../../coverage.html` rebuilt with this run: controls 11 ran, 16 n/a; arrows 2 ran. Taps 0: on Android the presses are
in `actions.jsonl`, which the coverage page does not read yet (it reads `taps.jsonl`), so no control shows as pressed.

## Time, tokens, usage

- `run-log.ts time`: wall 2h 37m (12:20 → 14:57 UTC), test time 2h 37m, no idle gap; R2-a 42 m, R2-b 51 m, R2-c 47 m,
  R2-d 17 m. (A Sony start at 09:45 UTC was stopped before any case.)
- Tokens (`token-usage.ts --since 2026-12-01T12:20Z`, every transcript naming this run folder; an upper bound, as the
  orchestrator's transcript also holds other runs): 569 messages, 1,260 input, 966,166 cache-write, 117,492,588
  cache-read, 238,220 output (Opus).
- Usage card: read by the orchestrator (`runs/usage.jsonl`; R2-a start 5-hour 22 %, weekly 46 %, seat 6.25).
- Credits: 129 + 2000 test pack at R2-a → 917 (33 generations; Ghost Step 1 failed and was refunded).

## Housekeeping

App in English (`launch --lang en`), light theme, on the Launcher Home. Logs pulled per segment (last
`logs/R2-d-20261201-225607`: only KP-067 `checkFeatureCredit` noise, no crash). Logcat capture stopped at the end.
Knowledge inbox: nothing open and no observation contradicts an entry, so no knowledge subagent was run.

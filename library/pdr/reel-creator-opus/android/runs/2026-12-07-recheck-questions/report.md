# Reel Creator — Opus5.5 templates (Android) — recheck of Open questions Q-6, Q-18, Q-23 — report

Recheck: open questions Q-6, Q-18, Q-23. Ten rows of the approved table (`android/cases.csv`), one segment (RQ-a,
`phases-recheck.json` in this folder). Build 17.0.0 (2612041), TR261204-0027, Samsung SM-A5560 (adb R5CXA1FBTFJ), Stage
server (yellow Launcher bar, `testserver.config` present), account qaapp.pdra@gmail.com (PDRA). **Tier today: 「Free」 on
Mine** (R1 ran on Pro; the test subscription has lapsed, nothing bought). App language per-app en-US. 2026-12-07
16:03 → 16:11. Nothing filed, nothing bought, nothing charged.

## Gate

`gate generate`: **fail**. Paper Play, 6 rc photos + 4 rc 5-s clips (10/40, video 00:20), 「Generate ◆70」 at pill 77,
tapped at 16:05:41 and 16:05:58 → spinner ~1 s, toast 「An error has occurred」 (`TC-057-toast-b.png`), the preview page
stays, no task, `totalRemain=77` before and after. Log cause, right before each toast (16:05:42.506, 16:05:59.086):
`CreditSystemManager: checkFeatureCredit, Exception: … getCreditSystemFeatureListByFeature, Exception:
com.google.gson.JsonSyntaxException: … Expected BEGIN_OBJECT but was STRING at line 1 column 2 path $`, while
`creditSystemFeatureList` still lists `CreativeReel genvideo_60_sec_anthropic_claudeopus5.5 credit=70`. Same as R1
TC-055 / TC-057: DRA262612P0080 (Assigned), same build. No new eBug.

## Tally (10 rows)

| Result | Rows |
|---|---|
| Pass | 3: TC-072, TC-073, TC-082 |
| Fail | 1: TC-057 (defect, DRA262612P0080) |
| Blocked | 6, all defect behind the gate: TC-067, TC-137, TC-074, TC-064, TC-066, TC-136 |
| Not run | 0 |

The three passes used Recent Task as the history icon opens it: it holds five finished Reel Creator tasks of today's
AI Transition run (「Travel Recap 01」–「05」), no task of this table.

- **TC-073 Pass.** 「Select」 → selection mode (「Select All」 | 「Cancel」, a checkbox per card, 「Delete」 enabled once a
  card is ticked; Delete not tapped); 「Cancel」 leaves it with all five tasks kept; the home icon leads to the
  **PowerDirector Launcher Home**, not the Reel Creator Home (recorded, Q-6).
- **TC-072 Pass.** 「View」 opens the result page of that reel.
- **TC-082 Pass.** ‹ on the result page returns to Recent Task. Also seen: ‹ on Recent Task opened from the Reel Creator
  Home returns to that Home.
- **TC-064 / TC-066 / TC-136 Blocked.** Balance 77 ≥ ◆70 and Generate fails; the balance cannot be brought below 70 by
  this table's own rows, and nothing was bought or spent on another tool to probe a broken Generate.
- **TC-067 / TC-137 / TC-074 Blocked.** No task of this table can be started.

## Open questions (`android/question-status.json`, only these three changed)

| Q | State | Finding |
|---|---|---|
| Q-6 | not-reached (narrowed) | Determined today: 「Select」, the home icon (→ Launcher Home, not the assumed Reel Creator Home), ‹ on the result page (→ Recent Task). Still not reached on a photos & videos template: ‹ / Back on the credit page and Back on Recent Task after Generate. The sibling table (reel-creator-ai-transition Q-6) answered both on photo templates |
| Q-18 | not-reached | ◆70 shown, nothing can be charged while Generate fails; no ledger row to read |
| Q-23 | not-reached | No photos & videos reel finishes, so no notice; the sibling table timed the same notice (server finish, before download) |

Nothing new to file to PM: none is set `to-file`. All three wait for a build that fixes DRA262612P0080.

## Observations (`observations.md`)

O-1 the account is Free today, and on a photo template (Travel Recap ◆90 at 77) Generate with too few credits opens the
「PowerDirector Pro」 subscription page, whose ‹ returns to the preview page with the photos kept (a Free-tier variant of
TC-064 has no row). O-2 home icon → Launcher Home. O-3 `recipes/pick-4clips-6photos.steps` no longer picks four 5-s
clips (three new 00:06 clips head the Video tab). O-4 the AI Transition result page's Share and Quick-action lists differ
from TC-077's (not judged).

## Logs

`logs/RQ-a-20261207-161111` (sliced). The Generate taps (16:05) were recorded after the Recent Task rows, so their log
lines sit in `by-case/TC-073.txt`, not `TC-057.txt`; the cause above was read from the live capture by clock time.

## Phone state at the end

Launcher Home, nothing half-done, no task created, credits 77 (16:10), tier Free, app language per-app en-US, Wi-Fi on.
Left for a later run: restore Pro (test subscription) before rows that assume the Pro account; rerun this recheck when a
build fixes Generate (`run-log.ts … retest`).

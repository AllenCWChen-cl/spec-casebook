# Gen AI auto-save dialog — Android round R1 report (2026-12-03)

User request REQ-003: 「在S23上執行 Gen AI auto save的test case」. Table v1 (13 rows, draft 20261111-164954).

## Environment
- Samsung Galaxy S23 (SM-S9110, RFCW2198L7B, Android 16), PhotoDirector 20.19.5 (90201950), no TR named.
- Test Server, Premium by 「Set to subscriber」, signed out (credit-merge prompt answered No, O-4).
- Six resets by `pm clear` (1, 1b, 1c, 2, 3, 4, 4b, 5 — extra ones after the once-only record was spent early, O-3, O-7).
- Credits 597 → 516 (81 spent). Wall / test time 56 min (R1-a 33 min, R1-b 22 min). No crash in the logs.

## Tally
8 Pass · 2 Fail (question) · 3 Blocked (question) · 0 Not run.

| Case | Result | Note |
|---|---|---|
| TC-001 | Fail · question | AI Headshot has no result page with Home on 20.19.5 (goes to My AI Artwork 「Processing…」); no exit shows the dialog (Q-3) |
| TC-002 | Blocked · question | Upstream of TC-001; Q-1 seen on AI Art: 「OK」 lands on Launcher › AI Photos |
| TC-003 | Pass | No dialog while generating in Headshot / Try On / Art |
| TC-004 | Fail · question | AI Try-On: same layout as Headshot, no Home, no dialog (Q-3) |
| TC-005, TC-006 | Blocked · question | Image Fusion has no entry anywhere on 20.19.5 (Q-4, O-8) |
| TC-007 | Pass | Back ignored while Glow Up generates, no dialog |
| TC-008 | Pass | Dialog on Back after Glow Up; 「OK」 lands on Edit Room Face tools (O-6) |
| TC-009 | Pass | Shown once covers Try On and Art |
| TC-010 | Pass | Killed from Recents with the dialog open counts as shown |
| TC-011 | Pass | Real DOWNLOAD_FAILED by Wi-Fi off; prompt shows the new text |
| TC-012 | Pass | AI Background prompt shows the new text; task stays in My AI Artwork |
| TC-013 | Pass | AI Exposure close reminder with OK / Cancel / Don't show again (not ticked) |

## Open questions (`android/question-status.json`)
- Q-1 determined: AI Art → Launcher AI Photos; AI Glow Up → Edit Room Face tools.
- Q-2 determined: both separate prompts show the new title and text.
- Q-3 drafted as ISS-GAD-01 (PM): Headshot and Try-On have no Home trigger.
- Q-4 determined: Image Fusion not reachable on 20.19.5.

## eBug drafts (nothing filed)
`android/ebugs/2026-12-03-r1/`: ISS-GAD-01 `[AIAgent][UX]` PM S3 (Q-3, with a proposal); ISS-GAD-02 `[AIAgent][UI]` RD S4
(button 「OK」 vs spec 「Ok」, may be dropped). Deduped per OS (Android pool, no match); format check 0 errors.
Filing needs the user's review and a TR for 20.19.5.

## Not done
- Coverage page: no Figma inventory yet (`figma-pending.json`).
- Knowledge inbox: empty, step skipped. Observations O-3, O-6, O-7, O-9 may be worth taking in as knowledge.

Observations: `observations.md` (O-1 – O-9).

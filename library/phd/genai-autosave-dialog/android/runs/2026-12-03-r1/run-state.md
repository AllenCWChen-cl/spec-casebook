# Run state — R1 Full run of v1 on the S23 (20.19.5)

Table: library/phd/genai-autosave-dialog/android/cases.csv
Started: 2026-12-03T07:01:16.600Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-03T07:35:28.761Z · next TC-004 (R1-b)
{"Pass":5,"Fail":1,"Blocked":1,"Not run":6}

R1-a done (5 Pass, 1 Fail question TC-001, 1 Blocked question TC-002). Phone S23 RFCW2198L7B, build 20.19.5 (90201950), Test Server, Premium (Set to subscriber on, Support ScreenShot on), signed out (sign-in asks to merge device credits: declined, O-4), credits 532 on the Test Server device UUID, Wi-Fi on. Resets done: 1, 1b, 1c (AI Art Home a second after the ~12 s generation finished spent the once-only record twice, O-3). The auto-save dialog HAS shown on this install (AI Art, TC-009 setup): R1-b must start with reset 2. AI Exposure close reminder 「Don't show again」 never ticked. Headshot/Try-On have no Home on any result page (O-2): TC-004 will meet the same. Last log pull logs/R1-a-20261203-153448 (sliced). Next: R1-b, reset 2 → TC-004.

### 2026-12-03T07:58:01.002Z · all recorded
{"Pass":8,"Fail":2,"Blocked":3}

R1-b done: TC-004 Fail question (Try-On has no Home, as Headshot), TC-005/006 Blocked question (Image Fusion not on 20.19.5, Q-4), TC-007 Pass, TC-008 Pass, TC-010 Pass. Resets 2, 3, 4, 4b, 5 (4b because the first TC-007 Back landed 3 s after the Glow Up generation finished and spent the record; that showing is TC-008's evidence). Phone S23 RFCW2198L7B, 20.19.5, Test Server, Premium (Set to subscriber, Support ScreenShot on), signed out, credits 516 on the device UUID, Wi-Fi on. The auto-save dialog has shown on this install (TC-010). Never ticked any 「Don't show again」. Last log pull logs/R1-b-20261203-155744 (sliced, no crash). Phase R1 complete.

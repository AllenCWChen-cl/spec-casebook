# Run state — R4 Round 2: full run of Android v1 on 17.0.0 (2612081), TR261208-0047, Samsung SM-A5360 (A53) R5CT32Q3WQN

Table: library/pdr/reel-creator-opus/android/cases.csv
Started: 2026-12-10T10:09:45.602Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-10T12:26:48.571Z · next TC-024 (R4-b)
{"Fail":4,"Pass":21,"Blocked":4,"Not run":83}

R4-a done 20:27 (28 rows: 21 Pass, 4 Fail, 3 Blocked + TC-071 Blocked by policy). Phone A53 R5CT32Q3WQN, build 2612081, Stage (yellow bar), app in English, Wi-Fi and mobile data on. Account acda.test6@gmail.com, Free, 145 credits (read 20:25 in Mine after the 4th pm clear and Google sign-in; nothing charged in R4-a). App data cleared four times (TC-003, TC-010, TC-126, TC-011); Reel Creator Demo and first-time hint both seen now. Last log pull logs/R4-a-20261210-202605 (sliced; no failure, toast-error or credit lines in any R4-a case). BLOCKER for R4-b/R4-c and CreativeReel rows of R4-d: the Stage Reel Creator Home shows only Cinematic (6 x 1 Photo) and Transitions (4 Photos) themes, no photos & videos template, signed in and signed out (O-1). Scripts fixed this segment: device-android.ts els/expect/waitfor list every page when the server writes no drawing-order (UiAutomator2 4.27.0); new sessions set waitForIdleTimeout 100 ms (id/lbl hung on looping videos); log-slice.ts matches log files on Windows paths. Nothing half-done; media volume 8 unchanged.

# Segment 3 of 3: P0185 / P0186 rechecks and Deblur / Denoise regression on the S23 (TR261204-0014 R15)

Phone: Samsung S23 SM-S9110 (RFCW2198L7B), build 20.19.5 versionCode 90201950 (installed 2026-12-04 10:02), Test
Server. Run 10:55–11:46 (phone clock). Tier Premium during the segment, set back to Free at the end. Photo: the red-top
woman portrait in 00PHDa_Testing_Material (1706 × 2560; Denoise works on 1279 × 1920), as on 12-01. Every phase started
in a fresh process (`terminate` + `launch`). No credits spent (516 before and after).
Raw numbers: `mem.tsv` (every `dumpsys meminfo` reading), `p0185-timings.txt` (Denoise timings + thermal).

## Verdicts

| Bug | Verdict | Evidence |
|---|---|---|
| **PHA262026P0185** AI_Denoise slower each run | **Fail** | 4 of 4 fresh processes slow down: first run 7.3–7.7 s, by the 4th–5th run 11.4–16.1 s (+55 % to +110 %). Thermal status 0 throughout (AP 38–58 °C, SKIN 34–39 °C). Same as 12-01 (7.1–7.5 → 11.4–12.1 s). |
| **PHA262026P0186** Edit Room native memory not freed | **Fail** (Filter part improved) | Deblur still +18 MB Native Heap per run and 537 MB kept on the Launcher after 20 runs and `RUNNING_CRITICAL` trim (cold 99–149 MB). Denoise +28 MB per run, 459 MB kept. `CImageBuffer Memory Leak Detected` 2 lines per Deblur, 3 per Denoise. Filter: per-run growth gone (≈ +2 MB/run, noisy), 223 MB kept after 20 runs vs 394 MB on 12-01, no leak lines. |

RD's fix (detach / destroy CImageBuffer in DeblurPanel / DenoisePanel, Effect touch listeners) is in effect only for
Filter on this build: Deblur and Denoise behave exactly as on 12-01.

## P0186: Native Heap PSS (MB), each block a fresh process

| Phase | Cold Launcher | Editor open | After run 1 | Run 5 | Run 10 | Run 20 | Launcher after leaving | After trim RUNNING_CRITICAL | Leak lines | Per run |
|---|---|---|---|---|---|---|---|---|---|---|
| Deblur ×20 | 149 (99 after 5 s) | — | 270 | 381 | 449 | 616 | 544 (537 after 10 s) | **537** | 40 (2/run) | **+18.2 MB** (12-01: +17–20) |
| Filter ×20 (Vlogger 05, X) | 151 | 166 | 240 | 310 | 257 | 287 | 229 (223 after 10 s) | **223** | 0 | ≈ +2.5 MB, not monotonic (12-01: +11; Launcher 394) |
| Denoise ×10 | 139 | 168 | 270 | 384 | 524 | — | 465 (459 after 10 s) | **459** | 30 (3/run) | **+28 MB** |

Native Heap alloc (malloc) follows the same curve (Deblur 313 → 724 → 630 after trim; Denoise 312 → 595 → 521), so this is
allocated memory, not cached pages. No swap involved (Native SwapPss 0). Seg2's long-running process (pid 24799) was at
1065 MB Native PSS / 1430 MB alloc before this segment.

### RD's impact area (one fresh process, pid 16985, 5 uses each, meminfo before / after)

| Tool | Native PSS before → after (MB) | Graphics before → after (MB) | Leak lines | Note |
|---|---|---|---|---|
| Cutout (open, pick a background, X) | 467 → 376 | **161 → 557** | 5 | native did not grow; GL memory did (below) |
| People Background (open, X; no Generate) | 317 → 485 (≈ +34/open) | 557 → 608 | 0 | opens only, server generation not run |
| Body Reshape (Width, drag, X) | 546 → 701 (≈ +31/use) | 617 → 520 | 5 | |
| Overlay › Light Leak (pick item, X) | 653 → 730 (≈ +15/use) | 518 → 554 | 0 | |
| Launcher after leaving / after trim | 653 / 591 | 590 / 566 | | cold Launcher 148 |

The 168 → 467 MB rise before Cutout came from browsing tabs (a tap opened AI Edit Agent by mistake); the per-tool deltas
above are what counts. Live room not exercised.

**Cutout in isolation (fresh process, pid 19887):** cold 145 / editor 170 MB native, Graphics 109 MB → after 1 Cutout
198, after 5 **579**, after 10 **1013 MB**; on the Launcher after 10 Cutouts Graphics 990 MB (`GL mtrack` 975 MB),
not released by trim (542 MB after 5). Native stays moderate (250–306 MB on the Launcher). One leak line per Cutout.
(An earlier attempt at 11:19–11:23 never reached the editor; its rows are marked INVALID in `mem.tsv`.)

## P0185: Denoise timings (`getImageDenoiseBuffer : isSuccess … ms`, w = 1279, h = 1920)

| Process | Run 1 | 2 | 3 | 4 | 5 | 6–10 | Worst vs run 1 |
|---|---|---|---|---|---|---|---|
| pid 15410 (P0186 Denoise ×10) | 7322 | 8551 | 9501 | 11381 | 11443 | 11409, 11552, 12311, 12967, 14217 | +94 % |
| Round 1, pid 21498 | 7384 | 9487 | 11370 | 11505 | 11560 | | +57 % |
| Round 2, pid 22475 | 7643 | 10068 | 10135 | 12798 | 14257 | | +87 % |
| Round 3, pid 23665 | 7665 | 12992 | 16132 | 15814 | 15361 | | +110 % |
| Regression run, pid 26673 (full runs between cancelled ones) | 9935 (2nd Denoise in process) | 11344 | 11672 | | | | |

Thermal between every run: `Thermal Status: 0`; AP 37.9–57.8 °C, SKIN 34.2–38.8 °C (round 1 run 1 at AP 37.9 °C took
7.4 s; round 3 run 5 at AP 49.2 °C took 15.4 s, so not thermal). Each fresh process starts again at ≈ 7.5 s.

## Regression

| Feature | What was done | Result | Timing vs 12-01 |
|---|---|---|---|
| Deblur (CT-DB-01) | Fresh process: 10 runs, odd ones cancelled 0.4 s after 「Deblur」 (3 × X, 2 × Back); then 20 normal runs; plus the 20 P0186 runs | **OK.** Output sharper (eyes, lashes, lips: `_cmp_db.png`, before vs run 20). No crash. Cancel is not possible: X and Back at 0.4 s are ignored and the result panel opens (5 of 5), as on 12-01 / seg2 (Cutout, Quick Actions) | 20 normal runs **1173–1288 ms**, P0186 runs 1236 ms first; 12-01 1.09–1.28 s → unchanged |
| Denoise (CT-DN-01) | Fresh process: 6 runs, odd ones X / Back / X 2 s after 「Denoise」; then 3 runs with the progress dialog's **Cancel** at 2 s | **OK.** Output smoother skin, edges kept (`_cmp_dn.png`). X / Back under the modal 「Applying Denoise」 dialog are ignored (3 of 3); its Cancel works (3 of 3): dialog closes, Level 0, ✓ disabled (`dn-cancelbtn1`). No crash | 9.9–11.7 s in a process that had already run Denoise (see P0185) |

## New issues (not filed; for the orchestrator)

1. **Cutout keeps ≈ 90 MB of GL memory per use** (candidate, likely within P0186's family but a different memory type):
   Graphics / `GL mtrack` 109 → 579 → 1013 MB after 1 / 5 / 10 Cutouts, 975 MB `GL mtrack` still held on the Launcher,
   not released by `RUNNING_CRITICAL`. Repro 2 of 2 (impact run 161 → 557 after 5; isolated run). Not measured on 12-01,
   so whether it is new is unknown. Cutout is in RD's impact list.
2. **Body Reshape (+31 MB/use), People Background opens (+34 MB/open) and Overlay Light Leak (+15 MB/use)** also grow
   native memory (one sequence each, 5 uses); Body Reshape logs `CImageBuffer Memory Leak` once per use.
3. Observation: after Denoise's Cancel the inference still finishes in the background (`isSuccess` logged 3 of 3), result
   discarded. Minor.
4. Observation: Deblur runs cancelled with Back at 0.4 s logged 599 / 477 ms instead of ≈ 1.2 s, yet the result panel still
   opened; unexplained, no visible effect.

## Crash check

- PhotoDirector pids this segment: 12272, 13694, 15410, 16985, 19011, 19887, 21498, 22475, 23665, 26673, 28503 — every
  change was a `terminate` / `launch` by the run; no unplanned restart.
- `logcat -b crash -d`: no PhotoDirector entry (only the vendor `shsusrd` SIGABRT at 09:27, before the run).
- `dumpsys dropbox --print | grep photodirector`: nothing.
- Live logs since 10:00 (seg1, seg2, seg3): 0 FATAL / SIGSEGV / ANR / AndroidRuntime lines. `CImageBuffer Memory Leak
  Detected`: seg1 51, seg2 23, seg3 213.

## Tier

Settings › About › backdoor debug dialog: 「Set to subscriber」 switched OFF, OK (nothing else changed,
`tier-free-dialog.png`); relaunched, Mine shows 「Upgrade to Premium!」 (`mine-free`).

Logs: `logs/seg3-20261204-114525/`. Screenshots in `screenshots/` stay local.

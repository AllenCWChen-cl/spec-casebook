# PHA262026P0186 verify — Edit Room native memory (Deblur / Denoise) on the S23

**Verdict: OK** (verified 2026-12-07 14:28–15:12, phone clock). No QR, no comment, nothing uploaded to the eBug.

- Phone: Samsung S23 SM-S9110 (RFCW2198L7B), Android 16. App 20.19.5 versionCode 90201950, installed 2026-12-07 10:48
  (the v202612041847 build per the orchestrating session; the app's About shows only 20.19.5 / SR PHA261029-01).
  The bug's resolve note says fixed in 20.19.5.v202612041847.
- Test Server ON. Tier: Premium via 「Set to subscriber」 for the run (as on 12-04), set back to Free at the end.
  「Support ScreenShot for free user」 was found OFF (not ON as briefed); left as found. Account: Not signed in.
- Photo: the red-top woman portrait in 00PHDa_Testing_Material (1706 × 2560), same as 12-01 / 12-04.
- Every phase in a fresh process (`terminate` + `launch`). Raw readings: `mem.tsv` (`mem.sh`, MB from
  `dumpsys meminfo`). Processing results / cancels: `p0186-processing-log.txt`. Logs: `logs/`.

## RD's note

- Root cause: Deblur and Denoise attached a bitmap to a CImageBuffer (JNI global ref) and never detached it (≈ 20 MB per
  run); Filter re-registered touch listeners and kept the destroyed Effect panel alive.
- Solution: detach + destroy the CImageBuffer in try/finally in DeblurPanel / DenoisePanel, release temp buffers in
  DenoisePanel and ClairAIDetectHelper, `unInitEventForEffectDegree()` first in `Effect.initEventForEffectDegree()`.
- Might impact: Overlays, People Background, CutoutEditPanel, Body Reshape, live room. No RD / PM comments.
- Kanban: "Fix bitmap and native buffer leaks during processing and cancellation" → cancel paths tested too.
- Spec: none (filed as a memory regression check); held to the bug's own Expect Result.

## Native Heap PSS (MB)

| Phase | Cold Launcher | Editor open | In the editor | Launcher after leaving (+10 s) | After trim RUNNING_CRITICAL | Leak lines | 12-04 (v0909) after trim |
|---|---|---|---|---|---|---|---|
| Baseline: editor opened, no tool | 146 | 176 | — | 163 | **157** | 0 | — |
| **Deblur × 20 (bug's repro)** | 151 | 168 | 255–563, alternating, no trend (run 1 445, run 10 530, run 20 255) | 201 | **202** | 0 | 537 (+18 MB/run, 40 leak lines) |
| **Denoise × 10** | 138 | 164 | 490–558, flat (run 1 492, run 10 529) | 194 | **194** | 0 | 459 (+28 MB/run, 30 leak lines) |
| **Denoise cancel × 20** (5 late taps finished first; 15 cancelled at 2–4 s and near the end), then 1 full run + Apply | 150 | 167 | 477–533, flat | 261 | **219** | 0 | — |
| **Deblur cancel × 20** (18 cancelled at 0.3–0.9 s, 2 finished), then 1 full run + Apply | 149 | 166 | 406–503, flat (cancel 5 458, cancel 20 452) | 287 | **245** | 0 | — (12-04: cancel not possible) |
| Filter × 10 (Vlogger 05, X) — Effect listener part | 149 | 168 | 265 → 345 → 363 | 252 | **216** | 0 | 223 (after 20) |

Original repro (12-01): 149 → 621 MB after 20 Deblur runs, 633 MB after leaving. Today: 202 MB after leaving, 45 MB
above the editor-only baseline and not growing with the number of runs (the in-editor value stays in the same band from
run 2 to run 20). `CImageBuffer Memory Leak Detected` is gone for Deblur and Denoise (0 lines in 70+ runs and cancels;
12-04: 2 per Deblur, 3 per Denoise).

Cancel: both tools show 「Applying Deblur / Denoise」 with a Cancel button (`dbc-during.png`, `dnc-1-before.png`). Cancel
logs `doApplyImageDe…() cancel` → `getImageDe…Buffer : Canceled`, the panel returns to Level 0 with ✓ disabled
(`dbc-after-cancel` is a sample where Deblur had already finished at 0.4 s), and the next full run and Apply work
(`dnc-full-after-cancels.png`, `dnc-applied.png`, `dbc-full-after-cancels.png`, `dbc-applied.png`). Deblur cancel is new
on this build (12-04: X / Back ignored during Deblur).

Logs: 0 FATAL / Fatal signal / SIGSEGV / OutOfMemoryError / ANR lines in the whole session. Deblur 1136–1387 ms per run
(12-04 1173–1288 ms, unchanged).

## Side effects (RD's impact area, one fresh process pid 15847)

| Area | Result | Memory |
|---|---|---|
| Filter (Effect) | works, no crash | above; same as 12-04 (improved state kept) |
| Overlay Effect › Light Leak × 5 | works | 390 → 419, plateau from use 3 |
| Live room (Light Rays: Radical / Parallel / None × 5) | works | 459 → 458, flat |
| Cutout × 1 (background picked) | works (subject cut out, `cut1.png`) | 1 leak line per use, as on 12-04 (P0190) |
| Body Reshape (Width drag) × 5 | works | 370 → 488, ≈ +30 MB/use, 1 leak line per use — **same as 12-04, already filed as PHA262026P0191** |
| People Background open × 3 | opens | 739 → 807, ≈ +34 MB/open — **same as 12-04, P0191** |

No new problem found; Body Reshape / People Background / Cutout memory is unchanged from 12-04 and stays with P0190 /
P0191 (both NewCreated), not P0186.

## Other observations

- PHA262026P0185 (Denoise slows down each run) is still there on this build: 7.3 → 8.6 → 11.3 … 12.0 s in one process.
- Invalid rows in `mem.tsv`: three "Cutout use" rows (tool not opened), "Cutout use 2/3" (colour picker open) and
  "deblur x1: after run 1" (Free tier: the dialog's 「Upgrade to Premium」 opened the subscription page, closed with Back,
  `IAPRefuseCallBack onDismiss`; nothing bought, no Deblur ran).

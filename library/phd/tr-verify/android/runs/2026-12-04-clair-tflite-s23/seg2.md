# Segment 2 of 3: Clair 3.0 / TFLite 2.18.0 regression on the S23 (TR261204-0014 R15)

Phone: Samsung S23 SM-S9110 (RFCW2198L7B), build 20.19.5 (installed 2026-12-04 10:02), Test Server, tier Premium
(left Premium). Run 10:31–10:53 (phone clock). Same process as segment 1 (pid 24799) throughout. No credits spent
(516 before and after; AI Removal PRO switched off so the local Clair inpaint ran, as on 12-01).

## Results

| Feature | What was done | Result | Timing vs 12-01 |
|---|---|---|---|
| Cutout (CT-CUT-01) | Curly-haired woman portrait (All album, same photo as seg1): 1 full run, 10 full opens + 10 opens with X at 0.5–0.7 s, 10 opens with Back at 0.5–0.7 s | **OK.** Clean hair edge, no background left, soft strands kept (`c1`, zoom `_c1z`); editor fine after all opens (`c2-after20`). No crash | Cutout is the server SOD (`AIEditorTaskWorker … generic_sod_v2_1_1_result`), not TFLite: panel → result 2.8–3.8 s (12-01: 2.8 / 3.7 s) |
| AI Removal (CT-RM-01) | PRO off; Smart Select Box over the whole person + Remove; then 15 × select / Remove / Undo (every 3rd with 1 s waits, others 0.2 s) | **OK.** Person removed, background filled, no remnants (`r2-sel`, `r3-removed`). 8 inpaints + 16 InstanceSegmentation decodes, all `apply 0x0` / `Decode result->0`. Undo back to the start restores the original (`r6-undoall`). No crash | Inpaint apply **0.58–0.60 s** (12-01: 0.77–0.89 s) — faster |
| Sky (CT-SKY-01) | Man photo (clear sky) › Effects › Live › Sky › Cloudy 1 › 02; 16 rapid template taps (0.25 s apart); 4 more full enters (2 cancelled with X 0.3 s after the template) | **OK.** Sky replaced, buildings, fur hood and person kept (`sk5`, `sk6-rapid`, `sk7-enter4`). No crash | Sky segmentation **63–96 ms** (5 runs: 72, 63, 72, 86, 96) vs 12-01 99–118 ms |
| Quick Actions › Sky offered? | Quick Actions tab on the same man photo | **Still not offered**: Auto, Subject, Retouch, Background, Presets only (`sk-qa`), same as 12-01 (open question stands) | — |
| Quick Actions (CT-QA-01) | Subject (Cool), Background (Blur), Auto, Retouch: 3 opens each (1 X-cancel + 2 full), plus 2 more X-cancels each at 0.9 / 1.2 s and 1 Back-cancel each at 0.8 s | **OK.** Subject tone on the man only, Background blur keeps him sharp, Auto Basic and Retouch panels fine (`qa-subj-cool`, `qa-bg-blur`, `_qa3`). Back during 「Detecting Background」 closes every panel. No crash | Detection ≈ 2 s before the panel is usable (as before) |
| AI preprocessing (CT-PRE-01) | 8 photo opens with no tab change, then 8 opens + Quick Actions tab (man ×4, two kids ×2, beach woman, sea woman) | **OK, no errors.** Runs when the Quick Actions tab opens (not on photo open; 12-01 also ran on the QA tab). 9 of 9 QA-tab opens: face detect, ObjectSegV3 init, 3 tag detections all `hr 0x0 / hr2 0x0`. Tags: man / beach woman / sea woman `bright_outdoor`, two kids `bright_indoor` (faceNum 2), 2nd and 3rd tag `unknown` | Face detect 87–135 ms (begin → faceNum); ObjectSegV3 init 11–24 ms; tag detection ≈ 100 ms each, first ≈ 320 ms with init (12-01: ≈ 310 ms) |

## New issues

None to file. Observations:

- **Cancel during processing is not possible on Cutout and Quick Actions** (not a regression check failure, no
  crash): while the Cutout spinner runs (≈ 3 s, `c3-processing`) X and Back are ignored (20 of 20); while 「Detecting
  Background」 shows (≈ 2 s, `qa-bg-1.2s`) X is not available (12 of 12 at 0.5–1.2 s), Back works (4 of 4). My
  0.5 s X taps on Quick Actions landed before the panel had slid in (`qa-bg-0.5s`), so those were not real cancels.
  The 12-01 report does not say how its cancels were done.
- Back pressed during Cutout processing is held until the result arrives and then leaves the editor to the photo
  viewer (`LibraryPickerActivity onCreate / showPhotoView` at 10:36:56.9 right after `generic_sod … Done` at
  10:36:56.1); no crash, the edit is not saved.
- Native heap at the end of the segment: 1.18 GB PSS (`dumpsys meminfo`), `CImageBuffer Memory Leak Detected` 23 times
  in this segment's live log — P0186's symptom, segment 3's item.
- `E hr7 : file deletion failed, path: …/cache/_imagebuffer_saved` on every editor open (benign, no effect seen).

## Crash check

- PhotoDirector pid **24799** at the end — unchanged since segment 1 (10:06).
- `logcat -b crash -d`: no PhotoDirector entry (only the vendor `shsusrd` SIGABRT at 09:27, before the run).
- `dumpsys dropbox --print | grep photodirector`: nothing.
- Live log: 0 FATAL / SIGSEGV / ANR / AndroidRuntime lines.

Logs: `logs/seg2-20261204-105341/` (logcat-live.txt, logcat-buffer.txt); live capture restarted for segment 3.
Screenshots in `screenshots/` stay local.

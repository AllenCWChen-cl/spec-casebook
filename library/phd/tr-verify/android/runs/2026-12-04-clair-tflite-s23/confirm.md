# Memory confirmation run (findings A and B from seg3)

Phone: Samsung S23 SM-S9110 (RFCW2198L7B), PhotoDirector 20.19.5 (TR261204-0014), Test Server, **Free tier** (no tool
needed Premium; Body Reshape ran as a Premium try, discarded with X). Run 11:50–12:12 (phone clock). Same photo as seg3
(red-top woman portrait, editor image 1066 × 1600). Every tool in its own fresh process (`terminate` + `launch`).
No credits spent (516 shown in People Background; Generate never pressed). No crash (`logcat -b crash`: no PhotoDirector
entry). Raw rows: `mem-confirm.tsv` (MB; Native Heap PSS / Graphics / GL mtrack / TOTAL PSS). Logs: `logs/confirm-*/`.
Readings: cold Launcher +5 s, editor open, after use 1 / 5 / 10, Launcher after leaving +10 s, after
`am send-trim-memory … RUNNING_CRITICAL` (+6 s).

## A. Cutout (open, pick the transparent background, X) — reproduced 2 of 2 (4 of 4 with seg3)

| Process | Reading | Cold | Editor | Use 1 | Use 5 | Use 10 | Launcher +10 s | After trim |
|---|---|---|---|---|---|---|---|---|
| pid 29453 | GL mtrack | 40 | 46 | 135 | 508 | **991** | **945** | **945** |
| | Graphics | 79 | 105 | 195 | 567 | 1050 | 984 | 984 |
| | Native Heap | 103 | 168 | 284 | 338 | 371 | 299 | 281 |
| | TOTAL PSS | 368 | 459 | 705 | 1204 | 1804 | 1677 | 1639 |
| pid 4441 | GL mtrack | 53 | 63 | 146 | 517 | **991** | **945** | **945** |
| | Graphics | 121 | 116 | 205 | 576 | 1051 | 1013 | 1013 |
| | Native Heap | 157 | 176 | 286 | 342 | 381 | 303 | 289 |
| | TOTAL PSS | 473 | 509 | 717 | 1215 | 1811 | 1705 | 1671 |

- Per use: GL mtrack **+93 to +97 MB** (use 1→5: +93, 5→10: +95–97), linear, identical in both processes.
- Retained: ≈ **900 MB of GL memory** (945 vs 46–63 MB in the editor) on the Launcher and after `RUNNING_CRITICAL`;
  TOTAL PSS stays ≈ 1.65 GB. Native Heap grows modestly (+20 MB/use after use 1) and is partly freed.
- Leak lines: `CImageBuffer Memory Leak Detected` 10 per process (1 per Cutout).
- Matches seg3 (109 → 579 → 1013 MB Graphics, 975 GL mtrack on the Launcher).

## B. Native Heap per tool

| Tool | Cold | Editor | Use 1 | Use 5 | Use 10 | Launcher +10 s | After trim | Per use | Retained vs editor | Leak lines | Reproduced |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Body Reshape (Width, slider up, X), pid 30870 | 106 | 172 | 264 | 447 | 424 | 383 | **374** | +46 MB/use for uses 1–5, then flat (424 at use 10) | **+202 MB** after trim | 10 (1/use) | **Yes, partly**: memory kept after leaving and trim, but growth stops after ≈ 5 uses (seg3's +31 MB/use was a 5-use sample) |
| People Background (open, X, no Generate), pid 444 | 106 | 169 | 255 | 405 | 570 | 533 | **534** | **+38 / +33 MB per open** (1→5, 5→10), linear | **+365 MB** after trim | 0 | **Yes** (seg3: +34 MB/open) |
| Overlay › Light Leak (1st item, X), pid 2347 | 159 | 173 | 214 | 257 | 279 | 198 | **184** | +11 / +4 MB per use, slowing | +11 MB after trim | 0 | **No**: almost all freed on leaving |

Graphics / GL mtrack stayed flat for all three (Body Reshape 21–55 MB GL, People Background 50–119 MB GL back to 59 on
the Launcher, Light Leak 51–79 MB). TOTAL PSS after trim: Body Reshape 668 MB (cold 366), People Background 851
(cold 376), Light Leak 514 (cold 444).

Notes:
- People Background logs 343 `java.io.FileNotFoundException …/SceneReplacement/phdm_202306_SurrealArt_Magazine_0x/content.json`
  stack lines (from `SurrealArtHelper.prepareTemplateExtraInfo`) over the 10 opens; noise, possibly related to repeated
  template set-up per open.
- A first People Background attempt (pid 32043) opened Makeup by mistake (`scrollto` swept onto it); that process was
  discarded and its rows removed; People Background is under Portrait after one toolbar swipe.

## Summary

| Finding | Result |
|---|---|
| A. Cutout keeps ≈ 90 MB GL per use | **Confirmed**, 2 of 2 fresh processes: +93–97 MB GL mtrack per use, 945 MB GL kept after leaving and `RUNNING_CRITICAL`; 1 leak line per use |
| B. People Background +34 MB/open | **Confirmed**: +33–38 MB per open, linear to 10, 534 MB native kept after trim (+365 vs editor); no leak lines |
| B. Body Reshape +31 MB/use | **Partly**: +46 MB/use for 5 uses then plateau; +202 MB native kept after trim; 1 leak line per use |
| B. Overlay › Light Leak +15 MB/use | **Not reproduced**: +4–11 MB/use while in the editor, freed to +11 MB on leaving |

Evidence: screenshots `screenshots/cf-cutout.png` (+ `cf-cutoutb.png`, background picked), `cf-bodyreshape.png`,
`cf-peoplebg.png`, `cf-lightleak.png`; log excerpts `cf-cutout-log.txt`, `cf-bodyreshape-log.txt`,
`cf-peoplebg-log.txt`, `cf-lightleak-log.txt` (meminfo lines with times + relevant logcat lines).

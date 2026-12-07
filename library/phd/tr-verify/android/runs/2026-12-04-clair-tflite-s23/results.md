# Clair 3.0 / TensorFlow Lite 2.18.0 regression on the S23 — TR261204-0014 (R15), 2026-12-04

Requested by the user in chat (2026-12-04): verify the TR261204-0014 item "Update eModule version to update clair"
([eModule]Photo\Clair 3.0\Android\11930, External_Tensorflow_Lite\11930_2.18.0_android) on the S23. Scope from RD's
note: face detection / live makeup, cutout, sky replacement, removal, denoise / deblur, body reshape, blur effects,
Quick Action, AI preprocessing; output quality, performance and crashes during repeated use and cancellation.
Same scope as the 2026-12-01 run (`../2026-12-01-clair-tflite-s23/results.md`, build 202611301952), plus rechecks of
the bugs filed then: PHA262026P0184, P0185, P0186. No QR. Filed 2026-12-04 on TR261204-0014 after a
confirmation run in fresh processes (`confirm.md`): observation 1 → PHA262026P0190 (Cutout GL memory), observation 2
→ PHA262026P0191 (People Background and Body Reshape native memory; Overlay Light Leak dropped, it is freed in a fresh
process). Batch `library/phd/tr-verify/android/ebugs/2026-12-04-clair-tflite-r15/`.

Phone: Samsung S23 (SM-S9110, RFCW2198L7B, Android 16). App 20.19.5, versionCode 90201950, installed 2026-12-04
10:02:44, APK MD5 `4875de4d1901c57e8ae569225ea27b6a`. About shows only 20.19.5 / SR PHA261029-01, so the build
number 202612040909 was not read in the app (compare the MD5 with the TR's Cyberlink.MD5 if proof is needed).
Tier: Premium via 「Set to subscriber」 for the run, set back to Free at the end. No credits spent (516 → 516).
Run in three segments: `seg1.md`, `seg2.md`, `seg3.md`; raw memory readings `mem.tsv`, Denoise timings
`p0185-timings.txt`.

## Summary

- **No crash or ANR** in any feature over the three segments (crash buffer, dropbox, live logcat).
- **PHA262026P0184 (camera live makeup missing from the saved photo): OK.** 6 of 6 photos of the tester's face,
  front camera, Auto-Retouch on and off, keep lipstick and eyeshadow (`screenshots/_caps.png`); after each shutter
  the captured frame now finds the face (`face_num: 1`, `is_face_detected... 1`; 12-01: 0). RD's "pan away right
  after the shutter" was approximated by switching to the back camera after the shutter (makeup kept); a real pan
  was not done.
- **PHA262026P0185 (Denoise slower each run): Fail.** 4 fresh processes, each 7.3–7.7 s on the first run, 11.4–16.1 s
  by run 4–5 (+57 % to +110 %); thermal status 0 throughout. Same as 12-01.
- **PHA262026P0186 (Edit Room native memory not freed): Fail for Deblur and Denoise, Filter improved.** Native Heap
  PSS per run: Deblur +18 MB (12-01 +17–20), Denoise +28 MB, both kept after leaving the editor and after
  `RUNNING_CRITICAL` trim (Launcher 537 / 459 MB vs cold 99–149 MB); Filter ≈ +2.5 MB and Launcher 223 MB (12-01:
  394 MB). `CImageBuffer Memory Leak Detected` 2 per Deblur, 3 per Denoise, 0 per Filter.
- **New observations (not filed):**
  1. Cutout keeps about 90 MB of GPU (GL) memory per use: 109 → 579 → 1013 MB after 1 / 5 / 10 Cutouts, 975 MB still
     held on the Launcher after trim (2 of 2). Not measured on 12-01.
  2. RD's P0186 impact area also grows native memory per use: Body Reshape +31 MB (one leak line per use), People
     Background +34 MB per open, Overlay › Light Leak +15 MB. Live room not exercised.
  3. Cancel during processing: Cutout (X / Back ignored, 20 of 20; Back leaves after the result arrives, unsaved),
     Quick Actions (X ignored 12 of 12, Back works), Deblur (X / Back ignored 5 of 5), Denoise (X / Back ignored,
     the dialog's Cancel works but processing still finishes in the background). 12-01 did not record how cancels
     were done, so whether this changed is not known.
  4. Tapping X within ~0.5 s of opening a Beautify tool is often ignored (5 of 9).
- **Open question kept from 12-01:** Quick Actions does not offer Sky on the man-with-blue-sky photo.

## Per feature

| Feature | What was done | Result | vs 12-01 |
|---|---|---|---|
| Face detection (photo) | Beautify Auto, Reshape V-line, Makeup; 9 opens / cancels | OK | same |
| Live makeup (camera) | Front camera on the tester; 6 photos; 20 rapid style taps, 6 switches, 3 Home / reopen | OK, makeup in every saved photo (P0184 fixed) | fixed |
| Body Reshape | Width up; 8 opens, half cancelled | OK; pose 378–439 ms | 336 ms |
| Blur Tool | Auto; 8 opens, half cancelled | OK | same |
| Cutout | 1 + 30 opens | OK, clean hair edge; 2.8–3.8 s (server) | same |
| AI Removal | Select box + Remove, 15 × select / Remove / Undo | OK; inpaint 0.58–0.60 s | faster (0.77–0.89 s) |
| Sky replacement | Cloudy 1 › 02; 16 rapid taps; 4 enters | OK; sky seg 63–96 ms | faster (99–118 ms) |
| Quick Actions | Subject, Background Blur, Auto, Retouch; 3 opens each | OK; detection ~2 s | same |
| AI preprocessing | 9 Quick Actions tab opens | OK; face 87–135 ms, ObjectSegV3 init 11–24 ms, tags ~100 ms | same |
| Deblur | 20 runs + 10 cancel tries | OK, sharper; 1173–1288 ms | same |
| Denoise | runs + 6 cancel tries | OK output; slows down (P0185) | same |

Screenshots, captures and logs are local only (`screenshots/`, `captures/`, `logs/`).

# Segment 1 of 3: Clair 3.0 / TFLite 2.18.0 regression on the S23 (TR261204-0014 R15)

Phone: Samsung S23 SM-S9110 (RFCW2198L7B, Android 16), Test Server. Run 2026-12-04 10:06–10:32 (phone clock).

## Build and tier

- **Build:** the app shows only `Version: 20.19.5` and `SR number: PHA261029-01` in Settings › About (screenshot
  `about.png`); the string 202612040909 is not shown anywhere in the app. `build`: versionName 20.19.5, versionCode
  90201950, **lastUpdateTime 2026-12-04 10:02:44** (installed today, before the run). Installed base.apk MD5
  `4875de4d1901c57e8ae569225ea27b6a` (208,874,595 bytes); `libtensorflowlite_c.so` carries version string 2.18.0.
  202612040909 could not be confirmed from the app itself; compare the MD5 with the TR's APK if needed.
- **Tier:** About › debug dialog 「Set to subscriber」 turned ON (nothing else changed, `tier-dialog.png`); Mine shows
  「Hello VIP!」 (`tier-mine.png`). **Left Premium** for segment 3.

## Results

| Feature | What was done | Result |
|---|---|---|
| Face detection (photo) | Woman portrait › Portrait › Beautify Auto, Reshape V-line, Makeup Classic Red 04 + Lavender; then 9 opens of Auto / Reshape / Makeup (5 closed at 0.5 s, 4 at 3 s) | **OK.** Face box on the face, V-line slims the chin, lipstick and eyeshadow on lips/eyes (`b2-auto`, `b5-vline`, `b7-makeup`). 30 × `doClairFaceDetect2 faceNum 1`. No crash. Minor: an X tapped within ~0.5 s of opening a Beautify tool is ignored about half the time (needs a second tap); not a crash |
| Live makeup, camera (P0184) | Front camera on the tester's real face, Lipstick Classic Red 04 + Eyeshadow Lavender. 5 photos with a face: 3 Auto-Retouch ON (10:13:42, 10:30:14, 10:30:19), 2 OFF (10:30:35, 10:30:41) + 1 shutter-then-switch-camera (10:30:51); 2 more shots with no face in front (phone on the desk) | **OK — makeup is in every saved photo with a face (6 of 6)** (`captures/`, contact sheet `screenshots/_caps.png`). Auto-Retouch ON photos visibly smoother than OFF. Log after each shutter: `doClairLiveFaceDetect ResetTracking` → `face_num: 1` → `setClairFaceLandmarks face_count: 1` → `is_face_detected... 1` on the export thread (12-01: `face_num: 0` / `is_face_detected... 0` every time) |
| Camera stress | 20 rapid lipstick-style taps (adb input, 0.15 s apart), 6 front/back switches, 3 × Home + reopen | No crash, same process throughout; makeup still follows the face after all of it (`cam10-after-home.png`). Leaving and re-entering Camera resets the makeup to None (same as 12-01) |
| Body Reshape | Man photo (00PHDa_Testing_Material), Width to 100; 8 opens, 4 cancelled at 0.5 s, 4 full + Width drag | **OK.** Body widened (`br3a`/`br3b`, `_cmp_br.png`). Person detection 40–80 ms, pose estimation 378–439 ms (12-01: 336 ms). Cancelled opens start no detection. No crash. (On the beach photo with a small crouching man and on a street photo the tool stays greyed with a toast — not a regression check, noted only) |
| Blur Tool | Effects › Blur Tool › Auto (Foreground 75) on the man photo; 8 opens, 4 cancelled at 0.5 s | **OK.** Subject sharp, background blurred (`bl2`, `bl3`). ObjectSegV3 init 18–68 ms, 9 segmentation runs. No crash |

## P0184 verdict: **OK (fixed)**

- Saved photos with makeup: `captures/2026-12-04-10-13-43-515.jpg`, `p3-arON-…10-30-15-920.jpg`,
  `p4-arON-…10-30-21-006.jpg`, `p5-arOFF-…10-30-37-399.jpg`, `p6-arOFF-…10-30-42-564.jpg`,
  `p7-shut-then-switch-…10-30-52-573.jpg`.
- Log, first shutter: `10:13:42.894 doClairLiveFaceDetect ResetTracking 0x0` → `10:13:42.916 face_num: 1` →
  `10:13:43.009 setClairFaceLandmarks face_count: 1` → `10:13:43.010 setLipstickProfile` →
  `10:13:43.065 is_face_detected... 1`; the same pattern (`face_num: 1`) after the five 10:30 shutters.
- Shots with no face in front (`p2-…10-14-24-666.jpg`, `p3-ar-default-…10-15-54-492.jpg`, ceiling) give
  `face_num: 0` and no makeup, as expected.
- **RD's variant (shutter, then pan off the face) was not done with a real pan:** the phone is on the desk/held by the
  tester and the agent cannot move it. Proxy done instead: shutter then an immediate front→back camera switch
  (adb tap ~0 s after the shutter): makeup still in the saved photo, `face_num: 1` after the shutter. A real pan by the
  tester is still open if wanted.

## New issues

- None that need filing. Observation only: closing a Beautify tool with X within ~0.5 s of opening it is ignored in
  about half the tries (5 of 9 at 0.5 s; 0 of 4 at 3 s); a second tap closes it.
- `CImageBuffer Memory Leak Detected` printed 51 times this segment (P0186's symptom, segment 3's item).

## Crash check

- PhotoDirector process 24799 alive from 10:06 to the end of the segment (no restart).
- `logcat -b crash -d`: no PhotoDirector entry (only a vendor `shsusrd` native crash at 09:27, before the run).
- `dumpsys dropbox --print | grep -i -A3 photodirector`: nothing; no PhotoDirector crash or ANR since 10:00.
- Live logcat: no FATAL / SIGSEGV / ANR lines.

Logs: `logs/seg1-*` (live capture since 10:06 keeps running). Screenshots and captures stay local.

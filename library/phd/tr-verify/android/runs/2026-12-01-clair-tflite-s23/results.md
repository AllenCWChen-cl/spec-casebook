# Clair 3.0 / TensorFlow Lite 2.18.0 regression on the S23 (PhotoDirector Android 20.19.5)

Requested by the user in chat (2026-12-01): regression after the eModule update for the Google Play native crash in
`libtensorflowlite_c.so` (Clair 3.0 Android 11930, External_Tensorflow_Lite 11930_2.18.0_android). Scope from the
note: face detection / live makeup, cutout, sky replacement, removal, denoise / deblur, body reshape, blur effects,
Quick Action, AI preprocessing; output quality, performance and crashes during repeated use and cancellation.
Filed 2026-12-01 on TR261130-0103: Issue 1 → PHA262026P0184, Issue 2 → PHA262026P0185, Issue 3 → PHA262026P0186 (batch `library/phd/tr-verify/android/ebugs/2026-12-01-clair-tflite/`). No QR.

Phone: Samsung S23 (SM-S9110, RFCW2198L7B, Android 16), Test Server. Build: 20.19.5 (versionCode 90201950, SR
PHA261029-01), installed 2026-12-01 09:36. The APK carries `libtensorflowlite_c.so` with version string 2.18.0
(plus libclair.so, libUIClair.so, libtensorflowlite_jni.so, libtensorflowlite_gpu_jni.so); every model in the log
is loaded through that library (`TfLiteIE::Init`, XNNPack delegate).
Tier: Free at start; switched to Premium (Settings › About debug 「Set to subscriber」) at 10:12 so Deblur / Denoise
could be repeated; switched back to Free at the end (Mine shows 「Upgrade to Premium!」).

## Summary

- **No crash** in any feature, in about 250 AI runs with repeated use and cancel mid-processing. The S23 crash
  buffer has no PhotoDirector entry on 2026-12-01 (the only one is the 11-30 SIGSEGV from 20.19.0, P0182).
- **Issue 1, candidate bug: Camera live makeup is not in the saved photo.** The preview shows lipstick and
  eyeshadow on the face, but every photo saved (4 of 4, Auto-Retouch ON and OFF) has no makeup. After the shutter,
  the app runs `doClairLiveFaceDetect ResetTracking` on the captured frame and gets `face_num: 0` /
  `is_face_detected... 0`, so no makeup is drawn. Just before the shutter the preview frames report `face_num: 1`.
  In the photo editor, the same saved JPG finds the face (`doClairFaceDetect2 faceNum 1`) and Makeup › Lipstick
  applies correctly. **Reproduced with a real face (11:13, Free tier, free items Classic Red 04 + Lavender):** the
  preview showed red lips and purple eyeshadow on the tester's face, all 3 saved photos have none, and each shutter
  is followed by `is_face_detected... 0` (7 of 7 photos so far, printed and real face). Not compared with the
  build before the update.
- **Issue 2, observation: Denoise gets slower in the same process.** 7.1–7.5 s on the first run, then 8.5–9.6,
  11.4–11.6, 11.8–12.1 s (two rounds, each after an app restart). After a 100 s idle (AP 45 → 36.5 °C) still 11.3 s,
  so not thermal; the thread count stays flat (210–234, 33 native). A fresh process is back to about 7.5 s.
  Deblur does not slow down (50 runs, 1.09–1.28 s).
- **Issue 3, observation: native memory is not released by the editor.** Native Heap PSS grows by about one
  full-size image per tool use and stays after leaving the editor: Deblur ≈ +17–20 MB per run (1706 × 2560 RGBA),
  Filter (no AI) ≈ +11 MB per run; after 20 Filter runs the Launcher still holds 394 MB (cold Launcher 77 MB).
  Max seen 1.28 GB after 50 Deblur runs, no crash. The log repeats `CImageBuffer Memory Leak Detected !!!
  m_bitmap = …` (89 times by 10:40). Non-AI tools leak too, so this is not specific to Clair / TFLite; whether it
  is new needs the previous build.
- **Question: Quick Actions › Sky did not appear** for the 00PHDa_Testing_Material photo of a man in front of a
  clear blue sky (image tag `bright_outdoor`); the build has `quick_action_feature_sky`. Whether Sky should show
  there is not known (no spec here); Effects › Live › Sky replaces the sky on the same photo.

## Per feature

| Feature | What was done | Result |
|---|---|---|
| Face detection (photo) | Portrait › Beautify Auto, Reshape V-line, Makeup lipstick + eyeshadow (red-top woman) | OK. Face box, reshape and makeup land on the face |
| Live makeup (camera) | Front camera on a printed face: lipstick Classic Red 04, eyeshadow Lavender / Blue; 20 rapid style taps, 6 camera switches, 3 Home / reopen, 10 + 7 Auto-Retouch toggles; 5 photos taken | Live preview OK: 199 of 200 frames detect the face, makeup follows the face after every switch. **Saved photos have no makeup (Issue 1).** No crash |
| Cutout | 1 + 20 opens, half cancelled at 0.5–0.7 s | OK. Clean hair edge; no crash |
| AI Removal | Smart Select Box on the whole person + Remove, then 15 × select / Remove / Undo (every 3rd with 1 s waits) | OK. 9 full inpaints + 16 segmentations, person removed (a few hair strands left at the edge); no crash |
| Deblur | 1 + 10 (half cancelled at 0.4 s) + 20 + 50 runs | OK. Sharper output; 1.1–1.3 s every run; no crash |
| Denoise | 1 + 6 (half cancelled at 2 s) + 4 + 4 + 1 runs | OK output; **slows down in the same process (Issue 2)**; no crash |
| Body Reshape | Man photo, model download, Width up; 8 opens (half cancelled at 0.5 s) | OK. Pose estimation 336 ms, width changes the body; no crash |
| Blur Tool | Effects › Blur Tool › Auto (Foreground); 8 opens, half cancelled | OK. Subject sharp, background blurred; no crash |
| Quick Actions | Subject (Cool), Background (Blur, Heart at 98), Auto, Retouch; 3 opens each, 1 cancelled fast | OK. Subject mask correct; no crash |
| Sky replacement | Effects › Live › Sky › Cloudy 1 › 02 on the man photo; 16 rapid template taps; 4 more full enters (2 cancelled) | OK. Sky segmentation 99–118 ms, sky replaced, buildings and person kept; no crash. Quick Actions › Sky not offered (question) |
| AI preprocessing | Photo-open tag detection, face detect, ObjectSegV3 person seg (logs) | Runs on every open, no errors. Woman photo tagged `bright_indoor` (outdoor bokeh), later `dark_indoor` after Deblur/Denoise; man photo `bright_outdoor` |

## Evidence

Screenshots in `screenshots/` (local only): b1–b7 (beautify / makeup), c5 c7 (cutout), _cmp_r (removal), db3
_cmp_dn (deblur / denoise), qa-* (quick actions), bl2 (blur), br1–br3 _cmp_br (body reshape), sk5–sk7 (sky),
cam12–cam15 (live makeup preview), cap-*.jpg and cam-capture.jpg (saved photos without makeup), _caps.png (their
faces), mk2 / _mk2z (same JPG with lipstick in the editor). Logs: `logs/` (live logcat from 10:01).

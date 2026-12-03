# Clair 3.0 / TensorFlow Lite 2.18.0 regression (Android) — eBug drafts, TR261130-0103, PhotoDirector 20.19.5

**Source:** regression run `library/phd/tr-verify/android/runs/2026-12-01-clair-tflite-s23/` (user request 2026-12-01: regression after the eModule update for the Google Play native crash in `libtensorflowlite_c.so`, [eModule]Photo\Clair 3.0\Android\11930 and External_Tensorflow_Lite\11930_2.18.0_android). Samsung S23 (SM-S9110) / Android 16 through Appium / UiAutomator2 and adb, Test Server. Build 20.19.5 (versionCode 90201950, SR PHA261029-01), installed 2026-12-01 09:36; TR261130-0103 (R13) names 20.19.5.v202611301952 (the build string itself was not read inside the app). Not a spec agent v2 table run: no cases.csv rows and no spec for these screens in this repo.

**Status:** filed 2026-12-01 on TR261130-0103 — ISS-CT-01 → PHA262026P0184, ISS-CT-02 → PHA262026P0185, ISS-CT-03 → PHA262026P0186 (Filed by: WILLY_WU, API), as drafted (user: 「File as drafted」). Creator WILLY_WU, API, source tag `[AIAgent]`, PhotoDirector Mobile for Android: from the newest PHD-A batch (2026-11-30, AI Removal crash) — confirm. All three are Functional, BugBelong RD.

Rules: one action per Repro step, at least one image per entry, the log excerpt attached to each, no video. Spec Link: none of the three has a spec (an eModule regression), so it is waived per entry as in the 2026-11-30 batch. Dedupe per OS: see dedupe.txt (no Android duplicate found).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-CT-01 — Camera makeup shown in the preview is missing from the saved photo  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** results.md Issue 1  ·  **Reproduce:** 7/7  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Reproduced 7 of 7: 4 photos of a printed face (11:03–11:04, Premium, Auto-Retouch ON and OFF) and 3 of the tester's real face (11:13, Free, free items Classic Red 04 + Lavender), so neither the tier nor Auto-Retouch matters. Log: until the shutter every preview frame reports `face_num: 1`; after `Camera_Shutter_Tap` the app runs `RotateFlip()`, then `doClairLiveFaceDetect ResetTracking` → `face_num: 0` → `setClairFaceLandmarks face_count: 0` → `is_face_detected... 0` on the captured frame, so no makeup is drawn on the saved photo. The same saved JPG opened in Edit › Portrait › Makeup is detected (`doClairFaceDetect2 faceNum 1`) and lipstick applies, so the still-image detector works; only the camera's capture path fails. The capture path uses the FaceTracking v3 models loaded through the updated `libtensorflowlite_c.so`, so this is likely from the Clair / TFLite update, but the build before the update was not tested on this phone (it can't be installed without replacing 20.19.5). Live preview stays correct through 20 rapid style taps, 6 camera switches and 3 Home / reopen. Severity S2: the feature's output is wrong every time, no crash.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Camera: Live makeup shown in the preview is missing from the saved photo
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Camera on the Launcher
3. Point the camera at a face
4. Tap Makeup
5. Tap Classic Red 04 in Lipstick
6. Tap Eyeshadow
7. Tap Lavender
8. Tap the shutter button
9. Open the saved photo in the gallery
10. Check the result

Result:
The preview shows the lipstick and eyeshadow, but the saved photo has no makeup (7 of 7 photos).
摘要：預覽有口紅和眼影，但存下的照片沒有任何妝容（7 張全部）。
{20.19.5_ct01_preview_makeup.jpg}
{20.19.5_ct01_saved_no_makeup.jpg}
{20.19.5_ct01_capture_log.txt}

Expect Result:
The saved photo has the same makeup as the preview.
摘要：存下的照片應有與預覽相同的妝容。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server
Spec Link: none (regression after the Clair 3.0 / TensorFlow Lite 2.18.0 eModule update; no camera spec on file)
<Claude Reviewed>
```

**Images:** `20261201_eBug_drafts_Clair-TFLite_20.19.5_images/01_ISS-CT-01/`

---

## 2. ISS-CT-02 — AI Denoise gets slower with each run in the same app session  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** results.md Issue 2  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Three rounds, each in a fresh process: 7.1 → 8.5 → 11.4 → 11.4 → 11.8 s; 7.5 → 9.6 → 11.6 → 12.1 s; 7.4 → 8.8 → 9.6 → 11.5 s (`getImageDenoiseBuffer : isSuccess:true … ms`, all w = 1279, h = 1920). Not thermal: after 100 s idle (AP 45.0 → 36.5 °C, thermal status 0) the next run still took 11.3 s; a restart brings it back to about 7.5 s. Thread count stays flat (210–234), so no leftover worker threads. Each run reinitialises `ImageDenoise` and `ImageDenoise_PersonSeg` (`TfLiteIE::Init`) and ends with uninit. AI Deblur in the same conditions does not slow down (50 runs, 1.09–1.28 s), so it is specific to Denoise. Not compared with the build before the update. Severity S3: the result is correct, only slower (about +60 %).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI_Denoise: Processing gets slower with each run (7.5 s to 12 s) until the APP restarts
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit on the Launcher
3. Select a portrait photo
4. Tap the Enhance tab
5. Tap Denoise
6. Tap Denoise in the dialog
7. Wait until the result is shown
8. Tap X
9. Repeat steps 5 to 8 three times
10. Check the processing time of each run

Result:
Each Denoise run takes longer than the last: 7.5, 9.6, 11.6 and 12.1 s; only an APP restart brings it back.
摘要：每次 Denoise 都比上一次久（7.5→12.1 秒），只有重開 APP 才恢復。
{20.19.5_ct02_denoise_times.jpg}
{20.19.5_ct02_denoise_log.txt}

Expect Result:
Every Denoise run on the same photo takes about the same time as the first.
摘要：同一張照片每次 Denoise 的時間應與第一次相近。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server
Spec Link: none (regression after the Clair 3.0 / TensorFlow Lite 2.18.0 eModule update; no Denoise spec on file)
<Claude Reviewed>
```

**Images:** `20261201_eBug_drafts_Clair-TFLite_20.19.5_images/02_ISS-CT-02/`

---

## 3. ISS-CT-03 — Edit Room keeps an image buffer per tool use; native memory is not released  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** results.md Issue 3  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Native Heap PSS (`dumpsys meminfo`): Deblur grows about 17–20 MB per run, the size of one 1706 × 2560 RGBA buffer; Filter, which uses no AI, about 11 MB per run. Neither is given back when the Edit Room closes or on `send-trim-memory RUNNING_CRITICAL`. Peak 1.28 GB after 50 Deblur runs in one process, with no crash and every run successful. The log repeats `CImageBuffer Memory Leak Detected !!! m_bitmap = …` (89 times by 10:40). Because a non-AI tool leaks too, this is probably not from the Clair / TFLite update and may be older; the build before the update was not tested. On a phone with less RAM this could end in an out-of-memory kill. Severity S3: no visible failure yet on the S23.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Edit_Room: Native memory grows with each Deblur or Filter use and is not freed after leaving
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit on the Launcher
3. Select a photo
4. Tap the Enhance tab
5. Tap Deblur
6. Tap Deblur in the dialog
7. Wait until the result is shown
8. Tap X
9. Repeat steps 5 to 8 nineteen times
10. Leave the Edit Room
11. Run adb shell dumpsys meminfo com.cyberlink.photodirector
12. Check the Native Heap value

Result:
Native Heap grows from 149 MB to 621 MB after 20 Deblur runs and stays at 633 MB after leaving the Edit Room.
摘要：Deblur 20 次後 Native Heap 由 149 增至 621 MB，離開編輯後仍有 633 MB。
{20.19.5_ct03_native_heap.jpg}
{20.19.5_ct03_memory_log.txt}

Expect Result:
Native memory returns to about its starting level after each tool closes and after leaving the Edit Room.
摘要：每次關閉工具及離開編輯後，Native 記憶體應回到接近起始值。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server
Spec Link: none (memory regression check after the Clair 3.0 / TensorFlow Lite 2.18.0 eModule update; no spec on file)
<Claude Reviewed>
```

**Images:** `20261201_eBug_drafts_Clair-TFLite_20.19.5_images/03_ISS-CT-03/`

---

## Not raised (for the record)

| Finding | Why not raised |
|---|---|
| Quick Actions › Sky not offered on a photo with a clear sky (results.md Question) | User decided 2026-12-01: draft only Issues 1–3; a spec question for PM, kept in results.md |
| Woman photo tagged `bright_indoor` / `dark_indoor` by the image-tag detector | Observation only; no visible effect found |
| Removal leaves a few hair strands at the edge after removing a whole person | Quality limit of the removal, not a regression |

## Reconciliation against the report

| Step | Count |
|---|---|
| results.md issues and questions | 4 (Issue 1, 2, 3, Question) |
| − Question (Quick Actions › Sky), not raised on the user's decision | 3 |
| = entries in this doc | 3 |

### Row-by-row map

| results.md row | Entry |
|---|---|
| Issue 1, camera makeup not saved | 1 (ISS-CT-01) |
| Issue 2, Denoise slows down | 2 (ISS-CT-02) |
| Issue 3, native memory not released | 3 (ISS-CT-03) |
| Question, Quick Actions › Sky | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3 |
| PM | — |

### Filing order

**1**, **2**, **3**. Nothing is filed until the review page's decisions come back.

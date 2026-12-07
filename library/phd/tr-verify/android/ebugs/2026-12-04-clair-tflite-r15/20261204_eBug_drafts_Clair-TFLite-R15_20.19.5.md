# Clair 3.0 / TensorFlow Lite 2.18.0 regression R15 (Android) — eBug drafts, TR261204-0014, PhotoDirector 20.19.5

**Source:** regression run `library/phd/tr-verify/android/runs/2026-12-04-clair-tflite-s23/` (results.md, seg3.md, confirm.md; user request 2026-12-04: verify the TR261204-0014 item "Update eModule version to update clair", [eModule]Photo\Clair 3.0\Android\11930 and External_Tensorflow_Lite\11930_2.18.0_android, on the S23). Samsung S23 (SM-S9110) / Android 16 through Appium / UiAutomator2 and adb, Test Server. Build 20.19.5 (versionCode 90201950), installed 2026-12-04 10:02; TR261204-0014 (R15) names 20.19.5.v202612040909 (About shows only 20.19.5; APK MD5 4875de4d1901c57e8ae569225ea27b6a). Not a casebook table run: no cases.csv rows and no spec for these screens in this repo.

**Status:** filed 2026-12-04 on TR261204-0014 — ISS-CR-01 → PHA262026P0190, ISS-CR-02 → PHA262026P0191 (Filed by: WILLY_WU, API). Drafted 2026-12-04; the user asked to file findings 1 and 2 of the run (「把1跟2發bug」). Creator WILLY_WU, API, source tag `[AIAgent]`, PhotoDirector Mobile for Android: from the newest PHD-A batch (2026-12-01, Clair / TFLite) — confirm. Both are Functional, BugBelong RD. A third candidate (Overlay › Light Leak native memory) was dropped: in a fresh process it went back to 184 MB after leaving (confirm.md).

Rules: one action per Repro step, at least one image per entry, the log excerpt attached to each, no video. Spec Link: none of the two has a spec (an eModule regression), so it is waived per entry as in the 2026-12-01 batch. Dedupe per OS: see dedupe.txt (no Android duplicate; PHA262026P0186 related, it covers Deblur and Filter only).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-CR-01 — Cutout keeps about 90 MB of graphics memory per use; it is not freed after leaving  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** results.md new observation 1, confirm.md A  ·  **Reproduce:** 4/4  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** `dumpsys meminfo` GL mtrack in two fresh processes (confirm run, Free tier): editor 46 / 63 MB → after Cutout 1, 5, 10: 135 / 146, 508 / 517, 991 / 991 MB → Launcher after leaving 945 / 945 MB → after `am send-trim-memory RUNNING_CRITICAL` still 945 / 945 MB (Graphics 984 / 1013 MB, TOTAL PSS 1639 / 1671 MB). +93–97 MB per Cutout, a straight line. Also seen twice in seg3 (109 → 579 → 1013 MB Graphics after 1 / 5 / 10, 990 on the Launcher). Native Heap does not grow much (~280–300 MB on the Launcher). One `CImageBuffer Memory Leak Detected` line per Cutout. Cutout is in RD's impact list of PHA262026P0186 (CutoutEditPanel), but P0186 is about native memory for Deblur and Filter; this is GL memory. Not measured on 12-01 (build 202611301952), so whether it is new is unknown. No crash on the S23 (8 GB RAM); a phone with less memory could be killed. Severity S3: no visible failure yet.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Cutout: Each use keeps about 90 MB of graphics memory, not freed after leaving the Editor
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit on the Launcher
3. Select a portrait photo
4. Tap the Edit tab
5. Tap Cutout
6. Wait until the cutout is shown
7. Tap a background color
8. Tap X
9. Tap Discard
10. Repeat steps 5 to 9 nine times
11. Leave the Editor to the Launcher
12. Run adb shell dumpsys meminfo com.cyberlink.photodirector
13. Check the GL mtrack and Graphics values

Result:
GL memory grows 90 MB per Cutout (46 to 991 MB in 10 uses); 945 MB stays held on the Launcher.
摘要：每次 Cutout 多佔約 90 MB 繪圖記憶體（10 次達 991 MB），回首頁後仍佔 945 MB。
{20.19.5_cr01_cutout_gl_memory.jpg}
{20.19.5_cr01_cutout_room.jpg}
{20.19.5_cr01_cutout_memory_log.txt}

Expect Result:
Cutout's graphics memory is released when Cutout closes and does not stay after leaving the Editor.
摘要：關閉 Cutout 後應釋放其繪圖記憶體，不應隨使用次數增加或在離開編輯後仍被佔用。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server
Related: PHA262026P0186 (native memory of Deblur and Filter).
Spec Link: none (regression after the Clair 3.0 / TensorFlow Lite 2.18.0 eModule update; no Cutout memory spec on file)
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Clair-TFLite-R15_20.19.5_images/01_ISS-CR-01/`

---

## 2. ISS-CR-02 — People Background and Body Reshape keep native memory after leaving the Editor  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** results.md new observation 2, confirm.md B  ·  **Reproduce:** 2/2 (People Background), 2/2 (Body Reshape)  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Native Heap PSS, each tool in its own fresh process (confirm run, Free tier, no Generate, no credits): People Background (open, X) editor 169 → 255 / 405 / 570 MB after 1 / 5 / 10 opens (+33–38 MB per open, straight line) → Launcher 533 → after trim 534 MB. Body Reshape (Width slider up, X, Discard) editor 172 → 264 / 447 / 424 MB → Launcher 383 → after trim 374 MB; it grows +46 MB per use for 5 uses, then stays flat, and logs one `CImageBuffer Memory Leak Detected` per use. Seg3 (one shared process, 5 uses each) gave People Background +34 MB per open, Body Reshape +31 MB per use. For comparison, Overlay › Light Leak in a fresh process goes back to 184 MB, and Filter (fixed by P0186) to 223 MB. Both tools are in RD's impact list of PHA262026P0186 ("Overlays, PeopleBackground, CutoutEditPanel, BodyReshape, live room"); P0186 itself (Deblur, Filter) is still open, so this is filed as its own ticket naming it. People Background also logs 343 `FileNotFoundException …/SceneReplacement/phdm_202306_SurrealArt_Magazine_0x/content.json` lines over 10 opens (noise?). Severity S3: no visible failure on the S23.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Edit_Room: People Background and Body Reshape keep native memory after leaving the Editor
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit on the Launcher
3. Select a portrait photo
4. Tap the Portrait tab
5. Tap Background
6. Wait until the backgrounds are shown
7. Tap X
8. Repeat steps 5 to 7 nine times
9. Leave the Editor to the Launcher
10. Run adb shell dumpsys meminfo com.cyberlink.photodirector
11. Check the Native Heap value
12. Relaunch the APP
13. Repeat steps 2 to 4
14. Tap Body Reshape
15. Drag the Width slider to the right
16. Tap X
17. Tap Discard
18. Repeat steps 14 to 17 nine times
19. Repeat steps 9 to 11

Result:
Native Heap stays at 534 MB after 10 People Background opens and 374 MB after Body Reshape (editor: 170 MB).
摘要：離開編輯後 People Background 仍佔 534 MB，Body Reshape 仍佔 374 MB。
{20.19.5_cr02_native_heap.jpg}
{20.19.5_cr02_people_background.jpg}
{20.19.5_cr02_body_reshape.jpg}
{20.19.5_cr02_memory_log.txt}

Expect Result:
Both tools release their native memory on close, so it returns near the Editor's level after leaving.
摘要：兩個工具關閉後應釋放原生記憶體，離開編輯後回到接近原本用量。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server
Related: PHA262026P0186 (Deblur and Filter; its impact list names PeopleBackground and BodyReshape).
Spec Link: none (regression after the Clair 3.0 / TensorFlow Lite 2.18.0 eModule update; no memory spec on file)
<Claude Reviewed>
```

**Images:** `20261204_eBug_drafts_Clair-TFLite-R15_20.19.5_images/02_ISS-CR-02/`

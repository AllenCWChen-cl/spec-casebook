# AI Removal crash (Android) — eBug drafts, crash hunt requested by the user, TR261124-0075, PhotoDirector 20.19.0 build 90201902

**Source:** ad-hoc crash hunt `library/phd/batch-editing/android/runs/2026-11-30-crash-pixel8a/` (user request 2026-11-30: AI Removal and Batch Edit reported as crash-prone), Google Pixel 8a / Android 16 through Appium / UiAutomator2 and adb, Test Server, Premium. Build 20.19.0.v202611241937 (R11, versionCode 90201902), the TR's own build. Not a spec agent v2 table run: no cases.csv rows (AI Removal has no table or spec in this repo).

**Status:** filed 2026-11-30 on TR261124-0075 — ISS-RM-01 → PHA262026P0182 (Filed by: WILLY_WU, API), as drafted (user: 「照草稿發」). Drafted for TR261124-0075 (R11, the build on the phone). Creator WILLY_WU, API, from the newest PHD-A batches (2026-11-27) — confirm. Source tag `[AIAgent]` (the PHD-A default); the 2026-11-27 Custom batch was filed without it on request, so drop it on the review page if you want the same. Functional crash, BugBelong RD. Severity proposed S2 rather than S1 because it reproduced once in about 17 tries; raise it to S1 if a crash is always S1 for you.

Rules: one action per Repro step, a Spec Link on every entry (none exists for AI Removal: waived, see the card), at least one image per entry, the crash log attached, no video. Dedupe per OS: see dedupe.txt.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-RM-01 — App crashes (native SIGSEGV) when Back is pressed after switching mode tabs while a local removal is processing  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** user request 2026-11-30  ·  **Reproduce:** 1/17  ·  **Verified on:** 20.19.0.90201902

> **QA note — not pasted into eBug.** First use of AI Removal on this Pixel 8a (the local removal asset was not yet downloaded). Full sequence before the crash: Sample Photos woman with a notebook → Try First → PRO off → Smart Select Box around the notebook; Back during the selection spinner → Keep; Remove → 「Downloading Asset 4%」; Home, reopened from the launcher icon, Back → Keep (removal done); Undo/Redo tapped 8 times quickly; Box over the face → Remove → Undo, Undo, Redo while processing; then, with the removal spinner still showing, tapped Manual, One-Tap and Smart Select tabs and pressed Back → the app closed and restarted on the Launcher (14:33:34). Crash buffer: `Fatal signal 11 (SIGSEGV), code 1 (SEGV_MAPERR)` in thread `DefaultDispatch`, pc = lr = 0x73c95dee0c `<unknown>` (Instruction Abort, 1 frame: execution jumped into unmapped code). 0.35 s earlier the log shows `InstanceSegmentationObject` Init → Decode → `released!! / unInit / destructor` (33.54–33.88), which suggests a native callback running after its module was released. Not reproduced afterwards: the same sequence 6 times warm, 5 times from a cold start, leaving during selection 5 times, Wire Removal and Manual brush with interrupts, and about 12 GAI generations with interrupts. Once the model is cached the local removal takes under 0.5 s on this phone, so the window is small; the first-use (asset download + Home during the download) state may matter. Tombstone not readable on this release build (no root). Related only: none open for AI_Removal crashes (PHA262026P0170 is a layout issue; P0022 is a GAI network error after backgrounding).

**Short Description:**

```
PHD-A 20.19.0 - [AIAgent] AI_Removal: The APP crashes after switching tabs and pressing Back while removal is processing
```

**Description:**

```
Repro Steps:
1. Launch the APP on a device that has not used AI Removal before
2. Tap AI Removal on the Launcher
3. Select the photo of a woman holding a notebook in Sample Photos
4. Tap Try First
5. Tap the PRO switch to turn it off
6. Drag a box around the notebook
7. Tap Remove
8. Press Home while Downloading Asset is shown
9. Tap the PhotoDirector icon
10. Press Back
11. Tap Keep
12. Drag a box over the face
13. Tap Remove
14. Tap Undo
15. Tap Undo
16. Tap Redo
17. Tap the Manual tab while the removal is still processing
18. Tap the One-Tap tab
19. Tap the Smart Select tab
20. Press Back

Result:
The APP crashes (native SIGSEGV in DefaultDispatcher) and restarts on the Launcher; seen 1 time in 17 tries.
摘要：去除處理中切換分頁再按返回，APP 閃退回到首頁（17 次中 1 次）。
{20.19.0_rm01_asset_downloading.jpg}
{20.19.0_rm01_removal_processing.jpg}
{20.19.0_rm01_app_closed_launcher.jpg}
{20.19.0_rm01_crash_log.txt}

Expect Result:
The APP does not crash; Back during processing is ignored or leaves AI Removal normally.
摘要：處理中切換分頁或按返回時 APP 不應閃退，應忽略或正常離開 AI Removal。

Note:
Device: Google Pixel 8a / Android 16, Test Server
Spec Link: none (an app crash; no AI Removal spec on file)
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_AI-Removal-Crash_20.19.0_images/01_ISS-RM-01/`

---

Filing order: **1**. Nothing is filed until the review page's decisions come back.

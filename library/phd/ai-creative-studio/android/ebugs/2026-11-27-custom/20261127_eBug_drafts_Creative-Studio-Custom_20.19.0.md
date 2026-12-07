# AI Creative Studio Custom (Android) — eBug drafts, report from the user, TR261124-0075, PhotoDirector 20.19.0 build 90201902

**Source:** ad-hoc check `library/phd/ai-creative-studio/android/runs/2026-11-27-custom-image-lost/` (user report 2026-11-27), Google Pixel 8a / Android 16 through Appium / UiAutomator2 and adb, Test Server. Build 20.19.0.v202611241937 (R11, versionCode 90201902), the TR's own build. Not a spec agent v2 table run: no cases.csv rows (AI Creative Studio has no table or spec in this repo).

**Status:** filed 2026-11-27 on TR261124-0075 — ISS-CS-01 → PHA262026P0178 (Filed by: WILLY_WU, API), without `[AIAgent]` (user: 「不要加上AIAgent」). Target TR261124-0075 (R11, the build on the phone). Creator WILLY_WU, API, from the newest PHD-A batch (2026-11-27 Reel Creator UX) — confirm. Functional, BugBelong RD: RD's own fix for PHA262026-0040 says Custom and Template images are stored separately, so Custom losing them is an RD defect, not a PM decision (overlay rule 5). Switch to `[AIAgent][UX]` / PM on the review page if you see it as a UX decision.

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image per entry, no video. No log: nothing fails, the selection is simply dropped (overlay rule 3). Dedupe per OS: see dedupe.txt.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-CS-01 — Custom tab's added images are cleared after switching to Template and back  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** user report 2026-11-27  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.0.90201902

> **QA note — not pasted into eBug.** Run 1: Custom, model GPT-Image-2.6 Sunburst, guitar + airplane from `00PHDa_Testing_Material` → 「Add Your Images (2/16)」 with thumbnails and 「Clear all」; tapped Template, then the Creative category; tapped Custom → 「Add Your Images (0/16)」, the empty add box, 「Clear all」 gone. Run 2 (control): one image + prompt 「a guitar on the beach」, tapped Template only (default Portrait category, no category tapped), back to Custom → images (0/16) again, but the prompt (21/32000) **was kept** — so the page keeps the prompt but not the images, and any Template visit clears them, not only a category change. PHA262026-0040 (Closed, 20.10) reported Custom photos carried into Template; RD's fix (ARCHER_CHEN, 2026-01-30): 「Store the uploaded image data for custom templates and normal templates separately」 — the separation now discards Custom's images instead of keeping them apart. Related only (rule: no comment on existing tickets); a different symptom, so a new ticket naming it.

**Short Description:**

```
PHD-A 20.19.0 - AI_Creative_Studio: Images added in Custom are cleared after switching to Template and back
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Creative Studio on the Launcher
3. Tap Try now
4. Tap the Custom tab
5. Tap the Add Your Images box
6. Select 2 photos
7. Tap Next
8. Tap the Template tab
9. Tap the Creative category
10. Tap the Custom tab
11. Check Add Your Images

Result:
The added images are cleared: Add Your Images shows (0/16), while the typed prompt is kept.
摘要：切到 Template 再回 Custom，已加入的圖片被清空（2/16 → 0/16），Prompt 卻保留。
{20.19.0_cs01_custom_2_images.jpg}
{20.19.0_cs01_template_creative.jpg}
{20.19.0_cs01_back_images_gone.jpg}
{20.19.0_cs01_prompt_kept_images_gone.jpg}

Expect Result:
Custom keeps its added images after visiting Template, like the prompt, until the user removes them.
摘要：從 Template 回到 Custom 時應保留使用者已加入的圖片（同 Prompt），直到使用者自行移除。

Note:
Device: Google Pixel 8a / Android 16, Test Server
Spec Link: No AI Creative Studio spec on file; RD resolution of PHA262026-0040 (Custom and Template images stored separately) -
https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/PHA262026-0040
Related: PHA262026-0040
<Claude Reviewed>
```

**Images:** `20261127_eBug_drafts_Creative-Studio-Custom_20.19.0_images/01_ISS-CS-01/`

---

Filing order: **1**. Nothing is filed until the review page's decisions come back.

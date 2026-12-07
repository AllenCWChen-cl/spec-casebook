# C2PA Content Credentials (Android) — eBug drafts, S23 signing check, PhotoDirector 20.19.5 build 90201950

**Source:** ad-hoc check `C:\Users\willy_wu\Desktop\CLC2PA\S23_verify_20261203\` (README_結果.md, verify_results.csv, features_log.tsv), 2026-12-03, Samsung Galaxy S23 (SM-S9110) / Android 16 over adb, subscription on, every AI feature listed in My AI Artwork run once in its credit-consuming mode. Build 20.19.5.v202612022136 (versionCode 90201950). Verifier: clc2pa-cli from kit 1.0.1127, cross-checked with c2patool. Not a spec agent v2 table run: no cases.csv (C2PA has no table in this repo; the spec is the deck CLC2PA_Verification.pptx).

**Status:** filed 2026-12-03 on TR261202-0071 — ISS-C2PA-01…06 → PHA26V202P0001…0006 (Filed by: WILLY_WU, API); ISS-C2PA-07 held. No Spec Link on any entry by decision (user, 2026-12-03: 「不用spec link」); the spec deck has no URL. Dedupe: no duplicates in eCL (see dedupe.txt).

Filed entries come first; the ISS-ID, not the number, identifies an entry. Each entry's image is the saved output plus its verify output with the wrong line boxed in red (the control in entry 7 is boxed in green); the `_log.txt` is the raw verify output.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-C2PA-01 — AI Removal result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** S23 run 2026-12-03, 12-46-50-316 and 12-50-56-753  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); the basis is the deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). PRO (Gen AI) Removal charged 2 credits each run (2550 → 2548 → 2546). Saved from the editor's top-right Download (Save & Share page), EXIF Software = PhotoDirector. In the same save path AI Hair Color (11-44-36-413), Hair Volume (13-19-48-363) and AI Expand (11-50-09-209) are signed Valid, so the save path itself signs: this feature does not pass the AI flag (or does not call sign). Checked with clc2pa-cli 1.0.1127 (exit 3 = no manifest) and c2patool (「No claim found」); logcat shows no clc2pa line. Normal Removal (PRO off, no credit, 12-47-57-013) is unsigned as expected (user: only the credit-consuming PRO removal counts as AI). Repro steps are the path QA used; confirm the tile names on review.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Removal: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Removal on the Launcher
3. Select a photo with an object
4. Turn on PRO
5. Tap Box
6. Draw a box around the object
7. Tap Generate
8. Tap the Apply (✓) button
9. Tap the Download button at the top right
10. Copy the saved photo to a PC
11. Run clc2pa-cli verify on the saved photo with --summary

Result:
The saved AI Removal photo has no C2PA manifest; clc2pa-cli verify reports 「no JUMBF data found」.
摘要：AI Removal 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.19.5_removal_pro_cup.jpg} {20.19.5_removal_pro_cup_log.txt}
{20.19.5_removal_pro_tram.jpg} {20.19.5_removal_pro_tram_log.txt}

Expect Result:
A photo made with a credit-consuming AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用扣 credit 的 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/01_ISS-C2PA-01/`

---

## 2. ISS-C2PA-02 — AI Glow Up result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** S23 run 2026-12-03, 12-59-53-202  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); the basis is the deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits were charged for the generation. Saved from the editor's top-right Download (Save & Share page), EXIF Software = PhotoDirector. In the same save path AI Hair Color (11-44-36-413), Hair Volume (13-19-48-363) and AI Expand (11-50-09-209) are signed Valid, so the save path itself signs: this feature does not pass the AI flag (or does not call sign). Checked with clc2pa-cli 1.0.1127 (exit 3 = no manifest) and c2patool (「No claim found」); logcat shows no clc2pa line. Repro steps are the path QA used; confirm the tile names on review.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Glow Up: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Glow Up on the Launcher
3. Select a portrait photo
4. Tap Generate
5. Tap the Apply (✓) button
6. Tap the Download button at the top right
7. Copy the saved photo to a PC
8. Run clc2pa-cli verify on the saved photo with --summary

Result:
The saved AI Glow Up photo has no C2PA manifest; clc2pa-cli verify reports 「no JUMBF data found」.
摘要：AI Glow Up 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.19.5_glowup.jpg} {20.19.5_glowup_log.txt}

Expect Result:
A photo made with a credit-consuming AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用扣 credit 的 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/02_ISS-C2PA-02/`

---

## 3. ISS-C2PA-03 — AI Background result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** S23 run 2026-12-03, 13-01-53-528  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); the basis is the deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits were charged for the generation. Saved from the editor's top-right Download (Save & Share page), EXIF Software = PhotoDirector. In the same save path AI Hair Color (11-44-36-413), Hair Volume (13-19-48-363) and AI Expand (11-50-09-209) are signed Valid, so the save path itself signs: this feature does not pass the AI flag (or does not call sign). Checked with clc2pa-cli 1.0.1127 (exit 3 = no manifest) and c2patool (「No claim found」); logcat shows no clc2pa line. Repro steps are the path QA used; confirm the tile names on review.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Background: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Background on the Launcher
3. Select a portrait photo
4. Tap a background style
5. Tap Generate
6. Tap the Apply (✓) button
7. Tap the Download button at the top right
8. Copy the saved photo to a PC
9. Run clc2pa-cli verify on the saved photo with --summary

Result:
The saved AI Background photo has no C2PA manifest; clc2pa-cli verify reports 「no JUMBF data found」.
摘要：AI Background 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.19.5_ai_background.jpg} {20.19.5_ai_background_log.txt}

Expect Result:
A photo made with a credit-consuming AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用扣 credit 的 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/03_ISS-C2PA-03/`

---

## 4. ISS-C2PA-04 — AI Scene result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** S23 run 2026-12-03, 13-08-42-596  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); the basis is the deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits were charged for the generation. Saved from the editor's top-right Download (Save & Share page), EXIF Software = PhotoDirector. In the same save path AI Hair Color (11-44-36-413), Hair Volume (13-19-48-363) and AI Expand (11-50-09-209) are signed Valid, so the save path itself signs: this feature does not pass the AI flag (or does not call sign). Checked with clc2pa-cli 1.0.1127 (exit 3 = no manifest) and c2patool (「No claim found」); logcat shows no clc2pa line. Repro steps are the path QA used; confirm the tile names on review.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Scene: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Scene on the Launcher
3. Select a portrait photo
4. Tap a scene
5. Tap Generate
6. Tap the Apply (✓) button
7. Tap the Download button at the top right
8. Copy the saved photo to a PC
9. Run clc2pa-cli verify on the saved photo with --summary

Result:
The saved AI Scene photo has no C2PA manifest; clc2pa-cli verify reports 「no JUMBF data found」.
摘要：AI Scene 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.19.5_ai_scene.jpg} {20.19.5_ai_scene_log.txt}

Expect Result:
A photo made with a credit-consuming AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用扣 credit 的 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/04_ISS-C2PA-04/`

---

## 5. ISS-C2PA-05 — AI Enhance result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** S23 run 2026-12-03, 13-22-54-979  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); the basis is the deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Advanced mode charged 6 credits. Saved from the editor's top-right Download (Save & Share page), EXIF Software = PhotoDirector. In the same save path AI Hair Color (11-44-36-413), Hair Volume (13-19-48-363) and AI Expand (11-50-09-209) are signed Valid, so the save path itself signs: this feature does not pass the AI flag (or does not call sign). Checked with clc2pa-cli 1.0.1127 (exit 3 = no manifest) and c2patool (「No claim found」); logcat shows no clc2pa line. Repro steps are the path QA used; confirm the tile names on review.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Enhance: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Enhance on the Launcher
3. Select a photo
4. Tap Advanced
5. Tap Generate
6. Tap the Apply (✓) button
7. Tap the Download button at the top right
8. Copy the saved photo to a PC
9. Run clc2pa-cli verify on the saved photo with --summary

Result:
The saved AI Enhance photo has no C2PA manifest; clc2pa-cli verify reports 「no JUMBF data found」.
摘要：AI Enhance 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.19.5_ai_enhance_advanced.jpg} {20.19.5_ai_enhance_advanced_log.txt}

Expect Result:
A photo made with a credit-consuming AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用扣 credit 的 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/05_ISS-C2PA-05/`

---

## 6. ISS-C2PA-06 — AI Exposure result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** S23 run 2026-12-03, 13-27-06-233  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); the basis is the deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Charged 8 credits. Saved from the editor's top-right Download (Save & Share page), EXIF Software = PhotoDirector. In the same save path AI Hair Color (11-44-36-413), Hair Volume (13-19-48-363) and AI Expand (11-50-09-209) are signed Valid, so the save path itself signs: this feature does not pass the AI flag (or does not call sign). Checked with clc2pa-cli 1.0.1127 (exit 3 = no manifest) and c2patool (「No claim found」); logcat shows no clc2pa line. Repro steps are the path QA used; confirm the tile names on review.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Exposure: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Exposure on the Launcher
3. Select a photo
4. Tap Generate
5. Tap the Apply (✓) button
6. Tap the Download button at the top right
7. Copy the saved photo to a PC
8. Run clc2pa-cli verify on the saved photo with --summary

Result:
The saved AI Exposure photo has no C2PA manifest; clc2pa-cli verify reports 「no JUMBF data found」.
摘要：AI Exposure 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.19.5_ai_exposure.jpg} {20.19.5_ai_exposure_log.txt}

Expect Result:
A photo made with a credit-consuming AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用扣 credit 的 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/06_ISS-C2PA-06/`

---

## 7. ISS-C2PA-07 — Photo-based AI results declare trainedAlgorithmicMedia instead of compositeWithTrainedAlgorithmicMedia  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** S23 run 2026-12-03, My AI Artwork features (10 files)  ·  **Reproduce:** 10/10  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** No Spec Link by decision (user, 2026-12-03); basis: clc2pa CHANGELOG and deck slide 8. The signature itself is Valid; its only failure is `signingCredential.untrusted`, which is expected for the self-signed CyberLink certificate. clc2pa 1.0.1111/1.0.1127 CHANGELOG: no source → `trainedAlgorithmicMedia`; source passed → `compositeWithTrainedAlgorithmicMedia`; the App should pass the user's photo as a source. Ten features take the user's photo yet sign `trainedAlgorithmicMedia`: AI Art 12-57-48-178, Style Transfer 13-04-15-470, AI Replace 13-06-50-473, AI Try-On 13-10-50-921, AI Headshot 13-12-56-934, AI Group Shot 13-15-38-077, AI Hair – Hairstyle 13-17-44-960, AI Edit Agent 13-28-48-987, AI Creative Studio 11-53-09-977, Reel Creator 13-46-37-497.mp4. Controls signed correctly as composite: AI Hair Color 11-44-36-413 (cited, green box), Hair Volume 13-19-48-363, AI Video Try-On, Image to Video, Character Motion Swap. One ticket for all ten because the fix is the same (pass sources to sign); split per feature if RD prefers. If RD says a generated image is not a composite even with a photo input, this becomes a PM ruling: flip Owner to PM.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] My AI Artwork: Photo-based AI results are signed trainedAlgorithmicMedia, not composite
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Headshot on the Launcher
3. Select a portrait photo
4. Tap a headshot style
5. Tap Generate
6. Tap the Download button
7. Copy the saved photo to a PC
8. Run clc2pa-cli verify on the saved photo with --summary
9. Check source_type

Result:
A result made from the user's photo is signed source_type trainedAlgorithmicMedia; 10 photo-input features do this.
摘要：以使用者照片產生的結果，簽章來源類型卻是 trainedAlgorithmicMedia（共 10 個功能）。
{20.19.5_headshot.jpg} {20.19.5_headshot_log.txt}
{20.19.5_creative_studio.jpg} {20.19.5_creative_studio_log.txt}
{20.19.5_haircolor_control.jpg} {20.19.5_haircolor_control_log.txt}

Expect Result:
A result generated from the user's photo passes it as a source and is signed compositeWithTrainedAlgorithmicMedia.
摘要：用使用者照片產生的結果應傳入來源圖，簽章為 compositeWithTrainedAlgorithmicMedia。

Note:
Device: Samsung Galaxy S23 / Android 16
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_C2PA_20.19.5_images/07_ISS-C2PA-07/`

---

# Not raised

| Finding | Why not raised |
|---|---|
| AI Removal with PRO off (12-47-57-013), unsigned | Expected: no credit, not an AI feature (user ruling 2026-12-03) |
| All signed files show `signingCredential.untrusted` | Expected: self-signed CyberLink certificate (deck slide 7) |
| Signed outputs carry only `c2pa.created`, no ingredients | Expected since clc2pa 1.0.1111 (CHANGELOG); the deck's 1.0.1001 tables are outdated |
| AI Video Try-On, Image to Video, Character Motion Swap, AI Hair Color, Hair Volume, AI Expand | Pass: signed Valid, compositeWithTrainedAlgorithmicMedia |
| Camera originals and non-AI edits, unsigned | Expected: no AI used (module returns not signed, CLI exit 5) |

## Reconciliation against the report

The report (README_結果.md) lists 6 AI features saved without a manifest and 10 photo-input features signed with the wrong source type: 16 findings, which this file counts as 7 defects.

### Delta

| Step | Change | Running total |
|---|---|---|
| Report findings | 6 unsigned + 10 source_type | 16 |
| 10 source_type features | merged into one entry (same fix: pass sources) | 7 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| AI Removal PRO 12-46-50-316, 12-50-56-753 | no manifest | defect | 1. ISS-C2PA-01 |
| AI Glow Up 12-59-53-202 | no manifest | defect | 2. ISS-C2PA-02 |
| AI Background 13-01-53-528 | no manifest | defect | 3. ISS-C2PA-03 |
| AI Scene 13-08-42-596 | no manifest | defect | 4. ISS-C2PA-04 |
| AI Enhance Advanced 13-22-54-979 | no manifest | defect | 5. ISS-C2PA-05 |
| AI Exposure 13-27-06-233 | no manifest | defect | 6. ISS-C2PA-06 |
| AI Headshot 13-12-56-934 | trainedAlgorithmicMedia | defect | 7. ISS-C2PA-07 |
| AI Creative Studio 11-53-09-977 | trainedAlgorithmicMedia | defect | folded into 7. ISS-C2PA-07 |
| AI Art, Style Transfer, AI Replace, AI Try-On, AI Group Shot, AI Hair – Hairstyle, AI Edit Agent, Reel Creator | trainedAlgorithmicMedia | defect | folded into 7. ISS-C2PA-07 |
| AI Removal PRO off 12-47-57-013 | unsigned | expected | not raised |
| Video Try-On, Image to Video, Motion Swap, Hair Color, Hair Volume, AI Expand | composite, Valid | pass | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7 |

### Filing order

**1**, **2**, **3**, **4**, **5**, **6**, **7**. Nothing is filed until the review page's decisions come back.

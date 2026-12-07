# Reel Creator / Creative Reel (Android) — eBug drafts, UX findings from the user, TR261124-0075, PhotoDirector 20.19.0 build 90201902

**Source:** ad-hoc check `library/phd/creative-reel/android/runs/2026-11-27-dup-generate/` (two UX reports from the user, 2026-11-27), Google Pixel 8a / Android 16 through Appium / UiAutomator2 and adb, Test Server, 1300 credits before the run. Build 20.19.0.v202611241937 (R11, versionCode 90201902), the TR's own build. Not a spec agent v2 table run: no cases.csv rows.

**Status:** filed 2026-11-27 on TR261124-0075 — ISS-CR-30 → PHA262026P0175, ISS-CR-31 → PHA262026P0176 (Filed by: WILLY_WU, API). Target TR261124-0075 (user, 2026-11-27). Creator WILLY_WU, API, from the newest PHD-A batch (2026-11-25 ai-removal-reset) — confirm. Both entries `[AIAgent][UX]`, BugBelong PM (user: 「這兩支都要加上[AIAgent]」, 「第一支是UX」, 「第二支也是UX」; overlay rule 5).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image per entry, the logcat excerpt on both (a charge, a rejection), no video. Dedupe per OS: see dedupe.txt — entry 2 is narrowed to what PHA262026P0153 / P0154 do not cover (user, 2026-11-27: 「只發新的部分」).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-CR-30 — Back after Generate returns to the filled confirm page with Generate still enabled  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** user report 2026-11-27  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.0.90201902

> **QA note — not pasted into eBug.** Paper Play (Trending, Creative), 11 photos from `1_Scene`, 「Generate | 90」 tapped once at 09:39:22: the app opened My AI Artwork on the 「Reel Creator」 tab with the new 「Processing…」 item (R-078), and the balance went 1300 → 1210 (log `getMemberCreditRemain totalRemain=1300` → `1210`, pack `credit_create_CreativeReel_…` → Apply). System Back from My AI Artwork returned to the same confirm page: 「Your photos (11/40)」 with the same 11 photos, the pill showing 1210, and `generate_btn` enabled (no disabled flag in the page source). **Generate was not tapped a second time** (it would spend another 90): the duplicate charge is the risk the user describes, not something observed here. The spec does not say where Back goes after Generate (R-078 only says My AI Artwork opens); R-103 (KP-019) blocks a burst of taps but not a second job after returning. The user's suggestions are folded into Expect Result. Owner PM as a UX decision (overlay rule 5).

**Short Description:**

```
PHD-A 20.19.0 - [AIAgent][UX] Reel_Creator: Back after Generate reopens the filled confirm page, risking a 2nd charge
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Reel Creator on the Launcher
3. Tap Try Now
4. Tap Paper Play
5. Tap Use Template
6. Select 11 photos
7. Tap Next
8. Tap Generate (90 credits)
9. Wait for My AI Artwork to open
10. Tap Back
11. Check the result

Result:
Back returns to the same filled confirm page and Generate | 90 stays enabled, inviting a duplicate paid generation.
摘要：Generate 後按返回回到同一個已填好的確認頁，Generate 仍可按，容易重複扣 90 點。
{20.19.0_cr30_artwork_processing.jpg}
{20.19.0_cr30_back_same_confirm.jpg}
{20.19.0_cr30_log.txt}

Expect Result:
Back after Generate leads to the room or Preview, or clears the page; repeating the same job soon asks to confirm.
摘要：產生後返回應回到列表或預覽頁，或清空確認頁；至少在短時間內送出相同內容時先提示確認。

Note:
Device: Google Pixel 8a / Android 16, Test Server
Spec Link: Reel Creator PM Figma (26 11E Reel Creator, section spec = Creative Reel.pdf), 6. Confirm page frame (Generate | 60) -
https://www.figma.com/design/m0AHKf3UhHVYlf8kcXPoU0/CineStory?node-id=7336-931
Basis: None — the spec does not say where Back goes after Generate
<Claude Reviewed>
```

**Images:** `20261127_eBug_drafts_Reel-Creator-UX_20.19.0_images/01_ISS-CR-30/`

---

## 2. ISS-CR-31 — Ordinary face photos are rejected as CELEBRITY, and the app never says why  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** user report 2026-11-27  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.0.90201902

> **QA note — not pasted into eBug.** Selfie Shake (Transitions, 「Turn 4 selfies into a video…」, 4 photos), album `00PHDa_Testing_Material`: of the four face photos ticked, the man sitting on a wall and the runway model were dimmed, marked 「!」 and dropped from the tray; logcat `LibraryPickerActivity: [startReelCreatorContentCheck] 543 failed: CELEBRITY` (09:44:07) and `555 failed: CELEBRITY` (09:44:15) — the content check's reason (KF-001). Tapping a 「!」 photo did nothing; 「Next」 stayed grey and tapping it showed only 「Upload at least 4 photos」. Controls: four `Sample Photos` faces (PhotoDirector's own sample album) and four `1_Headshot` faces all passed, so the misjudgment is photo-specific, not every face. The user saw 6 of 12 rejected with another template. **Overlap (dedupe.txt):** PHA262026P0153 (Assigned, RD) already reports the 「!」 with no reason after Next, and PHA262026P0154 (NewCreated, PM) the runway-model photo rejected while a cat photo passes — same photos, Samsung SM-A5560. This entry adds only what they lack: the log proves the reason is a CELEBRITY false positive (a server-side check to review), a tapped 「!」 gives no feedback, and the Next toast gives a count, not a reason. Related BugCodes in the Note; no comment on either (overlay rule 6). Also seen, not filed: large `1_Scene` photos (6000 × 4000 px) get the same 「!」 with no content-check line (a size failure, KF-001), also without a message — covered by P0153.

**Short Description:**

```
PHD-A 20.19.0 - [AIAgent][UX] Reel_Creator: Ordinary face photos rejected as CELEBRITY, with no reason on 「!」 or Next
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Reel Creator on the Launcher
3. Tap Try Now
4. Swipe up to the Transitions section
5. Tap Selfie Shake
6. Tap Use Template
7. Tap the album name at the top
8. Tap 00PHDa_Testing_Material
9. Tap the photo of a man sitting on a wall
10. Tap the smiling woman in red
11. Tap the redhead close-up
12. Tap the runway model photo
13. Wait 15 seconds
14. Tap a photo marked 「!」
15. Tap Next
16. Check the result

Result:
Two ordinary face photos get 「!」 and leave the tray (log: CELEBRITY); tapping 「!」 does nothing, no reason shown.
摘要：兩張一般人臉照被標「!」移出托盤（log：CELEBRITY），點「!」沒反應，也沒說明原因。
{20.19.0_cr31_celebrity_flagged.jpg}
{20.19.0_cr31_log.txt}

Expect Result:
Ordinary faces pass the celebrity check; a tapped 「!」 and the Next toast say why (celebrity, size, file size).
摘要：一般人臉不應被判為名人；點「!」與 Next 的提示應說明原因（名人、尺寸、檔案大小）。

Note:
Device: Google Pixel 8a / Android 16, Test Server
Spec Link: Reel Creator Design Figma (page 261109_AI_transition_feature, section Design), 03_Photo_Picker frame -
https://www.figma.com/design/qdzVXIFZeYwcsa6fipmcLH/Cinematic-Reel-Creator--CineStory-?node-id=950-5298
Basis: None — the spec draws no message for a photo the content check rejects
Related: PHA262026P0153, PHA262026P0154
<Claude Reviewed>
```

**Images:** `20261127_eBug_drafts_Reel-Creator-UX_20.19.0_images/02_ISS-CR-31/`

---

Filing order: **1, 2**. Nothing is filed until the review page's decisions come back.

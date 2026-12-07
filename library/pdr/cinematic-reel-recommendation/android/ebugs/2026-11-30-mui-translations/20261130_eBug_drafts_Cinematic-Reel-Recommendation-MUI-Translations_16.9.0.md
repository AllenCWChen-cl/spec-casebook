# Cinematic Reel Creator — Photo Tips (Android) — eBug drafts, MUI translations, PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 run `library/pdr/cinematic-reel-recommendation/android/runs/2026-11-30-mui/` — the translation doubts of the MUI phase (TC-076, read from the APK of 16.9.0 (2611251), `mui-doubts.md` TD-1 – TD-6), captured on the phone 2026-11-30 14:20 → 14:58 (UTC+8): Samsung SM-A5360 (Galaxy A53 5G) / Android 15, build 16.9.0 (2611251), TR261125-0064, Stage server, account cltqauiap2, one language per capture set as PowerDirector's per-app language (`launch --lang`), phone put back in English after. Captures (png + page source) in `runs/2026-11-30-mui/screenshots/` (`TD-<n>-<lang>-<screen>`, English base `ENU-base-<screen>`).

**Status:** nothing filed, uploaded or commented.

Rules: spec-agent-v2 `ebugs.md` step 1, `references/mui.md` §4 › *Better translations are filed (user, 2026-11-30)* and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and a boxed image on every entry, no video). Each filed doubt was shown on the phone and its better wording is plainly better, so it is drafted without the File / Fine as is step: one bug per language, `[AIAgent][<LANG>]`, Class UI, BugBelong PC-Doc. None is failure-related (text only), so no log excerpt is attached. There is no translation sheet (`mui.json` sheet null): the Spec Link is the Design board that draws the English string.

**What is drafted:** 5 entries, all PC-Doc translation wording — KOR and ITA 「Got it」 button, JPN second heading, MAY first heading (photo tips sheet), PLK feature name. TD-6 (DEU 「Reel Creator」) stays for your call: it may be an intended short or brand form.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD, PM or PC-Doc.

---

## 1. ISS-CRA-08 — KOR: the photo tips sheet button reads 「알았음」, a blunt note form  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-076 (doubt TD-1)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-1. The button's resource is `tooltips_dialog_btn_got_it`, shared with AIGC Watermark's info sheet, where the same 「알았음」 was raised as that run's doubt TD-5 (2026-11-25, no decision recorded); one fix of the string covers both. 「알았음」 is the clipped written-note form (「got it.」), unusual and curt on a button; Korean apps say 「확인」 (or 「알겠습니다」). The chip 「View photo tips」 is English in every language (DRA262611P0290, cited, not this entry). Page source: `runs/2026-11-30-mui/screenshots/TD-1-KOR-tips-sheet.xml` (button text 「알았음」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][KOR] Cinematic Reel Creator: Photo tips sheet button 「알았음」 should read 「확인」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Korean (ko-KR) in Android's per-app language settings
3. Tap 「시네마틱 릴 크리에이터」 on the Launcher
4. Tap 「View photo tips」 on the first template card
5. Check the button at the bottom of the sheet

Result:
The button reads 「알았음」 (English 「Got it」), a clipped note-style form that sounds blunt on a button.
摘要：韓文介面中，拍照建議面板底部按鈕顯示「알았음」，為筆記式簡寫，用於按鈕語氣生硬。
{16.9.0_cra08_kor_got_it.jpg}

Expect Result:
The button reads 「확인」, a natural acknowledgement for 「Got it」 on a Korean button.
摘要：按鈕應顯示「확인」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — KOR
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (button drawn 「Got it」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
Related: the same 「Got it」 string is shown on AIGC Watermark's info sheet (its MUI doubt TD-5, 2026-11-25); one fix covers both.
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-MUI-Translations_16.9.0_images/01_ISS-CRA-08/`

---

## 2. ISS-CRA-09 — ITA: the photo tips sheet button reads 「Fatto」 ("Done")  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-076 (doubt TD-2)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-2. Same shared resource `tooltips_dialog_btn_got_it`; AIGC Watermark's MUI run raised the same 「Fatto」 as its doubt TD-8 (2026-11-25, no decision recorded). 「Fatto」 means "Done" (a task finished), not an acknowledgement of tips just read. Page source: `runs/2026-11-30-mui/screenshots/TD-2-ITA-tips-sheet.xml`.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][ITA] Cinematic Reel Creator: Photo tips sheet button 「Fatto」 should read 「Ho capito」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Italian (it-IT) in Android's per-app language settings
3. Tap 「Creatore di Reel Cinematografiche」 on the Launcher
4. Tap 「View photo tips」 on the first template card
5. Check the button at the bottom of the sheet

Result:
The button reads 「Fatto」 (English 「Got it」), which means "Done", not an acknowledgement of the tips just read.
摘要：義大利文介面中，拍照建議面板底部按鈕顯示「Fatto」（意為「完成」），並非「知道了」之意。
{16.9.0_cra09_ita_got_it.jpg}

Expect Result:
The button reads 「Ho capito」, the Italian for 「Got it」.
摘要：按鈕應顯示「Ho capito」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ITA
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (button drawn 「Got it」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
Related: the same 「Got it」 string is shown on AIGC Watermark's info sheet (its MUI doubt TD-8, 2026-11-25); one fix covers both.
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-MUI-Translations_16.9.0_images/02_ISS-CRA-09/`

---

## 3. ISS-CRA-10 — JPN: the second photo tips heading reads 「NG」 beside the formal 「推奨」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-076 (doubt TD-3)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-3. Resources `ai_scene_avoid` / `ai_video_anime_avoid` (shared with the Image to Video recommendation sheet). The pair 「推奨」 / 「NG」 mixes a formal term with casual slang; 「推奨」 / 「非推奨」 matches (「OK」 / 「NG」 for both would also be consistent, but 「推奨」 is already shipped). The button is 「OK」 (fine). Page source: `runs/2026-11-30-mui/screenshots/TD-3-JPN-tips-sheet.xml` (headings 「推奨」, 「NG」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][JPN] Cinematic Reel Creator: Photo tips heading 「NG」 should read 「非推奨」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Japanese (ja-JP) in Android's per-app language settings
3. Tap 「AI シネマ動画」 on the Launcher
4. Tap 「View photo tips」 on the first template card
5. Check the two headings on the sheet

Result:
The second heading reads 「NG」 (「Avoid」), casual slang beside the formal first heading 「推奨」.
摘要：日文介面中，拍照建議面板第二個標題顯示口語的「NG」，與第一個正式標題「推奨」不一致。
{16.9.0_cra10_jpn_ng_heading.jpg}

Expect Result:
The second heading reads 「非推奨」, matching the first heading 「推奨」.
摘要：第二個標題應顯示「非推奨」，與「推奨」對應。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — JPN
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (headings drawn 「Recommendation」 and 「Avoid」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-MUI-Translations_16.9.0_images/03_ISS-CRA-10/`

---

## 4. ISS-CRA-11 — MAY: the first photo tips heading reads 「Syor」 instead of the usual 「Cadangan」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-076 (doubt TD-4)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-4. Resources `ai_scene_recommendation` / `ai_video_anime_recommendation` (shared with the Image to Video recommendation sheet). 「Syor」 is a formal, rare word in app text; Malay apps say 「Cadangan」. Second heading 「Elakkan」 and button 「Faham」 are fine. Page source: `runs/2026-11-30-mui/screenshots/TD-4-MAY-tips-sheet.xml`.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][MAY] Cinematic Reel Creator: Photo tips heading 「Syor」 should read 「Cadangan」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Malay (ms-MY) in Android's per-app language settings
3. Tap 「Pencipta Reel Sinematik」 on the Launcher
4. Tap 「View photo tips」 on the first template card
5. Check the first heading on the sheet

Result:
The first heading reads 「Syor」 (English 「Recommendation」), a formal word that is rare in app text.
摘要：馬來文介面中，拍照建議面板第一個標題顯示「Syor」，用語過於正式、App 中少見。
{16.9.0_cra11_may_syor_heading.jpg}

Expect Result:
The first heading reads 「Cadangan」, the usual Malay word for 「Recommendation」 in apps.
摘要：第一個標題應顯示「Cadangan」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — MAY
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), 0820 add photo tips board (first heading drawn 「Recommendation」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=1106-5162
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-MUI-Translations_16.9.0_images/04_ISS-CRA-11/`

---

## 5. ISS-CRA-12 — PLK: the feature is 「Filmowe rolki」 on the Launcher and Recent page but 「Kreator filmowych rolek」 in its own tutorial  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-076 (doubt TD-5)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-5; Recent Task Model Info's MUI run raised the same pair as its doubt TD-3 (undecided, not filed). The APK has `menu_cine_story` 「Filmowe rolki」 and `main_title_page_4` 「Kreator filmowych rolek」. On the phone 「Filmowe rolki」 shows on the Launcher entry, the AI Magic card and the Recent task page title; 「Kreator filmowych rolek」 shows in the template page's 「?」 tutorial sheet title 「Czym jest Kreator filmowych rolek?」 (likely a separate tutorial string; where `main_title_page_4` itself is used was not found: not on the template page, the Recent page or the Black Friday Pro page). Every other language uses one name for both. 「Kreator filmowych rolek」 keeps 「Creator」 like the English. The tutorial sheet's page source is empty (UiAutomator sees no nodes while its video plays), so its text is read from the screenshot; the other three screens have page source (`TD-5-PLK-launcher.xml`, `TD-5-PLK-aimagic.xml`, `TD-5-PLK-recent.xml`).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][PLK] Cinematic Reel Creator: Name 「Filmowe rolki」 differs from 「Kreator filmowych rolek」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Polish (pl-PL) in Android's per-app language settings
3. Check the feature's name on the Launcher
4. Tap 「Filmowe rolki」 on the Launcher
5. Tap the history icon at the top right
6. Check the page title
7. Press system Back
8. Tap 「?」 at the top right
9. Check the title of the sheet

Result:
The Launcher and Recent page say 「Filmowe rolki」, the tutorial says 「Kreator filmowych rolek」.
摘要：波蘭文介面中，同一功能名稱不一致：「Filmowe rolki」與「Kreator filmowych rolek」。
{16.9.0_cra12_plk_launcher_filmowe_rolki.jpg} {16.9.0_cra12_plk_recent_filmowe_rolki.jpg} {16.9.0_cra12_plk_tutorial_kreator.jpg}

Expect Result:
Every screen names the feature 「Kreator filmowych rolek」, as the tutorial does.
摘要：所有畫面的功能名稱應統一為「Kreator filmowych rolek」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — PLK
Spec Link: Cinematic Reel Creator Design spec (CineStory, frame 26.07_v2), Launcher_2026_v1 board (entry drawn 「Cinematic Reel Creator」) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=361-16292
Related: the AI Magic card also shows 「Filmowe rolki」; the tutorial title is 「Czym jest Kreator filmowych rolek?」.
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Cinematic-Reel-Recommendation-MUI-Translations_16.9.0_images/05_ISS-CRA-12/`

---

## Not raised (for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| Chip 「View photo tips」 in English (KOR, ITA, JPN, MAY, PLK captures) | Still English in 2611251 | Already DRA262611P0290 (cited, not refiled). |
| TRK 「öneri」 (first heading) | Not captured this time | Already DRA262611P0320 (different string, cited). |

## Translation doubts

1 doubt from `runs/2026-11-30-mui/mui-doubts.md` stays for your call (a form that may be an intended brand or short name, `mui.md` §4). TD-1 – TD-5 were shown on the phone and are drafted above as entries 1 – 5.

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-6 | DEU | Launcher menu entry and page title | Cinematic Reel Creator | Reel Creator | Left in English and drops 「Cinematic」, while the other languages translate the name (ESP, FRA, PTB, RUS, ARA, ESM also drop 「Cinematic」 but translate the rest). May be an intended short or brand form. | Filmischer Reel-Creator (or keep the English product name whole: Cinematic Reel Creator) |

## Reconciliation against the doubts

| Doubt | Phone (2611251) | Where it went |
|---|---|---|
| TD-1 KOR 「알았음」 | Shown (TD-1-KOR-tips-sheet) | 1. ISS-CRA-08 |
| TD-2 ITA 「Fatto」 | Shown (TD-2-ITA-tips-sheet) | 2. ISS-CRA-09 |
| TD-3 JPN 「NG」 | Shown (TD-3-JPN-tips-sheet) | 3. ISS-CRA-10 |
| TD-4 MAY 「Syor」 | Shown (TD-4-MAY-tips-sheet) | 4. ISS-CRA-11 |
| TD-5 PLK 「Filmowe rolki」 / 「Kreator filmowych rolek」 | Shown (TD-5-PLK-launcher, -aimagic, -recent, -tutorial) | 5. ISS-CRA-12 |
| TD-6 DEU 「Reel Creator」 | Not captured | Translation doubts (your call) |

### Owner split

| Owner | Entries |
|---|---|
| PC-Doc | 1. ISS-CRA-08, 2. ISS-CRA-09, 3. ISS-CRA-10, 4. ISS-CRA-11, 5. ISS-CRA-12 |

### Filing order

On TR261125-0064 (16.9.0.2611251), after your decisions: 1 – 5.

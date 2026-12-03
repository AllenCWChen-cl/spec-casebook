# Recent Task Model Info (Android) — eBug drafts, MUI run (table v3), PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 run `library/pdr/recent-task-model-info/android/runs/2026-11-30-mui/` — MUI phase of draft `drafts/20261126-111212` (approved v3, TC-047 – TC-073), 2026-11-30 09:38 → 11:17 (UTC+8): TC-047 from the APK of 16.9.0 (2611251), TC-048 – TC-073 walked on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, build 16.9.0 (2611251), TR261125-0064, Stage server, account cltqauiap2 (Free), one language per walk set as PowerDirector's per-app language. Tally: 24 Pass, 3 Fail (`question`: TC-064 ARA, TC-068 FAR, TC-069 HEB). Credits 29068 → 28942 (the walk's five tasks, made once).

**Status:** nothing filed, uploaded or commented.

Rules: spec-agent-v2 `ebugs.md` step 1, `references/mui.md` §4 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and an image on every entry, no video). None is failure-related (no failed generation, error, charge or refund; the sliced logs hold no failure line of this feature and no crash), so no log excerpt is attached. There is no translation sheet (`mui.json` sheet null, REQ-002): translations were judged by the run and the doubtful ones are listed below for your call, not drafted.

**What is drafted:** 3 entries — 1 PM (UX: the right-to-left layout, the three Fail (question) rows), 2 RD (MUI truncation, PLK and UKR, on the Image / Text to Video result page). 38 translation doubts wait for your call.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD, PM or PC-Doc.

---

## 1. ISS-RTM-10 — PM decision: the Recent task pages keep the left-to-right layout in Arabic, Persian and Hebrew  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-064, TC-068, TC-069  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Each MUI row's Expected 8 says the thumbnail, tag and button mirror in a right-to-left language; R-081 (REQ-002) says only that ARA, FAR and HEB "run from the right". On 2611251 text runs right to left inside every label and titles and the notice align right, but nothing is mirrored: close X left, thumbnail left, 「View」 right, tab bars and the model picker in English order (O-10). Nothing is cut. The same on AIGC Watermark (O-8, doubt TD-14) and Video Enhance (TD-W9); neither was filed. History on Android: in 16.5.5 the team filed "X is mirrored" bugs ([HEB] Menu DRA262607-0121, [HEB/ARA/FAR] Cinematic Reel Creator DRA262607-0113 …, Closed) and RD set the labels left ("New request"); DRA262610P0316 (AI Mini Drama, 16.8.0) was resolved with "full RTL mirroring is not changed", label left-aligned "following the same pattern as earlier Arabic layout fixes". So the app's practice is no mirroring, but no PM ruling says so and these pages right-align their titles, unlike those fixes. The Proposal follows that practice; if PM confirms it, the three rows' Expected 8 changes at the next draft and they pass. You may prefer to cite those tickets instead of filing.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Recent task: Layout is not mirrored in Arabic, Persian and Hebrew — PM to decide
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Arabic (ar-SA) in Android's per-app language settings
3. Tap 「سحر AI」 on the bottom bar
4. Tap 「أعمالي الفنية」
5. Tap 「صورة إلى فيديو」
6. Check the layout of the page and its task cards

Result:
The layout is not mirrored: thumbnail left, 「عرض」 (View) right, close X left. Same in Persian and Hebrew.
摘要：阿拉伯文、波斯文、希伯來文介面中，文字由右至左，但最近任務頁版面未左右鏡像（縮圖在左、按鈕在右）。
{16.9.0_rtm10_ara_recent_not_mirrored.jpg} {16.9.0_rtm10_far_recent_not_mirrored.jpg} {16.9.0_rtm10_heb_recent_not_mirrored.jpg}

Expect Result:
Proposal: Keep the left-to-right layout in RTL languages, as the rest of the app does (PM to confirm).
摘要：建議：右至左語言下維持與 App 其他頁面一致的左至右版面，僅文字由右至左；請 PM 確認。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame (Recent task card: thumbnail, task name, model tag, View); no board draws a right-to-left layout -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210
Related: DRA262607-0113, DRA262607-0121, DRA262610P0316
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0_images/01_ISS-RTM-10/`

---

## 2. ISS-RTM-11 — PLK: 「Wygeneruj ponownie」 is cut at the bottom of its button on the result page  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-066  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** O-11. The result page (opened by 「View」 on a Recent task card) is Image to Video's and Text to Video's, not this feature's (row item 15), so TC-066 passed; the truncation is filed against the result page. The Description box's Regenerate button is drawn for one line; Polish wraps to two and the second line loses its descenders at the button's bottom edge, on both the Image to Video and Text to Video result pages. Other long languages: SVE 「Generera igen」 and NOR 「Generer på nytt」 fit with almost no side padding (O-12), UKR breaks mid-word (entry 3). No Android ticket on this string (pool searched: 「Wygeneruj」, 「Regenerate」, 「PLK」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][PLK] Image to Video: 「Wygeneruj ponownie」 button label is truncated on the result page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Polish (pl-PL) in Android's per-app language settings
3. Tap 「Magia AI」 on the bottom bar
4. Tap 「Moje Prace」
5. Tap 「Obraz na Wideo」
6. Tap 「Widok」 on a finished task
7. Check the button in the 「Opis」 box

Result:
「Wygeneruj ponownie」 wraps to two lines and 「ponownie」 is cut off at the button's bottom edge.
摘要：波蘭文介面中，結果頁「Wygeneruj ponownie」按鈕文字換成兩行，第二行底部被截斷。
{16.9.0_rtm11_plk_regenerate_cut.jpg} {16.9.0_rtm11_plk_t2v_regenerate_cut.jpg}

Expect Result:
The whole label 「Wygeneruj ponownie」 shows inside its button, as the English 「Regenerate」 does.
摘要：按鈕文字應完整顯示於按鈕內，不被截斷。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — PLK
Spec Link: Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame (the Recent task card's View, which opens the result page; no board of this spec draws the result page) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0_images/02_ISS-RTM-11/`

---

## 3. ISS-RTM-12 — UKR: 「Перегенерувати」 breaks mid-word in its button on the result page  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-073  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** O-13, found in the last walk segment (not in the orchestrator's list, drafted by the same rule as entry 2: one truncation bug per language). The same Regenerate button as entry 2: the one-word Ukrainian label is wider than the button and wraps inside the word, 「Перегенеруват」 / 「и」, on the Image to Video and Text to Video result pages. Glyphs whole; a mid-word break is RD (team text rule). TC-073 passed (result page is another feature's). No Android ticket on this string (pool searched: 「Перегенерувати」, 「Regenerate」, 「UKR」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UKR] Image to Video: 「Перегенерувати」 button label breaks mid-word on the result page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Ukrainian (uk-UA) in Android's per-app language settings
3. Tap 「AI Магія」 on the bottom bar
4. Tap 「Моя робота」
5. Tap 「Зображення у відео」
6. Tap 「Перегляд」 on a finished task
7. Check the button in the 「Опис」 box

Result:
The label breaks mid-word: 「Перегенеруват」 on one line, 「и」 on the next.
摘要：烏克蘭文介面中，結果頁「Перегенерувати」按鈕文字在單字中間斷行。
{16.9.0_rtm12_ukr_regenerate_midword.jpg} {16.9.0_rtm12_ukr_t2v_regenerate_midword.jpg}

Expect Result:
The whole word 「Перегенерувати」 shows unbroken inside its button, as the English 「Regenerate」 does.
摘要：按鈕文字應完整顯示、不在單字中間斷行。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — UKR
Spec Link: Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame (the Recent task card's View, which opens the result page; no board of this spec draws the result page) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0_images/03_ISS-RTM-12/`

---

## Not raised (observations, for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| O-12 SVE 「Fullständig redigerare」, NOR 「Generer på nytt」 (result page) | Whole on one line, filling their buttons with almost no side padding | Nothing cut; tight only. |
| O-6 RUS model tag 「Gemini Omni Flas…」 | Cut with 「…」 23 px clear of 「Просмотреть」 | Allowed by R-014; settles Q-4 (determined). |
| O-7 Model row loads late after a language launch | Up to ~44 s empty after 「Try It Now」 (RUS, PTB, SVE) | Other feature (Image to Video), seen only right after a relaunch; not this table's subject. |
| O-8 THA line break inside 「ผลงาน」 (Text to Image notice) | Break at a compound's morpheme boundary, every glyph shown | Not a truncation. |
| O-1 Home 「Text To Video」 spinner hang, O-2 My Artwork date 「Nov 30」 untranslated | Seen in CHT … UKR | Other features (Home, My Artwork's date format); noted in `observations.md`. |
| Steps 5–6 (Select All / Deselect All), item 22 (processing, failed, flagged cards) | Not on the video Recent pages (KF-004); no such card on the account | Not walkable; TD-11 / TD-12 / TD-14 stay unconfirmed doubts. |

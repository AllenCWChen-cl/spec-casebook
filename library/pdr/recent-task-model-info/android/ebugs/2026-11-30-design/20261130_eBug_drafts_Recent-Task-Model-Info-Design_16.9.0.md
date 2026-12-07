# Recent Task Model Info (Android) — eBug drafts, design check 2026-11-30, PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 run `library/pdr/recent-task-model-info/android/runs/2026-11-30-design/` — the `figma` skill's design check (full check) of the AI Magic Design frames for My Artwork, the Image to Video Recent page, its edit mode and the Card/RecentTask close-ups, on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, the re-signed debuggable copy of 16.9.0 (2611251), TR261125-0064. Input: `design/ebug-findings.md` (33 ticked items; both review notes per item in `design/findings.json`). Every item was made a bug to file by the user (2026-11-30: 「mark everything as bug and file everything」).

**Status:** nothing filed, uploaded or commented. Filing target (confirm): TR261125-0064, 16.9.0.2611251, template Generic v16.9, Creator ETHAN_HSU, [AIAgent], API.

Rules: spec-agent-v2 `ebugs.md`, `figma/references/conformance.md` §5 and the spec agent v2 overlay: `[AIAgent][UI]`, owner RD, never `[UX]`; Spec Link = the Figma node; image = the design sheet (Figma left, app right) with a red box on the app side; one problem = one eBug. Layout findings: no log excerpt. The Design boards of this file draw the Cinematic Reel Creator task list as the model for every AI tool's Recent page, so the Figma side of each sheet says 「Cinematic Reel Creator」 where the app says 「Image to Video」.

**What is drafted:** 12 entries, all RD, Class UI (1 S2, 11 S3; S4 is almost never used in this pool), from the 33 items: merges, dedupes and drops in the tables at the end.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD, PM or PC-Doc.

---

## 1. ISS-RTM-31 — My Artwork feature row titles are drawn Bold; the Design uses Semibold (Roboto Medium on Android)  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-001 (design-check items 1)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Design-check items 1036:2960 weight:1036:2984 and 1285:13428 weight:1285:13452 (dark and light My Artwork frames; a weight does not depend on the theme). The app draws 「Image to Video」 (every My Artwork row title) at 700; Figma SF Pro Semibold (590) maps to Roboto Medium (500) in the PDRM guideline (KP-066). Kept apart from ISS-RTM-32 (the header tab): another element, another style.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] My Artwork: Feature row titles are Bold; Design uses Semibold (Medium on Android)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Check the row titles

Result:
Row titles such as 「Image to Video」 are drawn Bold (700).
摘要：My Artwork 的功能列標題（如「Image to Video」）為粗體（700）。
{16.9.0_rtm31_myartwork_row_title_bold.jpg}

Expect Result:
Row titles use the Design weight: SF Pro Semibold, Roboto Medium (500) on Android.
摘要：列標題應為設計稿字重：SF Pro Semibold，Android 對應 Roboto Medium（500）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, My Artwork (Video) frame, dark -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-2960
Spec Link: AI Magic Design Figma, My Artwork (Video) frame, light -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13428
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/01_ISS-RTM-31/`

---

## 2. ISS-RTM-32 — My Artwork selected header tab 「My Artwork」 is drawn Bold; the Design uses Semibold (Roboto Medium on Android)  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-001 (design-check items 2)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 1036:2960 weight:I1036:2998… and 1285:13428 weight:I1285:13466… (dark and light). The selected tab is 700 in the app; Figma Semibold → Roboto Medium 500 (KP-066). The 「AI Magic」 tab is Bold too (reviewer note).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] My Artwork: Selected tab 「My Artwork」 is Bold; Design uses Semibold (Medium on Android)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Check the header tabs

Result:
The selected header tab 「My Artwork」 is drawn Bold (700); 「AI Magic」 too.
摘要：頂部分頁「My Artwork」（選取中）為粗體（700），「AI Magic」亦同。
{16.9.0_rtm32_myartwork_tab_bold.jpg}

Expect Result:
The header tabs use the Design weight: SF Pro Semibold, Roboto Medium (500) on Android.
摘要：頂部分頁應為設計稿字重：SF Pro Semibold，Android 對應 Roboto Medium（500）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, My Artwork (Video) frame, dark -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-2960
Spec Link: AI Magic Design Figma, My Artwork (Video) frame, light -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13428
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/02_ISS-RTM-32/`

---

## 3. ISS-RTM-33 — The cloud-storage notice reads 「1 year」; the Design writes 「1 Year」 (also on the Cinematic Reel Creator task list)  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-001, TC-035 (design-check items 3)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 1036:3088 copy:1036:3101 and 1285:13513 copy:1285:13526. Filed at the user's request (2026-11-30). Only the capital differs. RD by the team text rule (the Design states the text, the app differs), but both review passes read the Design's mid-sentence capital as a likely typo: if you think the Design should change instead, flip the owner to PM. The Cinematic Reel Creator task list shows the same notice with the same 「1 year」, while its Design frames 107:2653, 110:15624 and 240:6516 write 「1 Year」; one eBug for both (same shared string). No Cinematic Reel ticket for it (its 2026-11-30 design check did not list it). Related, closed: DRA262611P0082 (AI Video Enhance's Recent task read 「1 year」, fixed to 「1 Year」 on 2611251, KF-014), so the fix was per tool and Image to Video / Cinematic Reel still have the old string on the same build: a new card naming it (closed, fixed elsewhere). DRA262607-0056 (Cinematic Reel, 16.5.5, closed) was about showing the notice on an empty list, not the wording.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Cloud-storage notice reads 「1 year」; Design writes 「1 Year」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Check the notice under the title

Result:
The notice reads 「…for 1 year.」; Cinematic Reel Creator's task list shows the same.
摘要：雲端保存提示顯示「…for 1 year.」，Cinematic Reel Creator 任務列表亦同。
{16.9.0_rtm33_notice_1_year.jpg}

Expect Result:
The notice matches the Design text: 「…for 1 Year.」, on both task lists.
摘要：提示文字應與設計稿一致：「…for 1 Year.」（兩處任務列表皆同）。
Spec string: 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」

[AI Recommendation]
Notice: Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video) frames 1036:3088 (dark) and 1285:13513 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3088
Spec Link: Cinematic Reel Creator Design Figma, task list frames 107:2653, 110:15624 and 240:6516 -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id=107-2653
Related: DRA262611P0082
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/03_ISS-RTM-33/`

---

## 4. ISS-RTM-34 — The Recent page's top-left button is a close ✕; the Design draws a back chevron ‹  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-001, TC-035 (design-check items 4, 32)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 1036:3088 visual:1 (dark) and 1285:13513 visual:1 (light), same in edit mode. The ✕ takes the user back to My Artwork, which is what the Design's ‹ says (R-090); only the icon differs.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Top-left button is a close ✕; Design draws a back chevron ‹
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Check the button at the top left

Result:
The top-left button is a close ✕, in and out of edit mode.
摘要：最近任務頁左上角為關閉 ✕（編輯模式內外皆同）。
{16.9.0_rtm34_close_x_not_back.jpg}

Expect Result:
The top-left button is the back chevron ‹ the Design draws.
摘要：左上角應為設計稿的返回箭頭 ‹。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video) frames 1036:3088 (dark) and 1285:13513 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3088
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/04_ISS-RTM-34/`

---

## 5. ISS-RTM-35 — Edit mode hides 「View」 on every card; the Design keeps it  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-004 (design-check items 5, 11)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Item 5 repeats on 12 card slots: 1036:3106, 1285:13531, 1036:3124, 1285:13549, 1036:3142, 1285:13567 (none, one and all selected; dark and light). Item 11 (the 「View」 fill sampled as the card background) is a consequence of the missing button, folded in. One review pass adds that these edit-mode boards were drawn before the model tag and that the card state table in Design Guideline · Cards decides whether a selected card shows a button; the Design boards draw it (dimmed on selected cards), so that is the Expect.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode hides 「View」 on every card; Design keeps it
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Check the cards

Result:
In edit mode no card shows its 「View」 button.
摘要：編輯模式中所有卡片的「View」按鈕都消失。
{16.9.0_rtm35_editmode_no_view.jpg} {16.9.0_rtm35_editmode_all_selected_no_view.jpg}

Expect Result:
Each card keeps its 「View」 button in edit mode, dimmed on a selected card, as the Design draws.
摘要：編輯模式中每張卡片應保留「View」按鈕（已選取的卡片為淡化），如設計稿。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3106
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13531
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/05_ISS-RTM-35/`

---

## 6. ISS-RTM-36 — Edit mode 「Delete」 label is 10 dp Regular; the Design sets 11 pt Semibold  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (design-check items 7, 8)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 7 (size: 10 dp against 11 pt, about 9 % smaller; the sp figure 9.05 has the 1.1 font scale taken out) and 8 (weight: 400 against Semibold → Roboto Medium 500, KP-066) are the same label's text style: one fix, one eBug. Six frames: 1036:3106, 1285:13531, 1036:3124, 1285:13549, 1036:3142, 1285:13567. Related, not a duplicate: DRA262611P0028 (AI Mini Drama's Recent Task 「Delete」 Regular with a smaller icon, open, marked fixed in 2611271): another tool's page; if the Recent task bar is shared, its fix may cover this one on 2611271 (not checked).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode 「Delete」 label is 10 dp Regular; Design uses 11 pt Semibold
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Check the 「Delete」 label at the bottom

Result:
「Delete」 under the trash icon is 10 dp and Regular (400).
摘要：垃圾桶下方「Delete」字級 10 dp、字重 Regular（400）。
{16.9.0_rtm36_editmode_delete_label.jpg}

Expect Result:
「Delete」 is 11 pt Semibold as in the Design (Roboto Medium 500 on Android).
摘要：「Delete」應為設計稿的 11 pt Semibold（Android 對應 Roboto Medium 500）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3106
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13531
Related: DRA262611P0028
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/06_ISS-RTM-36/`

---

## 7. ISS-RTM-37 — Edit mode 「Cancel」 is blue and Regular; the Design draws it in the primary text colour, Semibold  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (design-check items 9, 10, 15, 20, 28)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 9 (weight 400 against Semibold → Medium 500) and 10 (colour #2589FE against #FFFFFF on 1036:3106, 1036:3124, 1036:3142) are one label's style. Items 15, 20, 28 compare the dark capture with the light frames (#000000); the light-theme part is ISS-RTM-01 (DRA262611P0352), but the problem itself does not depend on the theme: the app draws 「Cancel」 in the accent blue in both themes, the Design in the primary text colour (white on dark, black on light), keeping blue for 「Select」. Folded in here.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode 「Cancel」 is blue Regular; Design uses primary text colour, Semibold
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Check 「Cancel」 at the top right

Result:
「Cancel」 is blue (#2589FE) and Regular (400).
摘要：編輯模式「Cancel」為藍色（#2589FE）、字重 Regular（400）。
{16.9.0_rtm37_editmode_cancel_blue.jpg}

Expect Result:
「Cancel」 is Semibold in the primary text colour (#FFFFFF dark, #000000 light), as in the Design.
摘要：「Cancel」應為 Semibold、主要文字色（深色 #FFFFFF、淺色 #000000），如設計稿。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3106
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13531
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/07_ISS-RTM-37/`

---

## 8. ISS-RTM-38 — Edit mode keeps the cloud-storage notice; the Design replaces that row with the edit actions  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (design-check items 12, 16)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 1036:3106 visual:1 (dark) and 1285:13531 visual:1 (light), same on every edit-mode frame. The Design's row holds 「Select All」 and 「Cancel」 at the right and no notice. The missing 「Select All」 itself is DRA262609-0033 (same OS, QA Propose Won't Fix) and is not refiled; this entry is only the notice that stays. If you read the notice as part of that ticket's layout, drop this one.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode keeps the cloud-storage notice; Design replaces it with edit actions
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Check the row under the title

Result:
In edit mode the cloud-storage notice stays, with 「Cancel」 beside it.
摘要：編輯模式中雲端保存提示仍顯示，「Cancel」在其旁。
{16.9.0_rtm38_editmode_notice_stays.jpg}

Expect Result:
In edit mode the notice is hidden and the row holds only the edit actions, as in the Design.
摘要：編輯模式應隱藏提示文字，該列只顯示編輯操作，如設計稿。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3106
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13531
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/08_ISS-RTM-38/`

---

## 9. ISS-RTM-39 — Edit mode has no bottom bar behind 「Delete」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (design-check items 13, 19)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items 1036:3106 visual:r1, 1036:3142 visual:r1 and 1036:3124 visual:1 (its second review note). The Design draws a dark grey bar (#14161A) with a grey top line (#30353C) behind the trash icon and 「Delete」; the app shows the page background.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Edit mode has no bottom bar behind 「Delete」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Check the area around 「Delete」 at the bottom

Result:
The trash icon and 「Delete」 sit on the page background with no bar.
摘要：垃圾桶與「Delete」直接放在頁面背景上，沒有底部列。
{16.9.0_rtm39_editmode_no_bottom_bar.jpg}

Expect Result:
「Delete」 sits on the Design's bottom bar: #14161A fill with a #30353C top line.
摘要：「Delete」應位於設計稿的底部列：#14161A 底色、#30353C 上框線。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3106
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/09_ISS-RTM-39/`

---

## 10. ISS-RTM-40 — The gap between a card's thumbnail and its text is 8 dp; the Design leaves 12 pt  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (design-check items 17, 21, 25, 29)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Items padding:…12395:9387 on 1036:3124, 1036:3142, 1285:13549, 1285:13567 (layout margin 8 dp; measured -6.6 against Figma). A gap does not depend on the theme. Same on every card, in and out of edit mode.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Gap between card thumbnail and text is 8 dp; Design uses 12 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Check the gap between a card's thumbnail and its date

Result:
The date, name and tag start about 8 dp after the thumbnail.
摘要：日期、名稱與標籤距縮圖約 8 dp。
{16.9.0_rtm40_card_text_gap.jpg}

Expect Result:
The text column starts 12 pt after the thumbnail, as in the Design.
摘要：文字欄應距縮圖 12 pt，如設計稿。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3124
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13549, 1285:13567 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13549
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/10_ISS-RTM-40/`

---

## 11. ISS-RTM-41 — A selected card is dimmed and keeps its grey outline; the Design marks it with a blue outline  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (design-check items 18, 22, 23, 26, 27, 30)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Border items 1036:3124, 1036:3142 (×2), 1285:13549, 1285:13567 (×2): the selected card keeps the 1 pt #1B1D21 outline; Figma draws 2 pt #2589FE. Visual items 1285:13549 and 1285:13567: the app dims the selected card under a dark overlay (name turns grey), the Design leaves its texts at full strength. One problem, the selected-card state. The Design's light-blue tint on the light frames is theme-dependent (light theme ignored: DRA262611P0352) and is left out of the Expect.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Selected card is dimmed with a grey outline; Design draws a blue outline
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Tap Select
6. Tap the checkbox of the first card
7. Check the selected card

Result:
The selected card keeps its thin grey outline and is dimmed; only the tick shows it is selected.
摘要：選取的卡片仍為灰色細框且整張變暗，只有勾選框顯示已選取。
{16.9.0_rtm41_selected_card_grey_outline.jpg} {16.9.0_rtm41_all_selected_grey_outline.jpg}

Expect Result:
A selected card has the Design's 2 pt blue (#2589FE) outline and its texts stay at full strength.
摘要：選取的卡片應有設計稿的 2 pt 藍色（#2589FE）外框，文字不變暗。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3124, 1036:3142 (dark) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1036-3124
Spec Link: AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13549, 1285:13567 (light) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1285-13549
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/11_ISS-RTM-41/`

---

## 12. ISS-RTM-42 — The model tag's text has about 11 dp side padding; the Design uses 8 pt  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-042 (design-check items 33)  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Item 1786:18192 visual:1 (Card/RecentTask, 1006 · Add model information). Fill #252C36, 4 pt corners, 20 pt height and 10 pt light-grey text match; the text sits about 11 dp from each side against Figma's 8 pt, so the tag is about 6 pt wider than its words need. The first review pass found it matching; the second measured the padding.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UI] Recent task: Model tag text has about 11 dp side padding; Design uses 8 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Magic on the bottom bar
3. Tap My Artwork
4. Tap Image to Video
5. Check the model tag on a card

Result:
The text in the model tag (e.g. 「Kling 4.0」) sits about 11 dp from each side.
摘要：模型標籤（如「Kling 4.0」）文字左右內距約 11 dp。
{16.9.0_rtm42_model_tag_padding.jpg}

Expect Result:
The tag's side padding is 8 pt as in the Design (60 pt minimum width).
摘要：標籤左右內距應為設計稿的 8 pt（最小寬度 60 pt）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: AI Magic Design Figma, Card/RecentTask frame 1786:18192 (1006 · Add model information (I2V/T2V)) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1786-18192
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0_images/12_ISS-RTM-42/`

---

## Already filed (same OS, not drafted; `dedupe.txt`)

| Items | Finding | Ticket |
|---|---|---|
| 6, 24 | Edit mode has no 「Select All」 / 「Deselect All」 (1036:3106, 1285:13531, 1036:3124, 1285:13549, 1036:3142, 1285:13567) | DRA262609-0033 (QA Propose Won't Fix, RD; Propose Won't Fix by RD 2026-09-23, QA agreed the same day; no reason recorded). Left off as the R1 batch did. |
| 14, 31 | The Recent page, its edit mode and the card close-ups stay dark with the phone in light theme (1285:13513, 1285:13531, 1285:13549, 1285:13567, 1789:3717, 1789:3720) | DRA262611P0352 (ISS-RTM-01, R1, Assigned, this TR) |

## Not raised (for the record)

| Item | Why |
|---|---|
| 11 (View colour sampled as the card background) | Consequence of the missing 「View」: folded into ISS-RTM-35. |
| Light-frame colour items 15, 20, 28 | Measured on dark captures against light frames; the theme-free part (「Cancel」 blue, not the primary text colour) folded into ISS-RTM-37. |
| Light tint on a selected card (part of 23, 30) | Theme-dependent (light theme ignored, DRA262611P0352); the outline and the dimming are in ISS-RTM-41. |
| Result page 1036:3224 / 1285:13586 | The frame draws another feature's result page (Cinematic Reel); no item from it is drafted. |

## Reconciliation against the report

### Delta

| Step | Count |
|---|---|
| Items in `ebug-findings.md` | 33 |
| Same OS, already filed: 6, 24 (DRA262609-0033); 14, 31 (DRA262611P0352) | −4 → 29 |
| Merged same problem on other screens / themes: 32→34, 11→35, 8→36, 10, 15, 20, 28→37 (with 9), 16→38, 19→39, 21, 25, 29→40 (with 17), 22, 23, 26, 27, 30→41 (with 18) | −17 → 12 |
| Entries | **12** |

### Item-by-item map

| Item | Where it went |
|---|---|
| 1 | 1. ISS-RTM-31 |
| 2 | 2. ISS-RTM-32 |
| 3 | 3. ISS-RTM-33 |
| 4, 32 | 4. ISS-RTM-34 |
| 5, 11 | 5. ISS-RTM-35 |
| 6, 24 | DRA262609-0033 (not drafted) |
| 7, 8 | 6. ISS-RTM-36 |
| 9, 10, 15, 20, 28 | 7. ISS-RTM-37 |
| 12, 16 | 8. ISS-RTM-38 |
| 13, 19 | 9. ISS-RTM-39 |
| 14, 31 | DRA262611P0352 (not drafted) |
| 17, 21, 25, 29 | 10. ISS-RTM-40 |
| 18, 22, 23, 26, 27, 30 | 11. ISS-RTM-41 |
| 33 | 12. ISS-RTM-42 |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
| PM | — (3 may move to PM if the Design's 「1 Year」 is the one to change) |

### Filing order

On TR261125-0064 (16.9.0.2611251), after your decisions: 1 – 12 in order.

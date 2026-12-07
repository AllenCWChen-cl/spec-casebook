# Swipe Collage (Android) — eBug drafts, run R2 (table v5), PhotoDirector 20.19.5 build 90201950

**Source:** spec-agent-v2 run `library/phd/swipe-collage/android/runs/2026-12-02-r2-pixel8a/` — phase R2 of draft `drafts/20261202-164000` (table v5, 187 rows), 2026-12-02 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server; Premium through the debug switch for R2-a – R2-f, Free for R2-g and R2-h. Tally: 129 Pass, 47 Fail, 11 Blocked, 0 Not run.

**Status:** nothing filed, uploaded or commented. No TR was named for this build (20.19.5); the review page offers the newest filed batch's account and TR to confirm. Dedupe: `dedupe.txt` (Android pool only, per OS); R1's tickets PHA262026P0071 – P0106 and the later P0147 – P0168 were read with their comments.

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line; the PM spec is a PDF, cited by board and spec ID), a red-boxed image on every entry, a logcat excerpt on the credit entry, no video. RD findings are `[AIAgent]` / `[AIAgent][UI]`; open questions go to PM (`[AIAgent][UX]` for user experience, Functional otherwise) with a proposal. A closed same-OS ticket whose bug is back is a new card naming it; an open one or a ruling is listed under *Already filed* / *Determined*.

**What is drafted:** 20 entries (ISS-SWC2-01…20) from 47 Fail and 2 Blocked (defect) rows: 15 to RD, 5 to PM.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-SWC2-01 — The photo picker opened from a frame's 「+」 has no 「Stock」 tab  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-171  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: The picker's top bar has only the 「All ▾」 album dropdown; there is no 「Photo」 / 「Stock」 tab, so no stock photo can be picked into a frame. 20.19.0 had a Stock tab here. Full expectation: The picker shows the 「Photo」 and 「Stock」 tabs, and a stock photo can be imported into a frame like a gallery photo. Seen in every picker of the run (3-frame, 1-frame, 20- and 24-slot canvases); the network was up. R-036, R-214 (Design photo_picker 23:531). TC-171 Fail. R1 on 20.19.0 had the Stock tab (Getty / Pexels).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Photo picker has no 「Stock」 tab, so no stock photo can be added
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap the top frame's 「+」
8. Tap the 「+」 again
9. Check the tabs at the top of the picker

Result:
The picker opened from a frame's 「+」 has only the 「All」 album dropdown, no 「Photo」 / 「Stock」 tabs.
摘要：從框格「+」開的選圖頁只有 All 下拉，沒有 Photo / Stock 分頁。
{20.19.5_swc201_picker_no_stock_tab.jpg}

Expect Result:
The picker has 「Photo」 and 「Stock」 tabs, and a stock photo can be added to a frame.
摘要：選圖頁應有 Photo / Stock 分頁，可放入素材庫照片。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Swipe Collage Design Figma, photo_picker board (tabs Photo / Stock) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=23-531
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/01_ISS-SWC2-01/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 從框格「+」開啟的選圖頁沒有「Stock」分頁
>
> **判斷依據：** R-036 / R-214：Design 的選圖頁有 Photo / Stock 分頁，Stock 照片能像相簿照片一樣匯入；20.19.5 拿掉了這個分頁。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點最上方框格的「+」  
> 8. 再點一次「+」  
> 9. 查看選圖頁上方的分頁  
>
> **結果：** 從框格「+」開的選圖頁只有 All 下拉，沒有 Photo / Stock 分頁。
>
> **預期結果：** 選圖頁應有 Photo / Stock 分頁，可放入素材庫照片。
>
> **QA 註記：** 本輪每一個選圖頁都一樣（3 格、1 格、20 格與 24 格的畫布），網路正常。20.19.0（R1）還有 Stock 分頁（Getty / Pexels）。TC-171 Fail。

---

## 2. ISS-SWC2-02 — The photo picker is not capped at 20: 21 photos can be selected on a canvas with 24 empty frames  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-045  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: The tray reads 「Select 1 to 24 photos to continue.」 and 「(21/24)」: the limit is the canvas's 24 empty frames and the 21st photo is accepted with no stop. Full expectation: The import is capped at 20 photos whatever the number of empty frames. Related: PHA262026P0074 (closed) fixed the per-page limit; the 20 cap it also asked for is still missing R-038. TC-045 Fail. Built on a 6-page canvas with 4 duplicated frames (24 empty slots); the limit follows empty slots, so the page count does not change the result.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Photo picker allows more than 20 photos (21 of 24 selected)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap the top frame on page 1
8. Tap Duplicate 4 times
9. Tap an empty spot of the page
10. Tap a frame's 「+」
11. Tap the 「+」 again
12. Select 21 photos
13. Check the tray count

Result:
The tray reads 「(21/24)」: the limit is the 24 empty frames and a 21st photo is accepted.
摘要：選取列顯示 (21/24)，上限等於空框數，第 21 張仍可選。
{20.19.5_swc202_tray_21_of_24.jpg}

Expect Result:
The import is capped at 20 photos, whatever the number of empty frames.
摘要：匯入上限 20 張，不論空框數。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0074 (closed: per-page limit fixed; the 20 cap is still missing)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-photo-picker board (D2-06: import limit capped at 20 on both platforms)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/02_ISS-SWC2-02/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 選圖沒有限制在 20 張：畫布有 24 個空框時可以選到 21 張
>
> **判斷依據：** R-038：D2-06 規定兩個平台匯入上限都是 20 張。P0074 修好的是每頁上限、已關閉；20 張上限還是沒有，所以開新單並註明 P0074。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點第 1 頁最上方的框格  
> 8. 點「Duplicate」4 次  
> 9. 點頁面空白處  
> 10. 點某個框格的「+」  
> 11. 再點一次「+」  
> 12. 選 21 張照片  
> 13. 查看下方選取列的張數  
>
> **結果：** 選取列顯示 (21/24)，上限等於空框數，第 21 張仍可選。
>
> **預期結果：** 匯入上限 20 張，不論空框數。
>
> **QA 註記：** 在 6 頁畫布上複製 4 個框格（共 24 個空位）測試；上限跟著空框數走，跟頁數無關。TC-045 Fail。

---

## 3. ISS-SWC2-03 — The Canvas still has a 「‹」 at the top, which the Design does not draw  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-026  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: A 「‹」 back button sits at the top left of the Canvas, beside the bottom ✕ ↶ ↷ ✓ row that 20.19.5 added. Full expectation: The Canvas has no top bar or 「‹」; ✕ under the tool bar is the way out, as the Design draws it. Related: PHA262026P0075 (cancelled, 「Behavior changed」: the ✕ ↶ ↷ ✓ row was added); only the 「‹」 is left R-031. TC-026 Fail. Year-end Recap 「20 photos · 6 pages」; the rest of the Canvas matches the Design.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Canvas keeps a top 「‹」 beside the new ✕ ↶ ↷ ✓ row
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Check the top left of the Canvas

Result:
A 「‹」 back button is still at the top left of the Canvas, above the new ✕ ↶ ↷ ✓ row.
摘要：畫布左上角仍有「‹」，底部已有 ✕ ↶ ↷ ✓。
{20.19.5_swc203_canvas_top_back.jpg}

Expect Result:
The Canvas has no top 「‹」; ✕ under the tool bar is the way out, as the Design draws it.
摘要：畫布不應有上方「‹」，離開用底部 ✕。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0075 (cancelled, behaviour changed: the ✕ ↶ ↷ ✓ row came; the top 「‹」 stayed)
Spec Link: Swipe Collage Design Figma, canvas_default board (no top bar; ✕ ↶ ↷ ✓ under the tool bar) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=69-6711
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/03_ISS-SWC2-03/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 畫布左上角還有 Design 沒畫的「‹」
>
> **判斷依據：** R-031（Design）：畫布沒有上方列。P0075 因為底部已加上 ✕ ↶ ↷ ✓ 而取消，但單上提到的左上「‹」仍在。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 查看畫布左上角  
>
> **結果：** 畫布左上角仍有「‹」，底部已有 ✕ ↶ ↷ ✓。
>
> **預期結果：** 畫布不應有上方「‹」，離開用底部 ✕。
>
> **QA 註記：** 用 Year-end Recap「20 photos · 6 pages」測試，畫布其他部分都符合 Design。TC-026 Fail。

---

## 4. ISS-SWC2-04 — The Background and Layers sheets have no ✕ / ✓, while the Sticker, Frame, Text Bubble and Ratio sheets do  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-090, TC-173, TC-108, TC-113  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: The Background sheet and the Layers list close only by the ⌄ at the top right (or Back) and have no ✕ / ✓ at the bottom; the Canvas's own ✕ ↶ ↷ ✓ row is hidden under them. The Sticker, Frame, Text Bubble and Ratio sheets have ✕ / ✓. Full expectation: Background and Layers have ✕ / ✓ at the bottom like the other sheets, as the Design draws them. Related: PHA262026P0087 (cancelled, 「Behavior changed」: ✓ came to the other sheets); these two still lack it Layers: a tap on the ⌄ once the list is scrolled does nothing (only Back closes it) R-086, R-206; Q-5 (what ✕ keeps) is ISS-SWC2-19. TC-090 (also 「Custom color」 is a pill, not a colour wheel first; Q-22), TC-173, TC-108, TC-113 Fail.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Background and Layers sheets have no ✕ / ✓ like the other sheets
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap Background
8. Check the bottom of the sheet
9. Tap the ⌄
10. Tap Layers
11. Check the bottom of the list

Result:
Background and Layers close only by ⌄ or Back and have no ✕ / ✓; the other sheets have them.
摘要：背景與圖層只能用 ⌄ 或返回鍵關閉，沒有 ✕ / ✓；其他面板有。
{20.19.5_swc204_background_no_x_check.jpg} {20.19.5_swc204_layers_no_x_check.jpg}

Expect Result:
Background and Layers have ✕ / ✓ at the bottom like the other sheets, as the Design draws them.
摘要：背景與圖層底部也應有 ✕ / ✓。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0087 (cancelled, behaviour changed: other sheets got ✓; these two did not)
Spec Link: Swipe Collage Design Figma, background_panel_solid board (⌄ and ✕ / ✓) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=69-6938
Spec Link: Swipe Collage Design Figma, Layers board (⌄ and ✕ / ✓) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=73-2199
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/04_ISS-SWC2-04/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Background 和 Layers 面板沒有 ✕ / ✓，Sticker、Frame、Text Bubble、Ratio 面板都有
>
> **判斷依據：** R-086 / R-206：Design 每個面板都畫了「⌄」和 ✕ / ✓。其中四個面板已經有了，Background 和 Layers 還沒有。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點「Background」  
> 8. 查看面板底部  
> 9. 點「⌄」  
> 10. 點「Layers」  
> 11. 查看清單底部  
>
> **結果：** 背景與圖層只能用 ⌄ 或返回鍵關閉，沒有 ✕ / ✓；其他面板有。
>
> **預期結果：** 背景與圖層底部也應有 ✕ / ✓。
>
> **QA 註記：** 這兩個面板只能用右上角「⌄」或返回鍵關閉，畫布本身的 ✕ ↶ ↷ ✓ 被面板蓋住。Layers 清單捲動後點「⌄」沒有反應，只有返回鍵關得掉。✕ 要保留還是捨棄是 Q-5（ISS-SWC2-19）。另外 TC-090 的「Custom color」是膠囊按鈕，不是先出現色環（Q-22）。TC-090、TC-173、TC-108、TC-113 Fail。

---

## 5. ISS-SWC2-05 — Text: Add Layer › Text opens the style sheet, not the editor, and a placed text can never be edited again  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-101, TC-175, TC-029  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: 「Text」 adds an 「Add text」 box and opens the PRESET / FONT / STYLE sheet with no keyboard; the editor opens only on a further tap on the box, and its field holds 「Add text」 as real text (typing appends to it). Once the sheet is closed, a tap, a second tap, a double tap or the tool bar 「Text」 never reopens the editor: the floating bar is Delete / Duplicate / Lock with no edit icon. A text bubble does reopen on a tap. Full expectation: 「Text」 opens the text editor with the keyboard and an empty field (「Add text」 as a hint); a placed text has a floating edit icon that reopens the editor. Related: PHA262026P0078 (closed): typing now works, but only while the creation sheet is open R-087, R-089 (edit icon). TC-101 (editor not opened, pre-filled 「Add text」), TC-175 (no edit icon, no re-edit), TC-029 (content cannot be changed). Text bubbles reopen on a tap.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: A placed text cannot be reopened to change its words
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap the round 「+」
8. Tap Text
9. Check the screen
10. Tap the 「Add text」 box
11. Tap the ⓧ in the field
12. Type Hi
13. Tap ✓ above the keyboard
14. Tap ✓ on the sheet
15. Tap the 「Hi」 text
16. Tap the 「Hi」 text again
17. Check for a text field or keyboard

Result:
A placed text never reopens the editor: no floating edit icon, and taps or 「Text」 do nothing.
摘要：已放上的文字無法再編輯：沒有浮動編輯鍵，點擊或「Text」都沒用。
{20.19.5_swc205_text_opens_style_sheet.jpg} {20.19.5_swc205_placed_text_no_edit_icon.jpg}

Expect Result:
Text opens the editor with the keyboard, and a placed text has an edit icon that reopens it.
摘要：Text 應直接開編輯器；已放文字有編輯鍵可再編輯。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0078 (closed: typing works only while the creation sheet is open)
Spec Link: Swipe Collage Design Figma, 2_add_text board (text editor with field, ⓧ and keyboard) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=54-1487
Spec Link: Swipe Collage Design Figma, 5_Text_bubble board (floating edit / duplicate / delete) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=54-2359
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/05_ISS-SWC2-05/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 文字：Add Layer › Text 開的是樣式面板而不是編輯器，放上畫布的文字之後也改不了
>
> **判斷依據：** R-087 / D1-42 與 Design 的 2_add_text：點 Text 應開編輯器；5_Text_bubble：浮動選單有編輯圖示。P0078 已關閉（現在打得進字），但放上畫布的文字還是無法再編輯。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點圓形「+」  
> 8. 點「Text」  
> 9. 查看畫面  
> 10. 點「Add text」文字框  
> 11. 點輸入欄裡的「ⓧ」  
> 12. 輸入 Hi  
> 13. 點鍵盤上方的「✓」  
> 14. 點面板上的「✓」  
> 15. 點「Hi」文字  
> 16. 再點一次「Hi」文字  
> 17. 查看是否出現輸入欄或鍵盤  
>
> **結果：** 已放上的文字無法再編輯：沒有浮動編輯鍵，點擊或「Text」都沒用。
>
> **預期結果：** Text 應直接開編輯器；已放文字有編輯鍵可再編輯。
>
> **QA 註記：** 點「Text」只加入「Add text」文字框並開出 PRESET / FONT / STYLE 面板，沒有鍵盤；要再點一下文字框才有編輯器，而且框裡的「Add text」是真的文字，輸入會接在後面。關掉面板後，單點、再點、連點兩下或工具列「Text」都打不開編輯器，浮動選單只有 Delete / Duplicate / Lock，沒有編輯圖示。Text Bubble 點一下就能重新編輯。TC-101、TC-175、TC-029 Fail。

---

## 6. ISS-SWC2-06 — Locked frames and images: no 「Frame locked」 / 「Image locked」, Delete disabled, and the locked image has no Duplicate  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-079, TC-081, TC-082, TC-085, TC-087, TC-088  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: Locking a frame or an image shows no 「Frame locked」 / 「Image locked」. On a locked frame the floating Delete and the tool bar Delete are greyed out and do nothing (Duplicate and Unlock work). On a locked image every tool bar item but Unlock is disabled, Delete included, and the floating icons are Delete (disabled) / Replace (disabled) / Unlock, with no Duplicate. Full expectation: Locking shows 「Frame locked」 / 「Image locked」. A locked frame keeps Delete, Duplicate and Unlock working (floating Delete / Duplicate / Unlock); a locked image keeps Unlock and Delete on its tool bar and floating Delete / Duplicate / Unlock. Related: PHA262026P0084 (closed) made image Lock work; R1 F-18 (held) had no floating Unlock, now fixed R-071 – R-077. TC-079, 081, 082 (frame), 085, 087, 088 (image) Fail. Locked frame: corner handles and rotate / move go away (pass); Duplicate makes a locked copy (pass).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Locked frame and image disable Delete and show no locked label
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap the film-strip frame's border
8. Tap the floating Lock
9. Check the screen
10. Tap the floating Delete
11. Tap a photo inside a frame
12. Tap the photo again
13. Tap Lock
14. Check the floating icons
15. Tap the floating Delete

Result:
Locking shows no 「Frame locked」 / 「Image locked」, Delete is disabled, and a locked image has no Duplicate.
摘要：鎖定後無鎖定提示，Delete 停用，鎖定圖片也沒有 Duplicate。
{20.19.5_swc206_locked_frame_delete_disabled.jpg} {20.19.5_swc206_locked_image_no_duplicate.jpg}

Expect Result:
Locking shows the locked label; Delete, Duplicate and Unlock keep working on locked frames and images.
摘要：應顯示鎖定提示，鎖定時 Delete、Duplicate、Unlock 仍可用。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0084 (closed: image Lock now works)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-locks board (D1-33: 「Frame locked」; Delete / Duplicate / Unlock stay enabled)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-locks board (D1-34: 「Image locked」; Unlock / Delete stay enabled; floating Delete / Duplicate / Unlock)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/06_ISS-SWC2-06/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 鎖住的框格和圖片：沒有「Frame locked」/「Image locked」，Delete 不能按，鎖住的圖片也沒有 Duplicate
>
> **判斷依據：** R-071 – R-077（D1-33 / D1-34）：鎖住時要顯示提示字、Delete 仍可用，鎖住的圖片要有 Duplicate。20.19.5 鎖得住，但 Delete 被停用，也不顯示提示字。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點底片造型框格的邊框  
> 8. 點浮動選單的「Lock」  
> 9. 查看畫面  
> 10. 點浮動選單的「Delete」  
> 11. 點框格裡的照片  
> 12. 再點一次照片  
> 13. 點「Lock」  
> 14. 查看浮動選單的圖示  
> 15. 點浮動選單的「Delete」  
>
> **結果：** 鎖定後無鎖定提示，Delete 停用，鎖定圖片也沒有 Duplicate。
>
> **預期結果：** 應顯示鎖定提示，鎖定時 Delete、Duplicate、Unlock 仍可用。
>
> **QA 註記：** 鎖住的框格：浮動與工具列的 Delete 都變灰、按了沒反應（Duplicate、Unlock 正常）；四角控制點與旋轉 / 移動消失（符合）。鎖住的圖片：除了 Unlock 以外工具列全部停用，浮動選單是 Delete（停用）/ Replace（停用）/ Unlock，沒有 Duplicate。P0084（已關閉）修好了圖片鎖定；R1 的 F-18 缺浮動 Unlock，現已修好。TC-079、081、082（框格）與 085、087、088（圖片）Fail。

---

## 7. ISS-SWC2-07 — The Background eyedropper pin stays at the top of the sheet and cannot pick a photo's colour  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-095  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: The eyedropper's pin appears fixed at the sheet's top edge over the paper; dragging it does not move it, and a tap on a photo picks the pin's own cream colour, not the photo's blue. Full expectation: The eyedropper's pin follows the finger onto the canvas and picks the colour under it, including a photo's colour. Related: PHA262026P0088 (closed, verified on 202611231214): the same pin is fixed again on 20.19.5 R-084. TC-095 Fail, 2/2 (tap and fingerdrag). O-16: once used, the pin stays drawn over the sheet and the Canvas.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Background eyedropper pin cannot be moved to pick a photo's colour
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap a frame's 「+」
8. Tap the 「+」 again
9. Select 5 photos
10. Tap Next
11. Tap Background
12. Tap Custom color
13. Tap the eyedropper
14. Drag the pin onto a photo
15. Tap a photo's blue area

Result:
The eyedropper pin stays at the top of the sheet; a drag does not move it and a tap picks the pin's cream.
摘要：滴管圖釘固定在面板頂端，拖不動，點照片只取到米色。
{20.19.5_swc207_eyedropper_pin_fixed.jpg}

Expect Result:
The pin follows the finger onto the canvas and picks the colour under it, a photo's included.
摘要：圖釘應跟手指移動並取得其下顏色（含照片）。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0088 (closed, verified on 202611231214; the pin is fixed again)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-background board (D1-23: the eyedropper picks a colour from the canvas)
Spec Link: Swipe Collage Design Figma, background_panel_solid board (Custom color picker with eyedropper) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=72-1786
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/07_ISS-SWC2-07/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Background 的滴管圖釘固定在面板上緣，無法吸取照片的顏色
>
> **判斷依據：** R-084（D1-23）：滴管要能吸取畫布上的顏色。P0088 已關閉，但圖釘又固定住了：屬於已關閉、問題又出現的單。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點某個框格的「+」  
> 8. 再點一次「+」  
> 9. 選 5 張照片  
> 10. 點「Next」  
> 11. 點「Background」  
> 12. 點「Custom color」  
> 13. 點滴管  
> 14. 把取色圖釘拖到照片上  
> 15. 點照片的藍色區域  
>
> **結果：** 滴管圖釘固定在面板頂端，拖不動，點照片只取到米色。
>
> **預期結果：** 圖釘應跟手指移動並取得其下顏色（含照片）。
>
> **QA 註記：** 圖釘固定在面板上緣、壓在紙面上，拖不動；點照片吸到的是圖釘自己位置的米色，不是照片的藍色。點擊與手指拖曳各試一次，2/2 重現。O-16：用過之後圖釘會一直畫在面板和畫布上。TC-095 Fail。

---

## 8. ISS-SWC2-08 — Pages opens with no page selected and no 「Page n / N」, although the Canvas was on a page  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-118  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: Pages opens with no page selected (no orange border) and no 「Page 2 / 3」 above the − | + stepper; the text appears only after a page is tapped. Full expectation: Pages opens with the Canvas's current page selected and 「Page 2 / 3」 shown above the stepper. Related: PHA262026P0094 (closed): the stepper and the counter came, but no page is selected on entry R-103, R-104; Q-9 answered (total pages). TC-118 Fail.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Pages selects no page and shows no 「Page n / N」 on entry
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap Pages
8. Tap − 3 times
9. Tap ✓
10. Swipe the Canvas to page 2
11. Tap Pages
12. Check the page strip and the text above the stepper

Result:
Pages opens with no page selected and no 「Page 2 / 3」 until a page is tapped.
摘要：進入頁面管理時沒有選取頁面，也沒有「Page 2 / 3」。
{20.19.5_swc208_pages_nothing_selected.jpg}

Expect Result:
Pages opens with the Canvas's current page selected and 「Page 2 / 3」 shown.
摘要：進入時應選取目前頁並顯示「Page 2 / 3」。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0094 (closed: stepper and counter came; no page selected on entry)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-pages board (D1-41 / D1-28 / D1-29: selected page, page text, stepper)
Spec Link: Swipe Collage Design Figma, page board (「Page 5 / 5」 and the − | + stepper) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=74-3076
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/08_ISS-SWC2-08/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 開啟 Pages 時沒有選中任何頁面，也沒有「Page n / N」，雖然畫布停在某一頁
>
> **判斷依據：** R-104 / D1-41：進入時要選中目前頁面並顯示頁碼。P0094 的標題就是「進入時沒選中頁面」，這部分又出現了。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點「Pages」  
> 8. 點「−」3 次  
> 9. 點「✓」  
> 10. 把畫布滑到第 2 頁  
> 11. 點「Pages」  
> 12. 查看頁面列與「− | +」上方的文字  
>
> **結果：** 進入頁面管理時沒有選取頁面，也沒有「Page 2 / 3」。
>
> **預期結果：** 進入時應選取目前頁並顯示「Page 2 / 3」。
>
> **QA 註記：** 開啟時沒有橘框、「− | +」上方也沒有「Page 2 / 3」，要先點一頁才會出現。− | + 與頁數計數（P0094）已經有了；Q-9 已有答案（總頁數）。TC-118 Fail。

---

## 9. ISS-SWC2-09 — Pages: a tap on a page's ↔ selects the page, and dragging shows no 「Hold ≡ & drag to reorder」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-120, TC-121  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: A plain tap on the ↔ under page 1 selects page 1 (orange border moves, 「Page 3 / 3」 → 「Page 1 / 3」); while a page is dragged it is lifted and tilted, but no 「Hold ≡ & drag to reorder」 appears. Full expectation: A tap on ↔ does nothing; while dragging, the page is enlarged and translucent and 「Hold ≡ & drag to reorder」 is shown. Related: PHA262026P0097 (closed, verified for the lifted page); the tap and the hint it also named are unchanged R-107. TC-120, TC-121 Fail. Long-press reorder itself works (TC-129 Pass). P0082's resolution (no swap hint, as the original Collage) may apply to the hint as well: for the reviewer.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Pages move button selects on a tap; no reorder hint while dragging
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap Pages
8. Tap − 3 times
9. Tap the third page
10. Tap the ↔ under the first page
11. Check the selected page
12. Long-press the ↔ under the first page
13. Drag it to the right
14. Check for a hint

Result:
A tap on a page's ↔ selects that page, and dragging shows no 「Hold ≡ & drag to reorder」.
摘要：點 ↔ 會選取該頁，拖曳時沒有排序提示。
{20.19.5_swc209_move_tap_selects_page.jpg} {20.19.5_swc209_drag_no_hint.jpg}

Expect Result:
A tap on ↔ does nothing; a drag shows the page enlarged with 「Hold ≡ & drag to reorder」.
摘要：點 ↔ 無反應；拖曳時放大並顯示排序提示。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0097 (closed, verified for the lifted page only)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-pages board (D1-25: tap does nothing; drag enlarged and translucent, hint)
Spec Link: Swipe Collage Design Figma, page board (move button) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=74-3076
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/09_ISS-SWC2-09/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Pages：單點頁面下方的「↔」會選中該頁，拖曳時也沒有「Hold ≡ & drag to reorder」提示
>
> **判斷依據：** R-107（D1-25）：點「↔」不應有反應，拖曳時要有提示。P0097 只驗證了拖起時的頁面樣式；其餘部分請審核者判斷是否已接受。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點「Pages」  
> 8. 點「−」3 次  
> 9. 點第 3 頁  
> 10. 點第 1 頁下方的「↔」  
> 11. 查看目前選中的頁面  
> 12. 長按第 1 頁下方的「↔」  
> 13. 往右拖曳  
> 14. 查看是否出現提示  
>
> **結果：** 點 ↔ 會選取該頁，拖曳時沒有排序提示。
>
> **預期結果：** 點 ↔ 無反應；拖曳時放大並顯示排序提示。
>
> **QA 註記：** 單點第 1 頁的「↔」會把橘框移到第 1 頁（「Page 3 / 3」→「Page 1 / 3」）；拖曳時頁面會浮起並傾斜，但沒有提示字。長按換頁本身正常（TC-129 Pass）。P0082 的處理（換位不需提示，跟原本 Collage 一樣）可能也適用於這個提示，請審核者判斷。TC-120、TC-121 Fail。

---

## 10. ISS-SWC2-10 — System Back does not close the 「Discard changes?」 dialog (seen once in two segments)  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-159  ·  **Reproduce:** 1/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: With 「Discard changes?」 / 「All your existing changes will be lost.」 open, two presses of system Back left it open; only Keep / Discard closed it (17:20). Later in the run (18:2x) Back did close the same dialog. Full expectation: System Back closes the dialog as Keep does and stays on the Canvas with the edits. Related: PHA262026P0077 (closed, verified on 202611241407) Team rule R-134 (Q-14): Android system Back equals the screen's own close / cancel R-134, Q-14. TC-159 Fail (question in the run: spec silent). TC-158 Pass (Back opens the dialog). R2-d saw Back close it: intermittent, reproduce 1/2.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: System Back does not close 「Discard changes?」 on the Canvas
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap the top frame's 「+」
8. Tap the 「+」 again
9. Tap the album dropdown
10. Tap Sample Photos
11. Select 3 photos
12. Tap Next
13. Tap ✕
14. Press the system Back key
15. Press the system Back key
16. Check the dialog

Result:
Two presses of system Back left 「Discard changes?」 open; only Keep or Discard closed it.
摘要：按兩次系統返回鍵，「Discard changes?」仍未關閉。
{20.19.5_swc210_discard_dialog_after_back.jpg}

Expect Result:
System Back closes the dialog as Keep does and stays on the Canvas.
摘要：系統返回鍵應同 Keep，關閉對話框並留在畫布。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0077 (closed, verified on 202611241407); reproduce 1/2
Spec Link: Swipe Collage PhDM Spec.pdf (PM), leave-notes board (D1-10: 「Discard changes?」 with Discard / Keep, as Edit Room)
Spec Link: Swipe Collage Design Figma, canvas_default board (Canvas exit) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=69-6711
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/10_ISS-SWC2-10/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 系統返回鍵關不掉「Discard changes?」對話框（兩段測試中出現一次）
>
> **判斷依據：** 團隊規則 R-134（Q-14）：Android 系統返回鍵等於畫面自己的關閉 / 取消。P0077 已關閉，但 20.19.5 有一次返回鍵沒反應，重現 1/2。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點最上方框格的「+」  
> 8. 再點一次「+」  
> 9. 點相簿下拉選單  
> 10. 點「Sample Photos」  
> 11. 選 3 張照片  
> 12. 點「Next」  
> 13. 點「✕」  
> 14. 按系統返回鍵  
> 15. 按系統返回鍵  
> 16. 查看對話框  
>
> **結果：** 按兩次系統返回鍵，「Discard changes?」仍未關閉。
>
> **預期結果：** 系統返回鍵應同 Keep，關閉對話框並留在畫布。
>
> **QA 註記：** 「Discard changes?」開著時按兩次返回鍵都沒關（17:20），只有 Keep / Discard 能關；同一輪稍後（18:2x）返回鍵又關得掉，屬於偶發。TC-158（返回鍵會開出對話框）Pass。TC-159 Fail（測試時記為 question：規格沒寫）。

---

## 11. ISS-SWC2-11 — Free user: the Template Preview of a PRO template shows no 「PRO」 icon  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-025  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: On Free the crowned card opens the Template Preview 「Template」 / 「10 photos · 1 page」 / 「Use Template」 with no PRO icon or crown anywhere (screen and page source). Use Template opens the Canvas, as it should. Full expectation: A CMS-PRO template's preview shows a 「PRO」 icon at the top right; the template can still be used. Account: Free (Debug settings 「Set to subscriber」 OFF, Mine 「Upgrade to Premium!」). Related: PHA262026P0103 (closed): the preview is now reachable on Free R-026. TC-025 Fail. R1's IAP at the card (P0103) is fixed.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Template Preview of a PRO template shows no 「PRO」 icon
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the crowned Year-end Recap 「10 photos · 1 page」 card
6. Check the top right of the preview

Result:
On Free the PRO template's Template Preview shows no 「PRO」 icon or crown.
摘要：免費帳號的 PRO 範本預覽沒有 PRO 圖示或皇冠。
{20.19.5_swc211_preview_no_pro_icon.jpg}

Expect Result:
The preview of a PRO template shows a 「PRO」 icon at the top right.
摘要：PRO 範本預覽右上角應有 PRO 圖示。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0103 (closed: the preview is now reachable on Free)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-template-preview board (D3-02 / D3-04: PRO icon at the top right; free user can use it, IAP at export)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/11_ISS-SWC2-11/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Free 使用者：PRO 範本的 Template Preview 沒有「PRO」圖示
>
> **判斷依據：** R-026（D3-02）：PRO 範本的預覽頁要顯示 PRO 圖示。卡片上有皇冠，預覽頁什麼都沒有。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點有皇冠的 Year-end Recap「10 photos · 1 page」卡片  
> 6. 查看預覽頁右上角  
>
> **結果：** 免費帳號的 PRO 範本預覽沒有 PRO 圖示或皇冠。
>
> **預期結果：** PRO 範本預覽右上角應有 PRO 圖示。
>
> **QA 註記：** 帳號為 Free（Debug settings「Set to subscriber」OFF，Mine 顯示「Upgrade to Premium!」）。有皇冠的卡片打開預覽頁「Template」/「10 photos · 1 page」/「Use Template」，畫面與頁面原始碼都沒有 PRO 或皇冠；按 Use Template 能進畫布（正確）。R1 一點卡片就跳 IAP 的問題（P0103）已修好。TC-025 Fail。

---

## 12. ISS-SWC2-12 — Free user exporting a PRO template gets the IAP page without 「Paid style applied」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-149  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: ✓ opens 「PhotoDirector Premium」 at once, before anything is saved, but nowhere on it is 「Paid style applied」. Full expectation: The IAP page for an export with PRO content says 「Paid style applied」. Account: Free (Debug settings 「Set to subscriber」 OFF, Mine 「Upgrade to Premium!」). IAP layout: the Design's B (Yearly / Monthly, 「Start 7-Day Free Trial」), Q-21 R-128. TC-149 Fail. Nothing saved before the IAP (MediaStore unchanged).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Export with a PRO template shows the IAP without 「Paid style applied」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the crowned Year-end Recap 「10 photos · 1 page」 card
6. Tap Use Template
7. Tap ✓
8. Check the page

Result:
✓ on a PRO template opens 「PhotoDirector Premium」 before saving, with no 「Paid style applied」.
摘要：PRO 範本按 ✓ 跳 IAP，但沒有「Paid style applied」。
{20.19.5_swc212_iap_no_paid_style_text.jpg}

Expect Result:
The IAP page for an export with PRO content says 「Paid style applied」.
摘要：含 PRO 內容匯出的 IAP 頁應顯示「Paid style applied」。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-save-page / states-template-preview board (D3-04: Free user with PRO content gets the IAP (「Paid style applied」) on Export)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/12_ISS-SWC2-12/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Free 使用者匯出 PRO 範本時，IAP 頁沒有「Paid style applied」
>
> **判斷依據：** R-128（D3-04）指定這個 IAP 要顯示「Paid style applied」。IAP 出現的時機正確，但沒有這句話。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點有皇冠的 Year-end Recap「10 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點「✓」  
> 8. 查看出現的頁面  
>
> **結果：** PRO 範本按 ✓ 跳 IAP，但沒有「Paid style applied」。
>
> **預期結果：** 含 PRO 內容匯出的 IAP 頁應顯示「Paid style applied」。
>
> **QA 註記：** 帳號為 Free。按「✓」後立刻開出「PhotoDirector Premium」，還沒存任何檔案（相簿沒有變化），頁面上找不到「Paid style applied」。IAP 版面是 Design 的 B 版（年繳 / 月繳、「Start 7-Day Free Trial」，Q-21）。TC-149 Fail。

---

## 13. ISS-SWC2-13 — Free user: tapping a PRO frame or PRO texture opens the IAP page instead of applying it  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-105, TC-093, TC-150, TC-151  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: Tapping a crowned frame (Add Layer › Frame) or a crowned texture (Background › TEXTURE) opens 「PhotoDirector Premium」 at once; ✕ returns with nothing added or applied. So a Free user cannot try PRO frames or textures, and the export IAP for PRO content (TC-150, TC-151) can never be reached. Full expectation: A Free user can add a PRO frame and apply a PRO texture on the Canvas; the IAP page comes only at export. Account: Free (Debug settings 「Set to subscriber」 OFF, Mine 「Upgrade to Premium!」). Related: PHA262026P0104 (closed): the crowns now show, the gate moved to the tap Blocked by this: TC-150 (export with a PRO frame), TC-151 (export with a PRO texture) R-128, R-093, R-105. TC-105 and TC-093 Fail 2/2; TC-150 and TC-151 Blocked upstream. No NEW tags shown (CMS marks none, as P0104's verify noted).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Free user cannot apply a PRO frame or texture: the tap opens the IAP
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap the round 「+」
8. Tap Frame
9. Tap a crowned frame
10. Check the page
11. Tap ✕
12. Tap Background
13. Tap TEXTURE
14. Tap a crowned texture
15. Check the page

Result:
On Free a tap on a crowned frame or texture opens the IAP page, and nothing is added after ✕.
摘要：免費帳號點有皇冠的框或材質直接跳 IAP，關閉後沒加上。
{20.19.5_swc213_crowned_frame_tapped.jpg} {20.19.5_swc213_texture_tap_opens_iap.jpg}

Expect Result:
A Free user can add a PRO frame or texture; the IAP page comes only at export.
摘要：免費帳號應可使用 PRO 框與材質，匯出時才跳 IAP。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0104 (closed: crowns now shown); blocks TC-150 / TC-151
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-save-page / states-template-preview board (D3-04: PRO content (template, frame or texture) gates at Export)
Spec Link: Swipe Collage Design Figma, background_panel_texture board (crown on texture tiles) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=72-1505
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/13_ISS-SWC2-13/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Free 使用者：點 PRO 框或 PRO 材質會直接跳 IAP，無法套用
>
> **判斷依據：** R-128 / R-026：Free 使用者可以先用 PRO 內容，匯出時才要求升級（PRO 範本現在就是這樣）。框和材質卻在點的當下就擋住。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點圓形「+」  
> 8. 點「Frame」  
> 9. 點有皇冠的框  
> 10. 查看出現的頁面  
> 11. 點「✕」  
> 12. 點「Background」  
> 13. 點「TEXTURE」  
> 14. 點有皇冠的材質  
> 15. 查看出現的頁面  
>
> **結果：** 免費帳號點有皇冠的框或材質直接跳 IAP，關閉後沒加上。
>
> **預期結果：** 免費帳號應可使用 PRO 框與材質，匯出時才跳 IAP。
>
> **QA 註記：** 帳號為 Free。點有皇冠的框（Add Layer › Frame）或有皇冠的材質（Background › TEXTURE）會立刻開出「PhotoDirector Premium」，按 ✕ 回來後什麼都沒加上。因此 Free 使用者無法試用 PRO 框與材質，匯出 PRO 內容的 IAP（TC-150、TC-151）也永遠走不到。P0104（已關閉）讓皇冠顯示出來，但擋住的位置移到了點擊時。看不到任何 NEW 標籤（CMS 沒有標）。TC-105、TC-093 Fail 2/2；TC-150、TC-151 因此 Blocked。

---

## 14. ISS-SWC2-14 — Restore after a kill brings back the state from when the app last left the foreground; later edits are lost  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-036, TC-037  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: 「Do you want to continue editing?」 appears only on entering Swipe Collage, and Continue restores the canvas as it was at the Home key (blue background, empty frames): the 3 photos placed afterwards are gone. With no Home before the kill (edits only in the foreground), no dialog appears at all and everything is lost. Full expectation: After the app is killed during editing, 「Continue editing?」 appears and Continue restores the latest edits of the project (pages, photos, background). Related: PHA262026P0106 (closed, verified on 202611232103 with a kill after leaving the app) Dialog copy: 「Do you want to continue editing?」 / 「You have an unsaved image from a previous edit.」 Cancel / Continue (Edit Room's); Q-16: shown on entering Swipe Collage R-034. TC-036 (attempt 1 at 20:00: foreground force-stop, no dialog anywhere; attempt 2 at 20:15: dialog on Swipe Collage entry), TC-037 (20:15 Continue → the 20:01 Home state; a second check with Home at 20:17 restored exactly that state). TC-038 Cancel Pass. Undo history is not kept after restore.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: After a kill, Continue editing restores an older state; recent edits are lost
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap Background
8. Tap a blue swatch
9. Tap the ⌄
10. Press the Home key
11. Tap the APP icon
12. Tap the top frame's 「+」
13. Tap the 「+」 again
14. Select 3 photos
15. Tap Next
16. Run 「adb shell am force-stop com.cyberlink.photodirector」
17. Launch the APP
18. Tap Swipe Collage on the Launcher
19. Tap Continue
20. Check the Canvas

Result:
Continue restores the canvas as it was at the Home key; the photos added later are lost.
摘要：Continue 只還原到按 Home 時的狀態，之後加的照片遺失。
{20.19.5_swc214_edits_before_kill.jpg} {20.19.5_swc214_restored_older_state.jpg}

Expect Result:
Continue restores the latest edits of the project: pages, photos and background.
摘要：Continue 應還原最新的編輯（頁面、照片、背景）。

Note:
Device: Google Pixel 8a / Android 16
Related: PHA262026P0106 (closed, verified with a kill after leaving the app)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), leave-notes board (D1-10: 「Continue editing?」 after a kill restores the project)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/14_ISS-SWC2-14/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 強制停止後的還原，只回到 App 最後一次切到背景時的狀態，之後的編輯會遺失
>
> **判斷依據：** R-034：按 Continue 要還原專案。草稿只在 App 離開前景時存一次，所以編輯中當機或被停止，之後的編輯全部遺失。P0106 是用「按 Home 後再強制停止」驗證的。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點「Background」  
> 8. 點藍色色票  
> 9. 點「⌄」  
> 10. 按 Home 鍵  
> 11. 點 App 圖示  
> 12. 點最上方框格的「+」  
> 13. 再點一次「+」  
> 14. 選 3 張照片  
> 15. 點「Next」  
> 16. 執行「adb shell am force-stop com.cyberlink.photodirector」強制停止 App  
> 17. 開啟 App  
> 18. 點首頁上的「Swipe Collage」  
> 19. 點「Continue」  
> 20. 查看畫布  
>
> **結果：** Continue 只還原到按 Home 時的狀態，之後加的照片遺失。
>
> **預期結果：** Continue 應還原最新的編輯（頁面、照片、背景）。
>
> **QA 註記：** 「Do you want to continue editing?」只在進入 Swipe Collage 時出現；按 Continue 還原的是按 Home 當時的畫布（藍色背景、空框），之後放的 3 張照片不見了。如果強制停止前沒有切過背景（只在前景編輯），完全不會出現對話框，所有編輯都遺失。對話框文案沿用 Edit Room 的版本；Q-16：在進入 Swipe Collage 時顯示。還原後不保留 undo 紀錄。TC-036、TC-037 Fail；TC-038（Cancel）Pass。

---

## 15. ISS-SWC2-15 — After an Edit Room edit is killed, the older Swipe Collage canvas is still offered on the next Swipe Collage entry  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-039  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: At launch the Edit Room's 「Do you want to continue editing?」 is offered (latest edit). After Cancel, entering Swipe Collage offers the same dialog again and Continue restores the older Swipe Collage canvas (blue background). Full expectation: Only the latest editing record (the Edit Room edit) is offered; the older Swipe Collage record is not offered afterwards. Related: ISS-SWC2-14 (the restore snapshot) R-035 (hidden clause, TC-039). TC-039 Fail. O-27: four tile entries under a per-app language showed no dialog (WindowLeaked in askResumeDraft when the activity was recreated).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Both the Edit Room edit and an older Swipe Collage edit are offered for restore
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap Background
8. Tap a blue swatch
9. Tap the ⌄
10. Press the Home key
11. Tap the APP icon
12. Tap Edit
13. Tap a photo
14. Tap Crop
15. Tap Flip Horizontally
16. Tap ✓
17. Run 「adb shell am force-stop com.cyberlink.photodirector」
18. Launch the APP
19. Tap Cancel
20. Swipe the Launcher tool grid left
21. Tap Collage
22. Tap the 「Try Swipe Collage!」 banner
23. Tap Continue

Result:
After the Edit Room restore was offered and cancelled, Swipe Collage offered its older canvas too.
摘要：取消 Edit Room 的還原後，進 Swipe Collage 又詢問較舊的拼貼。
{20.19.5_swc215_edit_room_restore_at_launch.jpg} {20.19.5_swc215_older_collage_restored.jpg}

Expect Result:
Only the latest editing record is offered; the older Swipe Collage record is not offered after it.
摘要：只應詢問最新的一筆編輯，不再詢問較舊的拼貼。

Note:
Device: Google Pixel 8a / Android 16
Related: ISS-SWC2-14 (restore snapshot)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), leave-notes board (D1-18: only the latest editing record is restored (one task at a time))
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/15_ISS-SWC2-15/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Edit Room 的編輯被強制停止後，下次進入 Swipe Collage 還是會問要不要還原較舊的畫布
>
> **判斷依據：** R-035（D1-18）：同時只會有一個工作，只還原最新那一筆。實際上兩筆紀錄都問了，一前一後。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點「Background」  
> 8. 點藍色色票  
> 9. 點「⌄」  
> 10. 按 Home 鍵  
> 11. 點 App 圖示  
> 12. 點「Edit」  
> 13. 點一張照片  
> 14. 點「Crop」  
> 15. 點「Flip Horizontally」  
> 16. 點「✓」  
> 17. 執行「adb shell am force-stop com.cyberlink.photodirector」強制停止 App  
> 18. 開啟 App  
> 19. 點「Cancel」  
> 20. 在首頁工具格向左滑  
> 21. 點「Collage」  
> 22. 點「Try Swipe Collage!」橫幅  
> 23. 點「Continue」  
>
> **結果：** 取消 Edit Room 的還原後，進 Swipe Collage 又詢問較舊的拼貼。
>
> **預期結果：** 只應詢問最新的一筆編輯，不再詢問較舊的拼貼。
>
> **QA 註記：** 開 App 時先問 Edit Room 的「Do you want to continue editing?」（最新的編輯）。按 Cancel 後進入 Swipe Collage 又問一次，按 Continue 還原出較舊的 Swipe Collage 畫布（藍色背景）。相關：ISS-SWC2-14（還原的存檔時機）。O-27：用個別 App 語言重開時，有四次從磚塊進入都沒出現對話框（activity 重建時 askResumeDraft 發生 WindowLeaked）。TC-039 Fail。

---

## 16. ISS-SWC2-16 — PM decision: Swipe Collage has a Launcher tile and a Launcher hero banner, which the spec rules out  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-004  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: The Launcher has a 「Swipe Collage」 tile with a 「NEW」 tag on page 1 of the tool grid and a rotating hero banner 「Swipe Collages ›」 (plural); both open the Template Page. 20.19.0 had neither. Full expectation: Proposal: keep both Launcher entries, name the banner 「Swipe Collage」 (singular, as everywhere else), and add them to the spec's entry list (PM to confirm). Each new entry gets its own entry pass in the next table (AGENTS 2026-11-26) R-001. TC-004 Fail (question). O-4 (plural 「Swipe Collages」) folded in.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: Launcher tile and hero banner open it; the spec has no Launcher entry
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Check the Launcher tool grid
3. Tap Swipe Collage
4. Tap ‹
5. Wait for the hero banner 「Swipe Collages」
6. Tap the hero banner

Result:
A 「Swipe Collage」 Launcher tile and a 「Swipe Collages」 hero banner both open the Template Page.
摘要：Launcher 有 Swipe Collage 磚與主橫幅，都開範本頁。
{20.19.5_swc216_launcher_swipe_collage_tile.jpg}

Expect Result:
Proposal: keep both entries, name the banner 「Swipe Collage」 and add them to the spec (PM to confirm).
摘要：提案：保留兩入口、橫幅用單數並寫入規格（請 PM 確認）。

Note:
Device: Google Pixel 8a / Android 16
Related: the spec (D1-07) names the Collage banner as the only entry
Spec Link: Swipe Collage PhDM Spec.pdf (PM), entry-banner board (D1-07: the only in-app entry is the Collage banner; no Launcher shortcut)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/16_ISS-SWC2-16/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** PM 決定：Swipe Collage 在首頁有磚塊和主橫幅，規格寫的是只有 Collage 橫幅一個入口
>
> **判斷依據：** R-001 / D1-07 說 Collage 裡的橫幅是唯一入口。這個 build 在首頁多了兩個入口，可能是規格之後的產品調整，所以請 PM 決定。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 查看首頁工具格  
> 3. 點「Swipe Collage」  
> 4. 點「‹」  
> 5. 等首頁主橫幅輪播到「Swipe Collages」  
> 6. 點主橫幅  
>
> **結果：** Launcher 有 Swipe Collage 磚與主橫幅，都開範本頁。
>
> **預期結果：** 提案：保留兩入口、橫幅用單數並寫入規格（請 PM 確認）。
>
> **QA 註記：** 首頁工具格第 1 頁有「Swipe Collage」磚塊（帶「NEW」），主橫幅輪播有「Swipe Collages ›」（複數），兩者都會開 Template Page；20.19.0 兩個都沒有。提案：保留這兩個首頁入口，橫幅改成單數「Swipe Collage」，並把它們加進規格的入口清單（待 PM 確認）。下一版表格會替每個新入口加上入口測試（AGENTS 2026-11-26）。TC-004 Fail（question），O-4（複數名稱）併入。

---

## 17. ISS-SWC2-17 — PM decision: a template's page backgrounds are locked photo slots: picked photos fill them and they hide the Background colour  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-046, TC-091  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: Of 7 picked photos, 5 fill page 1's frames and 2 become the full-page backgrounds of pages 1 and 2, while page 2's frame keeps its 「+」. The page backgrounds are locked empty photo slots (Layers' bottom rows with a padlock), so a Background swatch changes nothing visible until that slot is unlocked and deleted. Full expectation: Proposal: page backgrounds are not photo slots; picked photos fill frames only, page by page, and a Background swatch or texture replaces the template's page background (PM to confirm). The Template Preview shows sample photos only in the frames, plain page backgrounds R-037, R-081. TC-046 and TC-091 Fail (question). O-14 (the slot is a separate locked element).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: Page backgrounds act as photo slots: photos fill them and hide Background
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Tap a page-1 frame's 「+」
8. Tap the 「+」 again
9. Select 7 photos
10. Tap Next
11. Check pages 1 and 2
12. Tap Background
13. Tap a blue swatch
14. Check the pages

Result:
2 of 7 picked photos became page backgrounds, and a Background swatch is hidden under those slots.
摘要：7 張中 2 張變成頁面背景，背景色被背景照片格蓋住。
{20.19.5_swc217_photos_as_page_backgrounds.jpg} {20.19.5_swc217_swatch_hidden_by_slot.jpg}

Expect Result:
Proposal: photos fill frames only, and a swatch or texture replaces the page background (PM to confirm).
摘要：提案：照片只填框格，背景色取代頁面背景（請 PM 確認）。

Note:
Device: Google Pixel 8a / Android 16
Related: O-14 (the page background is a separate locked element)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-canvas board (F2 / F4: every hole is an add-image frame; the limit is the number of empty frames)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), states-background board (D1-23 / F10: a swatch or texture becomes the page background)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/17_ISS-SWC2-17/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** PM 決定：範本的頁面背景是鎖住的照片格：選的照片會被放進去，也會蓋住 Background 的顏色
>
> **判斷依據：** 規格沒說頁面背景是照片格；App 把它當成照片格，匯入和 Background 的行為都因此改變。這可能是刻意設計，所以請 PM 決定。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 點第 1 頁某個框格的「+」  
> 8. 再點一次「+」  
> 9. 選 7 張照片  
> 10. 點「Next」  
> 11. 查看第 1、2 頁  
> 12. 點「Background」  
> 13. 點藍色色票  
> 14. 查看各頁  
>
> **結果：** 7 張中 2 張變成頁面背景，背景色被背景照片格蓋住。
>
> **預期結果：** 提案：照片只填框格，背景色取代頁面背景（請 PM 確認）。
>
> **QA 註記：** 選 7 張照片，5 張放進第 1 頁的框，2 張變成第 1、2 頁的整頁背景，第 2 頁的框反而還是「+」。頁面背景是鎖住的空照片格（Layers 最下面有掛鎖的那幾列），所以點 Background 色票畫面不會變，要先解鎖並刪掉那一格才看得到。提案：頁面背景不算照片格；選的照片只依頁序放進框，Background 色票或材質會取代範本的頁面背景（待 PM 確認）。Template Preview 的範例照片也只出現在框裡。TC-046、TC-091 Fail（question）；O-14。

---

## 18. ISS-SWC2-18 — PM decision (Q-17): ✕ on an unedited Canvas leaves without 「Discard changes?」  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-035  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: With only zoom and pan done, ✕ returns straight to the Template Preview with no 「Discard changes?」. Full expectation: Proposal: an unedited Canvas leaves without 「Discard changes?」, as the app does now; the dialog shows only after an edit (PM to confirm, Q-17). Q-17: the spec does not say whether an unedited Canvas asks Held once by the reviewer in R1 (F-10); filed now so Q-17 is settled R-033, Q-17. TC-035 Fail (question).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: ✕ on an unedited Canvas leaves without asking (Q-17)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「20 photos · 6 pages」 card
6. Tap Use Template
7. Pinch the Canvas
8. Tap ✕
9. Check the screen

Result:
With only zoom and pan done, ✕ returns to the Template Preview with no 「Discard changes?」.
摘要：未編輯時按 ✕ 直接回範本預覽，不詢問。
{20.19.5_swc218_unedited_exit_no_dialog.jpg}

Expect Result:
Proposal: an unedited Canvas leaves without asking; the dialog shows only after an edit (PM to confirm).
摘要：提案：未編輯直接離開，有編輯才詢問（請 PM 確認）。

Note:
Device: Google Pixel 8a / Android 16
Related: Q-17 (whether an unedited Canvas asks is not stated)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), leave-notes board (D1-10: leaving the Canvas shows 「Discard changes?」)
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/18_ISS-SWC2-18/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** PM 決定（Q-17）：畫布沒有編輯時按 ✕ 直接離開，不跳「Discard changes?」
>
> **判斷依據：** Q-17 尚未決定；跑完一整輪就要把它發出去。R1 也有同樣的問題被保留（F-10）。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「20 photos · 6 pages」卡片  
> 6. 點「Use Template」  
> 7. 雙指縮放畫布  
> 8. 點「✕」  
> 9. 查看畫面  
>
> **結果：** 未編輯時按 ✕ 直接回範本預覽，不詢問。
>
> **預期結果：** 提案：未編輯直接離開，有編輯才詢問（請 PM 確認）。
>
> **QA 註記：** 只做了縮放和平移，按「✕」直接回到 Template Preview，沒有「Discard changes?」。提案：沒有編輯過的畫布離開時不跳對話框，跟 App 現在一樣，有編輯過才跳（待 PM 確認，Q-17）。TC-035 Fail（question）。

---

## 19. ISS-SWC2-19 — PM decision (Q-5): ✕ on a sheet discards on Ratio, Sticker and Text Bubble but Background keeps on ⌄ / Back  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-117, TC-162  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: Ratio ✕ puts the canvas back to the ratio it had (9:16) after 16:9 was applied; Sticker and Text Bubble ✕ (and system Back) remove what was just added. Background (⌄ or Back) keeps the colour applied. Full expectation: Proposal: on every sheet ✓ keeps the change and ✕ (and system Back) discards what the sheet changed, as the Design's ✕ / ✓ pair implies; Background gets the same ✕ / ✓ (ISS-SWC2-04) (PM to confirm, Q-5). Q-5 (TBD 4): the PM proposed that ✕ keeps; the Design now draws ✓ beside ✕ R-086, R-134, Q-5. TC-117 and TC-162 Fail (question); TC-098 (Background ⌄ keeps) and TC-102 (Text ✕ discards) Pass as recorded.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: Sheet ✕ discards on Ratio, Sticker, Text Bubble; Background keeps (Q-5)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap Ratio
8. Tap 16:9
9. Tap ✕
10. Check the Canvas ratio
11. Tap the round 「+」
12. Tap Sticker
13. Tap a sticker
14. Tap ✕
15. Check the Canvas

Result:
Ratio, Sticker and Text Bubble ✕ undo the change, while Background closed by ⌄ or Back keeps it.
摘要：比例、貼圖、對話框按 ✕ 會還原，背景用 ⌄ 關閉則保留。
{20.19.5_swc219_ratio_16x9_applied.jpg} {20.19.5_swc219_ratio_x_reverted.jpg}

Expect Result:
Proposal: on every sheet ✓ keeps and ✕ or Back discards the sheet's change (PM to confirm).
摘要：提案：所有面板 ✓ 保留、✕ 或返回捨棄（請 PM 確認）。

Note:
Device: Google Pixel 8a / Android 16
Related: Q-5 (the PM proposal says ✕ keeps; the Design draws ✓ beside ✕)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), flow-table / tbd board (F10 / TBD-4: a sheet's ✕ closes and keeps the applied changes (proposal))
Spec Link: Swipe Collage Design Figma, Ratio board (✕ / ✓) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=74-2830
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/19_ISS-SWC2-19/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** PM 決定（Q-5）：Ratio、Sticker、Text Bubble 按 ✕ 會捨棄變更，Background 用 ⌄ / 返回卻會保留
>
> **判斷依據：** Q-5 尚未決定：PM 的提案（✕ 保留）和 Design 的 ✕ / ✓ 配對互相矛盾，App 兩種都有。請 PM 決定。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點「Ratio」  
> 8. 點「16:9」  
> 9. 點「✕」  
> 10. 查看畫布比例  
> 11. 點圓形「+」  
> 12. 點「Sticker」  
> 13. 點一個貼圖  
> 14. 點「✕」  
> 15. 查看畫布  
>
> **結果：** 比例、貼圖、對話框按 ✕ 會還原，背景用 ⌄ 關閉則保留。
>
> **預期結果：** 提案：所有面板 ✓ 保留、✕ 或返回捨棄（請 PM 確認）。
>
> **QA 註記：** 套用 16:9 後按 Ratio 的「✕」，畫布回到原本的 9:16；Sticker 與 Text Bubble 按「✕」（或返回鍵）會刪掉剛加的內容。Background 用「⌄」或返回鍵關閉時會保留已套用的顏色。提案：每個面板都是 ✓ 保留、✕（與返回鍵）捨棄這個面板做的變更，符合 Design 的 ✕ / ✓ 配對；Background 也加上 ✕ / ✓（ISS-SWC2-04）（待 PM 確認，Q-5）。TC-117、TC-162 Fail（question）；TC-098（Background ⌄ 保留）與 TC-102（Text ✕ 捨棄）照紀錄為 Pass。

---

## 20. ISS-SWC2-20 — PM decision (Q-27): Removal charges 2 credits and Advanced Enhance 6 inside Swipe Collage; D4-01 says no credits  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-155, TC-172  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Full observation: In the journey, Gen AI Removal charges 2 credits (1992 → 1990, ObjectRemovalV2) and Advanced Enhance shows 「Enhance」 at 6 and charges 6 (1998 → 1992). Standard Enhance is free. The Design draws Enhance at 5. Full expectation: Proposal: Removal and Enhance keep their own rooms' prices inside Swipe Collage (Removal 2, Advanced Enhance 6), and the spec's D4-01 「no credits」 and the Design's 「5」 are updated to say so (PM to confirm, Q-27). Account: Premium (Debug settings 「Set to subscriber」 ON, Mine 「Hello VIP!」). Q-27: D4-01 says the feature charges no credits; the Design draws Enhance at 5 Held once by the reviewer in R1 (F-22); filed now so Q-27 is settled R-130, R-211, Q-27. TC-155 and TC-172 Fail (question). Credit history: ObjectRemovalV2 −2, PhotoEnhance −6.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Removal (2) and Advanced Enhance (6) charge credits in Swipe Collage (Q-27)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Swipe the Launcher tool grid left
3. Tap Collage
4. Tap the 「Try Swipe Collage!」 banner
5. Tap the Year-end Recap 「3 photos · 1 page」 card
6. Tap Use Template
7. Tap the top frame's 「+」
8. Tap the 「+」 again
9. Tap the album dropdown
10. Tap Sample Photos
11. Select 3 photos
12. Tap Next
13. Tap the bottom photo
14. Tap the photo again
15. Tap Removal
16. Brush over an object
17. Tap Generate
18. Tap ✓
19. Tap the photo
20. Tap AI Enhance
21. Tap Advanced
22. Check the price

Result:
Removal charges 2 credits and Advanced Enhance 6 inside Swipe Collage; Standard Enhance is free.
摘要：拼貼中 Removal 扣 2 點、進階 Enhance 扣 6 點。
{20.19.5_swc220_advanced_enhance_6_credits.jpg} {20.19.5_swc220_removal_balance_1990.jpg} {20.19.5_swc220_log.txt}

Expect Result:
Proposal: both keep their rooms' prices in Swipe Collage and the spec says so (PM to confirm).
摘要：提案：沿用原價格並更新規格（請 PM 確認）。

Note:
Device: Google Pixel 8a / Android 16
Related: Q-27 (D4-01 says no credits; the Design draws Enhance at 5)
Spec Link: Swipe Collage PhDM Spec.pdf (PM), overview board (D4-01: non-generative, no credits charged)
Spec Link: Swipe Collage Design Figma, Enhance_2 board (「Enhance」 at 5 credits) -
https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id=67-6424
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_Swipe-Collage-R2_20.19.5_images/20_ISS-SWC2-20/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** PM 決定（Q-27）：在 Swipe Collage 裡 Removal 扣 2 點、Advanced Enhance 扣 6 點，D4-01 寫的是不扣點
>
> **判斷依據：** Q-27 尚未決定：D4-01（不扣點）和 Design 畫的 Enhance 5 點彼此矛盾，也都和 App 不同。請 PM 決定價格。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 在首頁工具格向左滑  
> 3. 點「Collage」  
> 4. 點「Try Swipe Collage!」橫幅  
> 5. 點 Year-end Recap 的「3 photos · 1 page」卡片  
> 6. 點「Use Template」  
> 7. 點最上方框格的「+」  
> 8. 再點一次「+」  
> 9. 點相簿下拉選單  
> 10. 點「Sample Photos」  
> 11. 選 3 張照片  
> 12. 點「Next」  
> 13. 點最下方的照片  
> 14. 再點一次照片  
> 15. 點「Removal」  
> 16. 用筆刷塗抹一個物件  
> 17. 點「Generate」  
> 18. 點「✓」  
> 19. 點照片  
> 20. 點「AI Enhance」  
> 21. 點「Advanced」  
> 22. 查看價格  
>
> **結果：** 拼貼中 Removal 扣 2 點、進階 Enhance 扣 6 點。
>
> **預期結果：** 提案：沿用原價格並更新規格（請 PM 確認）。
>
> **QA 註記：** 帳號為 Premium（Debug settings「Set to subscriber」ON，Mine 顯示「Hello VIP!」）。流程中 Gen AI Removal 扣 2 點（1992 → 1990，ObjectRemovalV2），Advanced Enhance 顯示「Enhance」6 點並扣 6 點（1998 → 1992）；Standard Enhance 免費。Design 畫的是 5 點。提案：在 Swipe Collage 裡 Removal 和 Enhance 沿用各自功能的價格（Removal 2、Advanced Enhance 6），並把規格 D4-01 的「不扣點」和 Design 的「5」改成一致（待 PM 確認，Q-27）。R1 審核時也保留過一次（F-22）。點數紀錄：ObjectRemovalV2 −2、PhotoEnhance −6。TC-155、TC-172 Fail（question）。

---

## Already filed (same OS) — dedupe.txt only

| Cases | Finding | Ticket |
|---|---|---|
| TC-114, TC-176 | Ratio offers PM's 7 ratios; no 3:2 / Custom / Original (Q-25) | PHA262026P0092 (NewCreated, PM) |
| TC-139 | Image Quality ignored: 1080 × 1920 at Efficient and Maximum (Q-8) | PHA262026P0101 (NewCreated, PM) |
| TC-179 | One-page Save & Share has no 「You might also like」 | PHA262026P0100 (NewCreated, PM; its body names the one-page section) |
| TC-069 | No 「Long press & drag to swap」 hint | PHA262026P0082 (Close: no hint per RD's resolution, as the original Collage) |
| TC-073, TC-104 | Frame thumbnails carry no photo count (Q-24) | PHA262026P0083 (Close: the slot layout shows the count per RD's resolution) |

## Not raised — determined or ruled

| Cases | Finding | Why |
|---|---|---|
| TC-012, TC-017 | 5 category tabs, 「Year-end Recap」, 37 cards | KF-004 and R1 reviewer (F-48): the Test Server's template set is temporary |
| TC-056 | No PRO tag on Removal / Enhance on Premium (Q-20) | Q-20 determined: Free shows the crown (TC-061), Premium hides crowns; the Design draws none (Design first) |
| TC-040 | Picker: tray copy 「Select 1 to 3 photos to continue.」, first tap selects the frame | Copy held by the reviewer in R1 (F-5); first tap ruled by PHA262026P0160 (Close, as RD's fix describes); no Stock tab is ISS-SWC2-01 |
| TC-182 | LINE not installed (Blocked test-data) | Share targets: PHA262026P0102 (Cancelled, 「Behavior changed」) |

## Observations

- O-1: Not raised: script text drawn past the 3-photo template's page: PHA262026P0161 (RDResolved).
- O-2: Not raised: album dropdown panel ~330 px tall (the shared Collage picker).
- O-3: Not raised: 「Tap to expand albums」 bubble clipped at the right edge (the shared Collage picker).
- O-4: Folded into ISS-SWC2-16 (plural 「Swipe Collages」).
- O-5: Not raised: frame 「+」 needs two taps; PHA262026P0160 closed as RD's fix describes.
- O-6: Not raised: a moved photo may leave part of its cell empty; the spec states no limit.
- O-7: Not raised: selection outline far wider than the film-strip frame: PHA262026P0167 (Cancelled).
- O-8: Not raised: toast 「Frame Selected」 when Back clears image focus. Minor.
- O-9: Not raised: Frame thumbnails slow to load (network).
- O-10: Not raised: tool note (my captures in /sdcard reached MediaStore; removed).
- O-11: Not raised: Removal intro shown every time (「Don't show again」 never ticked).
- O-12: Not raised: not reproduced in R2-e.
- O-13: Not raised: download mark kept on downloaded frames. Minor.
- O-14: Folded into ISS-SWC2-17 (page-background photo slots).
- O-15: Not raised: pinch-out shrinks the pages to a strip. Behaviour note.
- O-16: Folded into ISS-SWC2-07 (eyedropper pin).
- O-17: Not raised: Pages ✕ with no change moves the Canvas page and drops redo; to recheck.
- O-18: Not raised: tiny ↔ / ••• at 10 pages: PHA262026P0166 (NewCreated).
- O-19: Not raised: tool artefact (my uiautomator dump crash).
- O-20: Not raised: Save toast and export sizes (information).
- O-21: Not raised: tool note (IAP carousel blocks UiAutomator).
- O-22: Not raised: Test Server balance changed across pm clear (knowledge inbox).
- O-23: Not raised: two upsell dialogs before Free Removal (Removal room, another feature).
- O-24: Not raised: every-3-exports IAP is a prompt (Q-15 determined).
- O-25: Not raised: tool note (activate clears the task).
- O-26: Not raised: hero banner kept German text after a language switch until a relaunch. Minor.
- O-27: Folded into ISS-SWC2-15 (WindowLeaked on the resume dialog under a per-app language).
- O-28: Not raised: white / cream swatches without outline on the light sheet (design check).

## Reconciliation against the run

| Case | Result | Where |
|---|---|---|
| TC-004 | Fail question | F-16 ISS-SWC2-16 |
| TC-005 | Blocked test-data | — (Blocked: test-data) |
| TC-006 | Blocked test-data | — (Blocked: test-data) |
| TC-007 | Blocked test-data | — (Blocked: test-data) |
| TC-008 | Blocked test-data | — (Blocked: test-data) |
| TC-012 | Fail question | not raised: KF-004 and R1 reviewer |
| TC-014 | Blocked test-data | — (Blocked: test-data) |
| TC-017 | Fail question | not raised: KF-004 and R1 reviewer |
| TC-040 | Fail defect | not raised: Copy held by the reviewer in R1 |
| TC-171 | Fail defect | F-1 ISS-SWC2-01 |
| TC-045 | Fail defect | F-2 ISS-SWC2-02 |
| TC-046 | Fail question | F-17 ISS-SWC2-17 |
| TC-026 | Fail defect | F-3 ISS-SWC2-03 |
| TC-029 | Fail defect | F-5 ISS-SWC2-05 |
| TC-035 | Fail question | F-18 ISS-SWC2-18 |
| TC-159 | Fail question | F-10 ISS-SWC2-10 |
| TC-056 | Fail question | not raised: Q-20 determined: Free shows the crown |
| TC-069 | Fail defect | already filed: PHA262026P0082 |
| TC-073 | Fail defect | already filed: PHA262026P0083 |
| TC-079 | Fail defect | F-6 ISS-SWC2-06 |
| TC-081 | Fail defect | F-6 ISS-SWC2-06 |
| TC-082 | Fail defect | F-6 ISS-SWC2-06 |
| TC-085 | Fail defect | F-6 ISS-SWC2-06 |
| TC-087 | Fail defect | F-6 ISS-SWC2-06 |
| TC-088 | Fail defect | F-6 ISS-SWC2-06 |
| TC-172 | Fail question | F-20 ISS-SWC2-20 |
| TC-090 | Fail defect | F-4 ISS-SWC2-04 |
| TC-091 | Fail question | F-17 ISS-SWC2-17 |
| TC-095 | Fail defect | F-7 ISS-SWC2-07 |
| TC-173 | Fail defect | F-4 ISS-SWC2-04 |
| TC-162 | Fail question | F-19 ISS-SWC2-19 |
| TC-101 | Fail defect | F-5 ISS-SWC2-05 |
| TC-175 | Fail defect | F-5 ISS-SWC2-05 |
| TC-104 | Fail defect | already filed: PHA262026P0083 |
| TC-108 | Fail defect | F-4 ISS-SWC2-04 |
| TC-113 | Fail defect | F-4 ISS-SWC2-04 |
| TC-114 | Fail defect | already filed: PHA262026P0092 |
| TC-117 | Fail question | F-19 ISS-SWC2-19 |
| TC-176 | Fail defect | already filed: PHA262026P0092 |
| TC-118 | Fail defect | F-8 ISS-SWC2-08 |
| TC-120 | Fail defect | F-9 ISS-SWC2-09 |
| TC-121 | Fail defect | F-9 ISS-SWC2-09 |
| TC-179 | Fail defect | already filed: PHA262026P0100 |
| TC-139 | Fail question | already filed: PHA262026P0101 |
| TC-141 | Blocked test-data | — (Blocked: test-data) |
| TC-181 | Blocked test-data | — (Blocked: test-data) |
| TC-182 | Blocked test-data | not raised: Share targets: PHA262026P0102 |
| TC-183 | Blocked test-data | — (Blocked: test-data) |
| TC-155 | Fail question | F-20 ISS-SWC2-20 |
| TC-025 | Fail defect | F-11 ISS-SWC2-11 |
| TC-093 | Fail defect | F-13 ISS-SWC2-13 |
| TC-105 | Fail defect | F-13 ISS-SWC2-13 |
| TC-149 | Fail defect | F-12 ISS-SWC2-12 |
| TC-150 | Blocked defect | F-13 ISS-SWC2-13 |
| TC-151 | Blocked defect | F-13 ISS-SWC2-13 |
| TC-036 | Fail defect | F-14 ISS-SWC2-14 |
| TC-037 | Fail defect | F-14 ISS-SWC2-14 |
| TC-039 | Fail defect | F-15 ISS-SWC2-15 |

Pass rows (129) need no entry.

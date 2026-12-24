# AI Music Generator (Android) — eBug drafts, design check against the Lyria 3 Design, PDR-A 17.1.0 build 2612232

**Source:** pdr-spec-agent-v2 design check `library/pdr/ai-music-generator/android/runs/2026-12-24-design/` (figma skill, conformance branch, REQ-007), 2026-12-24 on Google Pixel 10 / adb 58221FDCR003BJ, Android 17, build 17.1.0 (2612232) re-signed debuggable, Stage server, QA test account (Free), app language English. 40 of 42 Design screens compared by two independent review passes.

**Status:** drafts, nothing filed. The user chose in chat (2026-12-24) to draft the clearer differences and leave out 8 subtle ones. That choice was put as 19; one of them (play buttons not dimmed in 「Manage」) turned out to be in the text of DRA262612P0271 already, so 18 are drafted.

**To confirm before filing:** the TR. The findings are from build 2612232; the last batch's TR261221-0046 is for 2612211, and no TR for 2612232 is recorded here. Creator as well.

Rules: spec-agent-v2 `ebugs.md`, the eBug overlay, `[UI]`, owner RD. Severity S2 on all: the Design states each value (rule of 2026-12-23), although most are small to look at.

Each image shows the Design left and the app right, the place boxed in red; the enlarged part is on top. The Chinese under each entry is a reading copy and is never filed.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

Filed by: ALLENCW_CHEN on 2026-12-24, 15 of 18, TR261223-0075 (filed_bugcodes.md). Not filed: ISS-AMG-40, 23, 35 (held by the user). Do not file ISS-AMG-40 as drafted: 「Manage」 is tappable while generating only when a finished task exists (user, 2026-12-24).

## 1. ISS-AMG-40 — 「Manage」 is missing while the only task is generating  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2900:16692 missing:I2909:14241;12810:7482 (TC-049)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** DRA262612P0269 (NeedCodeReview) is the empty page, where 「Manage」 should be dimmed; here a task is listed and the portrait Design draws it active. The cause may be the same (the app seems to count finished tasks only), so check this again on the build that carries that fix. With a finished task also listed the app does show 「Manage」 (Design 2914:25001). The landscape frame 2995:59254 draws it dimmed while generating (Q-13, assumption: portrait counts); both frames show it, none removes it. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「Manage」 is missing while the only task is still generating
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Sign in with an account that has no song in 「My AI Music」
3. Tap 「AI Magic」
4. Tap the card 「AI Music Generator」
5. Type 「Blend musical elements from different cultures to create a unique fusion.」 in the text box
6. Tap 「Generate Song」
7. Tap 「Go to My AI Music」
8. Check the top right of the page while the songs are generating

Result:
There is no 「Manage」 on the page until a task has finished.
摘要：任務完成前，頁面上沒有「Manage」。
{17.1.0_amg22_manage_generating.jpg}

Expect Result:
「Manage」 is shown in blue beside the storage notice while the task is generating.
摘要：生成中也應在說明文字旁顯示藍色的「Manage」。
Spec string: 「Manage」

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Main flow board (「Manage」 beside the notice while generating) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2900-16692
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/01_ISS-AMG-40/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 唯一的任務還在生成時，「Manage」不見了
>
> **判斷依據：** 直向設計稿在生成中仍顯示藍色的「Manage」。可能和 DRA262612P0269 同一個原因，請優先看。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 用「My AI Music」裡沒有任何歌曲的帳號登入  
> 3. 點「AI Magic」  
> 4. 點「AI Music Generator」卡片  
> 5. 在文字框輸入「Blend musical elements from different cultures to create a unique fusion.」  
> 6. 點「Generate Song」  
> 7. 點「Go to My AI Music」  
> 8. 在歌曲生成中查看頁面右上角  
>
> **結果：** 任務完成前，頁面上沒有「Manage」。
>
> **預期結果：** 生成中也應在說明文字旁顯示藍色的「Manage」。
>
> **QA 註記：** DRA262612P0269（NeedCodeReview）講的是空白頁，「Manage」應該變暗；這張是清單裡已有生成中的任務。app 似乎只計算已完成的任務，所以帶有該修正的 build 出來後要再測一次。清單裡同時有已完成的任務時，「Manage」會正常顯示。橫向設計稿在生成中把它畫成變暗（Q-13，暫以直向為準），但沒有任何一張稿是拿掉它。

---

## 2. ISS-AMG-23 — In landscape the language menu covers its own field and 「Generate Song」  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 3007:20054 visual:3 (TC-173)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The landscape frame is 816 pt high and the phone shows only part of it, so there is less room above the box; even so the open box and its state cannot be seen. In portrait the menu opens above the box, as drawn. The other order of the languages is not part of this entry. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: [Landscape] language menu covers its own box and 「Generate Song」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Turn on 「Vocal」
5. Turn the phone to landscape
6. Swipe up to 「Settings」
7. Tap the box of 「Language」
8. Check where the menu opens

Result:
The menu opens over its own box and covers part of 「Generate Song」.
摘要：語言選單蓋住自己的欄位與部分「Generate Song」。
{17.1.0_amg23_land_language.jpg}

Expect Result:
The menu opens above the box, which stays visible with a blue border.
摘要：選單應往上展開，欄位保持可見並顯示藍色外框。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Landscape AI Music Generator board (the open Language menu above its box) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=3007-20054
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/02_ISS-AMG-23/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 橫向時，語言選單蓋住自己的欄位和「Generate Song」
>
> **判斷依據：** 橫向設計稿的選單往上展開；直向的 app 正常，只有橫向有問題。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 開啟「Vocal」  
> 5. 把手機轉成橫向  
> 6. 往上滑到「Settings」  
> 7. 點「Language」的欄位  
> 8. 查看選單展開的位置  
>
> **結果：** 語言選單蓋住自己的欄位與部分「Generate Song」。
>
> **預期結果：** 選單應往上展開，欄位保持可見並顯示藍色外框。
>
> **QA 註記：** 橫向設計稿高 816 pt，手機只顯示其中一部分，欄位上方空間較少；但目前完全看不到開啟中的欄位。語言的排列順序不在這張單的範圍內。

---

## 3. ISS-AMG-24 — The warning icon of a failed song is red instead of grey-blue  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2971:8176 visual:1, 2995:59254 visual:4 (TC-161, TC-180)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Seen in portrait and landscape. No log attached: only the look differs, and the app's log of this run holds no line on the failed task. The format check asks for one because the steps bring about a failed song. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: warning icon of a failed song is red, not the Design's grey-blue
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」 in the text box
5. Tap 「Generate Song」
6. Close the error dialog
7. Tap the history icon
8. Wait until the task shows 「- Failed」
9. Check the icon left of each song

Result:
The warning triangle is red (#F44056).
摘要：失敗歌曲的警示圖示是紅色（#F44056）。
{17.1.0_amg24_failed_icon.jpg}

Expect Result:
The warning triangle is grey-blue (#8893A6).
摘要：警示圖示應為灰藍色（#8893A6）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Error board (a failed task, the warning icons) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2971-8176
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/03_ISS-AMG-24/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 失敗歌曲的警示圖示是紅色，不是灰藍色
>
> **判斷依據：** 兩張失敗任務的設計稿都畫成灰藍色。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 在文字框輸入「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」  
> 5. 點「Generate Song」  
> 6. 關閉錯誤對話框  
> 7. 點右上角的歷史紀錄圖示  
> 8. 等到任務顯示「- Failed」  
> 9. 查看每首歌左側的圖示  
>
> **結果：** 失敗歌曲的警示圖示是紅色（#F44056）。
>
> **預期結果：** 警示圖示應為灰藍色（#8893A6）。
>
> **QA 註記：** 直向和橫向都有。沒有附 log：這張只談外觀，而且這次的 app log 沒有失敗任務的紀錄。格式檢查會要求附 log，是因為步驟會產生失敗的歌曲。

---

## 4. ISS-AMG-25 — 「Select All」, 「Deselect All」 and 「Cancel」 are thinner than the Design  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:60370 weight:I2914:60488;12810:7485, 2914:60370 weight:I2914:60488;12810:7487, 2914:60608 weight:I2914:60618;12810:7485, 2914:60608 weight:I2914:60618;12810:7487, 2914:28004 weight:I2914:28030;12810:7485, 2914:28004 weight:I2914:28030;12810:7487, 2914:60881 weight:I2914:60891;12810:7485, 2914:60881 weight:I2914:60891;12810:7487, 2914:58943 weight:I2914:58970;12810:7485, 2914:58943 weight:I2914:58970;12810:7487, 2914:59217 weight:I2914:59244;12810:7485, 2914:59217 weight:I2914:59244;12810:7487, 3000:10289 weight:I3000:10613;12810:7485, 3000:10289 weight:I3000:10613;12810:7487 (TC-127, TC-181)  ·  **Reproduce:** 7/7  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Same on 「Favorite」 and 「Generated」 and in landscape. The weight is read from the app's own view data and held to the Android equivalent (KP-066: Semibold 600 is Medium 500 in Roboto). Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「Select All」 and 「Cancel」 in 「Manage」 are Regular, not Semibold
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Manage」
6. Check 「Select All」 and 「Cancel」

Result:
「Select All」 and 「Cancel」 are drawn in Regular weight.
摘要：「Select All」與「Cancel」為 Regular 字重，偏細。
{17.1.0_amg25_manage_weight.jpg}

Expect Result:
Both are drawn in the Design's Semibold (Medium on Android).
摘要：應為設計稿的 Semibold（Android 對應 Medium）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (the two actions of the selecting state) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-58943
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/04_ISS-AMG-25/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 「Select All」、「Deselect All」、「Cancel」比設計稿細
>
> **判斷依據：** 七個選取畫面都一樣，是同一條操作列。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 點「Manage」  
> 6. 查看「Select All」與「Cancel」  
>
> **結果：** 「Select All」與「Cancel」為 Regular 字重，偏細。
>
> **預期結果：** 應為設計稿的 Semibold（Android 對應 Medium）。
>
> **QA 註記：** 「Favorite」、「Generated」和橫向都有。字重取自 app 自己的畫面資料，並換算成 Android 對應字重（Semibold 600 對應 Roboto Medium 500，KP-066）。

---

## 5. ISS-AMG-26 — The divider between 「Select All」 and 「Cancel」 is missing  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:60370 visual:1, 2914:60608 visual:1, 2914:28004 visual:1, 2914:60881 visual:1, 2914:58943 visual:1, 2914:59217 visual:1, 3000:10289 visual:1 (TC-127, TC-181)  ·  **Reproduce:** 7/7  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Same bar as the weight entry; its own card because one is a text style and the other a missing element. Merge the two if RD fixes the bar in one go. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: divider between 「Select All」 and 「Cancel」 in 「Manage」 is missing
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Manage」
6. Check the space between 「Select All」 and 「Cancel」

Result:
There is no divider, and the two actions sit about 13 pt apart.
摘要：兩個按鈕間沒有分隔線，間距僅約 13 pt。
{17.1.0_amg26_manage_divider.jpg}

Expect Result:
A thin vertical divider separates them, with about 25 pt between the two.
摘要：兩者間應有直向細分隔線，間距約 25 pt。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (the divider between the two actions) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-58943
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/05_ISS-AMG-26/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 「Select All」與「Cancel」之間少了分隔線
>
> **判斷依據：** 七個選取畫面都一樣，是同一條操作列。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 點「Manage」  
> 6. 查看「Select All」與「Cancel」之間  
>
> **結果：** 兩個按鈕間沒有分隔線，間距僅約 13 pt。
>
> **預期結果：** 兩者間應有直向細分隔線，間距約 25 pt。
>
> **QA 註記：** 和上一張是同一條操作列。分成兩張，是因為一個是文字樣式，一個是缺少元件；如果 RD 會一次改完，可以合併。

---

## 6. ISS-AMG-27 — The ticked checkbox has another blue and a white border  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:60608 visual:4, 2914:60881 visual:4, 2914:58943 visual:4, 2914:59217 visual:4, 3000:10289 visual:3 (TC-127, TC-181)  ·  **Reproduce:** 5/5  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Same on 「Favorite」, 「Generated」 and in landscape. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: ticked checkbox in 「Manage」 is dark blue with a white border
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Manage」
6. Tap a song
7. Check its checkbox

Result:
The ticked box is dark blue (#1A66C0) with a white border.
摘要：勾選後為深藍色（#1A66C0）並帶白框。
{17.1.0_amg27_manage_checkbox.jpg}

Expect Result:
The ticked box is bright blue (#2589FE) with no border.
摘要：勾選後應為亮藍色（#2589FE）且無外框。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (a ticked song) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-58943
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/06_ISS-AMG-27/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 勾選框的藍色不同，還多了白框
>
> **判斷依據：** 五個畫面都一樣。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 點「Manage」  
> 6. 點一首歌  
> 7. 查看它的勾選框  
>
> **結果：** 勾選後為深藍色（#1A66C0）並帶白框。
>
> **預期結果：** 勾選後應為亮藍色（#2589FE）且無外框。
>
> **QA 註記：** 「Favorite」、「Generated」和橫向都有。

---

## 7. ISS-AMG-28 — The disabled trash icon is almost invisible  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:60370 visual:4, 2914:28004 visual:4 (TC-127)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** On 「Generated」 and 「Favorite」. The share icon of the same bar is right, so this is no matter of screen brightness. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: disabled trash icon in 「Manage」 is almost invisible
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Manage」
6. Check the trash icon with no song selected

Result:
The trash icon is far darker (#2B2E31) than the share icon beside it.
摘要：垃圾桶圖示過暗（#2B2E31），比分享圖示暗很多。
{17.1.0_amg28_manage_trash.jpg}

Expect Result:
The trash and share icons are dimmed to the same grey (#575B61).
摘要：垃圾桶與分享圖示應為相同灰色（#575B61）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (the bottom bar with nothing selected) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-28004
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/07_ISS-AMG-28/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 停用中的垃圾桶圖示幾乎看不見
>
> **判斷依據：** 同一列的分享圖示是對的，只有垃圾桶太暗。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 點「Manage」  
> 6. 不選任何歌曲，查看垃圾桶圖示  
>
> **結果：** 垃圾桶圖示過暗（#2B2E31），比分享圖示暗很多。
>
> **預期結果：** 垃圾桶與分享圖示應為相同灰色（#575B61）。
>
> **QA 註記：** 「Generated」與「Favorite」都有。分享圖示正常，所以不是螢幕亮度的問題。

---

## 8. ISS-AMG-29 — 「- Generating...」 and 「- Failed」 are as heavy as the date  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2900:16692 visual:1, 2971:8176 visual:2, 2971:7169 visual:1, 2914:25001 visual:1, 2995:59254 visual:2, 2995:59254 visual:5 (TC-049, TC-139, TC-156, TC-161, TC-180)  ·  **Reproduce:** 5/5  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The app draws date and status as one text. Same for 「- Failed」 and in landscape. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「- Generating...」 and 「- Failed」 are as bold as the date
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「Blend musical elements from different cultures to create a unique fusion.」 in the text box
5. Tap 「Generate Song」
6. Tap 「Go to My AI Music」
7. Check the line with the date and the status

Result:
The status has the same Medium weight as the date.
摘要：狀態文字與日期同為 Medium 字重。
{17.1.0_amg29_status_weight_1.jpg} {17.1.0_amg29_status_weight_2.jpg}

Expect Result:
Only the date is Semibold; 「- Generating...」 and 「- Failed」 are Regular.
摘要：僅日期為 Semibold，狀態文字應為 Regular。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (date and 「- Generating...」) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-25001
Spec Link: Design, Error board (date and 「- Failed」) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2971-8176
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/08_ISS-AMG-29/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 「- Generating...」和「- Failed」跟日期一樣粗
>
> **判斷依據：** 設計稿只有日期是粗的。生成中與失敗的任務、直向與橫向都有。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 在文字框輸入「Blend musical elements from different cultures to create a unique fusion.」  
> 5. 點「Generate Song」  
> 6. 點「Go to My AI Music」  
> 7. 查看顯示日期與狀態的那一行  
>
> **結果：** 狀態文字與日期同為 Medium 字重。
>
> **預期結果：** 僅日期為 Semibold，狀態文字應為 Regular。
>
> **QA 註記：** app 把日期和狀態當成同一段文字顯示。

---

## 9. ISS-AMG-30 — 「View Details」 is heavier than the Design  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2971:8176 weight:I2971:8181;3051:9363;1979:8547, 2971:8176 weight:I2971:8182;3051:9363;1979:8547, 2971:8176 weight:I2971:8184;3051:9363;1979:8547, 2995:59254 visual:7 (TC-161, TC-180)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** On every failed song, portrait and landscape. No log attached: only the look differs, and the app's log of this run holds no line on the failed task. The format check asks for one because the steps bring about a failed song. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「View Details」 of a failed song is Medium, not Regular
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」 in the text box
5. Tap 「Generate Song」
6. Close the error dialog
7. Tap the history icon
8. Wait until the task shows 「- Failed」
9. Check 「View Details」

Result:
「View Details」 is drawn in Medium weight.
摘要：「View Details」為 Medium 字重，偏粗。
{17.1.0_amg30_view_details.jpg}

Expect Result:
「View Details」 is drawn in Regular weight.
摘要：應為 Regular 字重。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Error board (「View Details」 of a failed song) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2971-8176
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/09_ISS-AMG-30/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 「View Details」比設計稿粗
>
> **判斷依據：** 只是文字樣式的小差異。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 在文字框輸入「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」  
> 5. 點「Generate Song」  
> 6. 關閉錯誤對話框  
> 7. 點右上角的歷史紀錄圖示  
> 8. 等到任務顯示「- Failed」  
> 9. 查看「View Details」  
>
> **結果：** 「View Details」為 Medium 字重，偏粗。
>
> **預期結果：** 應為 Regular 字重。
>
> **QA 註記：** 每首失敗的歌都一樣，直向和橫向都有。沒有附 log：這張只談外觀，而且這次的 app log 沒有失敗任務的紀錄。格式檢查會要求附 log，是因為步驟會產生失敗的歌曲。

---

## 10. ISS-AMG-31 — The play button of a generating song almost vanishes  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2900:16692 visual:2, 2914:25001 visual:2 (TC-049, TC-139)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The heart, add and ⋮ icons of the same row are dimmed right. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: play button of a generating song is almost invisible
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「Blend musical elements from different cultures to create a unique fusion.」 in the text box
5. Tap 「Generate Song」
6. Tap 「Go to My AI Music」
7. Check the play button of the generating songs

Result:
The play icon is almost invisible (#242425), darker than the other icons of the row.
摘要：生成中歌曲的播放圖示幾乎看不見（#242425）。
{17.1.0_amg31_generating_play.jpg}

Expect Result:
The play icon is dimmed to the same grey as the other icons (#555657).
摘要：播放圖示應與同列其他圖示同為灰色（#555657）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (a generating task) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-25001
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/10_ISS-AMG-31/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 生成中歌曲的播放鍵幾乎看不見
>
> **判斷依據：** 同一列的其他圖示亮度是對的。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 在文字框輸入「Blend musical elements from different cultures to create a unique fusion.」  
> 5. 點「Generate Song」  
> 6. 點「Go to My AI Music」  
> 7. 查看生成中歌曲的播放鍵  
>
> **結果：** 生成中歌曲的播放圖示幾乎看不見（#242425）。
>
> **預期結果：** 播放圖示應與同列其他圖示同為灰色（#555657）。
>
> **QA 註記：** 同一列的愛心、加入、⋮ 圖示變暗的程度都正確。

---

## 11. ISS-AMG-32 — The waveform is a stronger purple than the Design  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:25649 visual:2, 2995:59254 visual:3 (TC-123, TC-180)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Where the playhead stands is a question for Design, not part of this entry. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: waveform is a stronger purple than the Design
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap the play button of a song
6. Check the waveform

Result:
The waveform is purple #8B89FF.
摘要：波形為較深的紫色（#8B89FF）。
{17.1.0_amg32_waveform.jpg}

Expect Result:
The waveform is light lavender #B1B0FE.
摘要：波形應為淺紫色（#B1B0FE）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (a song being played) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-25649
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/11_ISS-AMG-32/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 波形的紫色比設計稿深
>
> **判斷依據：** 只有顏色不同。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 點一首歌的播放鍵  
> 6. 查看波形  
>
> **結果：** 波形為較深的紫色（#8B89FF）。
>
> **預期結果：** 波形應為淺紫色（#B1B0FE）。
>
> **QA 註記：** 播放線該停在哪裡是要問 Design 的問題，不在這張單的範圍內。

---

## 12. ISS-AMG-33 — The empty 「Favorite」 content sits too low  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:59524 visual:2 (TC-138)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The app seems to centre them in the area below the tabs. The wrong picture and the missing quotation marks on this page are DRA262612P0270 and not part of this entry. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: empty 「Favorite」 picture and text sit below the middle
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Favorite」 with no favorite song
6. Check where the picture and the text stand

Result:
The picture and text are centred at about 60 % of the screen height.
摘要：圖片與文字的中心約在畫面高度 60% 處，偏低。
{17.1.0_amg33_favorite_empty_low.jpg}

Expect Result:
They are centred on the screen, at about 50 % of its height.
摘要：應置中於整個畫面，約在高度 50% 處。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (the empty Favorite page) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-59524
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/12_ISS-AMG-33/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Favorite 空狀態的內容位置偏低
>
> **判斷依據：** 和 DRA262612P0270 同一頁，但是另一個問題。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 在沒有收藏歌曲時點「Favorite」  
> 6. 查看圖片與文字的位置  
>
> **結果：** 圖片與文字的中心約在畫面高度 60% 處，偏低。
>
> **預期結果：** 應置中於整個畫面，約在高度 50% 處。
>
> **QA 註記：** app 似乎是在分頁下方的區域內置中。這頁的圖片錯誤和缺少引號屬於 DRA262612P0270，不在這張單的範圍內。

---

## 13. ISS-AMG-34 — The page behind dialogs and sheets is dimmed too much  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2899:15649 visual:2, 2914:27666 visual:2, 2914:60030 visual:2, 2995:61024 visual:1 (TC-049, TC-129, TC-139, TC-145)  ·  **Reproduce:** 4/4  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Same behind the ⋮ sheets of 「Generated」 and 「Favorite」, 「Sort By」 and the 「Generating...」 dialog of the generator page (about 88 % black). There the strip at the top of the screen is dimmed less, which leaves an edge. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: page behind dialogs and sheets is dimmed almost to black
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap ⋮ of a song
6. Check the page behind the sheet

Result:
The page behind is almost black: white text drops to #1E1E1E.
摘要：背後頁面幾乎全黑，白字降到 #1E1E1E。
{17.1.0_amg34_scrim_1.jpg} {17.1.0_amg34_scrim_2.jpg}

Expect Result:
The page behind stays readable: white text is dimmed to #494949 (70 % black).
摘要：背後頁面應仍可辨識，白字為 #494949（70% 黑）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (the ⋮ sheet over the page) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-27666
Spec Link: Design, Main flow board (the 「Generating...」 dialog over the page) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2899-15649
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/13_ISS-AMG-34/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 對話框和彈出選單背後的頁面太暗
>
> **判斷依據：** 四種彈出畫面都用同樣的暗度。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 點右上角的歷史紀錄圖示  
> 5. 點一首歌的 ⋮  
> 6. 查看選單背後的頁面  
>
> **結果：** 背後頁面幾乎全黑，白字降到 #1E1E1E。
>
> **預期結果：** 背後頁面應仍可辨識，白字為 #494949（70% 黑）。
>
> **QA 註記：** 「Generated」與「Favorite」的 ⋮ 選單、「Sort By」和生成頁的「Generating...」對話框都有（對話框約 88% 黑）。對話框出現時，螢幕最上方那一條變暗較少，會看到一道邊界。

---

## 14. ISS-AMG-35 — The outline of the credit balance has no gradient  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2907:21011 visual:1, 2885:55441 visual:1, 2897:14458 visual:1, 2907:21315 visual:1, 2907:22152 visual:1, 2907:22385 visual:1, 2907:22598 visual:1, 2907:21520 visual:1, 2907:21924 visual:1, 2907:22842 visual:1, 2899:15649 visual:1, 2979:52282 visual:2, 2985:54723 visual:2, 3007:20054 visual:1 (TC-011, TC-015, TC-017, TC-032, TC-042, TC-049, TC-169, TC-173)  ·  **Reproduce:** 14/14  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The balance on the app's own AI Magic page has the gradient. On all 14 generator screens, portrait and landscape. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: credit balance outline is flat green without the gradient
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Check the outline of the credit balance at the top right

Result:
The outline is one flat green (#1EF5B5).
摘要：點數外框為單一綠色（#1EF5B5）。
{17.1.0_amg35_credit_outline.jpg}

Expect Result:
The outline runs from green (#1EF5B5) to light blue (#6DC2FF).
摘要：外框應為綠色（#1EF5B5）到淺藍（#6DC2FF）漸層。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, AI Music Generator board (the credit balance) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-21011
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/14_ISS-AMG-35/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 點數外框沒有漸層
>
> **判斷依據：** 14 個生成頁畫面都有；app 自己的 AI Magic 頁已經有漸層。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 查看右上角點數的外框  
>
> **結果：** 點數外框為單一綠色（#1EF5B5）。
>
> **預期結果：** 外框應為綠色（#1EF5B5）到淺藍（#6DC2FF）漸層。
>
> **QA 註記：** 直向和橫向都有。

---

## 15. ISS-AMG-36 — The knob of the switched-off 「Vocal」 looks disabled  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2907:21011 visual:2, 2885:55441 visual:2, 2897:14458 visual:2, 2907:21315 visual:2, 2907:21520 visual:2, 2907:21924 visual:2, 2979:52282 visual:1, 2985:54723 visual:1 (TC-011, TC-015, TC-017, TC-032, TC-169)  ·  **Reproduce:** 8/8  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Eight screens with 「Vocal」 off, portrait and landscape. The switch works. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: knob of the switched-off 「Vocal」 is grey and looks disabled
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Check the 「Vocal」 switch while it is off

Result:
The knob is grey (#9D9EA1), so the switch looks disabled.
摘要：關閉時圓鈕為灰色（#9D9EA1），看起來像停用。
{17.1.0_amg36_vocal_knob.jpg}

Expect Result:
The knob is white (#FFFFFF).
摘要：圓鈕應為白色（#FFFFFF）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, AI Music Generator board (「Vocal」 switched off) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-21011
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/15_ISS-AMG-36/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 「Vocal」關閉時，開關的圓鈕看起來像停用
>
> **判斷依據：** 八個畫面都有；開啟時圓鈕是白色。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 在「Vocal」關閉時查看開關  
>
> **結果：** 關閉時圓鈕為灰色（#9D9EA1），看起來像停用。
>
> **預期結果：** 圓鈕應為白色（#FFFFFF）。
>
> **QA 註記：** 直向和橫向都有。開關功能正常。

---

## 16. ISS-AMG-37 — The menu has square corners sticking out of its rounded outline  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2907:22385 visual:8, 2907:22598 visual:8 (TC-015)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Same on the 「Language」 menu. In landscape one of the two review passes did not see it, so only the portrait menus are claimed. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: menu fill sticks out of its rounded corners
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Turn on 「Vocal」
5. Tap the box of 「Vocal Gender」
6. Check the corners of the menu

Result:
The menu fill has square corners that stick out past the rounded outline.
摘要：選單底色為方角，凸出圓角外框。
{17.1.0_amg37_menu_corners.jpg}

Expect Result:
The fill follows the rounded corners of the outline.
摘要：底色應依圓角外框裁切。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, AI Music Generator board (the open 「Vocal Gender」 menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-22385
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/16_ISS-AMG-37/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 選單的方角凸出圓角外框
>
> **判斷依據：** 兩個選單都有。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 點「AI Magic」  
> 3. 點「AI Music Generator」卡片  
> 4. 開啟「Vocal」  
> 5. 點「Vocal Gender」的欄位  
> 6. 查看選單的角落  
>
> **結果：** 選單底色為方角，凸出圓角外框。
>
> **預期結果：** 底色應依圓角外框裁切。
>
> **QA 註記：** 「Language」選單也一樣。橫向時兩輪複查看法不一致，所以這張只主張直向。

---

## 17. ISS-AMG-38 — The heading 「Personal Library」 is larger and bolder than the Design  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:61760 size:2914:61814, 2914:61760 weight:2914:61814 (TC-211)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The shared Music page, drawn on this feature's 「Other new entry」 board. The heading may be older than this feature: drop it if the board was not meant to restyle the page. DRA252508-0146 (15.2.1, Chromebook, QA Propose Won't Fix, reason not recorded) said the fonts and sizes of the Music tabs are inconsistent. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] Music (AI Music Generator): heading 「Personal Library」 is larger and bolder than Design
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project
3. Tap 「Audio」
4. Tap 「Music」
5. Check the heading 「Personal Library」

Result:
「Personal Library」 is Bold, about 18 sp.
摘要：「Personal Library」為 Bold、約 18 sp，偏大偏粗。
{17.1.0_amg38_personal_library.jpg}

Expect Result:
It is 16 pt Semibold (Medium on Android), like 「By Theme」 and 「By Mood」.
摘要：應為 16 pt Semibold（Android 對應 Medium），與其他標題一致。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Other new entry board (the heading 「Personal Library」) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-61760
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/17_ISS-AMG-38/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** 「Personal Library」標題比設計稿大也比較粗
>
> **判斷依據：** 這是共用的 Music 頁：如果設計稿沒有要改這一頁的樣式，就不要開。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 開啟一個專案  
> 3. 點「Audio」  
> 4. 點「Music」  
> 5. 查看「Personal Library」標題  
>
> **結果：** 「Personal Library」為 Bold、約 18 sp，偏大偏粗。
>
> **預期結果：** 應為 16 pt Semibold（Android 對應 Medium），與其他標題一致。
>
> **QA 註記：** 這個樣式可能在這個功能之前就有了。舊單 DRA252508-0146（15.2.1，Chromebook，QA Propose Won’t Fix，未記錄原因）曾提到 Music 分頁的字型與大小不一致。

---

## 18. ISS-AMG-39 — Unselected tabs of the Music page are neutral grey instead of blue-grey  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check 2914:61760 colour:I2914:61767;5895:3375 (TC-211)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** The shared Music page, drawn on this feature's 「Other new entry」 board; 「Meta」 differs the same way. It may be older than this feature. The purple 「Pro」 badge on the same tabs is a question for Design, not part of this entry. DRA252508-0146 (15.2.1, Chromebook, QA Propose Won't Fix, reason not recorded) said the fonts and sizes of the Music tabs are inconsistent. Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] Music (AI Music Generator): unselected tabs are neutral grey, not blue-grey
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project
3. Tap 「Audio」
4. Tap 「Music」
5. Check the tabs that are not selected

Result:
The unselected tabs are neutral grey (white at 70 %, seen as #B7B7B7).
摘要：未選取的分頁為中性灰（#B7B7B7）。
{17.1.0_amg39_music_tabs.jpg}

Expect Result:
The unselected tabs are blue-grey (#8893A6).
摘要：未選取的分頁應為藍灰色（#8893A6）。

Note:
Device: Google Pixel 10 / Android 17
Spec Link: Design, Other new entry board (the unselected tabs) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-61760
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0_images/18_ISS-AMG-39/`

**中文（閱讀用，不貼入 eBug）：**

> **標題：** Music 頁未選取的分頁是中性灰，不是藍灰色
>
> **判斷依據：** 這是共用的 Music 頁：如果設計稿沒有要改這一頁的樣式，就不要開。
>
> **重現步驟：**
> 1. 開啟 App  
> 2. 開啟一個專案  
> 3. 點「Audio」  
> 4. 點「Music」  
> 5. 查看沒有選取的分頁  
>
> **結果：** 未選取的分頁為中性灰（#B7B7B7）。
>
> **預期結果：** 未選取的分頁應為藍灰色（#8893A6）。
>
> **QA 註記：** 「Meta」也一樣，可能在這個功能之前就有了。紫色的「Pro」標籤是要問 Design 的問題，不在這張單的範圍內。舊單 DRA252508-0146（15.2.1，Chromebook，QA Propose Won’t Fix，未記錄原因）曾提到 Music 分頁的字型與大小不一致。

---

## Not raised

| Finding | Screens | Why |
|---|---|---|
| favorite empty illustration | 1 | same-OS ticket, see dedupe.txt |
| favorite quotes missing | 1 | same-OS ticket, see dedupe.txt |
| manage copy generate shown | 4 | same-OS ticket, see dedupe.txt |
| manage hidden when empty | 3 | same-OS ticket, see dedupe.txt |
| manage play not dimmed | 7 | same-OS ticket, see dedupe.txt |
| manage sort missing | 3 | same-OS ticket, see dedupe.txt |
| report missing | 1 | same-OS ticket, see dedupe.txt |
| tag row one tag | 1 | same-OS ticket, see dedupe.txt |
| 「Add」 icon: rounder corners, thinner plus | 8 | left out by the user (2026-12-24): subtle look |
| 「Add images」 icon white, Design #CCD5E1 | 10 | left out by the user (2026-12-24): subtle look |
| bottom panel stops above the gesture area | 2 | left out by the user (2026-12-24): subtle look |
| ⓘ icons white, Design #CCD5E1 | 7 | left out by the user (2026-12-24): subtle look |
| tags show through the 「Can't find the right music?」 card | 1 | left out by the user (2026-12-24): subtle look |
| 「Meta」 info and AI Music Generator note icons smaller | 1 | left out by the user (2026-12-24): subtle look |
| plus of a tag white, Design grey | 1 | left out by the user (2026-12-24): subtle look |
| arrows, tick and X drawn with thinner lines | 10 | left out by the user (2026-12-24): subtle look |
| ⏳ 54 items still marked as questions on the Design tab | — | no decision yet; the batch is not closed until they are answered |

## Reconciliation against the report

154 settled bug items: 78 make 18 entries, the rest are not raised (8 problems on existing tickets, 8 subtle ones). 54 question items stay open. The item counts are larger than the entries because one problem shows on several screens.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| 2900:16692 missing:I2909:14241;12810:7482 | bug | defect | 1. ISS-AMG-40 |
| 3007:20054 visual:3 | bug | defect | 2. ISS-AMG-23 |
| 2971:8176 visual:1 | bug | defect | 3. ISS-AMG-24 |
| 2995:59254 visual:4 | bug | defect | 3. ISS-AMG-24 |
| 2914:60370 weight:I2914:60488;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 2914:60370 weight:I2914:60488;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 2914:60608 weight:I2914:60618;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 2914:60608 weight:I2914:60618;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 2914:28004 weight:I2914:28030;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 2914:28004 weight:I2914:28030;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 2914:60881 weight:I2914:60891;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 2914:60881 weight:I2914:60891;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 2914:58943 weight:I2914:58970;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 2914:58943 weight:I2914:58970;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 2914:59217 weight:I2914:59244;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 2914:59217 weight:I2914:59244;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 3000:10289 weight:I3000:10613;12810:7485 | bug | defect | 4. ISS-AMG-25 |
| 3000:10289 weight:I3000:10613;12810:7487 | bug | defect | 4. ISS-AMG-25 |
| 2914:60370 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 2914:60608 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 2914:28004 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 2914:60881 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 2914:58943 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 2914:59217 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 3000:10289 visual:1 | bug | defect | 5. ISS-AMG-26 |
| 2914:60608 visual:4 | bug | defect | 6. ISS-AMG-27 |
| 2914:60881 visual:4 | bug | defect | 6. ISS-AMG-27 |
| 2914:58943 visual:4 | bug | defect | 6. ISS-AMG-27 |
| 2914:59217 visual:4 | bug | defect | 6. ISS-AMG-27 |
| 3000:10289 visual:3 | bug | defect | 6. ISS-AMG-27 |
| 2914:60370 visual:4 | bug | defect | 7. ISS-AMG-28 |
| 2914:28004 visual:4 | bug | defect | 7. ISS-AMG-28 |
| 2900:16692 visual:1 | bug | defect | 8. ISS-AMG-29 |
| 2971:8176 visual:2 | bug | defect | 8. ISS-AMG-29 |
| 2971:7169 visual:1 | bug | defect | 8. ISS-AMG-29 |
| 2914:25001 visual:1 | bug | defect | 8. ISS-AMG-29 |
| 2995:59254 visual:2 | bug | defect | 8. ISS-AMG-29 |
| 2995:59254 visual:5 | bug | defect | 8. ISS-AMG-29 |
| 2971:8176 weight:I2971:8181;3051:9363;1979:8547 | bug | defect | 9. ISS-AMG-30 |
| 2971:8176 weight:I2971:8182;3051:9363;1979:8547 | bug | defect | 9. ISS-AMG-30 |
| 2971:8176 weight:I2971:8184;3051:9363;1979:8547 | bug | defect | 9. ISS-AMG-30 |
| 2995:59254 visual:7 | bug | defect | 9. ISS-AMG-30 |
| 2900:16692 visual:2 | bug | defect | 10. ISS-AMG-31 |
| 2914:25001 visual:2 | bug | defect | 10. ISS-AMG-31 |
| 2914:25649 visual:2 | bug | defect | 11. ISS-AMG-32 |
| 2995:59254 visual:3 | bug | defect | 11. ISS-AMG-32 |
| 2914:59524 visual:2 | bug | defect | 12. ISS-AMG-33 |
| 2899:15649 visual:2 | bug | defect | 13. ISS-AMG-34 |
| 2914:27666 visual:2 | bug | defect | 13. ISS-AMG-34 |
| 2914:60030 visual:2 | bug | defect | 13. ISS-AMG-34 |
| 2995:61024 visual:1 | bug | defect | 13. ISS-AMG-34 |
| 2907:21011 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2885:55441 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2897:14458 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:21315 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:22152 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:22385 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:22598 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:21520 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:21924 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:22842 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2899:15649 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2979:52282 visual:2 | bug | defect | 14. ISS-AMG-35 |
| 2985:54723 visual:2 | bug | defect | 14. ISS-AMG-35 |
| 3007:20054 visual:1 | bug | defect | 14. ISS-AMG-35 |
| 2907:21011 visual:2 | bug | defect | 15. ISS-AMG-36 |
| 2885:55441 visual:2 | bug | defect | 15. ISS-AMG-36 |
| 2897:14458 visual:2 | bug | defect | 15. ISS-AMG-36 |
| 2907:21315 visual:2 | bug | defect | 15. ISS-AMG-36 |
| 2907:21520 visual:2 | bug | defect | 15. ISS-AMG-36 |
| 2907:21924 visual:2 | bug | defect | 15. ISS-AMG-36 |
| 2979:52282 visual:1 | bug | defect | 15. ISS-AMG-36 |
| 2985:54723 visual:1 | bug | defect | 15. ISS-AMG-36 |
| 2907:22385 visual:8 | bug | defect | 16. ISS-AMG-37 |
| 2907:22598 visual:8 | bug | defect | 16. ISS-AMG-37 |
| 2914:61760 size:2914:61814 | bug | defect | 17. ISS-AMG-38 |
| 2914:61760 weight:2914:61814 | bug | defect | 17. ISS-AMG-38 |
| 2914:61760 colour:I2914:61767;5895:3375 | bug | defect | 18. ISS-AMG-39 |
| 2907:21011 visual:3 | bug | user decision | not raised (subtle look) |
| 2907:21011 visual:5 | bug | user decision | not raised (subtle look) |
| 2885:55441 visual:3 | bug | user decision | not raised (subtle look) |
| 2885:55441 visual:5 | bug | user decision | not raised (subtle look) |
| 2897:14458 visual:3 | bug | user decision | not raised (subtle look) |
| 2897:14458 visual:5 | bug | user decision | not raised (subtle look) |
| 2907:21315 visual:3 | bug | user decision | not raised (subtle look) |
| 2907:21315 visual:5 | bug | user decision | not raised (subtle look) |
| 2907:22152 visual:2 | bug | user decision | not raised (subtle look) |
| 2907:22152 visual:4 | bug | user decision | not raised (subtle look) |
| 2907:22152 visual:7 | bug | user decision | not raised (subtle look) |
| 2907:22385 visual:2 | bug | user decision | not raised (subtle look) |
| 2907:22385 visual:4 | bug | user decision | not raised (subtle look) |
| 2907:22385 visual:7 | bug | user decision | not raised (subtle look) |
| 2907:22598 visual:2 | bug | user decision | not raised (subtle look) |
| 2907:22598 visual:4 | bug | user decision | not raised (subtle look) |
| 2907:22598 visual:7 | bug | user decision | not raised (subtle look) |
| 2907:21520 visual:3 | bug | user decision | not raised (subtle look) |
| 2907:21520 visual:5 | bug | user decision | not raised (subtle look) |
| 2907:21520 visual:8 | bug | user decision | not raised (subtle look) |
| 2907:21924 visual:3 | bug | user decision | not raised (subtle look) |
| 2907:21924 visual:5 | bug | user decision | not raised (subtle look) |
| 2907:22842 visual:2 | bug | user decision | not raised (subtle look) |
| 2907:22842 visual:4 | bug | user decision | not raised (subtle look) |
| 2907:22842 visual:7 | bug | user decision | not raised (subtle look) |
| 2900:16692 visual:3 | bug | user decision | not raised (subtle look) |
| 2907:19769 visual:1 | bug | user decision | not raised (subtle look) |
| 2971:8176 visual:3 | bug | user decision | not raised (subtle look) |
| 2914:25649 visual:1 | bug | user decision | not raised (subtle look) |
| 2914:60370 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:60370 visual:3 | bug | known ticket | not raised (DRA262612P0272) |
| 2914:60608 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:60608 visual:3 | bug | known ticket | not raised (DRA262612P0272) |
| 2914:28004 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:28004 visual:3 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:60881 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:60881 visual:3 | bug | known ticket | not raised (DRA262612P0272) |
| 2914:58943 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:58943 visual:3 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:59217 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:59217 visual:3 | bug | known ticket | not raised (DRA262612P0271) |
| 2914:27666 missing:I2914:27972;293:712;202:878 | bug | known ticket | not raised (DRA262612P0266) |
| 2914:27666 visual:1 | bug | user decision | not raised (subtle look) |
| 2914:25221 visual:1 | bug | user decision | not raised (subtle look) |
| 2914:59524 copy:2914:59666 | bug | known ticket | not raised (DRA262612P0270) |
| 2914:59524 missing:I2914:59553;12810:7482 | bug | known ticket | not raised (DRA262612P0269) |
| 2914:59524 visual:1 | bug | known ticket | not raised (DRA262612P0270) |
| 2914:25001 visual:3 | bug | user decision | not raised (subtle look) |
| 2914:59668 visual:1 | bug | user decision | not raised (subtle look) |
| 2914:60030 visual:1 | bug | user decision | not raised (subtle look) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53598;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53599;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53600;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53601;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53602;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53603;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 truncated:I3007:20058;2985:54604;2985:53604;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53598;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53599;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53600;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53601;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53602;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53603;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 position:I3007:20058;2985:54604;2985:53604;12765:1819 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 visual:2 | bug | known ticket | not raised (DRA262612P0273) |
| 3007:20054 visual:6 | bug | user decision | not raised (subtle look) |
| 2995:59254 visual:6 | bug | user decision | not raised (subtle look) |
| 3000:10289 unspecced:layout_my_music_copy_generate | bug | known ticket | not raised (DRA262612P0271) |
| 3000:10289 unspecced:layout_my_music_copy_generate#2 | bug | known ticket | not raised (DRA262612P0271) |
| 3000:10289 visual:2 | bug | known ticket | not raised (DRA262612P0271) |
| 3000:10289 visual:4 | bug | user decision | not raised (subtle look) |
| 2914:61760 visual:1 | bug | user decision | not raised (subtle look) |
| 2914:61760 visual:2 | bug | user decision | not raised (subtle look) |
| 2914:61249 visual:1 | bug | user decision | not raised (subtle look) |
| 2914:24883 missing:I2914:24894;12810:7482 | bug | known ticket | not raised (DRA262612P0269) |
| 2995:59619 missing:I2995:59657;12810:7482 | bug | known ticket | not raised (DRA262612P0269) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18 |

### Filing order

**1**, **2**, **3**, **4**, **5**, **6**, **7**, **8**, **9**, **10**, **11**, **12**, **13**, **14**, **15**, **16**, **17**, **18**. Nothing is filed until the review page's decisions come back.

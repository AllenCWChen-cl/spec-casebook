# Reel Creator (Android) — eBug drafts, design check, PDR-A 17.0.0 build 2612041

**Source:** pdr-spec-agent-v2 design check run `library/pdr/reel-creator/android/runs/2026-12-07-design/` (`design/ebug-findings.md`, `design/findings.json`), captured 2026-12-07 14:30 → 16:09 (UTC+8) on Google Pixel 10 / Android 16 (adb 58221FDCR003BJ), build 17.0.0 (2612041) re-signed debuggable copy (only android:debuggable added), Stage server, signed in qaapp.pdra@gmail.com (Free). Each image is the run's comparison sheet made by `design.ts … sheet` with only that entry's items boxed: Figma on the left (green), the app on the right (red).

**Status:** reviewed 2026-12-07 (`decisions.md`): file on TR261204-0027 as ALLENCW_CHEN over the API, source tag [AIAgent]; ISS-RC-12 is [AIAgent][UX] with owner RD (user); the demo-video entry is left off for DRA262611P0410 (user).

Rules: figma `conformance-review.md` §5, spec-agent-v2 `ebugs.md` and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and a boxed image on every entry, no video). The Design guideline (Reel Creator, node 1423:37776) is the spec; each Spec Link is the finding's Figma frame. Design-check findings are `[AIAgent][UI]`, owner RD; none needs PM (every expectation is the Design's own drawing or text). None is failure-related (layout, text and missing elements), so no log excerpt is attached. Stage has no 2-10 Photos range template: Snap & Sway (fixed 6 Photos) and Outfit Recap (fixed 4 Photos) stand in for it, and Memory Map / Show Time for the Photos & Videos frames, as the run did.

**What is drafted:** 27 entries from the user's 172 ticked findings (all 342 items decided bug + eBug, 2026-12-07): repeated problems are one entry naming every screen, and one style's size, weight and offsets are one entry. Left off as same-OS open tickets: findings 6, 26 (DRA262612P0083), 13 (DRA262612P0090), 143 (DRA262612P0081) and 148 (DRA262611P0422); the 168 Retry note matches DRA262612P0093.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-RC-01 — The Add Media title is larger, bolder and further right than drawn  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37205 position:I1425:37241;13610:4834, size:I1425:37241;13610:4834, weight:I1425:37241;13610:4834  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 1–3: one title style (size, weight, start). Builder and reviewer bug on all three. Only the 1 Photo template shows 「Add Media」; the multi-photo templates show the prompt instead (ISS-RC-02).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media title is 20 sp Bold and 11 pt further right, not 18 pt Medium
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Micro Cinema」 template
5. Tap the 「Micro Cinema」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Check the 「Add Media」 title

Result:
The 「Add Media」 title is about 20 sp Bold (700) and starts about 11 pt further right of the back arrow than drawn.
摘要：「Add Media」標題約 20 sp 粗體（700），起點比設計離返回箭頭遠約 11 pt。
{17.0.0_rc01_add_media_title_style.jpg}

Expect Result:
The title is 18 pt Semibold (Roboto Medium 500 on Android), placed right after the back arrow as the Design draws it.
摘要：標題應如 Design 為 18 pt Semibold（Android Medium 500），緊接返回箭頭。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · 1 Photo) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37205
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/01_ISS-RC-01/`

---

## 2. ISS-RC-02 — Add Media's title shows the template's prompt instead of 「Add Media」; the tray has no prompt line  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37773 missing:I1425:37821;13610:4834, 1425:38424 position:I1425:38453;1462:16006, 1437:10180 position:I1437:10214;1462:16006, position:1437:10215, 1437:10954 position:I1437:10988;1462:16006, position:1437:10989  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 7 (one problem on 10 screens) with the tray-layout findings 24, 81, 82, 106, 107 folded in: builder bug, reviewer ok on those (the reviewer read the tray as anchored to a taller phone); the builder's reading — the tray lost its prompt line, so the counter and 「Next」 move up — follows from the prompt being in the title. Your decision bug on all. The dedupe scored it 71% against the open DRA262612P0090 (tray reads 「N clips selected」): a different defect (that one is the tray's count line, this one the title and the tray's prompt line), so drafted and cited. The size/weight of 「Select photos & videos」 as a title (n/a, not ticked) is not raised.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media title reads the prompt (「Select 6 photos」), not 「Add Media」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Check the title bar and the bottom tray

Result:
The title reads the template's prompt (「Select 6 photos」), not 「Add Media」, and the tray has no prompt line.
摘要：標題顯示範本提示「Select 6 photos」而非「Add Media」，底部區塊沒有提示行。
{17.0.0_rc02_title_shows_prompt.jpg}

Expect Result:
The title reads 「Add Media」; the prompt sits at the top of the bottom tray beside 「Next」, as drawn.
摘要：標題應為「Add Media」，提示應在底部區塊頂端、「Next」旁，如 Design。
Spec string: 「Add Media」

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on: 2-10 Photos 0/10, below minimum, 6/10, full (1425:37773, 1425:37822, 1425:38424, 1425:38481, 1423:38627); Photos & Videos 0/20, 10/20, files full, video time, both limits (1425:40425, 1425:40468, 1437:10180, 1437:10954, 1437:11728); Snap & Sway (fixed 6 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template.
Related: DRA262612P0090 (tray reads 「N clips selected」, same screen, another defect)
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · 2-10 Photos · 6/10) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-38424
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/02_ISS-RC-02/`

---

## 3. ISS-RC-03 — The media-type buttons (All / Video / Photo) are 45 pt tall, not 54 pt  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37205 padding:1425:37229, 1425:40425 padding:1425:40455, padding:1425:40458  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 4, 37, 38: one button style. Builder and reviewer bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media type buttons (All / Video / Photo) are 45 pt tall, not 54 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Memory Map」 template
5. Tap the 「Memory Map」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Check the All, Video and Photo buttons at the top

Result:
The All, Video and Photo buttons are about 45 pt tall: about 3 pt less space above and 6 pt below.
摘要：All、Video、Photo 按鈕高約 45 pt，上方少約 3 pt、下方少約 6 pt。
{17.0.0_rc03_media_type_buttons.jpg}

Expect Result:
Each button is 54 pt tall with the Design's padding around its icon and label.
摘要：每個按鈕應如 Design 高 54 pt，圖示與文字周圍留白相同。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Add Media screen (11 screens, 1 Photo, 2-10 Photos and Photos & Videos)
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · Photos & Videos · 0/20) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-40425
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/03_ISS-RC-03/`

---

## 4. ISS-RC-04 — Add Media draws a divider line under the title bar that the Design does not  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37205 visual:1  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 5 (cosmetic): builder and reviewer bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media draws a grey divider under the title bar
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Micro Cinema」 template
5. Tap the 「Micro Cinema」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Check the line under the title bar

Result:
A thin grey divider line runs under the title bar.
摘要：標題列下方有一條細灰色分隔線。
{17.0.0_rc04_title_divider.jpg}

Expect Result:
No divider under the title bar, as the Design draws it.
摘要：標題列下方應如 Design 沒有分隔線。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Add Media screen
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · 1 Photo) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37205
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/04_ISS-RC-04/`

---

## 5. ISS-RC-05 — The selection number on a picked tile is 25 sp Bold and one digit, not 16 pt 「01」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37822 size:I1425:37825;15254:1006, weight:I1425:37825;15254:1006, padding:I1425:37825;15254:1006, 1425:38424 size:I1425:38429;15254:1006, weight:I1425:38429;15254:1006, size:I1425:38430;15254:1006, weight:I1425:38430;15254:1006, size:I1425:38431;15254:1006, weight:I1425:38431;15254:1006, size:I1425:38434;15254:1006, weight:I1425:38434;15254:1006, size:I1425:38435;15254:1006, weight:I1425:38435;15254:1006, 1425:40468 size:I1425:40474;15254:920, weight:I1425:40474;15254:920, position:I1425:40475;15254:1006, size:I1425:40475;15254:1006, weight:I1425:40475;15254:1006, size:I1425:40478;15254:920, weight:I1425:40478;15254:920, size:I1425:40479;15254:920, weight:I1425:40479;15254:920, size:I1425:40481;15254:1006, weight:I1425:40481;15254:1006, 1437:10180 size:I1437:10183;15254:920, weight:I1437:10183;15254:920, size:I1437:10184;15254:920, weight:I1437:10184;15254:920, size:I1437:10186;15254:920, weight:I1437:10186;15254:920, size:I1437:10187;15254:1006, weight:I1437:10187;15254:1006, size:I1437:10190;15254:920, weight:I1437:10190;15254:920, position:I1437:10191;15254:920, size:I1437:10191;15254:920, weight:I1437:10191;15254:920, size:I1437:10193;15254:1006, weight:I1437:10193;15254:1006, padding:I1437:10183;15254:920, padding:I1437:10186;15254:920, 1437:10954 position:I1437:10964;15254:920, size:I1437:10964;15254:920, weight:I1437:10964;15254:920, 1437:11728 position:I1437:11731;15254:920, size:I1437:11731;15254:920, weight:I1437:11731;15254:920, size:I1437:11732;15254:920, weight:I1437:11732;15254:920, position:I1437:11734;15254:920, size:I1437:11734;15254:920, weight:I1437:11734;15254:920  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** 52 findings, one badge style (size, weight, digit format and the resulting inset/position) linked across 8 screens. Builder and reviewer bug on size and weight; the position items (45, 73, 100, 115, 124) were builder bug / reviewer n/a (sample content: the numbers pair with other picks) and are folded in as a consequence of the larger number; your decision bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media selection number is 25 sp Bold 「1」, not 16 pt Medium 「01」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Check the number on each picked tile

Result:
Each picked tile's number is about 25 sp Bold and one digit (「1」), about 5 pt closer to the left edge.
摘要：已選縮圖上的序號約 25 sp 粗體（700）且只有一位數（「1」），離縮圖左緣近約 5 pt。
{17.0.0_rc05_selection_number.jpg}

Expect Result:
The number is 16 pt Semibold (Medium 500 on Android), with two digits (「01」), at the Design's place.
摘要：序號應如 Design 為 16 pt Semibold（Android Medium 500）、兩位數「01」。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Add Media screen with picks: 1425:37822, 1425:38424, 1425:38481, 1423:38627, 1425:40468, 1437:10180, 1437:10954, 1437:11728; Snap & Sway (fixed 6 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template.
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · 2-10 Photos · 6/10) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-38424
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/05_ISS-RC-05/`

---

## 6. ISS-RC-06 — 「Next」 in the Add Media tray is Regular, not Medium  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37822 weight:I1425:37846;1462:16006  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 10: builder and reviewer bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media 「Next」 is Regular (400), not Medium (500)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Tap a photo in the grid
10. Check 「Next」 in the bottom tray

Result:
「Next」 is set Regular (400).
摘要：「Next」為 Regular（400）字重。
{17.0.0_rc06_next_weight.jpg}

Expect Result:
「Next」 is Semibold, Roboto Medium (500) on Android, as the Design sets it.
摘要：「Next」應如 Design 為 Semibold（Android Medium 500）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Add Media screen with a tray (8 screens)
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · 2-10 Photos · below minimum, tap Next) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-37822
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/06_ISS-RC-06/`

---

## 7. ISS-RC-07 — Add Media's limit messages are Android system toasts, not the Design's in-app toast  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:37822 visual:1  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 12 (one problem on 5 screens): builder and reviewer bug. The image is the full-then-tap screen; the finding's own screen (below minimum) shows the same toast.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media limit messages show as system toasts at the bottom, not in-app
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Outfit Recap」 template
5. Tap the 「Outfit Recap」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 4 photos in the grid
10. Tap a fifth photo
11. Check the message

Result:
「Up to 4 photos for this template.」 shows as a light Android system toast at the bottom, over the tray.
摘要：上限訊息以淺色系統 toast 顯示在畫面底部，蓋住選取區塊。
{17.0.0_rc07_limit_toast.jpg}

Expect Result:
The message is the Design's dark one-line in-app toast, centred over the grid and clear of the tray.
摘要：訊息應如 Design 為深色單行 App 內 toast，置中於縮圖區且不蓋住選取區塊。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same for every limit message: below minimum + Next (1425:37822, 「At least 4 photos are required.」), full (1425:38481), file count full (1437:10180), video time (1437:10954), both limits (1437:11728); Outfit Recap (fixed 4 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template.
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · 2-10 Photos · full, then tap) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-38481
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/07_ISS-RC-07/`

---

## 8. ISS-RC-08 — Video durations on Add Media's grid tiles are 12 sp Regular, not 11 pt Medium  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:40425 size:I1425:40428;15254:879, weight:I1425:40428;15254:879, size:I1425:40430;15254:879, weight:I1425:40430;15254:879, size:I1425:40436;15254:879, weight:I1425:40436;15254:879, size:I1425:40439;15254:879, weight:I1425:40439;15254:879, weight:I1425:40440;15254:879, padding:I1425:40433;15254:937, 1425:40468 position:I1425:40471;15254:907, position:I1425:40472;15254:907, position:I1425:40473;15254:879, padding:I1425:40471;15254:907, padding:I1425:40472;15254:907, padding:I1425:40474;15254:907, padding:I1425:40476;15254:937, padding:I1425:40478;15254:907, padding:I1425:40479;15254:907, 1437:10954 size:I1437:10957;15254:907, weight:I1437:10957;15254:907, size:I1437:10958;15254:907, weight:I1437:10958;15254:907, size:I1437:10959;15254:879, weight:I1437:10959;15254:879, size:I1437:10960;15254:907, weight:I1437:10960;15254:907, position:I1437:10962;15254:937, size:I1437:10962;15254:937, weight:I1437:10962;15254:937, size:I1437:10963;15254:879, size:I1437:10964;15254:907, weight:I1437:10964;15254:907, position:I1437:10965;15254:907, padding:I1437:10957;15254:907, padding:I1437:10958;15254:907, padding:I1437:10960;15254:907, padding:I1437:10962;15254:937, padding:I1437:10964;15254:907, padding:I1437:10965;15254:907, 1437:11728 position:I1437:11732;15254:907, size:I1437:11732;15254:907, weight:I1437:11732;15254:907, position:I1437:11733;15254:879, size:I1437:11736;15254:937, weight:I1437:11736;15254:937, size:I1437:11738;15254:907, padding:I1437:11732;15254:907, padding:I1437:11736;15254:937  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** 49 findings, one label style (size, weight, and the inset and 4–9 pt shift that follow from it) linked across 5 screens. Builder and reviewer bug on size and weight; on the padding and position items the reviewer read the shift as following the larger text or the slightly wider tiles; your decision bug, folded in here.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media grid video durations are 12 sp Regular, not 11 pt Medium
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Memory Map」 template
5. Tap the 「Memory Map」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Check the duration on the video tiles of the grid

Result:
Durations on the grid's video tiles are about 12 sp Regular (400) and sit about 3 pt closer to the tile's corner.
摘要：縮圖區影片縮圖上的時長約 12 sp、Regular（400），離縮圖角落近約 3 pt。
{17.0.0_rc08_grid_duration.jpg}

Expect Result:
Durations are 11 pt Semibold (Roboto Medium 500 on Android) at the Design's inset from the tile's bottom-right corner.
摘要：時長應如 Design 為 11 pt Semibold（Android Medium 500），與縮圖右下角距離相同。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Photos & Videos screen: 1425:40425, 1425:40468, 1437:10180, 1437:10954, 1437:11728; Memory Map (Photos & Videos, up to 40 files and 05:00 of video on Stage) stands in for the Design's Photos & Videos template (20 files, 01:00).
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · Photos & Videos · 0/20) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-40425
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/08_ISS-RC-08/`

---

## 9. ISS-RC-09 — Video durations on the tray thumbnails are 9 sp Regular, not 11 pt Medium  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1437:10180 position:I1437:10201;15254:1038;15254:879, size:I1437:10201;15254:1038;15254:879, weight:I1437:10201;15254:1038;15254:879, 1437:10954 size:I1437:10978;15254:1038;15254:879, weight:I1437:10978;15254:1038;15254:879  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 79, 80, 104, 105 (builder and reviewer bug); finding 78 (position, both passes called it sample content: paired with another cell) is the same item and is folded in without a claim of its own.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media tray thumbnail durations are 9 sp Regular, not 11 pt Medium
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Memory Map」 template
5. Tap the 「Memory Map」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Tap a video in the grid
10. Check the duration on its thumbnail in the bottom tray

Result:
The duration on a video's tray thumbnail is about 9 sp Regular (400), smaller than the grid's.
摘要：選取區塊中影片縮圖的時長約 9 sp、Regular（400），比縮圖區的還小。
{17.0.0_rc09_tray_duration.jpg}

Expect Result:
Tray thumbnail durations are 11 pt Semibold (Roboto Medium 500 on Android), as the Design sets them.
摘要：選取區塊縮圖時長應如 Design 為 11 pt Semibold（Android Medium 500）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on: 1437:10180, 1437:10954, 1437:11728; Memory Map (Photos & Videos, up to 40 files and 05:00 of video on Stage) stands in for the Design's Photos & Videos template (20 files, 01:00).
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · Photos & Videos · video time reached) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1437-10954
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/09_ISS-RC-09/`

---

## 10. ISS-RC-10 — The tray's file and video counter is 15 sp white, not 12 pt grey  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:40468 size:1437:10179, colour:1437:10179, 1437:10180 size:1437:10215, 1437:10954 size:1437:10989, 1437:11728 size:1437:11763  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 54, 83, 108, 130 (size; builder and reviewer bug) and 55 (colour; builder bug, the reviewer's note speaks of the media-type buttons' fills, so it does not answer the counter's colour; your decision bug): one text style.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media tray counter is 15 sp white, not 12 pt grey
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Memory Map」 template
5. Tap the 「Memory Map」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 10 files in the grid
10. Check the 「10/40 files · Video …」 line in the bottom tray

Result:
「10/40 files · Video 01:02 / 05:00」 is about 15 sp and white (#FFFFFF).
摘要：「10/40 files · Video 01:02 / 05:00」約 15 sp、白色（#FFFFFF）。
{17.0.0_rc10_tray_counter.jpg}

Expect Result:
The counter is a secondary line: 12 pt in the Design's grey (#CCD5E1).
摘要：計數應如 Design 為次要文字：12 pt、灰色（#CCD5E1）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on: 1425:40468, 1437:10180, 1437:10954, 1437:11728; Memory Map (Photos & Videos, up to 40 files and 05:00 of video on Stage) stands in for the Design's Photos & Videos template (20 files, 01:00). The limits in the line are Stage's; only its size and colour are raised.
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · Photos & Videos · 10/20) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-40468
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/10_ISS-RC-10/`

---

## 11. ISS-RC-11 — A file the picker refuses carries no 「Unsupported File Format」 label in the grid  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1425:40425 missing:I1425:40433;15254:950, 1425:40468 missing:I1425:40476;15254:950, 1437:10180 missing:I1437:10188;15254:950  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 62 (major): builder bug, reviewer n/a (「the gallery has no unsupported file in that cell」); findings 25 and 39 are the same Figma label on screens where no refused file was in view (both passes). Your decision bug. Confirm on the review page: the refused image is refused for its resolution, and the Design's label speaks of the format. Related, open: DRA262612P0089 (PM: which files are unsupported is undefined) — that decides when a file is refused; this entry is the missing label once one is.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media grid shows no 「Unsupported File Format」 label on a refused file
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Memory Map」 template
5. Tap the 「Memory Map」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Scroll the grid to the orange test image (a file the picker refuses)
10. Check the tile
11. Tap the tile

Result:
The tile looks like any other, with no label; only a tap opens 「Please choose another media file」.
摘要：該縮圖與其他縮圖無異、沒有標示；點下後才出現「Please choose another media file」。
{17.0.0_rc11_unsupported_label.jpg}

Expect Result:
A file the template cannot use carries the Design's 「Unsupported File Format」 label in the grid.
摘要：範本無法使用的檔案應如 Design 在縮圖區先標示「Unsupported File Format」。
Spec string: 「Unsupported File Format」

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: The refused test image is outside the picker's resolution range (300×300 to 8000×6000), per the run notes; Memory Map (Photos & Videos, up to 40 files and 05:00 of video on Stage) stands in for the Design's Photos & Videos template (20 files, 01:00).
Related: DRA262612P0089 (PM: unsupported-file conditions undefined)
Spec Link: Reel Creator Design spec, Reel Creator board (Add Media · Photos & Videos · files full) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1437-10180
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/11_ISS-RC-11/`

---

## 12. ISS-RC-12 — The ✕ on the Preview's media thumbnails can be tapped only on a 10 × 8 pt spot  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:45286 unspecced:reelCreatorPreviewMediaDelete, unspecced:reelCreatorPreviewMediaDelete#2, unspecced:reelCreatorPreviewMediaDelete#3, unspecced:reelCreatorPreviewMediaDelete#4, unspecced:reelCreatorPreviewMediaDelete#5, unspecced:reelCreatorPreviewMediaDelete#6, 1423:38687 unspecced:reelCreatorPreviewMediaDelete, unspecced:reelCreatorPreviewMediaDelete#2  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 133–138 and 164–165 (unspecced: the app's ✕ hit areas): builder and reviewer bug. The run's own taps on the drawn ✕ centre missed (run-state S2 quirks). The 48 dp figure is the Android platform guideline, not the Design. User decision 2026-12-07 (review): 「可以點的範圍太小應該是UX的問題」 — [AIAgent][UX] kept with owner RD; format check run with --allow-agent-ux for this batch.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UX] Reel Creator: Preview media ✕ has a 10 × 8 pt touch area; taps on it miss
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap the centre of the ✕ on the first media thumbnail

Result:
Nothing happens: the ✕'s touch area is only about 10 × 8 pt at the icon's corner.
摘要：沒有反應：✕ 的可點範圍只有約 10 × 8 pt。
{17.0.0_rc12_preview_delete_target.jpg}

Expect Result:
A tap anywhere on the drawn ✕ removes the media (Figma draws a 24 pt button; Android asks 48 dp).
摘要：點在 ✕ 圖示任何位置都應移除該媒體（Figma 為 24 pt 按鈕，Android 最小觸控範圍 48 dp）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every thumbnail of every Preview screen: 1423:38687, 1427:42220, 1427:42271, 1427:42318, 1427:45286; Snap & Sway (fixed 6 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template.
Spec Link: Reel Creator Design spec, Reel Creator board (Preview · 2-10 Photos) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38687
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/12_ISS-RC-12/`

---

## 13. ISS-RC-13 — The credit pill in the Reel Creator header is narrower, with less room beside the number  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:45286 padding:I1427:45298;13730:5101;13730:5052;245:2027, 1423:38687 padding:I1423:38699;13730:5101;13730:5052;245:2027, 1427:42082 padding:I1427:42091;13730:5101;13730:5052;245:2027  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 167 and 169 (builder and reviewer bug); finding 139 builder bug, reviewer 「fine」 (number is sample content); your decision bug. One pill, one problem.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Reel Creator credit pill is 62 pt wide, about 2 pt tighter around the number
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Check the credit pill at the top right

Result:
The credit pill is about 62 pt wide (Design 70 pt): about 2 pt less space on each side of the number.
摘要：點數膠囊寬約 62 pt（Design 70 pt），數字兩側各少約 2 pt 空間。
{17.0.0_rc13_credit_pill.jpg}

Expect Result:
The pill keeps the Design's padding around the credit icon and the number.
摘要：膠囊應如 Design 保留點數圖示與數字周圍的留白。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same pill on every Reel Creator header: Template Preview (1424:36648, 1424:36676, 1424:36776) and Preview (1423:38687, 1427:42082, 1427:42220, 1427:42271, 1427:42318, 1427:42663, 1427:45286)
Spec Link: Reel Creator Design spec, Reel Creator board (Preview · 2-10 Photos) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38687
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/13_ISS-RC-13/`

---

## 14. ISS-RC-14 — 「Generate」 sits about 4 pt right of the Preview button's centre  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1423:38687 align:I1423:38696;14559:212;13697:3314  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 166: builder bug (group 4 pt right), reviewer ok (the group is centred, only the word measured alone is off); your decision bug. Not the button's width (DRA262611P0413, Cinematic Reel).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview 「Generate」 label sits 4 pt right of the button's centre
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Check 「Generate」 and its credit cost in the button

Result:
The 「Generate」 label sits about 4 pt right of where the Design centres it in the button.
摘要：「Generate」文字比 Design 的置中位置偏右約 4 pt。
{17.0.0_rc14_generate_centring.jpg}

Expect Result:
「Generate」 with its credit icon and cost is centred in the button as the Design draws it.
摘要：「Generate」與點數圖示、數值應如 Design 在按鈕中置中。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Preview screen (7 screens)
Related: DRA262611P0413 (Cinematic Reel Creator: Preview 「Generate」 width), another defect
Spec Link: Reel Creator Design spec, Reel Creator board (Preview · 2-10 Photos) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38687
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/14_ISS-RC-14/`

---

## 15. ISS-RC-15 — Preview's Language reads 「English (United States)」, not 「English」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:42663 copy:I1427:42668;15335:4584  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 170: builder and reviewer bug. Text RD: the Design states the string.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview Language reads 「English (United States)」, not 「English」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Show Time」 template
5. Tap the 「Show Time」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 10 files in the grid
10. Tap 「Next」
11. Check the Language value
12. Tap the Language dropdown

Result:
The field reads 「English (United States)」, and the menu lists locale names with regions, wrapping to two lines.
摘要：欄位顯示「English (United States)」，選單列出含地區的名稱並換行。
{17.0.0_rc15_language_value_field.jpg}
{17.0.0_rc15_language_value_menu.jpg}

Expect Result:
The Language field and menu show the language names the Design writes (「English」, 「Japanese」 …).
摘要：Language 欄位與選單應如 Design 顯示語言名稱（「English」、「Japanese」…）。
Spec string: 「English」

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same in the open menu (1427:42718); Show Time (Photos & Videos) stands in for the Design's template
Spec Link: Reel Creator Design spec, Reel Creator board (Preview · Photos & Videos) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-42663
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/15_ISS-RC-15/`

---

## 16. ISS-RC-16 — Preview's media thumbnails are smaller and the grid stops short of the right margin  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:42663 visual:1  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 171: builder and reviewer bug (the reviewer adds the missing duration backing).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview media grid tiles are 55 pt, not 60 pt; grid ends short of the margin
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Show Time」 template
5. Tap the 「Show Time」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 10 files in the grid
10. Tap 「Next」
11. Check the media grid under the template

Result:
Thumbnails are about 55 pt (Design 60 pt), so the grid ends about 35 pt short of the right margin.
摘要：縮圖約 55 pt（Design 60 pt），5 欄縮圖區右側少約 35 pt；影片時長沒有深色圓角底。
{17.0.0_rc16_your_media_grid.jpg}

Expect Result:
Thumbnails are 60 pt and the 5 columns fill the width; durations have the dark rounded backing.
摘要：縮圖應如 Design 為 60 pt、5 欄填滿左右邊界間，時長有深色圓角底。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every Preview screen; Show Time (Photos & Videos) stands in for the Design's template; the black video thumbnails are the run's short test clips and are not raised
Spec Link: Reel Creator Design spec, Reel Creator board (Preview · Photos & Videos) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-42663
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/16_ISS-RC-16/`

---

## 17. ISS-RC-17 — The Recent Task card's thumbnail is smaller and its text column starts 12 pt further left  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:45831 position:1427:45838, position:1427:45840, 1423:38741 visual:1  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 141–142 (builder and reviewer bug) and 168: its reviewer reading (thumbnail 88 pt, column 12 pt left) is this problem. 168's builder note — a 「Retry」 button for about 5 s while the photos were still uploading — is not drafted: no capture or log shows it (see Not raised). Not the task-list cards of Cinematic Reel (DRA262611P0416, length line; DRA262611P0418, 16 pt lower).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Recent Task card thumbnail is 88 pt, text column 12 pt left of the Design
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Check the task card in Recent Task

Result:
The thumbnail is about 88 pt (Design 96) with an 11 pt gap (16), so the text starts 12–15 pt further left.
摘要：縮圖約 88 pt（Design 96），間距約 11 pt（16），文字左移 12–15 pt。
{17.0.0_rc17_task_card_column.jpg}

Expect Result:
The thumbnail is 96 × 96 pt with a 16 pt gap, and the text column starts where the Design places it.
摘要：縮圖應如 Design 為 96 × 96 pt、間距 16 pt，文字欄位置相同。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on every task card: 1427:45831 and 1423:38741 (Processing); Snap & Sway (fixed 6 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template.
Related: DRA262611P0416, DRA262611P0418 (Cinematic Reel Creator task card), other defects
Spec Link: Reel Creator Design spec, Reel Creator board (Recent Task · Processing (before leaving)) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45831
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/17_ISS-RC-17/`

---

## 18. ISS-RC-18 — The Reel Creator tile on the Launcher has no 「NEW」 badge  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:45858 missing:I1427:45901;14828:38683  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 144 (major): builder bug with a question (server-set badge, Stage not configured?), reviewer bug. Filed to RD as a visible difference; RD can answer the server question on the ticket.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Launcher Reel Creator tile has no 「NEW」 badge
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Check the feature's tile on the Launcher Home tab

Result:
The tile has no 「NEW」 badge (the Launcher's 「NEW」 badge is on AI Mini Drama).
摘要：該捷徑沒有「NEW」標籤（Launcher 的「NEW」標籤在 AI Mini Drama 上）。
{17.0.0_rc18_new_badge.jpg}

Expect Result:
The tile carries the pink 「NEW」 badge the Design draws; if badges come from the server, it is set for Reel Creator.
摘要：捷徑應如 Design 有粉紅色「NEW」標籤；若標籤由伺服器設定，應為 Reel Creator 設定。
Spec string: 「NEW」

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on: 1427:45858, 1423:37791, 1423:38248
Spec Link: Reel Creator Design spec, Reel Creator board (Launcher) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37791
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/18_ISS-RC-18/`

---

## 19. ISS-RC-19 — The completion banner shows another icon, smaller, and its text starts closer to it  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:45858 position:I1427:46047;580:16458, padding:I1427:46047;580:16458, visual:1  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 145–147: one banner. Icon (147) builder and reviewer bug; text inset (146) both bug; position (145) builder ok (Stage bar and status bar), reviewer bug (follows the smaller icon); your decision bug. The banner came about 5 min after leaving Recent Task.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Completion banner shows a different, smaller icon; text starts 4 pt closer
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Check the banner's icon and message

Result:
The banner shows a small purple-blue gradient icon, not the Reel Creator icon; the text starts 4–5 pt closer.
摘要：通知顯示小的紫藍漸層圖示而非 Reel Creator 圖示，訊息起點離通知左緣近約 4–5 pt。
{17.0.0_rc19_banner_icon.jpg}

Expect Result:
The banner shows the Reel Creator icon at the Design's size, with the message at the Design's inset.
摘要：通知應如 Design 顯示 Reel Creator 圖示（與捷徑相同）、尺寸相同，訊息位置相同。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Launcher · completion banner) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45858
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/19_ISS-RC-19/`

---

## 20. ISS-RC-20 — The Result page's quick action tiles are narrower, shifting each label left  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:46048 position:1427:46086, position:1427:46090, position:1427:46094, position:1427:46098  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 149–152: one tile width, builder and reviewer bug. The same tiles were filed on 16.5.5 as DRA262607-0097 (「Quick action buttons size are too small」, NAB 2026-07-25, no reason in its log) against the older Design (Cinematic Reel Creator file); today's Design still draws 72 pt, so drafted again for the reviewer to decide.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Result quick action tiles are 65 pt wide, not 72 pt; labels shift left
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Check the quick action tiles under the video

Result:
The tiles are about 65 pt wide (Design 72 pt), so the labels drift up to 19 pt left.
摘要：快速動作方塊寬約 65 pt（Design 72 pt），文字最多左移約 19 pt。
{17.0.0_rc20_quick_action_width.jpg}

Expect Result:
The tiles are 72 pt wide with the Design's spacing.
摘要：方塊應如 Design 寬 72 pt、間距相同。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on: 1427:46048, 1449:11587, 1423:38807
Related: DRA262607-0097 (16.5.5, same tiles too small, NAB with no reason given, older Design)
Spec Link: Reel Creator Design spec, Reel Creator board (Result (from the banner)) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-46048
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/20_ISS-RC-20/`

---

## 21. ISS-RC-21 — The Result page's quick action labels are white, not the Design's light grey  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:46048 colour:1427:46086  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 153 (one problem, 8 labels on 2 screens): builder and reviewer bug. Kept apart from the tile width (ISS-RC-20): another defect.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Result quick action labels are white, not #CCD5E1
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Check the colour of the quick action labels

Result:
Save, Full Edit, Add Text and Edit Music are white (#FFFFFF).
摘要：Save、Full Edit、Add Text、Edit Music 為白色（#FFFFFF）。
{17.0.0_rc21_quick_action_colour.jpg}

Expect Result:
The labels are the Design's light grey text colour (#CCD5E1).
摘要：標籤應如 Design 為淺灰色（#CCD5E1）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Related: Same on: 1427:46048, 1449:11587 (all four labels)
Spec Link: Reel Creator Design spec, Reel Creator board (Result (from the banner)) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-46048
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/21_ISS-RC-21/`

---

## 22. ISS-RC-22 — Send Feedback's consent line drops 「us」 and adds a full stop  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1423:38873 copy:1423:38895  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 154: builder and reviewer bug. Text RD: the Design states the consent wording.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback consent drops 「us」: 「agree to send your feedback」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Tap the feedback icon at the top right of the result page
16. Check the consent line above 「Submit」

Result:
The line reads 「By submitting, you agree to send your feedback, …」 and adds a full stop after 「CyberLink Corp」.
摘要：同意文字少了「us」，且在「CyberLink Corp」後多一個句點。
{17.0.0_rc22_feedback_consent.jpg}

Expect Result:
The line reads 「By submitting, you agree to send us your feedback, …」, as the Design writes it.
摘要：應如 Design：「agree to send us your feedback」，不加句點。
Spec string: 「By submitting, you agree to send us your feedback」

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Send Feedback) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38873
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/22_ISS-RC-22/`

---

## 23. ISS-RC-23 — Send Feedback's input fields have no outline and their text starts 5 pt closer to the edge  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1423:38873 position:I1423:38881;872:5908;872:2005, visual:2  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 155 and 163: one field style. Outline (163) builder and reviewer bug; inset (155) builder ok (the box measured is the whole field), reviewer bug (5 pt closer in every field); your decision bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback fields have no border; text 11 pt from the edge, not 16 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Tap the feedback icon at the top right of the result page
16. Check the input fields

Result:
The fields have no border, only a dark fill (#141414), and their text starts about 11 pt from the edge.
摘要：各輸入欄只有深色底（#141414）沒有框線，在黑色頁面上不易辨識；文字與提示字離欄位左緣約 11 pt。
{17.0.0_rc23_feedback_fields.jpg}

Expect Result:
Each field has the Design's rounded light-grey border, and its text starts 16 pt from the edge.
摘要：輸入欄應如 Design 有淺灰色圓角框線，文字離左緣 16 pt。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Send Feedback) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38873
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/23_ISS-RC-23/`

---

## 24. ISS-RC-24 — 「Attach Screenshots (Images)」 is 14 sp, smaller than the other section labels  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1423:38873 size:1423:38889  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 156: builder and reviewer bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback 「Attach Screenshots (Images)」 is 14 sp, not 16 pt
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Tap the feedback icon at the top right of the result page
16. Check 「Attach Screenshots (Images)」

Result:
「Attach Screenshots (Images)」 is about 14 sp.
摘要：「Attach Screenshots (Images)」約 14 sp。
{17.0.0_rc24_feedback_attach_size.jpg}

Expect Result:
The heading is 16 pt like the other section labels, as the Design sets it.
摘要：標題應如 Design 為 16 pt，與其他段落標籤相同。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Send Feedback) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38873
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/24_ISS-RC-24/`

---

## 25. ISS-RC-25 — 「Submit」 is 14 sp and its disabled grey is lighter than drawn  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1423:38873 size:I1423:38894;325:297;315:8365, colour:I1423:38894;325:297;315:8365  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 157 (size; builder and reviewer bug) and 162 (colour; builder ok, reviewer bug; your decision bug): one button label.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback 「Submit」 is 14 sp, not 17 pt; disabled grey #8C8C8C
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Tap the feedback icon at the top right of the result page
16. Check 「Submit」 before filling in the form

Result:
The disabled 「Submit」 label is about 14 sp and light grey (#8C8C8C), so the disabled button looks closer to enabled.
摘要：停用中的「Submit」約 14 sp、淺灰色（#8C8C8C），看起來接近可用狀態。
{17.0.0_rc25_feedback_submit.jpg}

Expect Result:
「Submit」 is 17 pt Semibold (Roboto Medium 500 on Android); disabled, its text is the Design's #59616E.
摘要：「Submit」應為 17 pt Semibold，停用時文字為 #59616E。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Send Feedback) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38873
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/25_ISS-RC-25/`

---

## 26. ISS-RC-26 — Send Feedback's title and tabs are Bold, not Medium  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1423:38873 weight:I1423:38899;716:3002, weight:I1423:38901;5555:5303, weight:I1423:38902;5555:5300, weight:I1423:38903;5555:5303  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Findings 158–161: builder and reviewer bug.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback title and tabs are Bold (700), not Medium (500)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Swipe the Reel Creator home page to the 「Snap & Sway」 template
5. Tap the 「Snap & Sway」 template
6. Tap 「Use」
7. Tap 「Next」 on the notice if it opens
8. Tap 「Allow」 if the media permission dialog opens
9. Select 6 photos in the grid
10. Tap 「Next」
11. Tap 「Generate」
12. Tap the Home icon at the top of Recent Task
13. Wait for the 「Good news! Your Reel Creator task has been completed.」 banner
14. Tap 「View」 on the banner
15. Tap the feedback icon at the top right of the result page
16. Check the page title and the General, AI Issues and Order Problems tabs

Result:
「Send Feedback」, 「General」, 「AI Issues」 and 「Order Problems」 are Bold (700).
摘要：標題與三個分頁標籤為粗體（700）。
{17.0.0_rc26_feedback_bold.jpg}

Expect Result:
They are Semibold, Roboto Medium (500) on Android, as the Design sets them.
摘要：應如 Design 為 Semibold（Android Medium 500）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Send Feedback) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38873
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/26_ISS-RC-26/`

---

## 27. ISS-RC-27 — 「My Credits」 on the Credit page is Medium, not Regular  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** design check 1427:45337 weight:1427:45344  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.0.0.2612041

> **QA note — not pasted into eBug.** Finding 140: builder and reviewer bug. Reached from the Reel Creator home page's credit pill (the Design's arrow comes from Preview with too few credits; the account had enough).

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Credit page 「My Credits」 is Medium (500), not Regular (400)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Cinematic Reel Creator」 on the Launcher Home tab
3. Tap ✕ on 「What is Reel Creator?」 if it opens
4. Tap the credit pill at the top right of the Reel Creator home page
5. Tap Back on 「Use credits to enjoy AI features」 if it opens
6. Check 「My Credits」

Result:
「My Credits」 is Medium (500).
摘要：「My Credits」為 Medium（500）。
{17.0.0_rc27_my_credits_weight.jpg}

Expect Result:
「My Credits」 is Regular (400), as the Design sets it.
摘要：「My Credits」應如 Design 為 Regular（400）。

Note:
Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)
Spec Link: Reel Creator Design spec, Reel Creator board (Credit page) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-45337
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_Reel-Creator-Design_17.0.0_images/27_ISS-RC-27/`

---

## Not raised (for the record)

| Finding | Screen | Why not raised |
|---|---|---|
| 6. 1425:37773 missing:1425:37794 (Add Media shows no bottom tray, and no limits, before the first pick) | 1425:37773 | DRA262612P0083: Same OS, open on 17.0.0 (TR261204-0027): 「Add Media has no panel or counter until a file is picked」 — the same defect. Kept in `dedupe.txt` only (overlay, *Dedupe per OS*). |
| 26. 1425:40425 missing:1438:11585 (Add Media shows no bottom tray, and no limits, before the first pick) | 1425:40425 | DRA262612P0083: Same OS, open on 17.0.0 (TR261204-0027): 「Add Media has no panel or counter until a file is picked」 — the same defect. Kept in `dedupe.txt` only (overlay, *Dedupe per OS*). |
| 13. 1425:38424 missing:1425:38452 (The photo template's tray reads 「6 clips selected」, not the count against its limit) | 1425:38424 | DRA262612P0090: Same OS, open on 17.0.0 (TR261204-0027): 「Add Media panel reads 『N clips selected』」 — the same defect. Kept in `dedupe.txt` only (overlay, *Dedupe per OS*). |
| 143. 1427:45858 copy:1427:45900 (The Launcher and AI Magic name the feature 「Cinematic Reel Creator」, not 「Reel Creator」) | 1427:45858 | DRA262612P0081: Same OS, open on 17.0.0 (TR261204-0027, owner PM, RD comment 「CMS issue」): the Launcher / AI Magic name — the same defect. Kept in `dedupe.txt` only (overlay, *Dedupe per OS*). |
| 172. 1424:36876 visual:1 (The 「What is Reel Creator?」 sheet's demo video is smaller and the sheet starts lower) | 1424:36876 | DRA262611P0410: Same OS, open (Assigned, Verify Fail 2026-12-02): the same sheet's video width; it expects 32 pt margins (311 pt wide) as today's Design does. The app now draws it 283 pt wide. Left off by the user's decision at filing (2026-12-07, 「那就不發」). Kept in `dedupe.txt` only (overlay, *Dedupe per OS*). |
| 148. 1427:46048 missing:1427:46058 (Share to has no 「Shorts」; also 1449:11587, 1423:38807) | 1427:46048 | DRA262611P0422: Same OS, open (Assigned): 「Share to」 has no Shorts button although YouTube is installed (Cinematic Reel Creator result page, 16.9.0). The same share row on the same result page; kept in `dedupe.txt` only (overlay rule 7). |
| 168 (builder's note only) | 1423:38741 | A 「Retry」 button for about 5 s while the photos were still uploading, seen during the S1 capture run: the same as the open DRA262612P0093 (Retry shows for about 1 s, same OS, 17.0.0), so not raised; it also has no screenshot or log line. The finding's reviewer reading (thumbnail and text column) is in ISS-RC-17. |

## Reconciliation against the report

Source: `design/ebug-findings.md` of run 2026-12-07-design, 172 ticked findings.

| Step | Count |
|---|---|
| Ticked findings | 172 |
| Merged into 27 entries (one problem or one style each) | 166 findings |
| Left off: same-OS open tickets (DRA262612P0083, DRA262612P0090, DRA262612P0081, DRA262611P0422, DRA262611P0410) | 6 |
| Entries drafted | **27** |

| Finding | Entry |
|---|---|
| 1 | 1 — ISS-RC-01 |
| 2 | 1 — ISS-RC-01 |
| 3 | 1 — ISS-RC-01 |
| 4 | 3 — ISS-RC-03 |
| 5 | 4 — ISS-RC-04 |
| 6 | not raised (DRA262612P0083) |
| 7 | 2 — ISS-RC-02 |
| 8 | 5 — ISS-RC-05 |
| 9 | 5 — ISS-RC-05 |
| 10 | 6 — ISS-RC-06 |
| 11 | 5 — ISS-RC-05 |
| 12 | 7 — ISS-RC-07 |
| 13 | not raised (DRA262612P0090) |
| 14 | 5 — ISS-RC-05 |
| 15 | 5 — ISS-RC-05 |
| 16 | 5 — ISS-RC-05 |
| 17 | 5 — ISS-RC-05 |
| 18 | 5 — ISS-RC-05 |
| 19 | 5 — ISS-RC-05 |
| 20 | 5 — ISS-RC-05 |
| 21 | 5 — ISS-RC-05 |
| 22 | 5 — ISS-RC-05 |
| 23 | 5 — ISS-RC-05 |
| 24 | 2 — ISS-RC-02 |
| 25 | 11 — ISS-RC-11 |
| 26 | not raised (DRA262612P0083) |
| 27 | 8 — ISS-RC-08 |
| 28 | 8 — ISS-RC-08 |
| 29 | 8 — ISS-RC-08 |
| 30 | 8 — ISS-RC-08 |
| 31 | 8 — ISS-RC-08 |
| 32 | 8 — ISS-RC-08 |
| 33 | 8 — ISS-RC-08 |
| 34 | 8 — ISS-RC-08 |
| 35 | 8 — ISS-RC-08 |
| 36 | 8 — ISS-RC-08 |
| 37 | 3 — ISS-RC-03 |
| 38 | 3 — ISS-RC-03 |
| 39 | 11 — ISS-RC-11 |
| 40 | 8 — ISS-RC-08 |
| 41 | 8 — ISS-RC-08 |
| 42 | 8 — ISS-RC-08 |
| 43 | 5 — ISS-RC-05 |
| 44 | 5 — ISS-RC-05 |
| 45 | 5 — ISS-RC-05 |
| 46 | 5 — ISS-RC-05 |
| 47 | 5 — ISS-RC-05 |
| 48 | 5 — ISS-RC-05 |
| 49 | 5 — ISS-RC-05 |
| 50 | 5 — ISS-RC-05 |
| 51 | 5 — ISS-RC-05 |
| 52 | 5 — ISS-RC-05 |
| 53 | 5 — ISS-RC-05 |
| 54 | 10 — ISS-RC-10 |
| 55 | 10 — ISS-RC-10 |
| 56 | 8 — ISS-RC-08 |
| 57 | 8 — ISS-RC-08 |
| 58 | 8 — ISS-RC-08 |
| 59 | 8 — ISS-RC-08 |
| 60 | 8 — ISS-RC-08 |
| 61 | 8 — ISS-RC-08 |
| 62 | 11 — ISS-RC-11 |
| 63 | 5 — ISS-RC-05 |
| 64 | 5 — ISS-RC-05 |
| 65 | 5 — ISS-RC-05 |
| 66 | 5 — ISS-RC-05 |
| 67 | 5 — ISS-RC-05 |
| 68 | 5 — ISS-RC-05 |
| 69 | 5 — ISS-RC-05 |
| 70 | 5 — ISS-RC-05 |
| 71 | 5 — ISS-RC-05 |
| 72 | 5 — ISS-RC-05 |
| 73 | 5 — ISS-RC-05 |
| 74 | 5 — ISS-RC-05 |
| 75 | 5 — ISS-RC-05 |
| 76 | 5 — ISS-RC-05 |
| 77 | 5 — ISS-RC-05 |
| 78 | 9 — ISS-RC-09 |
| 79 | 9 — ISS-RC-09 |
| 80 | 9 — ISS-RC-09 |
| 81 | 2 — ISS-RC-02 |
| 82 | 2 — ISS-RC-02 |
| 83 | 10 — ISS-RC-10 |
| 84 | 5 — ISS-RC-05 |
| 85 | 5 — ISS-RC-05 |
| 86 | 8 — ISS-RC-08 |
| 87 | 8 — ISS-RC-08 |
| 88 | 8 — ISS-RC-08 |
| 89 | 8 — ISS-RC-08 |
| 90 | 8 — ISS-RC-08 |
| 91 | 8 — ISS-RC-08 |
| 92 | 8 — ISS-RC-08 |
| 93 | 8 — ISS-RC-08 |
| 94 | 8 — ISS-RC-08 |
| 95 | 8 — ISS-RC-08 |
| 96 | 8 — ISS-RC-08 |
| 97 | 8 — ISS-RC-08 |
| 98 | 8 — ISS-RC-08 |
| 99 | 8 — ISS-RC-08 |
| 100 | 5 — ISS-RC-05 |
| 101 | 5 — ISS-RC-05 |
| 102 | 5 — ISS-RC-05 |
| 103 | 8 — ISS-RC-08 |
| 104 | 9 — ISS-RC-09 |
| 105 | 9 — ISS-RC-09 |
| 106 | 2 — ISS-RC-02 |
| 107 | 2 — ISS-RC-02 |
| 108 | 10 — ISS-RC-10 |
| 109 | 8 — ISS-RC-08 |
| 110 | 8 — ISS-RC-08 |
| 111 | 8 — ISS-RC-08 |
| 112 | 8 — ISS-RC-08 |
| 113 | 8 — ISS-RC-08 |
| 114 | 8 — ISS-RC-08 |
| 115 | 5 — ISS-RC-05 |
| 116 | 5 — ISS-RC-05 |
| 117 | 5 — ISS-RC-05 |
| 118 | 8 — ISS-RC-08 |
| 119 | 8 — ISS-RC-08 |
| 120 | 8 — ISS-RC-08 |
| 121 | 5 — ISS-RC-05 |
| 122 | 5 — ISS-RC-05 |
| 123 | 8 — ISS-RC-08 |
| 124 | 5 — ISS-RC-05 |
| 125 | 5 — ISS-RC-05 |
| 126 | 5 — ISS-RC-05 |
| 127 | 8 — ISS-RC-08 |
| 128 | 8 — ISS-RC-08 |
| 129 | 8 — ISS-RC-08 |
| 130 | 10 — ISS-RC-10 |
| 131 | 8 — ISS-RC-08 |
| 132 | 8 — ISS-RC-08 |
| 133 | 12 — ISS-RC-12 |
| 134 | 12 — ISS-RC-12 |
| 135 | 12 — ISS-RC-12 |
| 136 | 12 — ISS-RC-12 |
| 137 | 12 — ISS-RC-12 |
| 138 | 12 — ISS-RC-12 |
| 139 | 13 — ISS-RC-13 |
| 140 | 27 — ISS-RC-27 |
| 141 | 17 — ISS-RC-17 |
| 142 | 17 — ISS-RC-17 |
| 143 | not raised (DRA262612P0081) |
| 144 | 18 — ISS-RC-18 |
| 145 | 19 — ISS-RC-19 |
| 146 | 19 — ISS-RC-19 |
| 147 | 19 — ISS-RC-19 |
| 148 | not raised (DRA262611P0422) |
| 149 | 20 — ISS-RC-20 |
| 150 | 20 — ISS-RC-20 |
| 151 | 20 — ISS-RC-20 |
| 152 | 20 — ISS-RC-20 |
| 153 | 21 — ISS-RC-21 |
| 154 | 22 — ISS-RC-22 |
| 155 | 23 — ISS-RC-23 |
| 156 | 24 — ISS-RC-24 |
| 157 | 25 — ISS-RC-25 |
| 158 | 26 — ISS-RC-26 |
| 159 | 26 — ISS-RC-26 |
| 160 | 26 — ISS-RC-26 |
| 161 | 26 — ISS-RC-26 |
| 162 | 25 — ISS-RC-25 |
| 163 | 23 — ISS-RC-23 |
| 164 | 12 — ISS-RC-12 |
| 165 | 12 — ISS-RC-12 |
| 166 | 14 — ISS-RC-14 |
| 167 | 13 — ISS-RC-13 |
| 168 | 17 — ISS-RC-17 |
| 169 | 13 — ISS-RC-13 |
| 170 | 15 — ISS-RC-15 |
| 171 | 16 — ISS-RC-16 |
| 172 | not raised (DRA262611P0410) |

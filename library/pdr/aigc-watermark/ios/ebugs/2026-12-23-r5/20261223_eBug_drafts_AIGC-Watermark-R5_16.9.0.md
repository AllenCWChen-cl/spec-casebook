# AIGC Watermark (iOS) — eBug drafts, round R5 (full run, table v11), PDR-I 16.9.0 build 190163

**Source:** pdr-spec-agent-v2 run `library/pdr/aigc-watermark/ios/runs/2026-12-21-r5-full/` — round R5 of draft `drafts/20261221-200000` (approved v11 table, 228 rows, C2PA metadata), 2026-12-21 → 2026-12-23 (UTC+8) on QADM_iPhone_17_Air (iPhone Air, iOS 26.2.1), build 16.9.0 (190163), TR261217-0035, no CyberLink account signed in. Tally: 172 Pass, 24 Fail (1 defect, 23 question), 32 Blocked (16 question, 11 test-data, 5 observability). See `runs/2026-12-21-r5-full/report.md`.

**Status:** drafts only, nothing filed. Filing waits for the reviewer's decisions, the account and the TR (TR261217-0035 is the build's TR, to confirm). Still unfiled from earlier batches: R3's ISS-AWA-40 and ISS-AWA-41, R4's ISS-AWA-47, ISS-AWA-48 and ISS-AWA-49.

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay. Dedupe on the iOS pool only (「PowerDirector Mobile for iOS」); Android tickets never make an iOS finding a duplicate.

**What is drafted:** 4 entries, none about the C2PA checks themselves. Two are closed iOS tickets whose behaviour is seen again (DRI261864-0023, DRI241636-0021), drafted as new cards that name them. The run's only defect row, TC-219, is DRI261900P0007 (`dedupe.txt`).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-AWA-58 — Text to Speech quotes 1 credit and charges 2  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** O-8, O-25 (TC-064)  ·  **Reproduce:** 2/5 openings looked at (2026-12-22 10:44; 2026-12-23 09:03)  ·  **Verified on:** 16.9.0.190163

> **QA note — not pasted into eBug.** Text 「Hello there, this is one short voice test.」 (42 characters; 41 on 12-22), voice Sophie. On 12-23 the app was closed and started at 09:00:50 and the first opening of Text to Speech read ◆ 1 / 「1 credit = 1,000 characters」 for the 5 s it was watched; Generate took 2 (pill 11388 → 11386, `total_credit` 2). The next opening in the same session read ◆ 2 / 「2 credits for every 1,000 characters or less」. On 12-22 the same (11762 → 11760, ledger −2) with the app running since 10:34. The first opening after the 11:35 relaunch on 12-22 read ◆ 2, so a relaunch does not always bring it. **Same symptom as DRI261864-0023 (Close, fixed in 16.6.0.186680: the label was updated before the preset had loaded)**, so this is a new card naming it. The price list was requested as the page opened and answered 1 s later; that the page is not refreshed afterwards is an inference, not in the draft. O-11 (AI Art's greyed button reading ◆ 2 before a photo, ◆ 6 after) may have a like cause; not shown, not drafted.

**Short Description:**

```
PDR-I 16.9.0 - [AIAgent] Text to Speech: The button shows 1 credit but 2 are charged on the first opening
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「New Project」
3. Select a video
4. Tap 「Next」
5. Tap 「Audio」
6. Tap 「Text to Speech」
7. Type 「Hello there, this is one short voice test.」
8. Tap the ✓ button
9. Read the price on the button
10. Tap 「Generate voice for 1」
11. Check the credit balance

Result:
The button shows 1 (「1 credit = 1,000 characters」) but 2 credits are taken; opened again, it shows 2.
摘要：按鈕顯示 1 點，實際扣 2 點；重新開啟頁面後才顯示 2 點。
{16.9.0_awa58_price_1.jpg} {16.9.0_awa58_price_2_reopened.jpg} {16.9.0_awa58_log.txt}

Expect Result:
The button and its hint show the 2 credits that Generate takes, on every opening.
摘要：每次開啟時，按鈕與說明都應顯示實際扣除的 2 點。

Note:
Device: iPhone Air / iOS 26.2.1
Basis: In-product — the same page shows 2 when opened again, and the log sends total_credit 2. Seen on 2 of 5 openings. Same symptom as DRI261864-0023 (closed, fixed in 16.6.0.186680).
Spec Link: Remove AIGC Watermark PM spec, scope board (Text to Speech is among the feature's tools) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/01_ISS-AWA-58/`

---

## 2. ISS-AWA-59 — ✕ on the AI Anime Video task list closes the tool instead of returning to the style page  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-15 (TC-220, TC-226)  ·  **Reproduce:** 3/3 (main clip 14:14, overlay clip 14:42 and 14:43 on 2026-12-22)  ·  **Verified on:** 16.9.0.190163

> **QA note — not pasted into eBug.** The history icon pressed right after the style page opens shows the task list with ✕; ✕ goes to the editor, with nothing selected. When the history icon of the price sheet has been opened first, the same list has ‹ and home, and ‹ returns to the style page (TC-224-08 / -09). **DRI241636-0021 (Close, fixed in 14.4.0.163804) is the same behaviour**, with Expect 「Should return to AI Anime Video's select style page」: this is a new card naming it. Not the way out of the style page itself (‹ to the tips sheet, TC-221 / TC-226: a table question).

**Short Description:**

```
PDR-I 16.9.0 - [AIAgent] AI Anime Video: Closing the task list leaves the tool instead of returning to the style page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「New Project」
3. Select a video
4. Tap 「Next」
5. Tap the video on the timeline
6. Tap 「Effects」
7. Tap 「AI Anime Video」
8. Tap 「Continue」
9. Tap the history icon at the top right
10. Tap ✕

Result:
The editor shows with nothing selected; AI Anime Video is closed.
摘要：點 ✕ 後直接回到編輯頁，AI Anime Video 整個被關閉。
{16.9.0_awa59_list_with_x.jpg} {16.9.0_awa59_back_in_editor.jpg} {16.9.0_awa59_list_with_back.jpg}

Expect Result:
✕ returns to the AI Anime Video style page.
摘要：應回到 AI Anime Video 的風格選擇頁。

Note:
Device: iPhone Air / iOS 26.2.1
Basis: In-product — the same list with a back arrow returns to the style page. Same behaviour as DRI241636-0021 (closed, fixed in 14.4.0.163804).
Spec Link: Remove AIGC Watermark PM spec, scope board (AI Anime Video is among the feature's tools) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/02_ISS-AWA-59/`

---

## 3. ISS-AWA-60 — The None button of AI Sketch is disabled after its info page is closed, though a style is applied  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-17, O-23 (TC-264, TC-304)  ·  **Reproduce:** 4/4 (AI Magic 2/2, editor photo 1/1, overlay photo 1/1)  ·  **Verified on:** 16.9.0.190163

> **QA note — not pasted into eBug.** AI Style Transfer panel, tab AI Sketch, a style applied (Graffiti, Sweet). ⓘ 「Create AI Sketch Photo」 › ✕: ⌀ turns grey (`enabled=false`), a tap on it does nothing, the style stays on the photo. Changing tab does not bring it back; picking another style does. The two paired frames are the editor entry, the third the AI Magic entry. R4's O-16 saw the grey ⌀ once without its trigger. Only the AI Sketch tab was tried.

**Short Description:**

```
PDR-I 16.9.0 - [AIAgent] AI Sketch: The None button is disabled after closing the info page while a style is applied
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap 「AI Sketch」
4. Tap 「Try it now」
5. Tap 「Continue」
6. Select a photo of a person
7. Tap 「Next」
8. Tap the 「Graffiti」 style
9. Wait until the style is applied
10. Tap ⓘ beside 「AI Sketch」
11. Tap ✕
12. Tap the None button

Result:
The None button is grey and does nothing, although the style is still on the photo.
摘要：關閉說明頁後「無」按鈕變灰且無反應，但風格仍套用在照片上。
{16.9.0_awa60_none_active.jpg} {16.9.0_awa60_none_grey.jpg} {16.9.0_awa60_tap_does_nothing.jpg}

Expect Result:
The None button stays active while a style is applied, and removes it.
摘要：套用風格時「無」按鈕應可點，點後移除風格。

Note:
Device: iPhone Air / iOS 26.2.1
Basis: In-product — the button is active before the info page is opened, and again after another style is picked.
Spec Link: Remove AIGC Watermark PM spec, scope board (AI Sketch is among the feature's tools) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/03_ISS-AWA-60/`

---

## 4. ISS-AWA-61 — Tapping a tag cuts its word out of another tag in the song description  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-28 (TC-309)  ·  **Reproduce:** 4/4 entries (AI Magic tab, Global › Audio, Global › AI Magic, Audio › Music)  ·  **Verified on:** 16.9.0.190163

> **QA note — not pasted into eBug.** With 「Tech House」 in the description, 「House」 already shows as selected; tapping it leaves 「Tech」. The same with 「Sexy Drill」 and the Mood tag 「Sexy」: 「Drill」 is left and the separator is lost (「Tech, House Drill」). So the prompt sent is not what was picked. PM rule on the music spec's form board: 「大小寫有分，要 whole match 才會 select, unselect, append, delete」. **To confirm by the reviewer:** 「whole match」 is read here as the whole tag; read as a whole word, 「House」 inside 「Tech House」 could count as a match. That board came to QA with the Android tickets of AI Music Generator; no iOS spec set of it is in the library. Android has the same finding filed as DRA262612P0257 (other OS, not a duplicate).

**Short Description:**

```
PDR-I 16.9.0 - [AIAgent] AI Music Generator: Tapping tag 「House」 cuts it out of 「Tech House」 in the description
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap 「AI Music Generator」
4. Tap 「Try it now」
5. Type 「Tech House」 in the text box
6. Tap 「Genre」
7. Scroll to 「House」
8. Tap 「House」
9. Check the text box

Result:
「House」 already shows as selected, and tapping it changes the text 「Tech House」 to 「Tech」.
摘要：「House」未點就已顯示選取，點下後「Tech House」變成「Tech」。
{16.9.0_awa61_house_shown_selected.jpg} {16.9.0_awa61_only_tech_left.jpg}

Expect Result:
Only a whole match selects a tag: 「House」 is added after 「Tech House」, which stays whole.
摘要：須 whole match 才算選取；「House」應加在「Tech House」之後，原標籤不變。

Note:
Device: iPhone Air / iOS 26.2.1
Spec Link: Music Generator PM spec, form board (Tag Append rule: 「要 whole match 才會 select, unselect, append, delete」) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/04_ISS-AWA-61/`

---

## Already filed (same OS, in dedupe.txt)

| Item | Ticket | Status | Why not drafted |
|---|---|---|---|
| TC-219 (Fail defect), O-20, O-14 (second charge) | DRI261900P0007 | Assigned | The 40 credits are charged at 「Generate for」, before the clip is confirmed. The refund came about 3 h 12 min later; the ticket's point stands. |
| O-14 (Select Media cannot be left) | DRI261886-0063 | NewCreated | The media picker has no way back. |
| TC-117, TC-118, TC-310, TC-316, TC-322 (Fail question) | DRI261900P0004 | NAB | Ruling: songs are not signed by the app (KF-027). Table change. |

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| O-11 | AI Art's greyed button reads ◆ 2 before a photo is imported, ◆ 6 after | **User's decision.** Seen on 1 of 2 openings looked at (R4's showed ◆ 6); the button cannot be pressed at ◆ 2 and the charge, 6, is the price shown when it can. |
| O-14 (the clip is no longer held after Retry) | The trim page is replaced by an empty Select Media | Seen once; the charge and the dead end are the two tickets above. |
| O-10 | ‹ on Text to Image from 「You might also like」 goes to Home | R4's unfiled ISS-AWA-49, seen again on 190163; not redrafted. |
| O-21 | The word 「a」 in a title is refused | R3's unfiled ISS-AWA-40; not redrafted. |
| O-22, O-27 | Extract Audio replaced a clip on music track 1 | Seen once, not reproduced: its starting state did not come up again. Watch. |
| TC-156, 163, 167, 172, 192, 197, 221, 226, 233, 260, 261, 265, 266, 271, 276, 286, 324, 334 | The app differs from the row's wording, not from a spec | Table questions (report › Table questions). |
| TC-168 – 171, 173 – 176, 193 – 196, 198 – 201 | Blocked with TC-167, 172, 192, 197 | Same table questions. |
| TC-044, 052, 078 | Instagram not signed in | Test data. |
| TC-090, 093, 099, 101, 102, 103, 109, 111 | Model or template not offered by this build | Test data. |
| TC-121 – 125 | Timeline tool assets | Observability. |

## Reconciliation against the report

228 rows: 172 Pass, 24 Fail (1 defect, 23 question), 32 Blocked; observations O-1 – O-30. 4 entries; every other failure is cited, ruled or listed as a table question above.

### Row-by-row map

| Item | Result | Became |
|---|---|---|
| O-8, O-25 (TC-064 Pass) | observation | ISS-AWA-58 |
| O-15 (TC-220, TC-226) | observation | ISS-AWA-59 |
| O-17, O-23 (TC-264, TC-304) | observation | ISS-AWA-60 |
| O-28 (TC-309 Pass) | observation | ISS-AWA-61 |
| TC-219, O-20 | Fail (defect) | DRI261900P0007 |
| O-14 | observation | DRI261900P0007, DRI261886-0063 |
| TC-117, 118, 310, 316, 322 | Fail (question) | DRI261900P0004 (table change) |
| the other 18 Fail (question) and 16 Blocked (question) rows | Fail, Blocked | table question |
| 11 Blocked test-data, 5 Blocked observability | Blocked | not raised |
| O-10, O-21 | observation | earlier unfiled drafts |
| O-11, O-22, O-27 | observation | not raised (above) |
| the other observations | observation | knowledge, table, tooling or environment (report › Observations) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4 |
| PM | — |

### Filing order

| Order | Entry |
|---|---|
| 1 | **1** ISS-AWA-58 |
| 2 | **2** ISS-AWA-59 |
| 3 | **3** ISS-AWA-60 |
| 4 | **4** ISS-AWA-61 |

# AI Music Generator (Android) — eBug drafts, round R1 (first full run, table v1), PDR-A 17.1.0 build 2612211

**Source:** pdr-spec-agent-v2 run `library/pdr/ai-music-generator/android/runs/2026-12-22-r1-full/` — round R1 of draft `drafts/20261222-104217` (approved v1 table, 243 rows; 216 run, the 27 MUI rows aside; REQ-003), 2026-12-22 13:08 → 18:56 (UTC+8) on Samsung Galaxy A53 SM-A5360 / adb R5CTB22S05Y, Android 15, build 17.1.0 (2612211, TR261221-0046), Stage server, QA test account (Free). Tally: 151 Pass, 41 Fail, 16 Blocked, 8 Inconclusive (see the run's `report.md`).

**Status:** all 21 filed on TR261221-0046 (17.1.0.2612211), 2026-12-23: DRA262612P0254 to DRA262612P0274 (`filed_bugcodes.md`).

**Filed by:** ETHAN_HSU on 2026-12-23. This is the feature's first batch on the Lyria 3 form (Jira PDRA-647 / PDRA-607).

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log excerpt on a failure-related entry, no video). Failed rows that share one cause are one entry.

**What is drafted:** 21 entries, all RD. Rows whose failure rests only on an open question are not drafted (*Not raised*): they are questions for PM through Knowledge Center.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---


## 1. ISS-AMG-01 — The demo page never opens, from any entry  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-001, TC-201, TC-205, TC-209, TC-213 (blocks TC-002 to TC-006, TC-184, TC-186)  ·  **Reproduce:** 8/8  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** One cause, five entries: the AI Magic card, Editor › Audio, Editor › AI Magic, the Music page tab and 「Try it」 in Search Music all start the generator page directly (logcat: AIMusicGeneratorActivity starts, no demo page and no error). On the AI Magic card four openings, three of them after an app-data clear, so 「Don’t show again」 was never ticked. The build holds a flag KEY_IS_SHOWN_DEMO_PAGE_AI_MUSIC but none of the page's strings. The other four entries were tried once each. Q-10 (whether every entry shows it) is settled by the PM arrows, which all lead to the demo page.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: demo page never opens, every entry goes straight to the generator page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Scroll to 「AI Music Generator」
4. Tap the card 「AI Music Generator」
5. Check the page that opens

Result:
The generator page opens directly; the demo page is never shown, from any of the five entries.
摘要：直接開啟生成頁，五個入口都不會出現 demo page。
{17.1.0_amg01_generator_opens.jpg} {17.1.0_amg01_audio_entry.jpg}

Expect Result:
The demo page opens first, on every opening until 「Don’t show again」 is ticked.
摘要：應先開啟 demo page，直到勾選「Don’t show again」為止。
Spec string: 「Now with Google Lyria 3, create studio-quality music in seconds.」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Main flow board (AI Magic card to the demo page) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681
Spec Link: PM, Entry points and demo page board (arrow from the editor's Audio panel to the demo page) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=48-1851
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/01_ISS-AMG-01/`

---

## 2. ISS-AMG-02 — Leaving the generator page opened from AI Magic lands in an empty editor  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-010, TC-187  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** The same with ‹ and with system Back. AI Magic is then reached only through the editor's home icon and the AI Magic tab. No project is left behind in the Project tab. Opened from inside the editor, the Music page or Search Music, ‹ returns to the right page (O-35). Related, open: DRA252509-0087 (the timeline flashes before the feature opens), probably the same editor behind the page, but another symptom. The input is dropped without a question; no spec covers that (Q-18).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: leaving the page opened from AI Magic lands in an empty video editor
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap ‹
5. Check the page that opens

Result:
An empty video editor opens (「Tap to insert media on main track.」) instead of the AI Magic tab.
摘要：返回後進入空白的影片編輯器，而不是 AI Magic 頁。
{17.1.0_amg02_back_lands_in_editor.jpg} {17.1.0_amg02_system_back.jpg}

Expect Result:
‹ and system Back close the page to the AI Magic tab it was opened from.
摘要：‹ 與系統返回鍵都應回到開啟前的 AI Magic 頁。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Main flow board (the generator page opens from the AI Magic tab, ‹ at the top) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/02_ISS-AMG-02/`

---

## 3. ISS-AMG-03 — System Back leaves the page behind an open menu, sheet, dialog or larger view  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-189, TC-190, TC-194, TC-196, TC-199, O-21 (TC-197)  ·  **Reproduce:** 17/17  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** One cause, one card: Back is handled by the page and not by what is open over it. Generator page: the larger text view (2 of 2) and the Vocal Gender / Language menus (3 of 3): the whole page closes and the typed text and settings are lost. My AI Music: the ⋮ sheet, 「Sort By」, 「Permanently Delete」 and the 「An Error Has Occurred」 dialog (3 of 3 each): the page closes to the generator page. With the phone's on-screen Back button too. Only the 「Rename」 dialog behaves (TC-195). Data loss of typed text is why S2.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: system Back closes the whole page instead of the open menu, sheet or dialog
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type a description
5. Turn 「Vocal」 on
6. Tap the 「Language」 field
7. Press the system Back button
8. Check the page

Result:
The menu and the whole page close together; the text and settings are lost. Sheets and dialogs do the same.
摘要：選單與整個頁面一起關閉，輸入內容遺失；其他面板與對話框也相同。
{17.1.0_amg03_language_menu_open.jpg} {17.1.0_amg03_after_back.jpg} {17.1.0_amg03_more_sheet_open.jpg} {17.1.0_amg03_sheet_after_back.jpg}

Expect Result:
Back closes only the open menu, sheet, dialog or larger view; the page and its input stay.
摘要：返回鍵只應關閉目前的選單、面板、對話框或放大檢視，頁面與輸入內容保留。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, AI Music Generator (form states) board (the Language menu and the larger text view open over the page) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
Spec Link: Design, Recent Task (My AI Music) board (the ⋮ sheet and Sort By panel open over My AI Music) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
Basis: In-product — the 「Rename」 dialog of the same page: Back closes only the dialog
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/03_ISS-AMG-03/`

---

## 4. ISS-AMG-04 — Unselecting a tag cuts its word out of another tag  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-028  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** PM rule: matching is on the whole word, and unselecting a tag removes the matching text. 「Drill」 is part of the CMS tag 「Sexy Drill」, and the app also shows 「Drill」 as selected when only 「Sexy Drill」 is in the text. The CMS has other such pairs (「House」 in 「Tech House」). The Mood tag 「Sexy」, never tapped, ends up selected.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: unselecting tag 「Drill」 also breaks 「Sexy Drill」 into 「Sexy」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap 「Genre」
5. Tap 「Drill」
6. Scroll to 「Sexy Drill」
7. Tap 「Sexy Drill」
8. Tap 「Drill」 again
9. Check the text box

Result:
The text 「Drill, Sexy Drill」 becomes 「Sexy」; 「Sexy Drill」 is unselected and the Mood tag 「Sexy」 is selected.
摘要：文字變成「Sexy」，「Sexy Drill」被取消選取，未點過的「Sexy」反而被選取。
{17.1.0_amg04_after.jpg} {17.1.0_amg04_before.jpg} {17.1.0_amg04_mood_sexy.jpg}

Expect Result:
Only 「Drill」 is unselected and removed; 「Sexy Drill」 stays whole in the text and selected.
摘要：只應移除並取消「Drill」，「Sexy Drill」文字與選取狀態保留。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: PM, Generator form, tags, Add Media, languages board (tag matching rules: whole word, case-sensitive) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/04_ISS-AMG-04/`

---

## 5. ISS-AMG-05 — Picked photos are numbered 1 and 2 instead of 01 and 02  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-030  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** PM-only: the Add Media frame has no Design version yet. The number shows top left on each picked photo; the photos on the shots are test pictures that carry a large number of their own. Drop this card if the shared picker's single digits are accepted.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: picked reference photos are numbered 「1」 「2」 instead of 「01」 「02」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the reference image box
5. Tap one photo
6. Tap another photo
7. Check the numbers on the picked photos

Result:
The picked photos are numbered 「1」 and 「2」 in the grid.
摘要：已選照片在格線中的編號為「1」、「2」。
{17.1.0_amg05_picks.jpg}

Expect Result:
The picked photos are numbered 「01」 and 「02」.
摘要：已選照片的編號應為「01」、「02」。
Spec string: 「01」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: PM, Generator form, tags, Add Media, languages board (Add Media with two picked photos) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=60-6130
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/05_ISS-AMG-05/`

---

## 6. ISS-AMG-06 — The shortest song length is 00:30, not 00:10  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-046, TC-061, TC-174 (Q-2)  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** PM board: 「10 sec to 3 min (Model Limitation)」. The upper end, 03:00, is right. The slider's left end reads 00:30 in portrait and landscape, and one song made there is 29 s. 17.0.0 allowed 00:10 (KP-086), so this may be on purpose for Lyria 3: if RD confirms a new limit, the PM board has to change (Q-2).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Estimated song length」 cannot go below 00:30, spec says 10 seconds
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Drag the 「Estimated song length」 slider to its left end
5. Check the value

Result:
The shortest length is 00:30.
摘要：最短長度為 00:30。
{17.1.0_amg06_left_end.jpg}

Expect Result:
The length can be set from 10 seconds to 3 minutes.
摘要：長度應可設定為 10 秒至 3 分鐘。
Spec string: 「10 sec to  3 min (Model Limitation)」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: PM, Generator form, tags, Add Media, languages board (the range of Estimated song length) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/06_ISS-AMG-06/`

---

## 7. ISS-AMG-07 — Songs come out far longer than the length asked for  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-9, O-15, O-18, O-22 (TC-168, TC-090, TC-061)  ·  **Reproduce:** 31/39  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** With 「Estimated song length」 at 00:30, 31 of the 39 songs of the voice rows are longer than 00:33, up to 01:22 (TC-090, Korean), and one instrumental song is 02:24, nearly five times the setting. The label says 「Estimated」 and no spec gives a tolerance, so a few seconds are not the point. Songs set to 01:30 are mostly 01:22 to 01:29. Reproduce counts those 39 sung songs. Likely the server or the model; the price does not depend on the length.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: a song set to 00:30 comes out up to 02:24 long
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「A calm solo piano piece about a quiet snowy morning」
5. Drag the 「Estimated song length」 slider to 00:30
6. Drag the 「Number of song」 slider to 1
7. Tap 「Generate Song」
8. Wait for the song
9. Check its length in My AI Music

Result:
The song is 02:24 long although 00:30 was set; most sung songs set to 00:30 are 00:35 to 01:22.
摘要：設定 00:30，產出的歌曲卻長達 02:24；多數人聲歌曲為 00:35 至 01:22。
{17.1.0_amg07_song_0224.jpg} {17.1.0_amg07_form_0030.jpg}

Expect Result:
The song's length is close to the length set.
摘要：歌曲長度應接近設定的長度。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, AI Music Generator (form states) board (the setting Estimated song length) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/07_ISS-AMG-07/`

---

## 8. ISS-AMG-08 — One task returned the same song twice and charged both  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-062  ·  **Reproduce:** 1/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** First try, six songs at 03:00: songs 2 and 4 are byte-identical files, both charged 5 credits; song 1 failed (server error) and its 5 credits came back at once. The second try with the same form gave six different songs, so it is intermittent. The two songs were compared by file size and md5 on the computer.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: one task returns the same song twice and charges both
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「A short instrumental acoustic guitar piece, warm and relaxing.」
5. Drag the 「Estimated song length」 slider to 03:00
6. Drag the 「Number of song」 slider to 6
7. Tap 「Generate Song」
8. Wait for the songs
9. Compare the songs in My AI Music

Result:
Songs 2 and 4 of the task are the very same recording (02:27), and both are charged 5 credits.
摘要：同一次生成的第 2 首與第 4 首是完全相同的錄音，且都扣 5 點。
{17.1.0_amg08_songs_2_and_4.jpg} {17.1.0_amg08_ledger.jpg} {17.1.0_amg08_log.txt}

Expect Result:
Each song of a task is a different song.
摘要：同一次生成的每首歌應各不相同。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Main flow board (a finished task with its numbered songs) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/08_ISS-AMG-08/`

---

## 9. ISS-AMG-09 — Generate Song does nothing and says nothing while offline  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-064 (Q-17)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** Two taps 20 s apart in airplane mode: no dialog, toast or banner in the screenshots or the recording; logcat shows only the unknown host. Nothing is charged and the inputs stay. No frame draws an offline message (Q-17): its wording is for PM, but a tap with no reaction at all is wrong whichever message is chosen.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Generate Song」 does nothing and shows no message while offline
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type a description
5. Turn airplane mode on
6. Tap 「Generate Song」
7. Wait 10 seconds
8. Check the page

Result:
Nothing happens after the tap: no dialog, toast or banner says that the network is missing.
摘要：點擊後沒有任何反應，也沒有網路連線提示。
{17.1.0_amg09_after_tap_offline.jpg} {17.1.0_amg09_log.txt}

Expect Result:
A message tells the user that there is no network connection.
摘要：應顯示訊息告知使用者沒有網路連線。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Main flow board (Generate Song on the generator page; no frame draws the offline state) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681
Basis: In-product — AI Video Enhance shows a no-network toast
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/09_ISS-AMG-09/`

---

## 10. ISS-AMG-10 — A song that fails because the network is lost is not refunded  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-065  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** Airplane mode was turned on 3 s after Generate and off again after a minute. The task ends as 「Dec 22 - Failed」. The -5 of 14:33 has no matching return: read again at 14:45, 14:48, 16:27 and 18:52, over four hours later. Every returned line of the day belongs to another failed song (14:28, 14:38, 17:02, 17:04), each returned within about 30 s. Refunds can come hours late (KP-174), so read the ledger once more before filing. A song whose app was only closed was recovered (TC-055).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: song failed by a network loss is not refunded
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type a description
5. Drag the 「Number of song」 slider to 1
6. Tap 「Generate Song」
7. Turn airplane mode on within 5 seconds
8. Wait 1 minute
9. Turn airplane mode off
10. Open My AI Music
11. Open Credit Details from the credit page
12. Check for a returned line

Result:
The song is shown as failed, but its 5 credits are still not returned more than four hours later.
摘要：歌曲顯示失敗，但超過四小時後 5 點仍未退還。
{17.1.0_amg10_ledger.jpg} {17.1.0_amg10_failed_song.jpg} {17.1.0_amg10_log.txt}

Expect Result:
The credits of a failed song are returned.
摘要：生成失敗的歌曲應退還點數。
Spec string: 「The credits have been refunded.」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Error board (a failed song and its text, the credits have been refunded) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2971-6602
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/10_ISS-AMG-10/`

---

## 11. ISS-AMG-11 — A refused request says 「Server error. Try again」 instead of 「Try Different Content」  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-163 (blocks TC-197, TC-180)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** The refusal is inferred: the same request failed 2 of 2 (credits returned after 9 and 11 s) while the 14 songs before it in the segment all finished. The reason is not in logcat. The credits were returned both times. The refused text and images promised by RD (TC-161, TC-164 to TC-166) were not available, so only the copyrighted-song case was seen.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: refused content shows 「Server error. Try again」, not 「Try Different Content」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Type 「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」
5. Turn 「Vocal」 on
6. Drag the 「Number of song」 slider to 1
7. Tap 「Generate Song」
8. Wait until the task fails
9. Tap 「View Details」

Result:
The dialog reads 「An Error Has Occurred / Server error. Try again to proceed.」, though every try is refused.
摘要：顯示伺服器錯誤並要求重試，但每次重試都會被拒絕。
{17.1.0_amg11_dialog.jpg} {17.1.0_amg11_log.txt}

Expect Result:
The dialog 「Try Different Content」 tells the user to change the prompt or the reference image.
摘要：應顯示「Try Different Content」，請使用者修改提示詞或參考圖。
Spec string: 「We couldn't generate your music as your content may violate our Terms of Service. The credits have been refunded. Revise your prompt or use a different reference image and then try again.」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Error board (the dialog Try Different Content) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2971-6602
Spec Link: PM, My AI Music, moderation error, timeline board (copyrighted songs are a moderation error) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/11_ISS-AMG-11/`

---

## 12. ISS-AMG-12 — My AI Music is empty after the app data is cleared, though tasks are 「stored on the cloud」  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-137, O-1  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** Same account before and after (24,056 credits both times), 25 s wait and a second opening each time. The sign-in dialog itself says 「Your credits and cloud AI tasks are now stored under this account.」. Seen after the clear in the first segment (a 17.0.0 task was lost) and after the one in the last segment (some 60 tasks were lost). The song files in the phone's Music folder stay. Not tried: a second phone with the same account.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「My AI Music」 is empty after clearing app data and signing in again
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Generate a song in AI Music Generator
3. Clear the app data in the phone's Settings
4. Launch the APP
5. Sign in to the same account
6. Tap 「AI Magic」
7. Tap the card 「AI Music Generator」
8. Tap the history icon
9. Check the 「Generated」 tab

Result:
「Generated」 shows 「No Generated Music」; none of the account's earlier songs come back.
摘要：「Generated」顯示沒有音樂，帳號先前生成的歌曲都沒有回來。
{17.1.0_amg12_after_sign_in.jpg} {17.1.0_amg12_before.jpg}

Expect Result:
The songs of the last year are listed again after signing in to the same account.
摘要：重新登入同一帳號後，一年內的歌曲應再次列出。
Spec string: 「Tasks are stored on the cloud for 1 Year.」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Recent Task (My AI Music) board (the notice that tasks are stored on the cloud for 1 year) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/12_ISS-AMG-12/`

---

## 13. ISS-AMG-13 — 「Report」 is missing from the ⋮ menu of a song  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-126, TC-140, TC-179 (blocks TC-134)  ·  **Reproduce:** 4/4  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** On 「Generated」 and 「Favorite」, portrait and landscape, songs of several tasks: only 「Share」, 「Rename」 and 「Delete」. Dragging the sheet up shows nothing more. 17.0.0 did have 「Report」 there (KP-087). Q-15 (what it opens) could not be reached.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Report」 is missing from the ⋮ menu of a song in My AI Music
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap ⋮ on a song
6. Check the menu

Result:
The menu has only 「Share」, 「Rename」 and 「Delete」.
摘要：選單只有「Share」、「Rename」與「Delete」。
{17.1.0_amg13_menu.jpg}

Expect Result:
The menu has 「Share」, 「Rename」, 「Delete」 and 「Report」.
摘要：選單應有「Share」、「Rename」、「Delete」與「Report」。
Spec string: 「Report」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Recent Task (My AI Music) board (the ⋮ menu with four entries) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/13_ISS-AMG-13/`

---

## 14. ISS-AMG-14 — A renamed song is still shared and added to the timeline under its old name  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-24, O-34 (TC-127, TC-135)  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** Rename changes only the name in the list; the file keeps the old one. Shared: 「Project 01」 is offered as 「2. A cheerful ukulele tune about a picnic.mp3」, the same with a 299-character name. Timeline: 「1. Apple」 becomes the clip 「1. A cheerful ukulele tune about a picnic_….m4a」. The PM board draws Rename and Share but does not say that the file follows the name.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: renamed song is shared and added to the timeline under its old name
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap ⋮ on a song
6. Tap 「Rename」
7. Type 「Project 01」
8. Tap 「OK」
9. Tap ⋮ on the same song
10. Tap 「Share」
11. Check the file name

Result:
The share sheet offers the file under the song's old name; the timeline clip also keeps the old name.
摘要：分享的檔案與時間軸片段仍使用改名前的名稱。
{17.1.0_amg14_share_old_name.jpg} {17.1.0_amg14_renamed_in_list.jpg}

Expect Result:
The shared file and the timeline clip carry the new name.
摘要：分享的檔案與時間軸片段應使用新名稱。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: PM, My AI Music, moderation error, timeline board (the menu entry Rename and its dialog) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=60-29178
Spec Link: PM, My AI Music, moderation error, timeline board (the menu entry Share) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=60-28813
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/14_ISS-AMG-14/`

---

## 15. ISS-AMG-15 — The delete dialog's text is not the one of the spec  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-132 (also TC-153, TC-183)  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** PM-only: the dialog has no Design frame. The same text shows for one song, for several in Manage and in landscape. RD because the PM board states the text and the app shows another; the app's own wording is also hard to read in English.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「Permanently Delete」 dialog text differs from the spec
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap ⋮ on a song
6. Tap 「Delete」
7. Check the text of the dialog

Result:
The dialog reads 「Songs irretrievable once deleted. Make sure to have saved a copy of them.」
摘要：對話框內文與規格不同。
{17.1.0_amg15_dialog.jpg}

Expect Result:
The dialog shows the text of the spec.
摘要：對話框應顯示規格中的文字。
Spec string: 「You will not be able to retrieve the music once deleted. Please make sure you have saved a copy.」

[AI Recommendation]
Title: Permanently Delete
Body: You will not be able to retrieve the music once deleted. Please make sure you have saved a copy.
Buttons: Cancel / Delete

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: PM, My AI Music, moderation error, timeline board (the dialog Permanently Delete) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=60-29907
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/15_ISS-AMG-15/`

---

## 16. ISS-AMG-16 — 「Manage」 is missing instead of dimmed when My AI Music is empty  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-120, TC-138  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** On the empty 「Generated」 and the empty 「Favorite」 tab, portrait and landscape; not in the page source either. The Design draws it dimmed on both empty states.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「Manage」 is missing, not dimmed, when My AI Music is empty
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Favorite」 with no favorite song
6. Check the top right of the page

Result:
There is no 「Manage」 on the empty 「Generated」 and 「Favorite」 tabs.
摘要：空的「Generated」與「Favorite」分頁都沒有「Manage」。
{17.1.0_amg16_generated_empty.jpg} {17.1.0_amg16_favorite_empty.jpg}

Expect Result:
「Manage」 is shown dimmed next to the storage notice.
摘要：「Manage」應以灰色停用狀態顯示在說明文字旁。
Spec string: 「Manage」

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Recent Task (My AI Music) board (the Empty frames of Generated and Favorite) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/16_ISS-AMG-16/`

---

## 17. ISS-AMG-17 — The empty 「Favorite」 tab shows the wrong picture and hint  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-138, TC-178  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** The Design draws a heart on a disc for 「Favorite」 and the headphones only for 「Generated」; the build uses the headphones for both, in portrait and landscape. The hint also lacks the quotation marks around Favorite. The picture was compared at the wrap-up on TC-138's and TC-178's screenshots.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: empty 「Favorite」 tab shows the headphones picture and a hint without quotes
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Favorite」 with no favorite song
6. Check the picture and the hint

Result:
The headphones picture of 「Generated」 is shown, and the hint reads 「Tap the heart to add it to Favorite!」
摘要：顯示「Generated」的耳機圖，且提示文字缺少引號。
{17.1.0_amg17_favorite_empty.jpg}

Expect Result:
The heart picture is shown, and the hint has quotation marks around Favorite.
摘要：應顯示愛心圖示，提示文字的 Favorite 應加引號。
Spec string: 「Tap the heart to add it to "Favorite"!」

[AI Recommendation]
Title: No favorite music yet.
Body: Tap the heart to add it to "Favorite"!

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Recent Task (My AI Music) board (the Empty frame of Favorite) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/17_ISS-AMG-17/`

---

## 18. ISS-AMG-18 — 「Copy & Generate」 stays active in 「Manage」 and leaves it  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-148  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** A tap on it while songs are being selected drops the selection and opens the generator page. The play buttons also keep their normal look, although they no longer play (a tap ticks the song); the Design dims them.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Copy & Generate」 stays active in 「Manage」 and leaves the selection
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Manage」
6. Tap 「Copy & Generate」 on a task
7. Check the page

Result:
「Copy & Generate」 stays on every task and opens the generator page; play is not dimmed either.
摘要：選取狀態下「Copy & Generate」仍可點並跳到生成頁，播放鍵也未變暗。
{17.1.0_amg18_manage.jpg} {17.1.0_amg18_after_tap.jpg}

Expect Result:
While songs are being selected, 「Copy & Generate」 is hidden and the play buttons are dimmed.
摘要：選取歌曲時應隱藏「Copy & Generate」，播放鍵變暗。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Recent Task (My AI Music) board (the unselect frame of Generated) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/18_ISS-AMG-18/`

---

## 19. ISS-AMG-19 — The sort icon disappears in 「Manage」 instead of being dimmed  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-154  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** On 「Favorite」 only. Drawn dimmed in all three selecting frames of the Design. Its own card because the fix is not the one of 「Copy & Generate」.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: sort icon of 「Favorite」 disappears in 「Manage」 instead of being dimmed
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Tap the history icon
5. Tap 「Favorite」
6. Tap 「Manage」
7. Check the right end of the tabs

Result:
The sort icon is gone.
摘要：排序圖示消失。
{17.1.0_amg19_manage.jpg} {17.1.0_amg19_before.jpg}

Expect Result:
The sort icon stays in place, dimmed.
摘要：排序圖示應保留並呈現灰色停用狀態。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Recent Task (My AI Music) board (the unselect frame of Favorite) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/19_ISS-AMG-19/`

---

## 20. ISS-AMG-20 — In landscape each tag box shows only its first tag  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-171  ·  **Reproduce:** 4/4  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** Genre, Mood and Theme alike, on a page turned to landscape and on one opened in landscape. The one chip is stretched and cut off at the right, a swipe moves nothing: 35 of 36 Genre, 25 of 26 Mood and 23 of 24 Theme tags cannot be reached. Turning back to portrait shows them all. The phone was turned with adb (window rotation lock).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: [Landscape] each tag box shows only its first tag, the rest are lost
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap the card 「AI Music Generator」
4. Turn the phone to landscape
5. Tap 「Genre」
6. Swipe the tag row to the left
7. Check the tags

Result:
Only 「Acoustic」 is shown, stretched and cut off; swiping does not show any other tag.
摘要：只顯示「Acoustic」且被拉長截斷，滑動也看不到其他標籤。
{17.1.0_amg20_genre_landscape.jpg} {17.1.0_amg20_theme_landscape.jpg} {17.1.0_amg20_genre_portrait.jpg}

Expect Result:
The tags are one row that scrolls sideways, and every tag can be reached.
摘要：標籤應排成一列並可橫向捲動，所有標籤都可選。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Landscape — AI Music Generator board (the open tag box is one row that scrolls sideways) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2985-54875
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/20_ISS-AMG-20/`

---

## 21. ISS-AMG-21 — The bubble 「Start creating with Lyria 3」 does not close on a tap elsewhere  ·  Class: Functional  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-208 (Q-20)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** On two fresh app data. Taps on an empty spot, the top bar and the 「Personal Library」 heading and a scroll leave it open over 「See All」; a tap on the bubble closes it, and it is not shown again once the page is left. The Design draws the bubble but not how it closes: the comparison is the generator page's own bubble, which closes on the first tap anywhere (TC-066).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] Music (AI Music Generator): bubble 「Start creating with Lyria 3」 stays open on a tap elsewhere
```

**Description:**

```
Repro Steps:
1. Launch the APP after a fresh install
2. Open a project
3. Tap 「Audio」
4. Tap 「Music」
5. Tap an empty spot of the page
6. Check the bubble

Result:
The bubble stays open and covers 「See All」 until the bubble itself is tapped.
摘要：提示泡泡不會關閉，持續遮住「See All」，直到點擊泡泡本身。
{17.1.0_amg21_after_tap.jpg}

Expect Result:
A tap anywhere else on the page closes the bubble.
摘要：點擊頁面其他位置時，泡泡應關閉。

Note:
Device: Samsung SM-A5360 / Android 15
Spec Link: Design, Other new entry board (the bubble at the AI Music Generator tab) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-61700
Basis: In-product — the generator page's bubble 「Your generated music is here!」 closes on a tap elsewhere
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0_images/21_ISS-AMG-21/`

---

## Not raised

| Finding | Why |
|---|---|
| TC-011: a tap on an empty area does not close the keyboard | The spec only says the keyboard can be closed without losing the text (R-016): a question for PM |
| TC-014, TC-027: a text over 5,000 characters is kept with a red limit message, not cut | Q-8: the build warns and disables Generate; the row's 「cut」 is an assumption |
| TC-029: the panel 「Upload up to 10 photos」 shows only after the first pick | The PM board draws the panel only with two photos picked; 「(0/10)」 is the row's own reading |
| TC-037: no ⓘ at the reference images | Q-19: as the Design draws it |
| TC-056: no message when the music is ready | Q-5: no frame draws one |
| TC-143, TC-144: 「Newest」 / 「Oldest」 go by the time of the heart | R-076 does not say which time |
| TC-183: the phone's full-screen keyboard hides the landscape Rename dialog | No landscape frame or spec line covers it |
| TC-185: no search in the landscape Music library | No landscape frame draws the entry |
| O-5, O-6: untranslated texts, a missing gap in Arabic | For the MUI rows (not in this phase) |
| O-10: Credit Details once opened without the current month | One time only, came back on reopening; as KP-070 |
| O-23: which side wins, description or settings | Q-25: the PM asks to record it only |
| O-26: deleting a song also deletes its file in the phone's Music folder | Q-14: whether that file counts as the user's saved copy is open |
| O-27: 「Generated」 opens scrolled to the top favorite | No spec covers the position |
| O-33: total time 00:00 in a project holding only a song | The editor does the same with any other audio file (checked at the wrap-up): not this feature |
| O-36: no credit mark on the entry buttons | PM draws it, the Design does not |

## Reconciliation against the report

216 rows: 151 Pass, 41 Fail, 16 Blocked, 8 Inconclusive. Blocked as defect: 10; Blocked as question: 1; Blocked as test-data: 5; Fail as defect: 32; Fail as question: 9; 38 observations. 21 entries. One case can hold several defects and several cases one, so the numbers differ by design.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | 1. ISS-AMG-01 |
| TC-002 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-003 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-004 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-186 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-005 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-006 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-010 | Fail | defect | 2. ISS-AMG-02 |
| TC-187 | Fail | defect | 2. ISS-AMG-02 |
| TC-011 | Fail | question | not raised |
| TC-014 | Fail | question | not raised |
| TC-189 | Fail | defect | 3. ISS-AMG-03 |
| TC-027 | Fail | question | not raised |
| TC-028 | Fail | defect | 4. ISS-AMG-04 |
| TC-029 | Fail | question | not raised |
| TC-030 | Fail | defect | 5. ISS-AMG-05 |
| TC-037 | Blocked | question | not raised (not run: fixture, account or no such control) |
| TC-190 | Fail | defect | 3. ISS-AMG-03 |
| TC-046 | Fail | defect | 6. ISS-AMG-06 |
| TC-048 | Blocked | test-data | not raised (not run: fixture, account or no such control) |
| TC-056 | Fail | question | not raised |
| TC-061 | Fail | defect | 6. ISS-AMG-06 |
| TC-062 | Fail | defect | 8. ISS-AMG-08 |
| TC-064 | Fail | defect | 9. ISS-AMG-09 |
| TC-065 | Fail | defect | 10. ISS-AMG-10 |
| TC-163 | Fail | defect | 11. ISS-AMG-11 |
| TC-197 | Blocked | defect | blocked by 11. ISS-AMG-11 |
| TC-161 | Blocked | test-data | not raised (not run: fixture, account or no such control) |
| TC-164 | Blocked | test-data | not raised (not run: fixture, account or no such control) |
| TC-165 | Blocked | test-data | not raised (not run: fixture, account or no such control) |
| TC-166 | Blocked | test-data | not raised (not run: fixture, account or no such control) |
| TC-126 | Fail | defect | 13. ISS-AMG-13 |
| TC-194 | Fail | defect | 3. ISS-AMG-03 |
| TC-134 | Blocked | defect | blocked by 13. ISS-AMG-13 |
| TC-132 | Fail | defect | 15. ISS-AMG-15 |
| TC-196 | Fail | defect | 3. ISS-AMG-03 |
| TC-138 | Fail | defect | 16. ISS-AMG-16, 17. ISS-AMG-17 |
| TC-140 | Fail | defect | 13. ISS-AMG-13 |
| TC-199 | Fail | defect | 3. ISS-AMG-03 |
| TC-143 | Fail | question | not raised |
| TC-144 | Fail | question | not raised |
| TC-154 | Fail | defect | 19. ISS-AMG-19 |
| TC-148 | Fail | defect | 18. ISS-AMG-18 |
| TC-171 | Fail | defect | 20. ISS-AMG-20 |
| TC-174 | Fail | defect | 6. ISS-AMG-06 |
| TC-179 | Fail | defect | 13. ISS-AMG-13 |
| TC-180 | Blocked | defect | blocked by 11. ISS-AMG-11 |
| TC-183 | Fail | question | not raised |
| TC-185 | Fail | question | not raised |
| TC-201 | Fail | defect | 1. ISS-AMG-01 |
| TC-205 | Fail | defect | 1. ISS-AMG-01 |
| TC-209 | Fail | defect | 1. ISS-AMG-01 |
| TC-213 | Fail | defect | 1. ISS-AMG-01 |
| TC-137 | Fail | defect | 12. ISS-AMG-12 |
| TC-184 | Blocked | defect | blocked by 1. ISS-AMG-01 |
| TC-208 | Fail | defect | 21. ISS-AMG-21 |
| TC-120 | Fail | defect | 16. ISS-AMG-16 |
| O-1 | observation (finding) | — | 12. ISS-AMG-12 |
| O-2 | observation (knowledge) | — | not raised |
| O-3 | observation (knowledge) | — | not raised |
| O-4 | observation (environment) | — | not raised |
| O-5 | observation (finding) | — | not raised |
| O-6 | observation (finding) | — | not raised |
| O-7 | observation (knowledge) | — | not raised |
| O-8 | observation (knowledge) | — | not raised |
| O-9 | observation (finding) | — | 7. ISS-AMG-07 |
| O-10 | observation (finding) | — | not raised |
| O-11 | observation (knowledge) | — | not raised |
| O-12 | observation (knowledge) | — | not raised |
| O-13 | observation (environment) | — | not raised |
| O-14 | observation (environment) | — | not raised |
| O-15 | observation (finding) | — | 7. ISS-AMG-07 |
| O-16 | observation (tooling) | — | not raised |
| O-17 | observation (tooling) | — | not raised |
| O-18 | observation (finding) | — | 7. ISS-AMG-07 |
| O-19 | observation (tooling) | — | not raised |
| O-20 | observation (tooling) | — | not raised |
| O-21 | observation (finding) | — | 3. ISS-AMG-03 |
| O-22 | observation (finding) | — | 7. ISS-AMG-07 |
| O-23 | observation (spec) | — | not raised |
| O-24 | observation (finding) | — | 14. ISS-AMG-14 |
| O-25 | observation (knowledge) | — | not raised |
| O-26 | observation (finding) | — | not raised |
| O-27 | observation (finding) | — | not raised |
| O-28 | observation (knowledge) | — | not raised |
| O-29 | observation (knowledge) | — | not raised |
| O-30 | observation (tooling) | — | not raised |
| O-31 | observation (knowledge) | — | not raised |
| O-32 | observation (knowledge) | — | not raised |
| O-33 | observation (finding) | — | not raised |
| O-34 | observation (finding) | — | 14. ISS-AMG-14 |
| O-35 | observation (knowledge) | — | not raised |
| O-36 | observation (spec) | — | not raised |
| O-37 | observation (knowledge) | — | not raised |
| O-38 | observation (knowledge) | — | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21 |

### Filing order

**1**, **3**, **10**, **8**, **12**, **13**, **20**, **2**, **4**, **6**, **7**, **9**, **11**, **14**, **15**, **18**, **5**, **16**, **17**, **19**, **21**. Nothing is filed until the review page's decisions come back.

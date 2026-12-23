# AIGC Watermark (Android) — eBug drafts, round R9 (full run, table v10, current run format), PDR-A 17.0.0 build 2612161

**Source:** pdr-spec-agent-v2 run `library/pdr/aigc-watermark/android/runs/2026-12-22-r9-full/` — round R9 of draft `drafts/20261201-130000` (approved v10 table, 333 rows, MUI aside; REQ-062), 2026-12-22 09:03 → 17:08 (UTC+8) on Samsung SM-A5560 / adb R5CXA1FBTFJ, Android 17, build 17.0.0 (2612161, TR261216-0056), Stage server, account qaapp.pdra@gmail.com (Pro test subscription, bought again on the Play test sheet when it lapsed). Tally: 251 Pass, 52 Fail (4 carried, not run), 30 Blocked (see `runs/2026-12-22-r9-full/report.md`).

**Status:** drafts only, nothing filed and no ticket commented on. Filing waits for the reviewer's decisions, the account and the TR (TR261216-0056, build 17.0.0.2612161). This batch replaces the R8, R7 and R6 batches (`ebugs/2026-12-21-r8/`, `2026-12-19-r7/`, `2026-12-18-r6/`), same build, none reviewed nor filed: review this one only.

**What is drafted:** 12 entries, all RD. Six are new: ISS-AWA-52 (a clip also lands in other saved projects, S2), ISS-AWA-53 (Talking Avatar saved darker and redder), ISS-AWA-54 (credit pack 12 min late with no message), ISS-AWA-55 (paused song does not play again), ISS-AWA-56 (Text to Image history Back, intermittent) and ISS-AWA-57 (Generate without its price). ISS-AWA-42 is redrafted with its cause. Kept from earlier batches: ISS-AWA-50, 51, 32 and 45 (seen again on R9) and ISS-AWA-44 (R6 only).

**What left the batch:** ISS-AWA-31 (Video Edit by Chat placement), ISS-AWA-17 (songs without C2PA) and the PIP Photo style tabs of TC-330 / TC-336 are questions for PM, not defects: since 2026-12-22 a clarification alone goes to Knowledge Center (`preferences/ebugs.md`). ISS-AWA-46 did not reproduce on R8 or R9. See *Not raised*.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-AWA-52 — A clip added to one project is also added to other saved projects that are not open  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** O-16 (TC-070, TC-077), O-25 (TC-184)  ·  **Reproduce:** 3/3 for a project left through a notification (one push, one reproduced on purpose, one through New Project)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** New on R9. A project whose editor was left through a notification (a push or the 「Good news!」 completion notice) instead of the home icon stays alive and takes every later import too. First seen at 11:39 (「Project 12-22(7)」, 11.56 s, became 17.96 s when 「Add to Timeline」 was pressed from 「Project 12-22(2)」), then reproduced on purpose at 11:57: with 「Project 12-22(5)」 open, the clip also went into (6), 11 to 18 s, and (7), 18 to 24 s. A second path, seen once and not repeated (O-25, 12:31): a clip imported through New Project also landed in 「Project 12-22(8)」, whose editor had been left through a completion banner. No press of the run opened those projects (actions.jsonl). Undo in the open project does not concern the others, so saved work changes unnoticed: hence S2. R8 O-6 (a project grown to 55 s, put down to stray keys) is probably the same. No spec describes editors kept alive; the spec only says timeline content goes to the open project (R-060). No log: nothing fails.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Timeline: Clip added to one project also goes into other saved projects
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open project A, which has one video clip
3. Swipe down the notification shade
4. Tap a 「Good news! Your Image to Video task has been completed」 notification
5. Tap the system Back button
6. Tap ‹ on the page that is left
7. Tap 「Project」 on the bottom bar
8. Open project B, which has one video clip
9. Tap the video clip on the timeline
10. Tap 「Effects」
11. Tap 「AI Anime Video」
12. Tap 「Continue」
13. Tap the history icon
14. Tap 「View」 on a finished task
15. Tap 「Add to Timeline」
16. Tap the home icon
17. Tap 「Project」 on the bottom bar
18. Check the length of project A

Result:
Project A, which was not open, also gets the clip and is saved longer (11 s to 18 s).
摘要：未開啟的專案 A 也被加入該片段並存檔，長度由 11 秒變 18 秒。
{17.0.0_awa52_projects_before.jpg} {17.0.0_awa52_projects_after.jpg}

Expect Result:
The clip is added only to the open project B; project A stays as it was saved.
摘要：片段只加入目前開啟的專案 B，專案 A 應維持原狀。

Note:
Device: Samsung SM-A5560 / Android 17
Related: Project 12-22(6) and (7) in the images are the projects that were not open. Importing a clip through New Project had the same effect once.
Spec Link: Remove AIGC Watermark PM spec, pm-rules (My Artwork Page) board (timeline content goes to the project; no spec describes other projects) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/01_ISS-AWA-52/`

---

## 2. ISS-AWA-53 — Talking Avatar: the video saved with the switch Off is darker and redder than the result  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-042  ·  **Reproduce:** 2/2 (R9, and the R8 files of the same build measured again)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** New on R9 (TC-042 Fail defect; R8 passed the row without measuring colour, its files show the same values). At 3.5 s, after the label is gone, the orange background is RGB 217,64,13 in the Off save against 231,75,8 in the On save; frame mean 145,55,30 against 153,61,28. The On save has the same pixel values as the provider file in the app cache (Y 102.0 U 83.8 V 197.4); the Off save reads Y 93.0 U 90.8 V 196.1, which is what decoding the BT.709 source as BT.601 and encoding it again as BT.709 gives (computed 92.6 / 90.9 / 195.5). Only this 512 x 512 result is affected: the Off and On saves of the four other tools of that segment differ by at most one level. In the image the Off save is on the left, the On save on the right. No log: the save succeeds.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Talking Avatar: Video saved with the AIGC watermark has darker, redder colors than the result
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap the menu icon
3. Turn off 「Remove AIGC Watermark」
4. Tap the system Back button
5. Tap 「AI Magic」 on the bottom bar
6. Tap 「My Artwork」
7. Tap the Talking Avatar tile
8. Tap 「View」 on a finished task
9. Tap 「Save」
10. Repeat the save with 「Remove AIGC Watermark」 turned on
11. Compare a frame at 3.5 seconds of the two saved files

Result:
The whole picture of the file saved with the watermark is darker and redder, for its full length.
摘要：含浮水印存檔的整段畫面比原結果更暗、偏紅。
{17.0.0_awa53_colour_off_left_on_right.jpg} {17.0.0_awa53_values.txt}

Expect Result:
Only the AI label is added in the first 2 seconds; the colors stay as in the result.
摘要：只在前 2 秒加上 AI 標示，顏色應與原結果相同。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the saved files of Image to Video, Reel Creator, Character Motion Swap and Video Edit by Chat keep their colors.
Spec Link: Remove AIGC Watermark PM spec, pm-rules (Global Rule: 左上角前兩秒壓上 AIGC Watermark) board -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/02_ISS-AWA-53/`

---

## 3. ISS-AWA-54 — A bought credit pack is not delivered for 12 minutes and the app says nothing  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-29, O-31 (seen at TC-196)  ·  **Reproduce:** 1/2 (the 13:04 purchase; the one at 14:28 arrived at once)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** New on R9. 200 credits (Google Play test card) bought at 13:04:19. The app’s own check of the purchase timed out after 15 s; the spinner went and the page closed to My Credits with the old balance, 102, and no message. The check after the relaunch at 13:05:27 timed out too. The third, at 13:16:44, answered OK and the pack appeared in Credit Details dated 13:16. The timeout itself is a slow server or network (Stage, Wi-Fi 17F_QA_Wifi_5G) and the retry works, so nothing is lost: the defect is the silence, which invites a second purchase. No spec found describes the failed check; the reviewer may move the card to a credits table. Seen once.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Credits: Bought credit pack is missing for 12 minutes and no message is shown
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Pro」 on the bottom bar
3. Tap the credit balance
4. Tap 「Buy More」
5. Tap the 200-credit pack
6. Tap 「Get 200 Credits for $540」
7. Confirm the purchase in Google Play while the network to the credit server is slow
8. Wait until My Credits is shown
9. Check the balance

Result:
My Credits still shows the old balance (102) and nothing tells the user that the credits are pending.
摘要：付款後 My Credits 仍顯示舊餘額 102，且沒有任何入帳中提示。
{17.0.0_awa54_my_credits_after_purchase.jpg} {17.0.0_awa54_credit_details_1316.jpg} {17.0.0_awa54_log.txt}

Expect Result:
The credits are added, or a message says the purchase is being processed and will be added later.
摘要：應立即入帳，或提示購買處理中、稍後會入帳。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the credits arrived at 13:16 with the third check. No credits were lost.
Spec Link: AI Mini Drama Design spec, 1016_Chat navigation, Credit page (My Credits, Buy More; no spec describes a delayed purchase) -
https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4858-35398
Basis: In-product — My Credits: a normal purchase shows the new balance at once
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/03_ISS-AWA-54/`

---

## 4. ISS-AWA-55 — My AI Music: a song paused before leaving the page does not play after coming back  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-14 (seen on TC-063)  ·  **Reproduce:** 2/2  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** New on R9 (11:18:21 and 11:19:42). After pause, ‹ and the history icon, the song is still selected at 00:00; Play turns to the pause icon but the time stays at 00:00 (watched 8 s and 6 s), and no player starts: the log shows the player released when the page was left and none created on the later taps. Playing another song first and then this one works. AI Music Generator is outside the watermark tool list (KF-012), so the reviewer may move it to a music table.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] My AI Music: Song paused before leaving the page does not play when the page is reopened
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」 on the bottom bar
3. Tap 「AI Music Generator」
4. Tap the history icon
5. Tap play on the first song
6. Tap pause on the same song
7. Tap ‹
8. Tap the history icon
9. Tap play on the same song
10. Wait 8 seconds

Result:
The button changes to pause, but there is no sound and the time stays at 00:00.
摘要：按鈕變成暫停，但沒有聲音，時間停在 00:00。
{17.0.0_awa55_stuck_at_0.jpg} {17.0.0_awa55_stuck_second_try.jpg} {17.0.0_awa55_log.txt}

Expect Result:
The song plays from the start or from where it was paused.
摘要：歌曲應能從頭或從暫停處播放。

Note:
Device: Samsung SM-A5560 / Android 17
Related: playing another song first and then this one works.
Spec Link: Remove AIGC Watermark PM spec, pm-music (Music Generator Case) board (My AI Music, where the songs are played) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=97-1818
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/04_ISS-AWA-55/`

---

## 5. ISS-AWA-56 — Text to Image from the editor: system Back on its history page sometimes closes Text to Image too  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-38 (TC-270), O-39 (TC-276)  ·  **Reproduce:** 3/20 (R9 1/7 and 1/11, R8 1/2)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Held on R8 as 1 of 2 (R8 O-11), seen again twice on R9, from both the Photo and the PIP Photo toolbar. Intermittent: both R9 misses were the first history visit after the whole page had been walked, and no single step brings it back (tools/t2i-history-back.sh tried a fresh page, typing, the settings sheet, a model change, the expanded prompt, the reference and credits pages). Settings and the prompt typed so far are lost with the page. No log: no error line. RD may ask for a more certain repro.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Text to Image (Editor): Back on the history page sometimes closes Text to Image as well
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project with a photo on the main track
3. Tap the photo on the timeline
4. Tap 「Tools」
5. Tap 「Text to Image」
6. Type a prompt
7. Change the model
8. Open and close the settings sheet
9. Tap the history icon
10. Tap the system Back button

Result:
The editor is shown: both the history page and the Text to Image page are closed (3 of 20 tries).
摘要：偶發：直接回到編輯器，歷史頁與文字轉圖片頁一起被關閉（20 次中 3 次）。
{17.0.0_awa56_history_page.jpg} {17.0.0_awa56_after_back_editor.jpg} {17.0.0_awa56_after_back_photo_entry.jpg}

Expect Result:
Back closes only the history page and returns to Text to Image, as in the other 17 tries.
摘要：返回鍵應只關閉歷史頁並回到文字轉圖片頁。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the same from the Photo and the PIP Photo toolbar.
Spec Link: PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Photo Toolbar and PIP Photo Toolbar, Tools column (Text to Image) -
https://docs.google.com/spreadsheets/d/1OvToKsZ6tTkROzuznVnVfUfU3oRCY8SQHrMk0xGuIes/edit?gid=366131507#gid=366131507
Basis: In-product — Text to Image: the same Back returned to the page in 17 of 20 tries
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/05_ISS-AWA-56/`

---

## 6. ISS-AWA-57 — Image to Video: Generate is active without its price while the credit server does not answer  ·  Class: Functional  ·  Severity: S4  ·  Owner: RD

**Report step:** O-26 (seen on TC-186)  ·  **Reproduce:** 3/3 while the credit requests timed out; 0/16 with a normal network  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** New on R9. After Template and back to Custom, with a photo and a prompt filled, the active 「Generate」 shows no credit icon or number: about 2 s once, at least 13 s the last time (12:41:10 to 12:41:23), then the price comes back by itself. It goes with the network, not the entry: 8 of 8 returns were right from the editor and 8 of 8 from the AI Magic tab later. Generate was not pressed in that state, so what it would charge is not known. DRA262610P0281 (Kling 4.0 price missing in Text to Video, a CMS action id) and DRA262612P0226 (HappyWan) are other causes. Low severity; the reviewer may drop it.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Image to Video: Active Generate button shows no credit price while the credit server is slow
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project with a video clip
3. Tap 「AI Magic」 on the toolbar
4. Tap 「Image to Video」
5. Add a photo
6. Type a prompt
7. Tap 「Template」 while the network to the credit server is slow
8. Tap 「Custom」
9. Check the 「Generate」 button

Result:
Generate is active but shows no price, for up to 13 seconds or more.
摘要：Generate 可按但沒有顯示點數，可持續 13 秒以上。
{17.0.0_awa57_generate_no_price.jpg} {17.0.0_awa57_log.txt}

Expect Result:
The button shows its price, or stays disabled until the price is known.
摘要：按鈕應顯示點數，或在取得點數前維持不可按。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the price returns by itself when the server answers.
Spec Link: PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Global Toolbar, AI Magic (Image to Video) -
https://docs.google.com/spreadsheets/d/1OvToKsZ6tTkROzuznVnVfUfU3oRCY8SQHrMk0xGuIes/edit?gid=366131507#gid=366131507
Basis: In-product — Image to Video: the button shows the price of the chosen model in every other state
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/06_ISS-AWA-57/`

---

## 7. ISS-AWA-42 — Pro tab, My Artwork draws no Text to Image thumbnails while AI Magic, My Artwork draws them  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-368, O-49, O-52  ·  **Reproduce:** 2/2 opens on R9; also R6 and R7 (R8: another form, a whole earlier day blank on both pages)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Redrafted from R6 – R8 (same build, never reviewed) with R9’s cause. On the Pro tab’s My Artwork the Text to Image row is black, only 「+4」 and 「Dec 22」 on its last tile, for 7 min and over two opens (16:50 to 16:57), while the AI Magic tab’s My Artwork draws the same images right after. Cause (O-52): the Pro page and Recent load the tiles from files/TextToImage/Cache/1_<time>.png, those files were gone, and the image loader logs ENOENT for each. What removed them was not seen, so the steps give the state rather than the trigger. The images had been made the same day. DRA262611P0351 is the page’s side margin, another point.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] My Artwork (Pro tab): Text to Image thumbnails are blank while AI Magic shows them
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Sign in with a Pro account that has several Text to Image results
3. Tap 「AI Magic」 on the bottom bar
4. Tap 「My Artwork」
5. Scroll to the 「Text to Image」 row
6. Tap 「Pro」 on the bottom bar
7. Tap 「My Artwork」
8. Scroll to the 「Text to Image」 row
9. Wait 30 seconds

Result:
The Text to Image row is black on the Pro tab page; the AI Magic page shows the images.
摘要：Pro 分頁的 Text to Image 縮圖全黑，AI Magic 分頁則正常。
{17.0.0_awa42_pro_my_artwork_r9.jpg} {17.0.0_awa42_ai_magic_my_artwork_r9.jpg} {17.0.0_awa42_log.txt}

Expect Result:
Both My Artwork pages show each Text to Image result’s thumbnail.
摘要：兩個 My Artwork 頁面都應顯示 Text to Image 的縮圖。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the page looks for local cache files that no longer exist (log). The other rows of the page draw their thumbnails.
Spec Link: Remove AIGC Watermark PM spec, pm-rules (My Artwork Page) board (Image 類: thumbnail, View, Full Editor) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/07_ISS-AWA-42/`

---

## 8. ISS-AWA-50 — Reel Creator: a tap on the template cover of a Cinematic template's media page swaps in another template and drops the picked photo  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-198, TC-204, TC-210 (Pass on their own checks)  ·  **Reproduce:** 7/7 (R8 4/4, R9 3/3)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Drafted on R8 (R8 O-8, never reviewed), seen again on R9 from all three editor entries (Global AI Magic, Photo toolbar, PIP Photo toolbar); the frames are R9’s. On the Micro Cinema media page a tap on the template cover replaces the page with Cover Story’s (Photos & Videos, 0/40, Language row, Generate disabled) and the picked photo is gone. Reel Creator’s own behaviour, outside this table: the reviewer may move it to a Reel Creator table. Nothing is charged. No log: nothing failed.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Reel Creator (Cinematic): Template cover tap opens another template and drops the photo
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」 on the bottom bar
3. Tap 「Reel Creator」
4. Tap the 「Micro Cinema」 template under Cinematic
5. Tap 「Use」
6. Tap a photo
7. Tap the template cover at the top left of the media page

Result:
Cover Story's media page opens (Your media 0/40, Generate disabled); the picked photo is gone.
摘要：點範本封面後變成 Cover Story 範本的素材頁（0/40，Generate 不可按），已選的照片被移除。
{17.0.0_awa50_media_page_picked.jpg} {17.0.0_awa50_after_cover_tap.jpg}

Expect Result:
The media page stays on Micro Cinema with the picked photo; the cover shows the template's sample or does nothing.
摘要：素材頁應維持 Micro Cinema 與已選照片；封面只顯示範本預覽或無動作。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the same from Editor, Global toolbar, AI Magic, Reel Creator. After Back, the Micro Cinema preview's Use opens the Photos & Videos picker (0/40) instead of the one-photo picker. No credits are taken.
Spec Link: Reel Creator Design, section Reel Creator_26.11 (media page 「Your media」, the template cover as a thumbnail with no action) -
https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37776
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/08_ISS-AWA-50/`

---

## 9. ISS-AWA-51 — AI Music Generator from the editor: after a song, the app opens My AI Music by itself and Back twice shows an empty AI Music Generator page  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-47 (TC-346, TC-351, TC-359)  ·  **Reproduce:** 6/6 (R8 3/3, R9 3/3, each from the three editor entries)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Drafted on R8 (R8 O-13 – O-15, never reviewed), the same on R9; the frames are R9’s (TC-351, TC-359). The automatic jump to My AI Music stacks a second generator page whose body is empty. AI Music Generator is outside the watermark tool list (KF-012): the reviewer may move it to a music table. No log: no error line.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] AI Music Generator (Editor): Back twice after a song shows an empty generator page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「New Project」
3. Add a video clip to the main track
4. Tap 「Audio」 on the toolbar
5. Tap 「AI Music Generator」
6. Tap the chips Comedy, Euphoric and Christmas
7. Tap 「Generate for 5」
8. Wait for My AI Music to open by itself
9. Tap the system Back button
10. Tap the system Back button

Result:
An AI Music Generator page with only its top bar and an empty body is shown, instead of the editor.
摘要：第二次返回後出現只有標題列、內容空白的 AI Music Generator 頁面，而不是回到編輯器。
{17.0.0_awa51_empty_generator.jpg} {17.0.0_awa51_empty_generator_music_tab.jpg}

Expect Result:
The second Back returns to the editor, as after opening My AI Music with the history icon.
摘要：第二次返回應回到編輯器（與用歷史圖示開啟 My AI Music 時相同），不應出現空白頁。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the same from Global, AI Magic, AI Music Generator and from Audio, Music, AI Music Generator (there the empty page's ‹ goes to the Music library). Opening My AI Music with the history icon and pressing Back twice works.
Spec Link: Remove AIGC Watermark PM spec, pm-music (Music Generator Case) board (generating popup, My AI Music) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=97-1818
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/09_ISS-AWA-51/`

---

## 10. ISS-AWA-32 — The AI Voice Changer Professional voice file carries no C2PA manifest, while the sheet says CyberLink signs it  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-126  ·  **Reproduce:** 5/5 (R5 – R9)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Drafted since R6 (never reviewed), seen again on R9 (TC-126, KF-010): the voice 「Jill」 applied 11:29:55 wrote an m4a of 87,833 B with no claim, while the Text to Speech file of the same session carries a CyberLink manifest (TC-127). The C2PA sheet lists Apt1 VoiceChangerV2 as 有簽章 (CyberLink). The panel frame is R7’s, the c2patool text R9’s. Whether the editor export should carry a manifest is DRA262611P0322, another point. No log: no step failed and there is no c2pa line at all.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] AI Voice Changer: Professional voice file carries no C2PA manifest; sheet says CyberLink-signed
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「New Project」
3. Add a video clip with speech to the main track
4. Tap the clip on the timeline
5. Tap 「Audio Tools」
6. Tap 「AI Voice Changer」
7. Tap 「Professional」
8. Tap 「Jill」
9. Tap 「Apply」
10. Wait for 「Applied」
11. Copy the new voice file in Android/data/com.cyberlink.powerdirector.DRA140225_01/files/AIAudioTools to a computer
12. Read the file's Content Credentials with c2patool

Result:
The voice file has no C2PA manifest: c2patool reports 「No claim found」.
摘要：AI 變聲產生的語音檔沒有任何 C2PA 中繼資料。
{17.0.0_awa32_jill_applied.jpg} {17.0.0_awa32_c2pa.txt}

Expect Result:
The voice file carries one C2PA manifest signed by CyberLink, as the C2PA sheet lists for VoiceChangerV2.
摘要：語音檔應帶一份 CyberLink 簽章的 C2PA，與表格中 VoiceChangerV2 相同。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the Text to Speech and AI Anime Video result files of the same session each carry one CyberLink manifest. Same on 16.9.0 build 2611301.
Spec Link: [C2PA] GAI effects.xlsx (row Apt1 VoiceChangerV2, 有簽章 CyberLink), the C2PA list for Jira PDRIOS-722 -
https://cyberlinkcorp.atlassian.net/browse/PDRIOS-722
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/10_ISS-AWA-32/`

---

## 11. ISS-AWA-45 — My AI Music keeps earlier songs' rows in their playing look after another song is started  ·  Class: Functional  ·  Severity: S4  ·  Owner: RD

**Report step:** O-48 (TC-351, TC-359)  ·  **Reproduce:** 6/6 (R6 twice, R7, R8, R9 twice)  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Drafted since R6 (never reviewed), seen again on R9: two rows on TC-351 and three on TC-359 show the pause icon and an open waveform while the log shows one player started per press. The frame is R9’s. AI Music Generator is outside the watermark tool list (KF-012): drop it if out of scope. No log: nothing failed.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] My AI Music: Several rows show the playing state at once after another song is played
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap 「AI Music Generator」
4. Tap 「My AI Music」
5. Tap play on the first song
6. Tap the first song's stop icon
7. Tap play on the second song
8. Wait for the second song to end
9. Tap play on the third song
10. Check the rows of the list

Result:
Two or three rows show the pause icon and waveform at once, though only one song plays.
摘要：同時有兩到三列顯示暫停圖示與波形，實際只有一首在播放。
{17.0.0_awa45_my_ai_music_r9.jpg}

Expect Result:
Only the song that is playing shows the playing state; the others go back to the play icon.
摘要：只有正在播放的歌曲顯示播放狀態，其他列應回到播放圖示。

Note:
Device: Samsung SM-A5560 / Android 17
Related: songs 10 s long, made from Global, Audio, AI Music Generator; Global, AI Magic, AI Music Generator; and Audio, Music, AI Music Generator.
Spec Link: Remove AIGC Watermark PM spec, pm-music (Music Generator Case) board (My AI Music, where the songs are listed) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=97-1818
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/11_ISS-AWA-45/`

---

## 12. ISS-AWA-44 — A Video Edit by Chat result opened with 「View」 from the tool's task list has no 「Save」  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** R6 O-4 (seen on TC-114)  ·  **Reproduce:** 2/2 on R6 (the same task opened twice from the task list); not tried again since  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** Kept from R6 (same build, never reviewed). R7, R8 and R9 opened the Kling O3 result from My Artwork, where Save shows (KP-285), not from the task list, so none of them confirms or clears it: recheck before filing if a newer sighting is wanted. The frames are R6’s. No log: nothing failed.

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] Video Edit by Chat: Result page opened from the task list has no Save
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Video Edit by Chat」 on the Launcher
3. Import a 10-second landscape video
4. Select 「Kling O3」
5. Type 「Make the background a sunny beach」
6. Tap 「Generate Video」
7. Wait for the task to finish in Recent tasks
8. Tap 「View」 on the task
9. Check the buttons under Share Video

Result:
Only a full-width 「Full Editor」, no 「Save」; the same task opened from My Artwork has 「Save」.
摘要：從任務列表開啟結果頁只有 Full Editor，沒有 Save；從 My Artwork 開則有。
{17.0.0_awa44_task_list_view.jpg} {17.0.0_awa44_my_artwork_view.jpg}

Expect Result:
The result page shows 「Full Editor」 and 「Save」 whichever list it is opened from, as the flow draws.
摘要：無論從哪個列表開啟，結果頁都應有 Full Editor 與 Save。

Note:
Device: Samsung SM-A5560 / Android 17
Related: a portrait Gemini Omni Flash task opened from the same task list shows Save; seen with the landscape Kling O3 result right after it finished.
Spec Link: Remove AIGC Watermark PM spec, flow arrow 86-970 (task list View, then the result page with Share Video, Full Editor and Save) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=86-970
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0_images/12_ISS-AWA-44/`

---

## Not raised (cited, ruled, held or for PM)

| Item | What | Why |
|---|---|---|
| TC-330, TC-336; O-43 | AI Style Transfer from PIP Photo has 5 tabs, from the main-track Photo 8 (also Trending, Body Effect, Background) | For PM (Knowledge Center): no spec states either set, and the extra tabs may be meant for the main track only. Question for the next draft. |
| TC-172, TC-178 (was ISS-AWA-31) | Video Edit by Chat on the first layer of the Video / PIP Video toolbars, not under Effects | For PM (Knowledge Center), Q-22: the Reel Creator half is DRA262612P0088 (NewCreated), where PM said it will reconsider the entry point. |
| Song C2PA of TC-119, TC-343, TC-351, TC-359 (was ISS-AWA-17) | AI Music Generator songs carry no manifest | For PM (Knowledge Center): Jira PDRA-649 puts audio in scope, the C2PA sheet lists the tool as 無簽章 and RD leaves it out of the feature. Question for the next draft. |
| TC-252 (was ISS-AWA-46) | Talking Avatar's Voice Changer sheet empty after a launch | Held: 3 of 3 on R7, not seen on R8 or R9 (sheet filled). The R7 frames stay in the R8 batch; recheck right after a launch. |
| TC-032, TC-033, TC-034, TC-110; O-9, O-11 | AI Storytelling fails on the app's 0.5 s polling (HTTP 429), 2 of 2; 2 × 25 credits not returned by 11:06 | DRA262612P0225 (TRCreated, fixed in 17.1.0.2612211) and DRA262612P0140 (Assigned, the charge). Cited. |
| TC-054, TC-057, TC-343, TC-351, TC-359 (dialog step); TC-055, TC-056, TC-128, TC-344, TC-345, TC-352, TC-353, TC-360, TC-361 Blocked upstream | Music 「Generate」 opens no 「AIGC Watermark」 dialog | DRA262611P0229, QA Propose Won't Fix, a ruling (KF-011). Dropped. |
| TC-202, TC-208 | Reel Creator not under Effects on the photo toolbars (Q-22) | DRA262612P0088 (NewCreated, PM). Cited. |
| TC-173, TC-179, TC-203, TC-209 | Clip-toolbar entries do not take the selected clip or photo | DRA262611P0342, cancelled as a ruling (KP-171). |
| TC-064, TC-067, TC-070, TC-073, TC-076, TC-295, TC-301, TC-307, TC-313, TC-319, TC-325, TC-331, TC-337 | No AI label in the editor preview (Q-10) | DRA262611P0224 (NewCreated, PM). Cited. |
| TC-157 and the export manifest steps of the rows above | Editor exports carry one CyberLink manifest Off and On (Q-13) | DRA262611P0322 (NewCreated, PM). Cited. |
| TC-008 | Switch On after a reset (Q-1) | DRA262611P0227 (NewCreated, PM). Cited. |
| TC-272, TC-273, TC-278, TC-279 | Text to Image from Tools drops the photo selection | Carried forward, not run: DRA262611P0345 (NewCreated). |
| TC-283, TC-289 | AI Cartoon / AI Sketch results not in My Artwork | DRA262611P0346 (NewCreated, PM). Cited. |
| TC-284, TC-285, TC-290, TC-291 | Leaving AI Cartoon / AI Sketch at the photo step lands in an empty editor | DRA262611P0347 (NewCreated, PM). Cited. |
| TC-296, TC-297, TC-302, TC-303 | Leaving Text to Speech keeps the added title | DRA262611P0348 (NewCreated, PM). Cited. |
| TC-314, TC-315 | Leaving AI Voice Changer leaves the clip selected | DRA262611P0349 (NewCreated, PM). Cited. |
| TC-367 | Back from Menu, My Artwork lands on Home | DRA262611P0350 (NewCreated, PM). Cited. |
| TC-159 | Entries missing from requirements.md › Entry points | Analysis gap for the next draft, not an app bug. |
| O-4 | Image to Video task list stayed on 「Processing…」 after a poll timeout until reopened | Held: seen once, after a network timeout. |
| O-6, O-10 | One Video Edit by Chat task with an empty thumbnail and no automatic copy | Held: seen once, the next task was right. |
| O-22 | Video Edit by Chat read 18 credits per second once, then 14 | Held: not reproduced in later opens and two relaunches. |
| O-37 | One Talking Avatar took 13.5 min in the server queue | Not a defect: one slow run against an average limit. |
| O-45 | The overlay bar on the timeline keeps the original photo after an AI Cartoon style is kept | Held: one project, not checked after reopening or on the main track. |
| O-1, O-7, O-8, O-17, O-18, O-28, O-44 | How the app and server behave | Knowledge (orchestrator's step). |
| TC-029 – TC-031, TC-109; TC-092, TC-095, TC-101, TC-103 – TC-105; TC-120 | Tool, model or lyrics path not offered on 2612161 | Blocked (test-data). |
| TC-044, TC-045, TC-052, TC-053, TC-079, TC-080 | Instagram share | Blocked (test-data): Instagram not installed. |

## Reconciliation against the report

333 rows: 251 Pass, 52 Fail (38 `question`, 13 `defect`, 1 `spec-addition`; 4 of the defects carried, not run), 30 Blocked (17 test-data, 13 defect); observations O-1 – O-53. 12 entries: 6 new, 1 redrafted, 4 seen again, 1 kept from R6. Against R8 (255 / 48 / 30): TC-042, TC-330, TC-336 and TC-368 fail now, and no row that failed on R8 passes.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| O-16, O-25 | observations | finding | ISS-AWA-52 |
| TC-042 | Fail | defect | ISS-AWA-53 |
| O-29, O-31 | observations | finding | ISS-AWA-54 |
| O-14 | observation | finding | ISS-AWA-55 |
| O-38, O-39 | observations | finding | ISS-AWA-56 |
| O-26 | observation | finding | ISS-AWA-57 |
| TC-368; O-49, O-52 | Fail | defect | ISS-AWA-42 |
| TC-198, TC-204, TC-210 (Pass) | template cover | — | ISS-AWA-50 |
| O-47 | observation | finding | ISS-AWA-51 |
| TC-126 | Fail | defect | ISS-AWA-32 |
| O-48 | observation | finding | ISS-AWA-45 |
| TC-114 (Pass) | not tried from the task list | — | ISS-AWA-44 kept from R6 |
| TC-330, TC-336; O-43 | Fail | question | for PM (Knowledge Center) |
| TC-172, TC-178 | Fail | question | for PM (Knowledge Center), Q-22 |
| TC-119, TC-343, TC-351, TC-359 (song C2PA) | Fail | defect | for PM (Knowledge Center) |
| TC-252 (Pass) | not reproduced | — | ISS-AWA-46 held |
| TC-032, TC-033, TC-034, TC-110; O-9, O-11 | Blocked | defect | cited: DRA262612P0225, DRA262612P0140 |
| TC-054, TC-057, TC-343, TC-351, TC-359 (dialog step) | Fail | defect | ruled: DRA262611P0229 |
| TC-055, TC-056, TC-128, TC-344, TC-345, TC-352, TC-353, TC-360, TC-361 | Blocked | defect | ruled: DRA262611P0229 |
| TC-202, TC-208 | Fail | question | cited: DRA262612P0088 |
| TC-173, TC-179, TC-203, TC-209 | Fail | question | ruled: DRA262611P0342 |
| TC-064, TC-067, TC-070, TC-073, TC-076 | Fail | question | cited: DRA262611P0224 |
| TC-295, TC-301, TC-307, TC-313, TC-319, TC-325, TC-331, TC-337 | Fail | question | cited: DRA262611P0224, DRA262611P0322 |
| TC-157 | Fail | question | cited: DRA262611P0322 |
| TC-008 | Fail | question | cited: DRA262611P0227 |
| TC-272, TC-273, TC-278, TC-279 | Fail | defect, carried | known: DRA262611P0345 |
| TC-283, TC-289 | Fail | question | cited: DRA262611P0346 |
| TC-284, TC-285, TC-290, TC-291 | Fail | question | cited: DRA262611P0347 |
| TC-296, TC-297, TC-302, TC-303 | Fail | question | cited: DRA262611P0348 |
| TC-314, TC-315 | Fail | question | cited: DRA262611P0349 |
| TC-367 | Fail | question | cited: DRA262611P0350 |
| TC-159 | Fail | spec-addition | analysis gap |
| TC-029, TC-030, TC-031, TC-109, TC-092, TC-095, TC-101, TC-103, TC-104, TC-105, TC-120 | Blocked | test-data | not raised (not offered) |
| TC-044, TC-045, TC-052, TC-053, TC-079, TC-080 | Blocked | test-data | not raised (Instagram) |
| O-4, O-6, O-10, O-22, O-45 | observations | finding / knowledge | held, seen once |
| O-37 | observation | finding | not raised (one slow run) |
| O-1, O-7, O-8, O-17, O-18, O-28, O-44 | observations | knowledge | knowledge step |
| O-13, O-20, O-24, O-27, O-30, O-32, O-34, O-35, O-40, O-41, O-50, O-53 | observations | environment | not raised |
| O-2, O-3, O-5, O-12, O-15, O-19, O-21, O-23, O-33, O-36, O-42, O-46, O-51 | observations | tooling | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |

### Filing order

Nothing is filed until the review page's decisions come back.

| Order | Entry |
|---|---|
| 1 | ISS-AWA-52 |
| 2 | ISS-AWA-53 |
| 3 | ISS-AWA-54 |
| 4 | ISS-AWA-55 |
| 5 | ISS-AWA-56 |
| 6 | ISS-AWA-57 |
| 7 | ISS-AWA-42 |
| 8 | ISS-AWA-50 |
| 9 | ISS-AWA-51 |
| 10 | ISS-AWA-32 |
| 11 | ISS-AWA-45 |
| 12 | ISS-AWA-44 |

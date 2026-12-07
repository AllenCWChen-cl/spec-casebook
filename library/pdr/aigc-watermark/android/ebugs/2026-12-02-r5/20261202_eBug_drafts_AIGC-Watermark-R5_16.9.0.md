# AIGC Watermark (Android) — eBug drafts, round R5 (full run, table v9), PDR-A 16.9.0 build 2611301

**Source:** pdr-spec-agent-v2 run `library/pdr/aigc-watermark/android/runs/2026-12-01-r5-full/` — round R5 of draft `drafts/20261201-130000` (approved v9 table, 333 rows, MUI aside), 2026-12-01 23:01 → 2026-12-02 08:42 (UTC+8) on Samsung SM-A5560 / adb R5CXA1FBTFJ, Android 17, build 16.9.0 (2611301, adb install), Stage server, account qaapp.pdra@gmail.com (Pro test subscription, renewed on the Play test sheet when it lapsed). Tally: 253 Pass, 50 Fail, 30 Blocked (see `runs/2026-12-01-r5-full/report.md`).

**Status:** drafts only, nothing filed. Filing waits for the reviewer's decisions, the account and the TR (build 2611301: TR261130-0104 names 「16.9.0.2611301 (Deluxe)」, to confirm).

Rules: spec-agent-v2 `ebugs.md` step 1 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line, an image on every entry, the log excerpt on a failure-related entry, no video). Only new findings are drafted: every failure that matches a filed Android ticket is cited below, and tickets that ended with a ruling are not refiled (AGENTS.md *Ended tickets: read why*).

**What is drafted:** 4 entries. ISS-AWA-31 refiles open question Q-22 for Video Edit by Chat only (DRA262611P0341 was cancelled for its wrong 「no AI Remove」 part; the Cinematic Reel Creator part is drafted in the Cinematic Reel R4 batch as ISS-CRA-08). ISS-AWA-32 is new (TC-126). ISS-AWA-17 is the R2 draft that was never put to review, redrafted on 2611301 and moved to PM because RD's scope list leaves AI Music Generator out. ISS-AWA-33 is new (observation O-9).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-AWA-31 — Video and PIP Video toolbars show Video Edit by Chat as a first-layer button, not under 「Effects」 as the toolbar sheet places it  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-172, TC-178  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** Open question Q-22 filed to PM for a decision. It was first filed inside DRA262611P0341 (E1, with Cinematic Reel Creator and 「no AI Remove」), which SAM_CHANG cancelled on 2026-11-27: 「AI Remove is a PDR-iOS-exclusive feature; PDR-A does not support it.」 The cancel was about that part only (a wrongly filed part, no refiled ticket), so the placement is asked again without AI Remove. The toolbar sheet (newest tab 「2026/11 Auto Reframe」) lists Video Edit by Chat under Video Toolbar › Effects 「(8/M)」 and PIP Video Toolbar › Effects 「(7/E)」. On 2611301, with the main clip (TC-172) or the overlay clip (TC-178) selected, 「Effects」 opens Filter, Effects, Effect Overlay, Body Effects, Auto Mosaic, AI Anime Video only, and 「Video Edit by Chat」 is the first-layer button after Split, as on 2611251. Cinematic Reel Creator's twin rows (TC-202, TC-208) are the same question on the photo toolbars and are drafted in the Cinematic Reel Recommendation R4 batch as ISS-CRA-08 (unfiled); file both or merge them into one ticket, not twice. From the first-layer button the page opens as from the Launcher and the selected clip is not brought in: PM ruled that expected on DRA262611P0342 (cancelled, 「only the entry point is provided for promotion」). No log: nothing failed.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Timeline (Video/PIP Video): Video Edit by Chat is on the first layer, not under Effects
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Open a project with a video clip on the main track and a video clip on an overlay track
3. Tap the video clip on the main track
4. Check the toolbar's first layer
5. Tap 「Effects」 on the toolbar
6. Close the Effects menu
7. Tap the video clip on the overlay track
8. Tap 「Effects」 on the toolbar

Result:
Effects has no Video Edit by Chat on either toolbar; it is a first-layer button after Split.
摘要：兩種影片工具列的 Effects 都沒有 Video Edit by Chat，它在第一層。
{16.9.0_awa31_video_toolbar_first_layer.jpg} {16.9.0_awa31_video_effects_menu.jpg} {16.9.0_awa31_pip_video_effects_menu.jpg}

Expect Result:
Proposal: Video Edit by Chat sits under Effects on both video toolbars, as listed (PM to confirm).
摘要：建議依工具列表格放在兩種影片工具列的 Effects 底下（請 PM 確認）。

Note:
Device: Samsung SM-A5560 / Android 17
Related: open question Q-22; first asked in DRA262611P0341, cancelled for its AI Remove part only (AI Remove is iOS only). The same question for Cinematic Reel Creator on the Photo and PIP Photo toolbars is drafted separately.
Spec Link: PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Video Toolbar and PIP Video Toolbar, Effects column (Video Edit by Chat 8/M, 7/E) -
https://docs.google.com/spreadsheets/d/1OvToKsZ6tTkROzuznVnVfUfU3oRCY8SQHrMk0xGuIes/edit?gid=366131507#gid=366131507
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/01_ISS-AWA-31/`

---

## 2. ISS-AWA-32 — The AI Voice Changer Professional voice file carries no C2PA manifest, while the sheet says CyberLink signs it  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-126  ·  **Reproduce:** 1/1 (Jill; the run read one voice file)  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** The C2PA sheet ([C2PA] GAI effects.xlsx) lists Apt1 VoiceChangerV2 (VoiceChanger) as 「有簽章 (CyberLink)」; the plain Audio VoiceChanger effect is 「無簽章」 because it is not AI. Voice Changer is one of the 15 features RD lists as in scope (SEAN_KAO on DRA262611P0223). On 2611301 the timeline tools' generated assets are readable files (O-16): applying the Professional voice 「Jill」 wrote `AIAudioTools/U_20250224163404216/U_20250224163404216_voice_changer_preset_ENU_adult_female21_VoCh_1796147872045.m4a` (87,833 B), the only new voice file, and c2patool 0.29.0 reads 「Error: No claim found」. In the same session the AI Text to Speech mp3, the AI Anime Video clip and the AI Cartoon / AI Sketch photos each carry one CyberLink manifest (TC-123, TC-124, TC-125, TC-127 Pass). Whether an editor export carries a manifest is the separate PM question DRA262611P0322 (Q-13); this entry is only about the tool's own result file. The panel charged nothing (Pro). No log: no step failed in the app.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Voice Changer: Professional voice file carries no C2PA manifest; sheet says CyberLink-signed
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
{16.9.0_awa32_jill_applied.jpg} {16.9.0_awa32_c2pa.txt}

Expect Result:
The voice file carries one C2PA manifest signed by CyberLink, as the C2PA sheet lists for VoiceChangerV2.
摘要：語音檔應帶一份 CyberLink 簽章的 C2PA，與表格中 VoiceChangerV2 相同。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the Text to Speech, AI Anime Video, AI Cartoon and AI Sketch result files of the same project each carry one CyberLink manifest.
Spec Link: [C2PA] GAI effects.xlsx (row Apt1 VoiceChangerV2, 有簽章 CyberLink), the C2PA list for Jira PDRIOS-722 -
https://cyberlinkcorp.atlassian.net/browse/PDRIOS-722
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/02_ISS-AWA-32/`

---

## 3. ISS-AWA-17 — AI Music Generator songs carry no C2PA manifest, while every other AI result does  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-119, TC-343, TC-351, TC-359  ·  **Reproduce:** 7/7 (four songs from the AI Magic tab, switch Off and On; one each from Global › Audio, Global › AI Magic and Audio › Music)  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** First drafted in R2 (ebugs/2026-11-23-r2, RD) and never put on a review page; R3 and E1 left their rows off as repeats of it. Moved to PM now because the sources disagree: Jira PDRA-649 puts 「result audio」 in scope and says the server always signs the metadata, and REQ-007 (RD's rulings on DRA262611P0220 / P0221) says every saved result carries one CyberLink manifest; but the C2PA sheet lists Ext MusicGenerator 「無簽章」, RD's scope note on DRA262611P0223 leaves 「Music Generator」 out of the feature's 15 tools, and DRA262611P0229 / P0222 (music dialog, spoken clip) ended Won't Fix: 「這個的討論結果是不做，需要請PM更新一下spec.」 So the run cannot tell whether songs should be signed. The reviewer may instead drop it as covered by that ruling. On 2611301 every song read (Music/cyberlink/PowerDirector/AI Music Generator, the app's own copy, KP-087) gives 「No claim found」; in the same session images, videos and the AI Text to Speech mp3 carry one CyberLink manifest. A project exported with a song is labelled and signed (DRA262611P0223, verified OK). No log: nothing failed in the app.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Music Generator: Generated songs carry no C2PA manifest (Content Credentials)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap 「AI Music Generator」
4. Tap 「Try It Now」
5. Tap the chips Acoustic, Dreamy and Cooking
6. Tap 「Generate for 10」
7. Wait for the songs in My AI Music
8. Copy a song from Music/cyberlink/PowerDirector/AI Music Generator to a computer
9. Read the song's Content Credentials with c2patool

Result:
No song has a C2PA manifest: c2patool reports 「No claim found」, switch On or Off, from every entry.
摘要：所有產生的歌曲都沒有 C2PA 中繼資料，開關開或關、任何入口都一樣。
{16.9.0_awa17_my_ai_music.jpg} {16.9.0_awa17_c2pa.txt}

Expect Result:
Proposal: saved songs carry one CyberLink-signed C2PA manifest, like other AI results (PM to confirm).
摘要：建議歌曲與其他 AI 結果一樣帶一份 CyberLink 簽章的 C2PA（請 PM 確認）。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the C2PA sheet lists Ext MusicGenerator as unsigned, and the RD scope list on DRA262611P0223 leaves Music Generator out of the feature, so PM decides which applies. DRA262611P0229 and DRA262611P0222 (music dialog, spoken clip) ended Won't Fix.
Spec Link: Jira PDRA-649 (scope: result video, result image, result audio; meta data server side always signs) -
https://cyberlinkcorp.atlassian.net/browse/PDRA-649
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/03_ISS-AWA-17/`

---

## 4. ISS-AWA-33 — AI Storytelling marks a story failed when one status poll gets HTTP 429, and the 25 credits are not returned  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** O-9 (blocks TC-032, TC-033, TC-034, TC-110)  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611301

> **QA note — not pasted into eBug.** Observation O-9. Two stories (Hobby & Life › Try Now, two non-AI clips and two non-AI photos, default topic, voice-over 「Neutral - Sophie」, 15s, Subtitles On, Music On, Pro) at 00:39 and 01:11. The server's apply answer asks the app to poll every 0.5 s (`PollingInfo(delay=2.0, freq=0.5)`); about 45 s in, one status query got HTTP 429 `TooManyRequests` and the app stopped (`executeMyCreationWorkflow: polling failed`), with no retry or back-off. The history card then shows only 「View Details」 › 「Need Help? For further assistance, please contact customer service.」 and ⋮ › Delete. FCM said 「Good news! Your AI Storytelling task is almost ready.」 68 s after the 429, so the server kept working on it. Each story took 25 credits (465 → 440 for the first); no 「returned」 row appeared in any credit history the app read up to 08:08, more than 7 h later, while the Character Motion Swap upload failure of the same night was returned (+39, ~3 h later) and the provider failures within 15 s. Both ran after the phone moved to the stable 17F-QAAPP-2.4G Wi-Fi (O-7), where every upload of the night worked. Not this feature's rule, but it blocks four rows. Dedupe: no same-OS Storytelling ticket on 429, polling or a lost charge.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent] AI Storytelling: Story fails after one HTTP 429 status poll and the 25 credits are not returned
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Tap 「AI Storytelling」
4. Tap 「Try Now」 on the 「Hobby & Life」 template
5. Tap a video clip
6. Tap a second video clip
7. Tap a photo
8. Tap a second photo
9. Tap the button that confirms the media
10. Leave the default topic, voice-over and duration
11. Tap 「Generate for 25」
12. Wait for the story in 「Generated Story」
13. Tap 「View Details」

Result:
The story fails within a minute (「Need Help?」 only) after one HTTP 429 status poll, and the 25 credits stay charged.
摘要：輪詢一次收到 HTTP 429 後故事即失敗，只剩「Need Help?」，扣的 25 點沒有退回。
{16.9.0_awa33_stories_failed.jpg} {16.9.0_awa33_log.txt}

Expect Result:
The app keeps polling (backing off on 429) until the story is ready; a story that does fail returns its credits.
摘要：遇到 429 應放慢並繼續輪詢直到完成；真的失敗時應退回點數。

Note:
Device: Samsung SM-A5560 / Android 17
Related: the server asks for a 0.5 s polling interval; its push 「Your AI Storytelling task is almost ready」 arrived after the app had given up. 2 of 2 stories failed this way.
Spec Link: Remove AIGC Watermark PM spec, scope (AI Storytelling results follow the switch when saved) -
https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id=0-1
<Claude Reviewed>
```

**Images:** `20261202_eBug_drafts_AIGC-Watermark-R5_16.9.0_images/04_ISS-AWA-33/`

---

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| TC-054, TC-057, TC-343, TC-351, TC-359 (TC-055/056, 128, 344/345, 352/353, 360/361 Blocked upstream) | Music 「Generate」 opens no 「AIGC Watermark」 dialog with the switch Off | DRA262611P0229 ended QA Propose Won't Fix as a ruling (REMUS_CHIANG: 「這個的討論結果是不做，需要請PM更新一下spec.」; GARY_HSIEH, SAM_CHANG: WF). Dropped, not refiled; the music-dialog rows follow the ruling at the next draft (Q-6, Q-8, Q-20 determined). |
| TC-172/178 placement | Video Edit by Chat not under Effects | Drafted (ISS-AWA-31). |
| TC-202, TC-208 | Cinematic Reel Creator not under Effects on the photo toolbars (Q-22) | Same question as ISS-CRA-08 (Cinematic Reel Recommendation R4 batch, unfiled, 2026-12-01). Not drafted twice. |
| TC-173, TC-179, TC-203, TC-209 | Clip-toolbar entries do not take the selected clip or photo | DRA262611P0342 cancelled as a ruling (SAM_CHANG: 「Expected behavior; only the entry point is provided for promotion.」). Dropped; the rows' expectation follows at the next draft. |
| TC-161, TC-167 | Source length rounded up and billed by the rounded second | DRA262611P0343 cancelled as a ruling (SAM_CHANG: 「Expected behavior; pricing is calculated by rounding up.」). Dropped; rows follow at the next draft. |
| TC-064, TC-067, TC-070, TC-073, TC-076, TC-295, TC-301, TC-307, TC-313, TC-319, TC-325, TC-331, TC-337 | No AI label in the editor preview (Q-10) | DRA262611P0224 (NewCreated, PM). Cited. |
| TC-157 and the export manifest steps of the rows above | Editor exports carry one CyberLink manifest Off and On (Q-13) | DRA262611P0322 (NewCreated, PM). Cited. |
| TC-008 | Switch On after a fresh install (pm clear) (Q-1) | DRA262611P0227 (NewCreated, PM). Cited. |
| TC-272, TC-273, TC-278, TC-279 | Text to Image from Photo / PIP Photo › Tools drops the photo selection | DRA262611P0345 (NewCreated, PM). Cited (the segment called it new; it is the E1 ticket). |
| TC-283, TC-289 | AI Cartoon / AI Sketch results not in My Artwork | DRA262611P0346 (NewCreated, PM). Cited. |
| TC-284, TC-285, TC-290, TC-291 | Leaving AI Cartoon / AI Sketch at the photo step lands in an empty editor | DRA262611P0347 (NewCreated, PM). Cited. |
| TC-296, TC-297, TC-302, TC-303 | Leaving Text to Speech keeps the added title | DRA262611P0348 (NewCreated, PM). Cited. |
| TC-314, TC-315 | Leaving Global › Audio › AI Voice Changer leaves the clip selected | DRA262611P0349 (NewCreated, PM). Cited. |
| TC-367 | Back from ☰ Menu › My Artwork lands on Home | DRA262611P0350 (NewCreated, PM). Cited. |
| O-32 | Pro › My Artwork has no left margin | DRA262611P0351 (NewCreated, PM). Cited. |
| TC-159 | Entries missing from requirements.md › Entry points | Analysis gap (spec-addition) for the next draft, not an app bug. |
| O-8 / O-19 | Character Motion Swap upload failure said 「Credits have been refunded」 but the 39 came back only ~3 h later (`returned +39` at 2026-12-01T19:00:05Z, charge 15:58:31Z) | Not missing: the refund arrived, apparently by a server sweep of failed tasks. Whether a refund the app announces at once may take 3 h is left to the user (see report); KP-105: recheck the upload failure on a stable network first. |
| O-22 | AI Anime Video charges at 「Generate」, before the trim page; Leave keeps the 40 | The leave dialog warns that credits will not be refunded. The 40 later came back as `returned +40` (23:40:00Z) and then expired with the test subscription's bonus bucket (O-28/O-29, `categoryWording=Expired` −35). Not a defect. |
| O-28, O-29, O-33 | Credit gains and losses with no run action | Explained by the test subscription's 30-minute renewals: monthly-bonus buckets arriving and expiring (`give_away`, `Expired`) and the returned +40. Not evidenced as a defect. |
| O-24 | A keyboard photo shows black in the preview after Tools was opened | Seen once, cause unknown, not this feature; not raised. |
| O-30, O-31 | Banner result Back stack; share targets reuse one file | Recorded for the knowledge base; no spec rule broken. |
| DRA262611P0216 – P0219, P0223, P0225 | No longer reproduce on 2611301 | Already Close (verified on 2611271 / 2611301). Information only; not commented on. |
| TC-029 – TC-031, TC-109; TC-092, TC-095, TC-101, TC-103 – TC-105; TC-120 | Tool or model not offered on 2611301 | Blocked (test-data, n/a). |
| TC-044, TC-045, TC-052, TC-053, TC-079, TC-080 | Instagram share | Blocked (test-data): Instagram not installed on the SM-A5560. |

## Reconciliation against the run

333 rows: 253 Pass, 50 Fail (38 `question`, 11 `defect`, 1 `spec-addition`), 30 Blocked (17 test-data, 13 defect); observations O-1 – O-34. 4 entries; every other failure cited or ruled (above).

### Row-by-row map

| Item | Result | Became |
|---|---|---|
| TC-172, TC-178 | Fail (question), Q-22 | ISS-AWA-31 |
| TC-126 | Fail (defect) | ISS-AWA-32 |
| TC-119, TC-343, TC-351, TC-359 (song C2PA step) | Fail (defect) | ISS-AWA-17 |
| O-9 (TC-032, TC-033, TC-034, TC-110 Blocked defect) | observation | ISS-AWA-33 |
| TC-054, TC-057, TC-343, TC-351, TC-359 (dialog step) | Fail (defect) | ruled Won't Fix: DRA262611P0229 |
| TC-055, TC-056, TC-128, TC-344, TC-345, TC-352, TC-353, TC-360, TC-361 | Blocked (defect, upstream) | ruled Won't Fix: DRA262611P0229 |
| TC-202, TC-208 | Fail (question), Q-22 | ISS-CRA-08 (Cinematic Reel R4 batch) |
| TC-173, TC-179, TC-203, TC-209 | Fail (question) | ruled: DRA262611P0342 |
| TC-161, TC-167 | Fail (question) | ruled: DRA262611P0343 |
| TC-064, TC-067, TC-070, TC-073, TC-076 | Fail (question), Q-10 | cited: DRA262611P0224 |
| TC-295, TC-301, TC-307, TC-313, TC-319, TC-325, TC-331, TC-337 | Fail (question), Q-10 / Q-13 | cited: DRA262611P0224, DRA262611P0322 |
| TC-157 | Fail (question), Q-13 | cited: DRA262611P0322 |
| TC-008 | Fail (question), Q-1 | cited: DRA262611P0227 |
| TC-272, TC-273, TC-278, TC-279 | Fail (defect) | cited: DRA262611P0345 |
| TC-283, TC-289 | Fail (question) | cited: DRA262611P0346 |
| TC-284, TC-285, TC-290, TC-291 | Fail (question) | cited: DRA262611P0347 |
| TC-296, TC-297, TC-302, TC-303 | Fail (question) | cited: DRA262611P0348 |
| TC-314, TC-315 | Fail (question) | cited: DRA262611P0349 |
| TC-367 | Fail (question) | cited: DRA262611P0350 |
| TC-159 | Fail (spec-addition) | analysis gap |
| TC-029, TC-030, TC-031, TC-109, TC-092, TC-095, TC-101, TC-103, TC-104, TC-105, TC-120 | Blocked (test-data) | not raised (not offered) |
| TC-044, TC-045, TC-052, TC-053, TC-079, TC-080 | Blocked (test-data) | not raised (Instagram) |
| O-8, O-19, O-22, O-24, O-28 – O-33 | observations | not raised (above) |

### Owner split

| Owner | Entries |
|---|---|
| PM | 2 |
| RD | 2 |

### Filing order

| Order | Entry |
|---|---|
| 1 | ISS-AWA-33 |
| 2 | ISS-AWA-32 |
| 3 | ISS-AWA-31 |
| 4 | ISS-AWA-17 |

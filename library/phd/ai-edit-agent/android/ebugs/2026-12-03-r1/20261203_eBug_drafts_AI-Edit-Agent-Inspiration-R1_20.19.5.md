# AI Edit Agent Inspiration (Android) — eBug drafts, check R1, PhotoDirector 20.19.5 build 90201950

**Source:** spot check of the [Inspiration] board (screenshot from the user, `specs/2026-12-03/`) on 2026-12-03, Samsung Galaxy S23 SM-S9110 (Android 16) through Appium / UiAutomator2 and adb, Test Server, Premium; run folder `runs/2026-12-03-inspiration/`. No casebook table yet.

**Checked:** Launcher entry shows 「Import a photo. I'll suggest edits!」 first and no Most used tag (Pass); the chip opens the photo picker (Pass); after picking a photo and Next the prompt stays empty (Fail, ISS-AEA-01, 3/3); Edit room entry shows 「Need inspiration? I've got you!」 (Pass) and tapping it sends 「Suggest me what to edit」 with the photo at once (Pass). After an import from the Launcher the first chip stays 「Import a photo…」 (ISS-AEA-02, reviewer's call). Pool item 「新增 1 個進 pool」 not checked (its link is not in the screenshot).

**Status:** filed 2026-12-03 on TR261202-0071 (build v202612022136 = 90201950 on the S23) — ISS-AEA-01 → PHA26V202P0008, ISS-AEA-02 → PHA26V202P0009 (Filed by: WILLY_WU, API). User: 「把兩隻都發出去」; no Figma link, the spec screenshot is attached instead. Dedupe: no duplicate in the Android pool (pool.txt: P0043, P0045, P0049 are other Edit Agent problems).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-AEA-01 — After 「Import a photo. I'll suggest edits!」 and picking a photo, the prompt is not prefilled with 「Suggest me what to edit」  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** [Inspiration] 無圖片帶入狀態  ·  **Reproduce:** 3/3 (two photos, with and without the first-time 「Prompt-Tagged Images」 popup)  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** The board says: click → Photo picker → back in the agent with the prompt already written as 「Suggest me what to edit」, the user sends it. On 20.19.5 the picker opens and the photo comes back as a thumbnail in the composer, but the input shows its placeholder 「Tell AI Edit Agent your requirements」 (EditText empty). The log shows no prompt event after the picker closes, only a second `initAgent`. Control: the Edit room entry's 「Need inspiration? I've got you!」 sends 「Suggest me what to edit」 correctly, so the string exists in the app.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI_Edit_Agent: Prompt is not prefilled with Suggest me what to edit after Import a photo chip
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Edit Agent on the Launcher
3. Tap "Import a photo. I'll suggest edits!"
4. Select a photo in the photo picker
5. Tap Next
6. Check the input field

Result:
The photo is added, but the input field is empty and shows "Tell AI Edit Agent your requirements".
摘要：照片已帶入，但輸入框是空的，沒有預填提示詞。
{20.19.5_aea01_import_chip.png}
{20.19.5_aea01_prompt_empty.png}
{20.19.5_aea01_log.txt}

Expect Result:
The input field is prefilled with "Suggest me what to edit" for the user to send.
摘要：輸入框應預填「Suggest me what to edit」，由使用者自行送出。

Note:
Device: Samsung Galaxy S23 / Android 16, Test Server, Premium
Spec Link: none (no Figma link; AI Edit Agent [Inspiration] board, no image imported state: spec screenshot {20.19.5_aea01_spec_inspiration.png} attached)
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_AI-Edit-Agent-Inspiration-R1_20.19.5_images/01_ISS-AEA-01/`

---

## 2. ISS-AEA-02 — After importing a photo from the Launcher entry, the first chip stays 「Import a photo. I'll suggest edits!」  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** [Inspiration] 已經帶入圖片狀態  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Frame 2-2 is titled 「from Edit room, or w/ image imported」, so once a photo is in the composer the first chip should read 「Need inspiration? I've got you!」. After an import from the Launcher entry it keeps reading 「Import a photo. I'll suggest edits!」, and tapping it opens the picker again. The Edit room entry shows the right chip. Reviewer's call: if 「w/ image imported」 means only entering with a photo, drop this card.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI_Edit_Agent: Chip stays Import a photo after a photo is imported from the Launcher entry
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Edit Agent on the Launcher
3. Tap "Import a photo. I'll suggest edits!"
4. Select a photo in the photo picker
5. Tap Next
6. Check the first suggestion chip

Result:
The first chip still reads "Import a photo. I'll suggest edits!" with a photo imported.
摘要：已帶入照片，第一個建議仍顯示「Import a photo. I'll suggest edits!」。
{20.19.5_aea02_chip_not_switched.png}
{20.19.5_aea02_edit_room_chip.png}

Expect Result:
With a photo imported, the first chip reads "Need inspiration? I've got you!".
摘要：帶入照片後，第一個建議應改為「Need inspiration? I've got you!」。

Note:
Device: Samsung Galaxy S23 / Android 16, Test Server, Premium
Spec Link: none (no Figma link; AI Edit Agent [Inspiration] board, frame 2-2, w/ image imported: spec screenshot {20.19.5_aea02_spec_inspiration.png} attached)
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_AI-Edit-Agent-Inspiration-R1_20.19.5_images/02_ISS-AEA-02/`

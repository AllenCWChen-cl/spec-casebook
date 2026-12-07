# Gen AI auto-save dialog (Android) — eBug drafts, run R1 (table v1), PhotoDirector 20.19.5 build 90201950

**Source:** spec-casebook run `library/phd/genai-autosave-dialog/android/runs/2026-12-03-r1/` — phase R1 of draft `drafts/20261111-164954` (table v1, 13 rows), 2026-12-03 on Samsung Galaxy S23 SM-S9110 (Android 16) through Appium / UiAutomator2 and adb, Test Server, Premium through the debug switch. Tally: 8 Pass, 2 Fail (question), 3 Blocked (question), 0 Not run.

**Status:** filed 2026-12-03 on TR261202-0071 (build v202612022136 = 90201950 on the S23) — ISS-GAD-01 → PHA26V202P0007 (Filed by: WILLY_WU, API); ISS-GAD-02 held (user: 「不影響」). Dedupe: no duplicates in the Android pool (see dedupe.txt).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), an image on every entry, a logcat excerpt on the behaviour entry, no video. The question for PM is `[AIAgent][UX]`, BugBelong PM, with a proposal (Q-3); the text entry is `[AIAgent][UI]`, owner RD.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-GAD-01 — AI Headshot and AI Try-On never show the auto-save dialog: their flow has no result page with Home  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-001, TC-004 (TC-002 upstream; TC-003 steps 1–2, TC-009 steps 1–2)  ·  **Reproduce:** 2/2 (AI Headshot after reset 1c, AI Try-On after reset 2)  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** RD's trigger table on the PM board (「依目前程式碼」) says AI Headshot and AI Try On show the shared dialog when 「結果頁按「回首頁」，且未在生成中」. On 20.19.5 neither feature has such a page: Generate (8 credits each) opens My AI Artwork on the feature's tab with a 「Processing…」 card, and the finished card opens only the gallery viewer (back, Report, edit, share, delete, download). Every exit was tried after the generation finished, each right after a `pm clear` so the once-only record was unused: viewer ‹, My AI Artwork ‹ and system Back, the feature page's ‹ (top_back_btn), system Back and go_artwork_btn: no dialog anywhere (log: only 「Artwork…ViewModel: Status check loop error: Job was cancelled」, the status poll stopping; no dialog window). The record was confirmed unused both times (AI Art showed the dialog right after TC-001; TC-004's install was reset before the next block). Q-3 says a trigger that differs from RD's table is asked about, not filed as a defect, so this goes to PM for a decision with a proposal. AI Art, AI Glow Up and the AI Exposure / AI Background prompts behave as the table says (TC-003, TC-007 – TC-013 Pass).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UX] GenAI_AutoSave_Dialog: AI Headshot and AI Try-On never show the dialog, no Home on result
```

**Description:**

```
Repro Steps:
1. Launch the APP (data cleared, so the dialog has not shown yet)
2. Tap AI Photos
3. Tap AI Try-On
4. Import a full-body photo
5. Tap Generate (8 credits)
6. Wait until the Processing card in My AI Artwork finishes
7. Tap the finished card
8. Tap Back in the viewer
9. Tap Back in My AI Artwork
10. Tap Back on the AI Try-On page
11. Check the result

Result:
No auto-save dialog shows: there is no result page with Home. AI Headshot is the same.
摘要：AI Try-On、AI Headshot 沒有含「回首頁」的結果頁，一路返回都不會出現提示。
{20.19.5_gad01_tryon_artwork_no_home.png}
{20.19.5_gad01_tryon_viewer_no_home.png}
{20.19.5_gad01_headshot_no_home.png}
{20.19.5_gad01_log.txt}

Expect Result:
Proposal: The dialog shows once on the first exit from the feature after a finished generation (PM to confirm).
摘要：建議 AI Headshot、AI Try-On 在生成完成後第一次離開功能時顯示一次提示（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16, Test Server, Premium
Spec Link: GenAI auto-save dialog PM Figma, 26 11E UIUX Revamp board (GenAI dialog adjust, RD trigger table; Q-3) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14451-2196
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_GenAI-AutoSave-Dialog-R1_20.19.5_images/01_ISS-GAD-01/`

---

## 2. ISS-GAD-02 — The auto-save dialog's button reads 「OK」, the spec draws 「Ok」  ·  Class: UI  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-001 (seen on TC-003, TC-008, TC-009, TC-010, TC-012, TC-011)  ·  **Reproduce:** 7/7 (every showing)  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Case only. The PM board's mockup and RD's notes write the single button 「Ok」 (「只有 OK」 in the Chinese notes); the app shows 「OK」 on every showing (AI Art, AI Glow Up, and the AI Exposure / AI Background prompts). The board changes only the dialog text (「dialog title (不變)」, 「dialog content (改為)」), so the button label may simply be the old dialog drawn as it was: the reviewer may drop this card (O-1).

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent][UI] GenAI_AutoSave_Dialog: Auto-save dialog button reads OK instead of Ok
```

**Description:**

```
Repro Steps:
1. Launch the APP (data cleared, so the dialog has not shown yet)
2. Tap AI Photos
3. Tap AI Art
4. Import a portrait photo
5. Tap Clean
6. Tap Generate
7. Wait until Home is enabled
8. Tap Home
9. Check the result

Result:
The dialog's only button reads "OK".
摘要：提示的按鈕顯示「OK」。
{20.19.5_gad02_button_reads_OK.png}

Expect Result:
The button reads "Ok", as the spec's dialog draws it.
摘要：按鈕應依規格顯示「Ok」。

Note:
Device: Samsung Galaxy S23 / Android 16, Test Server, Premium
Spec Link: GenAI auto-save dialog PM Figma, 26 11E UIUX Revamp board (GenAI dialog adjust, dialog mockup) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14451-2196
<Claude Reviewed>
```

**Images:** `20261203_eBug_drafts_GenAI-AutoSave-Dialog-R1_20.19.5_images/02_ISS-GAD-02/`

---

## Not raised — determined

| Cases | Finding | Why |
|---|---|---|
| TC-005, TC-006 | Image Fusion not found on 20.19.5 | Q-4 determined: no entry named Image Fusion on the Launcher (Home, AI Photos, AI Videos), in AI Creative Studio or in My AI Artwork's 22 categories; the rows are n/a as Q-4's assumption says |
| TC-002 | Where 「OK」 leads | Q-1 determined: AI Art Home → Launcher AI Photos (TC-003, TC-009 setup, TC-010); AI Glow Up Back → the Edit Room's Face tools that host it (TC-008) |
| TC-011, TC-012 | AI Exposure DOWNLOAD_FAILED and AI Background prompts | Q-2 determined: both show the new text with no show-once limit (Pass) |

## Observations

- O-2 / O-6: AI Glow Up opened from Launcher › AI Photos returns, after the dialog's 「OK」 (or a plain Back), to the Edit Room's Face tools (Auto, AI Glow Up, Reshape, Smooth, Retouch, Makeup), not the Launcher. Outside this spec's rows; for the reviewer.
- O-3: AI Art disables Home while generating; a Home tap a second after the ~12 s generation ends shows (and spends) the dialog, as R-012 expects.
- O-4: Settings › 「User Sign in」 asks to merge device credits; answered 「No」 (fixture choice, not a finding).

## Reconciliation against the run

| Case | Result | Where |
|---|---|---|
| TC-003 | Pass | — |
| TC-001 | Fail question | ISS-GAD-01 (Q-3) |
| TC-002 | Blocked question | upstream of TC-001; Q-1 determined |
| TC-009 | Pass | — (Try-On steps: ISS-GAD-01) |
| TC-012 | Pass | — (Q-2 determined) |
| TC-013 | Pass | — |
| TC-011 | Pass | — (Q-2 determined) |
| TC-004 | Fail question | ISS-GAD-01 (Q-3) |
| TC-005 | Blocked question | not raised: Q-4 determined (n/a) |
| TC-006 | Blocked question | not raised: Q-4 determined (n/a) |
| TC-007 | Pass | — |
| TC-008 | Pass | — (Q-1 landing) |
| TC-010 | Pass | — |
| O-1 | observation | ISS-GAD-02 |

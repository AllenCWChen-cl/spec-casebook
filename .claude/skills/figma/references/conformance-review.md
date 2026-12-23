# Design check: review passes, decisions and eBugs

Part of the design check (`conformance.md`). This file is §4 (the builder and reviewer passes, their notes, `settle`,
verdicts and severities) and §5 (the user's decisions on the Design tab, one problem one eBug, the eBug list).

## 4. Two review passes, then settle

Two subagents, each over at most 15 screens with a self-contained brief; the second is never shown the first's file.
Each brief starts with `node scripts/design.ts <product>/<feature> <platform> status <run dir>` (it marks the pass's start for
the Design tab's token use).

- **Texts are quoted from the data, never read off an image (user, 2026-11-04).** Each screen's `compare.json` entry
  lists `texts.figma` (the Figma source), `texts.app` (the page source, hidden ones left out), `texts.app_ocr` and
  `texts.figma_ocr` (what the screenshot and the Figma image show): a reviewer read 「26/08/19」 off a sheet where a
  number tag covered 「20」 of 「2026/08/19」. Tags now sit beside their boxes, but the lists are what a note quotes.
- **Builder.** For each screen, its `compare.json` entry and its sheet: a verdict for every candidate except `extra`
  / `sample` (those only when they matter), plus `visual:<n>` items for what the measure cannot see, each with `kind`,
  `figma.box` (screen points) and a note. Writes `design/builder.json`.
- **Notes Design and RD can read (user, 2026-11-06).** The Design tab opens each item with a plain sentence the page
  writes itself (「「Create」 的字重：Design 為 Medium (510)，App 為 Regular (400)。」); the raw values, the colour
  table and ΔE are folded under 「量測細節 / How it was measured」, and the second pass's note shows only when it differs.
  So a note says what that sentence cannot: why it matters or why it is fine, and where else it repeats (「首頁上所有圖塊標籤都一樣」). Write it for a designer or an RD engineer: no ΔE, no 「app data」 or 「view data」, no
  candidate ids; name a weight (Medium, Regular), a colour by how it looks with its value (淺灰 #CCD5E1), a size in
  pt or sp.
- **Notes in both languages (user, 2026-11-04).** Every note is written twice, `note` in English and `note_zh` in
  Traditional Chinese (the same content, 「」 around quoted UI text in both); the Design tab shows the one for its
  language switch, and the eBug drafts use the English.
- **Reviewer.** The same inputs plus only the ids, kinds and boxes of the builder's `visual` items: judges every
  candidate and visual item afresh. Writes `design/reviewer.json`.
- `design.ts … settle <run dir>` → `findings.json`: the same verdict on both stands; a split, or a candidate either
  pass skipped, is a `question`, except OK against N/A: neither pass found a bug, so it settles as `n/a` with the split
  kept (user, 2026-11-30: a question must be a problem to decide). Settling again keeps every user decision. On the
  Design tab every question shows what is wrong (the first pass's note, else the second's) and both crops; an item with a
  Figma box only gets the same area on the app, placed by the screen's fit and labelled 「App · same area」.

```json
{ "screens": { "3946:72100": {
  "copy:3946:72105": { "verdict": "bug", "severity": "minor", "note": "App adds 「now」 to the format question.", "note_zh": "App 在格式問題多加了「now」。" },
  "visual:1": { "kind": "visual", "verdict": "bug", "severity": "cosmetic", "figma": { "box": [16, 88, 40, 40] }, "note": "Back icon is a chevron, Figma draws an arrow.", "note_zh": "返回圖示是 V 形，Figma 畫的是箭頭。" } } } }
```

Verdicts: `bug` (the app departs from the frame), `ok` (sample content such as names, credits or generated text; a
wider phone's reflow that keeps the same lines), `n/a` (the capture is not the frame's state), `question`. A bug's
severity: `major` (missing text, a missing control, truncation), `minor` (padding, centring, border, spacing, size,
colour, wrapping), `cosmetic`. In the full check (the default since 2026-11-19) `copy` and `position` items are judged
like any other, with the severities of the table in §3 (`copy` major, minor when one text holds the other or only a
number's format differs; `position` minor); only a run checked `--standard` leaves wording and a text's own place out
(user, 2026-11-06). The frame is the spec under the spec agent v2's rules: a dated frame older than the newest PM file loses to it,
a superseded frame is not the spec, and a conflict is a question (`preferences/analysis.md` *Design vs PM*).

## 5. Decisions and eBugs

- The user answers on the Design tab: Bug / OK / N/A on every measured item (the passes' verdict pressed), an eBug
  tick on each bug to file (or taken off), and a reason once an item is OK or N/A, required when it overturns a bug
  (user, 2026-11-04), then **Save decisions** (served live; opened as a file it copies the block and the agent passes
  it to `design.ts … decide`, stdin or a file: `<run> <screen> <id>: bug|ok|n/a[: <why>]`, `…: eBug`, `…: no eBug`).
  It writes each choice into the run's `findings.json` with `decided: user <date>` and the reason as `why`. A verdict
  on a candidate the check no longer makes (an area left out since) is not shown, settled or drafted.
- **One problem, one eBug (user, 2026-11-30).** The same problem on several screens is filed once. `settle` gives
  the bugs and questions that repeat on two or more screens one `problem_key`: a pass may name a repeated problem
  itself (`"problem": "<short name>"` on each verdict), else the same kind on the same Figma text with the same app
  value (words, colour, rounded measures), else, for a visual item, the same first sentence of its note. On the
  Design tab a linked item names the other screens, and a verdict, eBug tick or reason set on one is set on all of
  them. `ebugs` writes one entry per problem, listing every screen and image; the eBug names them all.
- `design.ts … ebugs <run dir>` writes `design/ebug-findings.md`: each ticked bug with the screen, its Figma link, the
  row (or Design path) that reaches it, Figma against the app, both review notes, the build and the sheet. Draft from
  it through spec-agent-v2 `references/ebugs.md` and the spec agent v2 overlay: `[UI]`, owner RD (PM when the spec's own text must change), never
  `[UX]`; Spec Link = the Figma node; image = the sheet; dedupe per OS. Filing waits for the user. The check's
  major / minor / cosmetic is not the eBug severity: overlay rule 9 decides it (S2 when the frame or spec states it;
  an S4 is not drafted, and the user is told which ticked items that leaves out).
- **Filed eBugs go back on their items (user, 2026-12-02).** Once the batch is filed, the Design tab shows each item's
  eBug (or the existing ticket it was left off for) and counts them on the screen cards, with nothing recorded by
  hand: `lib/design-ebugs.ts` reads the batch. So each draft entry's `**Report step:**` names its items exactly as
  ebug-findings.md does: `design check <screen> <item id>[, <screen> <item id>…] (TC-…)` (e.g. `design check 107:2500
  copy:I107:2504;52:7643;11115:4628 (TC-081)`), and the drafts end with the reconciliation table (finding number →
  entry, or the existing ticket a finding was left off for). The batch's files name the design run folder.

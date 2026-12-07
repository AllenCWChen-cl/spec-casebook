# Update plan — pdr/reel-creator-opus / ios: new table → draft 20261204-153133

New table (Jira PDRA-701, Reel Creator photos & videos templates on Opus5.5; spec set `specs/2026-12-04`, Figma-only, the same boards as pdr/reel-creator-ai-transition). Every row is `new`. The shared journey (Demo, Home, template preview, preview page, generate, Recent Task, notice, result, Send Feedback, entries) follows the sibling table's wording and pass-7 rulings, adapted to photos and videos.

## Not added (value check)
- Photo-template rules: the 1-photo auto advance to the preview page, the 「Select {min}–{max} photos ({n}/{max})」 panel and its order numbers, the 「Up to {N} photos for this template.」 toast at a photo template's maximum, the 1 Photo preview page and its ✕, the single 「Photo」 type label: other table — PDRA-700 (pdr/reel-creator-ai-transition).
- Their arrows (Add Media · 1 Photo / 2-10 Photos and Preview · 1 Photo boards, nine in all): NOT TESTABLE here — PDRA-700 (pdr/reel-creator-ai-transition); their annotation blocks are `held:` the same way.
- The Design guideline links (Card/RecentTask and two others) and the CineStory 0:1 link: not read in this analysis (no new Figma calls); Q-22 holds the gap, the rows follow the boards.
- Regression rows: none — new feature, no eBugs yet. Build notes: none — no TR yet.
- Launcher, credit page and Send Feedback controls of other features (Smart Tools, New Project, Claim, Submit, the feedback fields): not pressed — other features or a real report (control-trace `n/a`).
- TC-065 (credit purchase from the credit page): park — iOS has no test-purchase sheet (product rule: test purchases only on a Google Play test sheet); kept, recorded Blocked (needs: purchase).
- TC-003 (Demo closed by the dimmed area, after a reset): park — the first-entry Demo comes back only after a reinstall, which the QA iPhone does not allow (product rule); kept, recorded Blocked (test-data). TC-002 checks the first entry itself.
- TC-064 (too few credits): park — needs a low-credit account (or spending down the test account); kept, Blocked when unavailable.
- TC-071 (moderation refusal and refund): park — needs a refusal fixture from RD (a clip the moderation refuses); kept, Blocked (test-data) until then.
- TC-019, TC-020, TC-039, TC-053, TC-054, TC-055 (long description, another file limit or video total, no Language, no settings card, fixed ratio): kept — Blocked (test-data) when the CMS holds no such photos & videos template.
- Limit rows (Add Media · Photos & Videos) need the video fixture set in `fixtures.md`: clips of 5 s (twelve), 6 s, 3 s, 1 s, 0.5 s, {M} − 10 s, exactly {M}, {M} + 1 s, a 30-min clip and a 4K clip, plus at least {N} + 2 photos; {N} and {M} are read from the counter in TC-024.
- MUI: one walk per language (26 product languages, `mui.json`); it is its own phase, never part of a full run. The completion notice is reached only when a task finishes during the walk.

## PM-only rows
- None: the Design v4 (26.11) draws every screen of the photos & videos journey, including the ⚠️ Add Media questions; PM-only controls (switch icon, segmented ratio switch, full-screen and aspect icons on Add Media, sticker on the result) are `n/a` in the control trace as superseded drawings (Q-6, Q-12).

## Questions for PM
- Q-1 – Q-28 in `requirements.md` › Open questions; each has an observing row. Q-1 – Q-23 follow the sibling's numbering (adapted to photos and videos); Q-24 – Q-28 are this table's own.

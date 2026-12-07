# Update plan — pdr/reel-creator-ai-transition / ios: new table → draft 20261204-153133

New table (Jira PDRA-700, AI Transition photo templates; spec set `specs/2026-12-04`, Figma-only). Every row is `new`.

## Not added (value check)
- Photos & videos templates (file count, video total and counter n/20 with lengths, greying videos past the total, combined toasts, the Unsupported mask on videos, the Photos & Videos info row and label, the mm:ss toast time): older spec / other table — PDRA-701 (pdr/reel-creator-opus). A photo template showing Photo only (no video offered) stays here (R-045).
- Their arrows R-118, R-131, R-152, R-154, R-156, R-158 and the other photos & videos arrows: NOT TESTABLE here — PDRA-701 (pdr/reel-creator-opus).
- Q-19 (minimum for photos & videos) and the Design's ⚠️ Add Media questions 1 and 3 (file total vs video count, one video longer than the total): no row — PDRA-701 (pdr/reel-creator-opus).
- The Design guideline links (Card/RecentTask and two others) and the CineStory 0:1 link: not read in this analysis (no new Figma calls); Q-22 holds the gap, the rows follow the boards.
- Regression rows: none — new feature, no eBugs yet. Build notes: none — no TR yet.
- Launcher, credit page and Send Feedback controls of other features (Smart Tools, New Project, Claim, Submit, the feedback fields): not pressed — other features or a real report (control-trace `n/a`).
- TC-060 (credit purchase from the credit page): park — iOS has no test-purchase sheet (product rule: test purchases only on a Google Play test sheet); kept, recorded Blocked (needs: purchase).
- TC-003 (Demo closed by the dimmed area, after a reset): park — the first-entry Demo comes back only after a reinstall, which the QA iPhone does not allow (product rule); kept, recorded Blocked (test-data). TC-002 checks the first entry itself.
- TC-059 (too few credits): park — needs a low-credit account (or spending down the test account); kept, Blocked when unavailable.
- TC-066 (moderation refusal and refund): park — needs a refusal fixture from RD; kept, Blocked (test-data) until then.
- TC-019, TC-033, TC-049, TC-050 (long description, another photo range, no settings card, fixed ratio): kept — Blocked (test-data) when the CMS holds no such template.
- MUI: one walk per language (26 product languages, `mui.json`); it is its own phase, never part of a full run. The completion notice is reached only when a task finishes during the walk.

## PM-only rows
- None: the Design v4 (26.11) draws every screen of the photo-template journey; PM-only controls (switch icon, segmented ratio switch, full-screen and aspect icons on Add Media, sticker on the result) are `n/a` in the control trace as superseded drawings (Q-6, Q-12).

## Questions for PM
- Q-1 – Q-23 in `requirements.md` › Open questions; each has an observing row (Q-19: PDRA-701, no row here).

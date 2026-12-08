# Reel Creator — Opus5.5 templates — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-04 | user | Run spec agent v2 from Jira PDRA-700 / PDRA-701; the tickets' PM and Design links are the spec (PM https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2, Design https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37776, with the attached text spec reel-creator-pm-spec.md); two features, one per Kanban item (PDRA-701 is this one); iOS + Android. | analysis | both | open: spec set specs/2026-12-04 and Figma reads saved 2026-12-04; requirements and drafts 20261204-153133 (iOS, Android) written 2026-12-04, awaiting review |
| REQ-002 | 2026-12-04 | user (product rule, library/pdr/profile/preferences.md › MUI languages, 2026-11-24) | MUI test in the 26 languages of library/pdr/product.json › mui; no translation sheet, the run judges each translation (mui.json "languages": "product"). | table | both | open: MUI section in draft 20261204-153133 |
| REQ-003 | 2026-12-04 | user | Run the Android cases on the Samsung A55 (R5CXA1FBTFJ) on the build of TR261204-0027 (17.0.0.2612041); swipes must be long (user correction during R1-a). | run | android | done: R1 2026-12-04, runs/2026-12-04-r1-full (52 Pass, 18 Fail, 42 Blocked) |
| REQ-004 | 2026-12-07 | user | File the R1 eBug batch as decided (10 cards, Account Ethan_Hsu, API, [AIAgent]) on the TR the build was run on, TR261204-0027; and from now on the review page's TR box starts with the TR the build came from. | filing | android | done: filed 2026-12-07 on TR261204-0027, DRA262612P0080 – DRA262612P0089 (F-1 … F-10; ebugs/2026-12-04-r1/filed_bugcodes.md); TR rule in AGENTS.md › eBugs and ebugs.md step 4 |
| REQ-005 | 2026-12-07 | user | Do a run to check the four Open questions the R1 run left open (Q-6, Q-18, Q-22, Q-23). | run | android | done: recheck 2026-12-07, runs/2026-12-07-recheck-questions (17.0.0.2612041, A55: 3 Pass, 1 Fail, 6 Blocked). Generate still fails (DRA262612P0080, Assigned), so Q-6 (narrowed), Q-18 and Q-23 stay not reached; Q-22 determined by reading the three Guideline pages (specs/2026-12-04/extracted/guideline-pages-notes.md), whose look rules go into the next draft |
| REQ-006 | 2026-12-08 | user | The Reel Creator design check a colleague ran (pdr/reel-creator, 2026-12-07) covers this feature too: show its results and Design bugs here; and the Dashboard showed this table Running though nothing ran. | other | both | done 2026-12-08: pdr/reel-creator is this feature's design home (Photos & Videos screens and the shared ones: 35 of 48); Running fixed in lib/boards.ts |

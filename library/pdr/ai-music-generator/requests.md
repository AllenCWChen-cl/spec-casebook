# AI Music Generator (Lyria 3) — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-22 | user | Run spec agent v2 from Jira PDRA-647 (Portrait) and PDRA-607 (Landscape); the PM and Design Figma links of the tickets are the spec. One feature, Android only. | analysis | android | open: spec set specs/2026-12-22, draft 20261222-104217 |
| REQ-002 | 2026-12-22 | user (product rule, library/pdr/profile/preferences.md › MUI languages, 2026-11-24) | MUI test in the languages of library/pdr/product.json › mui; no translation sheet, the run judges each translation (mui.json "languages": "product"). | table | android | open: MUI section in draft 20261222-104217 |
| REQ-003 | 2026-12-22 | user | Run the AI Music Generator Android cases on the Samsung A53 (first full run of v1; build 17.1.0 (2612211), TR261221-0046, since 17.0.0 has the old form). | run | android | open: phase R1, runs/2026-12-22-r1-full |
| REQ-004 | 2026-12-22 | user (Ethan Hsu, by ear) | Voice check of TC-068 to TC-105 (`files/voice-reel.mp3` of run 2026-12-22-r1-full, 8 s of each first song): every song asked as Female has a female singer, every song asked as Male a male one. Voice only; the language of TC-084, TC-085 (Hindi), TC-092, TC-093 (Malay) was not asked. | run | android | done: 34 rows Pass, TC-084, 085, 092, 093 open for the language |
| REQ-005 | 2026-12-24 | user | Run the AI Music Generator Android cases on the Samsung Galaxy A53. | run | android | done: R2, runs/2026-12-24-r2-full, approved v1 on 17.1.0 (2612211). 158 Pass, 41 Fail, 17 Blocked including 39 carried. ISS-AMG-22 drafted for review. |
| REQ-006 | 2026-12-24 | user | Run the AI Music Generator Android cases on the Samsung Galaxy A55, build of TR261223-0075. | run | android | open: R3, runs/2026-12-24-r3-full, approved v1 on 17.1.0 (2612232) |
| REQ-007 | 2026-12-24 | user | Design check (compare the app with the Design Figma) of AI Music Generator (Lyria 3) on Android, against the Design link node 2918:5933 「26.08_Lyria3_portrait」 of file 800JBuZzygF16uBSMQB9wQ. Phone: Pixel 10 (user, 2026-12-24). Check done: 40 of 42 screens, run 2026-12-24-design. 2026-12-24 the user: draft the clearer differences, leave out 8 subtle ones, file nothing yet; 18 drafts in `android/ebugs/2026-12-24-design/`. Then the user's decisions: 15 filed on TR261223-0075 (DRA262612P0282 to DRA262612P0296, Creator ALLENCW_CHEN); ISS-AMG-40, 23, 35 held. The user's rulings on the Design questions: language order, playhead and 「Pro」 colour are no problem; 「Manage」 is tappable while generating only when a finished task exists (so the blue 「Manage」 ISS-AMG-40 expected is wrong; it stays unfiled); Design to confirm the landscape 「Favorite」 and to redraw the landscape language menu (ISS-AMG-23). | run | android | open |

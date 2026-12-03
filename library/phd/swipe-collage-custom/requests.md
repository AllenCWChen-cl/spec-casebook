# Swipe Collage Custom — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-02 | user | New PhotoDirector Mobile feature: Swipe Collage Custom (27'1/M, 「Swipe Collage supports Custom & Cutout」). Generate the test cases from the PM Figma page https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2864-2 (no PDF, no Design link). Both platforms (no platform named). | analysis | both | in review (drafts ios/android 20261202-092716) |
| REQ-002 | 2026-12-02 | user | Answers on the Cases page: Q-3 「分開」 (Removal and Enhance keep separate 「Don't show again today」 ticks); Q-12 「畫布不變，相框維持空的。」 (closing the picker leaves the canvas unchanged and the frame empty). | table | both | applied (iOS draft 20261202-092716; Android update draft from v1) |
| REQ-003 | 2026-12-02 | user | 「figma上面有更新 請把最新版拉下來做比對 並更新test case」: re-read the PM page; only pm-1-custom-entry changed (the 「NEW」 badge on the Custom my canvas bar was removed). | table | both | applied (iOS draft 20261202-092716; Android draft 20261202-160121 from v2) |
| REQ-004 | 2026-12-02 | user | 「請把這份放進PHDA 20.20.0」: list the feature under PhotoDirector Android 20.20.0 on the Dashboard (`release.json`). | run | android | done |

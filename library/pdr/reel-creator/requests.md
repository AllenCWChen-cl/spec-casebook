# Reel Creator — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. Add new entries at the bottom with the next ID; never renumber. Mark an entry
`superseded by REQ-…` in Status instead of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-07 | user | New feature, separate from Cinematic Reel Recommendation: design check plan only (which screens are checked and how each is reached) from the Reel Creator Design guideline https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37776. No spec agent v2 table yet. | design | both | done 2026-12-07: source read (10 boards, 48 screens), plans on both platforms, 9 note frames skipped, scope saved by the user |
| REQ-002 | 2026-12-07 | user | 「在Pixel 10上面截圖檢查這些圖片」: capture the planned Design screens on the Pixel 10 and run the design check. | run | android | done 2026-12-07: design run `android/runs/2026-12-07-design` (builder + reviewer, settled), Design page reviewed by the user, 27 eBugs filed DRA262612P0101–DRA262612P0127 on TR261204-0027 (one dropped as a duplicate of DRA262611P0410) |
| REQ-003 | 2026-12-08 | user | 「把reel creator 的design compare的內容出一個Pull request 推出去」: open a pull request with the Reel Creator design check (plans, run data, captures, eBug batch). | other | android | done 2026-12-08 |
| REQ-004 | 2026-12-08 | user | The design check of REQ-001/002 belongs to the two Reel Creator features that share this Design file (Opus5.5 templates, AI Transition templates); link it to them on the Dashboard, and match every future run to its feature when features share a Figma. | other | both | done 2026-12-08: this folder made their design home (`feature.json` › `design_for`: Opus = Photos & Videos screens, AI Transition = 1 Photo / 2-10 Photos screens, the rest shared); each feature's Design tab and Design bugs read it |

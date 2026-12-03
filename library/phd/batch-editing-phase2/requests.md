# Batch Editing Phase 2 — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
| REQ-001 | 2026-12-02 | user | 「請先把Batch Editing的test case rollback 回沒有phase 2的時候, 然後把phase 2的test case獨立出來放到PHDA 20.20.0這個版本底下」: phase 2 (27 1M) becomes its own feature, listed under PhotoDirector Android 20.20.0 (Kanban: 「Batch editing: add text, filter, backgound, sticker」, 「Batch editing UX Refinement」). The table starts from phd/batch-editing v14: its phase-2 rows (REQ-027, REQ-028 phase-2 answers, REQ-030 delete sections) and the 1/M wording of the ten 11/E rows phase 2 changed, renumbered TC-001 … (id-map.json in the first draft). Spec set 2026-12-02 copied from phd/batch-editing. Android only. | table | android | open (draft android 20261202-162746) |

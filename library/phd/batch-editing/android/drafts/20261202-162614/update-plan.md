# Update plan — phd/batch-editing / android: approved v14 → draft 20261202-162614

Request REQ-031 (user, 2026-12-02): 「請先把Batch Editing的test case rollback 回沒有phase 2的時候, 然後把phase 2的test case獨立出來放到PHDA 20.20.0這個版本底下」.

## What this draft does
- Back to the last table without phase 2 (v10, 2026-11-20, 177 rows, spec set 2026-11-09-figma), as 26'11/E.
- Kept from after v10, because they are the user's answers about 26'11/E behaviour: REQ-028 Q-15, Q-18 – Q-23 and
  REQ-029 (the 21st-photo toast). So TC-173 stays removed (no AI Exposure in batch) and the table has 176 rows.
- Every phase-2 row and requirement (REQ-027, REQ-030) moves to the new feature **phd/batch-editing-phase2**, listed
  under Android 20.20.0 (its draft 20261202-162746).

## Requirement changes
- Back to the v10 requirements (R-001 – R-241), with R-018, R-022, R-031, R-050, R-090, R-113, R-153, R-239 as ruled.
- Removed from this table (moved): R-242 – R-319 and the 「1/M」 notes on R-001, R-003, R-030, R-033, R-085, R-102, R-130.
- Q-15, Q-18 – Q-23 answered; Q-24 – Q-33 moved with phase 2. Open here: Q-6, Q-9, Q-10, Q-11, Q-14.

## Case changes
- Removed (89, moved to phd/batch-editing-phase2): TC-178 – TC-266.
- Modified (10, back to the 11/E wording of v10): TC-018, TC-022, TC-023, TC-028, TC-067, TC-080, TC-100, TC-140,
  TC-141, and TC-155 (with the Q-22 answer: ‹ drops the room's changes like ✕).
- Unchanged: 166. Total active: 176.

## Also changed
- `fixtures.md`: the phase-2 section moved to phd/batch-editing-phase2.
- `requests.md`: REQ-031 added; REQ-027 and REQ-030 marked superseded by REQ-031.
- Spec set 2026-12-02 stays in this feature for the v11 – v14 history; the new feature has its own copy.

## Questions for you
- None.

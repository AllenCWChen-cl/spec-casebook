# AI Edit Agent — request ledger

Every request that changes what this feature’s tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-03 | user | Check the [Inspiration] board (screenshot) on the S23, then file a bug for what does not follow it | run, ebug | android | done (2026-12-03): spot check `android/runs/2026-12-03-inspiration/`; drafts and review page `android/ebugs/2026-12-03-r1/` (ISS-AEA-01, ISS-AEA-02), filed PHA26V202P0008, PHA26V202P0009 on TR261202-0071 (spec screenshot attached, no Figma link) |

# Gen AI auto-save dialog — request ledger

Every request that changes what this feature’s tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-11-11 | user | Analyse the PM Figma page 「26 11E UIUX Revamp」 (UX-Issues, https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14451-2196) and generate test cases, one feature per requirement block, except 「Dialog when detect no UUID」 (「請分析這個figma裡面的功能並把他們生成test case, 請幫我拆成不同feature, 除了Dialog when detect no UUID不用」). This feature is the block 「Gen AI auto-save dialog」 (section 14451:2197 heading 14628:1320). The My AI Artwork blocks stay with `phd/my-ai-artwork-category-list`; the 「11/E 改為 TBD 項目」 blocks are not tabled (user confirmed the split). | table | android | open |
| REQ-002 | 2026-11-11 | user | Android table only (「只要Android」). | table | android | open |
| REQ-003 | 2026-12-03 | user | Run the table on the S23 (「在S23上執行 Gen AI auto save的test case」): round R1 on 20.19.5 (90201950), run plan `android/runs/RUN-PLAN-20261203-R1.md`. | run | android | done (2026-12-03, R1: 8 Pass, 2 Fail (question), 3 Blocked (question) — `android/runs/2026-12-03-r1/report.md`; Q-3 filed to PM as PHA26V202P0007 on TR261202-0071; ISS-GAD-02 (「OK」 vs 「Ok」) held on the review page) |

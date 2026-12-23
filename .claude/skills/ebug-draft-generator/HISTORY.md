# Why the rules exist

Provenance for the rules in this skill: who asked and what went wrong. Not needed to draft; read it when a rule
looks arbitrary or someone proposes dropping one. Add a line here, not in the instructions, when a rule changes.
`scripts/skill-lint.ts` does not check this file, so it may name products, features and tickets.

| Date | Rule | What showed it |
|---|---|---|
| 2026-08-27 | Spec Link lines, only the sheets the argument rests on | QA: dev cannot act on 「spec 12/E says X」 without opening 12/E |
| 2026-09-15 | Feature name mandatory in the Short Description | A batch needed 14 Short Descriptions fixed by hand; 10 of 10 lacked the `PDR-I 16.8.0 - ` prefix |
| 2026-09-16 | The scannable body (one sentence + 摘要) | User: managers and RDs find the short bugs on TR260915-0007 (DRI261890P0001, P0002, P0004, P0005) easier to read; a Traditional Chinese summary per section |
| 2026-10-21 | Reviewer rules 1–7, the basis rule, no `[UX]` on spec-driven findings | eBug reviewers and RD: too many AI-filed UX tickets |
| 2026-11-11 | URL alone on the line under `Spec Link:` | User: a URL on the label's line is hard to read and copy |
| 2026-11-11 | Text differs from the spec: RD or PM | User; past PowerDirector calls are in `library/pdr/profile/ebug-draft-generator.md` |
| 2026-11-26 | Translation problems go to PC-Doc | User moved three PM drafts of the Cinematic Reel R2 batch to PC-Doc |
| 2026-11-27 | A PM decision proposes a solution | User; `Proposal: Back from My Artwork returns to the Menu it was opened from (PM to confirm).` |
| 2026-12-01 | Skill rewritten for the spec agent v2, split into references | The body was the exploration suite's process (report ▲ rows, a knowledge-base ID column, a top-level `ebugs/` folder, `[AIFound]`) under an overlay that overrode it |
| — | Reconciliation is mandatory | A 16.7.0 batch dropped two findings from both the entries and the Not raised table, unnoticed for two days |
| — | `Device:` is the phone, never the host | A 16.7.0 batch stamped 24 iOS bugs with the Mac that drove the phone |
| — | S1 bar | A 24-entry batch with wrong billing, missing buttons and absent controls held no S1 |
| 2026-12-01 | `verify_ebug_drafts.py` skips the sheet-index checks when there is no `Figma/_index/` folder | Every spec agent v2 batch failed with 「unknown sheet」 lines the skill said to ignore, hiding real failures; a missing images folder was a traceback |
| 2026-12-23 | Severity defined: spec-stated is S2, S4 is not drafted | User: 「讓AI不要發S4, S4的bug RD基本不看」 and 「SPEC有明確定義要發S2」, the latter on DRA262612P0259 (shortest song 00:30, spec 「10 sec to 3 min」), filed as S3 |

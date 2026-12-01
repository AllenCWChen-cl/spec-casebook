# Decisions — design-check batch 2026-11-30 (drafting; no filing decisions yet)

User, 2026-11-30 (Design tab): 「mark everything as bug and file everything」 — all 33 items of `runs/2026-11-30-design/design/ebug-findings.md` are bugs to file.

Orchestrator brief, 2026-11-30: one problem = one eBug; the 「1 year」 / 「1 Year」 notice is filed and names the Cinematic Reel Creator task list too; the light-theme screens captured dark are one appearance bug, other items measured on those captures count only when theme-independent; result-page items (1036:3224 / 1285:13586) are another feature's page; dedupe per OS (Select All = DRA262609-0033). Filing target TR261125-0064, 16.9.0.2611251, Generic v16.9 (confirmed with `ecl_query.py tr`), ETHAN_HSU, [AIAgent], API. Not filed yet.

## Drafting calls

- **Merged (same problem, other screens or theme):** 4 + 32 (✕ icon); 5 + 11 (missing 「View」; 11 is the colour sampled where the button should be); 7 + 8 (「Delete」 size and weight: one label's text style); 9 + 10 + 15 + 20 + 28 (「Cancel」 weight and colour; 15/20/28 are the light frames, the blue-vs-primary-text part is theme-free); 12 + 16 (notice stays in edit mode); 13 + 19 (no bottom bar); 17 + 21 + 25 + 29 (thumbnail–text gap); 18 + 22 + 23 + 26 + 27 + 30 (selected-card state: grey outline and dimming).
- **Kept apart:** 1 (row titles Bold) and 2 (header tab Bold): different elements and styles.
- **Not drafted, same OS:** 6 + 24 → DRA262609-0033; 14 + 31 (appearance: light theme ignored on the Recent page, edit mode, cards and result page) → DRA262611P0352 (R1, this TR). The appearance bug the brief describes is already filed as P0352, so no new entry.
- **Dropped as theme-dependent:** the light-blue tint of a selected card on the light frames (part of 23, 30) and the black text colour of the light frames (15, 20, 28 as colours): they follow from P0352. Their theme-free parts are in ISS-RTM-37 and ISS-RTM-41.
- **Dropped, other feature:** the result page 1036:3224 / 1285:13586 (another feature's result page); no item from it was in the list.
- **Owner:** all RD. ISS-RTM-33 (「1 year」) is RD by the text rule (the Design states 「1 Year」; DRA262611P0082 already moved Video Enhance's copy to 「1 Year」); flip to PM if the Design should change instead.
- **Severity:** S2 for the missing 「View」 (major), S3 for the rest (S4 is almost never used in the pool).

## Filing (2026-11-30)

Coordinator, relaying the user (2026-11-30): 「file everything from recent task and cinematic reel creator」 — file the 12 drafted entries on TR261125-0064 (16.9.0.2611251), template Generic v16.9, Creator ETHAN_HSU, API; DRA262609-0033 and DRA262611P0352 stay off; no comments on existing tickets. Drafts filed as written (owners, severities and merges unchanged).

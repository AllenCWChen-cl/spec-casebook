# Why the rules exist

Provenance for the rules in this skill: who asked and what went wrong. Not needed to file; read it when a rule
looks arbitrary or someone proposes dropping one. Add a line here, not in the instructions, when a rule changes.
`scripts/skill-lint.ts` does not check this file, so it may name products, features and tickets.

| Date | Rule | What showed it |
|---|---|---|
| 2026-09-09 | Never file from a report; re-verify on the TR's build | A newer build had grown a rejection path no report mentioned |
| 2026-09-15 | Pre-filing format check; attachments staged before the Description is set | The 09-15 batch shipped 10 of 10 Short Descriptions without the product/version prefix and 4 of 10 without a feature name; its bug 1 went in with `DescHasImg:false` and had its description re-set before submit |
| 2026-09-16 | Check the template, not the product, for old ASP vs IF3 (`api-filing.md`) | TR260904-103 is a 3-digit old-ASP TR, so the September 2026 EDF batch went through the web form; as of 2026-09-16 the PowerDirector iOS 16.8 eBug template (23156) is on IF3: TR260915-0007 is a 4-digit TR and its bugs come back as DRI261890P0001, with the `P` separator. The AIFound pool (23323) was still old ASP, so both paths ran side by side on the same product |
| 2026-09-16 | Creator verified before filing and recorded after (`accounts-and-after.md`) | User: "Make sure the user is set correctly; the user name that is used should also be in the filing report just to be sure." Example of the two-name line: `Creator: ETHAN_HSU · filed via token of QA_CLAUDE1` |
| 2026-09-17 | Spec links from Figma in the browser pane (`filing-run.md`) | User signed in to the team project PowerDirector App (PDRM); the file used as the example was *Launcher/Template Page (UGC)* |
| 2026-09-17 | The desktop-click attachment route (`web-form.md`) | 27 of 27 attached on TR260911-068 |
| 2026-09-29 | Red 5px box drawn after scaling (`web-form.md`) | User; verified on the AI Mini Drama MD-13 sheet: 5 red rows on each edge |
| 2026-10-08 | The API cannot pull a ticket back; the user cancels by hand | Confirmed on the API test ticket DRI261894P0033 |
| 2026-10-08 | Correcting a filed IF3 ticket through Edit → Save (`web-form.md`) | Verified on DRI261894P0017 |
| 2026-10-19 | `dedupe` always flags (`!`) a shared quoted label or rare word pair (`dedupe.md`) | DRI261896P0059 ("More ideas + chip is missing above the input…") was filed although DRI261893-0057 ("Does not display "More ideas +" button…") was in the candidate pool: overlap was 2/9 = 22 %, under the 34 % cut |
| 2026-10-20 | Upload to the public code endpoint with `formDataPath=$.UploadFiles`, never `POST /IF3/api/Attachment/{JobID}` (`web-form.md`, `if3_api.md`) | The old call stored the file but never added it to `UploadFiles`, so RD saw no attachment: DRI261896P0043 and about 40 P-series bugs on DRI261894 – DRI261896. The skill named the old endpoint from 2026-10-07 to 2026-10-20 |
| 2026-10-27 | The log excerpt is shown on the review card (overlay rule 3) | A 10/27 batch attached a log the page then hid |
| 2026-11-03 | `BugBelong` sent in the web form's spelling (`api-filing.md` trap 5) | Tickets filed with `PCDoc` (DRA262610P0423, DRI261896P0016) reached the Doc team with BugBelong missing |
| 2026-11-03 | `create` and `readback` list the required template fields Create cannot set (`if3_api.md`) | OS Language was missing on 121 of 148 API-filed tickets on the PDR Mobile templates |
| 2026-11-06 | Ask the user which OS Language to tick when correcting an API-filed ticket (`web-form.md`) | DRA262610P0416: the Edit form refused Save without it; the user chose 「9 Languages」 |
| 2026-11-11 | Copy decisions falls back from `execCommand("copy")` to the Clipboard API to Cmd+C (`review-page.md`) | User: an app's preview pane refuses the Clipboard API; first built in `pdr/video-enhance/android/ebugs/2026-11-10-r1/generators/review.py` |
| 2026-11-19 | Whole pool, and every open ticket on the version read (`dedupe.md` › *Whole pool*, overlay rule 7) | The Video Enhance Android R2 batch was deduped against 90 candidates while the Android pool held 182: the feature term was the Short Description's feature name 「AI Video Enhance」, and `match` is a substring match, so every ticket titled 「Video Enhance: …」 or 「Video Enhancer: …」 was never fetched. Two open tickets that were fetched still ranked under the cut (「1 fps video opens with no fps chip selected」 vs DRA262611P0115 「A 1fps source has no selectable output frame rate」: 0 %; the trim-lag draft vs DRA262611P0113 「Clarification: allowed Preview delay while trimming」), so both were drafted again |
| 2026-11-25 | `Comparison:` rows in the Note when the reviewer asks (`SKILL.md` › *Writing the body*) | User, on DRA262611P0304 (sheet text vs app per language) |
| 2026-11-27 | The eBug template is the TR's own; `create` refuses another (`api-filing.md`) | Video Enhance R4 went to 「AIFound eBugs pool」 (23321) by mistake (DRA262611P0335 – P0337, cancelled and refiled as P0338 – P0340) while Q1 and every other bug on TR261125-0064 used 「Generic v16.9」 (23176) |
| 2026-11-27 | Ended tickets are judged by why they ended (`dedupe.md` › *Ended tickets: read why*) | User. DRA262611P0337 「wrong pool」 (cancelled, refiled as P0340) is a match through P0340, not a ruling; VDE261031P0006 was cancelled because the server refunds the credits after 2–3 hours, so the same symptom is a card only if credits stay charged past that |
| 2026-12-01 | Skill made product-neutral; `SKILL.md` cut to an entry file | Products' templates, pools and names moved to `library/<product>/profile/ebug-tr-filer.md`; the format-check table, order of work, spec links and traps moved to `references/format-check.md` and `references/filing-run.md` |

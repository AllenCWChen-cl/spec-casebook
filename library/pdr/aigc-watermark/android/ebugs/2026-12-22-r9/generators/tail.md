## Not raised (cited, ruled, held or for PM)

| Item | What | Why |
|---|---|---|
| TC-330, TC-336; O-43 | AI Style Transfer from PIP Photo has 5 tabs, from the main-track Photo 8 (also Trending, Body Effect, Background) | For PM (Knowledge Center): no spec states either set, and the extra tabs may be meant for the main track only. Question for the next draft. |
| TC-172, TC-178 (was ISS-AWA-31) | Video Edit by Chat on the first layer of the Video / PIP Video toolbars, not under Effects | For PM (Knowledge Center), Q-22: the Reel Creator half is DRA262612P0088 (NewCreated), where PM said it will reconsider the entry point. |
| Song C2PA of TC-119, TC-343, TC-351, TC-359 (was ISS-AWA-17) | AI Music Generator songs carry no manifest | For PM (Knowledge Center): Jira PDRA-649 puts audio in scope, the C2PA sheet lists the tool as 無簽章 and RD leaves it out of the feature. Question for the next draft. |
| TC-252 (was ISS-AWA-46) | Talking Avatar's Voice Changer sheet empty after a launch | Held: 3 of 3 on R7, not seen on R8 or R9 (sheet filled). The R7 frames stay in the R8 batch; recheck right after a launch. |
| TC-032, TC-033, TC-034, TC-110; O-9, O-11 | AI Storytelling fails on the app's 0.5 s polling (HTTP 429), 2 of 2; 2 × 25 credits not returned by 11:06 | DRA262612P0225 (TRCreated, fixed in 17.1.0.2612211) and DRA262612P0140 (Assigned, the charge). Cited. |
| TC-054, TC-057, TC-343, TC-351, TC-359 (dialog step); TC-055, TC-056, TC-128, TC-344, TC-345, TC-352, TC-353, TC-360, TC-361 Blocked upstream | Music 「Generate」 opens no 「AIGC Watermark」 dialog | DRA262611P0229, QA Propose Won't Fix, a ruling (KF-011). Dropped. |
| TC-202, TC-208 | Reel Creator not under Effects on the photo toolbars (Q-22) | DRA262612P0088 (NewCreated, PM). Cited. |
| TC-173, TC-179, TC-203, TC-209 | Clip-toolbar entries do not take the selected clip or photo | DRA262611P0342, cancelled as a ruling (KP-171). |
| TC-064, TC-067, TC-070, TC-073, TC-076, TC-295, TC-301, TC-307, TC-313, TC-319, TC-325, TC-331, TC-337 | No AI label in the editor preview (Q-10) | DRA262611P0224 (NewCreated, PM). Cited. |
| TC-157 and the export manifest steps of the rows above | Editor exports carry one CyberLink manifest Off and On (Q-13) | DRA262611P0322 (NewCreated, PM). Cited. |
| TC-008 | Switch On after a reset (Q-1) | DRA262611P0227 (NewCreated, PM). Cited. |
| TC-272, TC-273, TC-278, TC-279 | Text to Image from Tools drops the photo selection | Carried forward, not run: DRA262611P0345 (NewCreated). |
| TC-283, TC-289 | AI Cartoon / AI Sketch results not in My Artwork | DRA262611P0346 (NewCreated, PM). Cited. |
| TC-284, TC-285, TC-290, TC-291 | Leaving AI Cartoon / AI Sketch at the photo step lands in an empty editor | DRA262611P0347 (NewCreated, PM). Cited. |
| TC-296, TC-297, TC-302, TC-303 | Leaving Text to Speech keeps the added title | DRA262611P0348 (NewCreated, PM). Cited. |
| TC-314, TC-315 | Leaving AI Voice Changer leaves the clip selected | DRA262611P0349 (NewCreated, PM). Cited. |
| TC-367 | Back from Menu, My Artwork lands on Home | DRA262611P0350 (NewCreated, PM). Cited. |
| TC-159 | Entries missing from requirements.md › Entry points | Analysis gap for the next draft, not an app bug. |
| O-4 | Image to Video task list stayed on 「Processing…」 after a poll timeout until reopened | Held: seen once, after a network timeout. |
| O-6, O-10 | One Video Edit by Chat task with an empty thumbnail and no automatic copy | Held: seen once, the next task was right. |
| O-22 | Video Edit by Chat read 18 credits per second once, then 14 | Held: not reproduced in later opens and two relaunches. |
| O-37 | One Talking Avatar took 13.5 min in the server queue | Not a defect: one slow run against an average limit. |
| O-45 | The overlay bar on the timeline keeps the original photo after an AI Cartoon style is kept | Held: one project, not checked after reopening or on the main track. |
| O-1, O-7, O-8, O-17, O-18, O-28, O-44 | How the app and server behave | Knowledge (orchestrator's step). |
| TC-029 – TC-031, TC-109; TC-092, TC-095, TC-101, TC-103 – TC-105; TC-120 | Tool, model or lyrics path not offered on 2612161 | Blocked (test-data). |
| TC-044, TC-045, TC-052, TC-053, TC-079, TC-080 | Instagram share | Blocked (test-data): Instagram not installed. |

## Reconciliation against the report

333 rows: 251 Pass, 52 Fail (38 `question`, 13 `defect`, 1 `spec-addition`; 4 of the defects carried, not run), 30 Blocked (17 test-data, 13 defect); observations O-1 – O-53. 12 entries: 6 new, 1 redrafted, 4 seen again, 1 kept from R6. Against R8 (255 / 48 / 30): TC-042, TC-330, TC-336 and TC-368 fail now, and no row that failed on R8 passes.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| O-16, O-25 | observations | finding | ISS-AWA-52 |
| TC-042 | Fail | defect | ISS-AWA-53 |
| O-29, O-31 | observations | finding | ISS-AWA-54 |
| O-14 | observation | finding | ISS-AWA-55 |
| O-38, O-39 | observations | finding | ISS-AWA-56 |
| O-26 | observation | finding | ISS-AWA-57 |
| TC-368; O-49, O-52 | Fail | defect | ISS-AWA-42 |
| TC-198, TC-204, TC-210 (Pass) | template cover | — | ISS-AWA-50 |
| O-47 | observation | finding | ISS-AWA-51 |
| TC-126 | Fail | defect | ISS-AWA-32 |
| O-48 | observation | finding | ISS-AWA-45 |
| TC-114 (Pass) | not tried from the task list | — | ISS-AWA-44 kept from R6 |
| TC-330, TC-336; O-43 | Fail | question | for PM (Knowledge Center) |
| TC-172, TC-178 | Fail | question | for PM (Knowledge Center), Q-22 |
| TC-119, TC-343, TC-351, TC-359 (song C2PA) | Fail | defect | for PM (Knowledge Center) |
| TC-252 (Pass) | not reproduced | — | ISS-AWA-46 held |
| TC-032, TC-033, TC-034, TC-110; O-9, O-11 | Blocked | defect | cited: DRA262612P0225, DRA262612P0140 |
| TC-054, TC-057, TC-343, TC-351, TC-359 (dialog step) | Fail | defect | ruled: DRA262611P0229 |
| TC-055, TC-056, TC-128, TC-344, TC-345, TC-352, TC-353, TC-360, TC-361 | Blocked | defect | ruled: DRA262611P0229 |
| TC-202, TC-208 | Fail | question | cited: DRA262612P0088 |
| TC-173, TC-179, TC-203, TC-209 | Fail | question | ruled: DRA262611P0342 |
| TC-064, TC-067, TC-070, TC-073, TC-076 | Fail | question | cited: DRA262611P0224 |
| TC-295, TC-301, TC-307, TC-313, TC-319, TC-325, TC-331, TC-337 | Fail | question | cited: DRA262611P0224, DRA262611P0322 |
| TC-157 | Fail | question | cited: DRA262611P0322 |
| TC-008 | Fail | question | cited: DRA262611P0227 |
| TC-272, TC-273, TC-278, TC-279 | Fail | defect, carried | known: DRA262611P0345 |
| TC-283, TC-289 | Fail | question | cited: DRA262611P0346 |
| TC-284, TC-285, TC-290, TC-291 | Fail | question | cited: DRA262611P0347 |
| TC-296, TC-297, TC-302, TC-303 | Fail | question | cited: DRA262611P0348 |
| TC-314, TC-315 | Fail | question | cited: DRA262611P0349 |
| TC-367 | Fail | question | cited: DRA262611P0350 |
| TC-159 | Fail | spec-addition | analysis gap |
| TC-029, TC-030, TC-031, TC-109, TC-092, TC-095, TC-101, TC-103, TC-104, TC-105, TC-120 | Blocked | test-data | not raised (not offered) |
| TC-044, TC-045, TC-052, TC-053, TC-079, TC-080 | Blocked | test-data | not raised (Instagram) |
| O-4, O-6, O-10, O-22, O-45 | observations | finding / knowledge | held, seen once |
| O-37 | observation | finding | not raised (one slow run) |
| O-1, O-7, O-8, O-17, O-18, O-28, O-44 | observations | knowledge | knowledge step |
| O-13, O-20, O-24, O-27, O-30, O-32, O-34, O-35, O-40, O-41, O-50, O-53 | observations | environment | not raised |
| O-2, O-3, O-5, O-12, O-15, O-19, O-21, O-23, O-33, O-36, O-42, O-46, O-51 | observations | tooling | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | @ALL@ |

### Filing order

Nothing is filed until the review page's decisions come back.

| Order | Entry |
|---|---|
@ORDER@

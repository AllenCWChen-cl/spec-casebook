# AI Music Generator on Android — Samsung Galaxy A53, R2

**158 Pass, 41 Fail and 17 Blocked across 216 functional cases.** All 11 segments have results. The Not run and Inconclusive queues are empty. This repeat of the approved v1 table (REQ-005) used PowerDirector 17.1.0 build 2612211, TR261221-0046, on 24 December 2026. The 27 separate MUI cases remain on hold. This was a test build on Stage.

- **Current run** — 158 passed, nine failed pending product decisions, and ten were blocked. Five of these ten were blocked before execution by missing test data.
- **Carried from R1** — 32 failures and seven blocked cases had open tickets. These 39 results were retained without re-executing the cases. They account for most of the recorded failures.
- **Change from R1** — Eight previously inconclusive checks passed on newly generated material (TC-052, TC-060, TC-084/085, TC-092/093 and TC-114/115). TC-168 moved from Pass to Blocked because a server error could not establish the required content refusal. The other 207 outcomes stayed the same.

See the [run plan](../RUN-PLAN-20261224-R2.md), [case evidence index](results.csv) and [device checkpoints](run-state.md). All 1,151 evidence references on non-carried rows resolved locally.

## Findings and decisions

**One new draft for RD review.** [ISS-AMG-22](../../ebugs/2026-12-24-r2/20261224_eBug_drafts_AI-Music-Generator-R2_17.1.0.md) proposes S3 for music resuming after an apparent ending. Both TC-121 test songs resumed after gaps of 7.58–7.88 seconds. Observations O-11 and O-18 contain similar examples. The duplicate review covered 108 candidates, including 21 open, with no match. The draft passed the format check. The secondary validator requires Claude attribution and did not pass for this GPT-authored draft. The [local review page](../../ebugs/2026-12-24-r2/20261224_eBug_review_AI-Music-Generator-R2_17.1.0.html) contains one draft and its evidence. No ticket was filed or commented on.

Across 84 distinct new MP3s, seven of the 57 requested at 00:30 had an internal gap of at least one second below −55 dB followed by more music. None of the four at 01:00 or 23 at 01:30 met this condition. This screen identifies examples for review. The specification provides no corresponding silence limit. The same run also found duration variability. With 00:30 selected, 25 of 38 successful vocal-language checks ran longer than 40 seconds. Their case verdicts assess the requested voice and language. The team should track length separately from the gaps in ISS-AMG-22.

The [seven PM decisions](pm-questions.md) covering the nine current Fail rows remain unsent. They concern keyboard dismissal, the 5,000-character limit for pasted text and inserted tags, the empty photo picker, completion notices, the sort date for Favorite, and the landscape behavior of Rename and Search. Of 26 separate device questions, 24 were determined from device evidence, including applicable R1 checks. Q-4 (Jira images) and Q-15 (Report) were not reached.

The three current defect-related blocks depend on the missing demo. Six other blocks require a low balance, a refused input or an unavailable image. The final block concerns the absent info icon (Q-19).

## Generation, playback and credits

The A53 (SM-A5360, Android 15) ran the English Stage app on the Free QA account qau2 CLT. TC-160 first created two legacy songs in 17.0.0 build 2612161 and verified them after upgrading. The account moved from 24,696 to 24,266 credits, a net decrease of 430, including ten for legacy setup. Credit Details confirmed the refund for the first TC-073 attempt and the failed sixth item in TC-167. The other five TC-167 songs cost 25 credits in total. No payment was made.

All 78 generation waits closed. Five sequential three-photo trials in TC-216 averaged 49.857 seconds from Generate to confirmed playback, including time to enable playback. Upload time could not be separated. Audio checks combined playback of original QA material, listening and offline analysis. Hindi and Malay received additional language comparisons. There was no independent human listening or native-speaker review. For repeat runs, five new recipes cover an instrumental form, entering and leaving Credit Details, and reopening My AI Music. Their command sequences and argument substitution were checked offline. The new files have not yet been replayed as complete recipes on the phone.

## Coverage and limitations

The [local coverage page](screenshots/coverage.html) uses only the R2 results folder. It marks **81 of 94 control groups**, **4 of 4 input dismissals** and **31 of 34 flow arrows** through linked case results. It also reports 13 blocked and 34 excluded control groups, three blocked arrows and 31 of 70 specification annotations linked, including 22 exercised, one blocked and eight excluded.

Removing carried cases leaves **65 controls, 4 dismissals and 21 arrows** linked to current Pass or Fail rows. These counts are based on case links. The Android client wrote 3,428 entries in [actions.jsonl](actions.jsonl), while the renderer reads only taps.jsonl for individual tap proof. It therefore has no tap-level proof for this run. All 12 board images were present. Render checks in English and Traditional Chinese, light and dark, found no page overflow at 320, 375, 760 and 1100 px.

## Time and usage

The [per-case ledger](usage-by-case.csv) separates setup, each case, review and recovery, and wrap-up. Its Total including setup row gives the latest cutoff. Compare only R2 Codex usage. The generated usage section also includes Claude references from the separate A55 run.

**Setup through wrap-up, 09:11:11 to 14:25:12.706 Taipei time.** Across 1,865 Codex responses, R2 used 217,506,896 raw tokens, including 2,396,143 uncached inputs, 214,824,410 cache reads and 286,343 outputs. The weekly account-wide reading rose from 28% to 39% (+11 percentage points), including concurrent work. The five-hour counter was unavailable.

Wall time was 5 h 14 min 1.706 s (18,841.706 s). Active run time was 18,451.198 s, with 390.508 s of setup and wrap-up outside the activity log and no idle gap over 15 minutes. Measured device time was partial at 6,150.342 s across 3,411 matched actions, with 17 unmatched. The 78 closed generation waits occupied 3,837.779 s after merging overlaps. Device and wait times overlap with wall time and each other. The generated waits table sums individual jobs separately.

The earlier 14:19:41 reading marked device completion only. Its 196,855,641 raw tokens, 18,510.849 s wall time and 38% weekly account reading are already included in the wrap-up snapshot.

## Final device state and wrap-up

After the pre-reset log pull, only PowerDirector app data was cleared for the final fresh-state group. Permissions, Stage and the same Free account were restored. TC-178 verified both empty views in landscape. The Search Music notice stayed dismissed after Close. A history hint appeared only on the first return from generation. The last two songs cost five credits each. TC-155 verified both titles, durations and backup checksums before deleting only these two R2 songs. The 166 earlier MP3 filenames were unchanged.

The A53 ended on the empty Generated tab in English, portrait, with automatic rotation restored and media volume zero. The balance read 24,266 at 14:18 Taipei time. No task was active. The last log pull used --end and logcat status confirmed capture had stopped. No shared service was stopped.

The knowledge review closed I-409 through I-414, added KF-012 through KF-015 and KP-317, and validated 330 entries. The date used to sort Favorite remains disputed pending PM direction. The bilingual To do summary was verified for two versions with 14 steps and nine additional AT steps. The hub received 70 files (29 MB) and retained three newer R3 files.

Feature-wide cleanup, deduplication and older-media pruning were deferred while the separate A55 run was writing the same feature. No media was moved and 0 MB was freed. The wrap-up table below tracks the other review and delivery steps.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (216 rows of phase R2)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R2-a | 33 | 19 | 8 | 6 | 0 | 0 | 8 |
| R2-b | 22 | 16 | 4 | 2 | 0 | 0 | 3 |
| R2-c | 20 | 15 | 5 | 0 | 0 | 0 | 4 |
| R2-d | 20 | 20 | 0 | 0 | 0 | 0 | 0 |
| R2-e | 18 | 18 | 0 | 0 | 0 | 0 | 0 |
| R2-f | 24 | 17 | 1 | 6 | 0 | 0 | 2 |
| R2-g | 21 | 16 | 4 | 1 | 0 | 0 | 5 |
| R2-h | 18 | 11 | 7 | 0 | 0 | 0 | 5 |
| R2-i | 15 | 9 | 5 | 1 | 0 | 0 | 4 |
| R2-j | 16 | 12 | 4 | 0 | 0 | 0 | 4 |
| R2-k | 9 | 5 | 3 | 1 | 0 | 0 | 4 |
| **Total** | 216 | 158 | 41 | 17 | 0 | 0 | 39 |

By disposition: Fail: 32 defect, 9 question · Blocked: 10 defect, 1 question, 6 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:carried (run-log.ts report-tables: do not edit between the markers) -->
## Known failures carried forward (not run on this build)

| Case | Result | eBug (status when read) | Read | Last run in | What that run saw |
|---|---|---|---|---|---|
| TC-001 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page of AI Music Generator never opens: the card leads straight to the generator page. |
| TC-002 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001. |
| TC-186 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001: Back on the demo page cannot be tested (Back on the generator page: TC-187). |
| TC-006 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001: no 「Don’t show again」 to tick. |
| TC-010 | Fail | DRA262612P0255 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | ‹ on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab. |
| TC-187 | Fail | DRA262612P0255 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab; the same as ‹ (TC-010). |
| TC-189 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the larger text view open closes the whole generator page, not just the larger view, and the description is lost: the empty video editor (「Tap to insert media on main track.」) is shown with no leave dia… |
| TC-028 | Fail | DRA262612P0257 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Unselecting 「Drill」 also removes the word from inside 「Sexy Drill」 and unselects that tag. |
| TC-030 | Fail | DRA262612P0258 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The picked photos are numbered 「1」 and 「2」 in the grid, not 「01」 and 「02」. |
| TC-190 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the 「Language」 menu open leaves the whole AI Music Generator page instead of closing only the menu. |
| TC-046 | Fail | DRA262612P0259 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The shortest length is 00:30, not 00:10. |
| TC-061 | Fail | DRA262612P0259 (Assigned), DRA262612P0260 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The shortest song the build makes is about 30 seconds, not about 10. |
| TC-062 | Fail | DRA262612P0261 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Two of the six songs were the very same recording, both charged, and one was not made. |
| TC-064 | Fail | DRA262612P0262 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Generate does nothing and says nothing when the phone is offline. |
| TC-065 | Fail | DRA262612P0263 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | A song cut off by a network loss is shown as failed but its 5 credits are not returned. |
| TC-163 | Fail | DRA262612P0264 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | A request for a published song is refused with the wrong message: 「View Details」 opens 「An Error Has Occurred」 「Server error. |
| TC-197 | Blocked | DRA262612P0256 (Assigned), DRA262612P0264 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-163: the 「Try Different Content」 dialog could not be opened, because the refused song shows 「An Error Has Occurred」 instead, and TC-161 and TC-164 wait for RD's refused text. |
| TC-126 | Fail | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The ⋮ sheet has no 「Report」: it shows only 「Share」, 「Rename」 and 「Delete」. |
| TC-194 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the ⋮ sheet open closes My AI Music together with the sheet and lands on the generator page; only the sheet should close. 3 of 3 (Back twice, the phone's on-screen Back button once), on songs of two tas… |
| TC-134 | Blocked | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The ⋮ sheet has no 「Report」 on this build (TC-126, Fail), so there is nothing to open or leave. |
| TC-132 | Fail | DRA262612P0268 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The delete dialog's text is not the one the spec gives: it reads 「Songs irretrievable once deleted. |
| TC-196 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the 「Permanently Delete」 dialog open closes My AI Music together with the dialog and lands on the generator page; only the dialog should close. 3 of 3 (Back twice, the phone's on-screen Back button once… |
| TC-138 | Fail | DRA262612P0269 (Assigned), DRA262612P0270 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | 「Manage」 is missing on the empty 「Favorite」 tab instead of being shown dimmed, and the hint has no quotation marks around Favorite. |
| TC-140 | Fail | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | 「Report」 is missing from the ⋮ sheet on 「Favorite」, so three actions are offered instead of four. |
| TC-199 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the 「Sort By」 panel open closes My AI Music together with the panel and lands on the generator page; only the panel should close. 3 of 3 (Back twice, the phone's on-screen Back button once). |
| TC-154 | Fail | DRA262612P0272 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The sort icon disappears when 「Manage」 is on instead of being shown dimmed. |
| TC-148 | Fail | DRA262612P0271 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | With 「Manage」 on, 「Copy & Generate」 stays shown and works, and play is not dimmed. |
| TC-171 | Fail | DRA262612P0273 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | In landscape each open tag box shows only its first tag, stretched wide and cut off at the right, so no other tag can be reached. |
| TC-174 | Fail | DRA262612P0259 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The shortest length in landscape is 00:30, not 00:10 (same as portrait, TC-046, Q-2). |
| TC-179 | Fail | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The ⋮ sheet has no 「Report」, as in portrait (same defect as TC-126). |
| TC-180 | Blocked | DRA262612P0264 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-163: the 「Try Different Content」 dialog cannot be opened; the content-refused task there showed 「An Error Has Occurred」 and the only failed task in the list now is the 01:30 one cut off by airplane mode, w… |
| TC-201 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from Audio › AI Music Generator, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| TC-205 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from AI Magic › AI Music Generator in the editor, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| TC-209 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from the Music library's 「AI Music Generator」 tab, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| TC-213 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from 「Try it」 in Search Music, although it was never turned off on this account; the empty generator page (「Describe your idea」) opens instead (same cause as TC-001): defect. |
| TC-137 | Fail | DRA262612P0265 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | After the app data was cleared and the same account signed in again, My AI Music is empty: the tasks are not listed again, although the page says 「Tasks are stored on the cloud for 1 Year.」. |
| TC-120 | Fail | DRA262612P0269 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | 「Manage」 is missing on the empty 「Generated」 tab instead of being shown dimmed, the same as on the empty 「Favorite」 tab (TC-138). |
| TC-184 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001: the demo page does not open on this build. |
| TC-208 | Fail | DRA262612P0274 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The bubble 「Start creating with Lyria 3」 does not close when another part of the Music page is tapped; it stays over 「See All」 until the bubble itself is tapped or the page is left. |
<!-- /run-tables:carried -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-001 | carried | The demo page of AI Music Generator never opens: the card leads straight to the generator page. |
| Fail | defect | TC-010 | carried | ‹ on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab. |
| Fail | defect | TC-187 | carried | System Back on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab; the same as ‹ (TC-010). |
| Fail | defect | TC-189 | carried | System Back with the larger text view open closes the whole generator page, not just the larger view, and the description is lost: the empty video editor (「Tap to insert media on main track.」) is shown with no leave dia… |
| Fail | defect | TC-028 | carried | Unselecting 「Drill」 also removes the word from inside 「Sexy Drill」 and unselects that tag. |
| Fail | defect | TC-030 | carried | The picked photos are numbered 「1」 and 「2」 in the grid, not 「01」 and 「02」. |
| Fail | defect | TC-190 | carried | System Back with the 「Language」 menu open leaves the whole AI Music Generator page instead of closing only the menu. |
| Fail | defect | TC-046 | carried | The shortest length is 00:30, not 00:10. |
| Fail | defect | TC-061 | carried | The shortest song the build makes is about 30 seconds, not about 10. |
| Fail | defect | TC-062 | carried | Two of the six songs were the very same recording, both charged, and one was not made. |
| Fail | defect | TC-064 | carried | Generate does nothing and says nothing when the phone is offline. |
| Fail | defect | TC-065 | carried | A song cut off by a network loss is shown as failed but its 5 credits are not returned. |
| Fail | defect | TC-163 | carried | A request for a published song is refused with the wrong message: 「View Details」 opens 「An Error Has Occurred」 「Server error. |
| Fail | defect | TC-126 | carried | The ⋮ sheet has no 「Report」: it shows only 「Share」, 「Rename」 and 「Delete」. |
| Fail | defect | TC-194 | carried | System Back with the ⋮ sheet open closes My AI Music together with the sheet and lands on the generator page; only the sheet should close. 3 of 3 (Back twice, the phone's on-screen Back button once), on songs of two tas… |
| Fail | defect | TC-132 | carried | The delete dialog's text is not the one the spec gives: it reads 「Songs irretrievable once deleted. |
| Fail | defect | TC-196 | carried | System Back with the 「Permanently Delete」 dialog open closes My AI Music together with the dialog and lands on the generator page; only the dialog should close. 3 of 3 (Back twice, the phone's on-screen Back button once… |
| Fail | defect | TC-138 | carried | 「Manage」 is missing on the empty 「Favorite」 tab instead of being shown dimmed, and the hint has no quotation marks around Favorite. |
| Fail | defect | TC-140 | carried | 「Report」 is missing from the ⋮ sheet on 「Favorite」, so three actions are offered instead of four. |
| Fail | defect | TC-199 | carried | System Back with the 「Sort By」 panel open closes My AI Music together with the panel and lands on the generator page; only the panel should close. 3 of 3 (Back twice, the phone's on-screen Back button once). |
| Fail | defect | TC-154 | carried | The sort icon disappears when 「Manage」 is on instead of being shown dimmed. |
| Fail | defect | TC-148 | carried | With 「Manage」 on, 「Copy & Generate」 stays shown and works, and play is not dimmed. |
| Fail | defect | TC-171 | carried | In landscape each open tag box shows only its first tag, stretched wide and cut off at the right, so no other tag can be reached. |
| Fail | defect | TC-174 | carried | The shortest length in landscape is 00:30, not 00:10 (same as portrait, TC-046, Q-2). |
| Fail | defect | TC-179 | carried | The ⋮ sheet has no 「Report」, as in portrait (same defect as TC-126). |
| Fail | defect | TC-201 | carried | The demo page never opens from Audio › AI Music Generator, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-205 | carried | The demo page never opens from AI Magic › AI Music Generator in the editor, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-209 | carried | The demo page never opens from the Music library's 「AI Music Generator」 tab, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-213 | carried | The demo page never opens from 「Try it」 in Search Music, although it was never turned off on this account; the empty generator page (「Describe your idea」) opens instead (same cause as TC-001): defect. |
| Fail | defect | TC-137 | carried | After the app data was cleared and the same account signed in again, My AI Music is empty: the tasks are not listed again, although the page says 「Tasks are stored on the cloud for 1 Year.」. |
| Fail | defect | TC-120 | carried | 「Manage」 is missing on the empty 「Generated」 tab instead of being shown dimmed, the same as on the empty 「Favorite」 tab (TC-138). |
| Fail | defect | TC-208 | carried | The bubble 「Start creating with Lyria 3」 does not close when another part of the Music page is tapped; it stays over 「See All」 until the bubble itself is tapped or the page is left. |
| Fail | question | TC-011 |  | Tapping blank space outside the text box leaves the keyboard open. |
| Fail | question | TC-014 |  | The text box accepted a 5,010-character paste and displayed a warning instead of limiting input to 5,000. |
| Fail | question | TC-027 |  | Adding 「Acoustic」 at 4,998 characters leaves the description above its 5,000-character limit. |
| Fail | question | TC-029 |  | With no photo selected the bottom panel and 「Next」 are missing. |
| Fail | question | TC-056 |  | No completion message arrived, so there was no way to open My AI Music from it (Q-5). |
| Fail | question | TC-143 |  | “Newest” puts the song most recently added to Favorite first, while the most recently generated song ranks last. |
| Fail | question | TC-144 |  | “Oldest” puts the first song added to Favorite above the earliest generated song. |
| Fail | question | TC-183 |  | The full-screen Samsung keyboard hides both Rename buttons in landscape. |
| Fail | question | TC-185 |  | The landscape Music panel has no search field, so there is no way to display the required notice with its keyboard. |
| Blocked | defect | TC-002 | carried | Blocked by TC-001. |
| Blocked | defect | TC-003 |  | Blocked by TC-001 (DRA262612P0254). |
| Blocked | defect | TC-004 |  | Blocked by TC-001 (DRA262612P0254). |
| Blocked | defect | TC-186 | carried | Blocked by TC-001: Back on the demo page cannot be tested (Back on the generator page: TC-187). |
| Blocked | defect | TC-005 |  | Blocked by TC-001 (DRA262612P0254). |
| Blocked | defect | TC-006 | carried | Blocked by TC-001: no 「Don’t show again」 to tick. |
| Blocked | defect | TC-197 | carried | Blocked by TC-163: the 「Try Different Content」 dialog could not be opened, because the refused song shows 「An Error Has Occurred」 instead, and TC-161 and TC-164 wait for RD's refused text. |
| Blocked | defect | TC-134 | carried | The ⋮ sheet has no 「Report」 on this build (TC-126, Fail), so there is nothing to open or leave. |
| Blocked | defect | TC-180 | carried | Blocked by TC-163: the 「Try Different Content」 dialog cannot be opened; the content-refused task there showed 「An Error Has Occurred」 and the only failed task in the list now is the 01:30 one cut off by airplane mode, w… |
| Blocked | defect | TC-184 | carried | Blocked by TC-001: the demo page does not open on this build. |
| Blocked | question | TC-037 |  | Not applicable per Q-19. |
| Blocked | test-data | TC-048 |  | Not run by policy: needs low-balance (test-data: A53 Mine showed 24,696 credits during R2 setup, maximum price 30 and no low-balance test account available) |
| Blocked | test-data | TC-161 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-164 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-165 |  | Not run by policy: needs copyrighted-image (test-data: no image of a well-known copyrighted character provided (user, 2026-12-22)) |
| Blocked | test-data | TC-166 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-168 |  | TC-161 lacks the RD refused-content fixture. |
<!-- /run-tables:fails -->

<!-- run-tables:replay (run-log.ts report-tables: do not edit between the markers) -->
## Replay (67 rows had a replay list)

| What the result says | Rows | Results | Cases |
|---|---|---|---|
| 「Replayed from <run>」: played to the end, judged from its screenshots | 46 | 46 Pass | TC-188, TC-012, TC-015, TC-020, TC-022, TC-025, TC-033, TC-035, TC-036, TC-039, TC-040, TC-050, TC-053, TC-054, TC-192, TC-157, TC-122, TC-124, TC-193, TC-128, TC-129, TC-130, TC-195, TC-131, TC-158, TC-139, TC-142, TC-145, TC-146, TC-147, TC-141, TC-150, TC-182, TC-202, TC-204, TC-206, TC-207, TC-210, TC-211, TC-200, TC-214, TC-215, TC-135, TC-178, TC-212, TC-155 |
| 「Replay stopped at step N」: finished by hand | 18 | 18 Pass | TC-160 (step 12), TC-008 (step 5), TC-009 (step 18), TC-013 (step 26), TC-021 (step 37), TC-023 (step 60), TC-024 (step 73), TC-034 (step 3), TC-038 (step 35), TC-191 (step 50), TC-042 (step 3), TC-058 (step 8), TC-059 (step 42), TC-162 (step 11), TC-153 (step 5), TC-125 (step 31), TC-198 (step 21), TC-170 (step 37) |
| Had a list, the result names neither: run by hand | 3 | 3 Pass | TC-016, TC-026, TC-151 |
<!-- /run-tables:replay -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (78 recorded: 64.4 min, 1.2 min of it used for other rows, 2%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-160 | 0.7 | in-place | 0.0 |  | none planned |
| TC-049 | 0.8 | in-place | 0.6 | TC-050, TC-051 | none planned |
| TC-053 | 0.8 | left | 0.0 |  | none planned |
| TC-192 | 0.8 | left | 0.6 | TC-054 | none planned |
| TC-054 | 0.8 | in-place | 0.0 |  | none planned |
| TC-055 | 4.2 | left | 0.0 |  | none planned |
| TC-056 | 0.7 | left | 0.0 |  | none planned |
| TC-057 | 0.8 | in-place | 0.0 |  | none planned |
| TC-058 | 0.9 | in-place | 0.0 |  | none planned |
| TC-059 | 0.9 | in-place | 0.0 |  | none planned |
| TC-060 | 0.8 | in-place | 0.0 |  | none planned |
| TC-063 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-068 | 0.7 | in-place | 0.0 |  | none planned |
| TC-069 | 0.8 | in-place | 0.0 |  | none planned |
| TC-070 | 0.8 | in-place | 0.0 |  | none planned |
| TC-071 | 0.8 | in-place | 0.0 |  | none planned |
| TC-072 | 0.8 | in-place | 0.0 |  | none planned |
| TC-073 | 0.8 | in-place | 0.0 |  | none planned |
| TC-073 | 0.8 | in-place | 0.0 |  | none planned |
| TC-074 | 0.8 | in-place | 0.0 |  | none planned |
| TC-075 | 0.8 | in-place | 0.0 |  | none planned |
| TC-076 | 0.8 | in-place | 0.0 |  | none planned |
| TC-077 | 0.8 | in-place | 0.0 |  | none planned |
| TC-078 | 0.8 | in-place | 0.0 |  | none planned |
| TC-079 | 0.8 | in-place | 0.0 |  | none planned |
| TC-080 | 0.7 | in-place | 0.0 |  | none planned |
| TC-081 | 0.7 | in-place | 0.0 |  | none planned |
| TC-082 | 0.8 | in-place | 0.0 |  | none planned |
| TC-083 | 0.7 | in-place | 0.0 |  | none planned |
| TC-084 | 0.8 | in-place | 0.0 |  | none planned |
| TC-085 | 0.8 | in-place | 0.0 |  | none planned |
| TC-086 | 0.8 | in-place | 0.0 |  | none planned |
| TC-087 | 0.8 | in-place | 0.0 |  | none planned |
| TC-088 | 0.8 | in-place | 0.0 |  | none planned |
| TC-089 | 0.8 | in-place | 0.0 |  | none planned |
| TC-090 | 0.8 | in-place | 0.0 |  | none planned |
| TC-091 | 0.8 | in-place | 0.0 |  | none planned |
| TC-092 | 0.8 | in-place | 0.0 |  | none planned |
| TC-093 | 0.8 | in-place | 0.0 |  | none planned |
| TC-094 | 0.8 | in-place | 0.0 |  | none planned |
| TC-095 | 0.8 | in-place | 0.0 |  | none planned |
| TC-096 | 0.8 | in-place | 0.0 |  | none planned |
| TC-097 | 0.8 | in-place | 0.0 |  | none planned |
| TC-098 | 0.8 | in-place | 0.0 |  | none planned |
| TC-099 | 0.8 | in-place | 0.0 |  | none planned |
| TC-100 | 0.8 | in-place | 0.0 |  | none planned |
| TC-101 | 0.8 | in-place | 0.0 |  | none planned |
| TC-102 | 0.8 | in-place | 0.0 |  | none planned |
| TC-103 | 0.8 | in-place | 0.0 |  | none planned |
| TC-104 | 0.8 | in-place | 0.0 |  | none planned |
| TC-105 | 0.8 | in-place | 0.0 |  | none planned |
| TC-106 | 0.7 | in-place | 0.0 |  | none planned |
| TC-107 | 0.8 | in-place | 0.0 |  | none planned |
| TC-108 | 0.8 | in-place | 0.0 |  | none planned |
| TC-109 | 0.8 | in-place | 0.0 |  | none planned |
| TC-110 | 0.7 | in-place | 0.0 |  | none planned |
| TC-111 | 0.8 | in-place | 0.0 |  | none planned |
| TC-112 | 0.8 | in-place | 0.0 |  | none planned |
| TC-113 | 0.8 | in-place | 0.0 |  | none planned |
| TC-114 | 0.8 | in-place | 0.0 |  | none planned |
| TC-115 | 0.8 | in-place | 0.0 |  | none planned |
| TC-116 | 0.8 | in-place | 0.0 |  | none planned |
| TC-117 | 0.8 | in-place | 0.0 |  | none planned |
| TC-118 | 0.8 | in-place | 0.0 |  | none planned |
| TC-119 | 0.8 | in-place | 0.0 |  | none planned |
| TC-167 | 1.0 | in-place | 0.0 |  | none planned |
| TC-121 | 0.8 | in-place | 0.0 |  | none planned |
| TC-156 | 0.9 | in-place | 0.0 |  | none planned |
| TC-159 | 0.8 | in-place | 0.0 |  | none planned |
| TC-175 | 0.7 | in-place | 0.0 |  | none planned |
| TC-177 | 0.7 | in-place | 0.0 |  | none planned |
| TC-066 | 0.7 | in-place | 0.0 |  | none planned |
| TC-067 | 0.7 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (26: 24 determined, 2 not-reached)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-2 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-3 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-4 | not-reached |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-5 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-6 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-7 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-8 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-9 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-10 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-11 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-12 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-13 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-14 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-15 | not-reached |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-16 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-17 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-18 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-19 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-20 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-21 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-22 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-23 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-24 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-25 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-26 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (25: 10 finding, 4 knowledge, 3 environment, 7 tooling, 1 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | tooling | TC-016 | R2-a | fixed: R2-a reset and re-entered TC-016 text, captured TC-016-short and used it for judgment. A future replay still needs an empty prompt check. | R2-a-04 replay left TC-015’s 334 characters in the field for TC-016, giving 344/5000 when 「Warm piano」 was typed. |
| O-2 | tooling | TC-026 | R2-a | fixed: Performed both deletions using the on-screen keyboard and recorded both source strings and chip states. | TC-026 replay contained three screenshots but no delete actions. |
| O-3 | tooling | TC-033 | R2-b | fixed: The R2 evidence corrects each replay setup mismatch. No changes to the approved rows. R2 setup steps are recorded in actions.jsonl. | The R1 replay flow for TC-033 contained an extra pick before the two required picks. |
| O-4 | finding | TC-043 | R2-c | table: English strings are for the held MUI group. TC-043, TC-044 and TC-045 evaluate the default value only. | In ja-JP, ru-RU and ar-SA, the language values are localized correctly, but the generator still shows English labels including 「Vocal Gender」, 「Language」, 「Import Reference Image」… |
| O-5 | tooling | TC-056 | R2-c | none: Recorded TC-056 with Samsung Screen recorder (Media only). Left shared Appium and system processes intact. Recheck Appium recording after the Samsung idle process exits. | After a Samsung Media-only recording on the A53, Appium record start returns HTTP 500 with “killall: screenrecord: No such process” even after a UiAutomator2 restart. |
| O-6 | knowledge | TC-058 | R2-c | knowledge: I-411. The sanitized task record confirms image count and duration. Identical timestamps do not separate upload time. | Android 2612211 stores AI Music Generator metadata in the app shared files at AIMusicGenerator/Cache/ai_music_generator_task_cache.json. lyria3Run contains referenceImageCount, pr… |
| O-7 | finding | TC-216 | R2-c | knowledge: KF-008 and I-412. The 68.937-second result is separate short-duration evidence. DRA262612P0260 concerns overlong 30-second requests. | TC-216 trial 4 gave a 01:09 song (68.937 s measured by pull-songs.ts) from the same 01:30 prompt and three reference photos as three earlier 87–89 s songs. 21.06 s short. |
| O-8 | tooling | TC-084 | R2-d | fixed: scripts/song-check.ts now reports null for a non-finite mean. Verified NaN, infinity and finite means in isolation. Typecheck passed. Offline rerun on the same file succeeded with finite scores. | On TC-084, scripts/song-check.ts --force hi,en reported a non-finite mean log probability for English on a Hindi file. |
| O-9 | tooling | TC-076 | R2-d | fixed: vocal-task.steps waits up to 12 s for the title. tools/vocal-check.sh --resume-list continues from a matching open wait and checks only the newest task for failure. Verified TC-076 through TC-084. | TC-076 reached My AI Music before its title node appeared. |
| O-10 | finding | TC-086 | R2-e | ticket: DRA262612P0260 covers overlong songs at 00:30 (KF-008). Supplemental evidence only. | With 00:30 selected, 16 of 20 completed vocal songs exceeded 40 s. |
| O-11 | finding | TC-086 | R2-e | ebug: ISS-AMG-22. Related 2.02–6.21 second pauses in four vocal outputs. Track duration separately under DRA262612P0260. | Four new single-song MP3s contained a silent gap before music resumed. |
| O-12 | environment | TC-073 | R2-e | none: Transient Stage error. No missing credits, identical retry worked. Keep the list entry for failed-task checks. | TC-073 initial request at 10:43:38 showed Dec 24 - Failed and View Details → An Error Has Occurred / Server error. |
| O-13 | finding | TC-090 | R2-e | ticket: DRA262612P0260, additional duration evidence for KF-008. Voice, language and pricing are assessed separately. | At 00:30, 9 of 18 R2-e vocal songs exceeded 40 s. |
| O-14 | knowledge | TC-105 | R2-e | knowledge: KP-070 confirmed. Reopening Details restored December without changing the account. | At 12:16 CST, Mine > Credits > Details initially omitted December and began at 2026-11. |
| O-15 | environment | TC-088 | R2-e | none: No user-facing or charge discrepancy, no evidence the pre-generation parse error affected any song. | All 18 R2-e slices showed two CreditSystemManager JsonSyntaxException entries before the Generate press (Expected BEGIN_OBJECT but was STRING). |
| O-16 | finding | TC-117 | R2-f | ticket: DRA262612P0260. Additional KF-008 timing evidence. Assessed requested language, settings and playback independently. | In R2-f, five of ten 00:30 outputs exceeded 40 s: TC-106 40.098, TC-107 61.832, TC-111 46.054, TC-113 50.312, TC-117 62.642. |
| O-17 | knowledge | TC-114 | R2-f | knowledge: I-409 parked for KF-009 and Q-25. Voice precedence is a listening observation on these files only. | Q-25, KF-009. |
| O-18 | finding | TC-167 | R2-f | ebug: ISS-AMG-22. Another late return of music, after a 5.007-second pause in track 3. | TC-167 track 3 contains a 5.007 s internal gap from 29.788 to 34.796 s at −55 dB (FFmpeg silencedetect=n=-55dB:d=1). |
| O-19 | environment | TC-167 | R2-f | none: No demonstrated link between the pre-press parse messages and the single failure. TC-167 net cost and refund match. | In TC-106–119, the 2 CreditSystemManager JsonSyntaxException messages per case predate Generate. |
| O-20 | finding | TC-121 | R2-g | ticket: DRA262612P0260, lengths for two 30-second requests. The silent gaps are tracked separately. | KF-008 recurred on the new 00:30 instrumental pair for TC-121. scripts/pull-songs.ts measured 39.863 and 57.391 s for the two original picnic MP3s, shown as 00:40 and 00:57. |
| O-21 | spec | TC-123 | R2-g | table: R-066, TC-123. Keep continuous position updates during drag as an unsent PM question for the next Android draft. | TC-123 seek display updated at release. |
| O-22 | finding | TC-131 | R2-g | ticket: DRA262612P0267 covers the exported filename after Rename. No further report sent. | KP-087 confirmed after renaming picnic #2 to a long name and then Project 01. |
| O-23 | finding | TC-121 | R2-g | ebug: ISS-AMG-22, RD S3 draft, unintended ending then restarted audio in both TC-121 outputs. No ticket submitted. | The two TC-121 ukulele test files have a false ending. |
| O-24 | tooling | TC-177 | R2-i | none: The route verifies static percentages in each orientation, task count and billing. Paired landscape and portrait screenshots preserved all of these checks. No recording started and no shared service was changed. | Optional Appium recording for TC-177 returned HTTP 500 before Generate. forceRestart attempted to stop an absent screenrecord process on the A53. |
| O-25 | knowledge | TC-203 | R2-j | knowledge: I-414, qualifies KP-097 with the remaining length of the video. | Refines KP-097 on 2612211. |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R2-a | 0h 23m |
| R2-b | 0h 17m |
| R2-c | 0h 37m |
| R2-d | 0h 55m |
| R2-e | 0h 52m |
| R2-f | 0h 46m |
| R2-g | 0h 19m |
| R2-h | 0h 14m |
| R2-i | 0h 20m |
| R2-j | 0h 14m |
| R2-k | 0h 10m |
| **Total** (with the time before the first case and after the last) | 5h 08m |

Wall 5h 08m (2026-12-24T01:12Z → 2026-12-24T06:20Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R2-a | Codex | gpt-6.3-astra | 216 | 0.18 M | 0.00 M | 25.30 M | 0.03 M | 2.91 M |
| R2-b | Codex | gpt-6.3-astra | 138 | 0.12 M | 0.00 M | 13.28 M | 0.02 M | 1.58 M |
| R2-c | Codex | gpt-6.3-astra | 221 | 0.20 M | 0.00 M | 29.78 M | 0.03 M | 3.41 M |
| R2-d | Codex | gpt-6.3-astra | 136 | 0.14 M | 0.00 M | 14.79 M | 0.02 M | 1.74 M |
| R2-e | Codex | gpt-6.3-astra | 97 | 0.13 M | 0.00 M | 10.01 M | 0.01 M | 1.21 M |
| R2-f | Claude | claude-opus-5-6 | 23 | 0.00 M | 0.23 M | 4.91 M | 0.02 M | 0.87 M |
| R2-f | Codex | gpt-6.3-astra | 127 | 0.16 M | 0.00 M | 15.03 M | 0.02 M | 1.79 M |
| R2-g | Codex | gpt-6.3-astra | 148 | 0.15 M | 0.00 M | 16.97 M | 0.02 M | 2.00 M |
| R2-h | Codex | gpt-6.3-astra | 203 | 0.31 M | 0.00 M | 23.56 M | 0.03 M | 2.94 M |
| R2-i | Codex | gpt-6.3-astra | 156 | 0.15 M | 0.00 M | 17.46 M | 0.02 M | 2.04 M |
| R2-j | Claude | claude-opus-5-6 | 34 | 0.00 M | 0.39 M | 4.56 M | 0.02 M | 1.04 M |
| R2-j | Codex | gpt-6.3-astra | 104 | 0.12 M | 0.00 M | 11.47 M | 0.01 M | 1.39 M |
| R2-k | Claude | claude-opus-5-6 | 22 | 0.00 M | 0.04 M | 3.47 M | 0.01 M | 0.45 M |
| R2-k | Codex | gpt-6.3-astra | 86 | 0.12 M | 0.00 M | 8.15 M | 0.01 M | 1.02 M |
| wrap-up | Claude | claude-opus-5-6 | 2 | 0.00 M | 0.00 M | 0.36 M | 0.00 M | 0.05 M |
| wrap-up | Codex | gpt-6.3-astra | 64 | 0.13 M | 0.00 M | 12.47 M | 0.02 M | 1.55 M |
| **Total** | Codex | gpt-6.3-astra | 1696 | 1.91 M | 0.00 M | 198.28 M | 0.23 M | 23.59 M |
| **Total** | Claude | claude-opus-5-6 | 81 | 0.00 M | 0.67 M | 13.30 M | 0.05 M | 2.41 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it. Assumed, not set by the team: Codex: GPT-5 price ratios, scale 1 against Claude.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | A53 UID logs pulled and sliced by segment, including pre-clear R2-k-reset-20261224-141054. Final R2-k-20261224-141900 used --end. logcat status confirmed not running. Both final charges matched Credit Details and totalRemain. The TC-067 failure match came from a credit-history response. |
| ebug-drafts | done | One local RD S3 draft ISS-AMG-22 for O-23 with O-11 and O-18. Reconciled 216 rows and 25 observations. Strict format passed with zero warnings. Secondary verifier accepts only Claude and flags two GPT attribution checks. Independently verified reviewer, attachments and mapping. No filing. |
| ebug-dedupe | done | Android search covered 108 Music Generator candidates and all 21 open on 17.1.0. No match for internal silence followed by resumed music. Separate duration, filename, demo and empty-state evidence in ebugs/2026-12-24-r2/dedupe.txt. Carried cases excluded. |
| ebug-review-page | done | Generated the R2 review page from the draft. One card, two screenshots, sanitized log and file timings. Chrome checked all sections expanded at 320, 375, 600, 760 and 1100 px, light and dark, English UI with bilingual results. No overflow. Keyboard evidence navigation, 200% CSS zoom, input labels, base text contrast and page-lint passed. |
| questions | done | 26 device questions accounted for. 24 determined by device evidence including prior valid R1 outcomes. Q-4 Jira images and Q-15 Report remain not reached. Seven decisions cover nine question failures. See pm-questions.md for all unsent PM follow-ups. Approved table preview has zero tagged PM questions. |
| coverage | done | R2-only screenshots/coverage.html. 81/94 controls, 4/4 input dismissals, 31/34 arrows by linked results. Restricting to this run’s non-carried Pass/Fail rows gives 65, 4 and 21. Android records actions.jsonl, so no taps.jsonl proof. Checked both languages and themes in Chrome at 320, 375, 760 and 1100 px. |
| knowledge | done | A53 R2 I-409 through I-414 and O-1 through O-25 reviewed. Added KF-012–015 and KP-317, updated related entries. KF-012 disputed pending PM on favorite sorting. 330 entries validated. Preserved 45 unrelated inbox items. |
| usage | done | usage-by-case.csv and usage-baselines.json start at setup and include recovery and wrap-up. Use Codex-only R2 counts. The default combined ledger also picked up references from a concurrent A55 session. Weekly readings are account-wide, no 5-hour counter. |
| todo | done | Saved library/pdr/summary.android.json: 2 versions (14 steps), 9 AT steps, by Codex. |
| hub | done | Hub: sent 70 files (29 MB) to the hub. Kept the three newer R3 files on the hub (actions.jsonl, activity.log and results.csv). |
| recipes | done | Reviewed all repeats. Added generator setup (instrumental-form), credits-from-history and credits-from-mine, leave-credits-to-mine and reopen-my-music. Existing music-form.ts, vocal and description recipes and tools/vocal-check.sh cover the language and audio sequences. Entry, controls and picker paths are in open-generator, controls-pass and pick-three-photos. Keep Generate separate for price review and wait logging. Relaunch differs by locale. Samsung recorder placement and media scope require a visual check. |
| storage | **not done** | A separate A55 R3 run is writing to this feature. Deferred feature-wide log cleanup, deduplication and older-media pruning. Moved 0 files and freed 0 MB. |
<!-- /run-tables:wrapup -->

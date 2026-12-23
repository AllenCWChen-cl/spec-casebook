# pdr/ai-music-generator (android) — 2026-12-22-r1-full — report

Phase R1 of draft `drafts/20261222-104217` on the approved v1 table (243 rows; the 216 rows outside the 27 MUI rows), the first
run of this table and of the Lyria 3 form (REQ-003). Run plan: `../RUN-PLAN-20261222-R1.md`. Nothing was filed and no ticket
commented on: eBug drafts and the review page only.

- **Build:** PowerDirector 17.1.0 (2612211), TR261221-0046, installed over 17.0.0 (2612161).
- **Phone:** Samsung Galaxy A53 SM-A5360, adb R5CTB22S05Y, Android 15. The A55 on the same hub was not touched.
- **Server and account:** Stage; QA account qau2 CLT, Free. Credits 24,536 at the start, 24,046 at the end.
- **Run:** 2026-12-22 13:08 to 18:56 (UTC+8), 11 segments. App data cleared once in R1-a and twice in R1-k (18:36, 18:43).

## Result

151 Pass, 41 Fail (32 defect, 9 question), 16 Blocked, 8 Inconclusive.

- **Inconclusive, only a person can settle:** TC-052, TC-060, TC-114, TC-115 (by ear) and TC-084, TC-085 (Hindi), TC-092, TC-093 (Malay).
- **Blocked:** seven rows by the missing demo page (TC-002 to TC-006, TC-184, TC-186), TC-134 by the missing 「Report」, TC-197 and TC-180 by
  TC-163, TC-037 (no such control, Q-19), and TC-048, TC-161, TC-164, TC-165, TC-166 for a low balance or refused fixtures that were not there.
- The female and male voices of TC-068 to TC-105 were confirmed by the user by ear (REQ-004).

## Findings and eBug drafts

`../../ebugs/2026-12-22-r1/20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0.md`, with the review page
`20261222_eBug_review_AI-Music-Generator-R1_17.1.0.html` next to it: 21 cards, ISS-AMG-01 to ISS-AMG-21, all RD; the draft check
passes. No duplicate among the 87 AI Music tickets of the Android pool (`dedupe.txt`).

- **S2:** no demo page from any entry (01), system Back closes the page behind an open menu, sheet or dialog (03), the same song twice in
  one paid task (08), no refund after a network loss (10), My AI Music empty after an app-data clear (12), no 「Report」 (13), one tag per box
  in landscape (20).
- **S3 and S4:** the other 14; their list is in the draft.
- **Changed at the wrap-up:** TC-143, TC-144 and TC-029 are questions, not defects; TC-046, TC-061, TC-174 (the PM board states 10 sec) and
  TC-064 are defects.
- **For PM through Knowledge Center, not eBugs:** a message when the music is ready (Q-5), over 5,000 characters (Q-8), the offline text
  (Q-17), which side wins (Q-25), which time 「Newest」 / 「Oldest」 uses, and TC-011, TC-029, TC-183, TC-185.

## Coverage

`../../coverage.html`: controls 81 pressed, 13 blocked, 34 n/a; arrows 31 walked, 3 blocked; PM and Design notes 31 of 70 linked to a row
(22 ran, 1 blocked, 8 n/a), so 39 notes have no row link yet: a point for the next draft.

## Phone at the end

A53 on 2612211, Stage, English, signed in (Free), Launcher Home; My AI Music empty; volume 0; auto-rotate on; log capture stopped.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (216 rows of phase R1)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R1-a | 33 | 19 | 8 | 6 | 0 | 0 | 0 |
| R1-b | 22 | 16 | 4 | 2 | 0 | 0 | 0 |
| R1-c | 20 | 13 | 5 | 0 | 2 | 0 | 0 |
| R1-d | 20 | 18 | 0 | 0 | 2 | 0 | 0 |
| R1-e | 18 | 16 | 0 | 0 | 2 | 0 | 0 |
| R1-f | 24 | 16 | 1 | 5 | 2 | 0 | 0 |
| R1-g | 21 | 16 | 4 | 1 | 0 | 0 | 0 |
| R1-h | 18 | 11 | 7 | 0 | 0 | 0 | 0 |
| R1-i | 15 | 9 | 5 | 1 | 0 | 0 | 0 |
| R1-j | 17 | 13 | 4 | 0 | 0 | 0 | 0 |
| R1-k | 8 | 4 | 3 | 1 | 0 | 0 | 0 |
| **Total** | 216 | 151 | 41 | 16 | 8 | 0 | 0 |

By disposition: Fail: 32 defect, 9 question · Blocked: 10 defect, 1 question, 5 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-001 |  | The demo page of AI Music Generator never opens: the card leads straight to the generator page. |
| Fail | defect | TC-010 |  | ‹ on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab. |
| Fail | defect | TC-187 |  | System Back on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab; the same as ‹ (TC-010). |
| Fail | defect | TC-189 |  | System Back with the larger text view open closes the whole generator page, not just the larger view, and the description is lost: the empty video editor (「Tap to insert media on main track.」) is shown with no leave dia… |
| Fail | defect | TC-028 |  | Unselecting 「Drill」 also removes the word from inside 「Sexy Drill」 and unselects that tag. |
| Fail | defect | TC-030 |  | The picked photos are numbered 「1」 and 「2」 in the grid, not 「01」 and 「02」. |
| Fail | defect | TC-190 |  | System Back with the 「Language」 menu open leaves the whole AI Music Generator page instead of closing only the menu. |
| Fail | defect | TC-046 |  | The shortest length is 00:30, not 00:10. |
| Fail | defect | TC-061 |  | The shortest song the build makes is about 30 seconds, not about 10. |
| Fail | defect | TC-062 |  | Two of the six songs were the very same recording, both charged, and one was not made. |
| Fail | defect | TC-064 |  | Generate does nothing and says nothing when the phone is offline. |
| Fail | defect | TC-065 |  | A song cut off by a network loss is shown as failed but its 5 credits are not returned. |
| Fail | defect | TC-163 |  | A request for a published song is refused with the wrong message: 「View Details」 opens 「An Error Has Occurred」 「Server error. |
| Fail | defect | TC-126 |  | The ⋮ sheet has no 「Report」: it shows only 「Share」, 「Rename」 and 「Delete」. |
| Fail | defect | TC-194 |  | System Back with the ⋮ sheet open closes My AI Music together with the sheet and lands on the generator page; only the sheet should close. 3 of 3 (Back twice, the phone's on-screen Back button once), on songs of two tas… |
| Fail | defect | TC-132 |  | The delete dialog's text is not the one the spec gives: it reads 「Songs irretrievable once deleted. |
| Fail | defect | TC-196 |  | System Back with the 「Permanently Delete」 dialog open closes My AI Music together with the dialog and lands on the generator page; only the dialog should close. 3 of 3 (Back twice, the phone's on-screen Back button once… |
| Fail | defect | TC-138 |  | 「Manage」 is missing on the empty 「Favorite」 tab instead of being shown dimmed, and the hint has no quotation marks around Favorite. |
| Fail | defect | TC-140 |  | 「Report」 is missing from the ⋮ sheet on 「Favorite」, so three actions are offered instead of four. |
| Fail | defect | TC-199 |  | System Back with the 「Sort By」 panel open closes My AI Music together with the panel and lands on the generator page; only the panel should close. 3 of 3 (Back twice, the phone's on-screen Back button once). |
| Fail | defect | TC-154 |  | The sort icon disappears when 「Manage」 is on instead of being shown dimmed. |
| Fail | defect | TC-148 |  | With 「Manage」 on, 「Copy & Generate」 stays shown and works, and play is not dimmed. |
| Fail | defect | TC-171 |  | In landscape each open tag box shows only its first tag, stretched wide and cut off at the right, so no other tag can be reached. |
| Fail | defect | TC-174 |  | The shortest length in landscape is 00:30, not 00:10 (same as portrait, TC-046, Q-2). |
| Fail | defect | TC-179 |  | The ⋮ sheet has no 「Report」, as in portrait (same defect as TC-126). |
| Fail | defect | TC-201 |  | The demo page never opens from Audio › AI Music Generator, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-205 |  | The demo page never opens from AI Magic › AI Music Generator in the editor, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-209 |  | The demo page never opens from the Music library's 「AI Music Generator」 tab, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-213 |  | The demo page never opens from 「Try it」 in Search Music, although it was never turned off on this account; the empty generator page (「Describe your idea」) opens instead (same cause as TC-001): defect. |
| Fail | defect | TC-137 |  | After the app data was cleared and the same account signed in again, My AI Music is empty: the tasks are not listed again, although the page says 「Tasks are stored on the cloud for 1 Year.」. |
| Fail | defect | TC-208 |  | The bubble 「Start creating with Lyria 3」 does not close when another part of the Music page is tapped; it stays over 「See All」 until the bubble itself is tapped or the page is left. |
| Fail | defect | TC-120 |  | 「Manage」 is missing on the empty 「Generated」 tab instead of being shown dimmed, the same as on the empty 「Favorite」 tab (TC-138). |
| Fail | question | TC-011 |  | Tapping an empty area of the page does not close the keyboard. |
| Fail | question | TC-014 |  | A paste over the limit is neither cut nor refused: the box takes all 5,010 characters and flags them. |
| Fail | question | TC-027 |  | Step 1: Genre open with 4,998 characters: pass. |
| Fail | question | TC-029 |  | Add Media opens with no 「Upload up to 10 photos (0/10)」 panel and no 「Next」 until a photo is picked. |
| Fail | question | TC-056 |  | PowerDirector says nothing when the music is ready. |
| Fail | question | TC-143 |  | 「Newest」 sorts by when a song was marked as favorite, not by when it was made, so the song made last is at the bottom. |
| Fail | question | TC-144 |  | 「Oldest」 sorts by when a song was marked as favorite, not by when it was made, so the song made last (2. |
| Fail | question | TC-183 |  | In landscape the phone's full-screen keyboard hides the Rename dialog, so 「Cancel」 and 「OK」 cannot be tapped while it is open. |
| Fail | question | TC-185 |  | In landscape the Music library has no search box, so the 「Try it」 notice of Search Music can never be shown there. |
| Blocked | defect | TC-002 |  | Blocked by TC-001. |
| Blocked | defect | TC-003 |  | Blocked by TC-001: no demo video or sound button. |
| Blocked | defect | TC-004 |  | Blocked by TC-001: ‹ of the demo page cannot be tested (‹ of the generator page: TC-010). |
| Blocked | defect | TC-186 |  | Blocked by TC-001: Back on the demo page cannot be tested (Back on the generator page: TC-187). |
| Blocked | defect | TC-005 |  | Blocked by TC-001: no 「Try It Now」, and no demo page to come back to. |
| Blocked | defect | TC-006 |  | Blocked by TC-001: no 「Don’t show again」 to tick. |
| Blocked | defect | TC-197 |  | Blocked by TC-163: the 「Try Different Content」 dialog could not be opened, because the refused song shows 「An Error Has Occurred」 instead, and TC-161 and TC-164 wait for RD's refused text. |
| Blocked | defect | TC-134 |  | The ⋮ sheet has no 「Report」 on this build (TC-126, Fail), so there is nothing to open or leave. |
| Blocked | defect | TC-180 |  | Blocked by TC-163: the 「Try Different Content」 dialog cannot be opened; the content-refused task there showed 「An Error Has Occurred」 and the only failed task in the list now is the 01:30 one cut off by airplane mode, w… |
| Blocked | defect | TC-184 |  | Blocked by TC-001: the demo page does not open on this build. |
| Blocked | question | TC-037 |  | Not applicable: there is no ⓘ next to 「Import Reference Image(0/10) (Optional)」 (nothing in the picture or the page source), as the Design draws it (Q-19), so there is no hint to open. |
| Blocked | test-data | TC-048 |  | Not run by policy: needs low-balance (test-data: the account holds about 24,500 credits and no account with few credits is on the phone) |
| Blocked | test-data | TC-161 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-164 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-165 |  | Not run by policy: needs copyrighted-image (test-data: no image of a well-known copyrighted character provided (user, 2026-12-22)) |
| Blocked | test-data | TC-166 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
<!-- /run-tables:fails -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (86 recorded: 79.4 min, 1.3 min of it used for other rows, 2%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-049 | 0.7 | in-place | 0.5 | TC-050, TC-051 | none planned |
| TC-053 | 0.8 | in-place | 0.0 |  | none planned |
| TC-192 | 0.9 | in-place | 0.8 | TC-054 | none planned |
| TC-054 | 0.8 | in-place | 0.0 |  | none planned |
| TC-055 | 3.9 | in-place | 0.0 |  | none planned |
| TC-056 | 2.4 | in-place | 0.0 |  | none planned |
| TC-057 | 0.8 | in-place | 0.0 |  | none planned |
| TC-058 | 0.9 | in-place | 0.0 |  | none planned |
| TC-059 | 1.0 | in-place | 0.0 |  | none planned |
| TC-060 | 0.8 | in-place | 0.0 |  | none planned |
| TC-061 | 0.8 | in-place | 0.0 |  | none planned |
| TC-061 | 0.8 | in-place | 0.0 |  | none planned |
| TC-061 | 0.8 | in-place | 0.0 |  | none planned |
| TC-062 | 1.3 | in-place | 0.0 |  | none planned |
| TC-062 | 1.1 | in-place | 0.0 |  | none planned |
| TC-063 | 0.8 | in-place | 0.0 |  | none planned |
| TC-065 | 1.5 | in-place | 0.0 |  | none planned |
| TC-216 | 1.1 | in-place | 0.0 |  | none planned |
| TC-216 | 0.7 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 1.1 | in-place | 0.0 |  | none planned |
| TC-216 | 1.0 | in-place | 0.0 |  | none planned |
| TC-216 | 1.3 | in-place | 0.0 |  | none planned |
| TC-068 | 0.8 | in-place | 0.0 |  | none planned |
| TC-069 | 1.3 | in-place | 0.0 |  | none planned |
| TC-070 | 0.8 | in-place | 0.0 |  | none planned |
| TC-071 | 0.8 | in-place | 0.0 |  | none planned |
| TC-072 | 0.8 | in-place | 0.0 |  | none planned |
| TC-073 | 0.8 | in-place | 0.0 |  | none planned |
| TC-074 | 0.8 | in-place | 0.0 |  | none planned |
| TC-075 | 0.8 | in-place | 0.0 |  | none planned |
| TC-076 | 0.8 | in-place | 0.0 |  | none planned |
| TC-077 | 0.8 | in-place | 0.0 |  | none planned |
| TC-078 | 0.9 | in-place | 0.0 |  | none planned |
| TC-079 | 0.8 | in-place | 0.0 |  | none planned |
| TC-080 | 0.8 | in-place | 0.0 |  | none planned |
| TC-081 | 0.8 | in-place | 0.0 |  | none planned |
| TC-082 | 0.8 | in-place | 0.0 |  | none planned |
| TC-083 | 0.8 | in-place | 0.0 |  | none planned |
| TC-084 | 0.8 | in-place | 0.0 |  | none planned |
| TC-085 | 0.8 | in-place | 0.0 |  | none planned |
| TC-086 | 1.1 | in-place | 0.0 |  | none planned |
| TC-087 | 1.2 | in-place | 0.0 |  | none planned |
| TC-088 | 1.0 | in-place | 0.0 |  | none planned |
| TC-089 | 1.1 | in-place | 0.0 |  | none planned |
| TC-090 | 1.0 | in-place | 0.0 |  | none planned |
| TC-091 | 0.9 | in-place | 0.0 |  | none planned |
| TC-092 | 1.0 | in-place | 0.0 |  | none planned |
| TC-093 | 0.8 | in-place | 0.0 |  | none planned |
| TC-094 | 0.8 | in-place | 0.0 |  | none planned |
| TC-095 | 0.8 | in-place | 0.0 |  | none planned |
| TC-096 | 0.9 | in-place | 0.0 |  | none planned |
| TC-097 | 0.9 | in-place | 0.0 |  | none planned |
| TC-098 | 1.2 | in-place | 0.0 |  | none planned |
| TC-099 | 1.0 | in-place | 0.0 |  | none planned |
| TC-100 | 0.8 | in-place | 0.0 |  | none planned |
| TC-101 | 0.8 | in-place | 0.0 |  | none planned |
| TC-102 | 0.8 | in-place | 0.0 |  | none planned |
| TC-103 | 0.9 | in-place | 0.0 |  | none planned |
| TC-104 | 0.8 | in-place | 0.0 |  | none planned |
| TC-105 | 0.9 | in-place | 0.0 |  | none planned |
| TC-092 | 0.8 | in-place | 0.0 |  | none planned |
| TC-106 | 0.8 | in-place | 0.0 |  | none planned |
| TC-107 | 0.8 | in-place | 0.0 |  | none planned |
| TC-108 | 0.9 | in-place | 0.0 |  | none planned |
| TC-109 | 0.8 | in-place | 0.0 |  | none planned |
| TC-110 | 0.8 | in-place | 0.0 |  | none planned |
| TC-111 | 0.8 | in-place | 0.0 |  | none planned |
| TC-112 | 0.8 | in-place | 0.0 |  | none planned |
| TC-113 | 0.8 | in-place | 0.0 |  | none planned |
| TC-114 | 0.8 | in-place | 0.0 |  | none planned |
| TC-115 | 0.8 | in-place | 0.0 |  | none planned |
| TC-116 | 0.8 | in-place | 0.0 |  | none planned |
| TC-117 | 0.8 | in-place | 0.0 |  | none planned |
| TC-118 | 0.9 | in-place | 0.0 |  | none planned |
| TC-119 | 0.8 | in-place | 0.0 |  | none planned |
| TC-163 | 0.7 | in-place | 0.0 |  | none planned |
| TC-163 | 0.7 | in-place | 0.0 |  | none planned |
| TC-168 | 0.8 | in-place | 0.0 |  | none planned |
| TC-156 | 0.9 | in-place | 0.0 |  | none planned |
| TC-156 | 0.9 | in-place | 0.0 |  | none planned |
| TC-159 | 0.8 | in-place | 0.0 |  | none planned |
| TC-175 | 0.7 | in-place | 0.0 |  | none planned |
| TC-177 | 0.7 | in-place | 0.0 |  | none planned |
| TC-066 | 0.7 | in-place | 0.0 |  | none planned |
| TC-067 | 0.8 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (26: 24 determined, 2 not-reached)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-2 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-3 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-4 | not-reached |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-5 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-6 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-7 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-8 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-9 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-10 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-11 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-12 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-13 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-14 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-15 | not-reached |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-16 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-17 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-18 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-19 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-20 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-21 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-22 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-23 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-24 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-25 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-26 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (38: 14 finding, 14 knowledge, 3 environment, 5 tooling, 2 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | finding | TC-121 | R1-b | ebug: DRA262612P0265 (ISS-AMG-12) | After `pm clear` and signing in to the same account (qau2 CLT, 24,526 credits), My AI Music is empty (「No Generated Music」), still so after about 20 s and a second opening, althou… |
| O-2 | knowledge | TC-187 | R1-b | knowledge: KP-311 (KP-086 now up to 17.0.0) | contradicts KP-086 (which describes the page up to 17.0.0): on 17.1.0 the form is new (description box, Vocal, reference images, 01:30 default, 「Generate Song」 10 for 2 songs); op… |
| O-3 | knowledge | TC-015 | R1-b | knowledge: KF-007 | The box holds about 285 characters exactly on the A53 (six lines), so TC-015 needs about 330 characters to show the expand icon. |
| O-4 | environment | TC-001 | R1-b | none: slow Wi-Fi of the day, not the app | Slow Wi-Fi (17F_QA_Wifi_5G, about 140 KB/s measured while loading): AI Magic pictures took over a minute and the generator page showed a spinner for 5 to 35 s before its price. |
| O-5 | finding | TC-043 | R1-b | none: for the MUI rows, which are not in this phase; listed under Not raised in the drafts | In Japanese (2612211) these texts of the generator page are still English: the placeholder 「Describe the music, Instrumentation, mood, BPM, structure, and lyrics direction」, 「Voca… |
| O-6 | finding | TC-045 | R1-c | none: for the MUI rows, as O-5 | In Arabic (2612211) the 「Estimated song length」 label is pushed against its value and reads 「المدة المقدرة للأغنية01:30」 with no gap, at the right end of the row; the same labels… |
| O-7 | knowledge | TC-046 | R1-c | knowledge: KP-311 (KP-086 now up to 17.0.0) | AI Music Generator on 17.1.0 (2612211), contradicts KP-086 (17.0.0 values): length 00:30–03:00 (default 01:30), 1–6 songs at 5 credits each; description box 5000 characters; up to… |
| O-8 | knowledge | TC-043 | R1-c | knowledge: KF-002 | After a fresh launch the generator page shows a spinner and 「Generate Song」 with no price for a while: 23 s in English, over 12 s in Russian and Arabic, still spinning at the last… |
| O-9 | finding | TC-061 | R1-c | ebug: DRA262612P0260 (ISS-AMG-07) | Song length is mostly just under the setting but not always: with 「Estimated song length」 at 00:34 the same description gave a 61.4 s song (01:01) once and a 33.6 s one the next t… |
| O-10 | finding | TC-216 | R1-d | none: one time only, as KP-070; right on reopening | Credit Details opened once without the current month: at 14:44 the list began at 2026-11 although logcat getCreditHistory held the December lines; leaving and opening it again sho… |
| O-11 | knowledge | TC-049 | R1-d | knowledge: KP-311, KP-133, KP-096, KP-087, KP-114 | AI Music Generator on 17.1.0 (2612211): the 「Generating...」 dialog is in the page source (btn_go_to_my_ai_music, btn_generating_cancel; contradicts KP-133) and opens 1 to 2 s afte… |
| O-12 | knowledge | TC-065 | R1-d | knowledge: KF-003 | When the dialog reaches its end while it is still open (seen offline), the app opens My AI Music by itself; a press meant for the history icon then lands on the Home icon at the s… |
| O-13 | environment | TC-058 | R1-d | none: test pictures drawn for TC-058, kept in tools/neon-photos.py and recipes/add-neon-images.steps | No night-city photo was in the fixtures: three pictures were drawn (tools/neon-photos.py) and put in /sdcard/Pictures/neon-city on the A53; they are the first three tiles of Add M… |
| O-14 | environment | TC-216 | R1-d | none: random server failures, credits returned; rows re-run | 2 of 34 songs of this segment failed on the server after about 30 s with 「Server error. |
| O-15 | finding | TC-068 | R1-e | ebug: DRA262612P0260 (ISS-AMG-07) | Sung songs run well past the length asked: with 「Estimated song length」 00:30, 「Vocal」 on and one song, the 20 songs of TC-068 to TC-087 are 00:53 01:11 00:29 00:55 01:00 00:41 00… |
| O-16 | tooling | TC-068 | R1-e | knowledge: KF-011, with the user's listening check (REQ-004) | tools/song-check.py's pitch is that of the backing in these pop songs, not of the singer: Female songs read 110 to 394 Hz and Male songs 75 to 280 Hz, so its 165 / 200 Hz limits s… |
| O-17 | tooling | TC-084 | R1-e | knowledge: KF-010 | Whisper names Hindi songs as English (TC-084 en 0.89, TC-085 en 0.57) and writes an English translation of the lyrics; tools/song-two-languages.py, reading the song as each langua… |
| O-18 | finding | TC-090 | R1-f | ebug: DRA262612P0260 (ISS-AMG-07) | Adds to O-15: with 「Estimated song length」 00:30, 「Vocal」 on and one song, the 18 songs of TC-088 to TC-105 are 00:57 00:36 01:22 00:30 00:59 00:52 00:36 00:30 00:30 01:00 00:52 0… |
| O-19 | tooling | TC-101 | R1-f | knowledge: KF-011 | Adds to O-16: in the 18 songs of R1-e the pitch inside the sung words is 328 to 441 Hz for Female and 223 to 332 Hz for Male. |
| O-20 | tooling | TC-092 | R1-f | knowledge: KF-010 | Whisper tends to name Malay songs Indonesian (TC-092 id 0.84, its repeat id 0.96, TC-093 ms 0.59 / id 0.39), and forcing ms or id gives nearly the same text and score. |
| O-21 | finding | TC-197 | R1-f | ebug: DRA262612P0256 (ISS-AMG-03) | System Back with the 「An Error Has Occurred」 dialog of a failed song open in My AI Music closes the dialog and My AI Music together and lands on the generator page; expected only… |
| O-22 | finding | TC-168 | R1-g | ebug: DRA262612P0260 (ISS-AMG-07) | An instrumental song can be far longer than asked too: 「A calm solo piano piece about a quiet snowy morning」 with 「Vocal」 off, 「Estimated song length」 00:30 and one song came out… |
| O-23 | spec | TC-109 | R1-g | knowledge: KF-009; Q-25 in question-status.json, for PM | Which side wins when the description and the settings differ (Q-25), one song each on 2612211: the setting wins when the description only happens to be in another language (TC-106… |
| O-24 | finding | TC-127 | R1-g | ebug: DRA262612P0267 (ISS-AMG-14) | A renamed song is still shared under its old name: after 「Rename」 to 「Project 01」, ⋮ › 「Share」 offers 「2. |
| O-25 | knowledge | TC-126 | R1-h | knowledge: KP-087, KF-006 | My AI Music on 17.1.0 (2612211), contradicts KP-087 (its row menu on 17.0.0): the ⋮ sheet holds 「Share」, 「Rename」 and 「Delete」, and no longer 「Report」. |
| O-26 | finding | TC-132 | R1-h | knowledge: KP-087; Q-14 in question-status.json | Deleting a song in My AI Music also deletes its file from the phone's Music/cyberlink/PowerDirector/AI Music Generator folder: after TC-132 and TC-133 「3. |
| O-27 | finding | TC-139 | R1-h | none: no spec covers the list position; listed under Not raised | Going from 「Favorite」 back to 「Generated」 opens the list scrolled to the song that was on top of 「Favorite」 instead of the top of 「Generated」 or where it was left: with 「1. |
| O-28 | knowledge | TC-147 | R1-h | knowledge: KP-312 | The AI Music Generator pages follow only the phone's sensor: 「settings put system user_rotation 1」 does not turn them. |
| O-29 | knowledge | TC-149 | R1-h | knowledge: KF-005 | In 「Manage」 the share icon is dimmed as soon as a failed song (red triangle) is ticked, also together with finished ones, so 「Select All」 cannot share while the list holds a faile… |
| O-30 | tooling | TC-170 | R1-i | knowledge: KP-314 | device-android.ts type drops the end of a long text (374 characters: 323, 329 and 331 arrived, in both directions; parts of 100 arrive whole). |
| O-31 | knowledge | TC-185 | R1-j | knowledge: KP-312 | On Android the editor turns to landscape only when Preferences › 「Change UI Edit Mode」 is Landscape or Auto-rotate (⋯ in the editor › Preferences; default Portrait). |
| O-32 | knowledge | TC-212 | R1-k | knowledge: KF-001 | Search Music's notice 「Can't find the right music? |
| O-33 | finding | TC-135 | R1-k | knowledge: KP-313: another mp3 in an empty project also shows 00:00, so the editor's own behaviour (O-33-a, O-33-b) | In a project holding only a song (made by add in My AI Music opened from the AI Magic tab) the editor's total time reads 00:00 while the song plays (「00:19/00:00」, 「00:56/00:00」);… |
| O-34 | finding | TC-135 | R1-k | ebug: DRA262612P0267 (ISS-AMG-14) | A renamed song goes onto the timeline under its old name: 「1. |
| O-35 | knowledge | TC-203 | R1-k | knowledge: KP-097 | Add in My AI Music behaves by entry on 17.1.0: inside an open project it opens 「Select Range」 (start 00:00, length limited to what is left of the project, 「Import Full Song」 untic… |
| O-36 | spec | TC-201 | R1-k | none: the PM draws the mark, the Design does not; table wording for the next draft, listed under Not raised | PM draws a credit mark on the 「AI Music Generator」 button of the editor's Audio sheet; 17.1.0 shows none there or in the AI Magic sheet. |
| O-37 | knowledge | TC-208 | wrap-up | knowledge: KF-001 | The three hints, for Q-20 (17.1.0, fresh app data): 「Start creating with Lyria 3」 shows on the first opening of the Music page only, also when nothing closed it; 「Your generated m… |
| O-38 | knowledge | TC-066 | wrap-up | knowledge: KF-003 | When the 「Generating...」 dialog is left open until the end, the app opens My AI Music by itself, where the song is still dimmed for a few seconds; 「Manage」 is missing there until… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R1-a | 0h 32m |
| R1-b | 0h 17m |
| R1-c | 0h 54m |
| R1-d | 0h 01m |
| R1-e | 0h 00m |
| R1-f | 2h 28m |
| R1-g | 0h 19m |
| R1-h | 0h 19m |
| R1-i | 0h 28m |
| R1-j | 0h 20m |
| R1-k | 0h 13m |
| **Total** (with the time before the first case and after the last) | 5h 51m |

Wall 5h 51m (2026-12-22T05:07Z → 2026-12-22T10:58Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R1-a | Claude | claude-opus-5-6 | 137 | 0.00 M | 0.38 M | 26.50 M | 0.09 M | 3.60 M |
| R1-b | Claude | claude-opus-5-6 | 91 | 0.00 M | 0.44 M | 17.09 M | 0.09 M | 2.68 M |
| R1-c | Claude | claude-opus-5-6 | 236 | 0.00 M | 0.62 M | 46.43 M | 0.14 M | 6.12 M |
| R1-d | Claude | claude-opus-5-6 | 5 | 0.00 M | 0.02 M | 1.35 M | 0.01 M | 0.19 M |
| R1-f | Claude | claude-opus-5-6 | 514 | 0.00 M | 2.13 M | 97.17 M | 0.37 M | 14.22 M |
| R1-g | Claude | claude-opus-5-6 | 106 | 0.00 M | 0.60 M | 15.21 M | 0.08 M | 2.68 M |
| R1-h | Claude | claude-opus-5-6 | 67 | 0.00 M | 0.28 M | 10.21 M | 0.04 M | 1.58 M |
| R1-i | Claude | claude-opus-5-6 | 82 | 0.00 M | 0.23 M | 12.24 M | 0.05 M | 1.74 M |
| R1-j | Claude | claude-opus-5-6 | 72 | 0.00 M | 0.20 M | 9.74 M | 0.04 M | 1.42 M |
| R1-k | Claude | claude-opus-5-6 | 44 | 0.00 M | 0.15 M | 5.68 M | 0.02 M | 0.86 M |
| wrap-up | Claude | claude-opus-5-6 | 47 | 0.00 M | 0.55 M | 6.70 M | 0.05 M | 1.60 M |
| **Total** | Claude | claude-opus-5-6 | 1401 | 0.00 M | 5.59 M | 248.32 M | 0.97 M | 36.68 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | the last log pull, the live capture stopped (the platform file, step 7) |
| ebug-drafts | done | 21 drafts, all filed 2026-12-23 as DRA262612P0254 to P0274 |
| ebug-dedupe | done | 87 AI Music tickets of the Android pool, no duplicate; dedupe.txt |
| ebug-review-page | done | built and looked at 600 px wide (headless browser): 21 cards, 15 rows listed below |
| questions | done | question-status.json: 24 determined, Q-4 and Q-15 not reached; Q-5, Q-8, Q-17, Q-25 and the sort time (TC-143, TC-144) are for PM |
| coverage | done | 81 controls and 31 arrows ran, 13 and 3 blocked; 34 controls n/a |
| knowledge | done | KP-311 to KP-314 and KF-001 to KF-011 new; KP-086, 087, 096, 097, 133 corrected for 17.1.0; 13 entries added to or stamped; no open inbox item of this feature; check OK |
| usage | done | report.md: time and AI usage tables |
| todo | done | pdr android To do summary saved 2026-12-22 19:06: 2 versions, 13 steps, 9 AT steps; the save check passed |
| hub | done | sent 30 files (6 MB) to the hub |
| recipes | done | written: sign-in-after-clear, pick-three-photos (not played yet); left: 1-4 and 6-11 are open-generator + vocal-form plus the row's own menu position, held by tools/vocal-song.sh and tools/desc-song.sh; 5 is controls-pass; 14 is one text of its rows |
| storage | done | logs: 0 MB to clear; dedupe: up to 46 MB of identical files cloned |
<!-- /run-tables:wrapup -->

# pdr/aigc-watermark (android) — 2026-12-22-r9-full — report

Phase R9 of draft `drafts/20261201-130000` on the approved v10 table (333 rows, MUI aside), run in the **current run format**
(REQ-062: segment briefs, known failures carried, recipes and replay, other rows run during a generation's wait).
Run plan: `../RUN-PLAN-20261222-R9.md`. Nothing was filed and no ticket commented on: eBug drafts and the review page only.

- **Build:** PowerDirector 17.0.0 (2612161), TR261216-0056, the build R6, R7 and R8 ran.
- **Phone:** Samsung SM-A5560, adb R5CXA1FBTFJ, Android 17. The other phone on the hub was not touched.
- **Server and account:** Stage; qaapp.pdra@gmail.com, Pro test subscription bought again on the Play test sheet each time
  it lapsed (O-30, O-50, last at 17:01), credit packs on the same sheet.
- **Run:** 2026-12-22 09:03 → 17:09 (UTC+8), 14 segments, R9-h (one-way states and a fresh install) last.

## R9 against R8 (same build, same phone)

| | R8 (old format) | R9 (current format) |
|---|---|---|
| Pass / Fail / Blocked | 255 / 48 / 30 (none carried) | 251 / 52 / 30 (4 Fails carried, not run) |
| Wall time | 10h 17m | 8h 06m |
| AI steps / weighted tokens in the segments | 3,168 / 87.5 M with the wrap-up so far | 1,871 / 56.9 M, before the wrap-up |

Four rows that passed on R8 fail on R9, and no R8 failure passes:

- **TC-042** (defect): the Talking Avatar video saved with the watermark is darker and redder than the result (ISS-AWA-53).
- **TC-368** (defect): the Pro tab's My Artwork draws no Text to Image thumbnails; the local cache files it loads are gone
  (ISS-AWA-42).
- **TC-330, TC-336** (question): AI Style Transfer opened from a PIP Photo has no Trending, Body Effect and Background tabs.
  No spec states either set, so it is a PM question (O-43).

## Findings and eBug drafts

`../../ebugs/2026-12-22-r9/20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0.md`, with the review page
`20261222_eBug_review_AIGC-Watermark-R9_17.0.0.html` next to it: 12 cards, all RD, format check 0 errors. It replaces the R6,
R7 and R8 batches, none reviewed.

- **New:** ISS-AWA-52 (S2: a clip added to one project also lands in other saved projects), ISS-AWA-53 (above),
  ISS-AWA-54 (a bought credit pack arrives 12 min late with no message), ISS-AWA-55 (a paused song does not play again
  after the page is reopened), ISS-AWA-56 (Back on Text to Image history sometimes closes the tool too, 3 of 20),
  ISS-AWA-57 (S4: Generate active with no price while the credit server is slow).
- **Redrafted or seen again:** ISS-AWA-42; ISS-AWA-50, 51, 32, 45. **Kept, only seen on R6:** ISS-AWA-44.
- **For PM, not eBugs** (rule of 2026-12-22; none sent): the style tabs (O-43), whether songs carry C2PA (O-54) and the Video
  Edit by Chat half of Q-22 (O-54).
- **Not raised:** ISS-AWA-46 did not reproduce; O-6, O-10, O-22 and O-45 were seen once. Everything else is cited on an open
  Android ticket or closed by a ruling (`dedupe.txt`, the draft's *Not raised*).

`verify_ebug_drafts.py` flags three Spec Links that are not Figma links (toolbar sheet, C2PA sheet), as on R7 and R8.
The review page was checked in headless Chrome at 600 px with every section open: nothing runs past the right edge.

**AI Storytelling.** TC-032, TC-033, TC-034 and TC-110 are Blocked again (HTTP 429 on the app's own polling, 2 of 2 stories).
The 2 × 25 credits had not come back by 11:06. DRA262612P0225 is fixed in 17.1.0.2612211: these rows can run on that build.

## Coverage

`../../coverage.html`: controls 8 pressed / 32 n/a / 1 blocked of 41; arrows 9 walked / 1 blocked of 10; PM notes 32/32.

## AI usage

Account reading (6.25× Team seat, shared with other work): weekly 40 % at the start of R9-h (`runs/usage.jsonl`). The table
below counts the run's own messages.

## Not done at this wrap-up

- **Storage:** the iOS run `2026-12-21-r5-full` of this feature is still being written, so no log clean-up or dedupe ran.
- **Done after this report was first written:** knowledge processed (KP-305 to KP-310 added), To do summary refreshed, files sent to
  the hub, and R8's media (6,062 files, 2,490 MB) moved to the Trash (`run-media-prune-20261222`).

## Phone at the end

App data reset by R9-h (`pm clear` 17:05, logs pulled first), so no projects are left. Signed in, Pro, 327 credits, 「Remove
AIGC Watermark」 Off (read back after a relaunch), Launcher Home, English, Stage, volume 0. Last log pull
`logs/R9-h-20261222-170753`; logcat capture stopped.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (333 rows of phase R9)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R9-a | 7 | 7 | 0 | 0 | 0 | 0 | 0 |
| R9-b | 15 | 13 | 0 | 2 | 0 | 0 | 0 |
| R9-c | 16 | 12 | 0 | 4 | 0 | 0 | 0 |
| R9-d | 31 | 22 | 1 | 8 | 0 | 0 | 0 |
| R9-e | 13 | 9 | 0 | 4 | 0 | 0 | 0 |
| R9-f | 14 | 8 | 3 | 3 | 0 | 0 | 0 |
| R9-g | 30 | 21 | 7 | 2 | 0 | 0 | 0 |
| R9-i | 37 | 32 | 5 | 0 | 0 | 0 | 0 |
| R9-j | 24 | 20 | 4 | 0 | 0 | 0 | 0 |
| R9-k | 36 | 36 | 0 | 0 | 0 | 0 | 0 |
| R9-l | 36 | 20 | 16 | 0 | 0 | 0 | 4 |
| R9-m | 36 | 26 | 10 | 0 | 0 | 0 | 0 |
| R9-n | 35 | 24 | 5 | 6 | 0 | 0 | 0 |
| R9-h | 3 | 1 | 1 | 1 | 0 | 0 | 0 |
| **Total** | 333 | 251 | 52 | 30 | 0 | 0 | 4 |

By disposition: Fail: 13 defect, 1 spec-addition, 38 question · Blocked: 13 defect, 17 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:carried (run-log.ts report-tables: do not edit between the markers) -->
## Known failures carried forward (not run on this build)

| Case | Result | eBug (status when read) | Read | Last run in | What that run saw |
|---|---|---|---|---|---|
| TC-272 | Fail | DRA262611P0345 (NewCreated) | 2026-12-22 | 2026-12-21-r8-full | The editor comes back with the selection dropped: after Text to Image's ‹ the main-track keyboard photo is no longer selected (global toolbar Edit / Audio / Text / Overlay / Effects instead of the photo toolbar, no sele… |
| TC-273 | Fail | DRA262611P0345 (NewCreated) | 2026-12-22 | 2026-12-21-r8-full | System Back drops the selection too: after Back on Text to Image the editor shows the global toolbar with nothing selected, where the row expects the keyboard photo still selected; known, DRA262611P0345 (open; as R5, R6… |
| TC-278 | Fail | DRA262611P0345 (NewCreated) | 2026-12-22 | 2026-12-21-r8-full | The editor comes back with the selection dropped: after Text to Image's ‹ the overlay thermos photo is no longer selected (global toolbar, no PIP selection frame on the preview or the timeline), where the row expects th… |
| TC-279 | Fail | DRA262611P0345 (NewCreated) | 2026-12-22 | 2026-12-21-r8-full | System Back drops the selection too: after Back on Text to Image the editor shows the global toolbar with nothing selected, where the row expects the overlay photo still selected; known, DRA262611P0345 (open; as R5, R6). |
<!-- /run-tables:carried -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-042 |  | The saved video's colours change: with the switch Off the whole picture is saved darker and redder than the result (the row expects the rest of the video unchanged); the AI label itself is right. |
| Fail | defect | TC-054 |  | No 「AIGC Watermark」 dialog opens: with the switch Off, 「Generate for ◆ 10」 starts the generation at once. |
| Fail | defect | TC-057 |  | Step 1 (dialog closes): defect, there is no dialog to answer: 「Generate for ◆ 10」 went straight to the popup (TC-054, DRA262611P0229 Won't Fix, KF-011). |
| Fail | defect | TC-119 |  | The prompt-only song carries no C2PA manifest: c2patool 0.29.0 says 「Error: No claim found」, where one valid CyberLink manifest marking the content as AI-generated is expected. |
| Fail | defect | TC-126 |  | The AI Voice Changer asset carries no C2PA manifest, while the sheet expects a CyberLink signature (Apt1 VoiceChangerV2 有簽章). |
| Fail | defect | TC-272 | carried | The editor comes back with the selection dropped: after Text to Image's ‹ the main-track keyboard photo is no longer selected (global toolbar Edit / Audio / Text / Overlay / Effects instead of the photo toolbar, no sele… |
| Fail | defect | TC-273 | carried | System Back drops the selection too: after Back on Text to Image the editor shows the global toolbar with nothing selected, where the row expects the keyboard photo still selected; known, DRA262611P0345 (open; as R5, R6… |
| Fail | defect | TC-278 | carried | The editor comes back with the selection dropped: after Text to Image's ‹ the overlay thermos photo is no longer selected (global toolbar, no PIP selection frame on the preview or the timeline), where the row expects th… |
| Fail | defect | TC-279 | carried | System Back drops the selection too: after Back on Text to Image the editor shows the global toolbar with nothing selected, where the row expects the overlay photo still selected; known, DRA262611P0345 (open; as R5, R6). |
| Fail | defect | TC-343 |  | No 「AIGC Watermark」 dialog opens from Global › Audio › AI Music Generator: with the switch Off, 「Generate for ◆ 5」 starts the generation at once (DRA262611P0229 Won't Fix, KF-011, as the primary entry TC-054), and the s… |
| Fail | defect | TC-351 |  | No 「AIGC Watermark」 dialog opens from Global › AI Magic › AI Music Generator: with the switch Off, 「Generate for ◆ 5」 starts the generation at once (DRA262611P0229 Won't Fix, KF-011, as TC-054 / TC-343), and the song ca… |
| Fail | defect | TC-359 |  | No 「AIGC Watermark」 dialog opens from Global › Audio › Music › AI Music Generator: with the switch Off, 「Generate for ◆ 5」 starts the generation at once (DRA262611P0229 Won't Fix, KF-011, as TC-054 / TC-343 / TC-351), a… |
| Fail | defect | TC-368 |  | My Artwork opened from the Pro tab draws no Text to Image thumbnails, while AI Magic › My Artwork draws them, so the two pages do not show the same tiles (draft ISS-AWA-42; R6 / R7 the same, R8 drew them). |
| Fail | spec-addition | TC-159 |  | Entries that open this table's tools are still not under requirements.md › ### Entry points (gaps for the next draft, the same as R8): Launcher small shortcuts page 1 Image to Video (HOT) / Character Motion Swap / Reel… |
| Fail | question | TC-070 |  | No AI label in the editor preview during the first two seconds of a project with AI Anime content (switch Off); rests on Q-10 (the editor-preview label is an assumption) → PM. |
| Fail | question | TC-064 |  | No AI label in the editor preview during the first two seconds of a project with AI Text to Speech content (switch Off); rests on Q-10 (the editor-preview label is an assumption) → PM. |
| Fail | question | TC-067 |  | No AI label in the editor preview during the first two seconds of a project with AI Voice Changer content (switch Off); rests on Q-10 (the editor-preview label is an assumption) → PM. |
| Fail | question | TC-073 |  | No AI label in the editor preview during the first two seconds of a project with AI Cartoon content (switch Off); rests on Q-10 (the editor-preview label is an assumption) → PM. |
| Fail | question | TC-076 |  | No AI label in the editor preview during the first two seconds of a project with AI Sketch content (switch Off); rests on Q-10 (the editor-preview label is an assumption) → PM. |
| Fail | question | TC-157 |  | Every editor export read carries one CyberLink C2PA manifest, switch Off and On alike; the spec does not say whether it should (Q-13, filed to PM as DRA262611P0322), so the row records it as a question. c2patool (tools/… |
| Fail | question | TC-172 |  | Video Edit by Chat is not under the clip toolbar's 「Effects」 (the toolbar sheet's Video › Effects, 8/M); 2612161 has it on the Video toolbar's first layer, between 「Split」 and 「Volume」, as in R6 – R8 (Q-22, drafted as I… |
| Fail | question | TC-173 |  | The page opened from the selected clip shows no source: the selected U_20250224163404216.mp4 (non-AI, 6.78 s, 480×640 portrait shown, 30 fps, on the main track) is not brought in. |
| Fail | question | TC-178 |  | Video Edit by Chat is not under the PIP clip toolbar's 「Effects」 (the toolbar sheet's PIP Video › Effects, 7/E); 2612161 has it on the PIP Video toolbar's first layer, between 「Split」 and 「Volume」, as in R6 – R8 (Q-22,… |
| Fail | question | TC-179 |  | The page opened from the selected overlay clip shows no source: the overlay clip U_1620580704931375023.mp4 (non-AI, 320×568, 29.97 fps, 21.15 s by ffprobe in R8) is not brought in. |
| Fail | question | TC-202 |  | Cinematic Reel Creator (「Reel Creator」 on 17.0.0) is not under the photo toolbar's 「Effects」, where the toolbar sheet places it (Photo › Effects, 7/E); it is on the Photo toolbar's first layer instead (Q-22, as R6 – R8… |
| Fail | question | TC-203 |  | The page opened from the selected photo shows no source: the selected thermos photo (DCIM/Camera/20250227_113709.jpg, main track) is not brought in, so nothing on the page can match it. |
| Fail | question | TC-208 |  | Cinematic Reel Creator (「Reel Creator」 on 17.0.0) is not under the PIP photo toolbar's 「Effects」, where the toolbar sheet places it (PIP Photo › Effects, 7/E); it is on the PIP Photo toolbar's first layer instead (Q-22,… |
| Fail | question | TC-209 |  | The page opened from the selected overlay photo shows no source: the thermos photo (DCIM/Camera/20250227_113709.jpg, overlay track) is not brought in, so nothing on the page can match it. |
| Fail | question | TC-283 |  | An AI Cartoon result is not listed in My Artwork: AI Magic › My Artwork has no AI Cartoon category, so there is no result page and no 「Save」; the result lives only as the style on the project's photo. |
| Fail | question | TC-284 |  | Leaving AI Cartoon at its photo step lands in an empty editor, not on the AI Magic tab: ‹ on the Add Media page that 「Try It Now」 opens shows an empty editor (「Tap to insert media on main track.」, 00:00/00:00), whose ⌂… |
| Fail | question | TC-285 |  | System Back at AI Cartoon's photo step lands in an empty editor, not on the AI Magic tab, as ‹ does (TC-284): Back on the Add Media page after 「Try It Now」 shows 「Tap to insert media on main track.」, 00:00/00:00; left w… |
| Fail | question | TC-289 |  | An AI Sketch result is not listed in My Artwork: AI Magic › My Artwork has no AI Sketch category, so there is no result page and no 「Save」; the result lives only as the style on the project's photo. |
| Fail | question | TC-290 |  | Leaving AI Sketch at its photo step lands in an empty editor, not on the AI Magic tab: ‹ on the Add Media page that 「Try It Now」 opens shows an empty editor (「Tap to insert media on main track.」, 00:00/00:00); left with… |
| Fail | question | TC-291 |  | System Back at AI Sketch's photo step lands in an empty editor, not on the AI Magic tab, as ‹ does (TC-290): Back on the Add Media page after 「Try It Now」 shows 「Tap to insert media on main track.」, 00:00/00:00; left wi… |
| Fail | question | TC-295 |  | The editor preview shows no AI label while the Text to Speech content plays (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322),… |
| Fail | question | TC-296 |  | Leaving Text to Speech with ‹ leaves a new text title on the timeline: the entry adds a title before the voice panel, and after typing 「Second line for the back test.」 (setval), ✓ and ‹ on 「Select Voice」 the title stays… |
| Fail | question | TC-297 |  | System Back on 「Select Voice」 leaves the new text title on the timeline too, as ‹ does (TC-296): after typing 「Third line for the system back test.」, ✓ and Back, the title stays at the playhead on the overlay track (pro… |
| Fail | question | TC-301 |  | The editor preview shows no AI label while the Text to Speech content plays (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322),… |
| Fail | question | TC-302 |  | Leaving Text to Speech with ‹ leaves a new text title on the timeline, as from Text › Text to Speech (TC-296): after typing 「Second line for the back test.」 (setval), ✓ and ‹ on 「Select Voice」 the title stays at the pla… |
| Fail | question | TC-303 |  | System Back on 「Select Voice」 leaves the new text title on the timeline too, as ‹ does (TC-302): 「Third line for the system back test.」 stays at the playhead on the overlay track (project 00:06 → 00:16, playhead 00:11),… |
| Fail | question | TC-307 |  | The editor preview shows no AI label while the Text to Speech content plays (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322),… |
| Fail | question | TC-313 |  | The editor preview shows no AI label while the AI-voiced clip plays (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322), as R6 –… |
| Fail | question | TC-314 |  | Leaving AI Voice Changer (Global › Audio) with ✕ leaves the main clip selected although nothing was selected before: the entry selects the clip under the playhead, and the editor comes back with U_20250224163404216.mp4… |
| Fail | question | TC-315 |  | Leaving AI Voice Changer (Global › Audio) with system Back leaves the main clip selected although nothing was selected before, as ✕ does (TC-314): nothing selected with the Global toolbar (TC-315-before) → panel, 「Voice… |
| Fail | question | TC-319 |  | The editor preview shows no AI label while the AI-voiced overlay clip plays (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322),… |
| Fail | question | TC-325 |  | The editor preview shows no AI label while the AI-voiced audio clip plays (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322), as… |
| Fail | question | TC-330 |  | From PIP Photo the AI Style Transfer panel lacks three category tabs that the primary entry (Photo › Portrait, looked at on the same build and photo at 16:17) has: PIP Photo shows Favorites, AI Anime, AI Cartoon, AI Ske… |
| Fail | question | TC-331 |  | The editor preview shows no AI label while the AI Cartoon photo shows (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322), as R6… |
| Fail | question | TC-336 |  | From PIP Photo the AI Style Transfer panel lacks three category tabs that the primary entry (Photo › Portrait, looked at on the same build and photo at 16:17) has: PIP Photo shows Favorites, AI Anime, AI Cartoon, AI Ske… |
| Fail | question | TC-337 |  | The editor preview shows no AI label while the AI Sketch photo shows (step 3, Q-10, the open question DRA262611P0224), and whether the export should carry a manifest is left to PM (step 9, Q-13, DRA262611P0322), as R6 –… |
| Fail | question | TC-367 |  | System Back from My Artwork opened through ☰ Menu returns to the Launcher's Home tab with the menu closed, not to the ☰ Menu it was opened from (as R6 – R8). |
| Fail | question | TC-008 |  | After a reset 「Remove AIGC Watermark」 reads On, signed out and signed in, where the row expects Off (Q-1; DRA262611P0227, PM: On by default on a fresh install; KF-028). |
| Blocked | defect | TC-032 |  | Blocked: no AI Storytelling result could be made on 17.0.0 (2612161) (upstream defect, DRA262612P0140 / DRA262612P0225, KP-175; same as R8), so the precondition (a finished story) is not met. |
| Blocked | defect | TC-033 |  | Blocked: no AI Storytelling result could be made on 17.0.0 (2612161) (upstream defect, DRA262612P0140 / DRA262612P0225, KP-175; same as R8), so the precondition (a finished story) is not met. |
| Blocked | defect | TC-034 |  | Blocked: no AI Storytelling result could be made on 17.0.0 (2612161) (upstream defect, DRA262612P0140 / DRA262612P0225, KP-175; same as R8), so the precondition (a finished story) is not met. |
| Blocked | defect | TC-110 |  | Blocked: no AI Storytelling result could be made on 17.0.0 (2612161) (upstream defect, DRA262612P0140 / DRA262612P0225, KP-175; same as R8), so the precondition (a finished story) is not met. |
| Blocked | defect | TC-055 |  | Upstream TC-054: the music 「AIGC Watermark」 dialog never opens on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so there is no Cancel to tap; the generation started at once (11:09:07). |
| Blocked | defect | TC-056 |  | Upstream TC-054: the music 「AIGC Watermark」 dialog never opens on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so system Back cannot be tried on it. |
| Blocked | defect | TC-344 |  | Upstream TC-343: the music 「AIGC Watermark」 dialog never opens from Global › Audio › AI Music Generator on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so Cancel cannot be tried on it; the generation… |
| Blocked | defect | TC-345 |  | Upstream TC-343: the music 「AIGC Watermark」 dialog never opens from Global › Audio › AI Music Generator on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so system-Back cannot be tried on it; the genera… |
| Blocked | defect | TC-352 |  | Upstream TC-351: the music 「AIGC Watermark」 dialog never opens from Global › AI Magic › AI Music Generator on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so Cancel cannot be tried on it; the generati… |
| Blocked | defect | TC-353 |  | Upstream TC-351: the music 「AIGC Watermark」 dialog never opens from Global › AI Magic › AI Music Generator on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so system Back cannot be tried on it; the gen… |
| Blocked | defect | TC-360 |  | Upstream TC-359: the music 「AIGC Watermark」 dialog never opens from Global › Audio › Music › AI Music Generator on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so Cancel cannot be tried on it; the gen… |
| Blocked | defect | TC-361 |  | Upstream TC-359: the music 「AIGC Watermark」 dialog never opens from Global › Audio › Music › AI Music Generator on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so system-Back cannot be tried on it; th… |
| Blocked | defect | TC-128 |  | Upstream TC-054: the music 「AIGC Watermark」 dialog still never opens on 2612161 with the switch Off (DRA262611P0229 Won't Fix, KF-011), so there is no music 「Don’t show again」 to tick and the row cannot show what that t… |
| Blocked | test-data | TC-052 |  | Instagram is not installed on the SM-A5560 (adb pm list packages at the start of this segment lists no com.instagram.android). |
| Blocked | test-data | TC-053 |  | Instagram is not installed on the SM-A5560 (adb pm list packages at the start of this segment lists no com.instagram.android). |
| Blocked | test-data | TC-092 |  | n/a: the build offers no Flux model for Image to Video; scrollto 「Flux」 finds none after sweeping both ends. |
| Blocked | test-data | TC-095 |  | n/a: the build offers no Hailuo model for Image to Video; scrollto 「Hailuo」 finds none after sweeping both ends. |
| Blocked | test-data | TC-044 |  | Instagram is not installed on the SM-A5560 (adb pm list packages at 09:33: no instagram package). |
| Blocked | test-data | TC-045 |  | Instagram is not installed on the SM-A5560 (adb pm list packages at 09:33: no instagram package). |
| Blocked | test-data | TC-029 |  | Blocked: 17.0.0 (2612161) offers no Video Object Removal on Android, so no result can be made (KF-012; the toolbar sheet's 「AI Remove」 is iOS-only, KP-107). |
| Blocked | test-data | TC-030 |  | Blocked: 17.0.0 (2612161) offers no Video Object Removal on Android, so no result can be made (KF-012; the toolbar sheet's 「AI Remove」 is iOS-only, KP-107). |
| Blocked | test-data | TC-031 |  | Blocked: 17.0.0 (2612161) offers no Video Object Removal on Android, so no result can be made (KF-012; the toolbar sheet's 「AI Remove」 is iOS-only, KP-107). |
| Blocked | test-data | TC-109 |  | Blocked: 17.0.0 (2612161) offers no Video Object Removal on Android, so no result can be made (KF-012; the toolbar sheet's 「AI Remove」 is iOS-only, KP-107). |
| Blocked | test-data | TC-101 |  | n/a: Text to Video on 17.0.0 (2612161), Stage, Pro, read 10:51 does not offer a Flux model. |
| Blocked | test-data | TC-103 |  | n/a: Text to Video on 17.0.0 (2612161), Stage, Pro, read 10:51 does not offer a Vidu model. |
| Blocked | test-data | TC-104 |  | n/a: Text to Video on 17.0.0 (2612161), Stage, Pro, read 10:51 does not offer a Hailuo model. |
| Blocked | test-data | TC-105 |  | n/a: Text to Video on 17.0.0 (2612161), Stage, Pro, read 10:51 does not offer a Pixverse model. |
| Blocked | test-data | TC-120 |  | n/a: 2612161 offers no song-from-lyrics path. |
| Blocked | test-data | TC-079 |  | Instagram is not installed on the SM-A5560 (pm list packages: no instagram, 2026-12-22 11:31); the editor's share screen after the TTS project's Off export lists YouTube, TikTok, Facebook, More only (screenshots/TC-065-… |
| Blocked | test-data | TC-080 |  | Instagram is not installed on the SM-A5560 (as TC-079: pm list packages has no instagram, 2026-12-22 11:31; the share screen lists YouTube, TikTok, Facebook, More). |
<!-- /run-tables:fails -->

<!-- run-tables:replay (run-log.ts report-tables: do not edit between the markers) -->
## Replay (111 rows had a replay list)

| What the result says | Rows | Results | Cases |
|---|---|---|---|
| 「Replayed from <run>」: played to the end, judged from its screenshots | 91 | 90 Pass, 1 Fail | TC-001, TC-002, TC-003, TC-005, TC-006, TC-047, TC-049, TC-050, TC-051, TC-089, TC-021, TC-022, TC-093, TC-096, TC-018, TC-019, TC-024, TC-025, TC-027, TC-039, TC-098, TC-084, TC-085, TC-161, TC-164, TC-165, TC-167, TC-171, TC-176, TC-177, TC-182, TC-183, TC-185, TC-188, TC-189, TC-190, TC-194, TC-195, TC-201, TC-206, TC-207, TC-212, TC-213, TC-235, TC-236, TC-237, TC-241, TC-242, TC-243, TC-247, TC-248, TC-249, TC-251, TC-252, TC-253, TC-254, TC-255, TC-260, TC-261, TC-266, TC-267, TC-280, TC-286, TC-292, TC-294, TC-308, TC-309, TC-310, TC-312, TC-316, TC-318, TC-320, TC-321, TC-322, TC-324, TC-326, TC-327, TC-332, TC-333, TC-338, TC-340, TC-346, TC-347, TC-355, TC-362, TC-363, TC-365, TC-366, TC-368, TC-371, TC-373 |
| 「Replay stopped at step N」: finished by hand | 5 | 5 Pass | TC-046 (step 19), TC-088 (step 12), TC-060 (step 57), TC-086 (step 15), TC-300 (step 30) |
| Had a list, the result names neither: run by hand | 15 | 15 Pass | TC-097, TC-094, TC-028, TC-040, TC-035, TC-100, TC-036, TC-037, TC-059, TC-199, TC-205, TC-211, TC-228, TC-229, TC-257 |
<!-- /run-tables:replay -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (77 recorded: 230.8 min, 145.9 min of it used for other rows, 63%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-009 | 0.2 | in-place | 0.0 |  | none planned |
| TC-010 | 0.3 | in-place | 0.0 |  | none planned |
| TC-011 | 0.3 | in-place | 0.0 |  | none planned |
| TC-121 | 0.3 | in-place | 0.0 |  | none planned |
| TC-117 | 0.4 | in-place | 0.0 |  | none planned |
| TC-117 | 0.4 | in-place | 0.0 |  | none planned |
| TC-020 | 1.1 | left | 0.9 | TC-092, TC-095 | 2 of 2 |
| TC-091 | 2.0 | left | 1.5 | TC-021, TC-022, TC-090, TC-122 | 4 of 4 |
| TC-093 | 1.9 | left | 1.9 | TC-087, TC-088 | 2 of 2 |
| TC-097 | 2.1 | left | 0.6 | TC-044, TC-045 | 2 of 2 |
| TC-094 | 0.8 | in-place | 0.0 |  | none planned |
| TC-096 | 1.1 | in-place | 0.0 |  | none planned |
| TC-017 | 2.6 | left | 1.9 | TC-029 | 1 of 4 (not TC-030, TC-031, TC-109) |
| TC-114 | 7.6 | left | 5.7 | TC-018, TC-019, TC-023, TC-026 | 3 of 4 (not TC-113) |
| TC-023 | 6.4 | left | 4.1 | TC-026, TC-114 | 1 of 1 |
| TC-026 | 14.4 | left | 9.4 | TC-114, TC-023, TC-024, TC-025, TC-111, TC-038, TC-017 | 3 of 4 (not TC-112) |
| TC-111 | 7.3 | left | 6.8 | TC-038, TC-017, TC-026, TC-027 | 1 of 1 |
| TC-038 | 18.7 | left | 13.3 | TC-017, TC-026, TC-027, TC-111, TC-107, TC-041 | 2 of 3 (not TC-108) |
| TC-107 | 3.0 | left | 0.0 |  | 0 of 1 (not TC-041) |
| TC-107 | 10.8 | left | 8.4 | TC-041, TC-038, TC-039 | 1 of 1 |
| TC-041 | 13.6 | left | 8.8 | TC-038, TC-039, TC-107, TC-032 | 1 of 2 (not TC-115) |
| TC-032 | 4.4 | left | 3.5 | TC-041, TC-042, TC-028, TC-040, TC-043 | 3 of 3 |
| TC-032 | 2.4 | left | 0.0 |  | 0 of 3 (not TC-028, TC-040, TC-042) |
| TC-012 | 1.4 | in-place | 0.0 |  | none planned |
| TC-013 | 1.3 | in-place | 0.0 |  | none planned |
| TC-100 | 3.2 | left | 2.3 | TC-036, TC-037 | 2 of 5 (not TC-102, TC-101, TC-103) |
| TC-106 | 2.1 | left | 0.0 |  | 0 of 2 (not TC-104, TC-105) |
| TC-054 | 1.8 | in-place | 1.4 | TC-057 | none planned |
| TC-063 | 0.5 | in-place | 0.0 |  | none planned |
| TC-098 | 1.0 | in-place | 0.0 |  | none planned |
| TC-070 | 10.6 | left | 9.8 | TC-064, TC-065, TC-067, TC-068, TC-082, TC-073, TC-074, TC-076 | 4 of 5 (not TC-127) |
| TC-064 | 0.2 | in-place | 0.0 |  | none planned |
| TC-067 | 0.2 | in-place | 0.0 |  | none planned |
| TC-073 | 0.3 | in-place | 0.0 |  | none planned |
| TC-076 | no end recorded | in-place |  |  | none planned |
| TC-076 | 0.3 | in-place | 0.0 |  | none planned |
| TC-083 | 1.3 | in-place | 0.0 |  | none planned |
| TC-083 | 0.7 | in-place | 0.0 |  | none planned |
| TC-083 | 0.7 | in-place | 0.0 |  | none planned |
| TC-163 | 2.9 | left | 1.0 | TC-166, TC-167 | 2 of 2 |
| TC-169 | 2.5 | left | 1.5 | TC-172 | 1 of 2 (not TC-173) |
| TC-175 | 2.2 | left | 1.0 | TC-178 | 1 of 2 (not TC-179) |
| TC-181 | 2.8 | left | 1.5 | TC-184, TC-185 | 2 of 2 |
| TC-187 | 2.1 | in-place | 0.0 |  | none planned |
| TC-190 | 0.4 | in-place | 0.0 |  | none planned |
| TC-190 | 0.5 | in-place | 0.0 |  | none planned |
| TC-190 | 0.5 | in-place | 0.0 |  | none planned |
| TC-190 | 0.4 | in-place | 0.0 |  | none planned |
| TC-193 | 0.8 | in-place | 0.0 |  | none planned |
| TC-199 | 4.2 | left | 3.8 | TC-202, TC-203, TC-204 | 3 of 3 |
| TC-205 | 5.1 | left | 4.7 | TC-208, TC-209, TC-210 | 3 of 3 |
| TC-211 | 7.2 | left | 6.5 | TC-205, TC-226 | 1 of 3 (not TC-227, TC-228) |
| TC-229 | 1.1 | in-place | 0.0 |  | none planned |
| TC-235 | 10.2 | left | 9.4 | TC-238, TC-240, TC-242, TC-243, TC-262, TC-264, TC-266, TC-267 | 2 of 3 (not TC-239) |
| TC-241 | 34.1 | left | 22.1 | TC-244, TC-246, TC-248, TC-249, TC-247, TC-250, TC-251, TC-252, TC-254, TC-255, TC-253, TC-256, TC-257, TC-258, TC-260, TC-261, TC-259, TC-265 | 2 of 3 (not TC-245) |
| TC-247 | 2.6 | left | 1.2 | TC-250 | 1 of 3 (not TC-251, TC-252) |
| TC-253 | 13.5 | left | 11.0 | TC-256, TC-247, TC-257, TC-258, TC-260, TC-261, TC-259, TC-265, TC-241 | 3 of 3 |
| TC-259 | 0.5 | in-place | 0.0 |  | none planned |
| TC-265 | 0.3 | in-place | 0.0 |  | none planned |
| TC-271 | 0.3 | in-place | 0.0 |  | none planned |
| TC-277 | 0.9 | in-place | 0.0 |  | none planned |
| TC-283 | 0.3 | in-place | 0.0 |  | none planned |
| TC-289 | 0.2 | in-place | 0.0 |  | none planned |
| TC-295 | 0.2 | in-place | 0.0 |  | none planned |
| TC-301 | 0.3 | in-place | 0.0 |  | none planned |
| TC-307 | 1.0 | in-place | 0.0 |  | none planned |
| TC-313 | 0.2 | in-place | 0.0 |  | none planned |
| TC-319 | 0.3 | in-place | 0.0 |  | none planned |
| TC-325 | 0.2 | in-place | 0.0 |  | none planned |
| TC-331 | 0.2 | in-place | 0.0 |  | none planned |
| TC-331 | 0.2 | in-place | 0.0 |  | none planned |
| TC-343 | 0.7 | in-place | 0.0 |  | none planned |
| TC-351 | 0.2 | in-place | 0.0 |  | none planned |
| TC-359 | 0.2 | in-place | 0.0 |  | none planned |
| TC-372 | 0.7 | left | 0.0 |  | none planned |
| TC-374 | 0.7 | left | 0.0 |  | none planned |
| TC-370 | 2.2 | left | 2.0 | TC-367, TC-368, TC-369 | none planned |
| TC-128 | 0.2 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (18: 4 filed, 12 determined, 2 not-reached)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | filed | DRA262611P0227 | R9 (2026-12-22-r9-full, 17.0.0.2612161) |
| Q-2 | determined |  | R3 (2026-11-23-r3-full, 16.9.0.2611193) |
| Q-3 | determined |  | R3 (2026-11-23-r3-full, 16.9.0.2611193) |
| Q-4 | determined |  | R5 (2026-12-01-r5-full, 16.9.0.2611301) |
| Q-6 | determined | DRA262611P0229 | R5 (2026-12-01-r5-full, 16.9.0.2611301) |
| Q-7 | determined |  | R5 (2026-12-01-r5-full, 16.9.0.2611301) |
| Q-8 | determined |  | R5 (2026-12-01-r5-full, 16.9.0.2611301) |
| Q-9 | determined |  | R3 (2026-11-23-r3-full, 16.9.0.2611193) |
| Q-10 | filed | DRA262611P0224 | R9 (2026-12-22-r9-full, 17.0.0.2612161) |
| Q-11 | determined |  | R3 (2026-11-23-r3-full, 16.9.0.2611193) |
| Q-12 | determined |  | R5 (2026-12-01-r5-full, 16.9.0.2611301) |
| Q-13 | filed | DRA262611P0322 | R9 (2026-12-22-r9-full, 17.0.0.2612161) |
| Q-14 | not-reached |  | R9 (2026-12-22-r9-full, 17.0.0.2612161) |
| Q-16 | not-reached |  | R9 (2026-12-22-r9-full, 17.0.0.2612161) |
| Q-17 | determined |  | R3 (2026-11-23-r3-full, 16.9.0.2611193) |
| Q-19 | determined |  | Q1 (2026-11-26-q1-questions, 16.9.0.2611231) |
| Q-20 | determined | DRA262611P0229 | R5 (2026-12-01-r5-full, 16.9.0.2611301) |
| Q-22 | filed | DRA262612P0088, DRA262611P0203, DRA262611P0341 | R9 (2026-12-22-r9-full, 17.0.0.2612161) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (54: 19 finding, 8 knowledge, 12 environment, 13 tooling, 2 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | knowledge | TC-117 | R9-c | knowledge: I-392, confirms KP-102 | AI Art 「Baby Face」 with 「Try with example」 failed once with 「Session timeout. |
| O-2 | tooling | TC-009 | R9-c | table: waits for the next run's routes: waitfor iv_generate_progress --gone, not iv_download | The way to wait for an image result: Text to Image and AI Art open the result page at once, with iv_download (greyed out), tv_description_content and btn_show_more already in the… |
| O-3 | tooling | TC-046 | R9-c | none: a date in a replay check; the flow is stopped by hand and carried on with --from | Replay flow R9-b-04 stops at every run on another day: its press on the AI Art group tile is checked against the date text (--on "Dec 21"), which changes with the day. |
| O-4 | finding | TC-096 | R9-d | knowledge: I-391 (seen once, no eBug) | Image to Video: the open task list stays on 「Processing… 1 minute left…」 after the task has finished, once the app's status poll times out. |
| O-5 | tooling | TC-093 | R9-d | none: flows with a Generate press are played only up to it (run plan, Judging) | Replay flows R9-c-03 and R9-c-04 go from the Generate press straight to 「id btn_action」 with no wait for the generation. |
| O-6 | finding | TC-017 | R9-d | none: seen once, the next task was right: held, recheck before any eBug | Video Edit by Chat: a finished result can keep an empty thumbnail. |
| O-7 | knowledge | TC-107 | R9-d | knowledge: I-393 | Character Motion Swap: a failed upload is charged at once and not refunded, and its 「Retry」 is free. |
| O-8 | knowledge | TC-025 | R9-d | knowledge: I-394, contradicts KP-160 | A 「VIP Benefits」 page exists on 17.0.0 (contradicts KP-160). |
| O-9 | finding | TC-032 | R9-e | ticket: DRA262612P0225 (fixed in 17.1.0.2612211, not rechecked), DRA262612P0140 (the charge, still Assigned) | AI Storytelling failed 2 of 2 again on 2612161 (DRA262612P0140, DRA262612P0225; confirms KP-175): HTTP 429 on the app's own 0.5 s polling 47 s and 55 s after Generate (10:41:05, 1… |
| O-10 | knowledge | TC-017 | R9-e | none: corrects O-6; cause not known, held with it | Correction to O-6: the automatic gallery copy does not simply depend on the page the app is on. |
| O-11 | finding | TC-032 | R9-f | ticket: DRA262612P0140 | Follow-up of O-9: Credit Details re-read at the end of R9-e (11:03 and 11:06): no 「Generation failed, credits returned」 line for the two failed AI Storytelling tasks of 10:41 and… |
| O-12 | tooling | TC-012 | R9-f | none: the working waits are in the run plan (Judging) and tools/wait-list.sh | Text to Video waits: waitfor "View" ends at once after Generate, because it matches the busy spinner's description 「progress_hud_spinnerImageView」 (the last routes of TC-012, TC-0… |
| O-13 | environment | TC-060 | R9-f | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Shared account: a 「Video Enhancer -1」 line (Credit Details, 11:12) landed between this segment's readings, so 519 read 508 at 11:13 after the one AI Music charge of 10 (11:09). |
| O-14 | finding | TC-063 | R9-f | ebug: ISS-AWA-55 | My AI Music: a song paused before leaving the page cannot be played after coming back. |
| O-15 | tooling | TC-059 | R9-g | fixed: tools/song-start.sh: -t before -i | tools/song-start.sh drew its 0–5 s spectrogram over the whole song (-t 5 stood after the input), so a spoken opening could not be seen in it in R6 – R8; fixed here (-t before -i,… |
| O-16 | finding | TC-070 | R9-i | ebug: ISS-AWA-52 | 「Add to Timeline」 also adds the clip to other projects that are not open: a project whose editor was left through a notification (not ⌂) stays alive and takes the clip too. |
| O-17 | knowledge | TC-077 | R9-i | knowledge: I-394, contradicts KP-160 | What opens 「VIP Benefits」 (O-8's open question; contradicts KP-160, confirms KP-264): the Stage marketing push 「New content is waiting for you! / Check out new VIP exclusive conte… |
| O-18 | knowledge | TC-083 | R9-i | knowledge: I-393 | Image to Video (Vidu Q2, 15): the upload hung for 67 s and ended in the toast 「Uploading Unsuccessful」 with 「Retry」, the 15 credits already taken (confirms O-7 for another tool);… |
| O-19 | tooling | TC-086 | R9-i | fixed: new editor recipes and tools/editor-export-check.sh | New recipes for the editor rows: editor-preview-record, editor-export-off, editor-export-on, editor-open-project (.steps), and tools/editor-export-check.sh, corner-sheet.sh. |
| O-20 | environment | TC-083 | R9-i | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Shared account again (as O-13): Credit Details shows 「Character Motion Swap −30」 at 11:54 and 「AI Storytelling −25」 at 11:57, neither from this phone (actions.jsonl: 11:54–11:57 w… |
| O-21 | tooling | - | R9-i | none: relaunch with launch --lang en, in the run plan | Segment start: the app came up in Traditional Chinese. |
| O-22 | finding | TC-160 | R9-i | none: seen once, not reproduced in later opens and two relaunches | Video Edit by Chat price hint read 「Charges 18 credits per second」 for Seedance 2.5 on the first open of the session (Launcher big shortcut, 12:03:52, 3 min after a launch); every… |
| O-23 | tooling | TC-172 | R9-i | none: scrollto is not used on the editor's clip toolbar; drag along y 2250 | scrollto in the editor with a clip selected sweeps vertically across the preview and drags the clip out of the frame (12:17, Project 12-22(8); undone with one Undo, project as bef… |
| O-24 | environment | TC-169 | R9-i | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Shared account again (as O-13, O-20): Credit Details shows 「Super Slow Motion −5」 at 12:16, not from this phone (its presses of 12:16 were TC-168/TC-169 on Video Edit by Chat), so… |
| O-25 | finding | TC-184 | R9-i | ebug: ISS-AWA-52 | O-16 again by another way: importing a clip through Launcher › New Project › Add Media also adds it to a project that is not open. |
| O-26 | finding | TC-186 | R9-i | ebug: ISS-AWA-57 | Image to Video: after Template and back to Custom, the active 「Generate」 button can show no price while the app waits for the server's credit answer. |
| O-27 | environment | TC-192 | R9-i | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Shared account, much heavier now (as O-13, O-20, O-24): another device on qaapp.pdra@gmail.com spent on 2026-12-22 Image to Video −15 (12:23), AI Mini Drama −3 / −1 (12:45), a ser… |
| O-28 | knowledge | TC-190 | R9-j | knowledge: I-392, confirms KP-102 | AI Art 「Baby Face」 with 「Try with example」 failed 3 times in a row (12:50:00, 12:50:38, 12:51:14; about 20 s each) with 「Session timeout. |
| O-29 | finding | TC-196 | R9-j | ebug: ISS-AWA-54 | Credit pack bought but not delivered, and the app says nothing: My Credits › Buy More › 200 (Pro, TWD 540, Google Play test card), bought at 13:04:19 on 12-22. |
| O-30 | environment | - | R9-j | none: Pro bought again on the test sheet, rows ran on Pro | Setup: Mine showed Free at the segment start (the Pro test subscription bought in R8 had lapsed; the yearly test plan renews every 30 min for a limited number of times). |
| O-31 | finding | TC-204 | R9-k | ebug: ISS-AWA-54 | Follow-up of O-29: the 200 credits of the 13:04:19 purchase were delivered at 13:16:46, 12 min late: the app's third purchase check (doVerifyPurchase 13:16:44) answered status=OK,… |
| O-32 | environment | TC-210 | R9-k | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Another device kept spending from this account during R9-j: Image To Video -15 (13:07), Talking Avatar -10 (13:16), Character Motion Swap -24 (13:29), Text to Video -40 (13:33), V… |
| O-33 | tooling | TC-205 | R9-k | fixed: recipes/reel-controls, reel-cover-language, tools/reel-cine-prices.sh | Reel Creator helpers: new recipes/reel-controls.steps and recipes/reel-cover-language.steps and tools/reel-cine-prices.sh play the controls rows (TC-198, TC-204, TC-210) in about… |
| O-34 | environment | TC-241 | R9-k | none: network: the phone stays on CL-WiFi (KP-105) | AI Anime Video upload failed twice on 17F_QA_Wifi_5G (supports KP-105 / KP-100, now on the SM-A5560): TC-241's task sat on 「100% Uploading」 and ended on 「Retry」 with S3 「upload re… |
| O-35 | environment | TC-247 | R9-k | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Credits in R9-k: one 200-credit pack bought at 14:28 on the Google Play test sheet (test card shown) arrived at once (20 → 220), unlike O-29 / O-31's 12 min. |
| O-36 | tooling | TC-258 | R9-k | none: press the Male tab by position; noted in the run plan | Replay traps in R9-k: lbl Male matches 「Female」 (KP-134), so R8's route for TC-258 never proved the Male tab; use a tap on the tab itself (355,1571 on 1080 × 2340), which moves th… |
| O-37 | finding | TC-253 | R9-l | none: one slow run against an average limit, no failure | Talking Avatar from an audio clip (TC-253, 6 s voice) took 13.5 min: apply answered 200 at 14:33:39, the server's session status stayed 「Waiting」 at 14:34:54, 14:39:22 and 14:45:5… |
| O-38 | finding | TC-270 | R9-l | ebug: ISS-AWA-56 | Text to Image opened from the editor (Photo toolbar › Tools): system Back on its history page went straight to the editor, closing Text to Image too (TC-270-end), once in 7 tries… |
| O-39 | finding | TC-276 | R9-l | ebug: ISS-AWA-56 | O-38 again from the PIP Photo toolbar entry: system Back on Text to Image's history page went straight to the editor (TC-276-end), 1 of 11 tries on this row (1 of 7 on TC-270, 1 o… |
| O-40 | environment | TC-282 | R9-l | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Shared account again (as O-13, O-20): Credit Details shows 「Text to Image −2」 at 2026/12/22 15:10, not from this phone (actions.jsonl: the AI Cartoon panel of TC-282 from 15:07 to… |
| O-41 | environment | TC-295 | R9-l | none: shared account: other devices spend from it; each charged row was judged by its own Credit Details line | Shared account again (as O-40): 「AI Storytelling −25」 at 2026/12/22 15:29 in Credit Details, not from this phone (TC-295's preview and export at that time), so 193 read 166 at 15:… |
| O-42 | tooling | TC-300 | R9-l | none: the next flow needs a 2 s wait after Adjust | Replay R9-l-05 (TC-300) stopped at step 30: 「lbl Adjust」 is followed at once by a slider tap while the Settings sheet is still opening, and Casual Voice's sliders ignore taps whil… |
| O-43 | spec | TC-330 | R9-n | table: for the next draft: [PM] question for Knowledge Center: should AI Style Transfer opened from an overlay photo have the same category tabs as from a main-track photo (Trending, Body Effect, Background are missing)? TC-328/330/334/336 follow the answer | AI Style Transfer from PIP Photo › Portrait has 5 category tabs (Favorites, AI Anime, AI Cartoon, AI Sketch, Tempo Effects); from a main-track Photo › Portrait it has 8 (also Tren… |
| O-44 | knowledge | TC-336 | R9-n | knowledge: I-395 | Opening the Tempo Effects tab on a freshly opened AI Style Transfer panel applies its first effect, 「Electro」, with no press on it (logcat DownloadUriTask starts 30 ms after the t… |
| O-45 | finding | TC-331 | R9-n | none: held: one project, not checked after reopening or on the main track; look again next run | After an AI Cartoon style is applied to an overlay photo and kept with ✓, the overlay bar's thumbnail on the timeline still shows the original photo while the preview and the expo… |
| O-46 | tooling | TC-331 | R9-n | none: press the tile's regenerate arrows for a new generation | A style pressed again in the same project comes back from the app's cache without a generation (TC-331: Elf after TC-330 had made it; no new file in AICartoon/Cache). |
| O-47 | finding | TC-346 | R9-h | ebug: ISS-AWA-51 | Seen again on R9 (draft ISS-AWA-51): after a song from the editor's AI Music Generator the app leaves the 「Generating...」 popup and opens My AI Music by itself; Back shows the for… |
| O-48 | finding | TC-359 | R9-h | ebug: ISS-AWA-45 | Seen again on R9 (draft ISS-AWA-45): in My AI Music, starting a new song puts the rows of songs played earlier into the playing look too (pause icon, waveform open), 2 rows on TC-… |
| O-49 | finding | TC-368 | R9-h | ebug: ISS-AWA-42 | TC-368 fails again: the Pro tab's My Artwork draws no Text to Image thumbnails while the AI Magic tab's draws them (draft ISS-AWA-42; R8 had both pages alike). |
| O-50 | environment | TC-358 | R9-h | none: tier read at the start of R9-h, Pro bought again | The account's Pro monthly bonus arrived in the middle of a row: +100 at 16:35 (Credit Details 「Monthly Credit Bonus (for Pro Subscribers)」, log eventId giveaway_monthly, expires i… |
| O-51 | tooling | TC-342 | R9-h | fixed: recipes/music-controls.steps finished, new music tools | Tools and recipes changed in R9-n: recipes/music-controls.steps finished (was a draft); tools/music-chips.sh drags 500 px (700 jumped over 「Sports & Action」) and can read a chip a… |
| O-52 | finding | TC-368 | R9-h | ebug: ISS-AWA-42 | Cause of O-49 (ISS-AWA-42): the Pro tab's My Artwork and the Recent page load Text to Image thumbnails from /sdcard/Android/data/<pkg>/files/TextToImage/Cache/1_<time>.png; those… |
| O-53 | environment | TC-008 | wrap-up | none: state after the run, in the checkpoint | Setup of R9-h: the test Pro had lapsed again at the segment start (Mine: Free, last tab 「Mine」); bought again at 17:01 on the Google Play test-card sheet, monthly bonus +100 (202… |
| O-54 | spec | TC-119 | wrap-up | table: for the next draft: add (1) as a new [PM] question, mark the Video Edit by Chat half of Q-22 [PM]; not sent to Knowledge Center (needs the user) | Two PM decisions left the eBug batch under the 2026-12-22 rule (a clarification alone goes to Knowledge Center): (1) should AI Music Generator songs carry a CyberLink C2PA manifes… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R9-a | 0h 04m |
| R9-b | 0h 12m |
| R9-c | 0h 25m |
| R9-d | 1h 06m |
| R9-e | 0h 16m |
| R9-f | 0h 18m |
| R9-g | 0h 36m |
| R9-i | 1h 01m |
| R9-j | 0h 50m |
| R9-k | 0h 58m |
| R9-l | 0h 49m |
| R9-m | 0h 42m |
| R9-n | 0h 40m |
| R9-h | 0h 09m |
| **Total** (with the time before the first case and after the last) | 8h 06m |

Wall 8h 06m (2026-12-22T01:03Z → 2026-12-22T09:09Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R9-a | Claude | claude-opus-5-6 | 20 | 0.00 M | 0.11 M | 1.98 M | 0.01 M | 0.39 M |
| R9-b | Claude | claude-opus-5-6 | 53 | 0.00 M | 0.19 M | 7.13 M | 0.03 M | 1.12 M |
| R9-c | Claude | claude-opus-5-6 | 77 | 0.00 M | 0.36 M | 11.42 M | 0.07 M | 1.92 M |
| R9-d | Claude | claude-opus-5-6 | 204 | 0.00 M | 0.71 M | 41.83 M | 0.11 M | 5.61 M |
| R9-e | Claude | claude-opus-5-6 | 70 | 0.00 M | 0.28 M | 11.41 M | 0.04 M | 1.71 M |
| R9-f | Claude | claude-opus-5-6 | 86 | 0.00 M | 0.27 M | 15.92 M | 0.05 M | 2.20 M |
| R9-g | Claude | claude-opus-5-6 | 191 | 0.00 M | 0.64 M | 42.11 M | 0.09 M | 5.48 M |
| R9-i | Claude | claude-opus-5-6 | 200 | 0.00 M | 0.84 M | 46.25 M | 0.13 M | 6.32 M |
| R9-j | Claude | claude-opus-5-6 | 166 | 0.00 M | 1.40 M | 36.79 M | 0.12 M | 6.02 M |
| R9-k | Claude | claude-opus-5-6 | 291 | 0.00 M | 1.62 M | 62.98 M | 0.24 M | 9.52 M |
| R9-l | Claude | claude-opus-5-6 | 196 | 0.00 M | 0.97 M | 41.70 M | 0.12 M | 5.99 M |
| R9-m | Claude | claude-opus-5-6 | 140 | 0.00 M | 0.83 M | 34.16 M | 0.09 M | 4.93 M |
| R9-n | Claude | claude-opus-5-6 | 129 | 0.00 M | 0.94 M | 27.02 M | 0.11 M | 4.42 M |
| R9-h | Claude | claude-opus-5-6 | 48 | 0.00 M | 0.24 M | 8.13 M | 0.03 M | 1.25 M |
| wrap-up | Claude | claude-opus-5-6 | 79 | 0.00 M | 0.87 M | 15.86 M | 0.09 M | 3.14 M |
| **Total** | Claude | claude-opus-5-6 | 1950 | 0.00 M | 10.28 M | 404.69 M | 1.34 M | 60.03 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | last pull logs/R9-h-20261222-170753 --end, capture not running |
| ebug-drafts | done | ebugs/2026-12-22-r9: 12 cards (6 new, 1 redrafted, 5 kept), nothing filed |
| ebug-dedupe | done | 12 entries, whole Android pool, 71 open 17.0.0 tickets read |
| ebug-review-page | done | built, looked at in headless Chrome at 600 px with every section open: nothing past the right edge; not yet opened for the user |
| questions | done | question-status.json: Q-1, Q-10, Q-13, Q-22 still filed, Q-14, Q-16 not reached; 3 PM questions kept for the next draft (O-43, O-54), none sent to Knowledge Center |
| coverage | done | coverage.html: controls 8 pressed / 32 n/a / 1 blocked of 41, arrows 9 / 1 blocked of 10, PM notes 32/32 |
| knowledge | done | the knowledge inbox and the observations processed (run.md › Knowledge during a run) |
| usage | done | 8h 06m wall and test, 1,871 AI steps / 56.9 M weighted in the segments; weekly 40 % at R9-h start; the end reading of the account card is the orchestrator's |
| todo | done | the To do summary refreshed (whats-next skill) |
| hub | done | sent 2351 files (653 MB); 3 files of the live iOS r5 run newer on the hub, kept |
| recipes | done | 57 repeats read. Written: reel-generate-one-photo (11, draft). Already held in this run's new recipes or tools: 1 (tools/reel-cine-prices.sh), 2 (reel-controls), 5, 7, 9, 12 (music-controls, finished after TC-342), 6 (editor-preview-record + editor-export-on), 4 (editor-preview-record + editor-export-off after a 3-command Apply). Left: 3 (vec-controls plus tools/vec-models.sh, played by hand from another source clip), 8 (aigc-switch-toggle, then a My Artwork tile whose height changes), 10 (itv-setup-a5560-camera with another prompt and start). The 45 smaller ones are parts of these. |
| storage | **not done** | iOS run 2026-12-21-r5-full of the same feature is still being written; run runs-storage.ts logs and dedupe after it. R8's media (2,490 MB) already moved to the Trash |
<!-- /run-tables:wrapup -->

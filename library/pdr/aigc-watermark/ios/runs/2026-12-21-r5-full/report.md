# AIGC Watermark (iOS) — round R5 (full run, 16.9.0, C2PA metadata, old run format) — report

Build: PowerDirector 16.9.0 (190163), TR261217-0035, the build R3 and R4 tested.
Phone: QADM_iPhone_17_Air (iPhone Air, iOS 26.2.1), no CyberLink account signed in.
Table: approved v11, phase R5 of `drafts/20261221-200000` (228 rows). Run: 2026-12-21 18:07 – 2026-12-23 10:37 (UTC+8), segments R5-b … R5-m (`../RUN-PLAN-20261221-R5.md`). Request: REQ-061.

## Scope and format

- **Scope.** 16.9.0 has the C2PA metadata only. v11 holds no visible-watermark rows. The scope check at the start of R5-b passed: no 「Remove AIGC Watermark」 row in Menu › Settings and no AI label on the first saved image.
- **Old run format (REQ-061).** No segment briefs, no known failures carried forward, no replay, and each generation waited for in place. So TC-219, carried in R4, was run again.
- **Two stops.** R5-g and R5-m each waited for the user to unlock UI Automation on the phone. No case was lost.

## Summary

| Result | Count | Split |
|---|---|---|
| Pass | 172 | |
| Fail | 24 | 1 defect (TC-219), 23 table questions |
| Blocked | 32 | 16 question, 11 test data, 5 observability |
| Not run | 0 | |

**The app signs what it should.** The saved image and video results and the editor exports with AI content that the rows checked carry one valid CyberLink manifest, with no provider manifest and no ingredient. The songs carry Google's manifest, which is the ruled behaviour (DRI261900P0004 NAB, KF-027).

**The one defect is an open ticket.** TC-219: AI Anime Video takes 40 credits at 「Generate for」, before the clip is confirmed (DRI261900P0007, Assigned). The credits came back at 17:20, about 3 h 12 min after the 14:07 charge. The row's text said there was no refund; it was corrected at this wrap-up, and its recorded time was kept so that the segment times stay right.

**Against R4 (same build):**
- TC-331 – TC-333 now pass. The editor does show the Image to Video banner while it stays open (O-26).
- TC-250 passes. R4's failed Text to Image with no refund (ISS-AWA-47, unfiled) did not come up again, which does not show it is fixed: the build is the same.
- 12 of the 15 rows R4 blocked for the visible watermark, which v11 rewrote, pass. TC-044, TC-052 and TC-078 are still blocked: Instagram is not signed in.
- TC-261 and TC-266 passed in R4 and are questions now. R4 only left the screens before the style panel; R5 also closed the panel itself, whose ✕ goes to the editor.

## Failures by cause

| Cause | Rows | What becomes of it |
|---|---|---|
| Credits taken before the clip is confirmed | TC-219 | DRI261900P0007 |
| Songs signed by Google | TC-117, 118, 310, 316, 322 | table change (ruled) |
| A tool is on another toolbar level, and does not take the selected item | TC-167, 172, 192, 197 | table change (Q-22); 16 rows blocked behind them |
| Closing or leaving goes somewhere else than the row says | TC-221, 226, 261, 266, 324 | table change |
| Closing leaves something behind (text, selection) | TC-271, 276, 286 | table change |
| AI Cartoon / AI Sketch results stay in an editor project | TC-260, 265 | table change |
| Length rounded up | TC-163, 233 | table change |
| Entries missing from requirements.md | TC-156 | requirements change |
| A project with no AI content has no manifest | TC-334 | table change (Q-24) |

## eBug drafts (`../../ebugs/2026-12-23-r5/`)

Nothing filed. Four RD cards on `20261223_eBug_review_AIGC-Watermark-R5_16.9.0.html`. None is about the C2PA checks.

| Card | Severity | What | Seen |
|---|---|---|---|
| ISS-AWA-58 (O-8, O-25) | S2 | Text to Speech shows 1 credit and takes 2. The closed DRI261864-0023 had the same symptom | 2 of 5 openings |
| ISS-AWA-59 (O-15) | S3 | ✕ on the AI Anime Video task list closes the tool. The closed DRI241636-0021 was the same behaviour | 3 of 3 |
| ISS-AWA-60 (O-17, O-23) | S3 | The None button of AI Sketch is dead after its info page is closed | 4 of 4 |
| ISS-AWA-61 (O-28) | S3 | Tapping the music tag 「House」 cuts it out of 「Tech House」 | 4 of 4 entries |

Existing tickets that cover findings of this run: DRI261900P0007 (Assigned: TC-219, and the second charge of O-14), DRI261886-0063 (NewCreated: Select Media cannot be left, O-14), DRI261900P0004 (NAB: songs). No ticket was commented on or changed.

**For the user to decide:**
- Whether to file the four cards, and on which TR.
- ISS-AWA-61: does the PM's 「whole match」 mean the whole tag? The rule is on the Music Generator board, which came to QA with the Android tickets.
- O-11: AI Art's greyed button read ◆ 2 before a photo was imported and ◆ 6 after. It was seen on 1 of 2 openings looked at, and the charge equals the price shown when the button can be pressed. Not drafted.
- The five cards still unfiled from earlier batches: R3's ISS-AWA-40 and 41, R4's ISS-AWA-47, 48 and 49. R5 saw ISS-AWA-40 (O-21) and ISS-AWA-49 (O-10) again.

## Table questions for the next draft

No approved row was changed. Proposed:

| Rows | Change |
|---|---|
| TC-117, 118, 310, 316, 322 | Expect Google's manifest on a downloaded song |
| TC-334 | Pass on 「no manifest」 |
| TC-156 | Add the entries it found to requirements.md › Entry points |
| TC-163, 233 | The length shown is rounded up to the next second |
| TC-167, 172 and TC-168 – 171, 173 – 176 | Video Edit by Chat is a first-layer button, not under Effects, and does not take the selected clip |
| TC-192, 197 and TC-193 – 196, 198 – 201 | The same for Cinematic Reel Creator on the photo toolbars |
| TC-221, 226 | ‹ goes to the tips sheet first |
| TC-260, 265, 261, 266 | The result stays in an editor project: no My Artwork, no Save; the panel's ✕ goes to the editor |
| TC-271, 276 | The typed text stays on the timeline |
| TC-286 | The main clip is left selected |
| TC-324 | ‹ goes back to the Music page |
| TC-056 | The button reads 「Generate Song ◆ 10」 |
| TC-277, 280 | A title without the word 「a」 |
| TC-331 – 333 | Watch the banner by screenshots only |

## Open questions

18 settled: 15 determined, 3 not reached (Q-1, Q-14, Q-16: the visible watermark is not in 16.9.0). Table below.

## Observations

30, each with an outcome in `observations.md`. Eight knowledge items are parked in the inbox (I-399 – I-406); two of them correct entries: I-400 corrects KP-211 (AI Anime Video can replace the source clip) and I-403 corrects KP-303 (the editor banner).

- **To watch:** O-22, Extract Audio replaced a clip on music track 1. Seen once; it could not be tried again because its starting state did not come up (O-27).
- **Seen once, no card of its own:** after Retry, AI Anime Video no longer holds the selected clip (O-14).
- **Tool left as it is:** `run-log.ts checkpoint --help` writes a checkpoint (O-13), and the run's `tools/vwait.sh` can say 「done」 too early (O-16).

## What was only partly checked

- TC-269, TC-274, TC-279: only the first seven English (US) voices were each pressed, plus at most the first voice of other languages.
- TC-284, TC-289, TC-294: only the first four voices of each tab were pressed.
- TC-309: the song languages were listed, not each chosen.
- The phone was at volume 0 for the voice rows, so no voice was listened to: they were judged by the screen, the timeline and the files.
- TC-229 and TC-234: no microphone recording, and no own photo was added.

## Coverage (`../../coverage.html`)

3,333 taps. Controls: 1 with proof, 40 n/a. Arrows: 2 with proof, 2 ran, 6 n/a. Notes: 32 of 32 (6 ran, 26 n/a). The n/a ones are mostly the visible watermark, which iOS testing leaves out (REQ-060).

## Time and AI usage

About 13 h 10 min of test time in 40 h 29 min, with two idle gaps (27 h 20 min). Claude only. The tables below also count this wrap-up up to the moment they were written.

## Phone at the end

Credits 11347 (2668 at the start; another session bought sandbox packs, 11762 on 2026-12-22). No refund is open. Volume 0. The battery was at 14 %: charge it before the next run. The WDA profile expires 2026-12-25 08:40.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (228 rows of phase R5)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R5-b | 3 | 2 | 0 | 1 | 0 | 0 | 0 |
| R5-c | 10 | 7 | 0 | 3 | 0 | 0 | 0 |
| R5-d | 10 | 8 | 0 | 2 | 0 | 0 | 0 |
| R5-e | 8 | 4 | 0 | 4 | 0 | 0 | 0 |
| R5-f | 9 | 7 | 2 | 0 | 0 | 0 | 0 |
| R5-g | 13 | 6 | 1 | 6 | 0 | 0 | 0 |
| R5-i | 36 | 24 | 4 | 8 | 0 | 0 | 0 |
| R5-j | 40 | 27 | 5 | 8 | 0 | 0 | 0 |
| R5-k | 40 | 34 | 6 | 0 | 0 | 0 | 0 |
| R5-l | 35 | 33 | 2 | 0 | 0 | 0 | 0 |
| R5-m | 24 | 20 | 4 | 0 | 0 | 0 | 0 |
| **Total** | 228 | 172 | 24 | 32 | 0 | 0 | 0 |

By disposition: Fail: 1 defect, 23 question · Blocked: 16 question, 5 observability, 11 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-219 |  | 「Generate for ◆ 40」 takes the 40 credits at the tap, before a clip length is confirmed, and backing out of the trim page leaves no result; the 40 credits came back only about 3 h 12 min later (17:20): DRI261900P0007 (As… |
| Fail | question | TC-117 |  | The prompt-only song carries Google's C2PA manifest, not CyberLink's: c2patool reads one manifest signed by 「Google Media Processing Services」 / Google LLC (claim generator 「Google C2PA Core Generator Library」), whereas… |
| Fail | question | TC-118 |  | The song from lyrics carries Google's C2PA manifest, not CyberLink's: c2patool reads one manifest signed by 「Google Media Processing Services」 / Google LLC, whereas the row expects a single CyberLink manifest and no pro… |
| Fail | question | TC-334 |  | Question for PM, as the row asks (Q-24): the export of a project with no AI content carries no C2PA manifest; c2patool answers 「Error: No claim found」, same as R4, R3 and R2. |
| Fail | question | TC-156 |  | The inventory finds entries to this table's tools that requirements.md › ### Entry points does not list: gaps for the next draft (a table question, not an app defect). |
| Fail | question | TC-163 |  | The length shown for the picked clip is rounded up, not the file's own: IMG_2861.MP4 is 7.08 s (ffprobe), but the trim page reads 「Selected Length 00:08」 and the tool page 「0:08」 with the whole clip selected, and the bu… |
| Fail | question | TC-167 |  | The selected clip's 「Effects」 menu does not hold 「Video Edit by Chat」; the build puts it on the clip toolbar's first layer instead. |
| Fail | question | TC-172 |  | The selected overlay (PIP) clip's 「Effects」 menu does not hold 「Video Edit by Chat」; the build puts it on the PIP toolbar's first layer instead. |
| Fail | question | TC-192 |  | The photo toolbar's 「Effects」 menu does not hold 「Cinematic Reel Creator」; the build puts it on the photo toolbar's first layer instead. |
| Fail | question | TC-197 |  | The PIP photo toolbar's 「Effects」 menu does not hold 「Cinematic Reel Creator」; the build puts it on that toolbar's first layer instead. |
| Fail | question | TC-221 |  | The AI Anime Video page's ‹ does not return to the editor: it goes back to the tool's tips sheet 「Create AI Anime Video」 (Recommendation / Avoid, Don't show again, Continue), and only that sheet's ✕ shows the editor (tw… |
| Fail | question | TC-226 |  | The AI Anime Video page's ‹ does not return to the editor: it goes back to the tips sheet 「Create AI Anime Video」, and only that sheet's ✕ shows the editor (two taps, as TC-221 and R3 / R4; question for PM, minor); and… |
| Fail | question | TC-233 |  | The length shown for the selected voice is rounded up, not the item's own: the audio is 6.21 s (ffprobe of IMG_2862.MP4, the video it was extracted from), but Trim reads 「Selected Length 00:07」 with the whole waveform s… |
| Fail | question | TC-260 |  | The AI Cartoon result is not in My Artwork and has no Save: from this entry the style is applied to the photo in a new editor project, so steps 4 – 5 cannot be done as written and the only way out is the editor's Export. |
| Fail | question | TC-261 |  | The AI Cartoon panel's ✕ goes to the editor, not back to the AI Magic tab: from this entry the tool itself runs inside a new editor project, so only the screens before it return to AI Magic. |
| Fail | question | TC-265 |  | The AI Sketch result is not in My Artwork and has no Save: from this entry the style is applied to the photo in a new editor project, so steps 4 – 5 cannot be done as written and the only way out is the editor's Export… |
| Fail | question | TC-266 |  | The AI Sketch panel's ✕ goes to the editor, not back to the AI Magic tab: from this entry the tool itself runs inside a new editor project, so only the screens before it return to AI Magic (as TC-261 for AI Cartoon). |
| Fail | question | TC-271 |  | Closing Text to Speech without generating leaves the typed text on the timeline as a new text object, while the row expects nothing added. |
| Fail | question | TC-276 |  | Closing AI Text to Speech without generating leaves the typed text on the timeline as a new, selected text object, where the row expects nothing added and the same selection (as TC-271 from Global › Text). |
| Fail | question | TC-286 |  | Closing AI Voice Changer with ✕ leaves the main clip selected, where nothing was selected before, so the editor does not come back with the same selection. |
| Fail | question | TC-310 |  | The song generated from the editor's Global › Audio entry carries Google's C2PA manifest, not CyberLink's, whereas the row expects one CyberLink manifest and no provider manifest. |
| Fail | question | TC-316 |  | The song generated from the editor's Global › AI Magic entry carries Google's C2PA manifest, not CyberLink's, whereas the row expects one CyberLink manifest and no provider manifest. |
| Fail | question | TC-322 |  | The song generated from the editor's Global › Audio › Music › AI Music Generator entry carries Google's C2PA manifest, not CyberLink's, whereas the row expects one CyberLink manifest and no provider manifest. |
| Fail | question | TC-324 |  | ‹ on the AI Music Generator page opened from Global › Audio › Music goes back to the Music page it was opened from, not to the editor as the row expects. |
| Blocked | question | TC-168 |  | The entry this Section tests is not in the build: the selected clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-167, Q-22), so no page can be opened from it. |
| Blocked | question | TC-169 |  | The entry this Section tests is not in the build: the selected clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-167, Q-22), so no page can be opened from it. |
| Blocked | question | TC-170 |  | The entry this Section tests is not in the build: the selected clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-167, Q-22), so no page can be opened from it. |
| Blocked | question | TC-171 |  | The entry this Section tests is not in the build: the selected clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-167, Q-22), so no page can be opened from it. |
| Blocked | question | TC-173 |  | The entry this Section tests is not in the build: the selected overlay clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-172, Q-22), so no page can be opened from it. |
| Blocked | question | TC-174 |  | The entry this Section tests is not in the build: the selected overlay clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-172, Q-22), so no page can be opened from it. |
| Blocked | question | TC-175 |  | The entry this Section tests is not in the build: the selected overlay clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-172, Q-22), so no page can be opened from it. |
| Blocked | question | TC-176 |  | The entry this Section tests is not in the build: the selected overlay clip's 「Effects」 menu has no 「Video Edit by Chat」 (TC-172, Q-22), so no page can be opened from it. |
| Blocked | question | TC-193 |  | Upstream, open question Q-22: the entry Editor › Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-192: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool sit… |
| Blocked | question | TC-194 |  | Upstream, open question Q-22: the entry Editor › Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-192: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool sit… |
| Blocked | question | TC-195 |  | Upstream, open question Q-22: the entry Editor › Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-192: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool sit… |
| Blocked | question | TC-196 |  | Upstream, open question Q-22: the entry Editor › Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-192: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool sit… |
| Blocked | question | TC-198 |  | Upstream, open question Q-22: the entry Editor › PIP Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-197: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool… |
| Blocked | question | TC-199 |  | Upstream, open question Q-22: the entry Editor › PIP Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-197: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool… |
| Blocked | question | TC-200 |  | Upstream, open question Q-22: the entry Editor › PIP Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-197: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool… |
| Blocked | question | TC-201 |  | Upstream, open question Q-22: the entry Editor › PIP Photo toolbar › Effects › Cinematic Reel Creator is not in 16.9.0 (190163) (TC-197: Effects lists Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects; the tool… |
| Blocked | observability | TC-121 |  | Not run by policy: needs observability-asset (observability: a timeline tool's generated asset stays inside the project; no file to read its C2PA manifest from (Q-13)) |
| Blocked | observability | TC-122 |  | Not run by policy: needs observability-asset (observability: a timeline tool's generated asset stays inside the project; no file to read its C2PA manifest from (Q-13)) |
| Blocked | observability | TC-123 |  | Not run by policy: needs observability-asset (observability: a timeline tool's generated asset stays inside the project; no file to read its C2PA manifest from (Q-13)) |
| Blocked | observability | TC-124 |  | Not run by policy: needs observability-asset (observability: a timeline tool's generated asset stays inside the project; no file to read its C2PA manifest from (Q-13)) |
| Blocked | observability | TC-125 |  | Not run by policy: needs observability-asset (observability: a timeline tool's generated asset stays inside the project; no file to read its C2PA manifest from (Q-13)) |
| Blocked | test-data | TC-052 |  | Instagram is not signed in on the QA iPhone (fixtures.md, missing since 2026-12-10), so step 2 (the image in Instagram's composer) cannot be reached. |
| Blocked | test-data | TC-044 |  | Instagram is not signed in on the QA iPhone (fixtures.md, known 2026-12-10). |
| Blocked | test-data | TC-090 |  | n/a: the build offers no Flux model for Image to Video. |
| Blocked | test-data | TC-093 |  | n/a: the build offers no Hailuo model for Image to Video. |
| Blocked | test-data | TC-109 |  | n/a on 16.9.0 (190163): no Cinematic Reel Creator template uses a BytePlus model, so the 「Ext CineStoryByteplusVendorMusic」 path cannot be made (n/a per the row's note; same as R2 – R4). |
| Blocked | test-data | TC-111 |  | n/a on 16.9.0 (190163): Video Edit by Chat's model list offers three models, Happy Horse (1080p), Kling O3 (1080p) and PixVerse V6 (720p) (d-111-02-models, 19:38), no Google model, so the 「Ext VtvGoogle」 path cannot be… |
| Blocked | test-data | TC-099 |  | n/a on this build: Text to Video on 16.9.0 (190163) offers eight models: Wan 3.0, Seedance 2.5, Seedance 2.0, Gemini Omni Flash, Happy Horse 1.1, Wan 2.7, Veo 3.1 and Kling O3 (model sheet read 2026-12-21 20:39 at the s… |
| Blocked | test-data | TC-101 |  | n/a on this build: Text to Video on 16.9.0 (190163) offers eight models: Wan 3.0, Seedance 2.5, Seedance 2.0, Gemini Omni Flash, Happy Horse 1.1, Wan 2.7, Veo 3.1 and Kling O3 (model sheet read 2026-12-21 20:39 at the s… |
| Blocked | test-data | TC-102 |  | n/a on this build: Text to Video on 16.9.0 (190163) offers eight models: Wan 3.0, Seedance 2.5, Seedance 2.0, Gemini Omni Flash, Happy Horse 1.1, Wan 2.7, Veo 3.1 and Kling O3 (model sheet read 2026-12-21 20:39 at the s… |
| Blocked | test-data | TC-103 |  | n/a on this build: Text to Video on 16.9.0 (190163) offers eight models: Wan 3.0, Seedance 2.5, Seedance 2.0, Gemini Omni Flash, Happy Horse 1.1, Wan 2.7, Veo 3.1 and Kling O3 (model sheet read 2026-12-21 20:39 at the s… |
| Blocked | test-data | TC-078 |  | Instagram is installed on the QA iPhone but not signed in, and signing in needs a password the agent never types, so its composer cannot be reached. |
<!-- /run-tables:fails -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (62 recorded: 190.2 min, 2.2 min of it used for other rows, 1%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-116 | 0.0 | in-place | 0.0 |  | none planned |
| TC-115 | 2.5 | in-place | 0.0 |  | none planned |
| TC-088 | 1.0 | in-place | 0.0 |  | none planned |
| TC-089 | 3.7 | in-place | 0.0 |  | none planned |
| TC-089 | 2.6 | in-place | 0.0 |  | none planned |
| TC-091 | 1.7 | in-place | 0.0 |  | none planned |
| TC-092 | 0.9 | in-place | 0.0 |  | none planned |
| TC-094 | 1.3 | in-place | 0.0 |  | none planned |
| TC-095 | 0.8 | in-place | 0.0 |  | none planned |
| TC-105 | 7.3 | in-place | 0.0 |  | none planned |
| TC-106 | 10.2 | in-place | 0.0 |  | none planned |
| TC-107 | 9.3 | in-place | 0.0 |  | none planned |
| TC-112 | 5.1 | in-place | 0.0 |  | none planned |
| TC-110 | 5.2 | in-place | 0.0 |  | none planned |
| TC-109 | 7.5 | in-place | 0.0 |  | none planned |
| TC-113 | 12.2 | in-place | 0.0 |  | none planned |
| TC-108 | 6.1 | in-place | 0.0 |  | none planned |
| TC-114 | 2.4 | in-place | 0.0 |  | none planned |
| TC-097 | 1.3 | in-place | 0.0 |  | none planned |
| TC-098 | 2.0 | in-place | 0.0 |  | none planned |
| TC-104 | 2.0 | in-place | 2.0 | TC-100 | none planned |
| TC-100 | 1.5 | in-place | 0.0 |  | none planned |
| TC-014 | 0.5 | in-place | 0.0 |  | none planned |
| TC-056 | 0.5 | in-place | 0.2 | TC-057 | none planned |
| TC-096 | 1.0 | in-place | 0.0 |  | none planned |
| TC-118 | 0.9 | in-place | 0.0 |  | none planned |
| TC-064 | 0.2 | in-place | 0.0 |  | none planned |
| TC-067 | 0.4 | in-place | 0.0 |  | none planned |
| TC-070 | 13.9 | in-place | 0.0 |  | none planned |
| TC-073 | 0.6 | in-place | 0.0 |  | none planned |
| TC-076 | 0.5 | in-place | 0.0 |  | none planned |
| TC-160 | 4.2 | in-place | 0.0 |  | none planned |
| TC-165 | 4.3 | in-place | 0.0 |  | none planned |
| TC-180 | 1.0 | in-place | 0.0 |  | none planned |
| TC-185 | 1.3 | in-place | 0.0 |  | none planned |
| TC-190 | 4.3 | in-place | 0.0 |  | none planned |
| TC-205 | 10.1 | in-place | 0.0 |  | none planned |
| TC-210 | 7.5 | in-place | 0.0 |  | none planned |
| TC-215 | 1.6 | in-place | 0.0 |  | none planned |
| TC-220 | 17.5 | in-place | 0.0 |  | none planned |
| TC-225 | 18.0 | in-place | 0.0 |  | none planned |
| TC-230 | 2.7 | in-place | 0.0 |  | none planned |
| TC-235 | 2.8 | in-place | 0.0 |  | none planned |
| TC-240 | 0.6 | in-place | 0.0 |  | none planned |
| TC-245 | 0.5 | in-place | 0.0 |  | none planned |
| TC-250 | 0.3 | in-place | 0.0 |  | none planned |
| TC-255 | no end recorded | in-place |  |  | none planned |
| TC-255 | 0.3 | in-place | 0.0 |  | none planned |
| TC-260 | 0.5 | in-place | 0.0 |  | none planned |
| TC-265 | 0.7 | in-place | 0.0 |  | none planned |
| TC-270 | 0.2 | in-place | 0.0 |  | none planned |
| TC-275 | 0.2 | in-place | 0.0 |  | none planned |
| TC-280 | 0.1 | in-place | 0.0 |  | none planned |
| TC-280 | 0.2 | in-place | 0.0 |  | none planned |
| TC-285 | 0.4 | in-place | 0.0 |  | none planned |
| TC-290 | 0.5 | in-place | 0.0 |  | none planned |
| TC-295 | 0.4 | in-place | 0.0 |  | none planned |
| TC-305 | 0.6 | in-place | 0.0 |  | none planned |
| TC-310 | 0.8 | in-place | 0.0 |  | none planned |
| TC-316 | 0.8 | in-place | 0.0 |  | none planned |
| TC-322 | 0.9 | in-place | 0.0 |  | none planned |
| TC-331 | 0.7 | in-place | 0.0 |  | none planned |
| TC-333 | 0.9 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (18: 3 not-reached, 15 determined)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | not-reached |  | R3 (2026-12-17-r3-full, 16.9.0.190163) |
| Q-2 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-3 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-4 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-6 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-7 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-8 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-9 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-10 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-11 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-12 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-14 | not-reached |  | R3 (2026-12-17-r3-full, 16.9.0.190163) |
| Q-16 | not-reached |  | R3 (2026-12-17-r3-full, 16.9.0.190163) |
| Q-17 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-19 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-20 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-22 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
| Q-24 | determined |  | R2 (2026-12-09-r2-full, 16.8.6.190051) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (30: 12 finding, 6 knowledge, 2 environment, 9 tooling, 1 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | tooling | TC-116 | R5-c | fixed: tools/ttiwait.sh waits on generationLoading, not on the download icon (R5-k); prompt boxes are closed with a tap above the keyboard | Text to Image's result page shows its download icon (genImageBrowserVC.UIButton.ttiDownload) while the image is still being drawn (greyed, TC-116-04), so a waitfor on that id ends… |
| O-2 | environment | TC-089 | R5-c | none: a provider failure on Seedance 2.0 with its refund; the row was run with another photo (cause: O-3) | Image to Video › Seedance 2.0 refused the R5-b Text to Image tulip IMG_4786.JPG (prompt 「The tulip slowly sways in soft morning light」): Custom 61 ran 219 s (18:28:57 – 18:32:36)… |
| O-3 | knowledge | TC-089 | R5-d | knowledge: inbox I-399 | Cause of O-2 (Seedance 2.0 Custom 61, task 28781267): cl_myedit 「get status result, status=Error … errorCode=4000,desc=External Error」 at 18:32:29 — a provider failure (KP-201), y… |
| O-4 | tooling | TC-100 | R5-e | fixed: tools/ttv-gen.sh: set -o pipefail, scrollto band 240-860, model check before Generate; TC-100's rerun picked Kling O3 correctly. | tools/ttv-gen.sh (new in R5-e) went on after its model pick failed: device.ts scrollto "Kling O3" in the Text to Video model sheet exited 1 (not found between y 120-780; the sheet… |
| O-5 | spec | TC-056 | R5-f | table: TC-056: the button label follows the build, 「Generate Song ◆ 10」 (report › Table questions) | AI Music Generator's button reads 「Generate Song ◆ 10」 (5 credits per song, 2 songs by default) on 16.9.0 (190163); TC-056's Action still names 「Generate for ◆ 6」. |
| O-6 | tooling | TC-014 | R5-g | fixed: songs are copied one file at a time by full name (tools/song-pull.sh); tools/song-start.sh reads the start of a song; the folder copy is already KP-225 / KP-277 | Copying the folder Library/Application Support/AIMusic/Audio from the app container with xcrun devicectl device copy from (into a new folder) failed with 「No such file or director… |
| O-7 | knowledge | TC-070 | R5-g | knowledge: inbox I-400, corrects KP-211; whether Add to Timeline is what replaces the clip was not isolated (TC-220: the clip stayed after View and Save) | contradicts KP-211 (「on 16.9.0 it leaves the clip」): AI Anime Video started from the editor (New Project with IMG_2861, clip › Effects › AI Anime Video, Vivid 10 Sec) replaced the… |
| O-8 | finding | TC-064 | R5-i | ebug: ISS-AWA-58 (with O-25; names the closed DRI261864-0023); not filed. The price rule: inbox I-406 | Text to Speech's Select Voice page showed a lower price than it charged: at the first opening (Global › Audio › Text to Speech, 41 characters, Sophie; app process running since 10… |
| O-9 | tooling | TC-076 | R5-i | none: a finger slip undone in the run and a wait's end corrected by hand; the helpers written after it (produce.sh, style-project.steps) avoid both | device.ts scrollto "AI Sketch" run in the editor after two refused presses dragged the selected photo out of the preview frame (its column x=210 crosses the preview; as KP-301 for… |
| O-10 | finding | TC-156 | R5-i | ebug: R4's ISS-AWA-49 seen again on 190163: still unfiled in ebugs/2026-12-21-r4, not redrafted | Text to Image opened from the Image to Video result page's 「You might also like」 closes to the Launcher Home tab, not to the result page (‹ ttiEntryVC.UIButton.close), again on 19… |
| O-11 | finding | TC-182 | R5-i | none: not drafted, left to the user: 1 of 2 openings looked at (R4's TC-182-00 showed ◆ 6 with no photo), the button cannot be pressed at ◆ 2 and the charge, 6, is the price shown once it can | AI Art's button reads 「Generate for ◆ 2」 while no photo is imported (greyed) and 「◆ 6」 once one is; the charge is 6 (cl_myedit total_credit 6 at 12:42:49). |
| O-12 | knowledge | TC-179 | R5-i | knowledge: inbox I-401 | Image to Video keeps the option values when another model is picked, so a model's price depends on the models picked before it (Kling 3.0 ◆ 30 with sound On, ◆ 20 after a model le… |
| O-13 | tooling | - | R5-i | none: the junk block was removed by hand; run-log.ts was not changed (checkpoint --help still writes a checkpoint): named in the report for the orchestrator | run-log.ts checkpoint --help writes a checkpoint whose text is --help; the junk block was removed from run-state.md by hand. |
| O-14 | finding | TC-220 | R5-j | ticket: second charge on Retry: DRI261900P0007 (Assigned); Select Media cannot be left: DRI261886-0063 (NewCreated). The lost clip was seen once and has no card of its own; both charges were refunded at 17:20 (O-20) | AI Anime Video from the editor: after leaving the trim page (‹) the task list's Retry reopens the price sheet, but the selected clip is no longer held: closing it, then Try it Now… |
| O-15 | finding | TC-226 | R5-j | ebug: ISS-AWA-59 (names the closed DRI241636-0021); not filed | AI Anime Video from the editor: the style page's history icon, pressed right after the page opens, shows the task list with a ✕, and that ✕ closes the whole tool to the editor wit… |
| O-16 | tooling | - | R5-j | none: tools/vwait.sh was not changed; later segments checked for View with no progress words: read the task list before trusting it | tools/vwait.sh printed 「done at」 while the task was still Processing, because its poll limit had been reached: read the task list before trusting it. |
| O-17 | finding | TC-264 | R5-k | ebug: ISS-AWA-60 (with O-23); not filed | AI Style Transfer panel, AI Sketch tab: with a style applied, open the tab's ⓘ (Create AI Sketch Photo) and close it with ✕: the ⌀ (None) button turns grey (enabled=false) and doe… |
| O-18 | tooling | TC-255 | R5-k | fixed: the helpers written in R5-k; tti-controls.steps is now a recipe of the table; the false wait start is named in the observation | R5-k helpers and slips: device.ts page source hangs on the Recents album of Add Media, use album AT; a photo cell pressed by id does nothing, tap its coordinate; a toolbar label o… |
| O-19 | knowledge | TC-271 | R5-k | knowledge: inbox I-402 | Text to Speech from Global › Text in the editor: the text is put on the timeline as soon as ✓ is pressed, before Select Voice; Select Voice's ‹ leaves it there, two Undo remove it. |
| O-20 | finding | TC-219 | R5-l | ticket: DRI261900P0007 (Assigned) still matches; TC-219's text corrected at the wrap-up (refund at 17:20); refund time: inbox I-404 | The two refunds R5-j and R5-k were waiting for came: 「Generation failed, credits returned +40」 twice at 17:20 on 2026-12-22 for the AI Anime Video tasks charged at 14:07 (TC-219)… |
| O-21 | knowledge | TC-280 | R5-l | table: TC-277, TC-280: a title without the word 「a」. Confirms R3's unfiled ISS-AWA-40; the time: inbox I-405 | TC-277 and TC-280: the row's own title 「Hello, this is a test of the AI voice.」 holds the word 「a」, which 16.9.0's terms check still refuses from the text toolbar entry (「Try Diff… |
| O-22 | finding | TC-292 | R5-l | none: seen once, not reproduced (O-27): it needs a project that already carries the stray clip of KP-227; watch at the next run | Extract Audio in the editor swaps out an audio clip already on the timeline: Project 12-22(17) held IMG_2863 on the main track and the clip 「IMG_2863(1)(5)」 (0:05) on music track… |
| O-23 | finding | TC-304 | R5-m | ebug: ISS-AWA-60 (with O-17); not filed | O-17 (⌀ greyed after ⓘ › ✕ on AI Sketch) seen again from the overlay photo's toolbar › Portrait › AI Style Transfer in Project 12-22(19): Graffiti applied, ⓘ › ✕, ⌀ greyed, a tap… |
| O-24 | tooling | TC-305 | R5-m | fixed: helpers written in R5-l; the .steps ones are now recipes of the table | R5-l helpers in tools/: new-project.steps <last case> (share screen → balance → new project with IMG_2863), play-export.steps <case> (deselect, play from 0:00, open Produce), avc-… |
| O-25 | finding | TC-064 | R5-m | ebug: ISS-AWA-58 (with O-8); not filed | O-8 seen again, now on demand: after an app relaunch (terminate, launch 09:00:50) the first opening of Text to Speech (New Project › IMG_2863 › Audio › Text to Speech, 「Hello ther… |
| O-26 | knowledge | TC-331 | R5-m | knowledge: inbox I-403, corrects KP-303 and KP-211; that a page read hides the banner is likely, not tested. Q-22 updated | Correction to KP-303 (and R4's O-20): the editor's completion banner for Image to Video does show while the editor stays open, and it does not close by itself. |
| O-27 | finding | TC-307 | wrap-up | none: O-22 did not come up again; its starting state could not be built | O-22 not seen again: after the 09:00:50 relaunch a new project from IMG_2863 had no stray music clip (O-22's 「IMG_2863(1)(5)」 / KP-227), so its starting state never came up. |
| O-28 | finding | TC-309 | wrap-up | ebug: ISS-AWA-61; not filed. The reviewer confirms the reading of the PM's 「whole match」 | AI Music Generator, Genre / Mood chips are matched inside other words: with the chip 「Tech House」 chosen (description 「Tech House」), 「House」 already shows as chosen, and pressing… |
| O-29 | environment | TC-326 | wrap-up | none: how iOS opened Instagram from the share targets; nothing typed, backed out. Look at the screen after each share target | Instagram target on Image to Video's result page: iOS asked 「wants to open “Instagram”」 for IG Reels both times but opened Instagram at once for the Instagram target (TC-326, TC-3… |
| O-30 | tooling | TC-321 | wrap-up | fixed: segment helpers kept in the run's tools/ folder; song-save.steps is now a recipe of the table | Segment tools for the next iOS run: tools/music-chips.sh (every Genre / Mood / Theme chip by id), music-controls.sh, music-rest.sh (about 2 min, no timeout wrapper), music-theme2.… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R5-b | 0h 11m |
| R5-c | 0h 42m |
| R5-d | 1h 37m |
| R5-e | 0h 19m |
| R5-f | 0h 29m |
| R5-g | 0h 56m |
| R5-i | 1h 42m |
| R5-j | 2h 04m |
| R5-k | 1h 00m |
| R5-l | 1h 29m |
| R5-m | 1h 42m |
| **Total** (with the time before the first case and after the last) | 13h 18m |

Wall 40h 38m (2026-12-21T10:07Z → 2026-12-23T02:45Z) · idle 27h 20m in 2 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R5-b | Claude | claude-opus-5-5 | 67 | 0.00 M | 0.17 M | 10.85 M | 0.03 M | 1.43 M |
| R5-c | Claude | claude-opus-5-5 | 147 | 0.00 M | 0.22 M | 26.67 M | 0.05 M | 3.17 M |
| R5-d | Claude | claude-opus-5-5 | 231 | 0.00 M | 0.27 M | 50.54 M | 0.06 M | 5.70 M |
| R5-e | Claude | claude-opus-5-5 | 78 | 0.00 M | 0.20 M | 10.94 M | 0.03 M | 1.52 M |
| R5-f | Claude | claude-opus-5-5 | 127 | 0.00 M | 0.23 M | 23.89 M | 0.06 M | 2.97 M |
| R5-g | Claude | claude-opus-5-5, claude-opus-5-6 | 282 | 0.00 M | 1.24 M | 49.33 M | 0.16 M | 7.29 M |
| R5-i | Claude | claude-opus-5-6 | 403 | 0.00 M | 1.75 M | 92.06 M | 0.24 M | 12.60 M |
| R5-j | Claude | claude-opus-5-6 | 501 | 0.00 M | 3.08 M | 107.63 M | 0.38 M | 16.54 M |
| R5-k | Claude | claude-opus-5-6 | 457 | 0.00 M | 3.02 M | 103.53 M | 0.35 M | 15.90 M |
| R5-l | Claude | claude-opus-5-6 | 184 | 0.00 M | 2.11 M | 36.51 M | 0.16 M | 7.09 M |
| R5-m | Claude | claude-opus-5-6 | 254 | 0.00 M | 1.99 M | 54.43 M | 0.21 M | 8.99 M |
| wrap-up | Claude | claude-opus-5-6 | 82 | 0.00 M | 0.90 M | 14.61 M | 0.09 M | 3.05 M |
| **Total** | Claude | claude-opus-5-5, claude-opus-5-6 | 2813 | 0.01 M | 15.18 M | 580.99 M | 1.83 M | 86.23 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | 11 container copies, one per segment R5-b – R5-m with the app's logs (devicectl, KP-277), last logs/R5-m-container-20261223-103552; iOS keeps no live capture |
| ebug-drafts | done | ebugs/2026-12-23-r5: 4 entries (ISS-AWA-58 Text to Speech price, ISS-AWA-59 AI Anime task list ✕, ISS-AWA-60 AI Sketch None button, ISS-AWA-61 music tags), every Fail and observation reconciled; format check 0 errors, verify_ebug_drafts all pass, frames red-boxed; nothing filed |
| ebug-dedupe | done | ecl_query dedupe on PowerDirector Mobile for iOS, read-only: 783 candidates, 6 open on 16.9.0 read against all 4 entries; no open duplicate; two closed tickets are named on the cards (DRI261864-0023, DRI241636-0021); DRI261900P0007, DRI261886-0063 and DRI261900P0004 cover TC-219 / O-14 / the song rows (dedupe.txt) |
| ebug-review-page | done | ebugs/2026-12-23-r5/20261223_eBug_review_AIGC-Watermark-R5_16.9.0.html (4 cards, TR261217-0035); checked at 600 px with every section open in headless Chrome: nothing past the edge. Opening it for the user is the orchestrator's |
| questions | done | 18 questions settled: 15 determined, 3 not reached (Q-1, Q-14, Q-16: visible watermark, not in 16.9.0); R5 confirms Q-24 and changes the banner part of Q-22 (question-status.json) |
| coverage | done | ios/coverage.html (--runs 2026-12-21-r5-full, on the approved table): 3,333 taps; controls 1 with proof, 40 n/a; arrows 2 with proof, 2 ran, 6 n/a; notes 32/32 (6 ran, 26 n/a) |
| knowledge | done | I-399 – I-406 closed; KP-211, KP-303 corrected (also KP-055, KP-216, KP-278, KP-174 now both platforms); KP-201, KP-204, KP-209 and others extended; new KP-315, KP-316; R5 verified stamps on used entries; no disputes; check OK. Left open: Android items I-229 – I-238, I-270 – I-274, I-296 – I-322, I-396 – I-398 |
| usage | done | report.md › Time and AI usage: test time 13 h 10 min in 40 h 29 min, Claude only, 2,769 AI steps and 84.8 M weighted when read at the wrap-up (R4: 3,064 steps, 61.2 M) |
| todo | done | Saved /Users/ethanhsu/Desktop/pdr-spec-casebook/library/pdr/summary.ios.json: 3 versions (12 steps), 3 AT steps, by Claude. |
| hub | done | sent 3 files (4 MB) to the hub |
| recipes | done | 31 repeats: 6 helpers that were played in the run are now recipes (tti-controls, new-project, play-export, song-save, style-controls, style-project: repeats 5, 7, parts of 4, 15, 18, 26, 29). Left: 1–3, 9, 12–14, 16, 22, 30, 31 loop over tiles or chips, which a recipe cannot (tools/music-chips.sh, music-controls.sh, avc-controls.sh, tts-controls.sh); 8, 10 by i2v-gen.sh and ttv-generate-save.steps; the rest are short or depend on the row's own project |
| storage | done | R4 media (9,458 files, 2,934 MB) moved to the Trash (run-media-prune-20261223); logs --apply 0 MB, dedupe --apply up to 2,344 MB cloned |
<!-- /run-tables:wrapup -->

# Analysis: coverage passes, standing inputs, value check, verdict rules

Part of the spec-casebook skill (workflow steps 2–3), after `reading-the-spec.md`.

## Coverage passes (user, 2026-10-21)

Reading board by board finds what is drawn; these passes find what the spec states but a reading skips. Run them on
the board notes before writing `requirements.md`, on every new table and every update. Each pass writes its own
requirements (cite the board as usual). A cell the spec defines becomes a requirement and gets a row; a cell the
spec is silent on becomes an Open question, never an invented case, except the user's QA rules (Stop notice, leave
and return, waits), which apply to every job.

**Every Open question gets an observing row (user, 2026-11-25).** A question is not left to chance: when it is
written (in an analysis, from a ruling, or at a phase wrap-up), a row is written with it that takes the app to the
point in question and records what it does. Where the rows can rest on an assumption, the row asserts the assumption;
where nothing can be assumed (「stop, jump back or loop?」), the row's Expected Result says what to record and that any
outcome is recorded as a Fail (question) for the owner, not a pass. The question names the row's TC id, so the next
run reaches it and its wrap-up can determine or file it (`ebugs.md` step 1). A question no row can observe (a spec
file nobody has read) ends `No row: <why>`. `check.ts` warns on an Open question that names no active row. Video
Enhance's Q-14 said 「No row asserts it」 and stayed open through three runs for that reason.

1. **Flow arrows.** One requirement per arrow in `arrows.json` (`[DS: flow arrow <node> <Figma URL>]`). Each needs
   a row: its own, or an existing row that walks the edge, named on the requirement as `Walked by: TC-…`
   (`check.ts` accepts that as coverage). A forward edge does not cover its return edge. A row that stops at a
   confirmation dialog covers only the arrow into the dialog: the confirming edge (Delete → the cards are gone) needs a
   row that taps it (2026-10-27: no row confirmed a History delete until the Android cross-check found it).
2. **States per job.** List every job the feature runs (for AI Mini Drama: outline, characters, Create my character,
   chat revision, storyboard, scene image and Location, chat image update, Storyboard Preview, scene video,
   video regeneration, full video, captions, download/export) and fill a grid in `requirements.md` → `### Job
   states`: start/loading, success, failure (copy and refund), retry, second failure, partial success, Stop (notice
   and credits), leave and return, longest wait, done notice (toast, push). The start/loading cell names the row that
   checks that job's own status line (「I'll create a video - give me a moment...」), not another job's (2026-10-27: the
   video job borrowed the outline's). The retry cell checks what the retry brings back (the whole result, e.g. the
   outline with its characters), and the success cell checks that no message claims a result before it exists (2026-10-27:
   Try again returned an outline without characters; 「Created the complete storyboard」 came before Generate). Each cell names the rows that check it or
   says `n/a (spec silent)` / `n/a (<reason>)`; `check.ts` fails an empty cell or a row ID that is not active.
   **Error classes (user, 2026-10-22, REQ-030):** a second grid `### Error classes` splits the failure column by the
   classes the spec names (4xxx, 5xxx, 6xxx, …): rows = jobs, each cell the rows that check that class's card copy,
   ⓘ, dialog and refund. A rule stated for one job's class (e.g. 「5xxx cards drop the ⓘ」) is checked on every job it
   names. (The scene-video 4xxx / 5xxx rows were missed until 10/22 because one failure column hid them.)
3. **Fields × rules.** List every input (idea, character description, scene description, scene-video description,
   rename, age, voice) and apply every rule the spec states for any input to all the inputs it names: limit and
   counter, paste, recover below the limit, required, each way to finish editing, discard on close. Discard on close
   means every button of the discard dialog (Keep editing keeps every input, Discard saves nothing) and every way to
   close (X, swipe, Android back), not only that the dialog appears (2026-10-27). Option lists (Gender, Ethnicity,
   languages): each option the spec names, once, in the spec's order (2026-10-27: 「Other」 listed twice).
4. **Numbers.** Every number the spec states (credits, durations, counts, sizes, percentages, line limits) gets a
   requirement that quotes it. A pick "at random from a pool of N" gets a row that draws several times and checks the
   picks vary within the pool, not one that taps twice (2026-10-27, 「Surprise me」 from 10 strings). Credit numbers are binding (see requirements.md format).
   **Ranges and lookup bands (user, 2026-11-12, video-enhance REQ-015).** A stated range or a lookup table of bands
   (「source 1–30 fps → 30fps, 31–60 → 60fps」) gets fixtures at both ends of every band, and at the two outer ends
   of the whole range: its lowest value (the 1 of 「1–30」) and its highest, or the highest a source can have when it
   is open-ended. Edges where two bands meet are not enough: Android R1 took 24, 30, 31, 50, 60, 61, 120 and 240 fps
   (TC-052 – TC-055) but never 1 fps, where the app selects no fps and disables every fps chip. List each range's
   values in the requirement's grid line so `check.ts` readers see which ends a row takes.
   **During a gesture (user, 2026-11-12, REQ-015).** A rule that something follows a drag while it moves (a Preview
   frame following a handle, a time following a knob) is a timing rule: its row's Notes say 「Evidence: screen
   recording of the whole drag」 (`run-android.md`, *Judging a drag*; on iOS a recording through the run tools), its
   Expected Result checks several moments during the movement, not only the end, and when the spec gives no allowed
   delay the analysis opens an Open question for PM with the row's assumption (until answered: no visible lag,
   the frame keeps up with the handle). R1 passed four such rows from one screenshot each; another tool's recording
   found the lag.
   **Scenarios, not only rules (user, 2026-11-12, video-enhance REQ-016).** A row that checks a rule once does not
   cover its scenarios. Each gesture is run in both directions (a selection body dragged later *and* earlier, each
   handle dragged outward *and* inward). Each limit is approached from just under it, with a start after 00:00 as well
   as from 00:00, and checked to the frame, not only by the rounded label. A price rule is read at several lengths:
   a short one, a middle one and the Mode's own limit (30 s, 90 s and 8:00 / 2:30), and in both directions of a
   setting switch that changes it. A default derived from a source (selection length, fps, resolution) is read on
   the screen that shows it, together with the label of the source it came from. Shown 2026-11-12: the 11/10 tables
   matched all 271 spec agent cases by rule, but about 120 per platform ran only some of their scenarios. Examples:
   price at 1 s and 3.2 s only, the body dragged one way, 29 / 59 / 119 fps never opened.
5. **Persistence and sessions.** For everything the feature saves (task, title, thumbnail, chat position, episode),
   check reopen, rename, same and new session, reinstall and next episode, as far as the spec states them.
6. **MX flows.** Tiers, daily chats, charge cards, first-use credits, free trial, discount. The MX file is part of
   the spec set (Design, then MX, then PM).
7. **PM-only features (user, 2026-10-21).** A feature, state or rule the newest PM spec states but the Design spec
   does not draw still becomes requirements and rows now, written from the PM spec: source tag `[PM:<board>]`,
   Notes 「PM-only: no Design frame yet (Design <date>)」. Never skip one or hold it back as a question. When a later
   Design spec draws it, the update modifies those rows to the Design version (Change `modified`, reason "Design
   now draws it") or removes them if the Design leaves the feature out on purpose (an explicit removal note, not
   mere absence). Each update re-checks every PM-only row against the new Design.
   **Design and PM disagree (user, 2026-10-22):** use whichever is **newer** when the dates tell (a dated update
   board, a "1005_Update" label, a "10/16 update" note): e.g. PM 10/16 three video models beat the older Design frame,
   and the Design 1005 "Exceed word limit" frame beats PM §13.11 of 10/2. Write the row from the newer source and put
   the other one in Notes; re-check it at every update of either spec. When the dates can't tell which is newer,
   write the row from the Design (default), mark it 「check on device」 in Notes, check the app's behaviour in the next
   run, and decide with the user before filing anything on it.
   **Design first (user, 2026-11-13, video-enhance REQ-018):** where the two disagree the Design has priority; the PM
   wins only when its item is **newer** (above) or was **created from a bug** (it cites an eBug, or its note says it
   answers one). A newer PM item wins even when it is only a proposal ([建議]) (user, 2026-11-13: the Timeline
   paste-back of PM D4, 9/29, stays over the undated Design routing note). An older PM item never beats a Design
   frame or a Design note whose words cover the case; an Open question's assumption follows the same order. Date a
   Design item by the label on its own board: a dated label on another board of the same section (「1005_Update」 on
   Main Flow) does not date it; a PM page written to align with a Design version (「對齊 Design 26.09 v2（9/29）」) is
   newer than that version. Put the losing version in Notes and the Open question.
   **A Design frame older than the newest PM spec file (user, 2026-10-22, REQ-029):** where it conflicts with that PM
   file, the PM governs, even when the PM board itself carries an older date (Design 1016 「Chat navigation」 lost to
   PM Spec 20261021). What such a frame adds and the PM does not contradict (another exit, a landing page) still
   becomes rows; where the PM says nothing, the newest Design frame beats an older Design frame. Earlier answers
   decided by board dates (Q-12, REQ-028) stand until the user re-decides them.
8. **Exits × stages (user, 2026-10-22, REQ-030).** List every way out of the chat the spec names (Back, system back
   on Android, History, New chat, the credit pill, a sheet's X / Cancel) and every stage (empty chat, outline
   generating, saved with nothing generating, each short job generating, video generating). Fill `### Exit × stage`
   in `requirements.md`: each cell names the rows that check the dialog (or its absence), what Stay / Keep Generating
   does and the page Leave anyway opens, or `n/a (<reason>)`. A rule stated for one exit (「Back during generation
   asks first」) applies to every exit the spec says is equivalent (Design 1016: 「任何階段都適用」). `check.ts` fails an
   empty cell or an inactive row. A failed job is a stage too (outline failed before any outline exists: the chat
   must still ask before leaving and must not be saved; 2026-10-27, O-4). Sheets with their own exits (Make your character, Finish your characters) get the
   same treatment for each exit × each of their states: X and Cancel, each answer of the dialog they open (2026-10-27:
   only Cancel → Leave anyway had a row for Finish your characters).
   **Android system Back (user, 2026-10-28, REQ-051):** on an Android table, system Back is an exit of **every** page,
   sheet, dialog, popup, picker, editor and full-screen viewer the feature opens, not only of the chat. List them in
   `### System back` in `requirements.md` (one line per screen, from `inventory.json` screens and panels plus the
   pages the PM spec names): each names the row that presses system Back there and what it must do (the same as the
   screen's own X / Cancel / Back when the spec draws one, the leave dialog where the spec asks first, closing the
   keyboard first when an input has focus), or `n/a (<reason>)`. A screen the spec gives no way out does not stay
   silent: its row records what system Back does and the spec gap is an Open question.

9. **Hidden clauses (user, 2026-10-22, REQ-032).** A requirement can hold a clause the screen does not show: what is
   sent or uploaded ("only the cropped image is sent"), what does or does not run ("STT is not run", "reruns only
   the failed segments"), where a value comes from ("remote-configured (Firebase)"), what is kept on the device,
   what is charged or refunded per item. A row that checks only the visible half leaves the clause untested (TC-097
   checked 「No captions」 but not "STT not run"). Fill `### Hidden clauses` in `requirements.md`: one line per such
   requirement with the clause, how a tester observes it (the app log after a log pull, the credit ledger, the
   files a log pull brings back, a reinstall, RD changing a server value) and the rows that check it that way.
   Write the evidence into the row's Action or Expected Result; park the row (`needs` + `unavailable`) when nothing
   on the phone shows it. `check.ts` lists every requirement whose text matches the hidden-clause words and fails one
   missing from the grid.
10. **Variants (user, 2026-10-22, REQ-032).** A rule the spec states for several tiers, models, languages or other
   variants gets a row per variant (Free / Pro / Pro+; Best / Standard / Fast; ENU / CHT / JPN). One "any tier" row
   does not cover them (TC-218 stood for three tiers). Fill `### Variants`: one line per requirement × variant with
   its rows. `check.ts` fails a requirement naming two or more tiers, or "each tier / model / language", that lacks a
   line per variant.
   **Every drawn appearance is a variant (2026-11-27, christmas-new-year-sale DRA262611P0331).** When the Design
   draws a screen in more than one appearance (dark / light, landscape, a short device), each appearance is a variant
   of that screen's requirement, whether or not the PM text names it, and its row says what changes per appearance
   (the background or art of each themed element, read from the frame: 「pale cream card」, not 「seasonal
   background」). A row with an appearance sets it in its Precondition, with the app's own Appearance setting
   (Android ☰ › Preferences › Appearance overrides the system switch). (v2 split dark / light only for the Launcher
   banner, whose PM line said 「dark / light」; the IAP page, drawn as IAP_year dark and light, kept one row whose
   「seasonal background」 passed a navy dark-mode card seen in light mode in R2.)
   **Every copy of a screen is read (user, 2026-11-27).** The miss above began in the reading: the board drew two
   frames both named 「IAP_year」 side by side and the analysis read one. Wherever a board holds two or more screens
   with the same name, fill `### Repeated screens` in `requirements.md`: `| Board | Screen | What differs | Rows |`,
   one line per repeated name, `What differs` read from the frames themselves (「dark: navy card, gold title · light:
   pale cream card, dark title」) and `Rows` the rows that check each copy, or `same: <why>` (one screen drawn again
   at a later flow step, a pressed state already covered) or `older: <newer copy>`; a board whose repeats are all flow
   steps may take one line with Screen `*` and `same:`. `check.ts` fails a repeated name of `inventory.json` with no
   line, and a row-trace naming no active row.
   **Expected Results name the look (user, 2026-11-27).** Where a row checks a themed or appearance-dependent element,
   its Expected Result states what the Design draws for that appearance (colours, art, which card or banner), never
   only a category (「seasonal background」, 「themed style」, 「festive banner」): a category passes any wrong art.
   **Languages reach every text screen (2026-11-26, christmas-new-year-sale REQ-009).** When the feature ships in
   several languages, every screen or dialog with user-facing text the feature adds or restyles gets a row per
   language, whether or not a translation sheet names it; with no sheet, the row checks the text is in that language,
   complete and fits, and an Open question records that the wording is unspecified. (v2 gave the 27 languages only to
   the interstitial the 多國文案 sheet covers; the Not Enough Credit dialog had English rows only.)
   **Every drawn appearance is a variant (2026-11-27, christmas-new-year-sale DRA262611P0331).** When the Design
   draws a screen in more than one appearance (dark / light, landscape, a short device), each appearance is a variant
   of that screen's requirement, whether or not the PM text names it, and its row says what changes per appearance
   (the background or art of each themed element, read from the frame: 「pale cream card」, not 「seasonal
   background」). A row with an appearance sets it in its Precondition, with the app's own Appearance setting
   (Android ☰ › Preferences › Appearance overrides the system switch). (v2 split dark / light only for the Launcher
   banner, whose PM line said 「dark / light」; the IAP page, drawn as IAP_year dark and light, kept one row whose
   「seasonal background」 passed a navy dark-mode card seen in light mode in R2.)
   **A setting's values are variants too (2026-11-04, Video Enhance).** Every value the user can choose for a
   setting that changes what the feature makes (Mode, style, fps, resolution, quality, length, voice) gets a row that
   *uses* it: chosen, carried through the action it changes (generate, export, save) and checked in the result (the
   saved file's fps and resolution, the look the style names, the price the value sets). Rows that only tap the chip
   and look at the panel do not cover the value; the default value does not stand for the others. List them in
   `### Variants` as `R-… × <setting>=<value>`. Shown by the spec agent comparison of 2026-11-04 (TC-VE2-171, 172,
   185–220): no row generated with Professional, Sharp, 60 / 120 fps, 720p or 4K, and none checked the saved file.
   **Every combination (user, 2026-11-10, REQ-008; replaces 「one row per value is enough」).** When two or more such
   settings are chosen together, every combination of their values is a row of its own: the full cross product
   (Video Enhance: 2 Modes × 2 styles × 3 fps × 3 resolutions = 36 rows), each chosen, priced, generated and checked
   in the result (the price shown and charged for that combination, the saved file's values). Write the
   `### Combinations` grid in `requirements.md`: one `- Setting <name>: a, b, c` line per setting, then
   `| Combination | Rows |` with one line per combination (`Mode=Standard · Style=Natural · fps=30 · Resolution=720p`)
   naming its row, or `n/a (<why>)` only where the spec says the combination cannot be chosen (a disabled chip).
   `check.ts` builds the cross product from the setting lines and fails a draft with a combination missing or naming
   no active row, and a draft whose Variants grid names two or more settings without the grid. When a price depends
   on the combination, the row states its exact price (seconds × that combination's rate); a rate the spec set does
   not give is a Q-n, never "the price changes". Shown on 2026-11-10: the spec agent's 36 combination cases
   (TC-VE2-185–220) and 36 price cases (TC-VE2-114–149) had only 6 value rows against them.
   **A category rule names a control only where each member has it (user, 2026-11-18, aigc-watermark REQ-003).** When
   the spec states a rule for a category (「Image 類」, every video result, every timeline tool) and names a control or
   screen in it (「Full Editor」, View, Share), a member's row walks that control only where a board, the domain
   knowledge or a build shows that member draws it. Otherwise the row checks the rule's other parts and an Open
   question asks whether the member should have the control: a missing control is never written as that member's
   expected step, so it never becomes a Fail or an eBug. Shown on 2026-11-18: R-024 (PM 「Image 類 … Full Editor」)
   put 「Tap Full Editor」 in AI Art's TC-046, but AI Art has no 「Full Editor」 (KP-090), and it was drafted as a bug.

10b. **Control states (2026-11-11, phd/batch-editing REQ-011).** A control drawn with more than one state (normal /
   disabled, on / off, a label that changes: 「Enhance」 / 「Enhanced」) gets its state written for every event that
   can change it, each its own check: entering the screen, a change on the current item, the action itself, Undo of
   it, Redo of it, switching to an item with and without its own pending change, and the input modes that feed it
   (linked / unlinked size). A panel that hides or covers other controls (Curve / HSL over the strip) gets what hides,
   what stays (「All」), what does not react, and every way back (collapse, another tool). Folding a panel and opening it again keeps its values and selection (curve point and channel, HSL colour
   and its three values): one row per panel (2026-11-12, phd/batch-editing REQ-013, missed until the Figma Agent's
   `curve-collapse` / `hsl-collapse`). One 「record when it is
   grey」 row is not enough: Android TC-153 stood for eleven state checks (spec agent ADJUSTMENT-ALL-* and CROP-ALL-*).
   A rule the spec changes in place (DR-05g on 2026-11-11, one character) reaches the table only through the change
   check, so run `figma-check.ts` and read `figma-text.ts` before every draft.
11. **Every control (user, 2026-10-28, REQ-038).** A PDF-only analysis has no `inventory.json`: trace the 「Controls
   (PDF-read)」 lists of `board-notes.md` to rows by hand and leave this pass owed (`reading-the-spec.md`, *No Figma
   access*). After the rows are written, run `node scripts/controls.ts <feature>
   <platform> --draft <id>`: it lists every control group of `inventory.json` for the platform in
   `<draft>/control-trace.json` and fills what the table already shows (`how: arrow` = the control starts an arrow
   whose requirement has rows; `how: label` = a row's Action quotes its label). Trace every other entry: `press` =
   the rows that tap it (one press per group: one copy of a repeated button, one choice of a set), else add a row (or a step to the row that
   reaches that screen) and name it, or `n/a: <why>` (not tappable in the app, decorative, other platform's frame).
   An **input** also needs `dismiss`: the row that closes its keyboard (Done, return, tap outside, `device.ts
   hidekb`), so no run leaves a keyboard over the next step. Check the auto traces too: a label match can name a row
   that only mentions the text. `check.ts` fails a draft with an untraced control, an input without a dismiss row,
   or a trace naming a row that is not active; Save copies the trace to the table. `app` lists the app's
   accessibility ids or labels for an entry whose Figma label differs (e.g. `creditsHomePage.UIButton.detail`), so a
   tap on it matches first; fill it from the page's "Taps that matched no control".
   **Twin and look-alike controls (2026-11-04, Video Enhance).** "One copy of a repeated button" means the same
   control drawn again (the same chip in two frames); controls that do different things are never one press, even
   when they share a component or icon:
   - **Twins:** the two ends of a range or trim (left / right handle, start / end), increase / decrease, previous /
     next. Each gets its own press and its own row when the spec says either can be used ("drag either side handle"
     = one row per side, each checking its own limit). TC-VE2-020, 022, 110, 111, 157, 158, 242, 256, 258: every
     row dragged only the right trim handle.
   - **Role from the screen, not the name:** decide what a control is from where it sits and what is drawn with it
     on the board image (a knob under a time bubble on the strip is a playhead; a knob at the end of the selection
     is a trim handle), never from its icon or layer name alone. A control whose role you cannot tell from the image
     and the notes is a Q-n, not a guess. TC-VE2-159–161: the playhead drag control (`round/ic_btn_drag` under the
     「00:00」 bubble) was traced as the trim handle, so no row scrubbed the playhead.
   - Check every `how: label` or `how: arrow` auto trace against the same rule: an auto trace that names a row
     pressing the control's twin or look-alike is replaced by a row that presses this one.
12. **Every entry point, every control once (user, 2026-11-26).** A feature reached from more than one place gets
   its full flow from the primary entry, and from every other entry a UI pass that presses each control once. Never
   assume two entries lead to the same screen or behave the same way.
   - **Find every entry.** For editor-toolbar places, run `node scripts/entry-points.ts <product> fetch`, then
     `node scripts/entry-points.ts <product> "<tool name>"`. The fetch reads the newest dated tab of the product team's
     toolbar sheet (`product.json` › `entry_points`, KP-107). Also list every other entry the spec, Figma, the knowledge
     (`knowledge.ts … --grep entry`) or a build shows: Launcher big and small shortcuts, the AI Magic tab, Mine ›
     demos, banners, notifications and push, deep links, another tool's 「You might also like」, the tool's own task
     list or history. The sheet's brackets limit an entry to a platform or release (「Android沒有」, 「4/E IOS」).
     **Read the sheet for the table's own platform (user, 2026-11-27):** run the lookup with `--platform ios|android`.
     A place marked for the other platform only (「(4/E IOS)」, 「(iOS)」, 「Android沒有」, 「only Android」) gets no row,
     no Open question and no eBug on this platform, and a note split 「(iOS) … (Android) …」 counts only its own
     platform's part: some behaviours are iOS- or Android-specific. Shown 2026-11-27: the Android AIGC Watermark
     table wrote 12 rows for 「AI Remove (4/E IOS)」 (TC-214 – 225), and DRA262611P0341 reported it missing on Android.
     The same tool under two selection toolbars counts as two entries: Video and PIP Video act on the main track and an
     overlay, and Photo and PIP Photo do the same.
   - **`### Entry points` in `requirements.md`.** Write one line per entry: its path
     (`Editor › select a main-track video › Enhance › Video Enhance`), where it comes from (sheet tab, board, KP),
     its platforms, and the Section that holds its rows. Mark the entry the spec draws as `primary`.
   - **Primary entry: the full table.** The rows the other passes write run from the primary entry, as before.
   - **Every other entry: a UI pass (user, 2026-11-26; replaces 「full flow per entry」 of the same day).** Each
     entry gets its own Section (`Entry › <path>`) with a few rows, each step on its own line, that together:
     - reach the feature through that entry and check the landing screen and what it brings in (the selected clip,
       the photo under the playhead, nothing, an Add Media pick)
     - check every value the screen reads from that input against the input's own (fps, resolution, length, aspect,
       the selection): an imported timeline clip is where these go wrong (Video Enhance read the wrong fps from a
       timeline clip)
     - press every control and choose every option once (each chip value, toggle, slider, tab, sheet, ⓘ, link),
       with no combinations and no scenario variants, and check that each one responds as the spec says, with no
       error, crash, freeze, empty state or wrong value
     - press the main action once (Generate, Enhance, Apply, Export) and check where its result lands from this
       entry (it replaces the clip on its own track, opens a new project, or is saved to the album)
     - press each exit and, on Android, system Back once, and check where each one leads
     Use the control inventory (pass 11, `control-trace.json`) or the primary rows' controls as the checklist and name
     it in the row's Notes. Combinations, limits, failures, tiers, MUI and one-way states stay with the primary entry.
   - **When the spec is silent (user, 2026-11-26).** Where the spec draws one entry and says nothing of another, the
     other entry's rows assert the primary entry's behaviour, with no Open question. A difference a run finds is filed
     or raised at the phase wrap-up (`ebugs.md` step 1). Open a question in the draft only for a real unknown that the
     primary behaviour cannot answer: what an entry brings in that the primary does not (a selected or trimmed clip,
     an overlay), where its result lands, an entry only one source places (the sheet but no board), or a behaviour
     the user reported. One question per such unknown, never one per entry asking 「the same as the primary?」 (the
     first drafts of 2026-11-26 had 42 of them). An entry the build does not show gets a row that records its absence;
     the absence becomes a PM question at the wrap-up and the entry is never dropped.

## Standing inputs (user, 2026-10-21)

Read these on every new or updated draft, even when the spec set has not changed.

1. **Request ledger** `library/<product>/<feature>/requests.md`: every request from the user, a colleague, a reviewer or RD
   (ID, date, from, request, kind `table` / `run` / `analysis`, platform `ios` / `android` / `both`, status). When
   the user asks for coverage, a check or a run rule for a feature, add an entry there in the same session (dated,
   next ID). Re-apply every open `table` entry: its requirements cite the entry (`[Req: REQ-…]`) and the
   `### Request ledger coverage` table in `requirements.md` lists entry → requirements. `check.ts` fails a draft that
   leaves an open table entry for its platform uncited. `run` entries go to the run rules and `phases.json`;
   `analysis` entries change this skill.
2. **Tickets** (rule 3 below).
3. **Build notes.** Read the RD Note on the Testing Request of the build to be tested (「驗證重點 (QA)」 and similar
   "what changed / what to verify" lists; `ecl_query.py` or the TR page). Each point becomes a row in a `Build checks`
   section citing `[Build: <TRCode> RD Note (<build>)]`, unless a row already checks it (then add it to that row).
   A build check retires after it passes on two builds, unless the spec also states it.
4. **Template roster** (rule 6 below), including the category header icons.
5. **Run findings.** An observation (O-n) or a filed bug from an earlier run that no row would have caught gets a
   row in the next draft.
6. **Domain knowledge (user, 2026-11-03).** `node scripts/knowledge.ts <feature> <platform> --for analysis --out
   <draft>/knowledge.md`, read once before the coverage passes (the CyberLink, product and feature entries merged;
   the store is kept by the domain-knowledge skill, which you need only when someone gives new knowledge).
   - `term` entries settle what the spec's words mean (the screen, job or control they name).
   - A `rule` with authority `spec` or `team` applies wherever it names a job, screen or input the feature has, like
     the user's QA rules in the coverage passes: write the requirements it gives, cited `[KB: KP-004]`, and list every
     applicable rule in `requirements.md` › `### Domain rules` (entry → requirements, or `n/a (<why>)`).
   - A `decision` is applied in the value check: no row asserts what it rules out, and a run finding it explains is
     not filed. A `risk` tells the passes what to vary (an extra variant or hidden clause on the requirement it names).
     A `question` goes to Open questions, citing the entry.
   - An `observed` rule, a `fact` or a `quirk` is an expectation, never a row's only basis: use it to spot what the
     spec leaves unsaid (an Open question, or a hidden clause the spec does state). A finding resting only on one is a
     PM question, not an eBug (AGENTS.md, owner and type).
   - Where the spec and an entry disagree, the spec wins for its feature: an Open question, and the entry goes to the
     domain-knowledge skill to be marked `disputed`.
   `check.ts` fails a draft that leaves an applicable rule out and warns when the knowledge changed after the draft
   read it.

## Spec agent comparison (only when the user asks; user, 2026-10-27, REQ-036 / REQ-037; replaces REQ-031)

A report for the manager, never a step of the analysis and never a source of rows. Run it only when the user asks
for the comparison, on an approved table or a draft.

1. `node scripts/spec-agent-gaps.ts <feature> <platform> --draft <id>` (settings in `library/<product>/<feature>/spec-agent.json`)
   lists the spec agent cases the newest `comparisons/<date>_casebook-vs-spec-agent.mapping.json` does not mark
   covered, with each case's source (`spec` = a PM, Design, Figma or MX file; `request`; `build` = an RD note;
   `casebook`; `other`). It reads the committed snapshot `library/<product>/<feature>/spec-agent/<platform>.json`; when a clone
   of the spec agent repo is at the configured path (`~/Desktop/Spec Agent`), it first fetches it, reads
   `origin/main` with git only (never its working tree) and refreshes the snapshot (`--snapshot` skips the clone,
   `--refresh` only refreshes the snapshot).
2. Map each listed case to the casebook in the new mapping (`covered TC-…`, `older spec`, `stated differently`
   (pass 7), `not from the spec`, `not covered`) and save it next to the old one.
3. Build the comparison page `comparisons/<date>_casebook-vs-spec-agent.html`: coverage counts both ways, the cases
   only the casebook has, and every spec agent case it does not cover with the reason. Publish it when the user asks.
   **Format (user, 2026-11-04):** the design of `library/pdr/ai-mini-drama/ios/comparisons/20261027_casebook-vs-spec-agent.html`
   (copy its styles): one short column in 繁體中文 and English with a toggle (中文 first); the answer first (one
   paragraph and three tiles: spec agent cases in the casebook, casebook cases in the spec agent, the one number that
   matters most), then one status bar with its legend, what each side is based on (spec agent / casebook side by side),
   where the rules differ, *Only the casebook checks*, *Covered is not the same as tested*, *Next*, and the long lists
   collapsed at the end with a sources line. By default the page compares the current table as a fresh comparison,
   with no version history (user, 2026-11-04: 「ignore the v1 v2」); a step line per table version, *What changed since*
   and the new rows against the spec agent are added only when the user asks how coverage moved. Never stack a summary
   over an older page's lists (2026-11-04: Video Enhance's 「after the rerun」 page still listed the 50 old gaps).
4. The report only describes; it adds no rows. Changes to the table come from the analysis (*What this repo is for*)
   or from a request in the ledger.

## Value check (user, 2026-10-21)

After the passes and inputs, before writing rows. List everything left out in `update-plan.md` → "Not added", one
line each with the reason, so the reviewer can overrule it.

1. **Merge** rows that check the same thing: a regression ticket that repeats a case, including a case added in the
   same draft (fold the ticket into that case's Notes). Never merge the variants of a spec rule (pass 10): each tier,
   model or language the spec names keeps its own row.
2. **Drop** characterizations (record what happens, no expected result) and server behavior a tester cannot see in
   the app, unless the spec states it: a stated server rule (which segments a retry reruns, what was uploaded) is a
   row checked through the app log, parked when no log shows it (pass 9).
3. **Retire** build checks that passed on two builds and regression rows whose ticket is closed (mark them
   `removed` with the reason).
4. **Park, don't drop,** rows that need a fixture the run cannot provide (purchase, new account, finite chat limit,
   failure fixture, microphone): keep them, tag their `needs` in `phases.json` with the reason under `unavailable`,
   so runs record them Blocked without spending time. Money and quota rows matter even when they can't run yet.
   A phone or app setting (notifications, permissions, gallery contents, language) is not such a fixture: the run
   sets it itself (`run.md` step 4, user 2026-11-18).
   **Look for a free route first (user, 2026-11-12, video-enhance REQ-015).** Before parking, and again at every
   update, check whether the blocker has a route that costs nothing: a store purchase can run with the store's test
   card on a license-tester account (Google Play 「Test card, always approves」, no charge) once the user agrees; a
   page reached only with a low balance may also open from another control the spec draws. Write that route into
   the row's Precondition and the feature's `fixtures.md`, and keep the go-ahead as the only `needs`. R1 parked
   TC-097 (buy credits → back to the panel) as 「needs purchase」; another tool bought the same pack at no charge and
   found the app returns to My Credits, not the panel.
5. Requirements from a spec set that is no longer current (older PM frames the newest set does not contain) are not
   added; note them under "Not added".

## Coverage and verdict rules (adopted from the spec agent, 2026-10-19)

Ten rules adopted from the Codex spec agent. The coverage passes and standing inputs above produce their rows; these
stay the reference for what each must contain and how a run is judged. The table stays a plain CSV: add rows and
requirements, not contracts or claim files. Each added row still needs a `Spec Ref` in `requirements.md`; a rule-derived requirement
cites its rule (e.g. `[Rule 2: wait thresholds]`), a flow arrow cites its Figma node.

1. **Flow arrows.** Coverage pass 1: every directed edge, including back, cancel, close, error and return edges, cited
   by its Figma node.
2. **Per-stage interruption matrix.** Coverage passes 2 and 8. Stop explains what stops and the credit consequence;
   leaving and returning keeps a recognizable, usable task with nothing silently lost. **Wait thresholds:** a wait
   with no other useful action longer than **5 s with no animation** or **10 s with an animation** is a bug.
3. **Regression rows from past tickets.** Before each run, pull the feature's open and resolved-but-not-closed eBugs
   on the platform (`ecl_query.py bugs --product … --text "<feature>"`, every source tag) and add one recheck row per
   ticket. Expected Result is the ticket's Expect Result; the Notes column names the BugCode. Where a ticket's
   expectation conflicts with the Design spec, say so in Notes; Design wins. A resolved ticket that still
   reproduces is a reopen, not a new bug. A ticket that repeats a case is folded into that case's Notes (also a
   case added in the same draft); a regression row retires (`removed`) once its ticket is closed.
4. **Results and dispositions.** Results are Pass, Fail, Blocked, Inconclusive and Not run. Every Fail and Blocked
   carries a disposition (`run-log.ts set … --as <d>`): `defect`, `spec-addition` (runtime behavior no spec covers →
   ask PM/Design to add it), `question` (spec covers it but is unclear → queued, asked only after the full run),
   `observability` (can't be observed or forced → ask RD for a diagnostic or fixture) or `test-data` (fixture,
   account or device state this run can't provide). **Missing required behavior is a Fail**, never Blocked; checks
   that depend on it are Blocked with disposition `defect` and name the failing case. Inconclusive goes to a
   recovery queue and is re-run; it never counts as a pass. Keep these dispositions separate in eBug drafts too.
5. **Account tier and quota setup.** Switch the app tier through Launcher › Pink › ☰ › [0] IAP › Status
   (Follow account / Free / Pro / Pro+), verify it in Mine, and restore the previous value after the tier group; no
   purchase or extra account is needed. Daily chat limits are server-configured (the spec agent's MX source gives
   10 / 30 / 100 as examples; Android: Free 10, Pro 100). While the Developer Server limit is 9999, quota cases are
   recorded as accepted assumptions, not passes. First-use credits and trial banners need a fresh install.
6. **Complete template catalog.** Freeze the full template roster for the build, server and locale (every category,
   every lazy-loaded page, duplicate names by position). Per the user's 2026-10-15 rule each template gets its own
   journey through a playable final video. Freeze the roster on the device into the draft folder
   (`template-roster-<date>.json`: category, position, slug, name, count, build, server, locale) and give every
   template its own rows in the table (user rule, 2026-10-19): one for the card, preview and Make my version, one
   for the full journey to a playable video with the credits charged per stage. Never sample templates. If the
   roster on the device differs at run time, report it and re-freeze before running the template rows.
   Template journeys use Seedance 2.0 and generate the full episode (user, 2026-10-19). Run the template rows
   last; before each journey, if the balance is below one journey's cost (about 300 credits), stop the template
   rows, mark the rest Not run and list them in the run report. Never buy credits to continue.
   **AI Mini Drama, 2026-10-21 (REQ-019):** the template journey rows stay in the table but are recorded Blocked
   (`needs: full-generation`, listed under `unavailable` in `phases.json`): the user was asked not to run that many
   full generations. Card rows (cover, preview, Make my version, format card) still run.
7. **Text and generated content.** Scan every page and state for spelling, grammar and punctuation in ENU, CHT and JPN.
   Check generated storyboard text for the requested language, empty fields, duplicated lines, garbled characters
   and English quote marks in English output.
8. **Colleague directions.** Custom media: the reference preview shows the selected photo (allowing for an explicit
   crop). Required fields: omit each one separately and record the feedback. Keyboard and layout: entered text never
   overlaps adjacent controls; finishing editing and proceeding works with the keyboard open or closed. Filters:
   compare facet values with the actual collection, including Southeast Asian and Mixed. Output reuse: save → reopen
   → reuse a generated asset in a new task.
9. **Evidence and order.** Capture baseline, trigger and result for each case; use Appium screen recording for audio,
   captions and motion. Order the run by state: first-use, coachmark and bubble checks before anything consumes them,
   then input → outline → character → storyboard → video → History, with destructive and reset cases last. A case
   that needs a fresh install says so in its Precondition.
   **One-way state (user, 2026-11-11; R1 TC-013 turned the Demo page off, so TC-014 was Blocked).** A row that leaves
   a state the app keeps and the UI cannot undo (「Don't show again」 ticked by any path, a dismissed first-use hint,
   a consent, a setting with no way back) runs after every row that needs the state as it was. When two rows each
   consume it, every one after the first gets a reset: order them last in their phase, each behind its own reset
   (Android: `pm clear` + the phone's sign-in, or uninstall and reinstall, with logs pulled first; on the QA iPhone
   no reinstall, so Blocked as test-data), and say 「Reset (part of this case)」 in the Precondition. When building
   `phases.json`, list for each row the kept state it sets and the state its Precondition needs, and check the
   order against both. When the later consumer checks the same outcome as the first (both expect the Demo page
   gone after the tick), the first one's evidence is enough: record the later row from it, citing the row and its
   screenshots, and reset only for an outcome no earlier row has observed (user, 2026-11-11). Don't cap generations below what the cases need.
10. **Dedupe and platforms.** Dedupe per OS (`ebugs.md`, step 3). Keep separate iOS and Android tables. Android
    baseline: no Pink menu (`run-android.md`), Pro instead of Pro+, Google Play billing, chat limits Free 10 / Pro 100.

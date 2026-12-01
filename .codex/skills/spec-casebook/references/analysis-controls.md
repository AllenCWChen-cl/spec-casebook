# Analysis: coverage passes 11 and 12

Part of the spec-casebook skill: coverage passes 11 (every control) and 12 (every entry point) of `analysis.md`,
moved here whole. Their numbers are cited across the repo as 「`analysis.md` pass 11 / 12」 and stay as they are. Both
run after the rows of passes 1–10b are written. Why a rule exists is in `../HISTORY.md`.

| Pass | Part |
|---|---|
| 11 | Every control: `controls.ts`, `control-trace.json`, `press` / `dismiss` / `n/a` / `app` |
| 11 | *Twin and look-alike controls* |
| 12 | Find every entry (`entry-points.ts`, the toolbar sheet for the table's own platform) |
| 12 | `### Entry points`, the primary entry, the UI pass of every other entry, *When the spec is silent* |

11. **Every control (user, 2026-10-28).** A PDF-only analysis has no `inventory.json`: trace the 「Controls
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
   **Twin and look-alike controls (2026-11-04).** "One copy of a repeated button" means the same
   control drawn again (the same chip in two frames); controls that do different things are never one press, even
   when they share a component or icon:
   - **Twins:** the two ends of a range or trim (left / right handle, start / end), increase / decrease, previous /
     next. Each gets its own press and its own row when the spec says either can be used ("drag either side handle"
     = one row per side, each checking its own limit); rows that drag only the right handle leave the left one
     untested.
   - **Role from the screen, not the name:** decide what a control is from where it sits and what is drawn with it
     on the board image (a knob under a time bubble on the strip is a playhead; a knob at the end of the selection
     is a trim handle), never from its icon or layer name alone. A control whose role you cannot tell from the image
     and the notes is a Q-n, not a guess (a playhead knob traced as a trim handle leaves the playhead unscrubbed).
   - Check every `how: label` or `how: arrow` auto trace against the same rule: an auto trace that names a row
     pressing the control's twin or look-alike is replaced by a row that presses this one.
12. **Every entry point, every control once (user, 2026-11-26).** A feature reached from more than one place gets
   its full flow from the primary entry, and from every other entry a UI pass that presses each control once. Never
   assume two entries lead to the same screen or behave the same way.
   - **Find every entry.** For editor-toolbar places, run `node scripts/entry-points.ts <product> fetch`, then
     `node scripts/entry-points.ts <product> "<tool name>"`. The fetch reads the newest dated tab of the product team's
     toolbar sheet (`product.json` › `entry_points`; the product profile says how the sheet is laid out). Also list every other entry the spec, Figma, the knowledge
     (`knowledge.ts … --grep entry`) or a build shows: Launcher shortcuts, feature tabs, account-page
     demos, banners, notifications and push, deep links, another tool's 「You might also like」, the tool's own task
     list or history (the product profile lists the product's own places). The sheet's brackets limit an entry
     to a platform or release (「Android沒有」, 「4/E IOS」).
     **Read the sheet for the table's own platform (user, 2026-11-27):** run the lookup with `--platform ios|android`.
     A place marked for the other platform only (「(4/E IOS)」, 「(iOS)」, 「Android沒有」, 「only Android」) gets no row,
     no Open question and no eBug on this platform, and a note split 「(iOS) … (Android) …」 counts only its own
     platform's part: some behaviours are iOS- or Android-specific.
     The same tool under two selection toolbars counts as two entries: Video and PIP Video act on the main track and an
     overlay, and Photo and PIP Photo do the same.
   - **`### Entry points` in `requirements.md`.** Write one line per entry: its path
     (`Editor › select a main-track video › Enhance › <tool>`), where it comes from (sheet tab, board, knowledge entry),
     its platforms, and the Section that holds its rows. Mark the entry the spec draws as `primary`.
   - **Primary entry: the full table.** The rows the other passes write run from the primary entry, as before.
   - **Every other entry: a UI pass (user, 2026-11-26; replaces 「full flow per entry」 of the same day).** Each
     entry gets its own Section (`Entry › <path>`) with a few rows, each step on its own line, that together:
     - reach the feature through that entry and check the landing screen and what it brings in (the selected clip,
       the photo under the playhead, nothing, an Add Media pick)
     - check every value the screen reads from that input against the input's own (fps, resolution, length, aspect,
       the selection): an imported timeline clip is where these go wrong (the wrong fps read from a timeline clip)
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

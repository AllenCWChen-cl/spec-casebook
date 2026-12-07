# Analysis: coverage passes 9, 10 and 10b

Part of the spec-agent-v2 skill: coverage passes 9 (hidden clauses), 10 (variants) and 10b (control states) of
`analysis.md`, moved here whole. Their numbers are cited across the repo as 「`analysis.md` pass 9 / 10 / 10b」 and
stay as they are. Run them in order with the other passes. Why a rule exists is in `../HISTORY.md`.

| Pass | Part | Grid in `requirements.md` |
|---|---|---|
| 9 | Hidden clauses | `### Hidden clauses` |
| 10 | Variants (tiers, models, languages) | `### Variants` |
| 10 | *Every drawn appearance is a variant* · *Every copy of a screen is read* · *Expected Results name the look* | `### Repeated screens` |
| 10 | *Languages reach every text screen* | |
| 10 | *A setting's values are variants too* · *Every combination* | `### Variants`, `### Combinations` |
| 10 | *A category rule names a control only where each member has it* | |
| 10b | Control states | |

9. **Hidden clauses (user, 2026-10-22).** A requirement can hold a clause the screen does not show: what is
   sent or uploaded ("only the cropped image is sent"), what does or does not run ("STT is not run", "reruns only
   the failed segments"), where a value comes from ("remote-configured (Firebase)"), what is kept on the device,
   what is charged or refunded per item. A row that checks only the visible half leaves the clause untested (a row
   that checks 「No captions」 but not "STT not run"). Fill `### Hidden clauses` in `requirements.md`: one line per such
   requirement with the clause, how a tester observes it (the app log after a log pull, the credit ledger, the
   files a log pull brings back, a reinstall, RD changing a server value) and the rows that check it that way.
   Write the evidence into the row's Action or Expected Result; park the row (`needs` + `unavailable`) when nothing
   on the phone shows it. `check.ts` lists every requirement whose text matches the hidden-clause words and fails one
   missing from the grid.
10. **Variants (user, 2026-10-22).** A rule the spec states for several tiers, models, languages or other
   variants gets a row per variant (Free / Pro / Pro+; Best / Standard / Fast; ENU / CHT / JPN). One "any tier" row
   does not cover them. Fill `### Variants`: one line per requirement × variant with
   its rows. `check.ts` fails a requirement naming two or more tiers, or "each tier / model / language", that lacks a
   line per variant.
   **Every drawn appearance is a variant (2026-11-27).** When the Design
   draws a screen in more than one appearance (dark / light, landscape, a short device), each appearance is a variant
   of that screen's requirement, whether or not the PM text names it, and its row says what changes per appearance
   (the background or art of each themed element, read from the frame: 「pale cream card」, not 「seasonal
   background」). A row with an appearance sets it in its Precondition, with the app's own Appearance setting
   where it has one (an in-app setting can override the system switch; the product profile says where it is).
   **Every copy of a screen is read (user, 2026-11-27).** A board can draw two frames with the same name side by
   side, and reading one misses the other. Wherever a board holds two or more screens
   with the same name, fill `### Repeated screens` in `requirements.md`: `| Board | Screen | What differs | Rows |`,
   one line per repeated name, `What differs` read from the frames themselves (「dark: navy card, gold title · light:
   pale cream card, dark title」) and `Rows` the rows that check each copy, or `same: <why>` (one screen drawn again
   at a later flow step, a pressed state already covered) or `older: <newer copy>`; a board whose repeats are all flow
   steps may take one line with Screen `*` and `same:`. `check.ts` fails a repeated name of `inventory.json` with no
   line, and a row-trace naming no active row.
   **Expected Results name the look (user, 2026-11-27).** Where a row checks a themed or appearance-dependent element,
   its Expected Result states what the Design draws for that appearance (colours, art, which card or banner), never
   only a category (「seasonal background」, 「themed style」, 「festive banner」): a category passes any wrong art.
   **Languages reach every text screen (2026-11-26).** When the feature ships in
   several languages, every screen or dialog with user-facing text the feature adds or restyles gets a row per
   language, whether or not a translation sheet names it; with no sheet, the row checks the text is in that language,
   complete and fits, and an Open question records that the wording is unspecified. The languages are not only for
   the screens a translation sheet covers.
   **A setting's values are variants too (2026-11-04).** Every value the user can choose for a
   setting that changes what the feature makes (Mode, style, fps, resolution, quality, length, voice) gets a row that
   *uses* it: chosen, carried through the action it changes (generate, export, save) and checked in the result (the
   saved file's fps and resolution, the look the style names, the price the value sets). Rows that only tap the chip
   and look at the panel do not cover the value; the default value does not stand for the others. List them in
   `### Variants` as `R-… × <setting>=<value>`.
   **Every combination (user, 2026-11-10; replaces 「one row per value is enough」).** When two or more such
   settings are chosen together, every combination of their values is a row of its own: the full cross product
   (2 Modes × 2 styles × 3 fps × 3 resolutions = 36 rows), each chosen, priced, generated and checked
   in the result (the price shown and charged for that combination, the saved file's values). Write the
   `### Combinations` grid in `requirements.md`: one `- Setting <name>: a, b, c` line per setting, then
   `| Combination | Rows |` with one line per combination (`Mode=Standard · Style=Natural · fps=30 · Resolution=720p`)
   naming its row, or `n/a (<why>)` only where the spec says the combination cannot be chosen (a disabled chip).
   `check.ts` builds the cross product from the setting lines and fails a draft with a combination missing or naming
   no active row, and a draft whose Variants grid names two or more settings without the grid. When a price depends
   on the combination, the row states its exact price (seconds × that combination's rate); a rate the spec set does
   not give is a Q-n, never "the price changes".
   **A category rule names a control only where each member has it (user, 2026-11-18).** When
   the spec states a rule for a category (「Image 類」, every video result, every timeline tool) and names a control or
   screen in it (「Full Editor」, View, Share), a member's row walks that control only where a board, the domain
   knowledge or a build shows that member draws it. Otherwise the row checks the rule's other parts and an Open
   question asks whether the member should have the control: a missing control is never written as that member's
   expected step, so it never becomes a Fail or an eBug.

10b. **Control states (2026-11-11).** A control drawn with more than one state (normal /
   disabled, on / off, a label that changes: 「Enhance」 / 「Enhanced」) gets its state written for every event that
   can change it, each its own check: entering the screen, a change on the current item, the action itself, Undo of
   it, Redo of it, switching to an item with and without its own pending change, and the input modes that feed it
   (linked / unlinked size). A panel that hides or covers other controls (Curve / HSL over the strip) gets what hides,
   what stays (「All」), what does not react, and every way back (collapse, another tool). Folding a panel and opening it again keeps its values and selection (curve point and channel, HSL colour
   and its three values): one row per panel (2026-11-12). One 「record when it is
   grey」 row is not enough: it can stand for a dozen state checks.
   A rule the spec changes in place (one character of one line) reaches the table only through the change
   check, so run `figma-check.ts` and read `figma-text.ts` before every draft.

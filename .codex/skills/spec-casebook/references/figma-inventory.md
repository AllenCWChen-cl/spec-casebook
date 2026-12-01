# Reading the spec: step 10, the Figma inventory

Part of the spec-casebook skill: step 10 of `reading-the-spec.md`, moved here whole. It is cited across the repo as
「`reading-the-spec.md` step 10」, with its parts by name (*Plan, call, save*, *Board warnings*); neither changes.
*No Figma access* and *Figma-only spec* are sections of `reading-the-spec.md`. Why a rule exists is in
`../HISTORY.md`.

Parts, in order: *Accounts and servers* · *Quota* · *Read* (with *Plan, call, save*) · *PM and MX too* ·
*Fingerprints* · *What is drawn over a board* · *Merge* · *Check the arrows* · *Review before tracing* · *Board
screenshots* · *Board warnings* · *Everything is marked*.

10. **Inventory every screen, control and arrow from Figma (user, 2026-10-28).** The run must press every
   tappable element the spec draws and walk every arrow, and the coverage page proves it.
   - **Accounts and servers.** The Design file is read through the `figma-design` server (qa-dm, Dev seat), the PM and
     MX files through `figma-pm` (qa1; qa-dm only has a View seat on PM). Both are in the repo's `.mcp.json` (Codex:
     same names under `mcp_servers`). `whoami` on the server before its first read; stop for the user if it names the
     wrong account. If a server is absent, pending approval, needs auth or names the wrong account, never read through
     another Figma tool: offer the sign-in or **PDF-only** (`reading-the-spec.md`, *No Figma access*). For the sign-in, open a Terminal
     panel tab running the `claude` CLI in the repo, have the user approve and
     Authenticate each server through `/mcp` (qa-dm for `figma-design`, then qa1 for `figma-pm`), confirm with the
     headless `claude -p … whoami` check (README Setup 5), and continue in a new session or subagent (one opened
     before the approval cannot see the servers).
   - **Quota.** Figma MCP has a small quota (a View seat hit its limit after about 13 calls on 2026-10-28): never read
     elements one by one, and never re-read an unchanged file.
   - **Read.** `scripts/figma/inventory.js` (read-only `use_figma`; its header says how): one call with
     `__BOARDS__ = []` lists the boards, then **one call per board group** (about 4 boards or 40 KB of output) returns
     every phone frame and panel (a dialog, sheet or tooltip by name or arrow, or a close-up as wide as a phone and
     300 pt or taller whatever its name), every tappable instance (deduplicated by board + layer + label + position) and every flow
     arrow with its tail control and head screen from the vector geometry (arrow layer names are stale; the geometry
     is not). **Plan, call, save (2026-11-05)**: `figma-check.ts <feature> --plan [--add <group>=<id>[@name],…]`
     packs the groups to read (the compare's re-reads, new boards as new groups; `--group <names>` reads groups again
     though unchanged, after inventory.js learned to take something it missed) into a few `call-<n>.js` files of
     several groups each, sized by their last reply (under ~35 KB; the MCP reply limit is ~48 KB). Run each call with
     the exact `description` it prints, **one call at a time per server** (Design and PM servers may run side by
     side), never retyping a reply: `figma-check.ts <feature> --save` copies every reply from the session transcripts
     into `figma-inventory-<group>.json`, and packs what is left (groups a call returned as `pending`, calls whose reply
     never came) into new calls; repeat call → `--save` until it prints *Nothing left to read*. A read stops itself at
     its time budget (40 s, `inventory.js`) and returns the groups it finished, so a slow call loses nothing; a group
     that runs out of time on its own is split into one group per board. Each group read takes 5–12 s; a call that
     drops anyway is just run again. The extractor also takes **panels** (dialogs,
     sheets, popups beside the phones; their buttons are often plain frames), frames named `btn` / `back` / `cta`, and
     long scrolling pages, and skips what Figma does not draw (hidden, opacity 0, layer blur, clipped).
   - **PM and MX too (user, 2026-10-28).** Every Figma file of the spec set is read. Their phones and arrows lie loose on one
     page, so their boards are **regions** (`__BOARDS__` entry `{ name, parent, box }`, named after the PDF board id:
     `pm-main-flow`, `mx-a-left`) or dated update frames (`{ id, name }`). Superseded MX versions are read too and
     every control and arrow on them is traced `n/a: superseded MX version …`. Each file's PDF offset is its page
     bounds' top-left, negated (OCR lines read about 22 pt low, so check one sheet against the drawing), kept in
     `figma-frames.json` `files.<role>` (`pdf`, `pdf_offset`). The PM file is heavy: run its calls **one at a time**.
     Calls that dropped with 「MCP server connection lost」 / "transport dropped mid-call" (13 groups on 2026-11-05) ran
     past the connection's time limit: the visibility test walked every ancestor of every node again (4 s per 1,100
     nodes) and each arrow searched its whole board. Both are now computed once per node, so cutting frames into
     smaller region boxes is only for a group the planner splits; `inventory.ts` joins arrows across cuts. On every analysis list the PM and MX
     Figma pages too: a dated frame past the PDF is spec content.
   - **Fingerprints (user, 2026-10-29).** Each group read records one hash per board (`hash`, `hashed_at`, `entries`).
     `scripts/figma-check.ts` checks a whole file in one call against the committed `extracted/figma-hashes.json` and
     names the groups to re-read (workflow step 0). Everything a read produces (group files, hashes, `inventory.json`,
     `figma-frames.json`, board screenshots, `figma-text/`) is committed, so no machine reads an unchanged board again.
   - **What is drawn over a board (user, 2026-11-04).** A loose arrow, connector or note on the page, a section or the
     board's parent that reaches into a board is part of it: designers draw flow arrows over boards without putting
     them inside (an X → dialog arrow was missed that way). Reads take those overlays' arrows (connectors
     too) and texts, and each check returns an overlay fingerprint and the arrows drawn over each board; `--compare`
     flags a board whose overlays changed or whose read lacks one of those arrows, so reads made before this are
     found by the next check with no extra call. Each group read also returns every text of its boards (`texts`);
     `scripts/figma-text.ts` compares a changed board's words with what the notes were read from (its last accepted
     Figma text, else its PDF OCR) and names the requirements that hold each new or gone line, so a redrawn board
     never keeps its old rows.
   - **Merge.** `node scripts/inventory.ts <feature> <set> --sync-arrows` merges the groups into
     `extracted/inventory.json` (screens by platform; controls as button / input / toggle / tab / item; arrows as flow /
     auto / pointer) and adds every arrow missing from `arrows.json` (write its `expected` and requirement in pass 1).
     Totals count **groups**, not copies (user, 2026-10-28): a button with the same worded label is one group everywhere; an
     icon or numbers-only label groups by layer (+ size); a **choice set** (the same layer repeated side by side:
     chips, options, cards, avatars) is one group any one choice covers, and lists under different headings stay apart
     (Gender vs Ethnicity). **Platforms (user, 2026-10-28):** the Design draws shared screens on iPhone frames only, so those
     controls count for Android too (Android rows or `n/a: iOS-only <why>`); overrides `ios_only_screens` keep an
     Apple-only screen to iOS, `android_uses_ios_frames: false` turns this off.
   - **Check the arrows.** Check every arrow's `edge` against the geometry (the control under its tail, the screen under
     its head) and correct it, its requirement and its "Walked by" when they disagree: imported labels can be swapped,
     and a label next to a control may be its own button (the banner's 「>」). Annotation pointers (default
     「Vector N」 name, tail off-screen) are marked `not_flow`. A PM flow arrow drawn in the gap between two phones
     (tail on neither screen) is read as a pointer too: when the board shows it joins two steps, set `flow: true` on
     its `arrows.json` entry and `--sync-arrows` keeps it a flow (2026-11-17).
     PM mockups often draw buttons as plain frames or bare text, which the extractor skips (it can read a quarter
     of a PM file's controls): add them in `inventory-overrides.json` with boxes from the read's `texts` before tracing.
   - **Review before tracing (user, 2026-10-28).** `node scripts/inventory-sheets.ts <feature> <set> --scale
     1.25 [--board …]` cuts every screen and panel out of the PDF with the boxes drawn, plus OCR texts no box covers and
     an edge score (near 0 = the PDF draws nothing there); PM / MX sheets come from the OCR tiles (`--tiles --tag
     <name>`, much faster). A board whose Figma is newer than the PDF (`figma-frames.json`) is cut from its saved Figma
     screenshot, never from the stale PDF. Review the sheets by board group in parallel subagents (each writes
     `extracted/inventory-review-<group>.json`): every tappable element without a box (inputs included), every box on
     something not tappable, every screen the PDF does not draw. Merge into `extracted/inventory-overrides.json` with
     `node scripts/inventory-overrides.ts <feature> <set>` (`drop_screens`, `drop`, `hide` = covered on one screen
     only, e.g. behind a dimmed sheet, and `add` with screen-point boxes; `drop` and `hide` take control ids, mapped
     through `inventory.json` `controls[].group`). Written by hand (2026-10-29): `kind` (`{ control | group, kind, why }`,
     e.g. a slider drawn as an input) and `merge` (`{ groups, into, set?, why }`: one element the grouping split; pick
     the `into` the control trace already uses). `inventory.ts` re-applies all of them on every rebuild. Curate the
     adds: `label` is the app's visible text or one short icon name (「Mic」, 「Privacy Policy」) so reviewers' finds
     merge; an add copying a known icon names its `layer` (`round/ic_vocal`); a clipped card is already in its card set
     and a selector segment in its selector (drop those); 「behind a sheet」 is a per-screen `hide`, never a `drop`.
   - **Board screenshots (user, 2026-10-29).** Committed, one file per board, named by the board name's slug. After
     `get_screenshot` → `extracted/figma/<board>.png`, run `node scripts/figma-check.ts <feature> --shot <png> <board
     id>` (records it in `extracted/figma/shots.json` with the board's hash and shrinks it to 256 colours; needs Python
     3 with Pillow). Re-capture only when `--compare` lists the board, overwriting the same file, never a copy beside
     it. A board with overlays is captured from its holder (the section or frame `--compare` prints; only the page
     holds it: the board itself) and cut to the printed box with `figma-cut.ts`, so its overlays show; `shots.json`
     keeps the overlay fingerprint and a change to it re-captures the image. `figma-check.ts --prune` deletes every image `shots.json` does not list and the screenshots of a superseded
     spec set (`SUPERSEDED.md`); commit the deletion. Never commit other images (renders, tiles, run screenshots).
     **Every board the coverage page shows has one (user, 2026-10-30)**, so any checkout shows the current Figma
     boards with no spec PDFs and no `--render` (the PDFs lag Figma and are not in git). Capture right after the
     board's inventory read (Design with `figma-design`, PM and MX with `figma-pm`), readable: `maxDimension` = the
     node's longer side (1:1) up to 20000, and never below 0.5 px per point. A board joined from tiles or cut out of a
     frame (id `<node>/<name>`: PM main flow, error handling, top mockups, the MX sections) is no Figma node: capture
     `<node>` (a page or section; a section render has a 40-pt margin round it), cut the board's box out with
     `node scripts/figma-cut.ts <png> --box x,y,w,h --src <shot>@x,y,scale …` (a 1:1 child pasted over a smaller
     frame shot where one covers the box — check it is not only a background panel), and record it with
     `--shot <png> <board id> --box x,y,w,h --tiles <tile ids>` so a change to any tile re-captures it. Look at a crop
     of each image at full size before committing it.
   - **Board warnings (user, 2026-11-04).** `node scripts/board-lint.ts <feature> <platform>` checks what
     the coverage page marks on each board against the text of its committed Figma screenshot (macOS Vision OCR,
     cached in `extracted/figma/ocr/`, committed; no Figma call): review-sheet marks the image no longer shows
     (`stale-mark`) or that sit on another mark (`overlap`), traced notes drawn away from their words (`note-moved`)
     or missing from the image (`note-gone`), notes no board holds (`note-off`) and boards whose text describes a step
     with no arrow read (`no-arrow`). Run it after every Figma re-read and before a review: fix each warning in the
     overrides, the trace or a re-read, or acknowledge one that is right (`--ack <id> --why "…"`). Boards under 0.9 px
     per point are only checked for arrows.
   - **Everything is marked (user, 2026-10-29).** Every board the coverage page shows has all it draws marked: its
     screens, controls and arrows, and every annotation block as a note (state from the rows of its requirements;
     label / ui / older / Q-n traces show as Excluded). A bare spec region or a board with nothing marked is a gap of
     the analysis: inventory it, trace its notes, or give its content a requirement. A linked document on a board is
     spec content (`reading-the-spec.md` step 9, *Follow every link*), so a board holding only a link shows every linked item marked. Board
     images are the committed screenshots (above); `coverage-page.ts --render` (local, from the spec PDFs; pdf point
     = figma point + `files.<key>.pdf.offset`) only fills a board that has none, e.g. in a PDF-only analysis.
     **A spec read PDF-only keeps committed region images too (user, 2026-11-03).** Render each `boards.json` region of a PDF no Figma file covers into
     `extracted/figma/region-<id>.png` (`render-region.ts … --max <≥ 0.5 px per pt>`, `--bg 38` when its notes are
     white text) and record it with `figma-check.ts --shot region-<id>.png <id> --box <region>`; the coverage page
     shows it on every checkout. **Board names:** a Design board whose Figma name says nothing (「5」, 「Frame 4922」)
     is read as `{ id, name }` with a name saying what it draws (「Room dark」), and its screenshot is named after it.
     Name boards before the first control trace: control ids hash the board name, so a later rename orphans every
     `control-trace.json` (the coverage page then draws no buttons). After a rename, re-run `controls.ts` on every
     draft and approved table and carry each entry's press over by layer name + label.

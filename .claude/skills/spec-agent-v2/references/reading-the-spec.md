# Reading the spec

Part of the spec-agent-v2 skill (workflow steps 2–3). Run the coverage passes in `analysis.md` afterwards. Why a
rule exists (the feature and request that showed it) is in `../HISTORY.md`.

## Contents

Step numbers and the section names are cited across the repo and never change. A step that moved keeps its number
and a pointer here.

| Where | What | File |
|---|---|---|
| Step 1 | Copy the spec set in | here |
| Step 2 | Overview render, `boards.json` | here |
| Step 3 | Render + OCR every board, *White annotations* | here |
| Step 4 | Read board by board; a note's scope is the screen and path its heading names | here |
| Step 5 | Cross-check PM against Design | here |
| Step 6 | `board-notes.md` | here |
| Step 7 | List every flow arrow (`arrows.json`) | here |
| Step 8 | Figma frames newer than the PDF, *Same page, several copies* | here |
| Step 9 | Trace every annotation, *Follow every link* | here |
| Step 10 | Inventory every screen, control and arrow from Figma: accounts, quota, *Plan, call, save*, fingerprints, overlays, merge, review, board screenshots, *Board warnings*, *Everything is marked* | `figma-inventory.md` |
| *Figma-only spec* | A Figma link and no PDF | here |
| *Jira ticket as the spec* | A ticket link: its PM and Design links, its text and attachments | here |
| *No Figma access* | PDF-only, *The other table's Figma*, *Catching up* | here |

## Steps

PM and Design specs usually arrive as Figma exports: one enormous PDF page (20,000+ points on a side) holding every
board, phone mockup and annotation. Their text layer is unreliable — Chinese annotations often have no usable
Unicode mapping (extracted text comes out garbled) and Figma splits text into glyph runs, so PDF text extraction
mangles both. The reliable source is the rendered page: **render each board, OCR the tiles, read the OCR text,
and look at the tile images where layout, arrows or states matter.**

1. **Copy the set in.** `new-draft.ts` (or `node scripts/add-spec.ts <feature> <files...>`) copies the files to
   `library/<product>/<feature>/specs/<date>/` with `spec-set.json`. Work only from that copy.
2. **Overview.** `node scripts/render-region.ts "<pdf>" specs/<date>/extracted/regions/<name>-overview.png --max 2400`
   renders the whole page small (about a minute for a 300 MB file). Look at it and write
   `specs/<date>/extracted/boards.json`: for each PDF, a list of boards `{ "id", "title", "region": [x, y, w, h] }`
   in PDF points (overview pixel ÷ the printed scale). Board = one titled frame group (Main flow, Error Handling,
   each dated "update" board, …). Leave a margin of ~100 pt around each.
3. **Render + OCR every board.**
   `node scripts/spec-boards.ts <feature> <date> [--jobs 3] [--board <id>] [--scale 1.5]`
   For each board it renders 1600 × 1000 pt tiles at 1.5× in grayscale with MuPDF (`render-tiles.ts`, which draws the
   board in large strips and slices them, because every replay of a huge Figma page costs ~30 s), OCRs the tiles with
   macOS Vision in English + Traditional Chinese + Japanese (`ocr-tiles.swift`), and writes
   `specs/<date>/extracted/boards/<id>.md`: the board's text in reading order with canvas coordinates. Tiles stay in
   `boards/<id>/tiles/` (local only). Re-running skips finished steps. Expect about 45–75 min for a 230 MB PM file with `--jobs 3` (10/21: 48 min for 14 boards; the main-flow board alone took 48 min), so run it in the background.
   Do not use macOS Preview/Quick Look/CoreGraphics or pdf.js to render these files: they draw them blank or crash.
   **White annotations (2026-11-03).** A PM page exported from a dark Figma canvas can carry its
   notes as white text, which renders blank on the white page, so OCR finds nothing. Render one note area first; when
   it is blank and the PDF's text layer reads cleanly (mupdf `toStructuredText`, Chinese included), write
   `boards/<id>.md` from the text layer in the same y / x / text form instead of OCR, and say so in its header.
4. **Read board by board.** Read `boards/<id>.md` first (cheap); then open the tiles of that board that hold
   flows, states or mockups (`boards/<id>/tiles/x<X>-y<Y>.png`, coordinates in the file name) to see what the text
   annotates. Zoom on a spot with `render-region.ts <pdf> <out.png> x y w h --max 2000` when small print matters.
   - Text inside phone mockups is sample content (story text, character names) unless an annotation points at it.
   - Dated labels ("10/6 update", "10/13 update") and the dated update boards override older frames; the newest
     wins. Green/yellow callouts are change notes.
   - UI strings: take them from Design frames exactly (quote them in cases); PM frames carry rules and flows. Screen
     and sheet titles too: a PM mockup's title is sample wording (2026-10-27).
   - **A note's scope is the screen and path its heading names (reviewer, 2026-10-29).** A note headed
     「10/12 update - <page>的「…」」 is a rule for that page, not for another screen that shows the same thing; a
     note headed with an entry path (「… 重新生成後返回」) is for that path, not for the same action started elsewhere.
     Put that screen and entry path in the
     requirement and the row's Precondition. An AI assistant's replies in mockups are sample AI text (rules about them — chip
     count, order — are spec; their wording is not); notes marked 「待 RD 確認」 are recorded as RD-to-confirm.
5. **Cross-check PM against Design** and note disagreements as Open questions; the case follows the newer or more
   specific source.
6. **Keep what you learned** in `specs/<date>/extracted/board-notes.md` (one section per board: rules, states,
   exact strings, arrows/flows, update notes). It is tracked, and a later spec update is compared board by board
   against it. `requirements.md` is written from these notes.
7. **List every flow arrow** in `specs/<date>/extracted/arrows.json` while reading the Design flow boards
   (`{ "arrows": [{ "arrow": "<node>", "node": "<node>", "edge": "<from> → <to>", "expected": "<what it leads to>" }] }`,
   the Figma node ID from the arrow's link; a second arrow on the same node gets a suffix, e.g. `2837-147745-PINCH`).
   Coverage pass 1 and `check.ts` use it.
8. **Check Figma for frames newer than the PDF (user, 2026-10-22).** A PDF export can be days older than the
   Figma file. When the spec
   set has Figma links (`spec-set.json` → `figma`, or the links on the boards), list the file's pages with Figma MCP
   (`figma-design` for the Design file, `figma-pm` for PM and MX) `get_metadata` (no node ID), then `get_metadata` on the design page and collect every frame or text whose name
   starts with a date (`1016_…`, `1005_Update`) or is a dated update note. Compare them with the labels in the PDF OCR
   (`boards/*.md`). Read each label the PDF lacks with `get_screenshot` (save to `extracted/figma/<board>.png` and record it with
   `figma-check.ts --shot`, step 10) and
   `get_metadata` for its text, and add it to board-notes under 「Design — Figma only」. Record every dated label in
   `extracted/figma-frames.json` (`label`, `node`, `in_pdf`, `read` = the board or note where it was read);
   `check.ts` fails a label with an empty `read`. A Figma-only frame is part of the spec like any other frame and is
   dated by its label.
   **Same page, several copies (user, 2026-11-27).** A page or board often
   draws one screen several times side by side (dark and light, iOS and Android, landscape, before and after an
   update) under the same or nearly the same name. Read and look at every copy: none is a duplicate or an older
   version unless a date or label says so. Note in board-notes what each copy changes (background, art, colours,
   text), so the analysis can make each one a variant (`analysis.md` pass 10, *Every copy of a screen is read*).

9. **Trace every annotation (user, 2026-10-22).** Reading board by board skips lines (a short PM note read by
   OCR at low confidence never becomes a requirement). After `requirements.md` is
   written, run `node scripts/annotations.ts <feature> <platform> --draft <id>` (`--skip <board prefixes>
   --skip-reason "<why>"` for boards that are not part of the current spec, e.g. superseded MX versions; their blocks
   stay in the file, traced `older: <why>`, so they are marked too). It groups the
   annotation lines of every board (Chinese text or • bullets, OCR noise dropped; a board with no such line, e.g. the
   English-only MX 「③ Credit Charging Table」, becomes one block of all its text, 2026-10-29) into blocks and writes
   `<draft>/annotation-trace.json`. Trace each block: `R-…` when the requirements state **every clause** of it (a
   condition, a number, "only", "per tier", "remote-configured" are clauses), else add the missing requirement and
   trace to it; `label: …`, `ui: …`, `older: <newer source>` or `Q-n` otherwise. Look at the tile, or render a
   close-up, for a low-confidence block whose meaning matters. Large sets go to parallel subagents by board group,
   each writing its own part file, merged afterwards. Traces carry over to the next draft for blocks whose text is
   unchanged, so an update only traces new or changed blocks. `check.ts` fails an untraced block or a trace that
   names a missing requirement.
   **Follow every link (user, 2026-10-29).** A board note that is a link (「Action ID & Charging Table
   Link」, a Google Sheet, a doc, another Figma file) is not traced as its title: the analysis opens the link (Google
   Sheets / Drive connector, Figma MCP on the right server), saves what it says under `extracted/` (e.g.
   `mx-charging-table.md`) and lists it in `extracted/links.json` (`scripts/lib/links.ts`: board, the link line's
   OCR position, node, target, read date and one `items` entry per rule, price or id — every price of every item is
   a variant of its own). `annotations.ts` turns each item into a block under the link line; trace each one like any
   block, with the row that checks that variant (`R-463 (TC-231)`), or a `Q-n` when the linked page disagrees with
   PM, Design or the app (list the conflict as a question, never pick a side alone). `check.ts` fails a draft whose
   trace lacks an item of `links.json`, and the coverage page shows any untraced item as missing. A link that cannot
   be opened (no access) is a `Q-n` asking for access, never skipped. A file the spec only **names** is a link too: a
   title or heading such as 「spec 依帳本 spec-draft/reel-creator.decisions.md」 points at the source the board was
   written from, so read the board titles as well as the notes (2026-11-03: a title read as a label, so the file
   it names was never asked for).
10. **Inventory every screen, control and arrow from Figma (user, 2026-10-28).** The run must press every
   tappable element the spec draws and walk every arrow, and the coverage page proves it. Every Figma file of the
   spec set (Design through `figma-design`, PM and MX through `figma-pm`, `whoami` first, never another Figma tool)
   is read in bulk by board group, never element by element and never again while unchanged. Full text:
   `figma-inventory.md`, with these named parts: *Accounts and servers* · *Quota* · *Read* and *Plan, call, save* ·
   *PM and MX too* · *Fingerprints* · *What is drawn over a board* · *Merge* · *Check the arrows* · *Review before
   tracing* · *Board screenshots* · *Board warnings* · *Everything is marked*.

## Figma-only spec (user, 2026-11-04)

When the user sends a Figma link and no PDF, the Figma page is the spec: read it directly and never ask for a PDF
export.

- **Which link is which (user, 2026-11-19).** A Kanban item gives its links as `SPEC:` and `Guideline:`. `SPEC:` is
  the **PM spec** (read on `figma-pm`, `figma-frames.json` `files.pm`); `Guideline:` is the **Design spec** (read on
  `figma-design`, `files.design`). Never ask which is which and never swap the servers.

- **A Jira ticket link (user, 2026-12-04).** The ticket names the Figma links: *Jira ticket as the spec*, below.

- **Read.** `whoami` on the right server, `get_metadata` on the page (to choose the boards: its sections, or regions
  `{ name, parent, box }` in absolute canvas points), then step 10's inventory read, which also returns every text.
  Save it as `extracted/figma-inventory-<group>.json` with `file` (the file key) and `page` added at the top, so
  `figma-check.ts` knows its file; add the file to `figma-frames.json` `files.<role>`.
- **Spec file.** Write a text snapshot of the read (every text per board in reading order, no timestamps) to a scratch
  folder and give it to `new-draft.ts` as the spec file: its SHA-256 fingerprints the spec set, so an unchanged Figma
  page gives the same set. Set `figma_only: true` and the links in `spec-set.json`.
- **Board text.** Write `extracted/boards/<id>.md` from the read's texts in the usual y / x / text form (one line per
  text line; coordinates from the section's top-left, since `annotations.ts` reads only non-negative numbers), with a
  header saying it is the Figma text layer. Steps 2–3 (render, OCR) are skipped; step 4 onwards runs as written.
- **Images.** One `get_screenshot` of the holding section at 1:1, cut per board with `figma-cut.ts` (a section render
  has a 40-pt margin) and recorded with `figma-check.ts --shot`.
- **Arrows drawn as frames.** PM pages may draw arrows as frames named 「<from> --> <to>」 holding plain lines, which
  the extractor does not take: list them in `arrows.json` by hand from the frame names and the legend.

## Jira ticket as the spec (user, 2026-12-04)

When the user gives a Jira ticket (`cyberlinkcorp.atlassian.net/browse/<KEY>`, or several tickets of one feature),
the ticket is the way in: the PM and Design links it carries are the spec, read as *Figma-only spec* says, and the
ticket's own text is a spec file beside them. Never ask for the links the ticket already holds.

1. **Read the ticket** on the `atlassian` MCP server, read-only: `getJiraIssue` with cloudId
   `cyberlinkcorp.atlassian.net`, the key, and `fields: ["*all"]` (the default fields leave out the link fields).
   No server, a sign-in error or 「isn't explicitly granted」: ask the user to sign in (README › Setup 5b) or to paste
   the ticket's text and links, and go on from what they paste. Never comment on, edit or move a ticket unless the
   user asks.
2. **Take its links and text**: `node scripts/jira-ticket.ts <KEY>[,<KEY>…] --out <scratch dir>` copies the reply from
   the transcript and prints the links by role. Roles come from the ticket's fields first (「Figma PM Spec」 → PM,
   「Figma Design Final」 → Design; any field naming PM, Design / Guideline or MX that holds a Figma link), then from
   `SPEC:` / `Guideline:` in the description (as above). A Figma link with no role (`other`) is asked about once,
   never guessed. Several tickets that name the same PM and Design links are one feature: one spec file for all.
   **A ticket is for its project's platform (2026-12-08).** The project key says the platform (the product's profile
   maps each key); the ticket, its text, attachments and comments included, changes only that platform's table
   (SKILL.md step 0, *Each platform is its own feature*). Tickets of both platforms are two specs, one per table.
   **Comments are spec (2026-12-07).** The file also holds every comment, oldest first; when the reply carries fewer
   than the ticket's total, read the rest with `listJiraIssueComments` and add them. A PM or RD decision in a comment
   is a ruling: it goes into `requests.md` and the requirements like any other, and on a later update the comments
   are read again, since rulings arrive there long after the description.
3. **Attachments** (a text spec, sheets) are spec files too, and the agent downloads them itself (user, 2026-12-04).
   The server lists them without their content. In order: the command line (`curl` on
   `https://cyberlinkcorp.atlassian.net/rest/api/3/attachment/content/<id>` when a Jira API token is set up); else the
   browser pane with the user's Jira sign-in: open the ticket and click the attachment's **Download**, or read
   `/rest/api/3/attachment/content/<id>` from the signed-in ticket page and copy it from the transcript, never
   retyped; else computer use on the user's browser. A 403 means not signed in there: ask the user to sign in in the
   pane once, then go on. Only when all of these fail ask the user for the file. A missing attachment does not stop
   the analysis: it is an Open question until it arrives, and the Figma boards are read meanwhile.
4. **Spec set.** Give `new-draft.ts` the ticket file (`<KEY> Jira description.md`), the attachments and the Figma
   snapshots (*Figma-only spec*), set `figma_only: true`, `figma: { pm, design, mx }` and `jira: [<KEY>…]` in
   `spec-set.json`, and add each Figma file to `figma-frames.json` `files.<role>`. Then step 4 onwards as usual, PM
   read on `figma-pm` and Design on `figma-design`.
5. **What the ticket text is.** Its scope line (what this ticket covers) decides which rows the ticket's tag goes on;
   its TBD list becomes Open questions; an API or server note is a fixture fact for `fixtures.md`, not a requirement.
   Where the ticket text and a Figma board disagree, the source-priority rules of `analysis.md` pass 7 decide, the
   ticket counting as PM with the ticket's `updated` date. A comment counts as its author's source (PM or RD) with
   its own date, and a newer comment overrides the description where they differ.

A ticket with no PM or Design link at all is a request, not a spec: add it to `requests.md` and ask for the spec.

## No Figma access (PDF-only, user, 2026-10-30)

Only a few machines hold the two Figma sign-ins, and the quota is small, so Figma is not a gate: an analysis can run
from the PDFs alone and be caught up later on a machine that has the logins. PDF-only is less exact (a PDF can lag the
Figma file by days, and the control list is read by eye instead of from layers), so say so to the user when offering it.

- **Start.** Write `specs/<date>/extracted/figma-pending.json`:
  `{ "since": "<date>", "reason": "<no links | figma-pm signed out | …>", "links": { "design": "<url or null>", "pm": …, "mx": … }, "owed": ["step 8", "step 10"] }`.
  `check.ts` warns with it on every check (in place of the "No figma-frames.json" warning); it is not an error.
- **Steps 1–7 and 9** run as written: they work from the PDF tiles. A link that is a Figma file (step 9) is a `Q-n`
  noting it waits for Figma access.
- **Step 8** is skipped; add an Open question 「Figma not compared with the PDF: frames newer than the export may be
  missing」.
- **Step 10 from the PDF.** While reading each board (step 4), list every tappable element the mockups draw in
  `board-notes.md` under 「Controls (PDF-read)」, per screen (label or icon name, what it does), and every arrow in
  `arrows.json` as step 7 says (node = the board id plus a counter, e.g. `pm-main-flow-a3`, when the PDF carries no
  Figma link). Write rows that press them as usual. With no `inventory.json` there is no `control-trace.json` and the
  coverage page shows board images only; that is the owed part.
- **The other table's Figma (2026-11-11; platforms independent 2026-12-08).** The other platform's Figma reads are
  that platform's spec, not this one's: a PDF-only analysis stays PDF-only until Figma is read for this platform
  (SKILL.md step 0, *Each platform is its own feature*). Read the other set only when the user gives it for this
  platform; then read it beside the PDF (`[PMF:…]` / `[DS:…]` tags, naming the set in `requirements.md`), run
  `figma-check.ts` on it first, and let the Figma text win where the two differ.
- **Catching up** (a machine where both `whoami` are right, on the user's yes; SKILL.md step 0). Run steps 8 and 10 on
  the same spec set as written, then compare: frames the PDF lacked and controls or arrows the PDF read missed or got
  wrong go through the update plan (SKILL.md step 3) into a draft, `controls.ts` traces every control, and the
  review follows. Then delete `figma-pending.json` and replace the PDF-only Open question with what was found; commit
  the Figma reads as step 10 says.

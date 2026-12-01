# spec-casebook — agent instructions

This repo turns CyberLink product feature specs (PowerDirector first, any product with specs) into reviewed test-case tables, one per feature and platform.
Follow the skill in `.claude/skills/spec-casebook/SKILL.md` and the `references/` file it names for the task. The
repo also carries its own `ebug-draft-generator` and `ebug-tr-filer` skills for filing failures found while running a
table; their casebook overlay (`ebug-tr-filer/references/casebook-overlay.md`) comes first. A finished table is turned
into an AT checklist and AT code with the `at-conversion` skill. Edit skills only under
`.claude/skills/`, then run `node scripts/sync-skills.ts` to copy them to `.codex/skills/` (`check.ts` warns when the
two differ).

- The approved table for a feature is `library/<product>/<feature>/<ios|android>/cases.csv`. Treat it as the correct answer
  for that feature; change it only through the review page's Save or an explicit user request.
- Keep this repo independent from the exploration-test folder, the spec agent repo and other QA tools. (One user-approved
  exception, 2026-11-03: a one-time copy of the exploration knowledge bases into `knowledge/sources/`, see below.)
- Table rows are written in English.
- Scripts are TypeScript run directly with Node ≥ 22.18 (types are stripped, not checked). Keep new scripts in
  TypeScript and run `npm run typecheck` after changing any script.
- Each feature lives in `library/<product>/<feature>/` (see its generated `README.md`): `specs/<date>/` holds every spec set
  received (original files git-ignored; `spec-set.json` and `extracted/` text kept), and `ios/` / `android/` hold
  the platform tables. Never put spec files anywhere else.
- **Old layout (2026-10-29).** The library was `library/<feature>/` before 2026-10-29. If a checkout still has a
  folder straight under `library/` that holds `ios/`, `android/` or `specs/` (e.g. `library/ai-mini-drama/`), it is a
  pre-move checkout's local files: before any other work, tell the user and move them as README › *Moving a checkout
  from the old layout* says (`rsync` into `library/<product>/<feature>/`, then remove the old folder), and have them
  restart any review or pages server with the new ID.
- The review server (`scripts/review.ts`) and the page server (`scripts/pages.ts`: review, plan and coverage on one
  address) are local processes the user may be using; do not stop them unless asked, or until the user says they
  saved (*Page servers after Save*, below).

## Team preferences

Standing rules from the team's sessions, kept here (not in any one person's local agent memory) so everyone who
clones the repo, in Claude Code or Codex, works the same way. Add new standing preferences here, dated, in one or two
lines; put the full rule in the skill or reference file that applies it and point to it. Pointers: *overlay* =
`ebug-tr-filer/references/casebook-overlay.md`; other files are under `spec-casebook/`.

- **eBug descriptions (reviewers, 2026-10-21/27).** One action per Repro step, a Spec Link on every entry, an image on
  every entry and the log excerpt on every failure-related one (shown on the review card), no video unless asked;
  `check_ebug_format.py` enforces them (overlay rules 1–3).
- **Filing account.** Review pages prefill Creator, TRCode, source tag and method from the newest filed batch
  (`node scripts/ebug-defaults.ts`); "Same build" / "Same TR" means that batch's TR once its header names the tested
  build (overlay rule 4).
- **eBugs go on the TR's own template (user, 2026-11-27).** An API filing uses the eBug template whose name and
  product match the TR's (`ecl_query.py tr <TR>`, e.g. 「Generic v16.9」), never 「AIFound eBugs pool」 by default;
  `ecl_if3.py create` refuses any other template or a TR for another build, and `--other-template "<reason>"` is
  only for a pool the user named (Video Enhance R4: P0335 – P0337 cancelled, refiled as P0338 – P0340;
  `ebug-tr-filer/references/api-filing.md`).
- **No comments on existing eBugs (2026-10-21, until lifted).** Never comment on, reopen or reject the fix of an
  existing ticket; rechecks and fixed tickets are listed for information only (overlay).
- **Ended tickets: read why (user, 2026-11-27).** A cancelled, declined or closed dedupe match is judged by why it
  ended, from its eBug comments (`TSR.EbugComments`, printed by `ecl_query.py dedupe`): wrongly filed → the refiled
  ticket; a ruling → dropped unless a newer spec contradicts it; fixed / not reproducible → a card only if it
  reproduces now; no reason → a card for the reviewer (`ebug-tr-filer/references/dedupe.md`). The add-comment API
  stays blocked by the rule below (`ALLOW_ECL_COMMENT=1` only when it is lifted).
- **Dedupe per OS (user, 2026-10-28).** A ticket on the other OS never makes a finding a duplicate; a same-OS match is
  left off the drafts and review page (kept only in `dedupe.txt`), unless that ticket is **closed** and the bug is
  back: then it is a new card naming the closed ticket (overlay, *Dedupe per OS*).
- **eBug owner and type (RD, 2026-10-21 — replaces the 2026-10-20 rule; revertible).** Casebook findings are
  `[AIAgent]` Functional or `[UI]`, owner RD, never `[UX]`; RD forwards to PM when it wants a ruling. A
  finding with no spec basis is filed to PM for a decision (2026-11-11, below). Exploration (`[AIFound]`) keeps filing `[UX]`.
  The 2026-11-13 restore of the 2026-10-20 rule (PR 7, PhotoDirector Android) was not adopted (user, 2026-11-26).
  **Revert** — the user may restore the 2026-10-20 rule: "A UX problem goes to PM (BugBelong PM), who decides before
  handing it to RD. A problem that plainly needs an RD fix (performance, waits, missing behaviour) is Functional,
  owner RD, with no `[UX]` tag." Put that text back here, then follow the revert steps in overlay rule 5
  (`--allow-agent-ux` / `ALLOW_AGENT_UX=1`).
- **Text bugs go to RD or PM (user, 2026-11-11).** Text that differs from the spec is RD when the spec states it and
  the app shows something else (fix the app's text), PM when the spec's own text must change (wrong, unclear, two
  sheets disagree, or none states it); translations: next rule (`ebug-draft-generator` › Owner, overlay rule 5).
- **Translation problems go to PC-Doc (user, 2026-11-26).** Anything whose fix is the wording of a translated string
  (wrong, missing, left in English, half-translated screen, capitalisation or punctuation of a translation, a filed
  translation doubt) is BugBelong PC-Doc, never PM; RD keeps truncation, mid-word breaks and layout. The English
  source text keeps the rule above (`ebug-draft-generator` › Owner, overlay rules 5 and 8, `mui.md` §4).
- **Better translations are filed (user, 2026-11-30).** A translation doubt the run is confident has a better wording
  (shown on a screen the walk reached, the better wording stated) is filed to PC-Doc without waiting for File / Fine
  as is, one bug per language listing all its strings; a doubt that may be an intended brand or short form, or that no
  walk showed, stays on the review page for the user (`mui.md` §4).
- **No right-to-left layout (user, 2026-12-01).** RTL is not supported: in Arabic, Persian and Hebrew every screen
  keeps the English left-to-right layout (only the text in a label runs right to left), MUI rows expect that, and an
  unmirrored layout is never a fail, doubt, question or eBug (`mui.md` §2, KP-151).
- **Visible defects and open questions are filed (user, 2026-11-11).** A plainly wrong screen is filed even when its
  exact expected wording is only a PM proposal or open question; a question the run cannot settle (an undecided
  string, a proposal the app differs from) is filed to PM (BugBelong PM) for a decision, not held; one already
  answered by a ruling or ticket is cited instead (`ebugs.md` step 1, overlay rule 5).
- **PM decisions propose a solution (user, 2026-11-27).** An eBug asking PM to decide has an Expect Result that
  proposes the behaviour (`Proposal: Back from My Artwork returns to the Menu it was opened from (PM to confirm).`),
  never only 「PM to decide whether …」; `check_ebug_format.py` fails it (`ebug-draft-generator` › Expect Result).
- **PM decisions on user experience are `[UX]` (user, 2026-11-11).** A problem filed only to PM for a decision that is
  a user-experience problem is `[AIAgent][UX]`, BugBelong PM; text stays `[UI]`, broken behaviour Functional (overlay
  rule 5; `check_ebug_format.py` allows `[AIAgent][UX]` only with BugBelong PM).
- **One-way state orders the run (user, 2026-11-11).** A row that leaves a kept state the UI cannot undo (「Don't show
  again」…) runs after every row needing the old state; further consumers go last behind a reset (Android `pm clear`
  or reinstall), unless an earlier row already observed the same outcome: then its evidence records the later
  row (`analysis.md` pass 9).
- **Pink fault switches, AI Mini Drama (2026-10-20).** 「Fail turn」 fails an LLM chat turn (outline, cast confirm,
  storyboard offer); 「Inject failure status」 only applies to a video beat once filming starts. An injected failure
  logs `AppTweaks injected <Tool> failure #N`; `status=tool_error` alone is the server's own failure. Re-check any bug
  found with injection on with every fault switch Off (or the correct one), and name the switch in the Repro steps
  (RD rejected DRI261896P0043 for using the wrong switch).
- **Request ledger (2026-10-21).** Every request about a feature's tables or runs (from anyone) goes into
  `library/<product>/<feature>/requests.md` the same session with the next REQ ID (`analysis.md` › Standing inputs).
- **Design vs PM (2026-10-21/22, REQ-029).** PM-only features become rows now (「PM-only: no Design frame yet」) and are
  updated when the Design draws them; where the two disagree the newer wins, a Design frame older than the newest PM
  file loses to it, and when dates can't tell, check the device and decide with the user (`analysis.md` pass 7).
  **Design first (user, 2026-11-13):** in a disagreement the Design has priority unless the PM item is newer or was
  created from a bug; a newer PM proposal ([建議]) counts as newer; an Open question's assumption follows the same
  order, and a Design item is dated by its own board's label (`analysis.md` pass 7).
- **What the repo is for (user, 2026-10-27, REQ-036 / REQ-037).** A thorough spec analysis, then a run that does not
  drain tokens. Missed rules are fixed in the reading step or pass that skipped them, never by copying another
  tool's cases; the spec agent comparison is a report on request only (`SKILL.md`, `analysis.md`).
- **Spec agent cases as an input, Video Enhance (user, 2026-11-10, REQ-008).** For `pdr/video-enhance` the spec agent's
  colleague-checked cases are a source: the table covers all of them; their rules win only where today's board is
  silent (ECL pricing, Android tier). Their main PDF is a 2026-10-07 export of the old 26.09_v2 state, so a case that
  today's board contradicts is dropped, never filed (user, 2026-11-11, REQ-011: the 2K+ block, DRA262611P0072). Other
  features keep REQ-037 unless the user says otherwise.
- **Video Enhance Design source (user, 2026-11-11, REQ-010).** The only Design spec for `pdr/video-enhance` is page
  2974:19965, section 「AI Video Enhance_26.09_v2」 (`figma-frames.json` `design_only`); every Design link and Expect in
  its eBugs comes from there (`ebugs.md` step 1).
- **Spec Link URL on its own line (user, 2026-11-11).** In an eBug Note, `Spec Link: <source>, <board> board (…) -`
  then the URL alone on the next line; `check_ebug_format.py` fails a URL on the label's line (overlay rule 2).
- **Every copy on a Figma page, every appearance (user, 2026-11-27, DRA262611P0331).** Every copy of a screen drawn
  on a page is read (dark / light, landscape, update copies: none is a duplicate unless a label says so), each
  appearance is a variant row that sets it in its Precondition, and the Expected Result names the look the Design
  draws (「pale cream card」, never just 「seasonal background」); `### Repeated screens`, `check.ts`
  (`reading-the-spec.md` step 8, `analysis.md` pass 10; KP-036).
- **Every combination (user, 2026-11-10, REQ-008).** Settings chosen together get a row per combination of their
  values (the full cross product), each priced and checked in the result; `### Combinations` grid, `check.ts`
  (`analysis.md` pass 10).
- **The analysis finds spec rules itself (user, 2026-10-22, REQ-030 / REQ-032).** Dated Figma frames newer than the
  PDF are read, every annotation block and linked page is traced, hidden clauses get an observing row, and each
  variant gets its own row (`reading-the-spec.md` steps 8–9, `analysis.md` passes 9–10).
- **New rows go where they belong (user, 2026-10-22, REQ-033).** Right after the row they extend, an old row modified
  when checked on the same screen, and the next round lists them in their stage segments (`SKILL.md` step 3).
- **Every control pressed, every arrow walked (user, 2026-10-28, REQ-038 / REQ-052).** Every tappable element the
  Design, PM and MX Figma files draw is inventoried, traced to a row and pressed in runs; the coverage page proves it
  and marks everything on every board, superseded versions as Excluded (`reading-the-spec.md` step 10, `analysis.md`
  pass 11, `run.md`).
- **Every entry point, every control once (user, 2026-11-26).** A feature reached from several places (toolbar
  entries, Launcher, AI Magic, banners…) keeps its full table on the primary entry. Every other entry gets a UI pass
  in its own Section: the landing and the values read from its input (fps, resolution, length), every control and
  option pressed once with no error, the main action once, and every exit. Nothing is assumed to behave the same from
  each entry. Editor-toolbar entries come from the newest dated tab of the toolbar sheet
  (`node scripts/entry-points.ts pdr fetch`, KP-107). Other entries come from the spec, Figma and knowledge
  (`analysis.md` pass 12).
- **Toolbar sheet per platform (user, 2026-11-27).** The toolbar sheet marks iOS-only and Android-only places and
  behaviours (「4/E IOS」, 「(iOS)」, 「Android沒有」, 「only Android」); a table reads it for its own platform only
  (`entry-points.ts … --platform`) and never checks, questions or files the other platform's items (KP-107,
  `analysis.md` pass 12; DRA262611P0341 reported the iOS-only 「AI Remove」 missing on Android).
- **Figma access (user, 2026-10-28/29).** Design only through the `figma-design` MCP server (qa-dm@cyberlink.com), PM
  and MX only through `figma-pm` (qa1@cyberlink.com); never swap accounts by hand or use a claude.ai Figma connector (`.claude/settings.json` blocks it for terminal and IDE
  sessions; desktop app users disconnect it at claude.ai › Settings › Connectors);
  `whoami` before a read. Sign-ins are the user's: the agent opens a Terminal tab with `claude` and walks them through
  README Setup 5. Figma is not a gate (user, 2026-10-30): without the sign-ins an analysis runs **PDF-only**
  (`extracted/figma-pending.json`) and a machine with them catches up later (`reading-the-spec.md`, *No Figma access*). Quota is small: bulk reads per board group, changes found by fingerprint (`figma-check.ts`), every
  read committed (`reading-the-spec.md` step 10).
- **Figma reads by plan, call, save (user, 2026-11-05).** Inventory re-reads go `figma-check.ts --plan` → the printed
  calls, one at a time per server, with their exact description → `--save` (replies copied from the transcripts,
  never retyped; leftovers re-packed) until nothing is left; a read stops at its time budget and keeps what it read
  (`reading-the-spec.md` step 10, *Plan, call, save*).
- **Full Figma data by script (user, 2026-10-30; route changed 2026-11-11).** When every node's geometry and styling
  is needed (not just controls and arrows), read it with the `figma` skill's source branch, on Design Figma links only
  (never PM or MX), never per-frame or per-instance MCP reads. **Default route (user, 2026-11-11): REST + one
  `use_figma` call** (`scripts/figma-rest.ts`): one REST node call for every board, one read-only `use_figma` call for
  what REST lacks (variable and mode names, vertex caps and joins, boolean radius, video fills), board images by one
  REST image call with `get_screenshot` only for boards too large for it; on AI Mini Drama 2 REST + 1 MCP call against
  207, with the same fingerprints, screens, arrows and design-check result. **The use_figma-only route stays available
  when the user asks for it** (`figma-source.ts`, one script per output chunk). The REST token is qa-dm's personal
  access token (scope File content › Read): `FIGMA_TOKEN`, else the keychain item `com.cyberlink.figma-retrieval`, else
  `~/.casebook/figma-token`; never in the repo or a log (README Setup 5; `figma/references/source.md`).
- **What is drawn over a board (user, 2026-11-04, REQ-078).** Arrows, connectors and notes drawn over a Figma board
  are part of it: reads, the change check and board images include them, and a changed board's words are compared
  with its spec notes (`figma-text.ts`) so its rows follow the redraw; `board-lint.ts` (REQ-079) checks every mark
  against the board's screenshot text (`reading-the-spec.md` step 10).
- **Design check on the casebook's flows (user, 2026-11-03).** Whether the app matches the Design is the `figma`
  skill's conformance branch (`scripts/design.ts`): the rows that already reach each Design screen are its navigation
  (else the Design's own arrows), captures ride on casebook runs, two independent review passes settle the findings,
  and the Design tab shows them; a screen only the Design's arrows reach is a gap for the analysis
  (`figma/references/conformance.md`). It also works with no casebook table (`figma-source.ts init`).
- **Figma data shared, one folder per feature (user, 2026-11-03).** Both skills keep a feature's Figma files in
  `library/<product>/<feature>/specs/<set>/extracted/` (board images in `figma/` with `shots.json`, used by both) and
  commit what another computer needs (source responses, board images, design plans, captures as 750 px copies, results
  and verdicts), so a pull needs no Figma call or phone file (`figma/SKILL.md` › *One feature folder*). `npm test`
  covers the figma scripts.
- **Domain knowledge (user, 2026-11-03).** Facts about an app that no spec states go in `knowledge/` at the
  narrowest true scope: CyberLink (`library/knowledge/`, `KC-`), product (`library/<product>/knowledge/`, `KP-`) or
  feature (`library/<product>/<feature>/knowledge/`, `KF-`); `scripts/knowledge.ts` merges them for analyses
  (Standing inputs 6) and run segments. Generated or second-hand ones go in as `observed`; originals stay local, only
  entries, `source.json` and extracted text are committed. Intake and upkeep are the `domain-knowledge` skill; during a
  run knowledge is only parked (`knowledge.ts … inbox add`) and processed by a fresh subagent at the phase wrap-up.
- **QA Reports (user, 2026-11-03, REQ-072 / REQ-073).** A TR's QR is written with the `qa-report` skill (`scripts/qa-report.ts`): only OK and Fail rows; a bug not fully verified is left off the QR and left alone (still "Not yet verified"), never filed as NotVerified. A scenario that can no longer be completed or triggered by any means counts as fixed (OK, with a Note saying why). Lettered Details like the team's QRs, `qr-review.html` approved by the tester before the IF3 Standard Report is filled and saved once. Replaces the Spec agent's `verify-tr-ebugs` report format here.
- **QR review page images (user, 2026-11-30).** `qr-review.html` carries its images inline and is shown from
  `http://127.0.0.1:<port>/` (the run folder served locally), never `file://`; every image is checked loaded before
  hand-over (`qa-report/SKILL.md` step 3).
- **Verify in one journey (user, 2026-11-05, REQ-093).** `/qa-report <TR>` verifies the tester's bugs on the TR's
  build first when they have no verdicts; the checks are ordered along the flow in `verify-plan.md` so one drama
  carries as many bugs as it passes, shared steps and long waits are reused, never a fresh start per bug
  (`qa-report/SKILL.md` › *Verify first*).
- **Side effects of a fix (user, 2026-11-06, REQ-102).** A bug judged fixed is also checked as it looks: everything
  the fix added or changed, everywhere it shows, from the screenshot (legibility and contrast, clipping, layout, the
  Design), not only the page source; findings go under Other observations (`qa-report/SKILL.md` › *Side effects of
  the fix*; P0354's fix missed P0038).
- **Evidence on each eBug (user, 2026-11-05, REQ-099).** A QR's screenshots and logs are uploaded to each bug in it
  (`qa-report.ts upload … --send`, before Create) and its Reason names them like a description (`{file.png}`); no
  ZIP goes on the QR (REQ-101), readers check the bug and its files; uploads can't be removed, so only after the tester approves (`qa-report/SKILL.md` › *Evidence on
  each eBug*). The one exception to *No comments on existing eBugs*: files only, never a comment.
- **QR account line (user, 2026-11-05, REQ-100).** A QR's Details name the phone's signed-in account as the app's menu
  shows it, with its tier (`Account: cltqauiap2@gmail.com (Premium)`), read from the menu at each verify run
  (`qa-report/SKILL.md` › *Wording*). An app not signed in is written `Not signed in (Free)`; no sign-in just for
  the QR (user, 2026-11-13).
- **PHD-A QRs (user, 2026-11-13).** On PhotoDirector Android TRs only: verify every bug on the verify list whoever
  created it, and write the QR exactly like the team template QR261102-0081 (TR's Short Description, Details = the
  Test Result line, `Verified OK with <build> build.` + one sentence + `Risk test: n/a`, text only); `qa-report/SKILL.md` ›
  *PHD-A QR*, draft `"style": "phd-a"`. Every other TR keeps *Evidence on each eBug* (REQ-099): the 2026-11-13
  text-only QR rule was not adopted outside PHD-A (user, 2026-11-26).
- **RD's resolve note on every bug (user, 2026-11-25 for PHD-A; all TRs 2026-12-01).** Before verifying any bug, read RD's
  newest resolve note (RootCause, Solution / Workaround, might-impact area, Changeset; `ecl_query.py resolve`), test
  what its Solution says and check its impact area for side effects; a Solution that changes the expectation is what
  the build is held to (P0074) (`qa-report/SKILL.md` › *RD's resolve note*).
- **Bug verify against today's spec (user, 2026-11-05, REQ-091).** Before verifying a bug, check its Expect Result
  against the current spec in the repo (ticket comments, row, `requirements.md` changes and open questions, newer
  frames in `extracted/`), then judge the build's current behaviour against that. An open question means Hold
  (`qa-report/SKILL.md` › *Expected = today's spec*). But a build that does what the bug expected is OK even
  with a board unread or a question open (user, 2026-11-05, REQ-098).
- **Credits: use what a row needs (user, 2026-11-26; replaces the AI Mini Drama rule of 2026-11-03, REQ-073).** On
  every feature, runs, rechecks and verifies spend whatever in-app credits a row needs (generations, enhances, full
  videos, a new result to test on) with no separate go-ahead, and a row is never Blocked only to save credits. Check
  every path a bug names rather than stopping at one. Buying credits stays under *Test purchases in the app*.
- **Chinese copy of every table (user, 2026-11-11).** Each table has a Traditional Chinese reading copy
  (`cases.zh-Hant.csv`) that the 中文 switch shows on Cases, Results, Progress and Coverage; it is natural Taiwan
  Chinese, never word by word, kept current row by row with `scripts/zh-copy.ts` after drafts and Saves; run results
  stay as recorded (`references/zh-copy.md`, `SKILL.md` step 4).
- **MUI test (user, 2026-11-24).** Tables can end with an `MUI` section (translation and truncation per screen ×
  language). At step 0 ask which languages are implemented and for the translation sheet; eBug language tags come
  from the sheet, else ask the user before the run (`mui.json`). MUI bugs: `[AIAgent][MUI]` when every language lacks
  the translation, else `[AIAgent][JPN][DEU]…`, one bug for missing translations, one per language for truncation
  (`spec-casebook/references/mui.md`, overlay rule 8). **PowerDirector** (user, 2026-11-24): every feature is tested
  in the 26 languages of `library/pdr/product.json` › `mui` (tags ENU…UKR); there is no translation sheet, so the run
  judges each translation, files the doubts it has a better wording for (2026-11-30, above) and lists the rest on
  the eBug review page for the user to file or accept. **MUI is its
  own phase (user, 2026-11-24)**, run on request and never in a full run; Android translations are read from the
  build's APK (`scripts/mui-strings.ts`, no phone), the phone walks each language for truncation (iOS: translation
  too) and starts no new task.
- **Tables to AT (user, 2026-12-01).** A finished Android table is converted with the `at-conversion` skill
  (`scripts/at.ts`): the user picks P1, P2, P3 or a combination (ask when not said, and whether failed cases are
  included); the cases become a checklist in the team's sheet format (their 「PDR-A SFT.xlsx」: one sheet per feature,
  Step / Expected Result / Note, UI names in double quotes, each step and each check its own row, no image link;
  user, 2026-12-01). The cases are wired together along the last completed run's segments, never a section per case;
  repeated checks are merged into one row naming their cases; a generation is tapped once and every other generating
  case stops at the row before the tap (user, 2026-12-01). MUI rows and Figma (design) checks are never converted
  (user, 2026-12-01). Ask the user for a sample when the format reference is missing. Then pytest code in the AT
  repo's shape. Locators come only from what
  runs recorded: `device-android.ts` writes every press with its element to `<run dir>/actions.jsonl`, so runs call
  `case <ID>` at every row and prefer `id` / `lbl` over `tap X Y`. Files in `library/<product>/<feature>/android/at/`;
  nothing is copied into the AT checkout or marked as AT until the user says so.
- **AT pages and Confirm (user, 2026-12-01).** A table's conversion lives in `library/<product>/<feature>/<platform>/at/`.
  Once `at/conversion.json` exists the Dashboard lists the table under Regression (AT) as 「Waiting to be confirmed」
  while it stays under Agentic runs, where its AT cell is 「Confirm AT」 (this computer only): the checklist is
  accepted, and the whole table leaves Agentic runs. On the Regression (AT) tab a converted feature opens its AT
  pages, a page set of its own apart from the five agentic tabs: Checklist, Coverage (each chosen case: in the
  checklist, partly, left out, not ready) and AT results, with a link to the agentic Results
  (`scripts/at-page.tpl`, `/<feature>/<platform>/at/`); a converted table's agentic pages link back with
  「AT checklist ↗」 in their tab bar. Tables converted outside the skill keep the AT menu.
- **Dashboard (user, 2026-11-25).** The pages server's first page is the Dashboard: two tabs, Agentic runs (tables
  waiting for their conversion to AT) and Regression (AT) (converted), above them the product switch and then its platform switch (user, 2026-11-26: product first, then platform;
  PowerDirector, PhotoDirector, Promeo, MyEdit Web · PC, Mac, Android, iOS, one without a table dimmed; platforms are
  never listed together), one toolbar (Version, Sort, Search), then per product and app version
  (16.9.0, never the build or the TR, and no build number anywhere on the page) one aligned line per feature: Cases,
  Last run, Pass, Fail, Blocked (a column each), eBugs open / filed, Questions, MUI, Design, AT, and a total line.
  Keep it a table: no sentences of figures in a cell (the first version was 「way too messy」), every column says what
  its number is, and every figure opens the exact place behind it (Questions opens the Cases page's question panel,
  a result count opens Results on that run and result). **MUI stays out of the counts:** cases, run tallies and eBugs
  leave out MUI rows, runs and eBugs, which show only in the MUI column. **eBugs are open / filed** in three kinds
  that never overlap: functional and UX (eBugs column), MUI (MUI column), [UI] (Design column); 「Refresh eBugs」 on a
  version group reads their status from eCL (this computer only, statuses only, `lib/ebug-status.ts`; reading, never
  commenting). A table is marked converted with 「Mark as AT」 on its line (this computer only) or
  `node scripts/regression.ts <feature> <ios|android|both>` (`regression.json` in the feature folder, committed), only
  when the user says it is converted (`scripts/boards-page.tpl`, `lib/boards.ts`, `lib/regression.ts`).
  **2026-11-26:** no feature/table totals under the title and no counts on the product and platform switches or the two tabs; the
  columns are eBugs, MUI bugs, Design bugs (each open / filed, nothing else in the cell) and PM questions; 「Refresh
  eBugs」 works from any computer that reached the page, one read at a time per group (a second click joins the first),
  read by bug-code prefix so a group takes seconds; every feature is listed under the version the Kanban roadmap
  puts it in (`release.json` in the feature folder: per platform the version and the roadmap items it covers; written
  when a feature is added or the roadmap moves it), one the roadmap does not list goes by the version it was tested on,
  else 「Not tested yet」; a table run on another version than its group says 「on 16.9.0」 under the run date, highlighted
  when that is the newest version tested; each version's header says how many of its cases have been run on a device, of the
  cases created, written short (「Cases run 374/997」; a case with a result from any run, MUI left out; cases, never
  roadmap items), beside the version's GM date from the roadmap (`library/<product>/releases.json`).
- **Dashboard style: Vercel / Geist (user, 2026-11-27).** The Dashboard follows the Vercel (Geist) layout rules listed
  at the top of `scripts/boards-page.tpl`: a top bar `Casebook / product / platform` (two menus), underline tabs, one
  section and card per version with a cases-run gauge, cases and last run on each feature's second line, monospace
  figures, colour only for failures and open bugs. All of it is the repo's own CSS: nothing (stylesheet, script, font,
  icon) is loaded from a third party, and the Geist fonts are only named. Other pages keep the shared palette. The list
  also holds Vercel's interface guidelines (user, 2026-11-27): 4px grid, keyboard tabs, 24px / 44px touch targets,
  16px fields on a phone, visible labels over hover tips, the view in the address, undo instead of a confirm box.
- **Dashboard columns, AT states and the AT tab (user, 2026-11-27).** Cases is its own column on Agentic runs (not under
  the feature's name); a visit without a view in its address lands on PowerDirector · Android. Each table's AT menu is
  Waiting, Mark as AT or **Not AT-capable** (stays on Agentic runs; `regression.json` `"state": "na"`, `regression.ts
  … --na`). Regression (AT) lists one line per table with its latest completed Jenkins build: Tests, Pass, Fail,
  Blocked, Skipped, [AT] eBugs (open / filed, eCL Short Descriptions tagged `[AT]`; no PM column), and the build's own
  report last (Allure, ReportPortal, else JUnit). The job is `at.json` in the feature folder (「Link Jenkins job」 or
  `regression.ts … --jenkins <job URL>`); keys stay in `config/at-credentials.json` (git-ignored, user 2026-11-27: copy `config/at-credentials.example.json`; `~/.casebook/` still read) (`lib/at-results.ts`).
  **Core AT suite (user, 2026-11-27):** the automated cases the casebook did not create are one line above the features,
  named 「Core AT suite」, from the product's suite job (`product.json` › `at`; PDR Android: `PDR_Android_SFT`, with
  `PDR_Android_BFT` named on its second line). Its figures and report are the build's ReportPortal launch
  (`http://192.168.17.37:9090`, project pdra, launch 「SFT」), else the console's pytest summary. A converted feature
  whose tests sit in the suite is linked to its top-level folder (`regression.ts <feature> android --folder
  <folder>`, or 「Link AT results」), and its row is that folder of the same launch. **The suite row holds only the
  cases not created by the casebook (user, 2026-11-27):** a converted table's linked folder leaves its figures. Folders
  are not casebook features by name: `ai_video_upscaler` is AI Video Upscaler, not Video Enhance (KP-138).
- **Settings: this computer and this browser (user, 2026-11-27).** The Settings page keeps this computer's settings
  (seat size, saved outside the repo) apart from this browser's, which apply at once from any computer: Appearance
  (System / Light / Dark on every page, `lib/page-shared.ts` sets it before the page draws), Language, the name signed
  under question answers, and 「Forget remembered views」 (never the language, theme, name or unsaved answers).
  **Rollback** — when the user asks to roll the Dashboard back: the earlier look is `scripts/boards-page.tpl` at commit
  `07e93e8` (`git show 07e93e8:scripts/boards-page.tpl`); restore that file, carry over any data columns added since,
  and remove this entry.
- **Dashboard versions and results (user, 2026-11-27).** Pass, Fail and Blocked count each case at its newest result
  from any run (R1 pass, pass, fail; R2 re-runs 2 and 3 as fail, blocked → 1 / 1 / 1), opening Results' 「Latest
  results」 (`boards.ts latestTally`, `results-page.ts`). Versions follow the roadmap's GM dates: the next version before
  its GM on top, with its roadmap items that no table covers (`releases.json` › `items`, read from the Kanban sheet),
  then later ones, then versions past GM, folded to one line; every version folds from its heading (per browser).
  An empty figure is 「–」 when it never had a value and 0 when it had one and is now none (questions all settled: 0).
- **No question left open by a completed run (user, 2026-11-25).** At every phase wrap-up each Open question is
  determined (`<platform>/question-status.json`), filed as a PM eBug whose entry names the Q-id (also when no row
  failed on it), or marked not reached with the reason; settled ones leave the Cases page's question list for its
  closed 「Settled」 list and the Dashboard counts only what is open
  (`spec-casebook/references/ebugs.md` step 1).
- **Every Open question has a row (user, 2026-11-25).** A question is written together with a row that observes its
  point and is named in it, so the next run reaches it; a new question from a ruling or a wrap-up gets its row in the
  same draft. `check.ts` warns on a question no active row observes (`spec-casebook/references/analysis.md`).
- **Results say the problem (user, 2026-11-25).** A failed case opens with a highlighted Problem block across the card
  (each eBug's title and ticket, else the first sentence recorded), and 「What happened」, the run's own record one line
  per step, is highlighted too; a Fail's recorded text starts with the problem sentence (`run.md` step 2,
  `scripts/results-page.ts`).
- **MUI rows are numbered (user, 2026-11-25).** Every multi-line cell of an MUI row is numbered, the Expected Result
  too, never plain line breaks; `check.ts` warns (`spec-casebook/references/mui.md` §2).
- **One step per line (user, 2026-11-03).** When a table cell holds two or more steps, each goes on its own
  numbered line, whether they were numbered (`1. … 2. …`) or plain sentences (`Open X, then tap Y`); `check.ts`
  warns (`formats.md`, writing rules).
- **One item per line in Precondition and Expected Result (user, 2026-11-12).** No `;`-joined lines: each
  precondition on its own numbered line, each expected check on its own unnumbered line (a step prefix repeated on
  every line of that step); `check.ts` warns (`formats.md`, writing rules).
- **Source read before the design check (user, 2026-11-04, REQ-081).** Every Design board the casebook inventories
  is read whole before any design pass walks its rows; `design.ts status` stops on a source gap until it is read or
  excluded with a reason (`figma/references/conformance.md` › *Plan*, `source.md` step 1).
- **Every Design state is a screen (user, 2026-11-19, video-enhance REQ-030).** A close-up of part of a phone (a
  tooltip drawn open on the panel) is a `partial` screen of the design check and a panel of the inventory, whatever
  its name, and so is a dialog drawn beside the phones (2026-11-19); every other frame on a read board, GROUPs and
  lone boards included, is listed by `design.ts … status` until it is made a screen (`plan --as-screen`) or skipped
  with a reason, with no Figma call (`figma/references/conformance.md` › *What counts as a screen*).
- **Design captures ride on runs (user, 2026-11-04).** In a casebook run, `device.ts … case <ID>` arms automatic
  design captures (every page source already read is matched to the row's Design screens); a design pass walks only
  what runs left (`screens --left`), and the Design tab shows the Progress page's time and usage table for it (`figma/references/conformance.md`
  §2, *The Design tab*).
- **Design check: only this feature's part, and decisions with a reason (user, 2026-11-04, REQ-082).** On a shared
  screen (the Launcher) other features' controls are traced `n/a: other feature: …` and the design check leaves their
  areas out; every item on the Design tab takes Bug / OK / N/A with a reason (required to overturn a bug); a capture's
  screenshot and page source are of one moment (`figma/references/conformance.md` §2, §3, §5).
- **Design check: exact data first (user, 2026-11-04, REQ-084).** Figma from the source read (render bounds), the
  phone from the page source (Android layers by drawing order, keyboard window); the screenshot only for colours and,
  by OCR, glyph geometry and a layer cross-check. Captures must match the frame's dark/light and keyboard state;
  reviewers quote texts from compare.json, never from images (`figma/references/conformance.md` §2–§4).
- **Android view data from inside the app (user, 2026-11-04, REQ-085).** `scripts/android-viewdump.ts` re-signs the
  installed PowerDirector debuggable (rdqe-spec-contract-agent's viewdump, copied with the user's approval) and dumps
  exact text colour, size, weight, lines and drawables; the first install replaces the app with an uninstall (data
  cleared) only with `--yes-uninstall` once agreed. With that build, Android design captures save the view data and
  the check reads it before OCR and pixels (REQ-086; `figma/references/conformance.md` §3).
- **A design check needs every screen (user, 2026-11-11, video-enhance REQ-013).** A run that left Design screens
  uncaptured or in the wrong state (Android: or without view data) is discarded for the design check, not topped up:
  once the phone is free, a design pass on the re-signed debuggable build captures every routed screen again
  (`figma/references/conformance.md` §2, *All or again*).
- **Full design check by default (user, 2026-11-19; replaces the 2026-11-06 / 11-09 order).** `design.ts … check` holds
  the app to a text box's padding and border, font size and centring, the gaps between buttons, and also a text's
  words (`copy`) and its place on the screen (`position`). The standard check (user, 2026-11-06: no words, no own
  place; texts pair by place when the words differ) is optional: `check <run> --standard`, only when asked, kept for
  that run until `--full`. A run checked before 2026-11-19 (no `rules` in its compare.json) was standard and stays so
  (`figma/references/conformance.md` §3, *Standard check, on request*).
- **Android text against the Android font (user, 2026-11-06).** Figma is drawn for iOS (SF Pro); on Android the design
  check holds weights to the PDRM guideline's Roboto equivalents (Semibold 600 → Medium 500), KP-066
  (`library/pdr/knowledge/design-guideline.md`). Padding is measured from the letters' pixels, so a chip narrower only
  because Roboto is narrower is fine, and a chip whose padding differs is a `padding` item, never the next chip's
  position (`figma/references/conformance.md` §3).
- **Ported from the spec agent's Android branch (user, 2026-11-11).** From rdqe-spec-contract-agent
  `feat/figma-android-ui-conformance`, copied by hand: Figma replies cut by the host are refused on save; Android
  design captures clear FLAG_SECURE for the screenshot and refuse a blank one; `unspecced` lists tappable app controls
  where Figma draws nothing; icon buttons are measured by the icon they paint (`figma/references/conformance.md`).
- **One design problem, one eBug (user, 2026-11-30).** A problem repeated on several Design screens is linked by
  settle (`problem_key`), decided once on the Design tab for all of them and drafted as one eBug naming every screen
  (`figma/references/conformance.md` §5).
- **Design questions are problems to decide (user, 2026-11-30).** A Design-tab question says what is wrong and shows
  Figma and the app side by side; OK against N/A is no question (settles N/A). `figma/references/conformance.md` §4.
- **Design tab items for Design and RD (user, 2026-11-06).** Each item opens with a plain sentence (what differs,
  Design's value, the app's); raw values sit under 「How it was measured」; review notes avoid ΔE and tool terms
  (`figma/references/conformance.md` §4).
- **Colours set and drawn (user, 2026-11-05).** A design check colour item lists the value set (Figma fill and token,
  the app's value and resource) beside the colour drawn on each image; `check` reports app values the screen does not
  show (`figma/references/conformance.md` §3).
- **eBugs on Results (user, 2026-11-04).** A failed case on the Results page links its eBugs (filed from the run,
  the existing ticket it repeats, or named in the result) to eCL (`scripts/results-page.ts` header).
- **One source for both platforms (user, 2026-11-11, batch-editing REQ-011).** Both tables of a feature read the same,
  newest spec state: a PDF-only table also reads the Figma set the other table used, the Figma text wins, an Open
  question the other table answers is a gap; `check.ts` warns. Controls with states get every state-changing event
  (`analysis.md` pass 10b); Figma-only board text is compared exactly (`figma-text.ts`) (`SKILL.md` step 0).
- **Both platforms by default (user, 2026-11-04).** A feature gets an iOS and an Android table unless the user names
  one platform (`SKILL.md` step 0).
- **A Figma link is the spec (user, 2026-11-04).** When the user sends a Figma link and no PDF, read the spec from
  Figma directly; do not ask for a PDF export (`reading-the-spec.md`, *Figma-only spec*).
- **Kanban links (user, 2026-11-19).** In a Kanban item, `SPEC:` is the PM spec (`figma-pm`) and `Guideline:` the
  Design spec (`figma-design`) (`reading-the-spec.md`, *Figma-only spec*).
- **Build downloads (user, 2026-11-05).** The build under test from a TR's OneDrive folder is always downloaded
  without asking; say the file name and size in chat, then check the MD5 (`run-android.md`, `fixtures.md`).
- **Phone fixtures (2026-10-27).** What a run needs on the phone or account is in
  `library/<product>/<feature>/<platform>/fixtures.md`.
- **Live pages (user, 2026-10-28).** `scripts/pages.ts` serves Cases, Progress, Results, Coverage and Design with one
  shared tab bar holding the only language switch. `+ Add case` takes free text; the agent turns open notes into rows
  (`SKILL.md` step 4, New-case notes). No new tabs without asking (user, 2026-11-04: keep the pages few and readable);
  a table's Open questions sit on Cases above the table with answer boxes, applied as rulings (`SKILL.md` step 4,
  Question answers). Open pages update only when what they show changed (user, 2026-11-05): Progress, Results, Coverage and
  Design redraw in place, patching only what differs; Cases offers a Reload button (`scripts/pages.ts` header).
- **Pages shown to the user (user, 2026-11-12).** A table or run page the user should see opens from the local pages
  server (`node scripts/pages.ts`) in the browser pane, never as a `file://` copy; the agent's own look at a page uses
  `get_page_text` / `read_page` on that server, or a tab it closes again before the turn ends.
- **One pages server, only what is open (user, 2026-11-06).** `node scripts/pages.ts [--lan]` opens a navigation page
  for every table; a page's process starts on its first visit and stops when idle, and what the pages leave on disk
  is cleared (`scripts/pages.ts` header, `lib/housekeeping.ts`). A second start reuses the running server.
- **`--lan` passcode (user, 2026-11-06).** Other computers enter a passcode, made at each start and printed for copying,
  or set with `--passcode`; this computer needs none (`lib/passcode.ts`).
- **Full images where things are compared (user, 2026-11-06).** Coverage boards and Design comparisons stay full quality and
  load in the background behind a small copy; only Design's screen cards use the small copy itself.
- **Run folders on disk (user, 2026-11-06).** `scripts/runs-storage.ts` measures them and clears what changes no
  evidence: unzipped log copies (restorable with `unpack`) and identical files (APFS clones). Apart from the
  newest-run rule below, screenshots are never removed or converted without the user's decision, and the agent leaves
  `--apply` to the user.
- **Local run media: newest run only (user, 2026-11-20).** Keep screenshots, recordings and other media on this
  computer only for the newest run in each `library/<product>/<feature>/<platform>/runs/`. That is the newest full
  run plus any recheck, verify or design runs made after it; an aborted run with no media doesn't count. **At least
  one complete full run is always kept (user, 2026-11-24):** when the newest full run is partial (stopped, aborted
  or still running while a row is still 「Not run」), the newest full run in which every row is Pass, Fail or
  Blocked keeps its media too. MUI rows are not part of a full run (their own phase), so they never make one incomplete. When a run
  finishes, trim each older run in the same `runs/`: move images, video, audio, archives, app builds and any file
  over 1 MiB to the Trash under `run-media-prune-<YYYYMMDD>/pdr-spec-casebook/`, keeping the folder layout. Keep
  small text (notes, JSON/YAML, ledgers, page-source XML, HTML, logs up to 1 MiB) for reference. Never trim
  Git-tracked files, a run still being written, `_`-prefixed setup/debug folders, `ebugs/`, `specs/` or Figma
  sources. Report what moved and its size; the user empties the Trash. Pages already say when a run's images are not
  on this computer.
- **APK cache (user, 2026-11-20).** In `~/.casebook/android/apks/`, keep the two newest builds and move older ones to
  the Trash once a newer build is installed for a run.
- **Page servers after Save (user, 2026-11-06).** Once the user says they saved a table's page, stop the review or
  page servers started for it, without asking; other features' servers stay, and so does a pages server the user
  started or one serving other tables: its idle pages stop by themselves (`SKILL.md` step 4).
- **Usage table stays on top (user, 2026-11-06).** Progress and Design open with the time and plan usage, clear and
  visible on entering the page: make it more compact, never collapse it or move it below the content.
- **Run screenshots stay local (user, 2026-11-06).** Never commit or push a run's screenshots, not even small copies:
  runs are too frequent and the repo would bloat. Pages say when a run's images are not on this computer.
- **Page layout (user, 2026-11-06).** Every tab has the same page width and side gutter (`--gutter` in
  `scripts/page-shared.css.tpl`); Results shows each case in full by default, with Compact list as the option.
- **Formatting and design check on every page (user, 2026-11-19; design rules 2026-11-25).** Any HTML page or artifact
  made or changed is looked at rendered before hand-over (about 1100 px and 375 px, both languages, light and dark): no
  mark orphaned on its own line, even columns, unambiguous legends, a better side on every compared row. A page with
  controls is also held to the general UI design rules: one control style per kind of choice, a toolbar on one line
  with nothing stranded, visible hierarchy, filter options scoped to their parent, every number labelled, quiet by
  default. Judge the screenshot as a designer would; fix and look again
  (`spec-casebook/references/page-checks.md`).
- **One-off HTML pages (user, 2026-11-05).** A page asked for as HTML is a local file, not an artifact, and never goes
  on the Desktop: it goes in `library/<product>/<feature>/comparisons/` (git-ignored, local only), named
  `<date>_<topic>.html`. The committed spec agent comparisons stay in `<platform>/comparisons/`.
- **Never uninstall PowerDirector on the QA iPhone (user, 2026-10-29, until lifted).** The build cannot be installed
  again for now, so no command may uninstall or reinstall it: `app-setup.ts reinstall` / `fresh` and every
  fresh-install case are off; those cases are recorded Blocked `--as test-data` ("PowerDirector cannot be reinstalled
  on the QA iPhone"). `app-setup.ts` refuses to uninstall unless `CASEBOOK_ALLOW_REINSTALL=1`, which only the
  user lifting this rule allows. WDA is never uninstalled either (below).
- **First-launch consent on the phone (user, 2026-11-04).** After a (re)install the agent gets past the app's
  GDPR/consent screen itself (「Get Started」 accepts the Terms of Service and Privacy Policy, authorized by the user);
  sign-in stays the user's when the agent cannot log in (the agent never types passwords); where a phone signs in with
  its Google account button and no password (the SM-A5360, `fixtures.md`), the agent does it. Every permission the app
  asks for (notifications, photos, microphone…) is allowed (user, 2026-11-04).
- **PHD Premium by the backdoor (user, 2026-11-12).** A PhotoDirector Android run never waits for a Premium sign-in:
  the agent turns 「Set to subscriber」 on (Premium) or off (Free) in Settings › About's debug dialog itself
  (`run-android.md`, KP-131).
- **Android sign-in: the phone's Google account first (user, 2026-11-18).** On Android the agent signs the app in with
  the Google account already on the phone (its account button, no password) before asking the user for anything; on
  the Sony that is acda.test7. When the app's Google button opens Chrome, the agent may tap 「Continue as <name>」,
  signing Chrome on the test phone into that account too (user, 2026-11-18). Only when that fails does sign-in go to
  the user (`fixtures.md`).
- **Chat waits go to the bottom (user, 2026-11-06, REQ-107).** The AI Mini Drama chat pins the sent message to the
  top (R-250), so a wait or check for a new card taps ↓ first (`waitfor … --bottom`, `expect … --bottom`, `bottom`),
  except in the rows that test the scrolling itself (`run-android.md`).
- **On the phone (2026-10-21/27).** Wi-Fi may be toggled for offline cases once the phone is on USB (other settings
  a row needs: *Phone settings for fixtures*, below); rows are reached only with `scrollto` / `pink`; Auto-Lock Never, `device.ts
  restart` at every segment, never uninstall WDA; exit 75 = BLOCKER, pushed to the user (`run.md` steps 1, 3, 4).
- **Phone settings for fixtures (user, 2026-11-18).** When a row's fixture or setup needs a phone or app setting (app
  notifications off/on, app permissions, photo/media access, gallery contents such as hiding the test videos for an
  empty-album row, in-app account consents such as Google Drive for the test account), the run changes it itself, with
  no separate go-ahead, and restores it after the row; Android via `scripts/phone-settings.ts` (`run.md` step 4,
  `run-android.md`). Never typing passwords, purchases, and the no-uninstall rules (PowerDirector on the QA iPhone, WDA) stay.
- **eBug review page by script (user, 2026-11-19).** Every batch's review page is built automatically right after its
  drafts by `node scripts/ebug-review.ts <batch dir>` from `scripts/ebug-review-page.tpl` (per-batch wording in an
  optional `review.json`), never by a batch's own generator, and handed over by opening it in the browser pane and
  sending the file (`spec-casebook/references/ebugs.md` step 4).
- **Test purchases in the app (user, 2026-11-19).** The agent may always buy the Pro test subscription and credit
  packs in PowerDirector on the test account, with no separate go-ahead, as long as the Google Play sheet shows a test
  purchase (license tester, 「Test card, always approves」); a sheet showing a real payment method stops for the user
  (`fixtures.md`). Never types a password. Claude Code's auto mode allows it through `autoMode.allow` in
  `.claude/settings.json` (the safety check refused the tap without it).
- **One Appium server per port (user, 2026-11-12).** Segments never start `appium` by hand; `device-android.ts
  start|restart` starts the shared server only when none exists (also on Windows) and `status` counts them
  (`scripts/lib/appium-server.ts`, `run-android.md`).
- **One section per context (user, 2026-10-27).** Every run works section by section (segment, phase wrap-up, board
  group); the user's chat only orchestrates, each section in a new subagent with a self-contained brief, else a
  cleared worker session, else a new chat the user opens (`run.md`, "Keep going without asking").
- **What never gets pushed (user, 2026-11-04).** Run `node scripts/pr-check.ts` before every push or PR and fix
  each blocker: no git-ignored files (no `add -f`), no credentials, no file over 5 MB, no whole exports from other
  tools, nothing under `library/` outside a feature or `knowledge/`, no hand-edited `cases.csv`. Rebase on
  `origin/main` first; a table main approved meanwhile is re-saved as the next version, a clashing `REQ-` is
  renumbered (README › *Before you push or open a PR*).
- **Commit and push (user, 2026-10-27).** "Commit and push" (or "push") means push to `origin` right after the
  commit, with no second confirmation; a plain "commit" stays local.
- **Stall watchdog, no polling (user, 2026-11-23).** Every segment runs beside a background
  `scripts/run-watchdog.ts <run dir>` that exits on a new checkpoint (DONE) or 20 min without run-folder activity
  (STALL); the orchestrator never polls a segment, and a stall is checked against usage before the segment is stopped
  and resumed fresh (`run.md`, *Stall watchdog*).
- **Parallel phones: investigate only.** Running segments on several phones at once is an open idea in
  `INVESTIGATE.md`; do not build multi-device support without asking.
- **Seat size in Settings (user, 2026-11-17).** The account's seat size (Pro 1, Team 1.25 / 6.25) is set per computer on
  the pages server's Settings page (from All features) or `scripts/settings.ts seat N`; usage readings use it, the
  orchestrator reads the usage card itself (`get_usage`) at every segment, and asks for the seat only when none is set
  (`run.md` › Time and token summary).
- **Plan usage (2026-10-21).** The account is shared, so usage-card readings overstate a run. The run plan's main
  figure is a token-rate estimate calibrated on P1 (`runs/usage-calibration.json`: P1 ≈ 3 full 5-hour windows of a 1×
  Pro account); the account total is shown muted. Seat sizes: round 1/P1 1× Pro, round 2 a Team seat = 6.25× Pro,
  round 3 (from 2026-10-22) a 1.25× Team account.

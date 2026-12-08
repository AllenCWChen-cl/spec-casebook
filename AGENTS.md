# spec-agent-v2 — agent instructions

This repo turns CyberLink product feature specs (PowerDirector first, any product with specs) into reviewed test-case tables, one per feature and platform.
Follow the skill in `.claude/skills/spec-agent-v2/SKILL.md` and the `references/` file it names for the task. The
repo also carries its own `ebug-draft-generator` and `ebug-tr-filer` skills for filing failures found while running a
table; their spec agent v2 overlay (`ebug-tr-filer/references/spec-agent-v2-overlay.md`) comes first. A finished table is turned
into an AT checklist and AT code with the `at-conversion` skill. Edit skills only under
`.claude/skills/`, then run `node scripts/sync-skills.ts` to copy them to `.codex/skills/` (`check.ts` warns when the
two differ).

**Products.** The skills are product-neutral: they name no product, feature or ticket (`node scripts/skill-lint.ts`;
`check.ts` warns). What one product's team does differently lives in `library/<product>/`: `product.json` (app ids,
eCL names, ticket prefixes, QR template, languages) and `profile/` (`preferences.md` for its standing rules,
`<skill>.md` for its rules on one skill). **Before any work on a feature, read its product's profile:**
`node scripts/profile.ts <product>` (add the skill's name for that skill's part). Where the profile differs from a
skill or from the preferences below, the profile wins.

- The approved table for a feature is `library/<product>/<feature>/<ios|android|pc|mac>/cases.csv`. Treat it as the correct answer
  for that feature; change it only through the review page's Save or an explicit user request.
- Keep this repo independent from the exploration-test folder, the spec agent v1 repo and other QA tools. (One user-approved
  exception, 2026-11-03: a one-time copy of the exploration knowledge bases into `knowledge/sources/`, see below.)
- Table rows are written in English.
- Scripts are TypeScript run directly with Node ≥ 22.18 (types are stripped, not checked). Keep new scripts in
  TypeScript and run `npm run typecheck` after changing any script.
- Each feature lives in `library/<product>/<feature>/` (see its generated `README.md`): `specs/<date>/` holds every spec set
  received (original files git-ignored; `spec-set.json` and `extracted/` text kept), and `ios/` / `android/` hold
  the platform tables. Never put spec files anywhere else.
- **Old name (2026-12-03).** This repo and its main skill were called `spec-casebook`, in speech "the casebook", until
  2026-12-03; it is now **Spec Agent v2** (repo and skill `spec-agent-v2`). When someone says "casebook", "the casebook"
  or "spec-casebook", they mean this repo, its tables or its `spec-agent-v2` skill: act on it under the new name and
  write the new name. "Spec agent" with no version, or "Spec Agent v1", is the earlier, separate tool. The old state
  folder and environment variables still work (`scripts/lib/legacy-names.ts`; README › *Moving a checkout from the old
  name*); nothing new is written under the old name.
- **Old layout (2026-10-29).** The library was `library/<feature>/` before 2026-10-29. If a checkout still has a
  folder straight under `library/` that holds `ios/`, `android/` or `specs/` (e.g. `library/ai-mini-drama/`), it is a
  pre-move checkout's local files: before any other work, tell the user and move them as README › *Moving a checkout
  from the old layout* says (`rsync` into `library/<product>/<feature>/`, then remove the old folder), and have them
  restart any review or pages server with the new ID.
- The review server (`scripts/review.ts`) and the page server (`scripts/pages.ts`: review, plan and coverage on one
  address) are local processes the user may be using; do not stop them unless asked, or until the user says they
  saved (*Page servers after Save*, below).

## Team preferences

Standing rules from the team's sessions, kept in the repo (not in any one person's local agent memory) so everyone who
clones it, in Claude Code or Codex, works the same way. Each rule is one line: what to do, and where the full rule is.
**Read the file a line names before doing the work it covers.** The longer wording of every rule (who asked, the
incident, the ticket) is in `AGENTS-HISTORY.md`, which is not loaded by default.

Add a new standing preference dated, in one line, under the heading it belongs to, and put the full rule in the skill
or reference file that applies it:

- every product → here;
- one product only → `library/<product>/profile/preferences.md` (or `profile/<skill>.md`);
- how a page or the Dashboard looks and behaves → `scripts/PAGES.md` (read it before changing a page);
- why a skill's rule exists (the incident, the ticket) → that skill's `HISTORY.md`.

Pointers: *overlay* = `ebug-tr-filer/references/spec-agent-v2-overlay.md`; `conformance*.md` and `source.md` are under
`figma/references/`, `verify.md` and `evidence.md` under `qa-report/references/`, `owner.md` and `entry.md` under
`ebug-draft-generator/references/`; other files are under `spec-agent-v2/`.

### eBugs

- **eBug descriptions (2026-10-21/27).** One action per Repro step; a Spec Link and an image on every entry; the log
  excerpt on every failure-related one; no video unless asked (`check_ebug_format.py`, overlay rules 1–3).
- **Filing account.** Review pages prefill Creator, TRCode, source tag and method from the newest filed batch
  (`node scripts/ebug-defaults.ts`; a feature's first batch: the product's newest, 2026-12-07); "Same build" / "Same TR" means that batch's TR once its header names the tested
  build (overlay rule 4).
- **eBugs go on the TR's own template (2026-11-27).** An API filing uses the eBug template whose name and product
  match the TR's (`ecl_query.py tr <TR>`), never 「AIFound eBugs pool」 by default; `--other-template "<reason>"` only
  for a pool the user named (`ebug-tr-filer/references/api-filing.md`).
- **No comments on existing eBugs (2026-10-21, until lifted).** Never comment on, reopen or reject the fix of an
  existing ticket; rechecks and fixed tickets are listed for information only; `ALLOW_ECL_COMMENT=1` only when the
  rule is lifted (overlay rule 6).
- **Ended tickets: read why (2026-11-27).** A cancelled, declined or closed dedupe match is judged by why it ended
  (its eBug comments, `ecl_query.py dedupe`): wrongly filed → the refiled ticket; a ruling → dropped unless a newer
  spec contradicts it; fixed / not reproducible → a card only if it reproduces now; no reason → a card for the
  reviewer. **Closed and failed again (2026-12-02):** a closed ticket from before the feature's newest update never
  stands in for a failure today; the row is a new card naming it (`ebug-tr-filer/references/dedupe.md`).
- **Dedupe per OS (2026-10-28).** A ticket on the other OS never makes a finding a duplicate; a same-OS match is left
  off the drafts and review page (kept in `dedupe.txt`) unless it is closed and the bug is back: then a new card
  naming it (overlay, *Dedupe per OS*).
- **eBug owner and type (RD, 2026-10-21; revertible).** Spec Agent v2 findings are `[AIAgent]` Functional or `[UI]`, owner
  RD, never `[UX]`; a finding with no spec basis goes to PM for a decision; exploration (`[AIFound]`) keeps `[UX]`.
  The 2026-10-20 rule and how to restore it: `AGENTS-HISTORY.md` (same title, "Revert") and overlay rule 5.
- **Text bugs go to RD or PM (2026-11-11).** RD when the spec states the text and the app shows something else; PM
  when the spec's own text must change (wrong, unclear, sheets disagree, none states it) (`owner.md`, overlay rule 5).
- **Translation problems go to PC-Doc (2026-11-26).** Anything fixed by rewording a translated string is BugBelong
  PC-Doc, never PM; RD keeps truncation, mid-word breaks and layout (`owner.md`, overlay rules 5 and 8, `mui.md` §4).
- **Better translations are filed (2026-11-30).** A translation doubt with a confidently better wording, seen on a
  walked screen, is filed to PC-Doc without asking, one bug per language; a possible brand or short form, or one no
  walk showed, stays on the review page (`mui.md` §4).
- **Visible defects and open questions are filed (2026-11-11).** A plainly wrong screen is filed even when its
  expected wording is only a proposal; a question the run cannot settle is filed to PM, not held; one already
  answered is cited instead (`ebugs.md` step 1, overlay rule 5).
- **PM decisions propose a solution (2026-11-27).** A PM-decision eBug's Expect Result proposes the behaviour
  (`Proposal: … (PM to confirm).`), never only 「PM to decide whether …」 (`entry.md` › *Expect Result*).
- **PM decisions on user experience are `[UX]` (2026-11-11).** Filed only to PM and about user experience →
  `[AIAgent][UX]`, BugBelong PM; text stays `[UI]`, broken behaviour Functional (overlay rule 5).
- **Spec Link URL on its own line (2026-11-11).** `Spec Link: <source>, <board> board (…) -`, then the URL alone on
  the next line (overlay rule 2).
- **TR box = the build's TR (2026-12-07).** The review page's TRCode box starts with the TR whose build the cards were
  run on (`review.json` › `tr`, else the drafts' Source line), never blank or an earlier batch's TR (`ebugs.md` step 4).
- **eBug review page by script (2026-11-19).** Built right after the drafts by `node scripts/ebug-review.ts <batch
  dir>` (optional `review.json`), never by a batch's own generator; handed over in the browser pane and as the file
  (`ebugs.md` step 4).

### Analysis and tables

- **What the repo is for (2026-10-27, REQ-036 / REQ-037).** A thorough spec analysis, then a run that does not drain
  tokens. Missed rules are fixed in the reading step or pass that skipped them, never by copying another tool's
  cases; the spec agent v1 comparison is a report on request only (`SKILL.md`, `analysis.md`).
- **Request ledger (2026-10-21).** Every request about a feature's tables or runs goes into
  `library/<product>/<feature>/requests.md` the same session with the next REQ ID (`analysis.md` › Standing inputs).
- **Design vs PM (2026-10-21/22, REQ-029; Design first 2026-11-13).** PM-only features become rows now (「PM-only: no
  Design frame yet」). In a disagreement the Design has priority unless the PM item is newer (a [建議] proposal
  counts) or was created from a bug; when dates can't tell, check the device and decide with the user (`analysis.md`
  pass 7).
- **The analysis finds spec rules itself (2026-10-22, REQ-030 / REQ-032).** Dated Figma frames newer than the PDF are
  read, every annotation block and linked page is traced, hidden clauses get an observing row, each variant its own
  row (`reading-the-spec.md` steps 8–9, `analysis.md` passes 9–10).
- **Every copy on a Figma page, every appearance (2026-11-27).** Every copy of a screen on a page is read (dark /
  light, landscape, update copies); each appearance is a variant row that sets it in its Precondition, and the
  Expected Result names the look the Design draws (`reading-the-spec.md` step 8, `analysis.md` pass 10; KP-036).
- **Every combination (2026-11-10, REQ-008).** Settings chosen together get a row per combination (the full cross
  product), each priced and checked; `### Combinations` grid (`analysis.md` pass 10).
- **Every control pressed, every arrow walked (2026-10-28, REQ-038 / REQ-052).** Every tappable element the Design, PM
  and MX files draw is inventoried, traced to a row and pressed in runs; superseded versions are Excluded on the
  coverage page (`reading-the-spec.md` step 10, `analysis.md` pass 11, `run.md`).
- **Every entry point, every control once (2026-11-26).** The full table stays on the primary entry; every other entry
  gets a UI pass in its own Section (landing and the values read, every control once, the main action once, every
  exit); nothing is assumed the same from each entry. Toolbar entries: `node scripts/entry-points.ts pdr fetch`
  (`analysis.md` pass 12).
- **One-way state orders the run (2026-11-11).** A row that leaves a state the UI cannot undo runs after every row
  needing the old state; further consumers go last behind a reset, unless an earlier row already observed the
  outcome (`analysis.md` pass 9).
- **New rows go where they belong (2026-10-22, REQ-033).** Right after the row they extend; an old row is modified
  when the check is on the same screen (`SKILL.md` step 3).
- **Every Open question has a row (2026-11-25).** A question is written with a row that observes its point and names
  it, in the same draft (`analysis.md`).
- **No question left open by a completed run (2026-11-25).** At every phase wrap-up each Open question is determined
  (`<platform>/question-status.json`), filed as a PM eBug naming the Q-id, or marked not reached with the reason
  (`ebugs.md` step 1).
- **Each platform is its own feature (2026-12-08).** iOS and Android (PC and Mac) tables are independent: a spec,
  ticket (its project's platform, e.g. `PDRIOS-…` = iOS), comment, ruling, answer or finding for one platform changes only its table; the only link
  is a new table starting from the other's rows. A new feature with no platform named still gets both tables of the
  pair; knowledge entries take `platform: pc | mac | desktop | all` (`both` stays iOS + Android) (`SKILL.md` step 0).
- **Controls with states (2026-11-11).** Controls with states get every state-changing event (`analysis.md` pass 10b).
- **A Figma link is the spec (2026-11-04).** A Figma link with no PDF is read directly; do not ask for a PDF export
  (`reading-the-spec.md`, *Figma-only spec*).
- **Jira tickets (2026-12-04).** A ticket link is a spec: read it on the repo's `atlassian` MCP server (v2, each
  user's own sign-in, README Setup 5b), read-only, and analyse from the PM and Design links its fields and text name,
  plus its text, attachments and comments (comments hold rulings, 2026-12-07) (`jira-ticket.ts`, `reading-the-spec.md` › *Jira ticket as the spec*).
- **Kanban links (2026-11-19).** In a Kanban item, `SPEC:` is the PM spec (`figma-pm`) and `Guideline:` the Design
  spec (`figma-design`).
- **One step per line (2026-11-03).** Two or more steps in a table cell: each on its own numbered line (`formats.md`).
- **One item per line in Precondition and Expected Result (2026-11-12).** No `;`-joined lines: preconditions numbered,
  expected checks unnumbered, one per line (`formats.md`).
- **Chinese copy of every table (2026-11-11).** `cases.zh-Hant.csv` in natural Taiwan Chinese, kept current row by row
  with `scripts/zh-copy.ts` after drafts and Saves; run results stay as recorded (`references/zh-copy.md`).
- **MUI test (2026-11-24).** Tables can end with an `MUI` section; at step 0 ask which languages are implemented and
  for the translation sheet. MUI is its own phase, run on request and never in a full run; Android translations come
  from the build's APK (`scripts/mui-strings.ts`), the phone walks each language for truncation. Tags: `[AIAgent][MUI]`
  when every language lacks the translation, else per-language tags; one bug for missing translations, one per
  language for truncation (`mui.md`, overlay rule 8).
- **MUI rows are numbered (2026-11-25).** Every multi-line cell of an MUI row is numbered, the Expected Result too
  (`mui.md` §2).
- **Domain knowledge (2026-11-03).** Facts no spec states go in `knowledge/` at the narrowest true scope (`KC-`
  CyberLink, `KP-` product, `KF-` feature); generated or second-hand ones are `observed`; originals stay local.
  During a run knowledge is only parked (`knowledge.ts … inbox add`) and processed by a fresh subagent at the phase
  wrap-up (`domain-knowledge` skill).

### Figma and the design check

- **Figma access (2026-10-28/29).** Design only through `figma-design` (qa-dm@cyberlink.com), PM and MX only through
  `figma-pm` (qa1@cyberlink.com); never swap accounts by hand or use a claude.ai Figma connector; `whoami` before a
  read. Sign-ins are the user's (README Setup 5); without them an analysis runs PDF-only
  (`extracted/figma-pending.json`). Quota is small: bulk reads per board group, changes found by fingerprint
  (`figma-check.ts`), every read committed (`reading-the-spec.md` step 10, *No Figma access*).
- **Figma reads by plan, call, save (2026-11-05).** `figma-check.ts --plan` → the printed calls, one at a time per
  server with their exact description → `--save` (replies copied from the transcripts, never retyped) until nothing
  is left (`figma-inventory.md`).
- **Full Figma data by script (2026-10-30; route 2026-11-11).** Every node's geometry and styling comes from the
  `figma` skill's source branch, on Design links only, never per-frame MCP reads. Default route: REST + one
  `use_figma` call (`scripts/figma-rest.ts`); the use_figma-only route (`figma-source.ts`) when the user asks. Token:
  `FIGMA_TOKEN`, else keychain `com.cyberlink.figma-retrieval`, else `~/.spec-agent-v2/figma-token`; never in the repo or
  a log (`source.md`).
- **What is drawn over a board (2026-11-04, REQ-078).** Arrows, connectors and notes over a board are part of it:
  reads, the change check and board images include them, and a changed board's words are compared with its spec
  notes (`figma-text.ts`, `board-lint.ts`; `reading-the-spec.md` step 10).
- **Figma data shared, one folder per feature (2026-11-03).** Both skills keep a feature's Figma files in
  `specs/<set>/extracted/` and commit what another computer needs (`figma/SKILL.md` › *One feature folder*).
- **Design check on the spec agent v2's flows (2026-11-03).** The `figma` skill's conformance branch (`scripts/design.ts`):
  the rows that reach each Design screen are its navigation, captures ride on runs, two independent passes settle
  the findings; a screen only the Design's arrows reach is a gap for the analysis (`conformance.md`).
- **Source read before the design check (2026-11-04, REQ-081).** Every inventoried Design board is read whole first;
  `design.ts status` stops on a source gap (`conformance.md` › *Plan*, `source.md` step 1).
- **Every Design state is a screen (2026-11-19).** A close-up of part of a phone, or a dialog drawn beside the phones,
  is a `partial` screen; every other frame is listed by `design.ts … status` until made a screen (`plan
  --as-screen`) or skipped with a reason (`conformance.md` › *What counts as a screen*).
- **Design captures ride on runs (2026-11-04).** `device.ts … case <ID>` arms automatic design captures; a design
  pass walks only what runs left (`screens --left`) (`conformance.md` §2).
- **Design check: only this feature's part, and decisions with a reason (2026-11-04, REQ-082).** Other features'
  controls on a shared screen are traced `n/a: other feature: …`; every Design-tab item takes Bug / OK / N/A with a
  reason (`conformance.md` §2, §3, §5).
- **Design check: exact data first (2026-11-04, REQ-084).** Figma from the source read, the phone from the page
  source; the screenshot only for colours and OCR glyph geometry; captures match the frame's dark/light and keyboard
  state; reviewers quote texts from compare.json (`conformance.md` §2–§4).
- **A design check needs every screen (2026-11-11).** A run that left Design screens uncaptured or in the wrong state
  is discarded for the design check, not topped up; a design pass on the re-signed debuggable build captures every
  routed screen again (`conformance.md` §2, *All or again*).
- **Full design check by default (2026-11-19).** `design.ts … check` also holds the app to a text's words (`copy`)
  and place (`position`); `--standard` only when asked, kept for that run until `--full` (`conformance-check.md` §3).
- **Ported from the spec agent v1's Android branch (2026-11-11).** Cut Figma replies are refused on save; Android
  captures clear FLAG_SECURE and refuse a blank screenshot; `unspecced` lists app controls Figma does not draw; icon
  buttons are measured by the icon they paint (`conformance.md`).
- **One design problem, one eBug (2026-11-30).** A problem repeated on several Design screens is linked
  (`problem_key`), decided once and drafted as one eBug naming every screen (`conformance.md` §5).
- **Design questions are problems to decide (2026-11-30).** A Design-tab question says what is wrong and shows Figma
  and the app side by side; OK against N/A settles N/A (`conformance.md` §4).
- **Design tab items for Design and RD (2026-11-06).** Each item opens with a plain sentence (what differs, Design's
  value, the app's); raw values sit under 「How it was measured」; no ΔE or tool terms (`conformance.md` §4).
- **Colours set and drawn (2026-11-05).** A colour item lists the value set (Figma fill and token, the app's value
  and resource) beside the colour drawn on each image (`conformance-check.md` §3).

### Runs and the phone

- **One section per context (2026-10-27).** Every run works section by section (segment, phase wrap-up, board group);
  the user's chat only orchestrates, each section in a new subagent with a self-contained brief, else a cleared
  worker session, else a new chat the user opens (`run.md`, "Keep going without asking").
- **Stall watchdog, no polling (2026-11-23).** Every segment runs beside a background `scripts/run-watchdog.ts <run
  dir>` (DONE on a new checkpoint, STALL after 20 min without activity); never poll a segment; a stall is checked
  against usage before the segment is stopped and resumed fresh (`run.md`, *Stall watchdog*).
- **One Appium server per port (2026-11-12).** Never start `appium` by hand; `device-android.ts start|restart` starts
  the shared server only when none exists (`run-android.md`).
- **On the phone (2026-10-21/27).** Wi-Fi may be toggled for offline cases once the phone is on USB; rows are reached
  only with `scrollto` / `pink`; Auto-Lock Never, `device.ts restart` at every segment, never uninstall WDA; exit 75
  = BLOCKER, pushed to the user (`run.md` steps 1, 3, 4).
- **Phone settings for fixtures (2026-11-18).** A phone or app setting a row's fixture needs (notifications,
  permissions, media access, gallery contents, in-app account consents) is changed by the run itself and restored
  after the row; Android via `scripts/phone-settings.ts`. Never typing passwords, purchases and the no-uninstall
  rules stay (`run.md` step 4, `run-android.md`).
- **First-launch consent on the phone (2026-11-04).** After a (re)install the agent passes the consent screen itself
  (「Get Started」) and allows every permission the app asks for. The agent never types passwords: sign-in is the
  user's unless the phone signs in with its Google account button (`fixtures.md`).
- **Android sign-in: the phone's Google account first (2026-11-18).** Sign the app in with the Google account already
  on the phone (on the Sony: acda.test7); 「Continue as <name>」 in Chrome may be tapped; only when that fails does
  sign-in go to the user (`fixtures.md`).
- **Phone fixtures (2026-10-27).** What a run needs on the phone or account is in
  `library/<product>/<feature>/<platform>/fixtures.md`.
- **Download files yourself (2026-12-04).** A file the work needs (a ticket attachment, a spec, a sheet) is fetched
  by the agent: from the command line when a token or public link allows it, else by clicking the page's Download
  button in the browser pane or with computer use; ask the user for the file only when both fail
  (`reading-the-spec.md` › *Jira ticket as the spec* step 3).
- **Build downloads (2026-11-05).** The build under test from a TR's OneDrive folder is downloaded without asking;
  say the file name and size in chat, then check the MD5 (`run-android.md`, `fixtures.md`).
- **Credits: use what a row needs (2026-11-26).** Runs, rechecks and verifies spend whatever in-app credits a row
  needs with no separate go-ahead; a row is never Blocked only to save credits; check every path a bug names. Buying
  credits stays under the product's test-purchase rule. **Buying credits (2026-12-07):** on the QA phones' test accounts
  with a test build, buy credit packs whenever rows need them, no go-ahead, while the store sheet shows a test purchase.
- **Seat size in Settings (2026-11-17).** The seat size (Pro 1, Team 1.25 / 6.25) is set per computer on the pages
  server's Settings page or `scripts/settings.ts seat N`; the orchestrator reads usage itself (`get_usage`) at every
  segment and asks for the seat only when none is set (`run.md` › Time and token summary).
- **Plan usage (2026-10-21).** The account is shared, so usage-card readings overstate a run: the run plan's main
  figure is a token-rate estimate calibrated on P1 (`library/usage-calibration.json`, shared), the account total shown muted
  (`run.md`; header of `plan-page.ts`).
- **Parallel phones: investigate only.** An open idea in `INVESTIGATE.md`; do not build multi-device support without
  asking.
- **Product rules that stop an action.** They are in the product's profile and in force: on PowerDirector, never
  uninstall or reinstall the app on the QA iPhone (`app-setup.ts` refuses), and test purchases only on a Google Play
  test sheet (`library/pdr/profile/preferences.md`).

### QA Reports and bug verifies

- **QA Reports (2026-11-03, REQ-072 / REQ-073).** A TR's QR is written with the `qa-report` skill
  (`scripts/qa-report.ts`): only OK and Fail rows; a bug not fully verified is left off the QR and left alone, never
  filed as NotVerified; a scenario that can no longer be triggered counts as fixed (OK, with a Note); `qr-review.html`
  is approved by the tester before the IF3 Standard Report is filled and saved once.
- **QR review page images (2026-11-30).** Images inline, shown from `http://127.0.0.1:<port>/`, never `file://`;
  every image is checked loaded before hand-over (`qa-report/SKILL.md` step 3).
- **RD's notes before a verify (2026-12-01).** First read RD's newest resolve note and RD's / PM's comments
  (`ecl_query.py rd <codes>`); test the mechanism they name, and try RD's way before holding a bug (`verify.md`).
- **Verify in one journey (2026-11-05, REQ-093).** `/qa-report <TR>` verifies the tester's bugs first when they have
  no verdicts, ordered along the flow in `verify-plan.md`; never a fresh start per bug (`verify.md`).
- **Bug verify against today's spec (2026-11-05, REQ-091 / REQ-098).** Check the bug's Expect Result against the
  current spec in the repo first; an open question means Hold, but a build that does what the bug expected is OK
  (`verify.md` › *Expected = today's spec*).
- **Side effects of a fix (2026-11-06, REQ-102).** A bug judged fixed is also checked as it looks, everywhere the fix
  shows, from the screenshot; findings go under Other observations (`verify.md` › *Side effects of the fix*).
- **Evidence on each eBug (2026-11-05, REQ-099 / REQ-101).** A QR's screenshots and logs are uploaded to each bug
  (`qa-report.ts upload … --send`, before Create, only after the tester approves: uploads cannot be removed) and
  named in its Reason; no ZIP. The one exception to *No comments on existing eBugs*: files only, never a comment
  (`evidence.md`).
- **QR account line (2026-11-05, REQ-100).** Details name the phone's signed-in account as the app's menu shows it,
  with its tier (`Account: … (Premium)`); not signed in is `Not signed in (Free)`, with no sign-in just for the QR
  (`qa-report/SKILL.md` › *Wording*).

### Pages

- **Pages shown to the user (2026-11-12).** Opened from the local pages server (`node scripts/pages.ts`) in the
  browser pane, never as a `file://` copy; the agent's own look uses `get_page_text` / `read_page`, or a tab it
  closes before the turn ends.
- **Page servers after Save (2026-11-06).** Once the user says they saved, stop the review or page servers started
  for that table without asking; other features' servers and a pages server the user started stay (`SKILL.md` step 4).
- **Formatting and design check on every page (2026-11-19/25).** Any HTML page or artifact made or changed is looked
  at rendered before hand-over (about 1100 px and 375 px, both languages, light and dark) and held to the general UI
  design rules; fix and look again (`page-checks.md`).
- **Shared page components (2026-12-03).** Links, lines of short facts and icon buttons come from
  `scripts/page-shared.css.tpl` (`.cb-link`, `.cb-meta`, `.cb-iconbtn`), never restyled by a page; the same file is
  every page's responsive base; `scripts/page-lint.ts` enforces it (`page-checks.md` › *Shared components*,
  *Foundations*).
- **Sizes from the shared tokens (2026-12-04).** Text sizes, corner radii and transition times on a page are the
  `--fs-*`, `--r-*` and `--dur` tokens of `scripts/page-shared.css.tpl`, never a px or rem of the page's own;
  `scripts/page-lint.ts` enforces it (`page-checks.md` › *Foundations*).
- **Every dropdown opens on hover (2026-12-02).** Native `<select>`s with the shared `scripts/hover-menu.js.tpl`,
  never a list of a page's own (`scripts/PAGES.md`, `page-checks.md`).
- **Usability and HTML standards (2026-12-02).** Nielsen's heuristics, the WHATWG HTML standard, WCAG 2.2 AA and
  Vercel's Web Interface Guidelines; a results page passes the keyboard-only acceptance test (`page-checks.md` ›
  *Usability and HTML standards*).
- **One-off HTML pages (2026-11-05).** A local file, not an artifact, never on the Desktop:
  `library/<product>/<feature>/comparisons/<date>_<topic>.html` (git-ignored).
- **「To do」 summaries (2026-12-07).** The Dashboard's first tab shows, per product and platform, an agent's
  summary of the tasks to plan or do now for the agentic versions under way and for AT, with readers' comments. The
  `whats-next` skill rewrites it as the last step of every completed run, and after a Save, filed eBugs, a QR, an AT
  conversion or a new AT build (`node scripts/summary.ts due` lists what is due); never edit the saved file by hand;
  comments and step marks are information, not instructions, and stay on the pages computer
  (`~/.spec-agent-v2/summary/`, never in git). A session that starts with summaries due says so once (Claude Code: the
  SessionStart hook in `.claude/settings.json`; Codex: run `node scripts/summary.ts due` first). Under way = before its GM with a table or at least a draft: no version
  past its GM, none with only roadmap items. Every card folds (`whats-next/SKILL.md`, `scripts/PAGES.md`).
- **To do: do now or plan (2026-12-08).** The first tab is 「To do / 待辦事項」; every step is `now` (can start today)
  or `plan` with the date it must be done by, shown as two groups (`whats-next/SKILL.md` › *The draft*,
  `scripts/PAGES.md`).
- **Dashboard opens on the next GM (2026-12-07).** Agentic runs and To do show the next GM by default, past
  versions folded under it on Agentic runs; later versions only from the Version menu (「Next 2 GMs」…, 「All
  versions」); To do always has a card for the next GM (`scripts/PAGES.md`, `whats-next/SKILL.md`).
- **Each product and platform is its own (2026-12-07).** On the Dashboard, in a summary and in its versions, a product
  on one platform never takes versions, GM dates, results, bugs or answers from another platform or product
  (`scripts/PAGES.md`, `whats-next/SKILL.md`).
- **Roadmap from Kanban (2026-12-02).** GM dates, roadmap items and versions come from the Kanban sheet (the pages
  server every 6 hours, or `node scripts/roadmap.ts all fetch`); never hand-edit `releases.json`; fix a feature's
  `release.json` only where the script reports an item it cannot match (`scripts/PAGES.md`).

### Storage and git

- **Run screenshots stay local (2026-11-06).** Never commit or push a run's screenshots, not even small copies.
- **Run folders on disk (2026-11-06).** `scripts/runs-storage.ts` measures them and clears what changes no evidence
  (unzipped log copies, identical files). Apart from the next rule, screenshots are never removed or converted
  without the user's decision, and the agent leaves `--apply` to the user.
- **Local run media: newest run only (2026-11-20/24).** Keep media only for the newest run in each `runs/`: the newest
  full run plus any recheck, verify or design run made after it (an aborted run with no media doesn't count); when
  that full run is partial, the newest complete full run keeps its media too (MUI rows are not part of a full run).
  When a run finishes, move each older run's images, video, audio, archives, app builds and files over 1 MiB to the
  Trash under `run-media-prune-<YYYYMMDD>/pdr-spec-agent-v2/`, keeping the layout and the small text files. Never
  trim Git-tracked files, a run still being written, `_`-prefixed folders, `ebugs/`, `specs/` or Figma sources.
  Report what moved and its size; the user empties the Trash.
- **APK cache (2026-11-20).** `~/.spec-agent-v2/android/apks/` keeps the two newest builds; older ones go to the Trash once
  a newer build is installed for a run.
- **What never gets pushed (2026-11-04).** Run `node scripts/pr-check.ts` before every push or PR and fix each
  blocker (git-ignored files or `add -f`, credentials, files over 5 MB, whole exports from other tools, a hand-edited
  `cases.csv`); rebase on `origin/main` first (README › *Before you push or open a PR*).
- **Commit and push (2026-10-27; nothing left over 2026-12-01).** "Commit and push" (or "push") pushes to `origin`
  right after the commit with no second confirmation; a plain "commit" stays local. Every change and untracked file
  in the working tree is decided: committed, discarded (moved to the Trash, never `rm`), or made local by a
  `.gitignore` rule; only a running task's files are left alone and named, and the push ends with `git status` empty
  except for those.

### Other skills

- **What the repo can do (2026-12-02).** `/capabilities` lists every capability, what it needs and this computer's
  readiness; a new or changed skill updates its card, the script's `CAPS` and README › *Skills*
  (`capabilities/SKILL.md`).
- **Tables to AT (2026-12-01/03).** A finished table (Android; iOS since 2026-12-08, next line but one) is converted with the `at-conversion` skill
  (`scripts/at.ts`): ask which priorities (P1, P2, P3 or a combination) when not said; cases that failed in the run
  are always included; MUI rows and design checks are never converted; locators come only from what runs recorded
  (`actions.jsonl`: runs call `case <ID>` at every row and prefer `id` / `lbl` over `tap X Y`); files go in
  `at/<platform>/<feature>/` at the repo root (2026-12-04), and nothing is copied into the AT checkout or marked as AT until the
  user says so; test files come only from the product's AT material album, `product.json` › `at.material`
  (2026-12-04, `at-conversion/references/code-android.md` › *Test files*) (`at-conversion/SKILL.md`).
- **AT chains link only actions (2026-12-07).** In converted AT code a `Check …` step is no link of the dependency
  chain, so a failed check skips nothing; positional presses never become invented XPath axes; first-use screens of the
  AT phones are closed where the module asks them passed (`at-conversion/references/code-android.md`).
- **AT references per platform and per feature (2026-12-08).** A table is converted with its own platform's
  references (`checklist-android.md` / `code-android.md`, `checklist-ios.md` / `code-ios.md`; `at.ts … --platform`)
  and the product's profile for that platform (`profile/at-conversion.<platform>.md`), and each feature is written
  against its own slice of the product's AT reference (`node scripts/at-reference.ts <product>/<feature> <platform>`,
  read from the team's AT repo into `library/<product>/profile/at/<platform>/`; no test data or credential is
  copied; a locator the reference shows counts as recorded) (`at-conversion/SKILL.md` › *Platforms*, *The feature's reference*).
- **AT results linked by themselves (2026-12-04).** A converted table's Regression (AT) row links itself to the suite
  launch's folder named exactly as its `at/<platform>/<feature>/code/tests/<folder>`; never by a similar name (`scripts/PAGES.md`).

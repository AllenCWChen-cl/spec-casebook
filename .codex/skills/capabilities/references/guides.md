# Guides: when to pick each capability, how to set it up, how to use it

One section per capability, under the id `node scripts/capabilities.ts` prints. Each has three parts:

- **Pick it when**: the goal it fits, and the neighbour to use instead when the goal is a little different.
- **Set up once**: what this computer needs before the first use. `node scripts/capabilities.ts <id>` says what is
  still missing here; the numbered README sections (README › Setup 1–7) hold the long form of every step.
- **Use**: what to say, what happens, what you decide, and where the result is.

Read the section for the capability the person chose, not the whole file. Phone set-up is per platform:
`guides-android.md` and `guides-ios.md`; read only the one for the phone in question. Every account, connector and
token (how to get, keep, test and renew it) is in `guides-accounts.md`: read the section a *Set up once* names.

Use the requirements for the chosen ID. For `qr`, `design` and `mui`, select the phone with
`node scripts/capabilities.ts <id> --platform ios` or `--platform android`. With no selection, check
each platform separately. A configured server in the repo still needs to be available in the active agent.
The usual setup for a full checkout is below. Local reports, estimates and dry runs can use Node alone
when their section says so.

1. Node 22.18 or newer, Git and Python 3.
2. In the repo folder: `npm install`, then `python3 -m venv .venv` and `.venv/bin/pip install -r requirements.txt`
   (Windows: `py -3 -m venv .venv`, `.venv\Scripts\pip install -r requirements.txt`).
3. `node scripts/capabilities.ts` to see what is ready.

Steps 1 and 2 in one go, once Node runs: `node scripts/install.ts base --apply` (the `install` skill; `install`
below). For one capability's software: `node scripts/install.ts <its id> --apply`.

## table: a test-case table from a spec (`spec-agent-v2`)

- **Pick it when** you have a spec (PM, Design or MX files, a Figma link, a Jira ticket link) and want test cases, or
  a newer spec for a feature that already has a table, or want to reuse an approved table, answer its open
  questions, or add a check to it.
  - A fact that no spec states (a term, a debug menu, a PM decision) → `knowledge`.
  - "Does the app look like the Design?" → `design`, not a table.
  - A rule for every feature or every product → `rules`.
- **Set up once**: the base set-up. Optional, each widens what is read:
  - Figma: two Figma servers are in the repo's `.mcp.json`, one per account. Approve both in the agent and sign each
    in once (README › Setup 5 names the account for each; ask the agent to "sign in the Figma servers"). Without
    them the analysis runs from the PDFs and catches up later.
  - Jira: the `atlassian` server, signed in with your own account (README › Setup 5b). Without it, paste the
    ticket's text and links.
  - A new PDF set is read on a Mac (`xcode-select --install` for the text recognition); other computers pull the
    committed text.
- **Use**:
  1. Say "Make the test cases for <feature> from these spec files" and attach the files or provide a link.
     Only a new feature without a platform scope defaults to both tables of the pair. A ticket follows its
     project's platform. An update or ruling applies only to the platform it came from.
  2. The agent reads the spec, writes the requirements, builds a draft and checks it. A large PDF takes up to an
     hour and runs in the background.
  3. On Cases, edit, keep or delete rows. **Save answers** records replies separately. **Add case** records
     a note when you save the table. The agent reviews that note for the next draft. Press **Save as approved
     table** to approve the rows. A new draft advances the version. Saving that same draft again keeps it.
     For conflicts, see [troubleshooting](troubleshooting.md).
  4. The approved table is `library/<product>/<feature>/<platform>/cases.csv`, with a Chinese reading copy.
  - Later: "Here's the newest PM spec" updates it; "Q-12: use the newer one" answers a question; "Add a check for
    …" adds rows. Each request is kept in the feature's request ledger.
  - `node scripts/status.ts` lists every table and open draft; `node scripts/export.ts <product>/<feature>
    <platform>` writes Excel and HTML copies.

## jira: inspect a Jira or Kanban ticket

- **Pick it when** you want scope, status, decisions or spec links. Pick `table` to start drafting cases.
- **Set up once** with your Atlassian account (see `guides-accounts.md` under Atlassian). A pasted description
  and links also work for a summary. Identify any fields you could not see.
- **Use** "Summarize this ticket and its spec links" with the key or URL. Follow the ticket read in
  `spec-agent-v2/references/reading-the-spec.md`. Read all fields and relevant comments. After the lookup,
  `node scripts/jira-ticket.ts <KEY>` summarizes the saved reply locally. It makes no Jira request.
  Report the platform, status, scope and links by role. Flag unknown roles and unread attachments.
  Stop at the summary. Leave the ticket, drafts and tables unchanged.

## figma-changes: compare boards and wording with the last read

- **Pick it when** a feature already has a Figma inventory and you want to see what changed. Use `figma-data`
  for full Design data or `table` for a first analysis or a table update.
- **Set up once** with the saved spec set and Figma access (see `guides-accounts.md`). Verify the account for
  each file. Design uses `figma-design`, PM and MX use `figma-pm`.
- **Use** "What changed in Figma for <feature> on <platform>?" Follow the Figma check in `spec-agent-v2` step 0.
  Run `node scripts/figma-check.ts <product>/<feature>`, make its printed read calls, then run the same
  command with `--save` and again with `--compare`. A first baseline cannot reveal earlier changes.
  Report new, removed and changed boards and any missed arrows. For wording, re-read the affected groups
  with the printed plan and run `node scripts/figma-text.ts <product>/<feature>` to find changed lines
  and linked requirements. Both comparisons use exit 10 for changes. The check saves inventory data
  and comparisons in the spec set. Leave the table alone and reserve `--accept` for an approved update.

## pm-questions: Knowledge Center dry run and PM decisions

- **Pick it when** you want to see the questions PM would receive before anyone contacts the team. A missing
  product rule gets a PM decision. A behavior already specified gets a test. Keep reproducible defects in the
  eBug workflow.
- **Set up once** with Node 22.18 or newer and the local library. No network, installer, token or client settings
  are needed for a dry run. The readiness card only checks that local step. Sending an approved question needs your
  Knowledge Center account and token (`guides-accounts.md` › *Knowledge Center*).
- **Use** `node scripts/kc-pm.ts --dry-run` across the library. It uses the latest open draft for each platform
  when available. For one approved table, use `node scripts/kc-pm.ts <product>/<feature> <platform> --dry-run`.
  Insert `--draft <id>` before the final flag for a named draft.
  - Show the project, platform, question ID and proposed `ask_question` text. Keep missing confirmation fields
    visibly pending. The PM inbox uses `assignedFunction` set to `pm`.
  - Treat `review` as local material. Check legacy wording, decisions already in the source, duplicates, open
    eBug drafts, missing evidence and non-PM issues. Report proposed rewrites separately from `previews`.
    Preserve platform boundaries. When the Dashboard count differs, explain any draft changes.
  - Do not call KC, change tags or save answers or receipts during a dry run. For a subsequent request to
    send a specific question, follow `spec-agent-v2/references/pm-questions.md`.

## run-android, run-ios: run a table on a phone (`spec-agent-v2`, run)

- **Pick it when** a table is approved and you want it executed on a build, case by case, with screenshots and logs.
  - Only the questions an earlier run could not reach → say "check the open questions" (a recheck: a small run of
    only those rows).
  - Only translations and truncation → `mui`.
  - Only whether screens match the Design → `design` (it reuses a run's captures when there is one).
  - A list of bugs on a TR to verify → `qr`, not a run of the table.
- **Set up once**: the base set-up, then the phone: `guides-android.md` or `guides-ios.md`. What one feature needs on
  the phone (build, account, photos, settings) is in `library/<product>/<feature>/<platform>/fixtures.md`.
- **Use**:
  1. Connect the phone and say "Run the <feature> <platform> table on the phone." Give the build or its TR (the
     build is downloaded from the TR's folder).
  2. The agent plans phases and segments, tells you what the run cannot meet (recorded Blocked up front), and starts.
     Each segment runs in a fresh agent; the chat you talk to only orchestrates and does not ask between segments.
  3. Watch it on the **Progress** page (every case, checkpoint, time and usage). A full run takes hours.
  4. You are asked only for what is yours: a sign-in that needs a password, and anything the run marks BLOCKER.
  5. "Continue the run" resumes from the last checkpoint after a stop.
  6. The result is the run folder (`results.csv`, screenshots, logs, `report.md`) and the **Results** page. The To do
     summary refreshes by itself.
  - For remaining app credits use `credits`. For routes from previous runs use `replay`. For time and tokens
    use `run-analysis`. A finished run can also lead to `ebugs`, `at` or `run-comparison`.

## mui-strings: check Android translations offline

- **Pick it when** you have an Android build and only need its translated strings. Pick `mui` for on-screen
  truncation or an iPhone language walk.
- **Set up once** with Node and the Android build tools in `guides-android.md`. Use the feature or product
  language list. This route needs no phone, Appium, sign-in or credits.
- **Use** "Check the translations in this Android build offline." Follow the command in `guides-android.md`.
  Review the flags in `mui-strings.md` and the actual strings in `mui-strings.json` in the chosen output folder.
  A flag needs review before it becomes a defect. Only the selected feature's resources are covered.

## mui: translations and truncation per language (`spec-agent-v2`, MUI)

- **Pick it when** the table has an MUI section and you want the wording and the truncation checked per language.
  It never runs as part of a full run; ask for it.
- **Set up once**: as a run on that platform. Bring the list of implemented languages and the translation sheet;
  without the sheet the run lists the translations it doubts for you to judge.
- **Use**: say "Run the MUI phase for <feature> on <platform>." The phone walks each language. Translation problems
  go to the documentation owner, truncation and layout to RD, through `ebugs`.

## ebugs: draft and file eBugs (`ebug-draft-generator`, then `ebug-tr-filer`)

- **Pick it when** a run (or a list of verified findings) has failures to raise as tickets.
  - Draft only, for you to paste or review → `ebug-draft-generator` alone ("Draft the eBugs for the last run").
  - Create the real tickets on a TR → `ebug-tr-filer`, after the review ("file them").
  - Checking whether bugs that were already filed are fixed → `qr`.
  - A finding that was not verified on the TR's build is never filed: run or recheck it first.
- **Set up once**: the base set-up, and your personal eCL API token saved in `~/.ecl_token` (`guides-accounts.md` ›
  *eCL API token*). The agent never prints it. Filing on an old-ASP TR also needs eCL signed in in the browser pane.
- **Use**:
  1. "Draft the eBugs for the last run." Failures that share one defect become one entry.
  2. The batch is searched against existing tickets and format-checked, then shown on a review page.
  3. On the review page you decide, per entry: file or not, severity, owner, TR. Nothing is filed before this.
  4. "File them." Each ticket is created, its screenshots attached, and read back.
  5. The batch folder under `<platform>/ebugs/` keeps the drafts, the review page and the filed bug codes.
  - Existing tickets are never commented on, reopened or rejected.

## qr: verify a TR's bugs and file the QA Report (`qa-report`)

- **Pick it when** a Testing Request lists bugs to verify on its build and needs a QA Report.
  - New failures found on the way are raised through `ebugs`, not written into the report as new tickets.
  - Running a feature's whole table on that build → `run-android` / `run-ios`.
- **Set up once**: the eCL token (as `ebugs`), the phone for the TR's platform (`guides-android.md` or
  `guides-ios.md`), and eCL signed in in the browser pane for the report's form (`guides-accounts.md` › *Sign-ins in
  the browser pane*).
- **Use**:
  1. "/qa-report <TR code>". Say which phone if several are connected.
  2. The agent reads RD's notes and checks the bugs in scope on the TR's build in one ordered journey.
     By default those are the tester's own bugs. Check the request and product profile for exceptions.
  3. Review the evidence and approve the exact revision. Incomplete checks stay on Hold in the draft.
  4. Only approved OK and Fail rows receive uploads and enter the filed report. Hold stays unverified.
     The agent submits once, checks the saved report and records the receipt. See [QA Report](../../qa-report/SKILL.md).

## run-analysis: usage, time and results by case or segment

- **Pick it when** you need one run's breakdown or a focused comparison. Use `run-comparison` to prepare
  a management report, or `credits` for in-app spending.
- **Set up once** with Node and the saved run folders. Use the results, activity log, token ledgers and any
  saved account readings. No device, sign-in or new run is needed.
- **Use** "Which cases took the most time and tokens?" Give the run and optional case or segment IDs.
  1. Read the saved report and `node scripts/run-log.ts <run dir> usage` for segment and run totals.
     Keep Claude's `tokens.jsonl` and Codex's `tokens-codex.jsonl` separate. Raw totals count cached input once
     and include reasoning within output. Identify the covered interval, including setup, review, retries,
     recovery and wrap-up when recorded. Flag gaps in older runs.
  2. Use `node scripts/run-compare.ts <run dir> [<second run dir>] --ledger --json`. Filter with
     `--segments a,d` or `--cases TC-001,TC-002`. For an individual case, use its ID alone and read the
     filtered totals. Use matching cases and the same usage source on both sides. Separate work after the last
     case. For a strictly read-only review, use saved evidence and leave ledger refreshes to the run workflow.
  3. Show elapsed wall time, active time, idle gaps, measured device time and waits where known. A wait can
     overlap active work. Show how much overlapped when recorded. Label time and tokens assigned by case
     boundaries as estimates. Mark unavailable counters explicitly.
  4. Keep measured tokens, weighted estimates and account-wide percentages distinct. Claude estimates use
     the fixed 6.25× Team seat calibration. Codex estimates use its own model rates when available.
     Weighted tokens alone establish neither a bill nor a plan percentage. Preserve each provider's starting
     readings and reset boundaries for the five-hour and weekly windows. Account-wide deltas include other
     work. Never add overlapping workers' percentages or assign a shared delta to a single test.
  5. For "Why so many tool calls?", use `node scripts/run-calls.ts <run dir>` with local Claude transcripts.
     Limit the window with `--since <ISO> --until <ISO>` where needed. Check per-case calls, repeated device
     starts, full-image reads and fixed waits. Potentially mergeable calls are an estimate. The script
     cannot reconstruct a missing transcript from a token ledger. See [run-calls.ts](../../../../scripts/run-calls.ts).

## replay: preview repeat runs and check known failures

- **Pick it when** you want to know which actions could be reused or which changes a skipped test might hide.
  To continue the current run from its checkpoint, use the phone run guide.
- **Set up once** with Node, the earlier results and recorded actions. A preview uses an initialized repeat run.
  These local checks need no phone or live eCL access.
- **Use** "Which routes can we replay and what might carrying failures forward miss?"
  1. `node scripts/replay.ts <run dir> --dry` lists eligible flows for unchanged cases that previously passed,
     exclusions and how many other cases have a route available. It executes no actions.
  2. `node scripts/replay.ts --backtest <product>/<feature> <platform>` checks whether later runs followed
     the same route. Only a run on the new build can verify the outcome. Judge fresh evidence for each case.
  3. `node scripts/carry-check.ts <product>/<feature> <platform> --cases` compares possible carry decisions
     with later results. Missing historical eBug statuses can overstate misses. During an authorized repeat
     run, follow `run.md` for live status and eligibility. Never carry failures into rechecks, verification,
     MUI runs or release candidates. A carried failure was not tested again.

## credits: estimate in-app spending

- **Pick it when** you need the balance required for remaining cases. Use `run-analysis` for AI plan usage.
- **Set up once** with Node and an initialized run folder. Use its results and the cost entries in the phases
  file named by `run-state.md`, when present.
- **Use** "How many credits do the remaining cases need?" Run `node scripts/credits.ts <run dir>` or add
  `--segment <id>`. Report the estimate, the required balance including the 25% margin, and how many rows
  used a default cost. Compare with a supplied balance in chat. Omit `--balance` for a preview because it
  records a check. Leave purchases and balance changes to a requested run under the product's rules.

## run-comparison: completed runs compared for managers (`spec-agent-v2`)

- **Pick it when** managers ask how two ways of testing, two agents or two runs compare in time, cost and findings.
  It reports; it changes no table and runs nothing on a phone.
- **Set up once**: the base set-up only.
- **Use**: "Compare the <first> and <second> runs for managers." Give plan fees and a testing budget if you want
  cost estimates. The result is a local bilingual HTML page under the feature's `comparisons/`; sharing it is a
  separate decision.

## design: the app against the Design, screen by screen (`figma`, conformance)

- **Pick it when** the question is whether the app looks like the Design: missing text, truncation, padding, gaps,
  font size, colours, icons, wording and placement.
  - What the feature should do → `table` and a run.
  - Only the Design file's data, no phone → `figma-data`.
- **Set up once**: the Figma sign-in for the Design account (README › Setup 5), the phone for the platform
  (`guides-android.md` or `guides-ios.md`), and optionally the Figma REST token, which reads the Design in fewer
  calls (same section).
- **Use**:
  1. "Does the <feature> <platform> app match the Design?" With a table, reuse routes and existing captures.
     Without one, provide a Design link including the page or section node, the platform and the build.
     Follow the `figma` skill for a standalone check. `node scripts/figma-source.ts <product>/<feature> init "<Design link>"`
     records the link or identifies the existing feature. Read the source, plan routes from its arrows and
     confirm the scope of shared screens. A standalone check needs no approved table and writes no test cases.
  2. `node scripts/design.ts <product>/<feature> <platform> status` always names the next step: plan, capture
     (automatic during a run; a design pass alone walks only what the runs left), check, review, settle.
  3. On the **Design** page you mark each item Bug, OK or N/A with a reason.
  4. Bugs are drafted through `ebugs`; on the next build, "recheck the design bugs".

## figma-data: the Design file's full data (`figma`, source)

- **Pick it when** someone needs exact Figma data: geometry, styling, text runs, components, variables, arrows, an
  image per screen. Design files only.
  - The list of controls and arrows a table is built from is read by `table` itself.
- **Set up once**: the Design account's Figma sign-in, and for the default route the REST token: a personal access
  token of the Design account with File content read-only, stored in the keychain (README › Setup 5 has the
  command). The `use_figma`-only route needs no token; ask for it.
- **Use**: "Pull everything from the Design Figma for <feature>" with the link. The files land in the feature's
  `specs/<set>/extracted/`; a later read touches only the boards that changed.

## at: a table to AT, and the AT reference (`at-conversion`, `at-reference.ts`, `regression.ts`)

- **Pick it when** a table has a finished run and you want automated tests from it, or want to know which AT tests
  already cover a feature, or want its AT results on the Dashboard.
  - Running the AT suite itself is done in the team's AT repo and Jenkins, not here.
- **Set up once**: the base set-up. For a product or platform new to AT, a checkout of the team's AT repo on this
  computer, read once into the product's AT reference ("Read this AT repo into the reference for <product>
  <platform>"; the agent never clones it without your word). To read AT results: copy
  `config/at-credentials.example.json` to `config/at-credentials.json` and fill in the Jenkins and ReportPortal
  credentials (`guides-accounts.md` › *Jenkins and ReportPortal*).
- **Use**:
  1. "Convert the <feature> <platform> table to AT, P1" (P1, P2, P3 or a mix; failed cases always go in).
  2. You get a checklist in the team's sheet format and pytest code in the AT repo's shape, in
     `at/<platform>/<product>/<feature>/`.
  3. You confirm the checklist (**Confirm AT** on the Dashboard, on the computer running the pages) and say when to
     export into the AT repo. Nothing is copied there before.

## knowledge: domain knowledge (`domain-knowledge`, `knowledge.ts`)

- **Pick it when** you want the agent to keep a fact no spec states (a term, a product-wide rule, a PM or RD
  decision, a debug menu, a quirk), or want to see what it knows.
  - How the agent should work ("from now on …") → `rules`.
  - A check to add to one feature's table → `table`.
- **Set up once**: the base set-up only.
- **Use**:
  - Add: "Remember that …" or hand over notes or a document. Each fact is filed at the right scope (every product,
    one product, one feature) with its platforms. Git excludes originals. Review [hub sharing](data-and-sharing.md).
  - See: "Show me the knowledge page" (Settings › Rules and knowledge), or "What do you know about <topic> on
    <product>?" From a terminal: `node scripts/knowledge.ts <product>/<feature> <platform> --ids`, `--grep <word>`,
    `inbox`.
  - Reading it before work and parking new facts during work happen by themselves; "Process the knowledge inbox"
    files what is parked.

## whats-next: the Dashboard's To do summary (`whats-next`)

- **Pick it when** you want the agent to update a stale To do summary. The server displays the last saved
  text alongside the current figures. For the triggering events see [automation](automation-and-schedules.md).
- **Set up once**: the base set-up only.
- **Use**: "Refresh the dashboard summary." A reader can also press 「Ask for an update」 on the page; the next
  session picks it up.

## crash: crash rates and known bugs (`crash-rate`)

- **Pick it when** you want a product's crash rate per version, its open eBugs, or the quality of released versions
  on the Dashboard's last tabs.
  - One feature's failures from a run → `ebugs`.
- **Set up once**: for crash rates, the company's analytics connector connected in the agent and your account on
  its user list (`guides-accounts.md` › *iDelphiva connector*); for known bugs, the eCL token (as `ebugs`).
- **Use**: "Update the crash rates of <product> <platform>." The eBug report and the eCL snapshot on CS issues
  refresh themselves weekly. **Compare releases** checks S1 CS eBugs and compares D+7 crash-free users with
  the prior reading, allowing a drop of up to 0.05 percentage points by default.

## cs: weekly customer-support reports (`cs-report`)

- **Pick it when** you have the support team's weekly report and want its issues under the versions they hit, or
  the customers' top concerns of a product.
  - Crash rates and open eBugs → `crash`. Filing what a report describes as a bug → `ebugs`.
- **Set up once**: the product's reports named in its `product.json` › `cs` (subject, platforms, unit); a mail
  connector helps only when your mailbox receives the report (`guides-accounts.md` › *Mail connector*).
- **Use** "Read this week's CS report for <product>." Git excludes the readings. A remote hub push can
  copy the saved CS readings and suggestion sheets to the hub. See [data and sharing](data-and-sharing.md).
  **CS summary** on **Compare releases** opens tickets by default. Select a count for review groups and any individual
  summaries. **Version / GM** opens linked issues and a separate CS eBug summary. **No version specified**
  lists unassigned concerns and cumulative feature requests.

## dashboard: the pages (`node scripts/pages.ts`)

- **Pick it when** you want to see anything: tables, a run's progress and results, coverage, the design check, AT,
  the To do summary, the rules and the knowledge.
  - The complete picture across everyone's computers is on the hub's pages → `hub`.
- **Set up once**: the base set-up. Optional: the eCL token and the AT credentials refresh eBug and AT figures.
- **Use**:
  - "Open the dashboard." The agent starts `node scripts/pages.ts` if needed and opens the printed address
    in the browser pane. The default is `http://127.0.0.1:4386/`. Other checkouts may use another port.
  - One table: `node scripts/pages.ts <product>/<feature> <platform>` prints its address; its tabs are Cases,
    Progress, Results, Coverage, Design and AT.
  - For a colleague on the network, `node scripts/pages.ts --lan` prints the address they open. A passcode
    is optional. Saving a review or marking AT requires the working host. Visitors can change their own
    browser's appearance, language, name and remembered views.
  - Stop: Ctrl+C in its terminal. The agent never stops a server you started.

## install: the software a computer lacks (`install`, `install.ts`)

- **Pick it when** a new computer is made ready for the repo, a capability shows a tool missing, or a script
  stopped because a program is not on the computer.
  - Only to see what is missing, changing nothing → `node scripts/capabilities.ts`.
  - An account, a token, a connector, a sign-in → `guides-accounts.md`. A phone's own settings → the phone guide.
- **Set up once**: Node 22.18 or newer (the script is run by it): macOS `brew install node`, Windows
  `winget install -e --id OpenJS.NodeJS.LTS`, then a new terminal. Homebrew on a Mac, winget on Windows.
- **Use**:
  - "/install", or "Install everything this computer needs": every part this OS can use.
  - "Install what <part> needs": only that part. Parts are the ids on this page (`hub`, `run-android`, `ebugs`,
    `dashboard` …), a skill's name, or `base`, `sync`, `android`, `ios`, `phones`, `pages`.
    `node scripts/install.ts --list` shows each part's tools.
  - A part that runs on either phone (`qr`, `design`, `mui`) gets both phones' tools on a Mac. For one phone only:
    `node scripts/install.ts qr --platform android` (or `--platform ios`).
  - By hand: `node scripts/install.ts [<part> …]` prints the plan and changes nothing; add `--apply` to install.
    Only missing tools are installed; nothing already there is upgraded or removed.
  - A licence is accepted only on your yes (`--accept-licenses`). A system permission prompt, a password and an
    Apple ID are yours. The result lists what is left for you to do by hand, and the accounts still missing.
  - What a new computer of another OS would get: `node scripts/install.ts <part> --os win32` (it never installs).

## hub: one computer with everyone's files and pages (`hub.ts`, `pages.ts --hub`)

- **Pick it when** several computers run tests and you want one Dashboard that has all of it, or want your run's
  files visible to others while it is going.
  - Showing your own computer's pages to one colleague for a moment → `dashboard` with `--lan`.
- **Set up once, on a computer that sends files**: nothing on a Mac. After `git pull`, pushes sign in with the repo's own key.
  `node scripts/capabilities.ts hub` says whether the hub answers from here (you must be on its network).
  - On Windows, once: `node scripts/install.ts hub --apply`. Windows has no rsync; this installs MSYS2 with rsync
    and the ssh that belongs to it. Nothing is added to PATH: `hub.ts` finds it there. Then
    `node scripts/hub.ts push <product> --dry-run` shows it signs in (nothing is sent).
- **Set up once, on the computer that is to be the hub**:
  1. `node scripts/hub.ts on`: marks it, writes `hub.json`, makes the hub's folder and installs the repo's key for
     sending files only.
  2. System Settings › General › Sharing › turn on **Remote Login**.
  3. Commit and push `hub.json` (and `hub-key/` if `node scripts/hub.ts key new` just made it).
  4. Start its pages: `node scripts/hub.ts serve`, or `node scripts/pages.ts --hub` for this checkout's pages and
     the hub's in one start. `node scripts/hub.ts autostart on` starts them at login.
  5. Give the hub's address to the people who open its pages (to ask them for a passcode: `node scripts/hub.ts on --passcode <code>`, and give them that).
- **Use**:
  - Send: `node scripts/hub.ts push [<product>[/<feature>]]` (`--dry-run` shows what would go). It also happens by
    itself during a run and while the pages are open.
  - Look: `node scripts/hub.ts` shows the hub, whether it answers and the last push; open the address it prints.
  - Save table edits on the working computer and then push. The hub accepts To do comments, step marks
    and update requests. Keep passcodes private. Older server output may include credentials.
- **The two keys** (which to pick, how to set each up):

  | | Repo key (the default) | Personal key |
  |---|---|---|
  | What it is | One key pair committed in `hub-key/`; every checkout has it | Your own computer's SSH key (`~/.ssh/id_ed25519`) |
  | What it can do on the hub | Send files into the hub folder's data. No shell, no reading back, no change to the hub's code | Everything the hub's account can: a full login |
  | Pick it when | You send files. That is everyone | You look after the hub from another computer (sign in, read its logs, restart its pages) |
  | Set up on your computer | Nothing: `git pull` | `ssh-keygen -t ed25519` if `~/.ssh/id_ed25519.pub` does not exist, then `ssh-copy-id <the account hub.json names>` and type the hub account's password once; or send the `.pub` file's one line to the hub's owner |
  | Set up on the hub | Nothing by hand: `hub.ts on` installs it, and a new one within 5 minutes of the pull that brings it. `node scripts/hub.ts key` shows it and installs it if missing | Done by `ssh-copy-id`; or the owner adds the line to `~/.ssh/authorized_keys` |
  | Check it | On the hub: `node scripts/hub.ts key`. Anywhere: `node scripts/hub.ts push --dry-run` | `ssh <the account hub.json names> true` returns without asking for a password |
  | Take it away | On the hub: `node scripts/hub.ts key new`, commit and push. Everyone's old key stops at the hub's next pull; they send again after `git pull` | The hub's owner deletes that computer's line from `~/.ssh/authorized_keys` |

  A push offers both: a personal key loaded in the computer's SSH agent is tried first, then the repo key, so a
  computer with a personal key keeps working and nobody has to choose. Give out a personal key only to someone who
  should be able to do anything on the hub; the hub account's password is never needed for sending.

## rules: standing rules, product profiles, adding a product

- **Pick it when** you want the agent to work differently from now on, for every product or for one, or want to
  see what it is told, or add a product.
  - A fact about the product, not a way of working → `knowledge`.
  - One feature's table only → say it as a request on that feature (`table`).
- **Set up once**: the base set-up only.
- **Use**:
  - "From now on, <rule>" (every product) or "For <product> only, <rule>". The agent writes it dated, in one line,
    in the right file, and the full rule in the skill that applies it.
  - See them: Settings › Rules and knowledge › Rules, or `node scripts/profile.ts <product> [<skill>]`.
  - "Add <product> as a product": its `library/<product>/product.json` and `profile/` folder, then its first feature.

## roadmap: release dates, entry points, skipped items (`roadmap.ts`, `entry-points.ts`, `skip.ts`)

- **Pick it when** the Dashboard's versions or roadmap items look stale, or an item will be tested by hand and
  should leave the To do list.
- **Set up once**: the base set-up only (the team's sheets are read from their public exports).
- **Use**: "Refresh the roadmap" (`node scripts/roadmap.ts all fetch`; the pages server also re-reads it every 6
  hours). "Skip <roadmap item> on <platform>: we test it by hand" marks it skipped; `--off` undoes it.

## upkeep: disk, checks before a push, keeping the skills

- **Pick it when** the disk is filling up, before a commit or push, or after changing a skill or a script.
- **Set up once**: the base set-up only.
- **Use**:
  - Disk: "How much disk do the runs use?" (`node scripts/runs-storage.ts`). The safe clean-ups run by themselves
    when a run finishes; older runs' media goes to the Trash, which you empty.
  - "Commit" stays local; "commit and push" pushes. The agent runs `node scripts/pr-check.ts` before every push.
  - After a script change: `npm run typecheck` and `npm test`. After a skill change under `.claude/skills/`:
    `node scripts/sync-skills.ts` and `node scripts/skill-lint.ts`.

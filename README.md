# Spec Casebook

A workspace for turning CyberLink product feature specs (PM, Design and MX files, usually huge Figma-export PDFs;
first used for **PowerDirector Mobile**, but any product with such specs fits) into a plain, reviewed **test-case table**: one row per check, each with an **Action** and an
**Expected Result**, like the SFT/BFT checklists. A person reviews the table in the browser and saves it; the saved
table becomes that feature's **correct answer** for one platform (iOS or Android).

The same workspace then runs the table on the real QA iPhone through Appium, records every case, and drafts and files
eBugs for the failures, always waiting for a person to sign off before anything reaches ECL.

Two things matter most: a **complete, thorough analysis** of the spec files, which finds every rule on its own, and
an **on-device run that doesn't drain tokens**. Completeness comes from refining how the spec is read and analyzed:
when a run, a reviewer or RD shows a missed rule, the analysis step that skipped it is fixed for every future spec.
The table is never built by covering another tool's cases; a comparison with the spec agent is a report made only on
request.

You drive it in plain language through an AI coding agent (Claude Code or Codex). The agent follows the skills in
this repository; the TypeScript scripts in `scripts/` do the mechanical parts (reading the spec, checking the table,
serving the review page, driving the phone, logging results).

The repository is self-contained: everything a table, a run or a filing needs is in it, and it needs no other
QA repository. It is deliberately simpler than the spec-contract runner: the output is one CSV per feature and platform that a tester
can read without the spec, not contract catalogs and claim files.

---

## Contents

- [How it fits together](#how-it-fits-together)
- [Key concepts](#key-concepts)
- [Rules that apply to every table and run](#rules-that-apply-to-every-table-and-run)
- [Setup](#setup)
- [Using the casebook](#using-the-casebook)
  - [Building or updating a table](#building-or-updating-a-table)
  - [Running a table on the phone](#running-a-table-on-the-phone)
  - [Filing eBugs](#filing-ebugs)
  - [Design check and full Figma data (figma skill)](#design-check-and-full-figma-data-figma-skill)
  - [Live pages](#live-pages)
- [Repository layout](#repository-layout)
  - [Inside a feature folder](#inside-a-feature-folder)
- [Features in this repository](#features-in-this-repository)
- [Skills](#skills)
- [Scripts](#scripts)
- [What is not committed](#what-is-not-committed)
- [Contributing](#contributing)
  - [Before you push or open a PR](#before-you-push-or-open-a-pr)
- [Further reading](#further-reading)

---

## How it fits together

```mermaid
flowchart LR
    A[Spec files<br/>PM / Design / MX PDFs] --> B[Fingerprint<br/>new · same · changed]
    B --> C[Read the spec<br/>render + OCR every board]
    C --> D[Coverage passes<br/>+ standing inputs]
    D --> E[Value check]
    E --> F[Draft table<br/>+ requirements + update plan]
    F --> G[Review page<br/>edit · keep · delete]
    G -->|Save| H[Approved table<br/>cases.csv vN]
    H --> I[On-device run<br/>phases · segments · logs]
    I --> J[eBug drafts<br/>+ review page]
    I --> P[Coverage page<br/>controls · arrows · tap proof]
    J -. after sign-off .-> K[Filed in ECL<br/>read back]
    I -. gaps and findings .-> D
```

| Stage | What happens | Main output |
| --- | --- | --- |
| **Fingerprint** | The spec files are hashed and compared with the approved table: `NEW`, `SAME` (offer to reuse it) or `CHANGED` (update plan). | JSON on screen |
| **Read the spec** | Each spec set is copied into the feature's library. Every board of the Figma PDF is rendered to tiles and OCR'd (English, Traditional Chinese, Japanese), then read board by board. The Design Figma file is also read directly: every screen, dialog, tappable control and flow arrow, reviewed on sheets before use. | `specs/<date>/extracted/`, `inventory.json` |
| **Coverage passes** | Eleven passes find what a board-by-board reading skips: flow arrows, states of every generation job, field rules, numbers, persistence, MX flows, PM-only features, exits × stages, hidden clauses, variants, and every control (each one pressed by a row, every input dismissed). | `requirements.md` sections, `control-trace.json` |
| **Standing inputs** | Re-applied on every draft: the request ledger, open and resolved eBugs, RD build notes on the Testing Request, the template roster and earlier run findings. | `requests.md`, regression rows |
| **Value check** | Merges duplicates, drops checks with no expected result or nothing visible in the app, retires passed one-build checks, parks rows that need an unavailable fixture. | `update-plan.md` → "Not added" |
| **Review** | A local page shows every row with its change against the approved table. You edit, keep or delete rows and save. | `cases.csv`, `history/vN.csv` |
| **Run** | The table runs in phases and segments on the QA iPhone; every case is recorded with evidence, app logs and credit-ledger reads. | `runs/<date>-<phase>/` |
| **eBugs** | Failed cases become eBug drafts, deduplicated against ECL, shown on a review page, and filed only after your sign-off. | `ebugs/<date>/` |
| **Coverage** | The Figma boards with every control and flow arrow marked pressed, blocked, planned or excluded, with the tap screenshots as proof. | `coverage.html` (live page) |

## Key concepts

| Term | Meaning |
| --- | --- |
| **Product / feature / platform** | A feature ID is `<product>/<feature>`, both kebab-case (`pdr/ai-mini-drama`: PowerDirector's AI Mini Drama), plus a platform (`ios`, `android`). Each feature × platform has its own table, reviewed and approved separately. Every script takes the full ID. |
| **Spec set** | The group of spec files received together, stored as `library/<product>/<feature>/specs/<date>/` with names, sizes and SHA-256 in `spec-set.json`. The same files again reuse the folder. |
| **Board** | One titled frame group on a Figma-export page (Main flow, Error Handling, each dated update board). Boards are listed in `boards.json` and read one at a time. |
| **Requirement** | One testable statement from the spec, `R-001`, with its source tag (`[PM:<board>]`, `[DS:<board>]`, `[MX:<board>]`, a flow-arrow node, a ledger entry or a build note). |
| **Case (row)** | `TC-001`: Section, Precondition, Action, Expected Result, Priority, Spec Ref, Notes. IDs are never reused or renumbered. |
| **Approved table** | `cases.csv`, the feature's correct answer. Changed only through the review page's Save or an explicit request. Each save is a new version. |
| **Draft** | A proposed change: `draft.csv` with a `Change` column (`new`, `modified`, `removed`, `unchanged`), `requirements.md`, `update-plan.md` and the script that built it. |
| **Request ledger** | `library/<product>/<feature>/requests.md`: every request from you, a colleague, a reviewer or RD, numbered `REQ-001`… and re-applied on every draft. |
| **Control group** | A tappable element of the Design, counted once: the same button on many screens is one group, and a choice list (chips, cards) is one group that any one choice covers. `control-trace.json` names the rows that press each group, or why it is excluded. |
| **Job-state grid** | A table in `requirements.md` listing, for every generation job, which rows check its start, success, failure, retry, Stop, leave-and-return, wait and done notice. |
| **Phase / segment** | A run is split into phases (P1 core, P23 regression and flows, P4 templates, …) and each phase into segments of 10–40 cases, one clean agent context per segment. |
| **Result / disposition** | Pass, Fail, Blocked, Inconclusive or Not run. Every Fail and Blocked carries a disposition: `defect`, `spec-addition`, `question`, `observability` or `test-data`. |

## Rules that apply to every table and run

The full list is in [`AGENTS.md`](AGENTS.md) (team preferences) and the casebook skill. The ones that shape every
table:

- **Design and PM disagree → the newer one wins.** Dated update boards and frame labels decide. When the dates can't
  tell, the row starts from the Design spec, is marked "check on device", and is decided after the app is checked.
  The MX spec sits between Design and PM.
- **PM-only features are cases.** Anything the PM spec states that the Design spec doesn't draw yet becomes rows now,
  marked "PM-only: no Design frame yet", and is updated when the Design spec draws it.
- **Credit numbers in the spec are binding.** A different price is a Fail, not a mock value.
- **Every request goes in the ledger** the same session it is made, and `check.ts` fails a draft that leaves one
  uncited.
- **The repo stays independent** of the exploration-test folder, the spec agent and other QA tools.
- **Table rows are written in English;** UI strings are quoted exactly as the spec shows them.

And every run on the phone:

- **Appium + XCUITest + WebDriverAgent on the real QA iPhone.** No simulator.
- **No purchases**, sandbox included, unless you approve one for the run. Never type a password.
- **Fault switches** in the Pink debug menu: 「Fail turn」 fails a chat turn; 「Inject failure status」 only affects a
  video beat once filming starts; Trip image moderation fails character and scene images. Bugs found with a switch on
  are re-checked with every switch off.
- **Wi-Fi** may be turned off for offline cases once the phone is confirmed on a USB cable; restore it right after.
- **Nothing is filed in ECL without your sign-off** on the eBug review page, and existing tickets are never commented
  on, reopened or rejected.

## Setup

### 1. Clone

```bash
git clone git@github.com:ethan-hsu-cl/spec-casebook.git
```

On Windows, clone with line-ending conversion off, so the CRLF tables and LF scripts are committed back as they are
(otherwise every `cases.csv` you save shows up as a whole-file change):

```bash
git clone -c core.autocrlf=false git@github.com:ethan-hsu-cl/spec-casebook.git
```

### 2. Install

You need **Node 22.18 or newer** (it runs the TypeScript scripts directly), **Git** and **Python 3** for the eBug
scripts. The full workflow needs **macOS**; Windows covers everything except reading new spec PDFs and iPhone runs:

| Step | macOS | Windows |
| --- | --- | --- |
| Tables: `status`, `fingerprint`, `add-spec`, `new-draft`, `check`, `review`, `export`, `annotations`, `spec-agent-gaps` | ✓ | ✓ |
| Rendering spec frames (`render-region.ts`, `render-tiles.ts`) | ✓ | ✓ |
| Reading a new spec set (`spec-boards.ts`: OCR through Apple's Vision framework and `swift`) | ✓ | ✗ (run it on a Mac and pull the committed `extracted/` text) |
| Run log, log slicing, run plan and results pages (`run-log.ts`, `log-slice.ts`, `plan-page.ts`, `results-page.ts`) | ✓ | ✓ |
| Control inventory, review sheets, control trace, coverage page (`inventory.ts`, `inventory-sheets.ts`, `controls.ts`, `coverage-page.ts`) | ✓ | ✓ |
| iPhone runs (`device.ts`, `app-setup.ts`: XCUITest, `xcrun`, `ditto`) | ✓ | ✗ |
| Android runs | see [Phone (Android)](#4b-phone-android) | see [Phone (Android)](#4b-phone-android) |
| eBug drafts, format check, filing | ✓ | ✓ |

```bash
npm install
```

The eBug scripts use Python's standard library, except the evidence sheets (`make_filing_sheets.py`), which need
Pillow, as do the Figma and design-check scripts and `npm test`. Install it in a local venv (git-ignored); the Node
scripts run Python from `.venv` when it exists, else `python3` on PATH (`CASEBOOK_PYTHON` overrides;
`scripts/lib/python.ts`):

```bash
python3 -m venv .venv
```

```bash
.venv/bin/pip install -r requirements.txt
```

On Windows: `py -3 -m venv .venv`, then `.venv\Scripts\pip install -r requirements.txt`.

If the npm cache errors, add `--cache /tmp/npm-cache` (Windows: `--cache %TEMP%\npm-cache`). PDF rendering uses
MuPDF's WebAssembly build (`mupdf` on npm, AGPL); macOS's own renderer draws these large Figma pages blank.

**Windows notes**

- Install Node from <https://nodejs.org> (LTS, 22.18 or newer), Git for Windows (Claude Code on Windows uses its Git
  Bash) and Python 3 from <https://python.org> or `winget install Python.Python.3.12`.
- Run the commands from the repository root in PowerShell or Git Bash; `node scripts\status.ts` and
  `node scripts/status.ts` both work.
- Python is usually `python` or `py -3`, not `python3`; use that wherever the skills write `python3`.
- `~` in these docs is your user folder (`%USERPROFILE%`, e.g. `C:\Users\<you>`).

### 3. Check it works

```bash
node scripts/status.ts
```

It lists every approved table and open draft.

### 4. Phone (iPhone, only for on-device runs)

macOS only. The scripts drive the real QA iPhone through Appium's XCUITest driver; Appium builds and launches
WebDriverAgent (WDA) on the phone with Xcode. The scripts reuse a live session and never stop Appium or WDA.

One-time setup on the Mac:

1. Install **Xcode** from the App Store, open it once to finish installing its components, and sign in under
   Xcode › Settings › Accounts with an Apple ID in the team that signs WDA (the QA team, `LR55RBG94F`, by default).
2. Install Appium and its iOS driver:

   ```bash
   npm install -g appium
   ```

   ```bash
   appium driver install xcuitest
   ```

3. On the iPhone: install the QA build of the app under test (e.g. PowerDirector) from TestFlight; connect it by USB and tap **Trust** on the
   phone; turn on Settings › Privacy & Security › **Developer Mode** (the phone restarts) and then Settings ›
   Developer › **Enable UI Automation**; set Settings › Display & Brightness › Auto-Lock to **Never** for runs.
4. Start Appium in its own terminal and leave it running (port 4723):

   ```bash
   appium --relaxed-security
   ```

5. Set the variables below and run `node scripts/device.ts <run dir> start`. The first start builds WDA (a few
   minutes). When it fails with an untrusted-certificate BLOCKER, open Settings › General › VPN & Device Management ›
   the Developer App certificate › **Trust** on the phone, then start again.

Then set up what the phone itself needs for the table you run: the build, the shared QA account and the photos the
upload cases pick, listed in `library/<product>/<feature>/<platform>/fixtures.md` (none of it can be committed).

After that, every segment begins with `device.ts <run dir> restart`. Never uninstall WDA from the phone: the phone
then forgets its trust in the certificate (step 5 again).

Set these in your shell before the first `device.ts start` of a run (the run folder then remembers the UDID in
`.udid`):

| Variable | What it is | Default |
| --- | --- | --- |
| `CASEBOOK_UDID` | Your phone's UDID (`xcrun xctrace list devices`); or pass it to `device.ts start <udid>` | none, required |
| `CASEBOOK_WDA_TEAM` | Apple team ID that signs your WebDriverAgent | `LR55RBG94F` |
| `CASEBOOK_WDA_BUNDLE` | Bundle ID of your WebDriverAgentRunner | `com.cyberlinkqa1-4.WebDriverAgentRunner` |
| `CASEBOOK_APP_BUNDLE` | Bundle ID of the app under test | `com.cyberlink.ios.powerdirector` |
| `CASEBOOK_APP_NAME` | The app name TestFlight lists (`app-setup.ts reinstall`) | `PowerDirector` |

The defaults are the team's QA signing account; set the two WDA values only if you signed WebDriverAgent under
another account, or WebDriverAgent will not start. Set the two app values when the feature belongs to another
product. The older `PDR_*` spellings of every variable still work.

```bash
export CASEBOOK_UDID=<your phone UDID> CASEBOOK_WDA_TEAM=<team ID> CASEBOOK_WDA_BUNDLE=<bundle ID>
```

### 4b. Phone (Android)

Android runs use `scripts/device-android.ts` (Appium + UiAutomator2) with the same commands as `device.ts`. One-time
setup on the Mac (no shell-profile changes needed; the script has these defaults):

```bash
brew install --cask android-platform-tools android-commandlinetools
brew install openjdk@17                      # keg-only JDK; the temurin cask needs sudo
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home ANDROID_HOME=$HOME/Library/Android/sdk
yes | sdkmanager --sdk_root=$ANDROID_HOME --licenses
sdkmanager --sdk_root=$ANDROID_HOME "platform-tools" "build-tools;35.0.0"
appium driver install uiautomator2
```

On the phone (the user does these; they are system settings): Developer options › **USB debugging** on, accept
「Allow USB debugging?」 with *Always allow from this computer*, a screen lock of None or Swipe (a PIN lock stops the
script with BLOCKER), and **Stay awake** on (Developer options) or Screen timeout at its longest for a run. Check with
`adb devices -l` (state `device`, not `unauthorized`).

`device-android.ts start` starts its own Appium server on port 4724 (log `~/Library/Logs/appium-android-4724.log`)
when none answers, so the iOS servers on 4723/4725 are never restarted. UiAutomator2 installs its server apps on the
phone and relaxes the hidden-API policy while a session is open (restored when the session ends).

| Variable | What it is | Default |
| --- | --- | --- |
| `CASEBOOK_SERIAL` | adb serial (`adb devices -l`); or pass it to `device-android.ts start <serial>` | the only adb device |
| `CASEBOOK_ANDROID_PACKAGE` | Package of the app under test | `com.cyberlink.powerdirector.DRA140225_01` |
| `APPIUM_ANDROID_URL` | Android Appium server | `http://127.0.0.1:4724` |
| `ANDROID_HOME`, `JAVA_HOME` | SDK and JDK for that server | `~/Library/Android/sdk`, Homebrew `openjdk@17` |


On Windows (no Homebrew), the same pieces come from these sources; the phone side needs:

- A QA build of the app under test on the Android phone, with Developer options › **USB debugging** on and the computer
  allowed when the phone asks.
- **Android SDK Platform-Tools** (`adb`): from Android Studio's SDK Manager, or `winget install Google.PlatformTools`
  (Windows) / `brew install --cask android-platform-tools` (macOS). `adb devices` must list the phone as `device`.
- For Appium-driven runs: **Java 17** (`JAVA_HOME` set), `ANDROID_HOME` pointing at the SDK folder, and Appium with
  the UiAutomator2 driver:

```bash
npm install -g appium
```

```bash
appium driver install uiautomator2
```

```bash
appium --relaxed-security
```

Set an environment variable for the session in PowerShell with `$env:NAME = "value"`, in Git Bash or macOS with
`export NAME=value`.

### 5. Figma (for spec analyses)

Each analysis lists the Figma file's dated frames, because PDF exports can lag behind it, and reads the Design file's
screens, controls and flow arrows for the control inventory. Figma is an online service, not another repository;
what it reads is saved in the feature folder (`extracted/figma-frames.json`, `figma-inventory-*.json`, board notes).

The Figma files need two accounts, so the casebook uses **two Figma MCP servers**, each signed in once to its own
account. No switching accounts between reads.

| Server | Figma file | Sign in as | Why |
| --- | --- | --- | --- |
| `figma-design` | Design spec | `qa-dm@cyberlink.com` | Dev seat: enough MCP calls for the inventory |
| `figma-pm` | PM and MX specs | `qa1@cyberlink.com` | `qa-dm` has only a View seat in PM Workspace, which allows very few MCP calls |

**REST token for the Design source read (2026-11-11).** The figma skill reads the Design boards through the Figma REST
API plus one `use_figma` call (`scripts/figma-rest.ts`), which needs qa-dm's personal access token on each computer
that reads: sign in to figma.com as `qa-dm@cyberlink.com` › Settings › Security › Personal access tokens › create one
with **File content: Read-only**, then store it in the macOS keychain (it asks for the token without showing it):

```bash
security add-generic-password -U -a "$USER" -s com.cyberlink.figma-retrieval -w
```

(`FIGMA_TOKEN` in the environment or `~/.casebook/figma-token`, `chmod 600`, work too.) Never put it in the repo. Without
it the source read uses the use_figma-only route.

**Claude Code.** Both servers are defined in the repo's `.mcp.json`, so no config is needed; only the approval and
the two sign-ins. These are done once per machine, in the terminal version of Claude Code (the tested route, run
from the desktop app's Terminal panel on 2026-10-29). The desktop app's agent can start it for you: ask it to "sign in the Figma
servers", and it opens a Terminal panel tab running `claude` in this folder; you do steps 2–5 in that tab.

1. Keep the claude.ai **Figma connector** out of this folder, or the agent sees a third set of Figma tools signed in
   to whichever account the connector uses. Terminal and IDE sessions: the repo's `.claude/settings.json` blocks it
   (`deniedMcpServers`), nothing to do; `/mcp` should not list "claude.ai Figma". Desktop app (Code tab): repo
   settings do not reach it and the composer's **+ → Connectors** switch lasts only for that chat, so disconnect
   Figma at claude.ai › Settings › Connectors (this turns it off for your whole account).
2. Start `claude` in a terminal in this folder. With only the desktop app installed, the CLI is inside it:

   ```bash
   "$(ls -d "$HOME/Library/Application Support/Claude/claude-code/"*/*/claude.app/Contents/MacOS/claude | tail -1)"
   ```

   On a first start, pick a theme and sign in to Claude if it asks.
3. When it asks about the project's MCP servers, approve `figma-design` and `figma-pm`.
4. Type `/mcp`, choose `figma-design`, then **Authenticate**. Sign in to Figma in the browser as
   `qa-dm@cyberlink.com`.
5. Type `/mcp` again, choose `figma-pm`, then **Authenticate**. The browser is still signed in as qa-dm, so switch
   accounts on Figma's sign-in page first (or paste the sign-in link into a private window) and sign in as
   `qa1@cyberlink.com`. Exit with `/exit`.
6. Check both accounts (the agent can run this for you; same CLI path as step 2):

   ```bash
   claude -p "Call whoami on the figma-design and figma-pm MCP servers. Reply 'figma-design: <email>' and 'figma-pm: <email>'." --allowedTools "mcp__figma-design__whoami,mcp__figma-pm__whoami" < /dev/null
   ```

   It must print `figma-design: qa-dm@cyberlink.com` and `figma-pm: qa1@cyberlink.com` (checked on 2026-10-29: the
   two servers keep separate sign-ins although they share a URL).

A desktop session that was already open when the servers were approved does not see them; start a new session. A
token that expires later is renewed the same way (steps 2, 4–6 for that server).

**Codex.** Add the same two names to your own Codex config, then sign each in:

```bash
codex mcp add figma-design --url https://mcp.figma.com/mcp
codex mcp add figma-pm --url https://mcp.figma.com/mcp
codex mcp login figma-design
codex mcp login figma-pm
```

Sign in as qa-dm for `figma-design` and as qa1 for `figma-pm` (switch accounts in the browser between the two
logins). Turn off the ChatGPT Figma app for this project so its tools don't sit beside these two.

The agent checks the account (`whoami`) on each server before a read and stops if it is wrong. Figma MCP calls are
rationed per seat, so the inventory reads a whole group of boards per call, never one element at a time.

### 6. ECL (only for eBug filing)

Store your personal ECL API token in `~/.ecl_token` (from <https://ecl.cyberlink.com/sso/mgm/tokenPage>); on Windows
that is `%USERPROFILE%\.ecl_token`. It is used for duplicate searches, IF3 filing and reading tickets back. Keep it
out of the repository.

### 7. Open the folder in your agent

Open this folder in **Claude Code** (skills load from `.claude/skills/`) or **Codex** (`.codex/skills/`). No global
skill copies are needed.

## Using the casebook

**Not sure where to start?** Type `/capabilities` (or ask "what can you do?"): the agent lists everything this repo
does, what each capability needs from you (files, sign-ins, permissions, a phone), whether this computer is ready for
it, and asks what you want to do. The readiness check alone is `node scripts/capabilities.ts` (`<id>` for one
capability, `--json`).

Typical requests:

| You want to… | Say something like… |
| --- | --- |
| Make a new table | "Make the iOS test cases for AI Mini Drama from these spec files" (attach the PDFs) |
| Update for a new spec | "Here's the newest PM spec" (attach it) |
| Reuse an approved table | Give the same spec files; the agent tells you the approved version and asks |
| Add a check or rule | "Add a check for …", "From now on …" (it goes in the request ledger) |
| Answer the open questions | "Q-12: use the newer one" — answers become ledger entries and row changes |
| Run the table | "Run the AI Mini Drama table on the phone, phase by phase" |
| Continue a run | "Continue the run" (it resumes from `run-log.ts next` and the last checkpoint) |
| Draft and file eBugs | "Draft the eBugs for P23", then sign off on the review page and "file them" |
| See what is covered | "Open the coverage page", "Serve the coverage page on the network" |
| Compare with another tool | "Compare the casebook with the spec agent" |

### Building or updating a table

1. **Fingerprint** the files against the approved table.
2. **Read the spec.** The files are copied into `specs/<date>/`; an overview render is used to list the boards in
   `boards.json`; `spec-boards.ts` renders and OCRs every board. Reading a 230 MB PM file takes about 45–75 minutes,
   so it runs in the background. Design and MX files that didn't change reuse their extracted text.
3. **Write `board-notes.md`** for the spec set, then the requirements: the eleven coverage passes, the standing
   inputs, and for an update a board-by-board comparison with the previous set.
   The **control inventory** comes from the Design Figma file: `scripts/figma/inventory.js` reads screens, dialogs,
   tappable controls and flow arrows one board group per call, `inventory.ts` merges them, `inventory-sheets.ts` cuts
   every screen with its boxes drawn for review, and the review's fixes go in `inventory-overrides.json`
   (`inventory-overrides.ts`). `controls.ts` then lists every control group for the draft, to be traced to the rows
   that press it.
4. **Trace**: `annotations.ts` lists every annotation block on the boards, and each is traced to the requirements
   that state it; the hidden-clause and variant grids make sure server-side clauses and per-tier rules get their own
   rows.
5. **Value check**, then the draft (`draft.csv`), usually built by a `build-draft.ts` kept in the draft folder.
6. **`check.ts`** must pass: every row traces to a requirement, every Design flow arrow has a requirement and a row
   that walks it, every control group has a row that presses it (inputs also one that dismisses them), every open
   ledger entry is cited, and the job-state grid has no empty cell.
7. **Review**: `review.ts` serves `http://127.0.0.1:4387/` (or the next free port). Edit rows, Keep or Delete,
   add cases, then **Save as approved table**. The previous version moves to `history/`.
   Then bring the Chinese reading copy up to date (`zh-copy.ts … export`, translate the batches, `merge`): only
   the rows the Save changed are translated again.
8. **Comparison report (only on request)**: "Compare the casebook with the spec agent" builds
   `comparisons/<date>_casebook-vs-spec-agent.html` (coverage both ways, the cases only the casebook has). It is
   never part of an analysis and adds no rows.

### Running a table on the phone

- The draft's `phases.json` splits the table into phases and segments, tags cases with what they need (`video`,
  `purchase`, `new-account`, …) and lists the needs this run can't meet; those cases are recorded Blocked up front.
- Each segment runs in a clean agent context; the chat you talk to only orchestrates and never asks between
  segments. A run starts the pages server (`pages.ts --plan <RUN-PLAN.md>`, `http://127.0.0.1:4386/`): its
  Progress tab shows every case, checkpoint, time and token use as the run goes, beside Cases, Results and Coverage.
- Before the first test action: Log stage timings and Write Log on, build and server checked, tier set. When a phase
  needs video, one preview generation runs first as a gate; if it fails, video cases are recorded Blocked instead of
  spending six minutes each.
- After every segment the app logs are pulled and sliced per case (`log-slice.ts`), and every failure's credit charge
  and refund are checked against Credit Details.
- Every press through `device.ts` is logged to `taps.jsonl` with the element hit and a small screenshot taken just
  before it; `device.ts <run dir> case TC-…` names the case running. The coverage page matches each tap to a Figma
  control (label, accessibility id, icon name, position) and shows the screenshot as proof.
- Everything for a run stays in its own folder: `results.csv`, `run-state.md`, `observations.md`, `report.md`,
  `taps.jsonl`, screenshots, logs and ledger reads.

### Filing eBugs

Failed cases that share a defect become one draft entry, with numbered one-action Repro steps, a Spec Link to the
Figma node, at least one image and the log excerpt when a log shows the cause. The batch is deduplicated against ECL,
checked by `check_ebug_format.py`, and shown on an HTML review page. Filing waits for your decisions there (severity,
owner, TR, account). After filing, every ticket is read back and recorded in `filed_bugcodes.json`.

### Design check and full Figma data (figma skill)

The `figma` skill ([`.claude/skills/figma/SKILL.md`](.claude/skills/figma/SKILL.md)) answers "does the app match the
Design?" screen by screen, and reads the Design file's full data when someone needs it (every node's geometry,
styling, text, components, variables, arrows). It covers everything the Figma Agent's QA covers, by a shorter route,
and works beside the casebook or on its own. Two parts:

- **Source** ([`references/source.md`](.claude/skills/figma/references/source.md), `scripts/figma-source.ts`): reads
  the Design boards with a few read-only `use_figma` scripts sized by output (173 calls for AI Mini Drama's 10 boards,
  against the Figma Agent's 1,642 that did not finish). A later read touches only boards whose fingerprint changed.
  Every return is saved word for word (a return older than its call is refused), `scope.json` records what was listed,
  read and not found, and board screenshots are size-checked.
- **Design check** ([`references/conformance.md`](.claude/skills/figma/references/conformance.md),
  `scripts/design.ts`): one command, `status` always naming the next step:

  ```bash
  node scripts/design.ts pdr/ai-mini-drama ios status
  ```

  1. **Plan** (automatic): each Design screen with the casebook row that reaches it (pressing a control on it or
     walking an arrow into it), else a path along the Design's own arrows. A screen only the Design reaches is
     reported as a gap in the table, for the analysis to fix.
  2. **Capture while running**: in a casebook run the captures are automatic: `device.ts <run> case TC-012` (also on
     Android) arms a watch of the screens the row reaches, and every page source the script reads anyway is matched
     against them; a match is saved as a capture with no extra call. Screens it cannot match are named when the row
     ends; `device.ts <run> design <screen id>` captures one by hand. A design pass on its own walks only what the
     runs left (`design.ts … screens --left <run>`), or every route when there is no run.
  3. **Check**: `design.ts … check <run>` measures each capture against Figma (wrong state, copy, missing text,
     truncation, wrapping, position, fill and text colour, icon controls, extra text) and draws a side-by-side sheet.
  4. **Review**: two independent subagent passes, then `settle`; splits become questions.
  5. **Decide and file**: answer questions and tick eBugs on the **Design** tab, paste Copy decisions to
     `design.ts … decide`, and `design.ts … ebugs <run>` lists the bugs for the casebook's eBug flow.
  6. **Recheck** on the next build: `check <new run> --recheck <old run>` marks each earlier bug fixed or still there.

  The Design tab (`/design/` on the pages server) shows one card per screen coloured by status; a card opens Figma and
  the app side by side with every difference boxed and its verdict. Its **Time and plan usage** table is the Progress
  table (seat, wall, test, idle, tokens, estimate, account total) for the design check's work per run, live while a
  run works; under a casebook run the captures rode on, that run's own Progress row is shown, not added.

**Shared with the casebook, and with every computer.** Both skills keep a feature's Figma files in the same
`library/<product>/<feature>/specs/<set>/extracted/` folder: one board image per board in `extracted/figma/` (used by
the coverage page and the design check alike; a board image either one keeps current is never captured again), the
source read's responses, the design plan, and each run's captures (a 750 px copy and its page source), results and
verdicts. After a pull, `design.ts` rebuilds the expanded Figma data from them in seconds with no Figma call, and every
step works without the phone's files.

**On its own**, for a feature the casebook has not read: `node scripts/figma-source.ts <product>/<feature> init
"<Design Figma link with ?node-id=>"`, then the source read and the design check as above (routes from the Design's
arrows). A run still needs the product's `product.json` and the phone setup above.

`npm test` runs the figma skill's tests (`scripts/test/design.test.ts`): a synthetic feature with every kind of
difference planted, run through every command, with no phone and no Figma call.

### Live pages

One command serves every table's pages on one address:

```bash
node scripts/pages.ts --lan
```

`http://127.0.0.1:4386/` opens the navigation page: choose a product, feature and platform (or an open draft) and you land on
that table, with five tabs, **Cases** (the review page), **Progress** (the run plan), **Results**, **Coverage** and
**Design** (the design check), under `/<product>/<feature>/<platform>/<page>/` (a draft: `/<product>/<feature>/<platform>/draft/<id>/<page>/`).
「All features」 in the tab bar goes back, and the iOS | Android switch beside the language opens the same page on the other platform. Naming a
table (`node scripts/pages.ts pdr/ai-mini-drama ios`) still works and prints its address; old `/cases/`-style links go there.

Only what is open runs: the server holds no table, a page's process starts on its first visit (about a second) and stops
after 10 idle minutes (`--idle <minutes>`; a hidden tab does not keep it alive). One server is enough: a second start prints the address of
the running one and exits. Old temp files and thumbnails unused for 30 days are cleared at start and daily.

The navigation page is the Dashboard (user, 2026-11-25). You choose the product first, then its platform (user,
2026-11-26: PowerDirector, PhotoDirector, Promeo, MyEdit Web · PC, Mac, Android, iOS; one with no table yet is dimmed,
and platforms are never one list). Two tabs then split that platform's tables: 「Agentic runs」 (tested by the agent,
waiting for their conversion to AT) and 「Regression (AT)」 (converted to automated tests). A menu filters by app version
(16.9.0; never the build or the TR), and the list is grouped by version, newest first, then 「Not tested yet」. Each feature is one line with a column per
figure: cases, the last run's date, pass, fail and blocked of the latest run, eBugs still open of those filed, open
questions, the MUI phase, the design check and AT; every figure opens the exact place behind it (Questions opens the
question panel of Cases), and a total line closes each group. MUI rows, MUI runs and MUI eBugs are left out of cases,
results and eBugs: they show in the MUI column only, and [UI] eBugs under Design. 「Refresh eBugs」 on a version group
reads the eBugs' current status from eCL (from any computer on the page; a few seconds per group, one read at a time). Every feature
is listed under the version the Kanban roadmap puts it in (`release.json` in the feature folder); the roadmap's GM dates and
items (`library/<product>/releases.json`) are read from the Kanban sheet by the pages server every few hours, or now with
`node scripts/roadmap.ts all fetch` (`--dry-run` to see what would change), which also moves a feature's `release.json`
when the sheet moves or renames its items. Versions run newest first and only the next GM is open; the Version menu's 「Next 2 GMs」… (each only when it adds a version) add
the next upcoming versions on top, and a version opened or folded stays so in that browser. Every dropdown opens on hover. A run on another version says so
under its date, and each version's header says how many of its cases have been run, of the cases created. A question a filed eBug already
carries shows as filed, not open. On this computer 「Mark as AT」 on a line moves the table into Regression (or `node scripts/regression.ts <feature>
<ios|android|pc|mac|both>`; the mark is `regression.json` in the feature folder). A feature's name opens on the tab you left it on. Design cards use small copies; comparisons, crops and Coverage boards are always the full image,
loaded in the background behind a small copy, with the neighbours fetched ahead. A pair of crops on the Design tab opens
large on a click.

With `--lan`, other computers enter a passcode once. It is made at each start and printed in the terminal, or set it with
`--passcode <code>` (a set one also keeps people signed in across restarts). This computer never needs it. It keeps
the network out but the pages are not encrypted, and only `pages.ts` asks for it: the single-page servers below have no
passcode, so share through `pages.ts`.

work. With `--lan` it prints the LAN address to share. `--draft <id>` reviews a draft (and shows it on the coverage page); the run plan defaults to the newest
`runs/RUN-PLAN-*.md` and the newest draft with a `phases.json` (`--plan`, `--plan-draft` pick others). Save on the
review page works only on the computer running the server; colleagues on the network can read, edit in their
browser and Copy. The tab bar is the same on every page and holds the one English / 中文 switch; the choice is
remembered in the browser and applies to every page. In 中文 the case text (section, precondition, action, expected
result) comes from the table's Chinese reading copy `cases.zh-Hant.csv`; the rows themselves stay in English, and
what a run recorded (what happened, blocked reasons) stays as recorded.

**Results** shows what each run found, case by case: the action, the expected result, what happened (the pass, fail
or block reason, eBug codes linked, the blocked note) and the screenshots recorded as evidence, which open in a
viewer (arrow keys step through them). A failed case shows its **eBugs** under its header, each a link to eCL with
its title: *filed from this run* (the run's filed batch names the case in a Report step), *existing ticket* (the
batch's dedupe list: the failure repeats it) or *named in the result*. Pick a run at the top; filter by result,
segment or disposition, search (eBug codes and titles too), or show only cases with screenshots or with an eBug.

On Cases, **+ Add case** opens a free-text box under the section header: describe the new case in your
own words. Save (or Copy decisions, pasted into the chat) hands the notes to the agent, which turns each into rows in
the right section, with the columns filled from the spec, in the next draft.

The pages link to each other. Each row on Cases has **Coverage →**, which opens the coverage page on that case: its
requirements, the spec boards they come from (Design boards from Figma; PM and MX spec regions as boards of their
own), and the controls and flow arrows it presses, highlighted on the board. **Progress →** opens the segment that
runs the case, with its latest result; **Results →** opens its run records and screenshots. Every page links a case
the same way: **cases →**, **progress →**, **results →**, **coverage →**. On Coverage, a case ID opens that case's
view; type a case ID (or just `12`) in the Case box, or open `…/coverage/#case=TC-012`.

Each page can also run on its own, a small server started from the repository root. They read the files on every request (the
coverage page at most every 30 s), so they show new results without a restart. Add `--lan` to open one from other
computers on the same network; it prints the LAN address (for example `http://192.168.x.x:4391/`). There is no
login on these single-page servers: anyone on that network with the address can read the page. The first time, macOS may ask to allow incoming
connections for `node`.

| Page | Command | Address |
| --- | --- | --- |
| Every table, with a navigation page and tabs | `node scripts/pages.ts [--lan]` (or `pdr/ai-mini-drama ios [--draft <id>]` to print that table's address) | `http://127.0.0.1:4386/` |
| Review a draft or the approved table | `node scripts/review.ts pdr/ai-mini-drama ios [--draft <id>] [--lan]` | `http://127.0.0.1:4387/` |
| Run plan (phases, cases, time, tokens) | `node scripts/plan-page.ts pdr/ai-mini-drama ios <draft> <run plan .md> --serve [port] [--lan]` | `http://127.0.0.1:4390/` |
| Results (every run's cases, reasons and screenshots) | `node scripts/results-page.ts pdr/ai-mini-drama ios --serve [port] [--lan]` | `http://127.0.0.1:4492/` |
| Coverage (controls, arrows, tap proof; English / 繁體中文) | `node scripts/coverage-page.ts pdr/ai-mini-drama ios [--draft <id>] --serve [port] [--lan]` | `http://127.0.0.1:4391/` |
| Design (each Design screen against the app's capture) | `node scripts/design-page.ts pdr/ai-mini-drama ios --serve [port] [--lan]` | `http://127.0.0.1:4493/` |

Each takes the next free port when its default is busy. Stop a server with Ctrl+C in its terminal. A review server
should not be left running for a draft that is already saved: saving from it again overwrites that version.

Without `--serve`, `coverage-page.ts` writes `library/<product>/<feature>/<platform>/coverage.html`, a single file with the
board images embedded that opens anywhere (local only, not committed); its case IDs link to `cases.html` beside it,
and `cases.html` links back. The board images are the Figma screenshots committed in `specs/<set>/extracted/figma/`
(one per board, kept current by `figma-check.ts`), so every checkout shows them without the spec PDFs. `--render`
draws a board that has no screenshot from its spec PDF on this computer (a few minutes per board); `--runs <folders>`
limits the page to one run, to see whether that run pressed everything.

## Repository layout

```text
.
├── AGENTS.md                 # Rules for agents, incl. the team preferences (read first)
├── CLAUDE.md                 # Points Claude Code at AGENTS.md
├── INVESTIGATE.md            # Ideas to investigate, not implemented (e.g. several phones at once)
├── .mcp.json                 # Figma MCP servers for Claude Code: figma-design (qa-dm), figma-pm (qa1)
├── .claude/skills/           # Skills for Claude Code
├── .codex/skills/            # The same skills for Codex (kept identical)
├── scripts/                  # TypeScript tools (spec reading, checks, review page, phone, run log)
│   └── lib/                  # Shared helpers (CSV, library paths, spec sets, export)
├── templates/                # Review page template
└── library/
    ├── knowledge/            # Domain knowledge true of every CyberLink product (KC-…)
    └── <product>/            # One folder per product (pdr = PowerDirector Mobile, phd = PhotoDirector Mobile)
        ├── product.json      # App ids per platform, TestFlight name, eBug (ECL) product names
        ├── knowledge/        # Domain knowledge true of every feature of the product (KP-…)
        └── <feature>/        # One folder per feature (see below)
```

### Adding a product

Make `library/<product>/` with a `product.json` (copy `library/pdr/product.json` and change the app ids and ECL
product names, one block per platform the product ships on: `ios`, `android`, `pc`, `mac`; per platform also `short_prefix`, the eBug Short Description prefix, and once known `qr_template_id`).
The skills are product-neutral, so everything your team does differently goes in `library/<product>/profile/`:
`preferences.md` for its standing rules and `<skill>.md` for its rules on one skill (`ebug-draft-generator.md`,
`qa-report.md`, …). `node scripts/profile.ts <product> --list` shows what a product has, and every skill reads its
part with `node scripts/profile.ts <product> <skill>` before it starts; where a profile differs from a skill, the
profile wins. Never write a product's rule into a skill: `node scripts/skill-lint.ts` fails a skill file that gains
a product, feature or ticket name (the files written before 2026-12-01 have a baseline in
`scripts/skill-lint-baseline.json` that may only go down). Then start the first feature with `node scripts/new-draft.ts <product>/<feature> <platform> …`.
Give the feature its own `feature.json` (log files and tags, Pink menu) before its first on-device run. Scripts read
the app ids from `product.json` through the run folder, so a run folder must sit under `library/<product>/…/runs/`
(or set `CASEBOOK_APP_BUNDLE` / `CASEBOOK_ANDROID_PACKAGE`).

### Domain knowledge

Facts about an app that no spec states (terms, product-wide rules, debug menus, server and tier switches, log lines,
quirks) are kept as short Markdown entries at three scopes: `library/knowledge/` (CyberLink, `KC-001`…),
`library/<product>/knowledge/` (`KP-…`) and `library/<product>/<feature>/knowledge/` (`KF-…`), one file per topic.
Give the agent a note, a doc or a colleague's knowledge base and it files each fact at the right scope
(the `domain-knowledge` skill, `.claude/skills/domain-knowledge/SKILL.md`). Every draft and every run segment reads them merged:

```bash
node scripts/knowledge.ts pdr/ai-mini-drama ios --for run
```

`--ids` lists them in one line each, `--grep <word>` finds one, `--check` validates them. Something you tell the agent
during a run is parked in `library/<product>/knowledge/inbox.md` (`knowledge.ts <feature> inbox add …`) and filed after
the phase, so the run itself spends nothing on it. The original documents stay
on your computer; only the entries and extracted text are committed, so the repo stays small.

### Moving a checkout from the old layout (2026-10-29)

The library moved from `library/<feature>/` to `library/<product>/<feature>/`. `git pull` moves the committed files;
untracked local files (spec PDFs, screenshots, pulled logs, review pages) stay in the old folder. Move them once
after pulling, then delete the empty old folder:

```bash
rsync -a library/ai-mini-drama/ library/pdr/ai-mini-drama/ && rm -rf library/ai-mini-drama
```

Restart any review or pages server you had running, with the new ID (`pdr/ai-mini-drama`).

### Inside a feature folder

Using `library/pdr/ai-mini-drama/` as the example:

| Path | Purpose |
| --- | --- |
| `README.md` | Generated index: approved tables, versions, spec sets received |
| `requests.md` | Request ledger (`REQ-001`…), re-applied on every draft |
| `knowledge/` | Domain knowledge of this feature (`KF-…`), one Markdown file per topic; `sources/` keeps what it came from (originals local only) |
| `feature.json` | What the run scripts need to know about the feature: its app log files and tags (failures, toasts, credits, stage timings) and its Pink menu and fresh-install switches; without it the scripts use generic defaults |
| `spec-agent.json`, `spec-agent/<platform>.json` | Spec agent settings and the committed snapshot of its cases, for comparison reports on request |
| `ios/fixtures.md` | What the phone needs for a run: build, account, photos for the upload cases, settings |
| `specs/<date>/` | One spec set: `spec-set.json` (committed), the original files (local only), `extracted/` |
| `specs/<date>/extracted/` | `boards.json`, `boards/<id>.md` (OCR text per board), `board-notes.md`, `arrows.json` (Design flow arrows), comparison notes |
| `specs/<date>/extracted/figma-inventory-*.json` | Raw Figma inventory, one file per board group (screens, dialogs, controls, arrows) |
| `specs/<date>/extracted/inventory.json` | The merged inventory with control groups (`inventory.ts`) |
| `specs/<date>/extracted/inventory-overrides.json`, `inventory-review-*.json` | The review findings (missed controls, boxes that are not tappable, hidden copies) and their merged fixes |
| `ios/control-trace.json` | Every control group and the rows that press it (inputs: and dismiss it), or why it is excluded |
| `ios/cases.csv` | The approved table, the source of truth |
| `ios/cases.xlsx`, `ios/cases.html` | Generated views for reading and sharing |
| `ios/cases.zh-Hant.csv`, `ios/cases.zh-Hant.prints.json` | Traditional Chinese reading copy for the pages' 中文 mode, and the fingerprint of each row's English it was translated from (`zh-copy.ts`) |
| `ios/requirements.md` | Requirements with sources, open questions, job-state grid and ledger coverage |
| `ios/manifest.json` | Version, approval time, spec set and checksums, history |
| `ios/history/` | Earlier approved versions (`vN.csv`, `vN-requirements.md`) |
| `ios/drafts/<id>/` | Each draft: `draft.csv`, `requirements.md`, `update-plan.md`, `phases.json`, `build-draft.ts` |
| `ios/runs/` | Run plans and one folder per phase run (`results.csv`, reports, observations, ledger reads) |
| `ios/ebugs/<date>/` | eBug drafts, review page, dedupe and filing records, log excerpts |
| `ios/recipes/` | Saved device command sequences (`*.steps`) reused across runs |
| `ios/comparisons/` | Comparisons with other tools (e.g. the spec agent) |
| `specs/<date>/extracted/figma/` | Board screenshots from Figma (`shots.json`), shared by the coverage page and the figma skill |
| `specs/<date>/extracted/figma-source/design/` | The figma skill's source read: `responses/`, `hashes.json`, `scope.json` (committed); `out/` (expanded data and crops, rebuilt locally) |
| `ios/design/plan.json` | Design check plan: each Design screen with the row (or Design path) that reaches it |
| `ios/runs/<run>/design/` | Design check of a run: `captures.jsonl`, `captures/` (750 px copies and page sources), `compare.json`, review passes, `findings.json`, `ebug-findings.md` |

## Features in this repository

| Feature | Platform | Approved | Cases | Spec set | Runs and eBugs |
| --- | --- | --- | --- | --- | --- |
| `pdr/ai-mini-drama` | iOS | v11, 2026-10-29 | 425 | `specs/2026-10-21-2` | Runs 10/16–10/22 incl. the P9 full run; eBugs filed in five batches |
| `pdr/ai-mini-drama` | Android | v6, 2026-10-29 | 501 | `specs/2026-10-21-2` | Rounds A1–A4 run 10/27–10/29 |

## Skills

| Skill | Use |
| --- | --- |
| `spec-casebook` | Spec → reviewed table, updates, reuse; coverage passes, standing inputs, value check; on-device runs |
| `ebug-draft-generator` | eBug drafts from failed cases (shared eBug rules first, then the product's profile) |
| `ebug-tr-filer` | Dedupe, format check, review page, filing through the IF3 API, read-back (needs `~/.ecl_token`) |
| `figma` | Full Design Figma data (source) and the design check against the app (conformance), beside the casebook or on its own |
| `qa-report` | Verify a TR's bugs on its build and file the QA Report (needs `~/.ecl_token`) |
| `domain-knowledge` | Facts no spec states, filed at CyberLink, product or feature scope |
| `at-conversion` | A finished Android table → AT checklist in the team's sheet format and pytest code |
| `capabilities` | `/capabilities`: what the repo can do, what each capability needs, and whether this computer is ready |

`spec-casebook/SKILL.md` holds the workflow; the details sit in `references/` (reading the spec, analysis, file
formats, runs on iPhone and Android, eBugs) and are read only when a task needs them, so a run segment does not load
the analysis rules. The skills name no product: a product's own rules are in `library/<product>/profile/`
(*Adding a product*), and each skill's `HISTORY.md`, where it has one, records why its rules exist. The eBug skills share their casebook rules in `ebug-tr-filer/references/casebook-overlay.md`.
Edit skills under `.claude/skills/` only, then run `node scripts/sync-skills.ts` to copy them to `.codex/skills/`
(`--check` lists differences; `check.ts` warns about them).

## Scripts

All scripts run from the repository root with `node scripts/<name>.ts`. In the usages below, `<feature>` is the full feature ID
`<product>/<feature>` (for example `pdr/ai-mini-drama`).

| Script | What it does |
| --- | --- |
| `status.ts` | Lists every approved table and open draft |
| `capabilities.ts` | What this computer is ready for: each capability Ready, or what is missing and how to fix it (`<id>`, `--json`); reading only |
| `fingerprint.ts <feature> <platform> <files…>` | Compares spec files with the approved table: NEW, SAME or CHANGED |
| `add-spec.ts <feature> <files…>` | Copies a spec set into `library/<product>/<feature>/specs/<date>/` |
| `new-draft.ts <feature> <platform> --title "<Name>" <files…>` | Starts a draft and records its spec set |
| `render-region.ts <pdf> <out.png> [x y w h]` | Renders part of a huge Figma page to look at a frame |
| `render-tiles.ts <pdf> <out dir> [x y w h]` | Renders a region as a grid of readable tiles |
| `spec-boards.ts <feature> <spec-set> [--file] [--jobs 3]` | Renders and OCRs every board in `boards.json` (uses `ocr-tiles.swift`) |
| `annotations.ts <feature> <platform> --draft <id>` | Groups every board's annotations into blocks to trace to requirements (`annotation-trace.json`) |
| `spec-agent-gaps.ts <feature> <platform> --draft <id>` | Comparison report data (on request): spec agent cases the table doesn't cover, with their source, from the snapshot in `library/<product>/<feature>/spec-agent/` (`--refresh` updates it from a local spec agent clone, read with git only) |
| `check.ts <feature> <platform> [--draft <id>]` | Validates a table or draft, incl. arrows, controls, ledger, annotation trace and grids |
| `android-viewdump.ts build \| prepare [--yes-uninstall] \| dump <out.json> \| restore` | Android design data from inside the app: builds the view dumper, re-signs the installed app debuggable and installs it (uninstall, data cleared, only with the flag), dumps every view's text colour, size, weight, lines and drawables with a screenshot, or puts the original APK back (figma `conformance.md` §3) |
| `pr-check.ts [--base origin/main] [--no-fetch]` | Checks a branch before a push or PR: conflicts with main, git-ignored or large files, credentials, table versions and request IDs main already used, library layout |
| `sync-skills.ts [--check]` | Copies `.claude/skills/` to `.codex/skills/` (or only lists differences) |
| `profile.ts <product>[/<feature>] [<skill>] \| --list` | Prints a product's own rules (`library/<product>/profile/`), all or one skill's part; `--list` shows its files and settings |
| `skill-lint.ts [--report \| --show <file> \| --update]` | Keeps the skills product-neutral: fails when a skill file gains product, feature or ticket names beyond its baseline |
| `figma/inventory.js` | Figma plugin script the agent runs through Figma MCP (`use_figma`), one call per board group: screens, dialogs, controls, flow arrows |
| `inventory.ts <feature> <spec-set> [--sync-arrows]` | Merges the Figma inventory, groups the controls, applies the review overrides; `--sync-arrows` adds missed arrows to `arrows.json` |
| `inventory-sheets.ts <feature> <spec-set> [--board …]` | Cuts every screen out of the Design PDF (or a saved Figma screenshot) with its control boxes drawn, for review |
| `inventory-overrides.ts <feature> <spec-set>` | Merges the review findings into `inventory-overrides.json` (each review file once) |
| `controls.ts <feature> <platform> [--draft <id>]` | Writes `control-trace.json`: every control group and the rows that press it |
| `coverage-page.ts <feature> <platform> [--draft <id>] [--serve [port] [--lan]]` | The coverage page: boards with controls and arrows marked, tap proof, what is planned or blocked |
| `results-page.ts <feature> <platform> [--serve [port] [--lan]]` | The results page: every run's cases with the reason and the screenshots (static: `runs/results.html`) |
| `runs-storage.ts [logs\|dedupe [--apply]\|unpack <run>] [<feature> [<platform>]]` | Measures what the run folders use; removes `logs/*/unzipped/` copies the zips can restore and turns identical files into APFS clones. Nothing changes without `--apply`; screenshots are never touched |
| `pages.ts [<feature> <platform> [--draft <id>] [--plan <md>] [--plan-draft <id>]] [--lan [--passcode <code>]] [--idle <minutes>]` | Serves a navigation page and every table's Cases (review), Progress (run plan), Results, Coverage and Design on one address with tabs and links between them |
| `design.ts <feature> <platform> plan \| screens <TC> \| check <run> \| settle <run> \| decide \| ebugs <run> \| status` | The design check (figma skill): the row reaching each Design screen, the screens a row reaches, measuring captures against Figma, settling the two review passes, applying the Design tab's decisions, the bugs to file, and the next step |
| `figma-source.ts <feature> init <link> \| calls list\|plan\|chunks design \| save design \| merge design \| crop design` | The figma skill's source read of the Design file: writes the `use_figma` calls, saves the returns, merges them into every node's data, crops the shared board images |
| `figma/source.js` | Read-only Figma plugin script behind `figma-source.ts` (run through `use_figma`) |
| `design-page.ts <feature> <platform> [--serve [port] [--lan]]` | The Design tab: every Design screen's status, Figma and app side by side with the differences |
| `review.ts <feature> <platform> [--draft <id>] [--lan]` | Serves the review page and saves the approved table (Save from this computer only) |
| `export.ts <feature> <platform>` | Rebuilds `cases.xlsx` / `cases.html` from `cases.csv` |
| `regression.ts [<feature> <ios\|android\|both> [--since <date>] [--note <text>] [--off]]` | Marks a table as in the regression suite (converted to AT) for the Dashboard's 「Regression (AT)」 group, or lists every table's state |
| `zh-copy.ts <feature> <platform> [--draft <id>] status \| export \| merge \| adopt` | Keeps the Chinese reading copy current: exports only new and changed rows as batches to translate (`zh-work/`, local), merges and checks the translations; style in `spec-casebook/references/zh-copy.md` |
| `device.ts <run dir> <command>` | Appium client for the QA iPhone: screenshots, taps (each logged to `taps.jsonl`), `case`, `scrollto`, `waitfor`, `pink`, recipes, logs, ledger, `design` captures |
| `device-android.ts <run dir> <command>` | The same for the QA Android phone (UiAutomator2, pixel coordinates), plus `back`, `wifi`, `build`, `logcat`, `pull-logs` |
| `app-setup.ts <run dir> <command>` | Build check, reinstall from TestFlight, first launch, Developer Server, fresh install, log pulls |
| `run-log.ts <run dir> <command>` | Records results and dispositions, phases, gate, retest queue, checkpoints, time summary |
| `log-slice.ts <run dir> <pull dir>` | Cuts a log pull into per-case excerpts (failures, toasts, charges, stage timings) |
| `plan-page.ts <feature> <platform> <draft> <plan.md> [--serve [port] [--lan]]` | Builds or serves the live run plan |
| `token-usage.ts`, `usage-log.ts` | Claude token use and plan-usage snapshots for run reports |
| `settings.ts` | This computer's settings (the Claude account's seat size), also on the pages server's Settings page |
| `ebug-defaults.ts <feature> <platform>` | Filing defaults (creator, TR, source tag) from the newest filed batch |

`npm run <name>` shortcuts exist for the common ones (`status`, `check`, `review`, `export`, `fingerprint`,
`add-spec`, `new-draft`, `spec-boards`, `render-tiles`, `render-region`, `ebug-defaults`, `coverage`, `pr-check`), and `npm test`
runs the tests in `scripts/test/`.

## What is not committed

`.gitignore` keeps these on the machine that produced them:

- **Spec originals** (the large PDFs) and rendered board tiles. Each spec set's `spec-set.json` (names, sizes,
  SHA-256), the extracted text and the notes are committed.
- **All images and videos**: run screenshots (with the on-screen text dumps saved next to them), eBug attachments and
  renders. Results, reports and eBug drafts keep the file names that point at them. The eBug review pages embed
  every screenshot and stay local too.
- **Coverage and review images**: `coverage.html` (it embeds the board renders), the board renders in
  `extracted/coverage/` and the review sheets in `extracted/inventory-sheets/`. The board screenshots in
  `extracted/figma/` (listed in `shots.json`) are the exception: committed, so no one spends Figma quota on them
  again and every checkout shows the boards (the casebook and the figma skill share them). So are the design check's
  capture copies (`runs/<run>/design/captures/*.webp`, 750 px), so every computer can check, review and show a run.
  The figma skill's expanded data (`figma-source/design/out/`) is rebuilt locally from committed files. The inventory, overrides, reviews and control traces are committed, so the page can be rebuilt.
- **Pulled app logs, Appium session files and full eBug logs** (they can hold tokens). The checked log excerpts
  attached to eBugs are committed.
- `zh-work/` folders: the Chinese copy's translation batches between `zh-copy.ts export` and `merge`.
- `node_modules/`, Python caches and patch leftovers.

## Contributing

- Write new scripts in TypeScript (`node` runs them directly).
- Change a skill under `.claude/skills/`, then run `node scripts/sync-skills.ts` to update `.codex/skills/`.
- After changing a script, run `npm run typecheck` (Node strips the types without checking them), and `npm test`
  after changing the figma skill's scripts.
- Add standing preferences to [`AGENTS.md`](AGENTS.md) › Team preferences (dated) and feature requests to the
  feature's `requests.md`, not to a personal agent memory.
- Never edit an approved `cases.csv` by hand without a request; go through a draft and the review page.
- Keep spec files only under `library/<product>/<feature>/specs/`.
- Before committing, check staged files for credentials and images.

### Before you push or open a PR

Run this on your branch; it must end with `Ready to push`:

```bash
node scripts/pr-check.ts
```

It fetches `origin/main` and blocks the push on everything below. When it flags something, fix it on your branch
(rebase, then push again with `git push --force-with-lease`; it updates an open PR) or close the PR and open a new
one from a fresh branch.

**Never push:**

- **Anything `.gitignore` keeps local**, even with `git add -f`: images and videos (other than the shared Figma board
  shots and 750 px design captures), spec originals (PDFs, Figma exports), knowledge source originals, pulled app
  logs and `full_logs/`, Appium session files, eBug review pages, evidence ZIPs, `coverage.html`, `.claude/launch.json`.
- **Credentials**: passwords, API keys, tokens (GitHub, Figma, Anthropic, AWS), private keys, account cookies. Phone
  and account setup goes in `fixtures.md` as instructions, never as the secret itself.
- **Files over 5 MB.** Summarise them or keep them local.
- **Exports from other tools copied in whole**, such as another repo's source index, a knowledge base or a spec
  agent's case list. Knowledge goes in through the `domain-knowledge` skill (entries plus `source.json` and extracted
  text); other tools' cases are never copied into a table (AGENTS.md › What the repo is for).
- **Folders outside the layout**: features live in `library/<product>/<feature>/` (with `ios/`, `android/`,
  `specs/`), product facts in `library/<product>/knowledge/`, CyberLink-wide facts in `library/knowledge/`. Nothing
  else goes under `library/` (no `domain/`, `notes/` or per-person folders).
- **An approved table edited by hand**: `cases.csv` changes only together with its `manifest.json`, through the review
  page's Save.

**Leave nothing undecided (user, 2026-12-01).** Before a commit and push, go through everything `git status` lists,
not only your task's files. Each change or untracked file is either committed, or moved to the Trash when it is
throwaway (helper scripts, raw dumps you can regenerate), or kept local by a `.gitignore` rule when the rules above
keep it on this computer. Only the files of a task that is still running (a run on a phone, a segment still
writing) stay as they are. After the push, `git status` should be empty apart from those.

**Before you push, bring your branch up to date with main**, because two people often touch the same feature:

- **Rebase on `origin/main`** (`git fetch origin && git rebase origin/main`) and resolve every conflict. For generated
  files (`cases.html`, `cases.xlsx`, `control-trace.json`, `inventory.json`), take main's copy and rebuild them with the
  script that writes them (`export.ts`, `controls.ts`, `inventory.ts`); never hand-merge them.
- **If main approved a new version of a table you also changed** (the check names it), take main's `cases.csv` and
  `manifest.json`, apply your rows to a new draft based on it and Save it again on the review page. Your table becomes
  the next version (main's v14 → your v15). Two branches must never both ship the same version number.
- **Request IDs**: if main already uses your `REQ-` number in `requests.md`, renumber yours after main's last ID
  (and every place that cites it).
- **Shared code** (`scripts/`, `templates/`, skills): after the rebase run `npm run typecheck` and `npm test`, and
  `node scripts/sync-skills.ts` if you changed a skill (edit `.claude/skills/` only).
- **One topic per PR.** A table update, a script change and a knowledge import are separate PRs, so one can merge
  while another is still being reviewed.

## Further reading

- [`AGENTS.md`](AGENTS.md): repository rules and team preferences
- [`.claude/skills/spec-casebook/SKILL.md`](.claude/skills/spec-casebook/SKILL.md): the full workflow, coverage
  passes, run rules and file formats
- [`.claude/skills/figma/SKILL.md`](.claude/skills/figma/SKILL.md): the source read and the design check
- [`FIGMA-SOURCE-VS-FIGMA-AGENT.md`](FIGMA-SOURCE-VS-FIGMA-AGENT.md): how the figma skill compares with the Figma Agent
- [`library/pdr/ai-mini-drama/requests.md`](library/pdr/ai-mini-drama/requests.md): an example request ledger
- [`library/pdr/ai-mini-drama/ios/runs/RUN-PLAN-20261019.md`](library/pdr/ai-mini-drama/ios/runs/RUN-PLAN-20261019.md): an example phased run plan
- [`INVESTIGATE.md`](INVESTIGATE.md): ideas not yet implemented

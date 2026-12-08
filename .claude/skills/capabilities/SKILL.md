---
name: capabilities
description: Tell the person everything this spec agent v2 repo can do, and for each capability what it needs from them (information and files), which accounts, sign-ins and permissions, what equipment, what stays their decision, and whether this computer is ready for it. Use when someone types /capabilities, asks for help with the repo, asks "what can you do", "what does this repo do", "how do I start", "what do I need to run / file / convert …", or seems unsure which skill or page fits their goal. Ends by asking what they want to do and starting it. Not for answering a question about one feature's table or run (read that feature's files instead).
---

# What this repo can do

A guide, not a workflow: it shows the menu, checks this computer, and hands over to the skill that does the work.

## Steps

1. **Check this computer** (reading only, a second or two):
   `node scripts/capabilities.ts --json` gives each capability's id, whether it is ready, what is missing and how to
   fix it, and the products in this checkout. Never print or ask for a token's value.
2. **If the person already named a goal** ("I want to file the bugs from yesterday's run"), skip the menu: answer with
   that capability's card (step 4) and offer to start it.
3. **Otherwise show the menu**: the table under *Capabilities* as a short list, one line each (what it does, the
   skill or page, ✓ ready / ✗ what is missing here), then ask what they want to do. Use the question tool with the
   four groups as options (Tables and analysis · Runs on a phone · Bugs, verifies and reports · Design, Figma, AT and
   pages); the person's "Other" answer is free text. A second question narrows the group when it holds several.
4. **Give the card for the chosen capability**, from *What each one needs*: what to bring, the access it uses, the
   equipment, what stays theirs, what it makes and where, and one sentence they can say to start it. Add this
   computer's readiness from step 1, with the fix for anything missing. When a product is involved, name its standing
   rules with `node scripts/profile.ts <product>` (they win over a skill).
5. **Offer to start**: on a yes, load the named skill (or open the page from the pages server) and follow it. Starting
   is the person's call: nothing is run, filed, bought or signed in on from this skill.

Answer in the person's language (English or Traditional Chinese), plainly, without internal file paths unless they ask.

## Capabilities

| Group | Capability | Skill / page | Script id |
|---|---|---|---|
| Tables and analysis | Turn a spec (PM / Design / MX PDF, Figma link or Jira ticket) into a reviewed test-case table per platform; update it for a new spec; reuse an approved one | `spec-agent-v2` | `table` |
| Tables and analysis | Answer open questions, add a check or a standing rule, record a ruling | `spec-agent-v2` (request ledger) | `table` |
| Tables and analysis | Add domain knowledge (terms, product rules, PM decisions, debug menus, quirks) | `domain-knowledge` | `knowledge` |
| Tables and analysis | Compare the spec agent v2 with another tool's cases (on request only) | `spec-agent-v2` | `table` |
| Runs on a phone | Run a table on an Android phone, phase by phase, with logs, credits and screenshots per case | `spec-agent-v2` (run) | `run-android` |
| Runs on a phone | Run a table on the QA iPhone | `spec-agent-v2` (run) | `run-ios` |
| Runs on a phone | Recheck the open questions a run left not reached (only their rows; a Figma reading question is read in Figma) | `spec-agent-v2` (run) | `run-android` / `run-ios` |
| Runs on a phone | MUI phase: translations and truncation per language | `spec-agent-v2` (MUI) | `mui` |
| Bugs, verifies and reports | Draft eBugs from a run's failures and show them on a review page | `ebug-draft-generator` | `ebugs` |
| Bugs, verifies and reports | Dedupe, format-check and file the reviewed eBugs on a TR | `ebug-tr-filer` | `ebugs` |
| Bugs, verifies and reports | Verify a TR's bugs on its build and file the QA Report | `qa-report` | `qr` |
| Design, Figma, AT and pages | Design check: does the app match the Design, screen by screen | `figma` (conformance) | `design` |
| Design, Figma, AT and pages | Full Design Figma data (geometry, styling, text, variables, arrows) | `figma` (source) | `figma-data` |
| Design, Figma, AT and pages | Convert a finished table to an AT checklist (team sheet format) and pytest code | `at-conversion` | `at` |
| Design, Figma, AT and pages | Refresh the Dashboard's 「To do」 summary (done by itself after every completed run) | `whats-next` | `whats-next` |
| Design, Figma, AT and pages | Dashboard and pages: Cases, Progress, Results, Coverage, Design, AT, Settings | `node scripts/pages.ts` | `dashboard` |

## What each one needs

**Spec → table** (`spec-agent-v2`)
- Bring: the spec files (PM, Design, MX PDFs), the Figma links (a Kanban item: `SPEC:` is PM, `Guideline:` Design) or
  the Jira ticket link; the product and feature name; the platforms if not both (iOS + Android, or PC + Mac for
  desktop specs); for an MUI section, the implemented languages and the translation sheet. Each platform is its own
  feature: an update, ticket or ruling given for one platform changes only that platform's table.
- Access: Figma sign-ins on the two Figma MCP servers (Design account and PM account, the agent walks you through them
  once); without them the analysis runs PDF-only and catches up later. A Jira ticket link is read on the `atlassian`
  server (your own sign-in, README › Setup 5b), else paste its text. Reading a new PDF set needs a Mac.
- Stays yours: reviewing the draft on the Cases page and pressing Save; answers to open questions.
- Makes: `library/<product>/<feature>/<platform>/cases.csv` (the approved table) and its Chinese reading copy.
- Say: "Make the Android and iOS test cases for <feature> from these spec files." or "Run spec agent v2 on
  <Jira ticket link>" (the ticket's PM and Design links, text, attachments and comments are used, for the platform
  of the ticket's project).

**Run on a phone** (`spec-agent-v2`, run)
- Bring: which table and platform; the build under test or its TR (the build is downloaded from the TR's folder
  without asking); any fixture the feature's `fixtures.md` lists that the phone lacks.
- Access: the phone on USB (Android: USB debugging; iPhone: the Mac's WebDriverAgent setup); the app signed in (on
  Android the agent uses the phone's own Google account; passwords are always typed by you). Credits a row needs are
  spent without asking; purchases only on a test sheet.
- Equipment and time: one phone per run; a full run takes hours and is split into segments in fresh contexts. The
  seat size (Settings page) is asked once for usage estimates.
- Stays yours: sign-ins that need a password, anything the run marks BLOCKER.
- Makes: a run folder with `results.csv`, screenshots, logs and a report; the Progress and Results pages.
- Say: "Run the <feature> Android table on the phone." To recheck only what a run left open: "Do a run to check the
  open questions for <feature>." (the rows of the not-reached questions; the step that blocked them is tried first,
  and a question still blocked stays not reached with what was narrowed).

**MUI phase** (`spec-agent-v2`, MUI)
- Bring: the languages implemented and the translation sheet (else the run lists doubtful translations for you).
- Access: as a run; Android translations are read from the build's APK first.
- Say: "Run the MUI phase for <feature> on Android."

**eBug drafts and filing** (`ebug-draft-generator`, then `ebug-tr-filer`)
- Bring: the run (or findings) to draft from; the TR to file on and its build.
- Access: an eCL API token in `~/.ecl_token` (dedupe, filing, read-back).
- Stays yours: every decision on the review page (file or not, severity, owner); nothing is filed before it.
  Existing tickets are never commented on.
- Makes: a batch folder under `<platform>/ebugs/` with drafts, the review page, and after filing the bug codes.
- Say: "Draft the eBugs for the last run", then "file them" after the review.

**TR verify and QA Report** (`qa-report`)
- Bring: the TR code; which phones to use if several are connected.
- Access: the eCL token; the phone(s) with the TR's build (downloaded automatically).
- Stays yours: approving the QR review page before it is filed.
- Makes: a verify run folder, uploads of the evidence to each bug, and the filed QR.
- Say: "/qa-report <TR>".

**Design check** (`figma`, conformance)
- Bring: the feature and platform (it reuses the table's runs to reach each screen).
- Access: the Design Figma sign-in; on Android a re-signed debuggable build for view data; optionally the Figma REST
  token for full data in fewer calls.
- Stays yours: a Bug / OK / N/A decision with a reason on each item on the Design tab.
- Say: "Does the <feature> Android app match the Design?"

**Full Design Figma data** (`figma`, source)
- Bring: the Design Figma link. Access: the Design sign-in, and the REST token for the default route.
- Say: "Pull everything from the Design Figma for <feature>."

**Domain knowledge** (`domain-knowledge`)
- Bring: the note, document or explanation. Access: none. Originals stay on this computer; only summaries are committed.
- Say: "Remember that …" or "Take in these notes."

**AT conversion** (`at-conversion`; Android, and iOS where the product has an iOS AT repo)
- Bring: the platform and the priorities to convert (P1, P2, P3 or a mix); the team's checklist sample if the
  platform's format reference has none; for a product or platform new to AT, the AT repo's checkout (it is read
  into the product's AT reference: `scripts/at-reference.ts`).
- Access: none to convert; Jenkins / ReportPortal credentials only to read AT results on the Dashboard.
- Stays yours: confirming the checklist (Confirm AT) and any export into the AT repo.
- Say: "Convert the <feature> Android table to AT, P1." or "Convert the <feature> iOS table to AT, P1."

**To do** (`whats-next`)
- Bring: nothing. Access: none. It runs by itself at the end of every completed run and after a Save, a filing or an
  AT conversion; the page's 「Ask for an update」 leaves a request the next session picks up.
- Say: "Refresh the dashboard summary."

**Pages** (`node scripts/pages.ts`)
- The Dashboard opens on 「To do」: per product and platform, an agent's summary of the tasks to plan or do now
  for the versions under way and for AT, with comments from any reader.
- The Dashboard lists every product, platform and table; each table has Cases, Progress, Results, Coverage and Design
  tabs, and its AT pages once converted. Refreshing eBug or AT figures needs the eCL token or AT credentials.
- Say: "Open the dashboard."

## Rules this skill keeps

- Reading only: `capabilities.ts` checks presence, never values; nothing is installed, signed in on or changed
  without the person asking.
- When a capability is missing something, give the fix from the script (or README › Setup) and let the person choose
  whether to set it up now.
- Keep the menu and cards in step with the skills: when a skill is added or its needs change, update this file, the
  `CAPS` list in `scripts/capabilities.ts` and README › *Skills*.

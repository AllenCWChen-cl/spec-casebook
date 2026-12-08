---
name: ebug-tr-filer
description: File verified QA findings as real CyberLink eBugs — via the ECL web form on old-ASP TRs, or the IF3 REST API where the project has migrated. Builds the HTML review page for severity sign-off, dedupes against the whole pool with eBug Search, runs a pre-filing format check, fills every field, attaches screenshots, submits, and reads each bug back. Use when the user asks to post/file/create eBugs on TR, submit bugs to ECL, "automatically post the bugs", or to take an eBug draft file and actually raise the tickets. Also holds the Short Description format rule and the eBug description body rules. Never files findings that have not been verified on the build the TR is for.
---

**Before starting (2026-12-08).** Team preferences: `preferences/ebugs.md` (repo root; read it first).
Knowledge: read `node scripts/knowledge.ts <product>/<feature> <platform> --for ebug` once before the dedupe (the
app's names for screens, and decisions that make a finding not a bug); park any fact the work shows that no spec states (how the app behaves, a debug switch, a quirk, an element id, a ruling) the same turn with `node scripts/knowledge.ts <product>/<feature> inbox add "<text>" --from "<who, where>"`; never process it mid-task (the `domain-knowledge` skill does, at the wrap-up or when asked).

## Read first

1. **The product's own rules:** `node scripts/profile.ts <product>/<feature> ebug-tr-filer` (templates, pools, accounts
   and past filing decisions of that product's team). Where they differ from this skill, they win.
2. **The shared eBug rules:** `references/spec-agent-v2-overlay.md`, rules 1–8 (one action per step, Spec Link,
   attachments and logs, filing account memory, no `[UX]` except a PM decision, no comments on existing tickets,
   dedupe per OS, MUI tags). Nothing that breaks one is filed.

- **Findings** come from running the approved cases in `library/<product>/<feature>/<platform>/cases.csv`: each names the
  failed case ID(s) and their Spec Ref requirement(s).
- **Files** stay in the feature folder: run evidence in `library/<product>/<feature>/<platform>/runs/<YYYY-MM-DD>/`; drafts,
  review page, upload frames and `filed_bugcodes.json` / `.md` in `library/<product>/<feature>/<platform>/ebugs/<YYYY-MM-DD>/`.
- **Device control:** `scripts/device.ts` (spec-agent-v2 `references/run.md`).
- **Python packages:** standard library only, except `make_filing_sheets.py` (Pillow; `pip install -r
  requirements.txt` in a venv, see the README).


# eBug TR Filer

## What this does

Takes a set of **verified** findings and files them as real eBugs on `ecl.cyberlink.com`, one
per finding, linked to a Testing Request. Two paths, chosen by which ticket system the TR is on:

- **Old ASP TR** (3-digit serial) — drive the ECL web form: set the two dropdowns, fill Version /
  Build / Severity / BugBelong / Short Description / Description, attach screenshots through the
  native file dialog, submit, record the BugCode. This is still the common case.
- **IF3 TR** (4-digit serial) — `POST /api/TSR/Ebug/Create`, then upload the screenshots with
  `ecl_if3.py upload` (`POST /IF3/ebug/api/public/Attachment/code/{BugCode}` with
  `formDataPath=$.UploadFiles`) from the shell — no browser. See `references/api-filing.md` and
  *IF3 attachments over the API* (`references/web-form.md`).

Either way this skill owns the **Short Description format**, the **description body rules**, the
**HTML review page**, the **pre-filing format check**, and the **read-back**.

`ebug-draft-generator` writes the text. This skill posts it. They are separate on purpose:
posting sends a NewCreated email to Creator, PM(s) and PL(s) for every bug, and cannot be undone.

## Reviewer rules and the UX basis rule (2026-10-21) — apply to every batch

Rules 1–7 in `references/spec-agent-v2-overlay.md`; `check_ebug_format.py` enforces them and nothing that fails them is
filed. Beyond them: `→` chains also break rule 1; a reviewer-approved missing link is passed as `--no-link-ok <key>`
and recorded in `decisions.md`. The basis rule (what an expectation rests on decides tag and owner) is in `ebug-draft-generator/references/owner.md`; every
`[UX]` card needs the reviewer's **UX check** before filing (*UX entries — make them impossible to miss*).

## Hard preconditions — check all five before filing anything

1. **The user has signed in to ECL themselves.** Never type credentials. Navigate to the TR URL;
   if it redirects to the sign-in page, stop and ask the user to sign in in the browser pane.
2. **The findings were verified on the build the TR is for.** Read the TR header for
   `Build: <version>.<build>`. If the findings were verified on an earlier build, say so and ask
   before filing — a finding may already be fixed. Re-verify rather than assume.
3. **Severity and BugBelong are signed off by the user, per finding — via the review page,
   not a chat table.** Build the HTML review artifact described in `references/review-page.md`,
   publish it, hand over the link, and **stop the run there**. Do not file, do not keep testing,
   do not ask a follow-up question — wait for the user to come back with decisions. This is a
   hard stop, not a checkpoint you may talk past.
4. **The findings were re-verified on the device, by you, this run.** See *Verifying on the
   device* below. A finding copied out of a report is a claim, not evidence.
5. **Dedupe against already-filed bugs.** Preferred: query `TSR.EbugSearch` through the IF3 API —
   it searches the **whole** pool, old ASP tickets included, so it closes the gap a stale CSV leaves.
   Fall back to a fresh `EbugDownloadCSV.xls` export. See `references/dedupe.md`.

## Verifying on the device — do not file from a report

**Never file a finding you have not re-exercised yourself on the build the TR names.** Reports go stale between
builds (2026-09-09: a newer build had grown a rejection path no report mentioned). A finding that reproduces is a
bug; a finding copied forward is a guess. Drive the phone with `scripts/device.ts` as in the spec agent v2 skill's
on-device run. Any credit claim comes from **Mine → Credits → Details** (`device.ts ledger`), matched by feature
name *and* minute — the account is shared, so other devices burn credits too.

**Run a positive control for every "it does nothing" finding**, in the same screen state, before calling it a
defect — the same drag with the toggle On, the sibling menu item on the same clip. Without it you cannot tell a dead
control from a dead transport.

Record each verdict as CONFIRMED / did-not-reproduce / not-re-verified. **Only CONFIRMED items reach
the review page.** Say plainly which findings you never got to; "not re-verified" is not a verdict
and must never be quietly folded into "not a bug".


## References — read the one the task needs

| File | Read it for |
|---|---|
| `references/spec-agent-v2-overlay.md` | Always first: the shared eBug rules 1–8, also read by `ebug-draft-generator` |
| `references/filing-run.md` | The run in full: *Order of work* (10 steps), *Spec links* (from Figma in the browser pane), *Traps* |
| `references/short-description.md` | The Short Description: format, feature name, tags, correcting one after filing (shared with `ebug-draft-generator`) |
| `references/review-page.md` | Building the review page: the draft file as source, layout, UX entries, the evidence strip |
| `references/dedupe.md` | Dedupe by API, reading the eBug export, searching without burning context |
| `references/format-check.md` | The pre-filing format check: the command and every check it makes |
| `references/web-form.md` | The browser-form path: *The form*, field map, marking the problem area, attaching screenshots, *IF3 attachments over the API* |
| `references/api-filing.md` | The IF3 REST API path: old vs new ticket, what it can do, auth, creating a bug, the filing commands |
| `references/if3_api.md` | IF3 endpoint reference |
| `references/accounts-and-after.md` | Who is filing (Creator vs token), and after filing (`export-filing`, BugCode links) |
| `HISTORY.md` | Why a rule exists: the batch or ticket that showed it. Not needed to file |

| Script | What it is |
|---|---|
| `scripts/check_ebug_format.py` | the pre-filing validator; run it on every batch |
| `scripts/ecl_if3.py` | the IF3 REST client — `preflight` / `create` (Creator-verified) / `assign` / `resolve` / `codereview` / `buildresolve` / `readback` / `export-filing`. Stdlib only; token from `~/.ecl_token` |
| `scripts/ecl_query.py` | **searching, without spending tokens** — `bugs` / `bug` / `tr` / `comments` / `dedupe` / `calibrate`. Use this instead of the MCP for anything repetitive |

Paths are relative to this skill's folder (`.claude/skills/ebug-tr-filer/`, Codex: `.codex/skills/ebug-tr-filer/`).

## Order of work

Each step in full: `references/filing-run.md` › *Order of work*.

1. Identify the ticket system: 4-digit TR serial = IF3 (API), 3-digit = old ASP (web form) (`references/api-filing.md`).
2. Read the TR: build, OS Language, `ProductID` / `TemplateID` / `ParentTRCode`. The eBug template is the TR's own,
   never a shared pool unless the user names it.
3. Re-verify every finding on the device against that build (*Verifying on the device*).
4. Dedupe against the whole pool (`references/dedupe.md`).
5. **Build and publish the review page, hand over the link, and STOP.** Wait for the user
   (`references/review-page.md`).
6. On their decisions: rewrite the bodies in the draft file, `drafts_to_bodies.py`, then the red-boxed frames
   (*Marking the problem area*, `references/web-form.md`).
7. Run the pre-filing format check to zero errors (`references/format-check.md`).
8. File the **first** bug end-to-end and read it back from the server.
9. If that read-back passes, file the whole batch without stopping or asking again.
10. Read the batch back and write the deliverables (*After filing*, `references/accounts-and-after.md`).

**Step 5 is the only hard stop.** Steps 7 and 8 are self-checks, not questions for the user. Read
`references/filing-run.md` › *Traps* before the first submit: every submit emails Creator, PM and PL, the create form
has no draft state, the ECL session expires silently, and the API has no idempotency.

## The form

Moved to `references/web-form.md` (*The form*, *IF3 attachments over the API*); `ecl_if3.py` points here.

## The Short Description

`<PREFIX> <VERSION> - [<source>][<type>] <Feature>: <symptom>`, every part mandatory except `[<type>]`. The prefix is
the product's (`product.json` › `<platform>.short_prefix`), the feature name is the app's own, and the whole string is
at most 140 characters. Full rules, tags and how to correct one after filing: `references/short-description.md`.

## Writing the body

The body format is owned by `ebug-draft-generator` (`references/entry.md`, *The body must be scannable*) and is not
repeated here. In one line: **Result and Expect Result are each one English sentence (≤120 chars) plus one
正體中文 `摘要：` line; Note is `Device:` / `Spec Link:` / `Basis:` / `<Claude Reviewed>` only.** Everything that
used to follow the first sentence — reproduction counts, controls, comparisons, impact — lives in the
draft's QA note and on the review page, not in the ticket.

**Exception: a comparison the reviewer asks for (user, 2026-11-25).** When a decision's note asks for a
comparison in the ticket (e.g. sheet text vs app per language), the Note gets a `Comparison: <what is compared>`
line followed by one `- <item>: sheet 「…」 / app 「…」` row per line; `check_ebug_format.py` accepts those rows and
does not count them against the Note cap.

Rules that still apply here, because they are about *filing* rather than wording:

- **Write it from the repro you actually performed**, not from the draft.
- **Attachment filenames carry the version prefix** (`16.8.0_<slug>.jpg`) and every inline
  `{filename}` must match a file that is actually attached.
- When the reviewer's context note re-frames a finding, rewrite the sentence — do not append the note.

## Pre-filing format check — run it, every batch

Filing is irreversible and emails three people per ticket, so the whole batch is checked before the first submit:
`python3 scripts/check_ebug_format.py upload/bodies.json --product <PREFIX> --version <VERSION> --upload-dir upload/`
must exit with zero errors. The full list of checks, the flags and what to do when one fails:
`references/format-check.md`.

## Spec links

An entry that needs a `Spec Link:` with no URL on record gets it from Figma in the built-in browser pane, never
`Spec Link: none`: `references/filing-run.md` › *Spec links*.

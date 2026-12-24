# Answering questions about Spec Agent v2

Start with the question. Use the relevant source below, name the scope and give the answer with a link to
the evidence. For an inventory, say which checkout you counted. For a case, identify the platform, table
version or draft, and run or build when relevant. Keep missing evidence explicit. These lookups need no
device session, server start, sign-in or filing. Replace placeholders in commands run from the repo root.

## Which features have approved cases or drafts?

Run [`node scripts/status.ts`](../../../../scripts/status.ts). Each record is a feature **and platform**.
Group by product and platform. Count distinct feature paths separately if asked for features. A null version
means no approval, and `open_drafts` excludes drafts in the manifest's approval history. A table can have
both an approved version and open drafts. The case count belongs to the approval. For draft counts, read
that draft's `draft.csv` with [the CSV reader](../../../../scripts/lib/csv.ts) and identify proposed removals.

For one feature, follow [the repo instructions](../../../../AGENTS.md) for its topic and platform.
Check `node scripts/profile.ts <product> <skill> --platform <platform>` and read the relevant brief with
`node scripts/knowledge.ts <product>/<feature> <platform> --for <purpose>`. Use `analysis`, `run`, `ebug`,
`verify` or `at` for the purpose. The table folder is `library/<product>/<feature>/<platform>/`.

## Which runs or reviews still need attention?

Start with the platform records returned by `node scripts/status.ts`. Check each open draft's
`draft.csv` and decisions, pending answers and new-case notes separately. For tests, inspect each
relevant `runs/<run>/results.csv` and the plan it belongs to. Separate full runs, rechecks, verification,
Design and MUI work. Skip scratch directories. Use recorded times and the requested round to identify
the latest applicable run. A folder name or file modification date alone can mislead after a checkout.

Report remaining Not run and Inconclusive cases, gate-blocked retests, unfinished wrap-up steps and any
pending review or filing decisions separately. Compare the plan and report with the
[completion rules](../../../../scripts/lib/run-finish.ts) for the run's date. Missing files in this
checkout do not prove no work happened elsewhere. See [run diagnostics](troubleshooting.md) for
single-run checks and [Dashboard status](metrics-and-status.md) for combined counts.

## What did Save approve, and what changed?

- Check [the review server](../../../../scripts/review.ts) and the table's `manifest.json` for the approved
  version, date, draft and spec set. Compare `cases.csv` and `requirements.md` with the previous
  `history/v<N>.csv` and `history/v<N>-requirements.md` by ID. A save from a different draft archives
  the prior version. Saving the same draft again updates that version.
- Use `drafts/<id>/update-plan.md`, `draft.csv` and `decisions.json` to separate proposed changes from saved
  decisions. A direct edit's decisions go under `history/`. **+ Add case** creates a note. After Save,
  `new-case-notes.json` tracks work for a later draft. **Save answers** records reviewer replies separately.
  For a refused Save, see [troubleshooting](troubleshooting.md).

## Which questions are still open?

- Across the library, [`node scripts/kc-pm.ts --dry-run`](../../../../scripts/kc-pm.ts) uses the newest open
  draft per platform when available, otherwise the approved requirements. Separate proposed PM messages,
  older questions for review, holds and exclusions. This local inventory sends nothing.
- For one table, match the open questions in `requirements.md` with `question-status.json` and
  [`node scripts/questions.ts <product>/<feature> <platform> --all`](../../../../scripts/questions.ts).
  Add `--draft <id>` for draft wording. The command shows reviewer answers and tagged PM questions.
  Omit `--all` for replies still awaiting action. “No open answers” can still mean there are unanswered questions.
- Use the [question outcomes](../../spec-agent-v2/references/ebugs.md) to explain the difference. A team
  reply can await application. A device check can be determined, filed, not reached or awaiting filing.
  PM decisions can remain pending after a completed run. Confirm a Knowledge Center number before
  reporting submission.

## Why does a particular case exist, and what actually happened?

1. Find its ID in the English `cases.csv` or the named draft. Follow **Spec Ref** into the corresponding
   `requirements.md`, then the cited board, rule or feature-level `requests.md` entry. For gaps, see
   [the analysis rules](../../spec-agent-v2/references/analysis.md) and the draft's “Not added” list.
2. [Coverage](../../../../scripts/coverage-page.ts) at `…/coverage/#case=TC-012` links a case to its
   requirements, controls and arrows. For proof, check the matching run's `taps.jsonl` and screenshot.
3. Read `runs/<run>/run-state.md` for the build and `results.csv` for the recorded expectation, actual result,
   disposition and evidence. A carried failure points to the run that exercised it. Check `observations.md`
   for findings outside a row. [Latest results](../../../../scripts/results-page.ts) can combine runs.
   Use the named run when asked about one build.

## Why is a failure missing from the eBug drafts or QA Report?

- Look in the matching `ebugs/<batch>/` for draft entries, `dedupe.txt`, decisions and `filed_bugcodes.json`.
  Several cases can describe one defect. A same-platform duplicate can link to an existing ticket. A closed
  defect that recurs needs fresh review. A carried failure gets no new draft. Follow the
  [filing rules](../../ebug-tr-filer/references/spec-agent-v2-overlay.md). A mention alone proves no filing.
- For a [QA Report](../../qa-report/SKILL.md), check the Testing Request's build and creator scope, including
  any product or user override. Compare `qr-draft.json` with `qr-receipt.json` if available. Hold rows stay
  unverified and are omitted from the filed report. Filing approved OK and Fail rows can change ticket
  workflow. Never comment on, reopen or reject an existing ticket while investigating.

## Which rule applies, and why?

Check [the shared rules](../../../../AGENTS.md), the relevant topic in `preferences/` and the owning skill.
The product profile takes precedence over skill defaults. Use [the team's history](../../../../AGENTS-HISTORY.md)
or the skill's `HISTORY.md` for the original reason. For code changes, `git log -p -- <path>` shows committed
edits and `git diff HEAD -- <path>` shows local tracked edits. Explain only reasons the evidence supports.

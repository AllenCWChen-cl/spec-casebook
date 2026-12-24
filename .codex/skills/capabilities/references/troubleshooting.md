# Troubleshooting without changing the work

Identify the failing step, exact message, platform and relevant draft or run. Start with saved evidence.
For a read-only investigation, avoid commands that refresh caches or contact other systems.
Leave edits, servers, devices and remote records alone. See [the question guide](repo-questions.md) for scope and paths.

## Save is disabled, refused or stale

1. Check the [Cases controls](../../../../templates/table.html). A working copy needs a change before
   Save is enabled. Fill in missing Action and Expected Result fields on retained rows before saving.
   **Save answers** has its own button and requires a changed answer.
2. A 403 can mean the request came from another computer. Only the working checkout's host can save
   the review. Hub pages are read-only for approvals. A remote reviewer can use **Copy decisions**.
3. A [409 response](../../../../scripts/review.ts) means the approved version or source rows changed.
   The server refused the stale write. In the changed-rows prompt, **Cancel keeps edits** and **OK discards
   them**. Preserve edits with **Copy decisions**, including new-case notes. Copy any unsaved answers
   separately. Compare with the current version before reapplying decisions. Never clear browser storage
   or reload away a reviewer's edits to resolve a conflict.

## A table or page is missing

- Check `node scripts/status.ts` and the [page routes](../../../../scripts/pages.ts). Confirm the checkout,
  port, platform and draft. The table route is `/<product>/<feature>/<platform>/cases/`. Insert
  `draft/<id>/` before `cases/` to select a draft. Draft Cases and Coverage can differ from the approved
  views. Progress needs a run plan and a draft with `phases.json`. Results needs a run's `results.csv`.
- For a misplaced release, compare the platform's entry in the feature's `release.json` with the product's
  `releases.json`. See [Dashboard status](metrics-and-status.md) for version and title mismatches.
- A page process can go idle and wake on the next visit. Check the reported URL and exact error first.
  Starting the server can trigger background work. Leave user-started servers running.

## Coverage is empty or a control lacks proof

Check the [coverage inputs](../../../../scripts/coverage-page.ts) for this spec set. A PDF-only analysis
may have `extracted/figma-pending.json` and no `inventory.json`. Check the selected table or draft for
`control-trace.json`. For a missing board image, look for the board in `extracted/figma/shots.json`
and check the referenced file. For a missing tap, compare the row ID and run with `taps.jsonl`.
See [coverage status](metrics-and-status.md) to distinguish a missing row from a row that ran without proof.

For a requested table validation, [`node scripts/check.ts <product>/<feature> <platform>`](../../../../scripts/check.ts)
accepts `--draft <id>`. Separate errors from warnings. Its roadmap check can trigger a
[background TR lookup and cache write](../../../../scripts/lib/tr-info.ts). Use existing diagnostics for offline questions.

## A run appears stuck or incomplete

Use `node scripts/run-log.ts <run dir> <command>` with one of these [inspection commands](../../../../scripts/run-log.ts).

| Question | Command | Read |
|---|---|---|
| Where did it stop? | `next` | Last checkpoint, next unrun row and Inconclusive recovery queue |
| What failed or was blocked? | `summary` | Results, dispositions, recorded reasons and carried cases |
| What depends on an earlier failure? | `retest` | Cases flagged for retest after a failed prerequisite |
| What remains after testing? | `wrapup` | Recorded steps and reasons, with no step argument |
| Is the phase finished? | `finish` | Missing work and separately reported steps marked `not-done` |

Compare the last checkpoint with `activity.log` and recorded waits. The [watchdog](../../../../scripts/run-watchdog.ts)
normally flags 20 minutes of inactivity and allows extra time for a longer explicit wait. Check usage-limit
waits before diagnosing a stall. Missing required behavior fails its own case. Dependent cases can be
Blocked. Inconclusive means evidence is incomplete. The [finish check](../../../../scripts/lib/run-finish.ts)
can fail even with every row recorded. Exit 1 lists missing work. A recorded `not-done` step can coexist
with exit 0, so disclose it. The command leaves run records unchanged but can update the local
[Codex usage cache](../../../../scripts/lib/codex-usage.ts). For a strict no-write review, inspect
`report.md`, `results.csv`, the run plan and `wrapup.json` directly. Leave retries and regeneration to the run workflow.

## Screenshots or translated text are missing

- In [Results](../../../../scripts/results-page.ts), select the exact run and clear filters. Resolve each
  `Evidence` path against its run folder. Originals may be on the run computer, a hub may have only a
  thumbnail, and older media may have been moved under the [retention rules](../../../../AGENTS.md).
  Report missing proof without inferring an outcome.
- [`node scripts/zh-copy.ts <product>/<feature> <platform> status`](../../../../scripts/zh-copy.ts)
  distinguishes stale and missing Chinese reading copies. Insert `--draft <id>` before `status` for a draft.
  Edited rows can show English until the copy is refreshed. App translations use the separate MUI workflow.

## A desktop table has no execution option

[Spec Agent v2](../../spec-agent-v2/SKILL.md) supports drafting, review and approval on PC and Mac.
There is no desktop run driver in this repo. For mobile setup issues, read only the requested platform's
[Android](guides-android.md) or [iPhone](guides-ios.md) guide.

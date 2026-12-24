# Development, history and collaboration

## What changed, and why?

Use `git status --short --branch` to identify the checkout and local work, including new files.
`git log -n 10 --oneline` shows recent commits. Narrow history with `git log -- <path>` and compare
tracked working changes with `git diff HEAD -- <path>`. Read only relevant, non-sensitive output.
Use `git log HEAD..origin/main --oneline` for the last known upstream changes if that ref exists.
Label the ref as local unless just refreshed. A hub can run a different revision.

For intent check [the rule history](../../../../AGENTS-HISTORY.md), the relevant skill's `HISTORY.md`,
the feature's request ledger and the original change. For current behavior trace the executing path
and its tests. [Investigation notes](../../../../INVESTIGATE.md) can describe ideas or earlier stages of
work now implemented. [The Figma comparison](../../../../FIGMA-SOURCE-VS-FIGMA-AGENT.md) describes one
comparison. Do not turn a proposal, a dated measurement or an old limitation into a current guarantee.

## Where would I make a change?

Start at the [script index](../../../../README.md#scripts). Search by command name, error text or UI label,
then follow imports to the module that reads or writes the field. Use `git grep -n -F "search text" -- scripts`
for tracked sources. Check untracked work separately. Give the caller, owner, affected records and closest test.

| Question | Source | Examples of tests |
|---|---|---|
| Table validation, review, translations | [Validator](../../../../scripts/check.ts), [review](../../../../scripts/review.ts), [table template](../../../../templates/table.html) | [Save conflicts](../../../../scripts/test/review-save.test.ts) |
| Run accounting and repeat tests | [Ledger](../../../../scripts/lib/run-ledger.ts), [comparison](../../../../scripts/run-compare.ts), [replay](../../../../scripts/lib/replay.ts) | [Run comparisons](../../../../scripts/test/run-compare.test.ts), [replay](../../../../scripts/test/replay.test.ts) |
| Dashboard or pages | [Page rules](../../../../scripts/PAGES.md), [server](../../../../scripts/pages.ts), [data builders](../../../../scripts/lib/boards.ts), matching template | [Pages](../../../../scripts/test/pages.test.ts), [live data](../../../../scripts/test/live.test.ts), [release views](../../../../scripts/test/released-versions.test.ts) |
| Shared hub | [Hub commands](../../../../scripts/hub.ts), [transfer logic](../../../../scripts/lib/hub.ts) | [Hub tests](../../../../scripts/test/hub.test.ts) |
| A rule or capability | [Skill rules](../../../../AGENTS.md), [catalog](../../../../scripts/lib/capabilities.ts), [presence checks](../../../../scripts/capabilities.ts) | [Skill checks](../../../../scripts/test/skills.test.ts), [readiness](../../../../scripts/test/capabilities.test.ts) |

For questions about another script, inspect its header, argument parsing and call sites. Some top-level
scripts are worker helpers. Check the documented prerequisites before suggesting a command. Never invoke
an unfamiliar script to discover its help. Some default commands write files or contact services.

## How do I change or verify a skill?

1. Edit only under `.claude/skills/`. Keep product rules in the appropriate profile and device details
   in the platform guide. For a new workflow, add its ID in the catalog, a menu row, card, guide and
   README entry. For a new question topic, add a linked reference. Questions need no machine check.
2. Document each top-level TypeScript tool in the first column of the README Scripts section, including
   internal helpers with their callers. Link local sources with relative Markdown links. Put concrete
   command examples in code spans or fenced blocks so they can be checked.
3. `node scripts/skill-lint.ts` checks references, examples and catalog coverage statically.
   `node scripts/sync-skills.ts --check` lists mirror drift. When editing, review differences and run
   `node scripts/sync-skills.ts` to copy the source tree to Codex. It can remove mirror-only files.
4. Use Node 22.18 or newer. Check [package scripts](../../../../package.json). For authorized code changes,
   run `npm run typecheck` and `npm test`, plus any relevant checks from the owning skill. For a focused
   test use `node --test scripts/test/skills.test.ts`. For page changes follow [page checks](../../spec-agent-v2/references/page-checks.md).
   A documentation check cannot verify credentials, device readiness or a live workflow.

## Why did a push fail, and how are conflicting versions handled?

[The pre-push check](../../../../scripts/pr-check.ts) compares the committed branch to its base and normally
fetches first. `--no-fetch` uses the local ref. Check the working tree separately. Inspect the specific
blocker before suggesting a remedy. Large files, ignored evidence, secrets, overlapping request IDs and
unreviewed table edits need different fixes. Never print matched secrets.

For a requested contribution follow [the contribution rules](../../../../README.md#contributing) and
[PR checklist](../../../../.github/pull_request_template.md). Preserve local changes. If main advanced the
same table, reconcile the intended changes in a draft based on the new approval, then review and Save.
Regenerate derived files and resolve request number collisions across all references. A history question
alone authorizes no fetch, rebase, commit or push. See [the weekday digest](automation-and-schedules.md)
for GitHub mentions, distinct from updating a fork or syncing data to the hub.

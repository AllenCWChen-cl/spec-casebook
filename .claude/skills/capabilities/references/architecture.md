# How Spec Agent v2 works

## How does a spec become a test?

Follow one product, feature and platform at a time. Use the feature's generated README as a starting index.
Check the underlying files for the requested version. Every platform has its own approval and run history.

| Stage | Authoritative input and result | Where to trace it |
|---|---|---|
| Intake | Spec files and links → `specs/<date>/spec-set.json` and `extracted/`. A matching fingerprint can reuse the approval. | [Fingerprint](../../../../scripts/fingerprint.ts), [spec sets](../../../../scripts/lib/specs.ts), [intake rules](../../spec-agent-v2/references/reading-the-spec.md) |
| Analysis | Board notes, arrows, controls, standing requests and knowledge → requirements, draft rows and update plan | [Analysis](../../spec-agent-v2/references/analysis.md), [draft creation](../../../../scripts/new-draft.ts), [validation](../../../../scripts/check.ts) |
| Review | Reviewer decisions → `cases.csv`, `manifest.json` and version history. English is authoritative. HTML, spreadsheets and Chinese text are views. | [Review](../../../../scripts/review.ts), [exports](../../../../scripts/lib/exporter.ts), [Chinese copy](../../../../scripts/zh-copy.ts) |
| Execution | Approved rows, fixtures and phases → per-run results, evidence, observations, usage and wrap-up checks | [Segment brief](../../../../scripts/lib/segment-brief.ts), [run log](../../../../scripts/run-log.ts), [completion checks](../../../../scripts/lib/run-finish.ts) |
| Findings | Failures → reviewed eBug drafts and filing records. A TR verification has its own evidence, report and receipt. | [eBug workflow](../../spec-agent-v2/references/ebugs.md), [QA Report](../../qa-report/SKILL.md) |
| Automation | Finished table and run evidence → checklist and code under `at/<platform>/<product>/<feature>/`. Confirmation, export, job linking and execution are separate events. | [Conversion](../../at-conversion/SKILL.md), [job results](../../../../scripts/lib/at-results.ts) |

A Design check can also start with a Design link alone. It can reuse run captures or follow the Design's
arrows. Consult [the Figma skill](../../figma/SKILL.md) when one Design serves several features.
A requirement gap found on a run or during a Design check returns to draft review.

## Which file controls this behavior?

| Scope | Check |
|---|---|
| Repository | [AGENTS.md](../../../../AGENTS.md) points to topic preferences and skill instructions. [CLAUDE.md](../../../../CLAUDE.md) refers to the same rules. |
| Product | `library/<product>/product.json` defines identifiers, platforms, integrations and defaults. The [profile loader](../../../../scripts/lib/profile.ts) selects preferences, skill rules and the applicable platform override. The profile wins over shared skill guidance. |
| Feature | `feature.json` can specify log patterns and app setup, `mui.json` selects languages and `release.json` maps roadmap items by platform. See [feature configuration](../../../../scripts/lib/feature-config.ts) and [roadmap links](../../../../scripts/lib/roadmap-links.ts). |
| Product facts | [Domain knowledge](../../domain-knowledge/SKILL.md) uses company, product and feature scope. The narrowest applicable fact wins. Check the platform, status, evidence and superseded entries. |
| Device and run | Use the platform's `fixtures.md`, the run plan, `run-state.md` and its named phases file. Each [segment runner](../../../../.claude/agents/segment-runner.md) receives a brief for just its work. |
| Machine and browser | [Local settings](../../../../scripts/lib/settings.ts), [older state names](../../../../scripts/lib/legacy-names.ts), [browser preferences](../../../../scripts/settings-page.tpl) and the hub's address have different owners. See [data and sharing](data-and-sharing.md). |

Inspect only the necessary non-secret fields. For an unexpected default, find the loader and follow the
actual fallback order. A documented setting can be absent in a particular checkout.

## How does a page get its data?

[Pages](../../../../scripts/pages.ts) serves the Dashboard and opens table processes on demand.
Start with the visible label in the relevant template. Trace the data field back to its builder and inputs.
For example, a result count goes from [the Dashboard template](../../../../scripts/boards-page.tpl) to
[the table tally](../../../../scripts/lib/boards.ts) and [eBug resolutions](../../../../scripts/lib/closed-bugs.ts).
Check [metrics and status](metrics-and-status.md) before comparing views. For a system diagram or change
proposal, label the boundary between the checkout, external services and hub explicitly.

## What cannot run here?

- PC and Mac tables support drafting, review and approval. The [workflow references](../../spec-agent-v2/SKILL.md)
  list no desktop execution driver. A configured platform does not imply device execution support.
- Standard table runs use one phone. Parallelizing a single table across phones is an investigation.
  Check separate [verification rules](../../qa-report/SKILL.md) for a TR involving multiple phones.
- The team runs the exported AT suite in its own environment. Local conversion alone establishes no AT result.
- For any other support question, verify the entry point, product configuration and tests. Distinguish a
  missing prerequisite from a missing implementation. Check [development](development.md) for plans and history.

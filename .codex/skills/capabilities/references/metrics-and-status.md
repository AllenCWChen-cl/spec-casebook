# Dashboard numbers and status

Match the product, platform, version, run or period and Dashboard host. Give the source and reading date.
Flag missing data. Commands assume the repo root and placeholders replaced.

## Why do the Dashboard and a run's CSV disagree?

- **Running** means the latest run recorded a result or activity within 20 minutes. Its Dashboard counts
  start at zero and follow that run's recorded results. Select the named run in Results to check its CSV.
- **Latest results** takes the newest recorded result across runs for each case still in the approved table.
  A later **Not run** leaves an earlier result in place. MUI counts separately.
- A Fail can display as Pass after all linked defects are verified closed or ruled out. An open or unread
  ticket, Postpone, Won't fix or a new failure after a verified fix can keep it Fail. Blocked stays Blocked.
  The [tally](../../../../scripts/lib/boards.ts) and [eBug rules](../../../../scripts/lib/closed-bugs.ts)
  leave the original CSV intact. For time, waits and tokens, see [run-analysis](guides.md#run-analysis-usage-time-and-results-by-case-or-segment).

## Does coverage mean a test passed?

**Pressed (tap proof)** means a logged tap matched a control. **Pressed (row ran)** means a linked row
ran with Pass, Fail or Inconclusive and no matching tap proved the press. An arrow is walked when its
requirement's row runs. Check the case in Coverage for its requirement and board, then Results for the
actual outcome. **No row** indicates a gap in the table. **Planned**, **Blocked** and **Excluded** have
different causes. Check the [coverage rules](../../../../scripts/coverage-page.ts) and the reason on the board.

## Why is To do stale, missing a release or showing this owner?

- `node scripts/summary.ts <product> <platform> show` gives the saved summary. Compare the facts in
  `library/<product>/summary.<platform>.json` with current records. A new result, build, request or unread comment
  can make a rewrite due. [Summary tests](../../../../scripts/test/summary.test.ts) give examples.
- Check `node scripts/roadmap.ts <product> show <platform>` for upcoming GMs. To do includes the next GM
  even without a table. Later releases need a table or draft. Check the feature's platform entry in
  `release.json` against the product's `releases.json` and `skipped.json`. Past GMs and skipped items
  leave the work list. See [roadmap links](../../../../scripts/lib/roadmap-links.ts).
- `node scripts/summary.ts <product> <platform> owner <feature>` shows where the owner came from.
  A manual assignment wins over eBug filers. Unassigned QA work and AT build results can have separate
  [platform owners](../../../../scripts/lib/summary.ts). Passing names changes the assignment.

**For offline questions**, use the saved files and commands above. `summary.ts due`,
`summary.ts <product> <platform> facts` and `roadmap.ts <product> links` diagnose changes or missing links but can trigger
a [background TR lookup and cache write](../../../../scripts/lib/tr-info.ts). Roadmap fetch contacts the
sheet even with `--dry-run`.

## Why is my AT table on two tabs or missing from the suite total?

An unconfirmed conversion appears on both tabs. Confirmation moves it to Regression (AT). Check
`regression.json` for the platform mark and `at.json` for a job or suite folder. Compare the same completed
build. The [Dashboard](../../../../scripts/lib/boards.ts) subtracts linked table tests shown separately from
the suite row to avoid double counting. **Broken** means an interrupted test, distinct from an assertion
failure. See the [result mappings](../../../../scripts/lib/at-results.ts) and [examples](../../../../scripts/test/at-results.test.ts).

Use [`node scripts/regression.ts`](../../../../scripts/regression.ts) alone to list saved states. Adding just
a feature and platform **marks the table as AT**. A refresh queries external services and can save links.

## Why is a release red or pending?

Use `node scripts/quality.ts <product> <platform> --cached --json`. Find the version's `checks`, values and
limits. Read the platform's `kpi` in `product.json` alongside the [current defaults](../../../../scripts/lib/quality.ts).
Any missed check gives red. A pending check with no misses gives amber. All met gives green.
Unreleased versions have no light. Check the active checkout and product overrides before quoting
severity thresholds or tolerances. Report the previous comparison version and the date of the snapshot.

- **D+7 and D+30** use the first 7 and 30 days from launch. Crash-free users are
  `100 × (1 − sum(affected users) / sum(users))` across the daily readings. Check day coverage.
  The separate crash rate uses crashes per session, or the rate supplied by the source.
- **Defect removal efficiency (DRE)** uses `100 × before / (before + escaped)`. Here `before` counts
  the version's QA findings that did not escape and `escaped` counts CS eBugs. With no pre-release
  findings, the calculation returns no figure. Never treat missing inputs as proof of a pass.

## Why don't weekly CS issues match CS eBugs?

[Weekly reports](../../../../scripts/lib/cs.ts) retain their own periods and units. Keep tickets, reviews
and cumulative suggestion counts separate. A missing week stays unknown. **No version specified** means
the report and corrections provide no release link. Never assign the latest version by date alone.
Release escape counts use customer-service eBugs from eCL. QA and forum entries can still appear in the
underlying records. See the [release examples](../../../../scripts/test/released-versions.test.ts).

## How fresh are the numbers?

| Source | Inspect without refreshing |
|---|---|
| [Crash readings](../../../../scripts/lib/crash.ts) from iDelphiva | `node scripts/crash.ts due` flags missing or stale coverage by period end. Use `node scripts/crash.ts <product> <platform> show` for the period. |
| [Support reports](../../../../scripts/cs.ts) and suggestion sheet | `node scripts/cs.ts due` lists gaps. `node scripts/cs.ts <product> show <platform>` shows saved figures. Check each source's cutoff. |
| [Weekly eBug report](../../../../scripts/lib/known-bugs.ts) | `node scripts/known-bugs.ts <product> <platform> --cached --json` shows the actual snapshot day. The pages server checks from Monday 08:00 Taipei and can catch up later. |

Keep `--cached` for both quality and known-bug queries. Omitting it can contact eCL and replace local
readings. [Hub sync](../../../../scripts/lib/hub.ts) can copy these readings between computers. Check the
host's timestamps before explaining a difference.

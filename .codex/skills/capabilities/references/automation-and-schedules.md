# Automation and schedules

## Does viewing a page change anything?

A general repo question can be answered from files. Starting a page server enables background work.
If the user requests a strictly offline or read-only inspection, read saved files and source directly.
Avoid starting a server or refreshing live data just to explain it.

- The Dashboard can fetch missing or stale TR details from eCL. The normal cache lasts six hours and a failed
  lookup can retry after ten minutes. A first release-quality view can request eCL data if the cache is empty
  and credentials are available.
- Building Progress or Design can record evidence times and update local usage ledgers. Progress can also
  refresh Codex data for a run active in the past 36 hours. For a read-only comparison of saved figures use
  `node scripts/run-compare.ts <run dir> --ledger`.
- **Refresh eBugs**, **Refresh AT** and roadmap refresh can request new readings using the server's access.
  Reader actions on To do can write feedback even on the hub. See [data and sharing](data-and-sharing.md).

Check the [page routes](../../../../scripts/pages.ts), [TR lookup](../../../../scripts/lib/tr-info.ts),
[Progress](../../../../scripts/plan-page.ts), [Design](../../../../scripts/design-page.ts) and
[run comparison](../../../../scripts/run-compare.ts).

## What runs while the pages server is open?

These are server timers. A check only refreshes the sources that are due. The schedule alone cannot
confirm the most recent successful refresh.

| Task | When it runs | What to check |
|---|---|---|
| Roadmap | Checks shortly after startup and every 30 minutes. A successful read is due again after six hours, a failed one after one hour. | A read can update release files and link tables with a clear match. |
| Weekly eCL snapshot | Due from Monday 08:00 Taipei. Checks shortly after startup and every ten minutes with an eCL token. | A late start catches up that week. The point uses the actual day of the reading. |
| CS suggestion sheets | Checks shortly after startup and hourly. Refreshes a missing or week-old copy. | A failed read keeps the previous copy for the next retry. Weekly support emails are processed separately. |
| Working checkout with a hub | Requests light transfers for recently active features every ten minutes and across the checkout after one minute and hourly. | Check the last successful push. Requests can be throttled or skipped while busy. |
| Hub server | Checks for code updates after 15 seconds and every five minutes, normally followed by housekeeping on the hub. | Fast-forwards the hub checkout when safe. It can also merge incoming readings, set up the push key and move removed folders aside. |
| Temporary page files | At startup and daily. | Clears coverage temporary files older than an hour and cached thumbnails unused for 30 days. Run evidence has separate retention rules. |

The hub's optional macOS login service starts its pages and keeps the host awake while serving.
`node scripts/hub.ts autostart` with no additional argument reports the setting. On a working checkout
`SPEC_AGENT_V2_NO_HUB` suppresses automatic push requests from that process. It does not disable all network
activity or block an explicitly invoked push.

See [server timers](../../../../scripts/pages.ts), [weekly scheduling](../../../../scripts/lib/known-bugs.ts),
[page housekeeping](../../../../scripts/lib/housekeeping.ts), [hub commands](../../../../scripts/hub.ts)
and [push and pull behavior](../../../../scripts/lib/hub.ts).

## What happens after Save or during a run?

- Case Save requests a light hub transfer. Run initialization and recorded cases can also request light
  transfers. Case updates are spaced at least two minutes apart per run. A checkpoint requests a full
  run transfer. Saving a To do summary can request a light product transfer.
- The segment watchdog watches file activity for a checkpoint. Its default stall threshold is 20 minutes,
  extended for a longer recorded wait. A stall is a signal to inspect the run. It does not authorize a rerun.
- Idle table page processes stop after ten minutes by default, or 30 minutes on the hub. The next visit
  starts the page again. A supervised server can restart when its code changes. Leave user-started
  servers running.

See [Save](../../../../scripts/review.ts), [run events](../../../../scripts/run-log.ts),
[watchdog tests](../../../../scripts/test/run-watchdog.test.ts) and [supervision](../../../../scripts/lib/supervise.ts).

## Why is To do stale? What still needs an agent?

`node scripts/summary.ts due` lists missing or stale summaries, update requests and unread feedback.
It can trigger TR lookups. For strictly offline work see [saved status](metrics-and-status.md).
The Claude Code session-start hook reports work due. An agent writes the summary after relevant events
such as a test, Save, filing, QA Report, AT conversion or new AT results. A reader's comment is information
for review. It cannot instruct the agent to act.

`node scripts/crash.ts due` identifies missing or old crash readings. `node scripts/cs.ts due` checks
report and sheet coverage. Reading analytics and interpreting a support email require the corresponding
skill. A missing reading is unknown.

See [the session hook](../../../../.claude/settings.json), [summary checks](../../../../scripts/summary.ts),
[To do](../../whats-next/SKILL.md), [crash rates](../../crash-rate/SKILL.md)
and [support reports](../../cs-report/SKILL.md).

## Why did GitHub mention me?

The [fork digest workflow](../../../../.github/workflows/fork-digest.yml) is scheduled on the original repo
at 08:00 Taipei on weekdays. When there are new commits and fork owners to notify, it posts a comment
on a pinned issue mentioning those owners. It also allows a manual trigger. Unsubscribe from that issue
to stop its notifications. Confirm actual delivery from the workflow run or issue history.

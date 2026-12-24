# Data and sharing

## Where is my work saved? What can another computer see?

First identify the product, feature, platform and checkout. A local Dashboard shows that checkout.
A LAN link shares that server's view. The hub serves a separate folder with contributions from several computers.

| Location | What it holds | How it reaches others |
|---|---|---|
| `library/<product>/<feature>/<platform>/` | Approved `cases.csv`, requirements, history, drafts, run results and eBug batches | Git carries committed records. Hub sync can include uncommitted files. |
| `specs/<date>/` under the feature | Original files, manifest and extracted text | Git normally keeps the manifest, extracted text and selected Figma boards. A full hub transfer can include original files. |
| `runs/<run>/` under the platform | Results, reports, token ledgers, screenshots and logs | Git excludes run screenshots and pulled logs. Compact Design captures have a separate exception. A full hub transfer can include original run media and logs. |
| `at/<platform>/<product>/<feature>/` | Converted checklist and code | Both Git and hub sync can carry it. Export into the team's AT repo is separate. |
| `~/.spec-agent-v2/` | Host settings and cached readings | Selected readings are sent to the hub. The host settings file stays on its computer. |
| Browser storage | Language, appearance, name and remembered views | Each browser keeps its own choices for that address. |

For a particular file, check `git ls-files -- <path>` and `git check-ignore -v -- <path>`. Check the
[Git exclusions](../../../../.gitignore) and [hub filters](../../../../scripts/lib/hub.ts) separately.
Treat logs, spec originals and customer material as sensitive. Keep secrets outside shared folders.
For older checkouts, [legacy settings lookup](../../../../scripts/lib/legacy-names.ts) prefers the current
state folder and falls back to `~/.casebook` when only that folder exists.

## Why is support data on the hub if Git ignores it?

A successful remote push also attempts to send selected state, even for a light or scoped push. This includes
eBug statuses, TR details, crash and known-bug readings, release quality, saved CS readings and suggestion
sheets. The hub merges the newest entry per bug or TR and the newest file per snapshot. This state transfer
excludes account settings, passcodes, credentials and To do discussions. A CS issue's manual overrides are
separate records in `library/<product>/cs-corrections.json`.

See [sendState and mergeState](../../../../scripts/lib/hub.ts), [CS corrections](../../../../scripts/lib/cs.ts)
and the [hub tests](../../../../scripts/test/hub.test.ts).

## Who can save, comment or change settings?

| Action | Where it works |
|---|---|
| Save cases or answers, or save a Design decision | On the computer serving the working checkout. The hub rejects writes to the table pages. A remote reviewer can use Copy decisions. |
| Mark AT, link a job, skip a roadmap item or correct a CS issue | The Dashboard requires a local request on its server. Make durable changes in the working checkout. |
| Tag why a bug escaped | Readers of the working checkout's pages can tag it. The hub blocks remote tagging. |
| Comment on To do, request an update or mark a step | Readers who can open that Dashboard, including the hub. The browser that posted a comment or the server computer can delete it. |
| Change theme, language or name | Any reader, in that browser. **Forget remembered views** clears view choices and keeps those preferences and unsaved answers. |

The agent's summary is `library/<product>/summary.<platform>.json`. Reader feedback stays on the server
where it was entered, under the state folder's `summary/`. For a missing comment, check which address
the reader used. The hub has its own discussion. The server's command `node scripts/settings.ts` shows
the settings path and fixed seat information. Browser preferences are in **Settings** on the page.

See [Dashboard and table routes](../../../../scripts/pages.ts), [local request detection](../../../../scripts/lib/local.ts),
[summary storage](../../../../scripts/lib/summary.ts), [browser preferences](../../../../scripts/settings-page.tpl)
and the [settings command](../../../../scripts/settings.ts).

## Why is a run or screenshot missing?

1. Check the platform, run folder and address. A light transfer sends small files and thumbnails. A full
   transfer can bring the originals later. App builds and session files are among the exclusions.
2. If a network check is appropriate, `node scripts/hub.ts` reports reachability and the last push.
   A newer file on the hub is kept. The hub follows Git for code and receives library and AT data separately.
3. Local cleanup retains the latest full run and later rechecks, verifications and Design runs. When that full
   run is partial, the latest complete full run also keeps its media. Look in the dated run-media folder in
   the Trash for older media. Git-tracked files and active runs are protected.
4. Media removed inside an existing run folder can still be on the hub. A whole run or eBug batch that the
   sender removed may have moved to the hub's `removed/<date>/` if no other sender still has it and no newer
   files arrived. Ask the hub owner to check if needed.

To measure first, use `node scripts/runs-storage.ts <product>/<feature>`. The `logs` and `dedupe` commands
preview unless given `--apply`. The separate `unpack <run folder>` command writes restored log copies.
Viewing storage use does not authorize cleanup or restoration.

See [retention rules](../../../../AGENTS.md#storage-and-git), [storage commands](../../../../scripts/runs-storage.ts),
[hub transfer tests](../../../../scripts/test/hub.test.ts) and [background transfers](automation-and-schedules.md).

---
name: crash-rate
description: Fill and refresh the Dashboard's 「Crashes & known bugs」 tab (right of Regression (AT)) for a product on one platform - read the product's crash rate per app version from iDelphiva, the company's analytics connector (Athena and GA4 behind eCL sign-in), and save the reading for the pages server to show; and read the product's known bugs (its open eBugs in eCL, by the rule of the team's weekly eBug report) with the repo's script. Use when the user asks for the crash rate, crash numbers or crash trend of a product or version, to update or refresh the crash rates or the known bugs, to check a build's crashes after a release, or when `node scripts/crash.ts due` lists a reading as missing or over a week old. Needs the iDelphiva connector in the session for the crash part. Not for filing or commenting on an eBug, and not for the Dashboard's layout.
---

# Crash rates and known bugs

**Before starting (2026-12-10).** Team preferences: `preferences/pages.md` (repo root; read it first). The product's
own rules for this skill, when it has any: `node scripts/profile.ts <product> crash-rate --platform <platform>`.

The Dashboard's last tab shows two things per product and platform: the **crash rate** (the figure that matters most
from iDelphiva) and the **known bugs** (the product's open eBugs in eCL that the team's weekly eBug report counts as known issues). The pages server reads eCL itself,
but it cannot reach iDelphiva: that is an MCP connector of an agent's session, signed in as one person. So, like the
「To do」 summaries, the crash figures are read by an agent and saved with a script; the page shows what was saved,
when, by whom and from which source. Each platform is its own: its own reading, its own eCL product.

## When

- The user asks for a product's crash rate, or to update the tab.
- `node scripts/crash.ts due` lists a product and platform with no reading, or one whose period ended over a week ago.
- After a version's GM or a new public build, when the user asks how it is doing.

Saving a reading changes no table, run or eBug. It needs no go-ahead. Sending anything (see *Never* below) does.

## Crash rate

1. **The connector.** The session needs the iDelphiva connector (in the tool list as the organization's analytics
   connector, or a custom connector named iDelphiva). When it is not there, say so and stop: the user connects it in
   Claude Desktop › Customize › Connectors (the team's 「iDelphiva 使用指南」 has the steps) and starts a new
   conversation. Never ask for, type or store its client secret.
2. **What is known already.** Read the product's rules for this skill (the command above) and
   `node scripts/crash.ts <product> <platform> show`: the last reading names the source and the definition used, so
   the next one is read the same way and the two can be compared. A reading from another source or by another
   definition is not comparable: keep to the earlier one unless the user says to change, and say so in `note`.
3. **First reading of a product and platform** (no profile rule, no earlier reading): ask the connector which
   databases the signed-in account may read, find where this product's crashes and sessions are (*Sources* below),
   read one small day first, and tell the user the source and the definition of a session and of a crash before
   saving. Then write them into `library/<product>/profile/crash-rate.<platform>.md` (source, product name as the
   source spells it, definitions, any filter such as internal IPs or a build whitelist), so the next reading needs no
   questions.
4. **Read.** One period of seven full days ending yesterday, or the day before where the profile says yesterday is
   still filling in (the source's own time zone; say which in `definition`). Name the product, platform and dates in
   every query: a query without them scans a year of logs. Keep each query's `query_execution_id` and megabytes
   scanned, where the source gives them. Four things, each with sessions, crashes, users and the users a crash
   reached (`affected_users`) where the source has them:
   - **per app version** (and per build where the source has builds): the versions with the most sessions;
   - **the whole app** in the period (`app`): every version, not the sum of the rows;
   - **the whole app per day** for the last 28 days (`daily`): the trend;
   - **the current release and the one before it, per day** from each one's launch for 28 days (`releases`, the
     current one first): the current release is the newest version with a real share of sessions, the one before is
     the version it replaced; a release's `launched` is the first day it reached the profile's user count (read
     further back when the earlier release began before the days read).
5. **Save.** `node scripts/crash.ts <product> <platform> template` prints the draft's shape. Write the draft as a JSON
   file outside the repo (the session's scratch folder), then
   `node scripts/crash.ts <product> <platform> save <draft.json> --by "Claude"` (or `"Codex"`, or the person's
   name). A row needs `rate` (percent, as the source gives it) or both `sessions` and `crashes`; `definition` and
   `note` are written in both languages. The script refuses a draft with every problem named: fix them and save again.
   Never save a figure that was not read from the connector in this session: no estimates, no carried-over rows.
   Build the draft from the connector's answers with a script, never by retyping figures (a reading is hundreds of
   numbers).
6. **Look.** Open the Dashboard's last tab for that product and platform (`?prod=<product>&plat=<platform>&tab=live`
   on the pages server) and read it once in both languages. Tell the user, in two or three sentences: the whole
   app's crash-free users and how it moved since the reading before, the version most users are on, and whether the
   current release runs above or below the one before it at the same days since launch.

**What the page leads with (2026-12-10).** Crash-free users (users with no crash ÷ users), the figure Firebase, Play
Console and App Store use, for the whole app and for the version most users are on; crashes ÷ sessions stays beside
it. Each version shows its share of the app's sessions and a version under 1% is folded away, so a handful of
crashes on an old version does not read as the worst problem. A reading with no users or `affected_users` still
shows, by its crash rate alone. There is no target line: the threshold is the team's to give (then it goes in the
product's profile and on the page).

The readings stay on the computer that serves the pages (`~/.spec-agent-v2/crash/`, never committed): what the
connector returns is what the signed-in person may read. Nothing of them goes into a table, an eBug or the repo.

### Sources

From the team's guide (2026-12-08). The connector's own answer is the authority: tables and permissions change.

| Source | Holds | Use it for |
|---|---|---|
| UNO, the desktop products' usage log (`ceipdb.unolog_<year>`) | opens, users, crashes, version, build, SR, country | desktop crash rate: crashes ÷ opens |
| Crash report (`crash_report`) | each product's crash summary tables | a product's crash figures where UNO does not cover it |
| Countly (`countly`) | app events | mobile apps, where the crash summary has no session count |
| GA4 (a shared read-only account) | traffic and funnels of sites and mobile apps | sessions and users of a mobile app; sampled on large properties (say so in `note`) |

The guide's worked example for a desktop product: an open is `event_value = 'CEIPU_Open'`, a crash is
`event_name = 'BOOMERANG_SESSION_SUCCESS'` with `event_value = '0'`, the crash rate is crashes ÷ opens, and the day's
users are its distinct `uuid`. The guide gives no definition for a mobile app: find it with the connector and
confirm it with the user (step 3).

### Never

- Never send a notification, create a schedule or an alert rule with the connector unless the user asks for exactly
  that in this conversation: each one messages people and runs a paid query on every check.
- Never query without a product and a date range, and never widen a query to get past a refusal: a refused table is
  outside the account's permission. Say which table was refused and stop.
- Never write a figure from memory, from the guide's examples or from an earlier conversation.

## Known bugs

The page's 「Refresh from eCL」 button reads them (any computer that reached the page; this computer's eCL token).
From a session: `node scripts/known-bugs.ts <product> <platform>` reads eCL now and prints the known bugs by
severity, by where they stand and by version (`--json` for the list, `--cached` for the last reading without asking
eCL).

Known follows the team's weekly eBug report's rule (its script, given 2026-12-10; `lib/known-bugs.ts` states it in full): valid
S1 to S4 eBugs of the product's eBug projects (`product.json` › `<platform>` › `ecl_projects`, each with its
version's start date; with no list, every project of `ecl_product`) whose status is waiting for RD (NewCreated,
Resume), RD working (Assigned, Investigating, Fail, Need Rework) or proposed to postpone, without the bugs new in
the current version (the project whose start is the latest not after today): filed in the current project and not
moved in from another, or filed since its start in a project not older, not moved in, and found in that project's
own version. A status in no set (fixed and waiting for QA, proposed won't fix…) is not counted, as in the report;
with no project list nothing is left out as new, and the tab says so.

The project list is the team's own (their report's configuration): a product's `ecl_projects` is copied from it,
never guessed, and a new version's project is added with its start date when the team adds it to theirs. A product
with no list says so in every reading; ask the user for the team's list before giving its figures as the team's.

Reading only: nothing is written to a ticket, and no ticket is commented on, reopened or closed from here.

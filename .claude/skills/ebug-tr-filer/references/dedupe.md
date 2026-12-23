# Deduping and calibrating

Part of the `ebug-tr-filer` skill (read `SKILL.md` and `references/spec-agent-v2-overlay.md` first). Run before any review page (hard precondition 5).

### Dedupe by API — do this first

`TSR.EbugSearch` returns `ShortDescription` for **every** eBug in scope, new IF3 and old ASP alike
(common fields are the one thing the API covers for old tickets). That is ~242,000 bugs, versus
whatever a hand-exported CSV happens to hold. Search per product, and match on feature name and
symptom words rather than on the whole string — the same defect is rarely worded the same twice:

```json
{ "queryModel": "TSR.EbugSearch", "pageIndex": 1, "pageSize": 200, "sortBy": "CreateTime",
  "conditions": [ { "field": "ProductName", "term": { "query": "<product name>" } },
                  { "field": "ShortDescription", "match": { "query": "Auto Captions" } } ] }
```

Record what you searched for and what you found **on the review page**, per finding. "No duplicate"
is a claim the reviewer should be able to check.

If you cannot search — no token, API down, user declines — say so explicitly on the review page and
in `filed_bugcodes.md`. Filing undeduped is the user's call to make knowingly, not a silent default.

### Reading the eBug export (fallback, and the only way to calibrate)

The `.xls` is an **HTML table**, not a spreadsheet. Rows are `<tr style=...>`, so a naive
`<tr>` split finds nothing:

```python
parts = re.split(r'<tr[^>]*>', raw, flags=re.I)[1:]
cells = re.findall(r'<td[^>]*>(.*?)</td>', row, re.S|re.I)
```

Use it to calibrate, not just to dedupe. Real distributions beat guesses — in the September 2026
export of 175 bugs: **Severity was 2 (103) / 3 (71) / 4 (1)**; AI never files a sev 4 (user,
2026-12-23, overlay rule 9); **BugBelong** was PM / RD / PC-Doc / PC-Art (never a bare "Doc"); **Priority** was almost
always N/A. Re-derive these from the current export rather than trusting these numbers.


### Searching without burning context

The eCL MCP answers the same questions, but every row travels through the model
and costs tokens. `ecl_query.py` calls the same IF3 query endpoints directly, so a
search costs one HTTP round trip and nothing else. **Prefer it to the MCP for dedupe,
calibration and batch look-ups**; keep the MCP for one-off questions mid-conversation.

```bash
./ecl_query.py bugs --text "<Feature>" --product "<ecl_product>" --open-only
./ecl_query.py bug  <BugCode> --log           # body, RD root cause, changeset, attachments, comments
./ecl_query.py comments <BugCode>             # why it was cancelled (IF3 bugs only)
./ecl_query.py tr   <TRCode>                  # the TR, its own bugs, and what is attached for verify
./ecl_query.py dedupe upload/bodies.json --product "<ecl_product>"
./ecl_query.py calibrate --product "<ecl_product>" --since 2026-08-01
```

`<ecl_product>` is the tested OS's product, `library/<product>/product.json` › `<platform>.ecl_product` (overlay
rule 7: never the other OS's).

`calibrate` **replaces the `EbugDownloadCSV.xls` export** for the Severity distribution —
it is live, so it cannot go stale. Run it before proposing severities and put the result
on the review page.

`dedupe` takes the same `bodies.json` as the format check and ranks candidates by word
overlap. It does not decide — the same defect is rarely worded the same way twice — but
on the September batch it found all 10 already-filed bugs at 100%.

Word overlap alone misses rewordings: a duplicate was filed although the existing ticket was in the
candidate pool, because the two titles shared a quoted button label but only 22% of their words, under
the 34% cut (2026-10-19, `HISTORY.md`). So `dedupe`
also **always flags (`!`)** a candidate that shares a quoted UI label with the new entry,
in either direction (only one writer may have quoted it), and one that shares a rare
adjacent word pair such as "more ideas" (carried by ≤ 2% of candidates, `--phrase-share`).
Quoted labels are searched on their own as well, so a label filed under another feature
name is still found. Read every `!` candidate.

**Whole pool, and every open ticket read (2026-11-19).** `match` is a substring match, so a feature term
taken from the Short Description's feature name fetches only part of the pool: a search for 「AI <Feature>」
never fetches the tickets titled 「<Feature>: …」 or a longer form of the name (one batch saw 90 of 182
candidates that way). And an open ticket that *is* fetched can still rank under the cut when it words the same
defect differently (0 % overlap), so it gets drafted again (`HISTORY.md`). `dedupe` therefore (1) also searches the feature name without a leading
「AI」 (`terms=[…]` on each entry's line), (2) reads up to 2000 candidates per term and warns when a term hits
`--limit`, and (3) ends with 「Open in the pool on <version>」: every open candidate on the batch's own
version. Read that list against every entry; the ranking only orders it.

Candidates RD/PM already declined — NAB, ProposeNAB, Won't Fix and its Propose variants,
Not Reproducible — print as **REJECTED** with a warning. Filing the same thing again
re-raises that decision. Read its status log; refile only with new grounds (a newer spec
board, a different repro) and cite the rejected bug in the Note. Otherwise drop the entry.

### Ended tickets: read why (user, 2026-11-27)

A candidate that is **cancelled, declined (NAB, Won't Fix, Not Reproducible, their Propose steps) or closed** is
judged by *why* it ended, not by its status word. `dedupe` reads the comments of every ended IF3 candidate it shows
in one batched `TSR.EbugComments` call and prints, under the candidate, a reason hint, what that reason means for
the finding (▸), the last three comments, and every bug code a comment names (→, with its status). `--no-comments`
skips it; `ecl_query.py comments <codes…>` reads them on their own, and `bug` shows them too. Old ASP tickets have
no comment API: read `bug <code> --log`.

The hint is a regex on the comments; read the comments and decide:

| Why it ended (from the comments) | The finding |
|---|---|
| Filed wrongly (wrong pool / template / TR / OS), refiled | No ruling. Judge against the refiled ticket (→); none → as if no match |
| Duplicate of another ticket | Judge against that ticket (→) |
| A ruling: by design, spec, PM decision | Dropped (`dedupe.txt` with the reason), unless today's spec or a newer PM / Design item contradicts it: then a card citing the ticket and the newer source. A **closed** ruling made on an earlier version of the feature (the feature has been updated since: a newer spec set, or the ticket's version is older than the feature's update) is not carried over: a row that fails on it is a new card naming the ticket (next paragraph) |
| Fixed (app, server, CMS data), or Not reproducible | A card only if it reproduces on this build, naming the ticket as related ("closed and back", overlay rule 7) |
| No comment, or a bare 「Cancel」 / 「NAB」 | Read the status log (`bug <code> --log`); still unclear → a card naming the ticket, 「reason not recorded」, for the reviewer to decide |

**Closed and failing again on an updated feature (user, 2026-12-02).** When the feature has had a new update since a
closed ticket (the version in its Short Description is older than the spec set the table was
written from, or the ticket predates that spec set), a row that fails on the ticket's behaviour today is a **new card**,
whatever the ticket's reason: the old ruling or fix belongs to the old feature, and the update must decide again. The
card names the closed ticket as related (「closed in <version>, failing again after the <date> update」); an expectation
the spec does not state goes to PM with a Proposal (overlay rule 5). Never only 「cited <ticket>」 in the results (`HISTORY.md`, 2026-12-02).

Put the reason on the card's related line (`review.json` › `related`) or on the finding's `dedupe.txt` line, with
the comment's author and date, so the reviewer can check it. Examples: a ticket cancelled as 「wrong pool」 and
refiled is a match through the refiled ticket, not a ruling; a ticket cancelled because the server refunds the credits
after 2–3 hours makes the same symptom a card only if credits stay charged past that.

**Two things about the query DSL, both verified live on 2026-09-16:**

- **`match` is a substring/phrase match, not bag-of-words.** `"Video Enhance toast"` matches;
  `"grammatically inspiration"` matches nothing, because those words are not adjacent. To
  search on loose keywords, issue **one query per word and union the results** — which is
  what `dedupe` does when a Short Description has no feature name.
- **REST queries reach every model MCP exposes, and more.** `TSR.SP.GetOldEbugData`,
  `TSR.eBugByTR`, `TSR.AttachedEBug` and `TSR.EbugTags` all work over REST even though the
  guide's chapter 3 does not list them, *plus* the REST-only `TSR.ProjectTemplate` and
  `TSR.EbugLogAndData`. There is nothing the MCP can read that a script cannot.

⚠ **REST query tokens have no permission filtering** (guide 3-5) — unlike the MCP, which
filters by your ECL account. A script sees every ticket in scope, including ones you could
not open in the web UI. Treat its output as confidential and do not bulk-export it.
| `references/if3_api.md` | full IF3 API field tables, error shapes, query DSL, credential handling |

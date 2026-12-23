# The batch: order, withdrawn entries, reconciliation, checks

## Entry order

Entries to file come first, numbered `1..N` with no gaps, in the order of the run (case order, then observations).
Everything QA overturned comes after them, under its own heading:

```
# ⛔ Withdrawn by QA — do not file

<one paragraph: why they are kept, and that nothing here may be pasted>

---

## N+1. ⛔ WITHDRAWN — <ISS-ID> — <title>  ·  Class: … · Severity: … · Owner: …
```

A withdrawn entry keeps its full body and QA's verdict quoted, so a reader who finds the finding in the run notes
sees it was considered and killed. Never delete one, and never leave one among the filed entries: someone pasting
down the list must be able to stop at the section break. Say in the file's header that filed entries come first and
that the ISS-ID, not the number, identifies an entry.

**When entries are reordered, three things move together:** the entry numbers, the `<NN>_` image folder names, and
every reference to an entry number in the Not raised table, the reconciliation, the owner split and the filing
order. Rename folders in two phases (`01_X` → `TMP_11_X` → `11_X`) so shifting numbers cannot collide, and remap with
an explicit old → new table: tables that hold bare numbers are missed by a find-and-replace.

## Not raised

A table at the end, one row per finding that did not become an entry, with why: passed on re-check, a ruling or
knowledge entry makes it not a bug, a same-OS duplicate (the matching BugCode stays in `dedupe.txt` only), did not
reproduce, ⏳ no verdict yet, or 「S4, not filed」 (user, 2026-12-23) with its case IDs and screenshot. In the
row-by-row map an S4 reads `not raised (S4)`; its case stays Fail, and an observation's outcome is `none` 「S4, not
filed」. Say in the hand-over how many S4 were left out, so the reviewer can ask for one.

## Reconciliation against the report

The file ends with `## Reconciliation against the report`. Without it findings go missing unnoticed.

`verify_ebug_drafts.py` reads these sub-sections by their headings; keep the headings exactly:

- A first line with the run's counts (Fails by disposition, Blocked, observations), and when anything was split,
  merged or folded, a `### Delta` table: one row per split, merge, fold-in and exclusion, with a running total that
  lands exactly on the entry count. If it does not land, something is unaccounted for; find it before handing over.
- `### Row-by-row map`: every failed case and observation, one row each, and what it became. Every row appears, and
  every entry's ISS-ID appears in the table:

  ```
  | Item | Result | Disposition | Became |
  |---|---|---|---|
  | TC-142 | Fail | defect | 1. ISS-ABC-41 |
  | O-7 | observation | — | folded into 1. ISS-ABC-41 |
  | O-8 | observation | — | not raised |
  ```
- `### Owner split`: a table `| Owner | Entries |` with the entry numbers each owner gets; together they are every
  filed entry, once.
- `### Filing order`: the entry numbers in bold (`**1**, **3**, **2**`) or a table naming each ISS-ID, in the order
  to file. Nothing is filed until the review page's decisions come back; say so.

The run counts failed cases and this file counts defects; one case can hold several defects and several cases one,
so the two numbers differ by design. State it rather than reconciling it away.

## Checks before the review page

By script (`SKILL.md` step 7) and, for what the scripts do not cover, a short script of your own over the file:

- every entry is a confirmed defect, S1 to S3, and not a same-OS duplicate; every excluded finding is in Not raised; every
  failed case and observation is in the reconciliation map;
- entry numbers are contiguous, no ISS-ID appears twice, and each ISS-ID's number is the same everywhere it
  appears (heading, reconciliation, owner split, filing order);
- no filed entry comes after a withdrawn one, and a withdrawn entry means the `# ⛔ Withdrawn by QA` heading exists;
- every `{file}` exists in its entry's folder and every file there is cited; each `<NN>_` folder number equals its
  entry number; every `**Images:**` path starts with the file's own `<YYYYMMDD>_` prefix;
- every Short Description is ≤140 characters; every entry has exactly one `Device:` line, one `<Claude Reviewed>`
  and at least one `Spec Link:` whose URL is on its own line;
- after a re-check pass, the newest capture is cited first in every entry that has one.

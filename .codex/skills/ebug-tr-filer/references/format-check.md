# Pre-filing format check — run it, every batch

Part of the `ebug-tr-filer` skill (read `SKILL.md` and `references/spec-agent-v2-overlay.md` first). Step 7 of the order
of work (`references/filing-run.md`).

Filing is irreversible and emails three people per ticket. A malformed Short Description then has to
be corrected one bug at a time through the edit form. **Check the whole batch before the first
submit.**

```bash
python3 scripts/check_ebug_format.py upload/bodies.json \
    --product <PREFIX> --version <VERSION> --upload-dir upload/
```

`<PREFIX>` is the product's Short Description prefix for the tested platform (`product.json` ›
`<platform>.short_prefix`), `<VERSION>` the version tested (`16.8.0`).

It reads the same `bodies.json` the filer builds — `{ "F-A": {sev, belong, out, times, short, desc,
files} }` — and exits non-zero on any error. What it catches:

| Check | Why it exists |
|---|---|
| **Short Description matches `<PRODUCT> <VERSION> - [tags] <Feature>: <symptom>`** | the 2026-09-15 batch shipped 10 of 10 without the product/version prefix |
| **A feature name is actually present** | 4 of 10 had none; the sentences read fine, which is exactly why nobody noticed |
| Feature segment is a noun phrase, not the start of a sentence | `[EDF][UX] AI task failure dialog asks the user…` parses as prose and files as unfilterable |
| Tags are known, source first, at most one type tag | stops `[UX]` being filed where `[EDF][UX]` was meant |
| **One action per Repro step, one step per line** — no `>` / `›` / `→`, no two numbered steps on a line | reviewer rule 1, 2026-10-21 |
| **A `Spec Link:` with a URL or PDF name on every bug** (`--no-link-ok <key>` for a reviewer-approved exception), the URL alone on the next line | reviewer rule 2; user 2026-11-11 |
| **At least one image per bug; no video** without `--videos-requested` | reviewer rule 3 |
| **UX basis:** `[UX]` needs `Basis: External — …` / `Basis: None — …`; `Basis: In-product` or no basis line means not `[UX]`; `[AIAgent][UX]` fails (`--allow-agent-ux` is the spec agent v2's revert switch) | RD, 2026-10-21: too many AI-filed UX tickets |
| ≤140 chars hard, 120 soft | the list view truncates |
| **Result and Expect Result are each ONE English line ≤120 chars, then exactly one 正體中文 `摘要：` line** | the scannable body; this is the check that enforces *Writing the body* (`SKILL.md`) |
| All four sections present and in order | a missing `Expect Result:` is invisible in a textarea |
| `Device:` line and `<Claude Reviewed>` present; every Note line is Device / Spec Link / Basis / Related / reviewer marker | Note has a fixed content list |
| Every inline `{filename}` is attached **and exists on disk**; every attachment is referenced | a dangling `{}` reference ships a ticket dev cannot follow |
| Severity 1–5, BugBelong valid, `ReproduceOut ≤ ReproduceTimes` | catches `2/0` and a free-text BugBelong |
| **No Severity 4** (`--allow-s4 <key>` only for one the user named; record it in `decisions.md`); an S3 with a `Spec string:` line gets a warning, since a spec-stated finding is S2 | user, 2026-12-23: RD hardly read S4 |
| No placeholders, no duplicate Short Descriptions in the batch | |

A `Comparison:` block the reviewer asked for (*Writing the body*, `SKILL.md`) is accepted and its rows are not
counted against the Note cap.

Warnings are advisory (severity 1 gets one, since it is rare in this pool); `--strict`
makes them fatal. Pass `--features features.txt` with the app's on-screen feature names to have
invented feature names flagged too.

**When a check fails, read the failure before changing anything.** If the convention has moved on,
fix the checker and re-run until clean — do not edit a correct ticket to satisfy a stale rule.

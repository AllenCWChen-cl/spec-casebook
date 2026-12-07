# The Short Description

One home for the format, used by `ebug-draft-generator` (writes it) and `ebug-tr-filer` (checks and files it).
`scripts/check_ebug_format.py` enforces everything here; nothing that fails it is filed.

```
<PREFIX> <VERSION> - [<source>][<type>] <Feature>: <symptom>
```

Every part is mandatory except `[<type>]`, which is dropped for a plain functional defect.

| Part | Rule |
|---|---|
| `<PREFIX>` | The product's prefix for the tested platform: `library/<product>/product.json` › `<platform>.short_prefix` (`node scripts/profile.ts <product> --list` prints it). A product without one: ask the user, then add it there. **Never omit.** |
| `<VERSION>` | The version actually tested, e.g. `16.9.0`. Not the build number. |
| `<source>` | Where the finding came from. Spec Agent v2 runs and design checks: `[AIAgent]`. Other sources the team uses (`[EDF]`, `[AIFound]`, `[MXFound]`) only when the user names one for the batch. |
| `<type>` | `[UI]` visible string, layout or appearance · `[UX]` only on a problem filed to PM for a decision on user experience (overlay rule 5) · `[MUI]` or language tags (`[JPN][DEU]`) for an MUI finding (overlay rule 8). Omit for functional. |
| `<Feature>` | The app's own on-screen feature name, verbatim, followed by a colon. |
| `<symptom>` | One specific line: the symptom, not the fix. |

Length: budget about 120 characters, hard cap 140 for the whole string (the list view truncates). Drop articles and
restate rather than appending a clause; a 「while…」, 「where…」 or 「and…」 tail belongs in Result or Expect Result.

Example (made-up product):

```
APP-A 3.2.0 - [AIAgent] Photo Export: exported file is black although the preview is correct
APP-A 3.2.0 - [AIAgent][UI] Photo Export: 「Save」 toast names a button the screen does not have
```

## The feature name is the part that gets skipped

The sentence reads fine without it, so nothing looks missing: 「Failure dialog asks the user to contact support」 is
good English and cannot be filtered. Someone filtering the pool by feature never sees it, and the feature's RD owner
is never alerted.

1. **Name the feature the user was in, not the widget that misbehaved.** A dialog, a toast, a preset and a button are
   not features; the screen they belong to is.
2. **If the first word after the tags is a verb or an article, the feature name is missing.** The first token after
   `]` begins a noun phrase that ends in `:`.

A finding that spans the whole app (a global dialog, a system-wide behaviour) uses its container as the feature (the
task manager, the export screen, the media picker) rather than dropping it. Pass `--features features.txt` (the app's
on-screen feature names) to the format check to have invented names flagged.

## Tags

- **Source and type are different axes and stack**, source first, at most one type tag. Never drop one to make room
  for the other.
- **Functional** findings take the source tag alone; their type is the eBug form's Problem Type field.
- **`[UX]` is rare.** A spec-driven finding rests on the spec, so an interaction or flow problem is Functional or
  `[UI]`, owner RD. `[AIAgent][UX]` exists only for a problem filed to PM for a decision on user experience, with a
  `Proposal:` in its Expect Result (overlay rule 5; `ebug-draft-generator/references/owner.md`).
- **MUI** entries carry `[MUI]` or language tags and no `[UI]` beside them (overlay rule 8).

## Fixing one after filing (old ASP tickets)

Per bug, about four calls:

1. `HandleMainEbugContent.asp?BugCode=<code>` → `document.forms['DoEdit'].target='_self'; submit()`.
2. On `EbugEditBasp.asp`, set `[name=ShortDescription]`, then `ckAll(form)` (the page's own validator) and
   `form.submit()`; the `Modify` button often sits below the fold and a coordinate click is unreliable.
3. Re-read the bug page and confirm the text changed.

To check a whole batch without navigating: `fetch` each `HandleMainEbugContent.asp` with `credentials:'include'`,
strip the tags and read the Short Description out with a regular expression.

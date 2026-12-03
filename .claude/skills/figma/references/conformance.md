# Design check (conformance)

Part of the figma skill (`../SKILL.md`): does the app match the Design, screen by screen? One command,
`node scripts/design.ts <product>/<feature> <ios|android|pc|mac> <command>`, carries every step after the Figma read, and
`status` always names the next one. The flow:

```
plan (automatic) ─► scope review ─► capture while running (automatic) ─► check ─► two review passes ─► settle ─► your decisions ─► eBugs ─► recheck on the next build
```

What makes it light: the navigation comes from what is already known (the spec agent v2's rows, else the Design's own
arrows), captures ride on runs that already reach the screens, the Figma side is the committed source read (no Figma
call here), and a machine measures every screen before anyone looks at it, so the reviewers read one image per screen.

## Contents

Sections keep their numbers wherever they are written out; a citation 「`conformance.md` §3」 means the section below
and the file it names.

| § | Stage | Written out in |
|---|---|---|
| 1 | Plan (automatic): source read first, routes, *What counts as a screen* | `conformance-plan.md` |
| 1b | Scope review on the Design tab's Plan view | `conformance-plan.md` |
| 2 | Capture while running: automatic captures, *All or again*, a design pass | `conformance-capture.md` |
| 3 | Check: rule set, *Standard check, on request*, candidates, how each is measured | `conformance-check.md`; Android view data, secure screens, the view dumper: `conformance-android.md` |
| 4 | Two review passes, then settle | `conformance-review.md` |
| 5 | Decisions and eBugs | `conformance-review.md` |
| 6 | Recheck on the next build | here |
| – | *The Design tab*: views, cards, time and plan usage | `conformance-design-tab.md` |
| – | *Coverage of the Figma Agent* | here |

Why a rule exists (the run or board that showed it) is in `../HISTORY.md`; a product's own facts (its debuggable
build, phones, design guideline, shared screens) are in `library/<product>/profile/figma.md`.

## Files (same feature folder as the spec agent v2)

| File | Written by | Shared in git |
|---|---|---|
| `<table>/design/plan.json` | `design.ts` (built again whenever its inputs change) | yes |
| `<run dir>/design/captures.jsonl` | `device.ts` / `device-android.ts` `design` | yes |
| `<run dir>/design/captures/<id>.webp`, `<id>.xml` | `check`: a 750 px copy of each capture and its page source | yes |
| `<run dir>/design/compare.json` | `check` | yes |
| `<run dir>/design/builder.json`, `reviewer.json` | the two review subagents | yes |
| `<run dir>/design/findings.json` | `settle`, then `decide` | yes |
| `<run dir>/design/ebug-findings.md` | `ebugs` | yes |
| `<run dir>/screenshots/design/<id>.png`, `.xml`, `-sheet.png` | the capture and `check` | no (local, like every run screenshot) |
| `specs/<set>/extracted/figma-source/design/out/` | `figma-source.ts merge` and `crop`, run by `design.ts` itself after a pull | no (rebuilt from committed files) |

`<table>` is `library/<product>/<feature>/<platform>/`, the spec agent v2's table folder; a feature with no spec agent v2 table
gets the same folders. A computer that pulls the repo needs no Figma call and no phone file: `design.ts` rebuilds the
Figma output from the committed responses and board images, and every later step reads the committed copies.

## 1. Plan (automatic)

→ `conformance-plan.md` §1. **The source read comes first**: a Design board the spec agent v2 inventories that is not read
whole is a *source gap* and `status` stops on it. `plan.json` gives each Design screen its route (a spec agent v2 row, else
the Design's arrows; a screen only the arrows reach is a **gap**, one with no route is `no-route`).
**What counts as a screen (user, 2026-11-19)**: a phone frame, a `partial` close-up, a `dialog` beside the phones;
every other frame is listed by `status` until made a screen (`plan --as-screen`) or skipped with a reason.

## 1b. Scope review (user, 2026-11-03)

→ `conformance-plan.md` §1b. Before the first capture the user reviews what the check covers on the Design tab's
**Plan** view and sets Include / Exclude with a reason per screen or board (`design.ts … scope`).

## 2. Capture while running

→ `conformance-capture.md`. `device.ts <run dir> design <screen id>` saves a screenshot and page source of one moment,
in the frame's state; in a spec agent v2 run `case <TC-…>` captures automatically; a design pass walks what is left.
**All or again (user, 2026-11-11)**: a run that left a routed screen uncaptured or in the wrong state (Android: or
without view data) is discarded for the design check, not topped up, and a design pass captures every screen again.

## 3. Check

→ `conformance-check.md`; on Android also `conformance-android.md` (the app's own view data, secure screens, the view
dumper). `design.ts … check <run dir>` measures every capture against its Figma screen, exact data first, and draws
the review sheets; the table of candidates and how each is measured are there. The full check is the default.
**Standard check, on request (user, 2026-11-06)**: `check … --standard` (no `copy`, no `position`), only when asked.

## 4. Two review passes, then settle

→ `conformance-review.md` §4. A builder and an independent reviewer subagent judge every candidate, quoting texts
from `compare.json` and never off an image, with notes in both languages; `design.ts … settle` writes `findings.json`.

## 5. Decisions and eBugs

→ `conformance-review.md` §5. The user decides Bug / OK / N/A per item on the Design tab, with a reason; one problem,
one eBug (`problem_key`); `design.ts … ebugs <run dir>` writes the eBug list. Filing waits for the user.

## 6. Recheck on the next build

Capture the screens of the earlier run's bugs on the new build, then `check <new run> --recheck <earlier run>`: each
bug is `fixed` (its candidate is gone), `still` (same id: candidate ids are `<kind>:<node>` on every build) or `check`
(a visual item: both review passes look again). The Design tab shows it on each screen.

## The Design tab

→ `conformance-design-tab.md`. `scripts/pages.ts` (`/design/`) or `design-page.ts --serve`: the **Plan** view (the
scope review, §1b), the **Results** view (one card per Design screen, coloured by status), and the **Time and plan
usage** table above both.

## Coverage of the Figma Agent

Everything the Figma Agent's QA covers is covered here, by a different route:

- **Scope and versions**: Design link and page in `figma-frames.json`; `scope.json` (boards listed, read, not found);
  the build of every check.
- **Figma source**: every node, style, variable, component and arrow from one source read (`source.md`), with saved
  returns checked for freshness and board images checked for size.
- **Per-state plan and arrows**: the plan (§1); arrow crops and pointer arrows in the source read; arrow traces and
  walked arrows on the spec agent v2's coverage page.
- **Capture and arrival**: captures in runs or a design pass, scrolled parts, the `state` check.
- **Measurement**: presence (texts and icon controls), padding and centring in each box, borders, gaps between
  buttons, font size and weight, colour, radius, wrapping, truncation, unspecified text; the rest visual, on the sheet.
  Text content (`copy`) and a text's own position (`position`) too, in the default full check (user, 2026-11-19);
  a `--standard` check leaves them out (user, 2026-11-06).
- **Independent review**: builder and reviewer passes, every candidate answered, splits to the user.
- **Report and decisions**: the Design tab with filters, zoom, boxes and per-item decisions.
- **eBugs and fix verification**: `ebugs` into the spec agent v2's eBug flow; `--recheck` on the next build.
- **Resume**: `status`, from committed files on any computer.

Not carried over: the Windows-only collection (UIA, QML dumper, dialog sweep, registry), React / Tailwind code
generation and expiring asset links (the source read holds more), phase timing, and its Traditional Chinese report rule
(the Design tab has both languages).

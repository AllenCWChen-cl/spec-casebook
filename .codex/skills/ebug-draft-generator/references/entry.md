# Writing an entry

## The body must be scannable

Managers and RDs read tickets at a glance (user, 2026-09-16), so the body is short by contract.
`check_ebug_format.py` enforces every limit.

| Field | Contains | Limit |
|---|---|---|
| `Repro Steps` | `1. Launch the APP`, the shortest path, the trigger | numbered lines only, one action per line |
| `Result` | one English sentence stating the defect → its `摘要：` line → the `{file}` line | sentence ≤120 characters, one line |
| `Expect Result` | one English sentence of correct behaviour → its `摘要：` line → `Spec string:` when the spec defines the string | sentence ≤120 characters, one line |
| `Note` | `Device:` · `Spec Link:` (every entry) · `Basis:` (when not spec-based) · `<Claude Reviewed>` | nothing else |

**The test:** RD reads the Short Description, then the Result sentence, and stops. If those two do not convey the
defect, tighten them; never add a second paragraph. Everything else goes in the QA note.

The `摘要：` line is one sentence of 正體中文（台灣用語）, ≤60 characters, directly under the English sentence of each of
Result and Expect Result. English first: that is what RD scans.

```
Result:
The small shortcuts are not collapsed on scroll-up; they slide under the pinned cards and are clipped.
摘要：上滑時小捷徑未收合，而是滑到卡片下方被切斷。
{3.2.0_shortcuts_clipped.jpg}

Expect Result:
On scroll-up the banner collapses and only the big shortcuts remain, with an expand button.
摘要：上滑時 banner 收合，只保留大捷徑並顯示展開按鈕。
Spec string: 「上滑時, banner 會收起來且只顯示 big shortcuts + 展開CTA」
```

**No hard wrapping inside the fenced blocks.** They are pasted into a textarea where hard newlines survive. Each
paragraph is one unwrapped line. Only these get their own line: each numbered step, the `{file}` line, each quoted
「spec string」, each Note line.

## Repro Steps

Numbered, imperative, starting `1. Launch the APP`, **one action per line** (overlay rule 1): one tap, one typed
entry, one swipe or one wait. No `>`, `›` or `→` chains, no two numbered steps on one line. A typed prompt stays
inside its own step, verbatim. Minimal but sufficient; end with `Check the result` where the defect is visual.

Say what the run did (a value set by the tool is not 「Paste」), with the platform condition the defect needs (OS
version, permission state, tier). A fault switch or debug setting the finding depends on is a step of its own, named.

## Result

Observation only: the one sentence, its 摘要, then the files. Cite screenshots and log excerpts by their final
attachment names (`{<version>_<slug>.jpg}`, `{<version>_<slug>_log.txt}`). Every entry has at least one image
(overlay rule 3), and every failure-related entry its log excerpt. No video unless the user asked for one.

## Expect Result

One sentence of correct behaviour and its 摘要. Quote a spec string on its own `Spec string: 「…」` line when the spec
defines it. Why it is correct belongs in the QA note and the Spec Link, not here. The expectation is the spec's own
words, not a paraphrase and not sample text.

- **A decision asked of PM proposes a solution (user, 2026-11-27).** When the entry asks PM (or Design) to decide
  (an open question, a flow problem, a behaviour no spec states), the Expect Result is the behaviour QA proposes:
  `Proposal: <behaviour> (PM to confirm).` with `摘要：建議：…（請 PM 確認）。`, never only 「PM to decide whether …」.
  Pick what the rest of the app or the platform convention does, quote PM's own proposal when one exists, and put
  the reasoning in the QA note. `check_ebug_format.py` fails a decision-only Expect Result and an `[AIAgent][UX]`
  entry without `Proposal:`.
- **A finding about on-screen text** gives the suggested string in an `[AI Recommendation]` block under Expect
  Result: strings only, no prose (Title / Body / Buttons for a dialog; one line per state for a toast or label).
- An entry claiming no spec covers the behaviour says so (「No spec describes this」) and links the board for the
  screen it is about.

## Note

Only these lines, in this order:

1. `Device:` the phone the finding was last reproduced on, model and OS as the phone's own About screen shows them,
   recorded at the start of the run. Never the computer that drives it. No build number here: Version and Build No
   are form fields.
2. `Spec Link:` lines, one per source the entry's argument rests on (overlay rule 2):
   `Spec Link: <source>, <board> board (<what it states>) -`, then **the URL alone on the next line**.
   - `<source>` is the Design or PM spec; the board title comes from the spec set's `extracted/boards.json`; the URL
     is the Figma URL with the `node-id` that `requirements.md` gives for the requirement, else the file URL from
     `spec-set.json`. Only when no URL exists: the PDF name and board ID.
   - Only the boards the argument rests on, never a blanket set: two sources that disagree → both; one disputed
     string → the board that defines it. Where Design and PM disagree, cite the one that wins
     (spec-casebook `references/analysis.md` pass 7).
   - The link points at the board that states the rule, not one that happens to match the app. Check the claim
     against the spec text before linking, with typographic apostrophes normalised.
   - If nothing exists, write 「Link needed」 in the QA note so the review page asks the reviewer for one.
     `Spec Link: none` fails the format check.
3. `Basis:` only when the expectation does not rest on a spec (`references/owner.md`).
4. `MUI:` on an MUI entry (overlay rule 8); `Comparison:` rows when the reviewer asked for a comparison in the
   ticket.
5. `<Claude Reviewed>` on its own line.

## The QA note

`> **QA note — not pasted into eBug.**` above the Short Description, outside every fenced block. It holds what the
ticket must not: reproduction history, positive controls, measurements beyond the one that is the defect,
comparisons, spec contradictions, tool caveats, the Class call's reasoning (so the reviewer can flip it), a named
Q-id. The review page shows it as the card's *My read*. When a caveat should stop the ticket being filed, start it
`> **⛔ QA note — do NOT paste into eBug; resolve before filing.**`.

## Images

Each entry's files are copied into `<…>_images/<NN>_<ISS-ID>/` beside the draft, so filing a bug is attaching
everything in its folder.

- `<NN>` is the entry's final number; a withdrawn entry keeps its folder.
- Copy only the files the entry cites in `{braces}`; a file two entries cite is copied into both folders. Every
  cited file exists in the folder, and every file in the folder is cited (an uncited file is a stale copy).
- Files are named with the version they are attached under (`<version>_<slug>.jpg`), so nothing is renamed at
  filing time.
- Every frame carries a red box around the wrong element before it reaches the review page (spec-casebook
  `references/ebugs.md` step 2).
- **After a re-check on a newer build**, the newer captures are the evidence: cite them first, prefix them with that
  build, and drop an older capture the new one replaces. Keep an older one only where the newer pass did not
  re-shoot it, and say so. Captures match the device the entry names.
- **Never swap in a newer capture for a finding that did not reproduce**: it is evidence of the defect's absence.

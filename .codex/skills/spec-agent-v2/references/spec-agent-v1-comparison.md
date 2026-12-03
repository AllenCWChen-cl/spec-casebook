# Spec agent v1 comparison

Part of the spec-agent-v2 skill, moved whole from `analysis.md` › *Spec agent v1 comparison* (user, 2026-10-27).
Only when the user asks.

A report for the manager, never a step of the analysis and never a source of rows. Run it only when the user asks
for the comparison, on an approved table or a draft.

1. `node scripts/spec-agent-v1-gaps.ts <feature> <platform> --draft <id>` (settings in `library/<product>/<feature>/spec-agent-v1.json`)
   lists the spec agent v1 cases the newest `comparisons/<date>_spec-agent-v2-vs-spec-agent-v1.mapping.json` does not mark
   covered, with each case's source (`spec` = a PM, Design, Figma or MX file; `request`; `build` = an RD note;
   `spec-agent-v2`; `other`). It reads the committed snapshot `library/<product>/<feature>/spec-agent-v1/<platform>.json`; when a clone
   of the spec agent v1 repo is at the configured path (`~/Desktop/Spec Agent`), it first fetches it, reads
   `origin/main` with git only (never its working tree) and refreshes the snapshot (`--snapshot` skips the clone,
   `--refresh` only refreshes the snapshot).
2. Map each listed case to the spec agent v2 in the new mapping (`covered TC-…`, `older spec`, `stated differently`
   (pass 7), `not from the spec`, `not covered`) and save it next to the old one.
3. Build the comparison page `comparisons/<date>_spec-agent-v2-vs-spec-agent-v1.html`: coverage counts both ways, the cases
   only the spec agent v2 has, and every spec agent v1 case it does not cover with the reason. Publish it when the user asks.
   **Format (user, 2026-11-04):** the design of the reference comparison page the product profile names
   (copy its styles): one short column in 繁體中文 and English with a toggle (中文 first); the answer first (one
   paragraph and three tiles: spec agent v1 cases in the spec agent v2, spec agent v2 cases in the spec agent v1, the one number that
   matters most), then one status bar with its legend, what each side is based on (spec agent v1 / spec agent v2 side by side),
   where the rules differ, *Only the spec agent v2 checks*, *Covered is not the same as tested*, *Next*, and the long lists
   collapsed at the end with a sources line. By default the page compares the current table as a fresh comparison,
   with no version history (user, 2026-11-04: 「ignore the v1 v2」); a step line per table version, *What changed since*
   and the new rows against the spec agent v1 are added only when the user asks how coverage moved. Never stack a summary
   over an older page's lists (2026-11-04).
4. The report only describes; it adds no rows. Changes to the table come from the analysis (*What this repo is for*)
   or from a request in the ledger.

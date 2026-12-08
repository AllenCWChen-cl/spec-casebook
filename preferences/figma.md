# Team preferences: Figma and the design check

Read before any Figma read, the control and arrow inventory, and the design check. Part of the team's standing rules (`AGENTS.md` › *Team preferences* is the index and holds
the rules for every session). Each rule is one line: what to do, and where the full rule is; **read the file a line
names before doing the work it covers.** Who asked and why: `AGENTS-HISTORY.md` (same title). Used by: `figma`, `spec-agent-v2/references/figma-inventory.md`.
Add a new rule here dated, in one line, and put the full rule in the skill or reference file that applies it.

Pointers: *overlay* = `ebug-tr-filer/references/spec-agent-v2-overlay.md`; `conformance*.md` and `source.md` are under
`figma/references/`, `verify.md` and `evidence.md` under `qa-report/references/`, `owner.md` and `entry.md` under
`ebug-draft-generator/references/`; other files are under `spec-agent-v2/`.

- **Figma access (2026-10-28/29).** Design only through `figma-design` (qa-dm@cyberlink.com), PM and MX only through
  `figma-pm` (qa1@cyberlink.com); never swap accounts by hand or use a claude.ai Figma connector; `whoami` before a
  read. Sign-ins are the user's (README Setup 5); without them an analysis runs PDF-only
  (`extracted/figma-pending.json`). Quota is small: bulk reads per board group, changes found by fingerprint
  (`figma-check.ts`), every read committed (`reading-the-spec.md` step 10, *No Figma access*).
- **Figma reads by plan, call, save (2026-11-05).** `figma-check.ts --plan` → the printed calls, one at a time per
  server with their exact description → `--save` (replies copied from the transcripts, never retyped) until nothing
  is left (`figma-inventory.md`).
- **Full Figma data by script (2026-10-30; route 2026-11-11).** Every node's geometry and styling comes from the
  `figma` skill's source branch, on Design links only, never per-frame MCP reads. Default route: REST + one
  `use_figma` call (`scripts/figma-rest.ts`); the use_figma-only route (`figma-source.ts`) when the user asks. Token:
  `FIGMA_TOKEN`, else keychain `com.cyberlink.figma-retrieval`, else `~/.spec-agent-v2/figma-token`; never in the repo or
  a log (`source.md`).
- **What is drawn over a board (2026-11-04, REQ-078).** Arrows, connectors and notes over a board are part of it:
  reads, the change check and board images include them, and a changed board's words are compared with its spec
  notes (`figma-text.ts`, `board-lint.ts`; `reading-the-spec.md` step 10).
- **Figma data shared, one folder per feature (2026-11-03).** Both skills keep a feature's Figma files in
  `specs/<set>/extracted/` and commit what another computer needs (`figma/SKILL.md` › *One feature folder*).
- **Design check on the spec agent v2's flows (2026-11-03).** The `figma` skill's conformance branch (`scripts/design.ts`):
  the rows that reach each Design screen are its navigation, captures ride on runs, two independent passes settle
  the findings; a screen only the Design's arrows reach is a gap for the analysis (`conformance.md`).
- **Source read before the design check (2026-11-04, REQ-081).** Every inventoried Design board is read whole first;
  `design.ts status` stops on a source gap (`conformance.md` › *Plan*, `source.md` step 1).
- **Every Design state is a screen (2026-11-19).** A close-up of part of a phone, or a dialog drawn beside the phones,
  is a `partial` screen; every other frame is listed by `design.ts … status` until made a screen (`plan
  --as-screen`) or skipped with a reason (`conformance.md` › *What counts as a screen*).
- **Design captures ride on runs (2026-11-04).** `device.ts … case <ID>` arms automatic design captures; a design
  pass walks only what runs left (`screens --left`) (`conformance.md` §2).
- **One Design file, several features (2026-12-08).** A Design Figma that several features share is checked once in a
  design home (`feature.json` › `design_for`, a screen-name pattern per feature, the rest shared); each feature's
  Dashboard row and Design tab show its screens; never a design check in a folder no table reaches (`figma/SKILL.md` ›
  *One Design file, several features*).
- **Design check: only this feature's part, and decisions with a reason (2026-11-04, REQ-082).** Other features'
  controls on a shared screen are traced `n/a: other feature: …`; every Design-tab item takes Bug / OK / N/A with a
  reason (`conformance.md` §2, §3, §5).
- **Design check: exact data first (2026-11-04, REQ-084).** Figma from the source read, the phone from the page
  source; the screenshot only for colours and OCR glyph geometry; captures match the frame's dark/light and keyboard
  state; reviewers quote texts from compare.json (`conformance.md` §2–§4).
- **A design check needs every screen (2026-11-11).** A run that left Design screens uncaptured or in the wrong state
  is discarded for the design check, not topped up; a design pass on the re-signed debuggable build captures every
  routed screen again (`conformance.md` §2, *All or again*).
- **Full design check by default (2026-11-19).** `design.ts … check` also holds the app to a text's words (`copy`)
  and place (`position`); `--standard` only when asked, kept for that run until `--full` (`conformance-check.md` §3).
- **Ported from the spec agent v1's Android branch (2026-11-11).** Cut Figma replies are refused on save; Android
  captures clear FLAG_SECURE and refuse a blank screenshot; `unspecced` lists app controls Figma does not draw; icon
  buttons are measured by the icon they paint (`conformance.md`).
- **One design problem, one eBug (2026-11-30).** A problem repeated on several Design screens is linked
  (`problem_key`), decided once and drafted as one eBug naming every screen (`conformance.md` §5).
- **Design questions are problems to decide (2026-11-30).** A Design-tab question says what is wrong and shows Figma
  and the app side by side; OK against N/A settles N/A (`conformance.md` §4).
- **Design tab items for Design and RD (2026-11-06).** Each item opens with a plain sentence (what differs, Design's
  value, the app's); raw values sit under 「How it was measured」; no ΔE or tool terms (`conformance.md` §4).
- **Colours set and drawn (2026-11-05).** A colour item lists the value set (Figma fill and token, the app's value
  and resource) beside the colour drawn on each image (`conformance-check.md` §3).

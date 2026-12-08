# Verifying the bugs before the report

`/qa-report <TR>` covers the whole job: when the bugs in scope have no verdicts on the TR's build yet, verify them
first (run folder `runs/<date>-<tr>-verify/`, `bugs.md` with each bug's filed description), then report.

## One journey, fewest steps

Never start fresh for each bug. Before touching the phone, write `verify-plan.md`:

1. List what each bug needs: the stage of the feature's flow it starts from (a new item, a stage of an existing one,
   a setting, a language) and what it costs (turns, credits, Wi-Fi off, waits). Its root cause, Solution and impact
   area from RD's notes (*RD's notes: root cause first*).
2. Order the checks along the feature's own flow, so one session carries as many bugs as it passes through. Reuse an
   item already on the phone at the right stage before making a new one.
3. Share steps: one action can check several bugs at once. Start long waits (a refund that takes 30 min) early and
   check them at the end. Put settings changes (system language, account) last and restore them once.
4. Count the plan's cost against the account's limits (daily free uses, credits) before starting; a step the limit
   would block goes where it still fits, or the user decides.

Then run it in that order, one segment per context (`preferences/runs.md` › *One section per context*), noting every bug's
evidence as it is passed. A bug whose stage the journey could not reach is Hold.

## RD's notes: root cause first

Every verify, on every product, starts from what RD wrote on each bug: the **resolve note** (four fields:
**RootCause**, **Solution / Workaround**, **Function / Behavior / OS / HW might impact**, **Changeset**) and the
**comments** on the eBug page (RD's analysis, often with the code path and how to reproduce it; a PM ruling). The
newest of each supersedes earlier ones.

1. **Fetch** into the run folder, no MCP call needed:
   `PYTHONIOENCODING=utf-8 python .claude/skills/ebug-tr-filer/scripts/ecl_query.py rd <BugCode…> --json > rd-notes.json`
   (per bug: the newest resolve note, the builds it was resolved in, and every comment not written by the bug's
   creator, oldest first). Old-ASP bugs have no comments in the API: read their status log (`bug <code> --log`). A
   bug with neither is verified from its description alone; say so in `verify-plan.md`.
2. **Keep the root cause in mind.** Write each bug's root cause in one line in `verify-plan.md` and test **the
   mechanism it names**, not only the filed repro: the condition that went wrong (a cancelled turn counted as a
   failure, a charge made before the upload, a path not kept on the task), and every way into that condition. A
   repro the run cannot reach is no reason to hold the bug while the root cause names another way to reach the same
   code path (RD's comment often gives it under 「驗證」 / steps); try that way before calling it Hold.
3. **Test what the Solution says.** The Solution is the behaviour the build now has: copy each concrete rule into
   `verify-plan.md` beside the bug's Expect Result and check every branch it names, including the branches it says
   stay as before (「a real failure still shows the error」).
4. **Expected behaviour.** A Solution that changes the expectation ("ux modify", "after discussion, we decided …")
   is what the build is held to: the build doing what the Solution says is OK, even where the bug's Expect Result
   asked for more. A PM comment, a newer spec item that contradicts the Solution, or a "no need fix" note that
   leaves the filed symptom as it was, go to the user before the verdict (list them in the run's result), not into
   Fail or OK on the agent's own reading.
5. **Side effects from the impact field.** The *might impact* field names the area the change can break; check it
   on the build as part of the same journey, plus everything the Solution says it changed beyond the bug itself:
   - "only affect <room / feature>": walk that room's other actions that touch the changed code;
   - a named sibling feature or OS / hardware condition: run the bug's path there too;
   - "n/a", "low" or empty: still check the places the Solution names.
   Where the Changeset is a link the agent can read, its changed files may show other callers to check; it is
   optional and never a substitute for the phone.
6. **Record** per bug in the segment result: `RD note: <root cause> → <solution, one line>` and
   `Side effects: none seen (places checked: …)` or the finding.

## Side effects of the fix

A fix is checked as it looks, not only as the page source reads. For every bug judged fixed, before the verdict:

1. Name what the fix added or changed on screen (a new line, control, colour, message, wait) and every place it
   shows: each screen the bug names, plus the others that share the component.
2. Look at each place's screenshot (open the image, not just the text) for: legibility against what is behind it
   (measure text against background where it looks faint; under 4.5:1 for body text, or clearly fainter than the
   other text of the same role, is a finding), clipping or truncation, overlap, wrapping that pushes a control off,
   a wrong colour for the theme, and the old layout around it broken.
3. Compare with the Design frame for that place where one exists; where the Design does not draw it, compare with
   the neighbouring text of the same component (the in-product basis).
4. Check one step past the fix: the action the new element leads to still works.

Write it in the segment result as `Side effects: none seen (places checked: …)` or the finding. A finding does not
fail the original bug; it goes under *Other observations* on the review page with its evidence, deduped against the
pool (another tester may have filed it), and is filed only if the user asks.

## Expected = today's spec

A bug's Expect Result is what the spec said when it was filed. Before verifying, check it against what the repo
holds now. First bring the repo up to date: the Figma change check of spec-agent-v2 step 0 (one small call per
Figma file, `figma-check.ts`). A changed board that touches a bug's flow is read before its verdict; the full
analysis pass can follow later. Beyond that, no Figma or PDF call is needed when the repo already has it:

- RD's notes (`ecl_query.py rd <code>`: the resolve note and the eBug page's comments; RD and PM often cite a spec
  change there);
- the table row the bug came from (`cases.csv`, its Notes) and its rules in `requirements.md`: `Changed` notes and
  Open questions;
- the newest spec set's `extracted/` (`board-notes.md`, Figma frames dated after the filing, `figma/` board images).

Then judge the build's current behaviour against the current spec:

- The spec changed and the build does what it now says → OK, with a `Note:` naming the newer frame.
- The build differs from the current spec too → Fail. Write `Expected Result:` from the current spec (name the frame
  or rule), not from the bug's original text, and test every stage the newer spec splits the flow into.
- An open question decides it (RD's reading is not a PM ruling) → Hold. Tell the user which question it is.

**Does what the bug expected = pass.** When the build now does what the bug's Expect Result says, it is OK. An
unread or newer board, a pending Figma check or an open question does not hold it: list that in the run's result and
tell the user, since a newer spec that wants something else is a new finding, not a reason to keep this ticket open.
Hold is only for a path not checked, or for a build that differs from the bug's Expect Result where an open question
decides which is right.

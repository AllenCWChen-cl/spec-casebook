# The filing run: order of work, spec links, traps

Part of the `ebug-tr-filer` skill (read `SKILL.md` and `references/spec-agent-v2-overlay.md` first). `SKILL.md` keeps the
hard preconditions and a one-line list of these steps; this file is each step in full.

## Order of work

1. **Identify the ticket system.** 4-digit TR serial = IF3 (API available); 3-digit = old ASP (web
   form only). See `references/api-filing.md`. The TR module lives under `/TR/`, not `/Ebug/`
   (URL table in `references/api-filing.md`).
2. Read the TR: build, OS Language string, and form `FA`'s `ProductID` / `TemplateID` / `ParentTRCode`. **The eBug
   template is the TR's own** (its `TemplateName`; the ID from `preflight`), never a shared pool unless the user
   names it for the batch; `ecl_if3.py create` refuses a mismatch (`references/api-filing.md`). A product's template
   and pool names are in its profile.
3. **Re-verify every finding on the device** against that build (*Verifying on the device*, `SKILL.md`).
4. **Dedupe** with `TSR.EbugSearch`, or a fresh export if the API is unavailable
   (`references/dedupe.md`). Say on the review page what you searched and what you found.
5. **Build and publish the review page, hand over the link, and STOP.** Wait for the user.
6. On their decisions: rewrite each body **in the draft file** from their context notes, then
   `drafts_to_bodies.py <drafts> --out upload/bodies.json --stage upload/ --decisions decisions.md`
   — it drops held entries, applies Sev/Belong/Short Description overrides, stages every cited
   screenshot, and lists every context note still to be folded in.
   Then write `upload/boxes.json` and run `make_filing_sheets.py`. See *Marking the problem area* (`references/web-form.md`):
   every attached frame gets a red 5px box around the defect.
7. **Run the pre-filing format check and get it to zero errors.** Nothing is submitted until it is
   clean — see `references/format-check.md`. This is the step that stops a batch shipping without
   feature names.
8. File the **first** bug end-to-end, then **read it back from the server** and check Project,
   Version, Build No, TRCode, BugBelong, Severity, status, that every attachment is listed **on the page**
   (IF3: `ecl_if3.py files <BugCode>`, i.e. `DataJSON.UploadFiles` — not the stored-files list) and every
   inline `{filename}` resolves. On the API path, `Version` specifically — it has been observed not
   to persist.
9. **If that read-back passes, keep going and file the whole batch without stopping.** Do not pause
   for approval between tickets and do not ask again — the sign-off at step 5 covers the batch, and
   the step-8 read-back is what proves the mechanics. Only stop early if a ticket fails to file or
   comes back wrong; then fix the cause and resume.
10. **Read the batch back and write it into the deliverables** — see *After filing* (`references/accounts-and-after.md`):
    `ecl_if3.py export-filing` → `filed_bugcodes.json` (both paths), the `Filed by:` line in each draft
    file, and a `filed_bugcodes.md` for humans.

**Step 5 is the only hard stop.** Everything before it is yours to run unattended; steps 7 and 8 are
self-checks you verify yourself, not questions for the user. Stopping after every ticket, or
re-asking for approval the user already gave in their decisions table, is re-litigating a settled
decision and wastes their time.

## Spec links — get them from Figma in the built-in browser (2026-09-17)

The user is signed in to Figma in the built-in browser pane (the product's Figma team project is named in its
profile). When an entry needs a `Spec Link:` and `Figma/INDEX.md` has no URL for that sheet, look it up there
instead of writing `Spec Link: none`:

1. Open the project's file list and find the file that holds the sheet; open it and click
   the page named after the sheet in the Pages list (`find` by page name is the reliable locator).
2. **Share → Copy link** — the link the user wants on record. The pane's clipboard does not reach macOS
   (`pbpaste` still shows the old value), so hook it first:
   `navigator.clipboard.writeText = t => (window.__copied ||= []).push(t)` … click *Copy link* by element
   ref, then read `window.__copied`. Shape: `…/design/<file>/<name>?node-id=<page>&t=<token>-1`.
3. Write the URL into `Figma/INDEX.md` beside the sheet, into the draft's `Spec Link:` line, and — for tickets
   already filed — into the ECL description via the edit page (`DoEdit` → set `t756205` → *Modify*), then
   read it back.

## Traps

- **The saved screenshot may not be the frame you judged.** `get_window_state` with
  `screenshot_out_file` captures fresh — if video is playing, the file differs from the inline
  image you read. Pause first, or re-capture and check the file before attaching.
- Submitting emails Creator/PM/PL each time. 16 bugs = 16 emails. Confirm the user expects that.
- Closing the create form loses everything; there is no draft state.
- **A pool may give a new bug another first status than NewCreated** (a review pool lands it as
  **BugNeedReview**); which pools do is in the product's profile. Read the status back, do not assume it.
- **Set the Description before you stage the composites, and you will ship a body whose
  `{filename}` points at nothing.** Build the attachments first, then the bodies (a batch's first bug went in
  with `DescHasImg:false` and had to have its description re-set before submit).
- **The ECL session expires silently.** A `fetch` that returns the sign-in page HTML looks like a
  successful request. Check the response body for a login form before trusting a read-back.
- On the API path there is **no idempotency** — a retried create opens a second bug.

# PhotoDirector: QA Reports

Read with `qa-report` (`node scripts/profile.ts phd qa-report`). These rules are for **PhotoDirector Android (PHD-A)
TRs only** (user, 2026-11-13); a PhotoDirector iOS TR follows the skill as written.

## PHD-A QR: the team template QR261102-0081

- **Scope:** verify every bug on the TR's verify list, whoever created it (Creator ALBERT_CHANG, WILLY_WU, …); the
  bug rows keep their own Creator.
- **Draft:** `"style": "phd-a"`, `"textOnly": true`, `"shortDescription"` = the TR's Short Description copied
  verbatim (e.g. `20.19.0.v202611111946 (Deluxe) for CyberLink 9 Languages + RUS + PTB (Enu, Cht, …) (R3)`).
  `qa-report.ts check` enforces these.
- **Form fields:** Short Description (the TR's), Test Result `PHD-A - Bug verification [OK=n, Fail=n]`, Testing
  Date. Test Result Details is that same Test Result line only (no lettered list). Product Version, Build Day,
  Build No., Operation System and OS Language stay empty. No attachments, no uploads to the eBugs.
- **OK Reason** (the row's `summary` is the middle sentence, ending with a full stop):
  ```
  Verified OK with 202611111946 build.
  AI Hair Color template names now stay on one line and are no longer truncated.
  Risk test: n/a
  ```
- **Fail Reason** (`observed` / `expected` in English, `observedZh` / `expectedZh` the 摘要 in Traditional Chinese):
  ```
  Verified Fail with 202611111946 build.

  Result:
  Small triangles still show at the bottom corners of the First and Last Frame sample photos.
  摘要：首尾影格範例圖下方兩角仍出現小三角形。

  Expected Result:
  The sample photos should show no triangles at their bottom corners.
  摘要：範例圖下方兩角不應出現三角形。

  Risk test: n/a
  ```
- The build in a Reason is the build number alone (`202611111946`, no version, no device). The skill's *Wording*
  (Short Description, lettered Details, Account line) and `references/evidence.md` do not apply to PHD-A.

## RD's resolve note drives the check (user, 2026-11-25)

PHD-A RD writes the four resolve fields on every bug: follow `qa-report/references/verify.md` › *RD's notes: root cause first*
on every PHD-A verify. What it has meant so far:

- **P0074:** the limit is the total of empty slots on all pages, and photos fill the tapped slot, then the same
  page, then the other pages in order. The Solution ("ux modify") replaced the bug's Expect Result: no 20 cap.
- **P0138:** no answer, a 5xx, a 401 or an unreadable answer each ends in the network error (dialog offline, toast
  online); AI Transition and CineStory show the same dialog, so the path is run there too.
- **P0162:** "only affect" the room: Adjust and Filter are cleared after Removal, so they are not applied twice.
- **P0080 / P0160:** new text, stickers, photos and frames go to the screen centre.
- A Changeset that is a Git or Trac link can be read with `gh`.

## Form notes (QR261113-0020, 2026-11-13)

- Standard Report is `QRTemplateID=14830` on the PHD-A TRs (`product.json` › `android.qr_template_id`).
- Operation System lists Android 11–15 only: an Android 16 phone leaves it unticked.
- The TR's verify list and the tickets moved to Close about two minutes after Create, not at once.
- `PHA25…` / `PHA262026-…` bugs are old ASP: no API uploads.
- **Final Report (By lead), PHD-A (QR261126-0069, 2026-11-26).** Template `QRTemplateID=1655`
  (`…/NewCreated?QRTemplateID=1655&TRCode=<TR>`). Team format (template QR261030-0025): Short Description = the TR's
  Short Description + ` - Final Report`; Test Scope ☑ Basic Functional Test, plus ☑ Bug Verification when bugs were
  verified on the TR; QA Lead Note (`#QALeadNote`) `Failed with new issue (S1:n, S2:n, S3:n)` when bugs were filed on
  the TR (counts per severity), else `Failed with known issue (…)` from the TR page's Known Bug(s) toggle counts.
  Severities (user, 2026-11-26): write each of S1, S2, S3, S4 that has at least one bug, in that order, and leave out
  those with 0 (`(S2:13, S3:33, S4:2)`). New-issue counts are the TR page's 「QA Generated Bugs: n ( S1… S4…)」 line
  (Cancelled bugs left out; same as `ecl_query.py bugs --tr <TR>` without Cancelled). The user may name another Test
  Scope (Fully Test, QR261126-0070); Bug Verification is added when the TR's verify list was verified. Every other
  field empty. Fields: `#QR_Edit_ShortDescription`, checkboxes under `[data-if3-path="FormData.TestScope"]` (value 2 =
  BFT, 9 = Bug Verification). Create takes ~10 s.

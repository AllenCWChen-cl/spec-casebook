# Evidence on each eBug

A QR's Reason reaches every linked bug, so each bug's evidence goes on that bug and the QR carries no ZIP: readers
open the bug and its files. This holds on every TR unless the product's profile gives a text-only team template
(`"textOnly": true` in the draft). `"textOnly": true` is otherwise only for a bug that cannot take files: old-ASP
bugs cannot take API uploads.

- `qa-report.ts upload` runs `ebug-tr-filer`'s `ecl_if3.py upload` per row (public code endpoint,
  `formDataPath=$.UploadFiles`). It skips names already on the page and reads the page's list back. `pack` refuses
  per-bug drafts.
- Files are named `<version.build>_<BugCode>_…` and stay under 5 MB; the Reason's last line names them
  (`Evidence: {file.png} {file_log.txt}`).
- An upload adds the files credited to the tester, with no Activity Log line, and leaves status and handler
  unchanged, on open and on closed bugs alike.
- Upload before Create, so RD reads a Reason whose files are already there.
- **Uploads cannot be removed** (API or page), so they go only after the tester approved the review page for this
  revision, and a wrong file stays on the ticket.

This is part of the QR exception to *No comments on existing tickets*: files only, on the bugs in the QR, never a
comment.

## Old drafts with a ZIP (retired)

Drafts with `"attachToBugs": false` kept one evidence ZIP on the QR. No new QR uses it. For those drafts only: the
ZIP went in the Create form's upload section (its `input[type=file]`), which uploads at once and lists the file with
its link `https://ecl.cyberlink.com/IF3/Data/Download?o=iForm/…zip`; that link went in the draft's `evidence.url`,
and `text` put it in Details and every Fail reason. The public Attachment API refuses QRs ("No permission"), and
adding a file to a saved QR means Edit › Save.

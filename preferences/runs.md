# Team preferences: Runs and the phone

Read before planning or running any segment on a phone, a recheck, or a phase wrap-up. Part of the team's standing rules (`AGENTS.md` › *Team preferences* is the index and holds
the rules for every session). Each rule is one line: what to do, and where the full rule is; **read the file a line
names before doing the work it covers.** Who asked and why: `AGENTS-HISTORY.md` (same title). Used by: `spec-agent-v2/references/run.md` and its platform file.
Add a new rule here dated, in one line, and put the full rule in the skill or reference file that applies it.

Pointers: *overlay* = `ebug-tr-filer/references/spec-agent-v2-overlay.md`; `conformance*.md` and `source.md` are under
`figma/references/`, `verify.md` and `evidence.md` under `qa-report/references/`, `owner.md` and `entry.md` under
`ebug-draft-generator/references/`; other files are under `spec-agent-v2/`.

- **One section per context (2026-10-27).** Every run works section by section (segment, phase wrap-up, board group);
  the user's chat only orchestrates, each section in a new subagent with a self-contained brief, else a cleared
  worker session, else a new chat the user opens (`run.md`, "Keep going without asking").
- **Stall watchdog, no polling (2026-11-23).** Every segment runs beside a background `scripts/run-watchdog.ts <run
  dir>` (DONE on a new checkpoint, STALL after 20 min without activity); never poll a segment; a stall is checked
  against usage before the segment is stopped and resumed fresh (`run.md`, *Stall watchdog*).
- **One Appium server per port (2026-11-12).** Never start `appium` by hand; `device-android.ts start|restart` starts
  the shared server only when none exists (`run-android.md`).
- **On the phone (2026-10-21/27).** Wi-Fi may be toggled for offline cases once the phone is on USB; rows are reached
  only with `scrollto` / `pink`; Auto-Lock Never, `device.ts restart` at every segment, never uninstall WDA; exit 75
  = BLOCKER, pushed to the user (`run.md` steps 1, 3, 4, with the platform's file: `run-ios.md`, `run-android.md`).
- **Phone settings for fixtures (2026-11-18).** A phone or app setting a row's fixture needs (notifications,
  permissions, media access, gallery contents, in-app account consents) is changed by the run itself and restored
  after the row; Android via `scripts/phone-settings.ts`. Never typing passwords, purchases and the no-uninstall
  rules stay (`run.md` step 4, `run-android.md`).
- **First-launch consent on the phone (2026-11-04).** After a (re)install the agent passes the consent screen itself
  (「Get Started」) and allows every permission the app asks for. The agent never types passwords: sign-in is the
  user's unless the phone signs in with its Google account button (`fixtures.md`).
- **Android sign-in: the phone's Google account first (2026-11-18).** Sign the app in with the Google account already
  on the phone (on the Sony: acda.test7); 「Continue as <name>」 in Chrome may be tapped; only when that fails does
  sign-in go to the user (`fixtures.md`).
- **Phone fixtures (2026-10-27).** What a run needs on the phone or account is in
  `library/<product>/<feature>/<platform>/fixtures.md`.
- **Download files yourself (2026-12-04).** A file the work needs (a ticket attachment, a spec, a sheet) is fetched
  by the agent: from the command line when a token or public link allows it, else by clicking the page's Download
  button in the browser pane or with computer use; ask the user for the file only when both fail
  (`reading-the-spec.md` › *Jira ticket as the spec* step 3).
- **Build downloads (2026-11-05).** The build under test from a TR's OneDrive folder is downloaded without asking;
  say the file name and size in chat, then check the MD5 (`run-android.md`, `fixtures.md`).
- **Credits: use what a row needs (2026-11-26).** Runs, rechecks and verifies spend whatever in-app credits a row
  needs with no separate go-ahead; a row is never Blocked only to save credits; check every path a bug names. Buying
  credits stays under the product's test-purchase rule. **Buying credits (2026-12-07):** on the QA phones' test accounts
  with a test build, buy credit packs whenever rows need them, no go-ahead, while the store sheet shows a test purchase.
- **Seat size in Settings (2026-11-17).** The seat size (Pro 1, Team 1.25 / 6.25) is set per computer on the pages
  server's Settings page or `scripts/settings.ts seat N`; the orchestrator reads usage itself (`get_usage`) at every
  segment and asks for the seat only when none is set (`run.md` › Time and token summary).
- **Plan usage (2026-10-21).** The account is shared, so usage-card readings overstate a run: the run plan's main
  figure is a token-rate estimate calibrated on P1 (`library/usage-calibration.json`, shared), the account total shown muted
  (`run.md`; header of `plan-page.ts`).
- **Parallel phones: investigate only.** An open idea in `INVESTIGATE.md`; do not build multi-device support without
  asking.

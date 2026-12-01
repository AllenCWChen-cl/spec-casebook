# PhotoDirector: standing rules

The PhotoDirector team's own preferences, moved out of `AGENTS.md` on 2026-12-01 so the shared rules stay
product-neutral. Read before any work on a PhotoDirector feature (`node scripts/profile.ts phd`). Add new
PhotoDirector-only preferences here, dated, in one or two lines; a rule for one skill goes in `<skill>.md` beside
this file.

- **PHD-A QRs (user, 2026-11-13).** On PhotoDirector Android TRs only: verify every bug on the verify list whoever
  created it, and write the QR exactly like the team template QR261102-0081 (TR's Short Description, Details = the
  Test Result line, `Verified OK with <build> build.` + one sentence + `Risk test: n/a`, text only); `library/phd/profile/qa-report.md`, draft `"style": "phd-a"`. Every other TR keeps *Evidence on each eBug* (REQ-099): the 2026-11-13
  text-only QR rule was not adopted outside PHD-A (user, 2026-11-26).
- **RD's resolve note on PHD-A bugs (user, 2026-11-25).** Before verifying a PhotoDirector Android bug, read RD's
  newest resolve note (RootCause, Solution / Workaround, might-impact area, Changeset; `ecl_query.py resolve`), test
  what its Solution says and check its impact area for side effects; a Solution that changes the expectation is what
  the build is held to (P0074) (`qa-report/references/verify.md` › *RD's notes: root cause first*, `library/phd/profile/qa-report.md`).
- **PHD Premium by the backdoor (user, 2026-11-12).** A PhotoDirector Android run never waits for a Premium sign-in:
  the agent turns 「Set to subscriber」 on (Premium) or off (Free) in Settings › About's debug dialog itself
  (`run-android.md`, KP-131).

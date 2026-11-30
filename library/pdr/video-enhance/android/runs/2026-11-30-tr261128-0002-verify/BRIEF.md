# Segment brief — TR261128-0002 verify (read this first in every segment)

You run one segment of a bug-verify journey on a real Android phone for repo
`/Users/ethanhsuqa2/Desktop/AI Agent/pdr-spec-casebook`. Read `AGENTS.md` (team rules), then
`.claude/skills/spec-casebook/references/run-android.md` (how `scripts/device-android.ts` drives the phone), then in
this run folder: `verify-plan.md` (the journey and what each bug needs), `bugs.md` (each bug's filed description),
`rd-resolve.txt` (RD's newest fix note per bug: test what its Solution says and check its impact area),
`spec-check.md`, and `result.md` (what earlier segments found; append to it, never rewrite others' sections).

- Run folder (RUN): `library/pdr/video-enhance/android/runs/2026-11-30-tr261128-0002-verify`
- Phone: Samsung SM-A5560, adb serial **R5CXA1FBTFJ**, Android 17, 1080 × 2340. Pass the serial to `start`.
  Another phone (HQ61563393) is also on adb: never touch it.
- App: PowerDirector `com.cyberlink.powerdirector.DRA140225_01`, build **16.9.0.2611271** (sideloaded APK, the TR's
  build). Server **Stage** (yellow Launcher bar; `/sdcard/cyberlink/PDR/testserver.config`).
- Driving: `node scripts/device-android.ts RUN start R5CXA1FBTFJ` / `restart` at segment start, `logcat start`,
  then `els`, `texts`, `tap`, `lbl`, `id`, `drag`, `shot NAME`, `back`, `launch`; `pull-logs <segment>` at the end.
  Look at screenshots yourself (Read the png) before judging anything visual.
- Evidence: screenshots named `16.9.0.2611271_<BugCode>_NN_<what>.png` under `RUN/screenshots/`; log excerpts for a
  bug as `RUN/16.9.0.2611271_<BugCode>_log.txt` (no server keys or tokens in excerpts). 2–4 decisive images per bug.
- Verdicts per bug: **FIXED** (does what the bug's Expect Result / RD's Solution says on every path the bug names),
  **NOT FIXED** (any original symptom still happens; say what you saw vs. expected), **HOLD** (a path not checked,
  fixture missing; say why). A new problem seen on the way never fails the bug: list it under
  "Other observations" with evidence. Side effects: for each FIXED bug, look at what the fix changed on screen
  (legibility, clipping, overlap, layout) and RD's impact area; write `Side effects: none seen (places checked: …)`
  or the finding.
- Rules: credits may be spent as a bug needs; never type a password; allow every permission the app asks; never
  post or send anything to other people (share sheets: stop before posting); restore every setting you change
  (notifications, gallery visibility, AIGC switch, language) before you finish; never uninstall or `pm clear` the app
  unless the segment brief says so; never comment on eBugs.
- Write your section into `RUN/result.md` (heading `## <segment>`): per bug a short block with Verdict, Steps (one
  line), What happened, Evidence files, RD note checked, Side effects. End your reply with a compact table
  BugCode | Verdict | one-line reason, plus anything the next segment must know (app state, credits left, open
  screens, settings not restored).

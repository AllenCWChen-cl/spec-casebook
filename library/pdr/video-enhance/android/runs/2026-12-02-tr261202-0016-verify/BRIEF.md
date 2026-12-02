# Segment brief — TR261202-0016 verify (read this first in every segment)

You run one segment of a bug-verify journey on a real Android phone for repo
`/Users/ethanhsu/Desktop/pdr-spec-casebook`. Read `AGENTS.md` (team rules), `node scripts/profile.ts pdr` (PowerDirector
rules), then `.claude/skills/spec-casebook/references/run-android.md` (how `scripts/device-android.ts` drives the
phone), then in this run folder: `verify-plan.md` (the journey and what each bug needs — your segment's rows),
`bugs.md` (each bug's filed header and comments; `python3 .claude/skills/ebug-tr-filer/scripts/ecl_query.py bug <code>`
prints the full description with Repro / Expect Result if you need it), `rd-notes.txt` (RD's newest fix note and
comments per bug), and `.claude/skills/qa-report/references/verify.md` (RD's notes first; side effects of a fix).

- Run folder (RUN): `library/pdr/video-enhance/android/runs/2026-12-02-tr261202-0016-verify`
- Three phones run at once; **touch only yours**:
  - **A** Samsung SM-A5560, serial **R5CXA1FBTFJ**, Android 17, 1080 × 2340, 450 dpi (384 dp wide). Release-signed
    2612021 (no view data; measure from page-source bounds: dp = px × 160 / 450).
  - **B** Sony Xperia 10 III, serial **HQ61563393**, Android 12, 1080 × 2520, 460 dpi (376 dp). Debuggable 2612021:
    `node scripts/android-viewdump.ts dump <out.json> --serial HQ61563393` gives exact text size, weight, colour.
  - **C** Samsung SM-A5360, serial **R5CTB22S05Y**, Android 15, 1080 × 2400, 450 dpi (384 dp). Debuggable 2612021
    (viewdump with `--serial R5CTB22S05Y`).
- Driver state per segment: `node scripts/device-android.ts RUN/<segment> start <serial>` (your segment folder is
  `RUN/A`, `RUN/B` or `RUN/C`), then `restart` at the segment start, `logcat start`, `els`, `texts`, `tap`, `lbl`,
  `id`, `drag`, `shot NAME`, `back`, `launch`; `pull-logs <segment>` at the end. **Never share helpers between phones:**
  any wrapper script goes in your segment folder under a name with your segment in it, and every raw adb command uses
  `adb -s <your serial>`. Look at screenshots yourself (Read the png) before judging anything visual.
- App: PowerDirector `com.cyberlink.powerdirector.DRA140225_01`, build **16.9.0.2612021** (the TR's build, already
  installed on all three; check `device-android.ts RUN/<seg> build` reads 2612021). Server: whatever the phone is on
  (read the Launcher bar: yellow = Stage) and write it in your result. Account: read it with its tier from the
  Launcher ☰ menu at the start and write it in your result (`Account: <e-mail> (Premium|Pro|Free)`); signed out → the
  phone's Google account button, never a password.
- **RD's note first:** for every bug, read its block in `rd-notes.txt`, keep the root cause in mind and test whether
  that cause is gone on every branch the Solution names, then walk the impact field (`Function:`) for side effects.
  A filed repro you cannot reach is not Hold while another way into the same code path exists: try it first.
- Evidence: screenshots `RUN/screenshots/16.9.0.2612021_<BugCode>_NN_<what>.png` (`mkdir -p` it; copy from your
  driver's shot folder if it saves elsewhere); log excerpts `RUN/16.9.0.2612021_<BugCode>_log.txt` (no tokens, keys or
  e-mails except the test account). 2–4 decisive images per bug. Each file under 5 MB.
- Verdicts per bug: **FIXED** (does what the bug's Expect Result / RD's Solution says on every path the bug names),
  **NOT FIXED** (any original symptom still happens; say what you saw vs. expected), **HOLD** (a path not checked or a
  state not reachable after every way was tried; say what you tried). A new problem seen on the way never fails the
  bug: list it under "Other observations" with evidence. For each FIXED bug, look at what the fix changed on screen
  (legibility, clipping, overlap, layout, Design value) and the impact area; write `Side effects: none seen (places
  checked: …)` or the finding.
- Rules: spend credits a bug needs (no separate go-ahead); test purchases only on a Google Play test sheet; never type
  a password; allow every permission the app asks; never post or send anything to other people; restore every setting
  you change (Wi-Fi, language, appearance, notifications, debug switches) before you finish; never uninstall or
  `pm clear` the app; never comment on eBugs; never touch another segment's phone or folder.
- Write your section into `RUN/result-<segment>.md` (one file per segment, so parallel writes never clash): heading
  `## Segment <X> — <phone>`, then Build / Server / Account lines, then per bug a short block: Verdict, Steps (one
  line), What happened, Evidence files, `RD note: <root cause> → <solution>`, Side effects. End `result-<segment>.md`
  with a checkpoint line `CHECKPOINT <segment> done <time>` and also append that line to `RUN/<segment>/run-state.md`.
  Your final reply: a compact table BugCode | Verdict | one-line reason, then anything not restored or worth knowing.

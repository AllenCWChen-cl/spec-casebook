# Design check: capture while running

Part of the design check (`conformance.md`). This file is §2: how a Design screen is captured on the phone, in a
spec agent v2 run (automatic), in a design pass, and when a set of captures is discarded (*All or again*). What an Android
capture also saves from inside the app is in `conformance-android.md`.

## 2. Capture while running

`node scripts/device.ts <run dir> design <screen id> [--part N] [--anyway "<why>"] ["note"]` (Android: `device-android.ts`) saves the
screenshot and page source of the screen on the phone and logs it with the case running. Both are of one moment
(user, 2026-11-04): the source is read again after the screenshot and the pair kept only when no text moved, up to 5
tries; a screen that never holds still is saved `unsettled` and the check flags it (`state`), so capture it again
once still. A capture taken while a chat was still scrolling put every app box on the wrong thing.
The capture is refused when it is not in its frame's state (user, 2026-11-04): dark or light (from the frame's fill,
else its image) and the keyboard up or down, as `design.ts … screens` lists for each screen; `--anyway "<why>"` keeps
it with the reason (the app ignores dark mode: then it is a finding). The automatic watch skips a screen shown in the
wrong state the same way. Never copy one frame's capture to another frame of different state.

- **In a spec agent v2 run (default): automatic (user, 2026-11-04).** `device.ts <run dir> case <TC-…>` (both platforms)
  arms a watch (`scripts/lib/design-watch.ts`, local `.design-watch.json`) of the screens the row reaches and of every
  other routed screen the run has not captured. Every page source the device script reads anyway (taps, `els`,
  `texts`, `scrollto`, the end of a `waitfor`; on Android every read) is matched against their short Figma texts, and a
  match is saved like `design <id>` with `auto` and the match in `captures.jsonl`, printed as one `design: captured …`
  line: no extra call, navigation or tokens. A match is the check's arrival rule made stricter: the row's own screens
  60 % of 3+ texts, any other screen 80 % of 4+ texts with a clear lead over the next best (a loading or failure state
  drawn beside it is not taken for it); frames drawn with the same texts share one capture. A match is never saved over
a screen already captured in the run (a hand `design <id>` after `case` takes it off the watch), and a frame with a
dark or light background (a board drawing each screen in both) is only taken from a screenshot of the same appearance
(the screenshot's brightness; an unreadable one is not filtered). At `case` the script names
  the row's screens with too few texts to match, and at the next `case` (or `case -`) the ones the row passed without:
  capture those by hand (`design <id>`) if they did show, else a later round does. The `state` check and the review
  passes still catch a wrong state. A computer without the Figma data (`out/`) gets one line saying so and captures by
  hand (`design.ts … screens <TC-…>` lists a row's screens).
- **All or again (user, 2026-11-11).** A design check is made on one complete set of captures. When a run leaves any
  routed screen uncaptured or in the wrong state (or, on Android, captured without view data), do not check or review
  it and do not top it up from `--left`: discard its design captures (`git rm` its `captures.jsonl`, move its
  `screenshots/design/` to `screenshots/design-discarded/`) and, once the phone is free, run a design pass on the
  re-signed debuggable build (`android-viewdump.ts prepare`) that captures every routed screen. A screen that cannot be
  brought about on the platform (no fault switch) is excluded on the Plan view with that reason first.
- **A design pass** (asked for on its own, or a feature with no table): its own run folder `runs/<date>-design/`.
  After a spec agent v2 run on the same build, `design.ts … screens --left <run>` lists only what that run did not capture,
  and the pass walks just those (check both run folders; the Design tab shows the newest capture of each screen).
  Otherwise `design.ts … screens` lists every routed screen in journey order with its row or Design path. Walk them segment by
  segment (one board or at most 40 screens, each in a clean subagent context) under the spec agent v2's run rules
  (spec-agent-v2 `references/run.md`: device restart, `scrollto` / `pink`, fixtures, needs, the product profile's no-reinstall rule for a phone, nothing charged beyond what the run allows).
- **Both asked at once** (a spec agent v2 run and the design check): one run. The spec agent v2 run captures as it goes; the
  check and the review run at the phase wrap-up on that run folder, and a design pass covers only `--left`.
- **Only the frame's state.** Match the frame's language (English unless it says otherwise), appearance, tier and the
  state its name says. A screen whose state cannot be brought about is not captured under its id: name it in the
  segment reply with the reason. A frame taller than the phone: capture the top, scroll, `--part 2` (3, …).

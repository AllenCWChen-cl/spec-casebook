# Design check: Android view data

Part of the design check (`conformance.md`), read with §2 (capture) and §3 (check, `conformance-check.md`) on
Android: what a capture saves from inside the app, how the check uses it, secure screens, and the view dumper.

## What the check reads from it

**Android: the app's own view data (user, 2026-11-04).** When the app on the phone is the debuggable
build, every Android design capture (`device-android.ts … design` and the automatic watch) also saves the app's view
data: the full dump locally (`<id>.viewdump.json`, git-ignored) and the texts and fills the check reads
(`<id>.views.json`, shared with the capture). The check then takes each matched text's colour (ΔE over 6), size in sp
against Figma's points (6 % and 0.5 sp), weight (100 apart) and line count, and each fill's colour and corner radius
(over 2 dp) from it, marked `src: app` (「app data」 on the Design tab); OCR and pixels only where the view data has no
match. Sizes are compared in sp, before the phone's font scale; a phone not at font scale 1.0 (the product profile names the team's phones that are not) wraps differently, which the `lines` note says.

## Secure screens

**Secure screens are not captured black (2026-11-11, ported from rdqe-spec-contract-agent).** A window the app marks
FLAG_SECURE (the product profile names the screens known to) screenshots black or empty. Every Android design capture
(and `android-viewdump.ts dump`) first asks `dumpsys window` whether a visible app window is secure; if so, the view
dumper clears the flag on the app's own windows for the moment of the screenshot and puts it back, confirmed by
dumpsys both ways (`secure_cleared` on the capture). Without the debuggable build the capture is refused and says so;
a flag that will not come back stops with `adb shell am force-stop <package>`, which restores it. A screenshot that is
still empty, not a PNG or one flat colour below the status bar is refused too, whatever the cause.

## The view dumper

`node scripts/android-viewdump.ts` gets what no outside dump holds, from inside the app: each view's text colour,
size (px and sp), weight (100–900) and typeface, line count, alpha and visibility, background and outline, elevation,
on-screen bounds (they match the page source's) and the layout file's own attributes (`@dimen/…`, `@color/…`,
`@string/…`), for every window. It is the rdqe-spec-contract-agent's viewdump (copied with the user's approval into
`assets/viewdump/`), attached with `cmd activity attach-agent`, which needs a debuggable app: `prepare` re-signs the
installed release build debuggable (only `android:debuggable` added, the dex unchanged; their shared QA key from
`~/.spec-agent-v2/android/`, not committed) and installs it, which takes an uninstall the first time (the app's data,
sign-in included, is cleared: only with `--yes-uninstall` once agreed); `restore` puts the original back. Commands:
`build` (javac, d8, NDK clang; local), `prepare`, `dump <out.json>` (+ the screenshot of the same moment), `restore`.
Needs the Android SDK build-tools, a platform 31+, an NDK and JDK 17+. The product profile says which app and phone it was tried on. A debuggable build is
slower: no timing taken on it counts.

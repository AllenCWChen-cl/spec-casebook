# Gen AI auto-save dialog (Android) — what the phone needs before a run

What a run needs on the phone or the account, because none of it can be committed. Check it before the first segment;
a new row that needs a new photo or account state adds it here in the same draft.

## Phone, app and account
- Phone: Samsung Galaxy S23 (SM-S9110, adb serial RFCW2198L7B, Android 16, 1080 × 2340), on USB, Stay awake on, no
  PIN. Always pass the serial (a Pixel 8a may be attached too).
- PhotoDirector for Android 20.19.5 (90201950) or the TR's build; Test server on (Launcher shows 「Test Server」).
- Tier: Premium by the debug dialog's 「Set to subscriber」 (KP-131); AI Exposure rows (TC-011, TC-013) need it.
- Sign-in: the phone's Google account by the app's Google button, no password (AGENTS.md); generations and credits
  work signed out too (credits belong to the device UUID, KP-148), so a failed sign-in is noted, not a blocker.
- Credits: enough on the Test Server device UUID for about 15 generations (AI Headshot, AI Try On, AI Art, Image
  Fusion, AI Glow Up, AI Background, AI Exposure). Keep 「Get Fake Credit UUID」 off so `pm clear` keeps the balance.

## Resets
- Rows whose Precondition says 「Reset (part of this case)」 start from `pm clear` (logs pulled first), then KP-137:
  consent, Test server on, Set to subscriber on, Support ScreenShot for free user on, relaunch, sign-in attempt.
- Never tap 「Don't show again」 on the AI Exposure close reminder (TC-013): one-way state.

## Photos
- At least one clear single-person portrait (face visible) and one full-body photo in the gallery for AI Headshot,
  AI Try On, AI Glow Up and Image Fusion.

## Not available
- A switch that makes the AI Exposure download fail (TC-011, DOWNLOAD_FAILED): Blocked observability unless the run
  finds a real way (Wi-Fi off during the download).

# Update plan — pdr/christmas-new-year-sale (ios), draft 20261204-164424

New iOS table (REQ-018, user 2026-12-04): no iOS table existed; the user chose a full iOS table built from the Android
one, including Android's unsaved draft 20261127-140007 (the Auto Pass rule, dark / light rows). Same spec set
(specs/2026-11-20), same requirement and case IDs as Android so the two tables line up. Built by `build-draft.ts`.

## How the rows were made iOS
- Stage server → developer server (Launcher ⋯ › 「Use developer server」, KP-002); the campaign date stays the Q-1 test date.
- Google Play sheet → App Store payment sheet; Play Billing Lab country → the sandbox Apple Account's country;
  license tester → sandbox Apple Account (the user types its password, KP-064); logcat → the app log (⋯ › Write Log).
- Android campaign SKUs → the iOS campaign products, unknown in the spec (Q-20); fixed US prices ($45.99 / $6.99,
  Save 45%) → the App Store prices and the R-036 formula.
- Pill 「Try Pro 7 days for free」 (Android ruling Q-8) → 「Try Pro+ 7 days for free」 as drawn (Q-21).
- Trial terms 「Cancel in Google Play」 → the App Store wording (Q-22).
- System Back → swipe down on the interstitial (TC-016, TC-023), left-edge swipe on the IAP, credit and VIP Benefits
  pages (TC-109, TC-117, TC-130), closing the App Store sheet (TC-018, TC-025).
- Short device (Pixel 2) → iPhone SE (TC-143); tablet landscape → iPad (TC-144 – TC-146).
- Fresh-install rows (TC-006 – TC-008) carry a note: Blocked on the QA iPhone while PowerDirector may not be
  reinstalled there (AGENTS.md).

## Open questions (new, iOS)
Q-20 iOS products and prices (the PM offer block is headed [Android]); Q-21 Pro or Pro+ wording and tier; Q-22 the
App Store trial terms; Q-23 Credit Auto Pass on iOS.

## Not added
- Android TC-142 (system Back on the Not Enough Credit dialog, R-062): iOS has no system Back; ⓧ is TC-141.

## Run
Not run: the iOS test build is not ready (user). iOS roadmap version 17.0.0 (release.json).

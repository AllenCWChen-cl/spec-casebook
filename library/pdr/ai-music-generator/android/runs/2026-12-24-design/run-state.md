# Design pass — AI Music Generator (Lyria 3), Android, Pixel 10

Run: design pass only, 42 screens (REQ-007). Phone Pixel 10 (adb 58221FDCR003BJ, 1080x2424, Android 17, font scale 1.0, dark).
Build PowerDirector 17.1.0 (2612232), re-signed debuggable by `android-viewdump.ts prepare` (fresh install 2026-12-24). Stage. Media volume 0.

Signed in with the phone's own Google test account (「You Are All Set!」 with no sheet). Free, 1069 credits before the first generation. No purchase made.
Tools: `tools/env.sh` (separate Appium 3.9.1; the global 1.22.3 lacks activateApp). `logcat start` does not work on this Windows computer: the log is captured with adb into logs/live-logcat.txt.

Captured 40 of 42 screens. Not brought about: 2897:15190 demo page; 2971:9265 Try Different Content (both excluded on the plan with the reason). Songs made: 23 (2+3+2+6+3 refused+2+3... see My AI Music), balance 924 at the end; the account is also used elsewhere (5-credit steps not made here: 1069 to 1054 before the first Generate).
Observations: Genre tag row in landscape shows only Acoustic (TC-171); refused song dialog (TC-163).
Landscape: `wm fixed-to-user-rotation enabled; wm user-rotation lock 1`.

# Add Media

## KF-004 An unusable photo is refused after the tap and blocks the grid
- kind: quirk · platform: android · use: run · tags: add-media, photo, limits, automation, test-data
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-5 (R1-b, TC-034, TC-051); Reel Creator AI Transition Android run 2026-12-11-r2-full TC-034 (inbox I-189); Reel Creator AI Transition Android run 2026-12-10-r3-full R3-b TC-034 · verified: 17.0.0 build 2612101 (2026-12-11)

Tapping a photo outside the limits opens 「Please choose another media file」 (Resolution 8000*6000px ~ 300*300px,
Aspect ratio 1:2.5 ~ 2.5:1, ✓/✗ for each); while it is up further grid taps do nothing. Close it before the next pick,
and keep out-of-limit fixtures hidden so they do not sort first.
The dialog is not in the UiAutomator tree (`els` shows nothing while it is up): read it from a screenshot and close it by tapping OK by
position (540,1490 on the SM-A5360).

## KF-010 The photo resolution limit counts pixels, not width
- kind: fact · platform: android · use: analysis, run · tags: add-media, photo, limits, test-data
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full R3-b TC-034 · verified: 17.0.0 build 2612081 (2026-12-10)

A 9000 × 1500 panorama passes 「Resolution」 (only the aspect ratio fails) while an 8400 × 6300 photo fails it, so the
「8000*6000px」 bound reads as a pixel count. GIF, WebP and transparent PNG are accepted.

## KF-011 Add Media replaces its toast instead of stacking
- kind: fact · platform: android · use: run · tags: add-media, toast, logs
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full R3-b · verified: 17.0.0 build 2612081 (2026-12-10)

Before each new toast Add Media cancels the previous one (logcat NotificationService cancelToast, then Toast show), so
rapid taps never stack toasts; count them in logcat (KP-188).

## KF-016 An Appium tap on an Add Media panel ✕ reads as a long-press
- kind: quirk · platform: android · use: run, ebug · tags: add-media, remove, automation, appium, tap-target, logs
- source: Reel Creator AI Transition Android run 2026-12-11-rcat12-recheck-2612101 (ISS-RCAT-12 / TC-030 recheck, A53 R5CT32Q3WQN, 3 of 3) · verified: 17.0.0 build 2612101 (2026-12-11)

`device-android.ts tap` (Appium W3C tap) on the ✕ of a picked photo in Add Media's bottom panel reaches the
RecyclerView as LONG_PRESS (logged 1 ms after the down) plus a click, which leaves a ghost thumbnail of the removed
photo; `adb shell input tap` gives TAP and the panel is right. Before filing a RecyclerView item finding, check its
GestureDetector line (TAP or LONG_PRESS) and redo it with adb input tap.

## KF-017 A removed photo's thumbnail kept after ✕ is not a bug
- kind: decision · platform: android · use: analysis, run, ebug · tags: add-media, remove, automation
- source: user 2026-12-11 (chat, hand check on the A53, 2612101; eBug review REQ-013: ISS-RCAT-12 / TC-030 not filed)

Add Media's bottom panel keeping a removed photo's thumbnail after ✕ (ISS-RCAT-12, TC-030) is not a bug: tapped by hand
on 2612101 the panel was right; only the automation tap failed (KF-016). Tap that ✕ with adb input tap, and never record
TC-030 Fail from an Appium tap alone.

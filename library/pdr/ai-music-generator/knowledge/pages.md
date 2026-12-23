# Generator page and My AI Music

## KF-001 When the three first-use hints show
- kind: fact · platform: android · use: analysis, run · tags: hint, first-use, reset, search
- source: AI Music Generator Android run 2026-12-22-r1-full O-32, O-37, TC-066, TC-067, TC-208, TC-212, TC-213 · verified: 17.1.0 build 2612211 (2026-12-22)

Each needs fresh app data. 「Start creating with Lyria 3」: only the first opening of the Music page, even when nothing closed it. 「Your
generated music is here!」: only the first return to the generator page after the first song; not in the page source, so read it from a
screenshot. Search Music's 「Can't find the right music? Generate one with Google Lyria 3.」: every opening until 「Close」 or 「Try it」 is
tapped, then never. Run the hint rows right after a clear, 「Close」 before 「Try it」 or with a clear between.

## KF-002 The price loads late after a launch
- kind: quirk · platform: android · use: run · tags: price, loading, launch
- source: AI Music Generator Android run 2026-12-22-r1-full O-4, O-8 · verified: 17.1.0 build 2612211 (2026-12-22)

After a fresh launch the page shows a spinner and 「Generate Song」 without a price for 5–35 s (longest on slow Wi-Fi); the settings work
meanwhile. Wait for 「Charge 5 credits per song」 (`tv_credit_hint`) before reading the price.

## KF-003 The 「Generating...」 dialog opens My AI Music by itself at its end
- kind: quirk · platform: android · use: run · tags: dialog, navigation, generating
- source: AI Music Generator Android run 2026-12-22-r1-full O-12, O-38, TC-065, TC-066 · verified: 17.1.0 build 2612211 (2026-12-22)

Left open, the dialog runs to its end (offline too) and the app opens My AI Music. A tap meant for the history icon then hits the home
icon at the same place and leaves for the AI Magic tab: look before tapping. The new song stays dimmed there for a few seconds, and
「Manage」 is missing until a first song is finished.

## KF-004 Clearing the app data empties My AI Music
- kind: quirk · platform: android · use: run, ebug · tags: my-ai-music, reset, cloud
- source: AI Music Generator Android run 2026-12-22-r1-full O-1, TC-137 · verified: 17.1.0 build 2612211 (2026-12-22)

After `pm clear` and signing in to the same account the list stays empty (2 of 2), although the page says 「Tasks are stored on the cloud
for 1 Year.」 (drafted ISS-AMG-12). Judge rows that need old tasks before any clear; the files in Music stay (KP-087).

## KF-005 A ticked failed song dims Share in 「Manage」
- kind: fact · platform: android · use: analysis, run · tags: manage, share, failed
- source: AI Music Generator Android run 2026-12-22-r1-full O-29, TC-149, TC-153 · verified: 17.1.0 build 2612211 (2026-12-22)

Share is dimmed as soon as a failed song is ticked, also among finished ones, with no message, so 「Select All」 cannot share while the list
holds one. 19 finished songs ticked together keep it enabled; delete works either way.

## KF-006 Menus and sheets missing from the page source
- kind: quirk · platform: android · use: run · tags: page-source, menu, sheet, back, tools
- source: AI Music Generator Android run 2026-12-22-r1-full O-21, O-25, TC-190, TC-194, TC-196, TC-199; run-state.md R1-b, R1-d, R1-g · verified: 17.1.0 build 2612211 (2026-12-22)

The Vocal Gender and Language menus, the ⋮ sheet and the 「Permanently Delete」 dialog are not in UiAutomator's page source: tap by position
from a screenshot; the 「Rename」 dialog is there. Close any of them with a tap outside, never system Back, which also leaves the page and
loses the form (drafted ISS-AMG-03).

## KF-007 The expand icon needs about 330 characters on the A53
- kind: fact · platform: android · use: analysis, run · tags: description, text-box, device
- source: AI Music Generator Android run 2026-12-22-r1-full O-3, TC-015 · verified: 17.1.0 build 2612211 (2026-12-22)

The description box holds about 285 characters (six lines) on the SM-A5360; the expand icon comes only with more. Use about 330.

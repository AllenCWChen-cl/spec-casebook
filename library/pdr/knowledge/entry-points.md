# Entry points

## KP-107 The toolbar sheet places every editor tool
- kind: fact · platform: both · use: analysis, run · tags: entry-point, toolbar, editor
- source: user 2026-11-26 (chat): the product team's 「PDRM Toolbar re-org」 sheet (`product.json` › `entry_points`; sources/2026-11-26-toolbar-sheet)

The sheet lists the editor's toolbars: Global (nothing selected), Video, PIP Video, Photo, PIP Photo, Audio and Text.
Each column is a first-layer button and the items under it are what that button opens. Many tools sit in several
places: Video Enhance is under Video and PIP Video › Enhance, Cinematic Reel Creator under Global › AI Magic and
Photo / PIP Photo › Effects. The newest dated tab is the reference. `node scripts/entry-points.ts pdr fetch` saves it
and `node scripts/entry-points.ts pdr "<tool>"` lists one tool's places. The primary place gets the full table and every
other place a UI pass (spec-agent-v2 `analysis.md` pass 12). Launcher, AI Magic tab, Mine and banner entries are not in the sheet.

The sheet marks platform-specific places and behaviours (user, 2026-11-27): 「(4/E IOS)」 and 「(iOS)」 are iOS only,
「Android沒有」 / 「Andorid 沒有」 are not on Android, 「only Android」 / 「android only」 are Android only, and
「(iOS 11/M; And 12/E)」 ships on both at different releases. A note 「(iOS) … (Android) …」 describes each platform
separately. An Android table never checks an iOS-only place (AI Remove, Quick Actions, Magnifier, Opacity on Video,
Face Smoother / Body Reshape / Face Reshape on Video, Mask on Text), and an iOS table never checks an Android-only one
(HSL, Skin Smoother). `node scripts/entry-points.ts pdr "<tool>" --platform ios|android` applies it.

## KP-110 The 2611251 editor toolbars differ from the toolbar sheet
- kind: fact · platform: android · use: analysis, run, ebug · tags: entry-point, toolbar, editor, cinematic-reel, video-edit-by-chat
- source: AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-007, I-011, O-10); Cinematic Reel Recommendation Android run 2026-11-26-e1-entries TC-092 / TC-096 (inbox I-005); Recent Task Model Info Android run 2026-11-26-r1-full O-14; AIGC Watermark Android run 2026-12-01-r5-full O-25 (inbox I-050: PIP Photo Tools reads 「Text to Image」); Reel Creator Opus Android run 2026-12-04-r1-full TC-093, TC-096 (inbox I-061); Reel Creator AI Transition Android run 2026-12-04-r1-full R1-d (inbox I-065) · verified: 17.0.0 build 2612041 (2026-12-07)
- status: disputed: the sheet (KP-107) puts these tools under Effects / names 「AI Text to Image」; AIGC Watermark Q-22, drafted to PM as ISS-AWA-20

Cinematic Reel Creator (labelled 「Reel Creator」 from 17.0.0, KP-183) is a first-layer button on the Photo and PIP Photo
toolbars (after Split, before Duration);
their Effects menu is Auto Mosaic, Filter, Effects, Effect Overlay, Body Effects. Video Edit by Chat is a first-layer
button on the Video and PIP Video toolbars (between Split and Volume). Video Object Removal (「AI Remove」) is on no
toolbar, as the sheet says: its 「AI Remove (4/E IOS)」 is iOS only (user, 2026-11-27), so this is no difference. Photo / PIP Photo › Tools reads 「Text to Image」. Global › AI Magic lists Cinematic Reel Creator 8th.

## KP-111 Reaching the editor's second-level tools on Android
- kind: howto · platform: android · use: run · tags: entry-point, toolbar, editor, audio, style-transfer
- source: AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-011, I-018, I-020); Recent Task Model Info Android run 2026-11-26-r1-full O-14 (inbox I-029); AIGC Watermark Android run 2026-12-01-r5-full (inbox I-050) · verified: 16.9.0 build 2611301 (2026-12-02)

Photo and PIP Photo reach 「Tools」 only after swiping the toolbar left past Enhance: Photo Tools = Replace, Cutout
(Pro), Text to Image; PIP adds Motion Tracking. Video Tools = Replace, Reverse, Freeze Frame, Auto Captions, Cutout
(PIP: + Motion Tracking). Photo › Portrait holds AI Style Transfer; PIP Photo › Portrait = Skin Smoother, Body
Effects, AI Style Transfer. Audio clip › Audio Tools opens a bar: Denoise, HQ Denoise, Speech Enhancer, AI Voice
Changer, Voice-Over.

## KP-183 「Reel Creator」 is the new name of Cinematic Reel Creator
- kind: term · platform: both · use: analysis, run, ebug · tags: reel-creator, cinematic-reel, naming, entry-point, toolbar
- source: Design 「Reel Creator_26.11（交付板 v4）」 for PDRA-700/701 and the toolbar sheet tab 「2026/11 Auto Reframe」, read in the Reel Creator AI Transition analysis 2026-12-04 (inbox I-057); Reel Creator Opus Android run 2026-12-04-r1-full TC-001, TC-086 – TC-097 (inbox I-061); Reel Creator AI Transition Android run 2026-12-04-r1-full O-1 (CMS tile still old, fallback tile new: KP-190) · verified: 17.0.0 build 2612041 (2026-12-04)

The Design renames the tool 「Reel Creator」 (Launcher shortcut, AI Magic card, top bar); the toolbar sheet still writes
「Cinematic Reel Creator」 under Global › AI Magic and Photo / PIP Photo › Effects, so look it up there by the old name.
On Android 2612041 the editor entries already read 「Reel Creator」 while the Launcher shortcut and the AI Magic tab card
still read 「Cinematic Reel Creator」 (CMS text, KP-184). Older entries (KP-099, KP-110, KP-125) use the old name.

## KP-185 Reel Creator's entries on 17.0.0
- kind: fact · platform: android · use: analysis, run · tags: reel-creator, entry-point, editor, navigation
- source: Reel Creator Opus Android run 2026-12-04-r1-full TC-086 – TC-097 (inbox I-061); Reel Creator AI Transition Android run 2026-12-04-r1-full R1-d, TC-086, TC-088 (inbox I-065) · verified: 17.0.0 build 2612041 (2026-12-07)

Every entry (Launcher shortcut, AI Magic tab card, Global › AI Magic 8th, the Photo / PIP Photo first-layer button,
KP-110) opens the new Reel Creator Home directly once the first-entry Demo has been seen, and brings nothing of the
selection in (KP-171). ‹ returns to the unchanged editor with the selection kept (KP-112).

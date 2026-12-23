# Design pass 2 — AIGC Watermark, Android, Samsung SM-A5560: the Menu boards

Run: design check only (REQ-065). PowerDirector 17.0.0 (2612161), TR261216-0056, re-signed debuggable. Phone R5CXA1FBTFJ,
font scale 1.0 for the captures, media volume 0. Stage, English.

Scope (user, 2026-12-23, 「any boards that is related to the flow」): the Menu boards of the Settings page, Dark (254:5592) and
Light (799:8467), added to 「2608_AIGC Watermark」 (checked in 2026-12-22-design). Four Android / paid frames: 250:9046 Free dark,
799:8521 Free light, 250:9343 Paid dark, 1516:20630 Paid light; the two frames labelled iOS are excluded. Reached by
Home › ☰ (TC-001 Free, TC-002 Paid); the boards are older than the AIGC row, so they do not draw it.

Capture states: 250:9046 and 799:8521 Free, signed out, Google Play ON (the earlier test subscription had lapsed; the phone's Play
account has used its trial, so the banner reads 「Upgrade」, not 「Get free trial」). 250:9343 and 1516:20630 Pro (yearly test
subscription bought 2026-12-23 about 09:04 on the Play sheet 「測試卡片，一律核准」, no real charge), signed in as the QA test account.
3815:9038 and 3816:10317 Free, signed out, Google Play off to hide the test subscription. 250:9343 was captured twice: the first
came out light (the app's Appearance had gone back to Light) and was replaced.

Known limit: the app view data of 1516:20630 lists a credits popup as its top window, so that screen's automatic font and colour
values are not used on their own; both passes judged it from the screenshot, the page source and the dark paid capture.
Replaces 2026-12-22-design as the feature's design check: its two screens were captured and judged again here.

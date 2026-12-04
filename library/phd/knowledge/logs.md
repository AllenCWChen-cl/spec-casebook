# Logs

## KP-140 Mixpanel and UMA events are written to logcat
- kind: howto · platform: android · use: analysis, run, ebug · tags: logs, analytics, mixpanel, uma, logcat
- source: i2v-reuse run 2026-11-19-r1 R1-c (TC-037..040; inbox I-008); seen in Image to Video only, filed product-wide because the tag is the app's; UMA tags: S23 (SM-S9110) cold-launch logcat, user 2026-12-04 (chat) · verified: 20.19.5 (2026-12-04)

PhotoDirector Android logs every Mixpanel event to logcat under the tag 「[PHD-A][Mixpanel]」: an event with
parameters as 「<Event>:{json}」 (e.g. 「ImageToVideo_Result_Generate:{…"model":"Model_Kling-2.6","from":"artwork_reuse",…}」),
one without as 「logEvent name=<Event>」, and the entry source as 「[setCurFrom] from = …」. Each event is logged again,
same name and JSON, under 「[PHD-A][UMA]」; tag 「UMAAgentHelper」 adds UMA-only records (「[UMA] Send --> recordEvent
name=Launch_PHDA」, 「landing_view」, with buildVerName, purchasedMode, SR) and the 「UMA server url = …」 in use. A logcat
capture (`device-android.ts … logcat start` / `pull-logs`, or `adb logcat -s "[PHD-A][Mixpanel]:I" "[PHD-A][UMA]:I"
UMAAgentHelper:D`) is therefore the event log for tracking rows.

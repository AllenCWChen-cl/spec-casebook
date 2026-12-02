# Entry points

## KF-022 Every other entry reads the clip's own values
- kind: fact · platform: android · use: analysis, run · tags: entry, fps, timeline, pip
- source: Video Enhance Android run 2026-11-26-r4-full O-26, O-28 (TC-352 – TC-370); Video Enhance Android run 2026-12-01-r5-full R5-j TC-372 / TC-373 (inbox I-043) · verified: 16.9.0 build 2611301 (2026-12-02)

On 2611251 the panel opened from AI Magic, the main-track clip toolbar and the PIP Video toolbar (「Enhance」 › 「AI Video
Enhance」) reads the clip's own fps (24 / 30 / 60 / 120), resolution (720p / 1080p) and length, and a trimmed timeline
clip opens with its own in / out points. A long video opened as fast from the timeline as from Add Media (frame
~0.25–0.5 s, strip ~0.5–1.0 s after the panel); on 2611301 the AI Magic entry filled the 08:00 trim strip in 2–3 s
against ~0.7 s from the main-track toolbar. An overlay added where one already sits goes onto a second overlay track.

## KF-024 A Timeline clip over 8 minutes is refused with a toast
- kind: fact · platform: android · use: analysis, run · tags: entry, timeline, cap, toast
- source: Video Enhance Android run 2026-12-01-r5-full O-19, TC-161 (inbox I-042) · verified: 16.9.0 build 2611301 (2026-12-02)

On 2611301 a Timeline clip longer than 8 min (10:00) › 「Enhance」 › 「AI Video Enhance」 does not open the panel: the
editor stays and a system toast 「Split clips longer than 8 minutes first」 shows for ~1.5–2 s. Up to 2611251 the panel
opened capped at 08:00 with the ⓘ (KF-018). The toast is not in the UiAutomator page source: catch it with `adb
screencap` every 0.3 s from the tap.

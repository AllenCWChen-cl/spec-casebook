# Generation and task list

## KF-001 Emptying the Cinematic Reel task list
- kind: howto · platform: android · use: run · tags: task-list, delete, reset
- source: Cinematic Reel Recommendation Android design passes 2026-11-30 and 2026-11-30-design-2, SM-A5360 (inbox I-038, I-040) · verified: 16.9.0 build 2611251 (2026-11-30)

An empty task list needs every task deleted: 「Select」, tick each task, 「Delete」, then 「Permanently Delete」 in the
dialog. A task still 「Processing」 cannot be ticked (「Delete」 stays disabled) until it finishes, so wait for running
tasks first.

## KF-002 「Analyzing & Generating」 passes its steps in seconds
- kind: howto · platform: android · use: run · tags: generating, design-check, capture, timing
- source: Cinematic Reel Recommendation Android design passes 2026-11-30 and 2026-11-30-design-2, SM-A5360 (inbox I-038, I-040) · verified: 16.9.0 build 2611251 (2026-11-30)

After Generate the page shows step 1 (「Analyzing your photo」) for a few seconds, step 2 (「Planning video idea」,
ProgressBar `pb_step_planning`) for only a few seconds, then hands over to the task list by itself (no 「View later」
tap needed). To capture step 2, poll `els pb_step_planning` and fire `design` the moment it appears.

## KF-003 The preview page's template photo reads light to the capture
- kind: quirk · platform: android · use: run · tags: design-check, theme, preview, capture
- source: Cinematic Reel Recommendation Android design pass 2026-11-30-design-2, SM-A5360 (inbox I-040) · verified: 16.9.0 build 2611251 (2026-11-30)

On the preview page with 「Generate」 the bright template photo makes the design capture's dark/light test read light
although the app is dark: judge the theme from the app, not from the capture's test.

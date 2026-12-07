# Add Media and the preview page

## KF-001 Stage templates allow 40 files and 05:00 of video
- kind: fact · platform: android · use: analysis, run · tags: add-media, limits, cms, stage, test-data
- source: Reel Creator Opus Android run 2026-12-04-r1-full R1-b, TC-039 (inbox I-059) · verified: 17.0.0 build 2612041 (2026-12-04)

Every photos & videos template on Stage takes up to 40 files ({N}) and 05:00 of video in total ({M}); no template has
other limits, so rows needing a different limit are Blocked test-data until the CMS adds one.

## KF-002 A photos & videos template needs at least 10 files
- kind: fact · platform: android · use: analysis, run, ebug · tags: add-media, preview, minimum, toast
- source: Reel Creator Opus Android run 2026-12-04-r1-full TC-025, TC-029, TC-046, TC-047 (inbox I-059) · verified: 17.0.0 build 2612041 (2026-12-04)
- status: disputed: the PM board says 「最少 1 個素材」 (Q-19, drafted to PM as ISS-RCO-08)

Below 10 files Add Media's 「Next」 and the preview page answer 「At least 10 files are required.」 (red counter,
Generate disabled); 10 photos alone or 10 clips alone are accepted (Q-26).

## KF-003 Add Media keeps no picks after leaving
- kind: fact · platform: android · use: analysis, run · tags: add-media, navigation, selection
- source: Reel Creator Opus Android run 2026-12-04-r1-full R1-b (inbox I-059) · verified: 17.0.0 build 2612041 (2026-12-04)

Leaving Add Media with ‹, or with Back and 「Use」 again from the template preview, opens it with nothing picked.

## KF-004 Stage templates offer Language only
- kind: fact · platform: android · use: analysis, run · tags: preview, settings, language, aspect-ratio, cms, test-data
- source: Reel Creator Opus Android run 2026-12-04-r1-full R1-c, TC-043, TC-051 – TC-054, TC-135 (inbox I-060) · verified: 17.0.0 build 2612041 (2026-12-04)

All 20 photos & videos templates (Trending 6, Year-End Recap 5, Daily 6, Sport 3) show the preview settings card with
「Language」 only, defaulting to the app language, a menu of 28 languages each in its own wording; none offers Aspect
Ratio, so Aspect Ratio rows are Blocked test-data. The Cinematic and Transitions themes hold photo templates.

## KF-005 A reel costs 70 credits on Stage
- kind: fact · platform: android · use: analysis, run · tags: credits, price, stage
- source: Reel Creator Opus Android run 2026-12-04-r1-full R1-c / R1-d, logcat creditSystemFeatureList (inbox I-060) · verified: 17.0.0 build 2612041 (2026-12-04)

The preview page reads 「Generate ◆70」 on every template; the credit feature list names it CreativeReel
`genvideo_60_sec_anthropic_claudeopus5.5` credit=70 (`120_sec` 90). Prices are server values: record, never assert.

## KF-006 Add Media's grid moves after each tab switch and pick
- kind: quirk · platform: android · use: run · tags: add-media, scroll, automation
- source: Reel Creator Opus Android run 2026-12-04-r1-full O-5; run 2026-12-07-recheck-questions O-3 (inbox I-067) · verified: 17.0.0 build 2612041 (2026-12-07)

The Video and Photo type tabs open scrolled to the top on every switch, and the bottom panel scrolls to its last item
after each pick: re-read the grid before the next tap rather than reuse positions. The gallery also gains files
between runs (2026-12-07: three new 00:06 clips head the Video tab), so `recipes/pick-4clips-6photos.steps` picked
the wrong clips: re-read its positions before reuse.

## KF-007 The preview page's ✕ is hit only at its lower left
- kind: quirk · platform: android · use: run · tags: preview, delete, tap-target, automation
- source: Reel Creator Opus Android run 2026-12-04-r1-full O-6 (TC-046) · verified: 17.0.0 build 2612041 (2026-12-04)

Each item's ✕ (`reelCreatorPreviewMediaDelete`) has a 31 × 26 px target at the lower left of the drawn circle; a tap
on the circle's right half does nothing. Tap the element by id or its bounds.

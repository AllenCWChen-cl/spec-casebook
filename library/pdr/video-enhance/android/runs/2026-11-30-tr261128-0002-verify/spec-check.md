# Spec check before the verdicts (2026-11-30)

Figma change check (`figma-check.ts`, one call per file):
- Video Enhance (2026-11-03): unchanged (12 boards).
- Cinematic Reel Creator (2026-11-23): unchanged (107:2283). P0289's PM update (CineStory 1190-5705, comment 11/25) is
  what RD implemented: a 「?」 in Add Media opening the template's photo tips.
- AI Mini Drama (2026-10-21-2): 64 boards unchanged; 10 new PM boards (5363:510xx, caption height / safe-area
  reference images) not read; by name not about P0325 / P0341 / P0356.
- AIGC Watermark (2026-11-17): d-aigc 3815:9037 and pm-rules changed by fingerprint; both re-read: no wording or rule
  change (component renames, colour rebranding, two zero-width spaces). Notes for the bugs stay as filed.

Ticket rulings that set today's expectation:
- P0098: GARY_HSIEH 11/17: no automatic Movies copy; only Save Result writes to the phone.
- P0219: GARY_HSIEH 11/20: View has no watermark (RD: in-app previews never show the badge, PM 11/23).
- P0223: REMUS_CHIANG 11/19 + RD note: an AI Music Generator song on the timeline gets the reminder and the 0–2 s badge.
- P0289: REMUS_CHIANG 11/25: 「?」 opens the Recommendation page.
- P0217: open question in the image rules (no Save/Share line for images, Q-4); RD's Solution makes Share follow Save:
  the build is held to that (skill › RD's resolve note, step 3).

# Observations — R1 (2026-12-04-r1-full)

- O-1 (TC-017, template preview, 2612041): after muting on Paper Play and swiping to Color Rush, a screenshot 2.5 s
  later showed the unmuted speaker icon while dumpsys audio showed the player muted (mutedState clientVolume); a tap
  then unmuted it with the icon still unmuted. On a repeat (Color Rush → Paper Play) the icon showed muted correctly.
  Evidence: screenshots/TC-017-icons.png. Recheck in a later run before filing.
- O-2 (TC-007, Reel Creator Home, 2612041): after launching the app offline, the credit pill reads 「--」 and stays 「--」
  once Wi-Fi is back (25 s, and after leaving and reopening Reel Creator); only an app relaunch brings back 174. Close
  to KP-067 (pill 「--」 after a launch). Evidence: screenshots/TC-007-s3.png. Whether the pill should refresh when the
  network returns is not in the spec: for the reviewer.
- O-3 (TC-009, TC-010, template preview, 2612041): the very first template opened on the phone (the one with the
  first-time hint) shows a black frame behind the hint for about 0.5 s before the cover or video appears; later opens
  show the card's still cover at once (TC-013 Pass). Evidence: recordings/TC-009-tile.png, recordings/TC-010-tile.png.
  TC-013's Expected (no black or blank frame) was judged on a later open; for the reviewer.
- O-4 (TC-029, TC-038, Add Media, 2612041): the 0.5-s clip's tag reads 「00:01」 but adding it leaves the video counter
  unchanged (3 + 6 + 1 + 0.5 + 5 + 5 → 「Video 00:20」; 00:11 → 00:11), so the tags and the total disagree for a
  fractional clip (Q-27 asks how fractions count). Evidence: screenshots/TC-029-v.png, TC-038-videos-picked.png. For the
  reviewer with Q-27.
- O-5 (R1-b, Add Media, 2612041): the Video and Photo type tabs open scrolled to the top on every switch, and the panel
  scrolls to its last item after each pick; harmless, noted for recipes (fill.py in the segment re-reads the grid).
- O-6 (TC-046, preview page, 2612041): each item's ✕ on the preview page has a tap target of only 31 × 26 px (page
  source bounds of `reelCreatorPreviewMediaDelete`, at the lower-left of the drawn circle); a tap on the right half of the
  drawn ✕ circle (1005, 829) did nothing, a tap at the element (992, 832) deleted. Evidence: screenshots/TC-046-s1.png,
  TC-046-s2.png. A small-target finding for the design check / reviewer.
- O-7 (TC-056, zh-Hant, 2612041): with the app in Traditional Chinese, Reel Creator's template preview 「Use」, Add Media's
  panel 「10/40 files · Video 00:00 / 05:00」 and the preview page's 「Photos & Videos」, 「Your media」 and 「Language」 stay
  English (「下一步」 and 「生成」 are translated; template names are CMS text). Not judged here: MUI is its own phase
  (mui.md). Evidence: screenshots/TC-056.png.

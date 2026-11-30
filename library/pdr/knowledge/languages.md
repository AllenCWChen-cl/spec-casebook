# Languages (MUI)

## KP-151 The app's layout is not mirrored in right-to-left languages
- kind: fact · authority: observed · platform: android · use: analysis, run, ebug · tags: mui, rtl, layout, ara, far, heb
- source: AIGC Watermark Android run 2026-11-25-mui O-8 (TC-147, TC-151, TC-152); Recent Task Model Info Android run 2026-11-30-mui O-10 (TC-064, TC-068, TC-069); tickets DRA262607-0113 / -0121 (16.5.5, mirrored labels fixed by aligning them left, 「New request」) and RD's resolve note on DRA262610P0316 (「full RTL mirroring is not changed」) · verified: 16.9.0 build 2611251 (2026-11-30)

In Arabic, Persian and Hebrew the text inside each label runs right to left, but no screen is mirrored: tabs, lists,
tiles, cards (thumbnail left, 「View」 right), the bottom tab bar (Home left), close X, chevrons and dialog buttons keep
the English order; only the system bars mirror. No PM ruling says whether the app should mirror, so a row expecting a
mirrored layout is a question for the user, not a settled expectation either way.

## KP-152 My Artwork dates stay in English
- kind: fact · platform: android · use: run, ebug · tags: mui, my-artwork, date
- source: Recent Task Model Info Android run 2026-11-30-mui O-2 (TC-048 – TC-052) · verified: 16.9.0 build 2611251 (2026-11-30)

My Artwork's tile date badge reads 「Nov 30」 in English in CHT, CHS, JPN, ESP and KOR while the rest of the tab is
translated. Not in any table's string list yet; whether dates should be localized is for the user at review.

## KP-153 My Artwork's category rows change order by language
- kind: quirk · platform: android · use: run · tags: mui, my-artwork, layout, automation
- source: Recent Task Model Info Android run 2026-11-30-mui O-3 and the MUI-DEU-PTB / MUI-NLD-ESM checkpoints · verified: 16.9.0 build 2611251 (2026-11-30)

The rows (Cinematic Reel Creator, Image to Video, Text to Image, Text to Video) come in a different order per language
(EN alphabetical; CHT Text to Video first; ESP, KOR, FRA, THA Cinematic first…), and their y positions shift with the
label height. Read the order on each language before tapping a row by place.

## KP-154 Thai lines break inside words
- kind: fact · platform: android · use: run, ebug · tags: mui, tha, line-break
- source: Recent Task Model Info Android run 2026-11-30-mui O-8 (TC-060, Text to Image cloud notice) · verified: 16.9.0 build 2611251 (2026-11-30)

Thai has no spaces, so a wrapped line can break inside a compound (「…ดาวน์โหลดผล」 / 「งานที่คุณชอบ…」 splits 「ผลงาน」).
Every glyph shows; this is not a truncation.

# Languages (MUI)

## KP-151 Right-to-left languages are not supported: the layout follows the normal format
- kind: decision · platform: both · use: analysis, run, ebug · tags: mui, rtl, layout, ara, far, heb
- source: user 2026-12-01 (chat: 「RTL is not supported so they would follow the normal format」); seen on AIGC Watermark Android run 2026-11-25-mui O-8 (TC-147, TC-151, TC-152) and Recent Task Model Info Android run 2026-11-30-mui O-10 (TC-064, TC-068, TC-069); RD's resolve note on DRA262610P0316 (「full RTL mirroring is not changed」) · verified: 16.9.0 build 2611251 (2026-11-30)

PowerDirector does not support right-to-left layout. In Arabic, Persian and Hebrew every screen keeps the English
(left-to-right) order: tabs, lists, tiles, cards (thumbnail left, 「View」 right), the bottom tab bar, close X,
chevrons, switches and dialog buttons; only the text inside a label runs right to left and the system bars mirror.
That is the expected result: an unmirrored layout is never a fail, doubt, question or eBug. Translation, truncation
and overlap are still checked in these languages as in any other.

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

## KP-178 Filipino is not a supported PowerDirector language
- kind: decision · platform: both · use: analysis, run, ebug · tags: mui, fil, filipino, cms, language
- source: Cinematic Reel Recommendation Android R4 wrap-up 2026-12-01, eBug comments on DRA262611P0319 (QA Propose Won't Fix; RD REMUS_CHIANG 「We don't support Filipino now.」, PM SAM_CHANG 「WF per FPO is not support language」) and run 2026-12-01-r4-full R4-f (inbox I-042) · verified: 16.9.0 build 2611301 (2026-12-01)

PowerDirector does not support Filipino: the APK has no Filipino app strings (only 240 library strings under `tl`)
and `fil` is not in its localeConfig, and it is not in `product.json` › `mui`. The CMS may still serve Filipino
template names, descriptions and captions; a half-translated Filipino screen is never a finding or eBug, and Filipino
rows are dropped at the next draft (Cinematic Reel Recommendation TC-062 / TC-063).

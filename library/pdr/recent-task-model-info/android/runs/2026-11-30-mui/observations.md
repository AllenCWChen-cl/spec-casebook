# Observations — Recent Task Model Info Android, MUI run 2026-11-30

- **O-1 (setup, MUI-CHT-KOR, English).** Home › shortcut 「Text To Video」 › 「Try It Now」 opened the Text to Video page
  under a loading spinner that never went away (twice, ~1 min each; the second after a relaunch); system Back did
  nothing and the page source held only `progress_hud_spinnerImageView`. Opened from AI Magic › 「Text To Video」 the
  page loaded in ~15 s. Not checked further (not this table's subject). Evidence: screenshots/O-t2v-spinner.png,
  setup-t2v.png; logs MUI-CHT-KOR (09:50–09:53).
- **O-2 (TC-048 – TC-052, My Artwork).** The Text to Image tile's date badge reads 「Nov 30」 in English in every walked
  language (CHT, CHS, JPN, ESP, KOR), while everything else on the tab is translated. Not in this table's string list
  (My Artwork's own tile); for the user at review (MUI date format). Evidence: TC-048-myartwork-2.png … TC-052-myartwork-2.png.
- **O-3 (TC-048 – TC-052, My Artwork).** The order of the category rows differs by language (EN: Cinematic Reel
  Creator, Image to Video, Text to Image, Text to Video; CHT: Text to Video, Text to Image, Image to Video, Cinematic;
  CHS/JPN: Image to Video, Text to Video, …; ESP/KOR: Cinematic first). mui-myartwork.steps prints the order; the
  caller passes each row's tile y to mui-walk.steps.
- **O-4 (TC-048 – TC-052).** Custom task names stay 「Custom 1」 in every language although the tab reads 自訂 / 自定义 /
  … : the name is stored when the task is made (these tasks were made in English). Template names (「Breakthrough 1」,
  「Micro Cinema 01」) are CMS names. Not a translation finding unless a task made in another language is also named
  in English (not checked).
- **O-5 (setup).** The account (cltqauiap2) held no tasks on 2026-11-30 (My Artwork 「No creations yet」); the walk's
  tasks were made at 09:45–09:56 (Free, Stage): Image to Video Custom 1 Gemini Omni Flash 1.1 ◆25, template
  「Breakthrough 1」 (try-with-example photo) ◆25, Cinematic Reel Creator Micro Cinema 01 ◆48, Text to Video Custom 1
  Wan 2.7 720p ◆25, Text to Image (GPT-Image-2.6 Sunburst) ◆3: 126 credits, 29068 → 28942.
- **O-6 (TC-056, RUS, Image to Video Recent page).** The model tag on the Custom 1 card is cut with an ellipsis,
  「Gemini Omni Flas…」: Russian 「Просмотреть」 makes View 313 px wide, so the tag (372–665 px) is held 23 px short of the
  button (688 px). Allowed by R-014 (one line, 「…」, never touching the button); first language where a tag is cut. The
  page source still holds the full text, so `texts` shows it whole: judge tags from the screenshot. Evidence:
  screenshots/TC-056-i2v-recent.png.
- **O-7 (TC-056 RUS, TC-057 PTB, Image to Video page).** Right after the intro's 「Try It Now」 the Model row was empty
  (no logo, no name) for up to ~30 s; the recipe's tap on it opened a blank sheet (RUS) or nothing (PTB, recipe stopped
  at `ivBack`). Reopened, the row showed Kling 4.0 after about 30 s and the picker listed every model. The pull shows
  `checkFeatureCredit … JsonSyntaxException` and credit-ID errors after each language launch (KP-067 pattern); the
  credit pill read 「--」 on My Artwork in DEU, FRA, ITA and RUS. Not this table's subject; a slow first model load after
  a relaunch may be worth a look. Recipe: wait for `tvModelName` before tapping the row. Evidence:
  screenshots/TC-056-models.png (first, blank), screenshots/do-fail-20261130-102834.png; logs MUI-DEU-PTB 10:24, 10:28.
- **O-8 (TC-060, THA, Text to Image page).** The page's cloud notice breaks 「ผลงาน」 across its two lines
  (「…ดาวน์โหลดผล」 / 「งานที่คุณชอบ…」). Thai has no spaces, so the break falls at the morpheme boundary of a compound;
  every glyph shows, nothing is cut. Not a truncation; noted for the user. Evidence: screenshots/TC-060-tti.png.
- **O-9 (TC-061, MAY, recipe).** mui-walk.steps tapped the AI Magic Image to Video card at (167, 980), which in MAY is
  its label 「Imej kepada Video」 under the image: the page did not open and the wait for 「Kling 4.0」 timed out
  (screenshots/waitfor-timeout-20261130-104117.png). Tapped on the card image (290, 700) it opened at once. The recipe
  now taps (290, 700). The Model row loaded at once in all six languages this segment (O-7 not repeated).
- **O-10 (TC-064 ARA, TC-068 FAR, TC-069 HEB, RTL layout).** Text runs right to left inside every label and nothing is
  clipped at either edge, but the app's layout is not mirrored: My Artwork keeps its tabs, category labels and tiles at
  the left with 「See More」's chevron pointing right; the bottom tab bar keeps Home at the left; on the Recent pages the
  close X stays at the left and the title (now right-aligned, ending ~18 px from the right edge) sits at the right,
  and each card keeps thumbnail left, date / name / model tag beside it and the 「View」 button at the right; the Image
  to Video page keeps Custom left of Template; the model picker's RTL descriptions are aligned to the left edge (their
  second line starts at the left). Only the system bars mirror. Same in all three languages and the same as AIGC
  Watermark's O-8 (2026-11-25), so the app does not seem to support RTL layouts at all (not specific to this feature).
  Row expectation 8 asks for the thumbnail, tag and button to mirror; recorded Pass per the run brief (an observation,
  as AIGC Watermark did) for the user to decide whether it is filed. Evidence: screenshots/TC-064-myartwork.png,
  TC-064-i2v-recent.png, TC-064-models.png, TC-068-i2v-recent.png, TC-069-t2v-recent.png.
- **O-11 (TC-066 PLK, Image / Text to Video result page, other feature's control).** The Description box's
  「Wygeneruj ponownie」 (Regenerate) wraps to two lines in a button drawn for one, and the second line 「ponownie」 is
  cut at the button's bottom edge (the p's descender lost). The result page's controls belong to other features (row
  item 16), so TC-066 stays Pass; a visible truncation worth filing against the result page. Evidence:
  screenshots/TC-066-i2v-result.png (button at about 756–1001, 1834–1913 px).
- **O-12 (TC-070 SVE, TC-072 NOR, result page, other feature's controls).** SVE 「Fullständig redigerare」 fills its
  button edge to edge with almost no side padding, and NOR 「Generer på nytt」 fills the Description box's small button
  the same way; both whole on one line, nothing cut. Tight, not a truncation; noted beside O-11 / O-13 as the result
  page's buttons have no room for longer languages. Evidence: screenshots/TC-070-i2v-result.png,
  TC-072-i2v-result.png. Also on TC-070 the recipe's tap on the AI Magic I2V card (290, 700) came before AI Magic had
  loaded (credit pill 「--」) and the wait for 「Kling 4.0」 timed out; reopened by hand, the Model row took 44 s (O-7
  again, after the first language launch of the segment). DAN 17 s, NOR and UKR at once.
- **O-13 (TC-073 UKR, Image / Text to Video result page, other feature's control).** The Description box's
  「Перегенерувати」 (Regenerate) breaks mid-word in its button: 「Перегенеруват」 / 「и」 on two lines, on both the
  Image to Video and Text to Video result pages. Whole glyphs, but the word is split by the layout (RD per the team's
  text rule: mid-word break). The result page belongs to other features (row item 15), so TC-073 stays Pass; the same
  button as PLK's O-11, worth filing per language. Evidence: screenshots/TC-073-i2v-result.png,
  TC-073-t2v-result.png (button at about 756–1001, 1834–1913 px).

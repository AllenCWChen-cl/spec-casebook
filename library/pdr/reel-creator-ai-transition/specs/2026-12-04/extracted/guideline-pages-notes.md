# Guideline pages (the Design's 「Guideline 連結」 board, Q-22) — what they state, against this table

Read 2026-12-07 through `figma-design` (whoami: qa-dm@cyberlink.com, Dev seat on CyberLink DC), design-system file
`qSdtJ1wbHddNm6ebWvF4ia`, read-only. Three Figma calls, both data replies whole (nothing cut, `cut: {}`):

- `guideline-pages-call-1.json`: one `use_figma` call for the three linked nodes (texts, component sets with their
  descriptions, properties, variants and sizes): 15340:11 「Dropdown」 (page 「Text Input」, 258 nodes), 15254:861
  「Media Room」 (page 「Media Import」, 587 nodes), 14619:577 「Card/RecentTask」 (page 「Cards」, 119 nodes).
- `guideline-pages-call-2.json`: one `use_figma` call for the Card/RecentTask row: each cell's variant and the
  component sets behind it (Card/RecentTask 11403:5927, Card/Thumbnail 6863:6189, Button/Pill 14291:37277).
- One `get_screenshot` of 14619:577 at 1:1, looked at and not kept (not a board of this set).

`figma-check.ts --plan --add` refuses these ids (they are not boards of the spec set's Design file), so the pages
were read as linked pages (`reading-the-spec.md` step 9, *Follow every link*) and saved from the session transcript
with `scripts/lib/figma-returns.ts`, not retyped. The same two files are in both features that share this Design
spec (`pdr/reel-creator-opus`, `pdr/reel-creator-ai-transition`); the pages were read once. `links.json` still says
"Not read yet" for the three links: it and the table are left for the analysis (this note changes neither).

Verdicts: (a) only confirms what the table expects · (b) adds a rule no row checks · (c) contradicts a row.
No page contradicts a row.

## 1. Dropdown — node 15340:11 (sets Dropdown/Select 15335:4576, Dropdown/Menu/Item 15335:4586, Dropdown/Menu 15346:3032)

(a) Confirms R-066 / TC-047 (Language) and R-067 / TC-048 (Aspect Ratio): the field's small button opens a floating menu, never a Sheet, also with two options
(「選項只有 2 個也用這個浮出選單(不改用 Sheet)」); the chosen row carries a tick; a pick closes the menu and the button
shows the chosen text; Language uses size L, Aspect Ratio size S; a long list scrolls.

(b) Adds, none checked by a row (all are look rules, so they belong to the design check of the open menu, and the
wrapping rule to the MUI rows):
- Menu width is fixed: S 160 pt, L 200 pt (「不要自己拉寬度」). R-066 / TC-047 (Language), R-067 / TC-048 (Aspect Ratio).
- Menu height follows the rows up to 264 pt (six rows and a half); past that it scrolls. The rows say "more than six
  languages scrolls", which agrees; the half row showing is the new part. R-066 / TC-047 (Language).
- A row is at least 40 pt high, 16 pt left and right; a long (translated) label wraps onto a second line and the row
  grows; it is never cut (frame 「Menu · 翻譯斷行」, 「Chinesisch (traditionell)」 on two lines). R-066 / TC-047 (Language), R-067 / TC-048 (Aspect Ratio), MUI rows.
- The tick is a 20 pt blue ✓ at the right of the selected row; every row but the last has a 1 pt divider.
- While the menu is open the button shows a 2 pt blue frame (state=open); its arrow does not change. Closed: 1 pt
  outline. The button is 24 pt high, as wide as its text (padding 10 left / 6 right), so it grows with a longer value
  (frame 「Select · 字變長」, 「Traditional Chinese」). R-066 / TC-047 (Language) step 3.
- The menu is right-aligned to the button and opens upward **when there is not enough room below** (「下方空間不夠就
  往上開」). The feature board says 「往上開」 for this page, so the rows' "opens upward" stands; a menu opening downward
  on a screen with room below would not break the guideline.
- Both a Dark and a Light theme copy are drawn.
Silent on: what a tap outside the menu does (the rows' "closes unchanged" rests on the feature board and the PM).

## 2. Media Room / Thumb and Source — node 15254:861 (set Media Room/Thumb 15254:1036, component Media Room/Source 15254:1037)

(a) Confirms R-042 / TC-028 (and Q-8: the guideline draws the number, as the Design does, not the PM's tick): a selected thumbnail carries its order number (「01」, 「選中 · 序號」); the selected-media panel
cell is the thumbnail with a delete × at the top right. Confirms R-043 / TC-034: status=unsupported is a mask reading
「Unsupported File Format」 (two lines) and means 「功能判斷素材不能用」; a video thumbnail keeps its length tag
(「00:05」) in every state, the unsupported one too.

(b) Adds:
- **Photos have an unsupported state too** (「照片的不支援是新加的」: type=photo × status=unsupported is a new
  variant). This is the state R-043 / TC-034 look for on a photo template: the Design system now has it, so a masked photo is a designed state, not only a video one.
- A photo thumbnail shows no length (「照片不再藏 00:05」); only videos show 「00:05」. No row states it; design check
  of the Add Media grid.
- `showFullscreen`: a full-screen preview button at the top right of a grid thumbnail (default on); `showRatio`: a
  ratio icon at the bottom left (16:9 / 1:1 / 9:16). Whether Reel Creator's Add Media turns either on is the feature
  board's matter: the saved inventory of board ds-add-media lists no such control on its thumbnails, and no row
  presses one. If the app shows a full-screen button on these thumbnails it is a control with no row. Photo templates show photos only, so no length tag is expected on any thumbnail here.
- Sizes: grid thumbnail 106 × 106 pt, corner 8; panel cell 85 × 85 with a 76 pt thumbnail; the × is white with a
  grey (Status/Gray) frame. Design check.
- The 「Added」 state (media already used in this project) is removed until PM asks for it: no row expects it, and
  an "Added" mark in the app would be against the guideline.
- Both a Dark and a Light theme copy are drawn.
Silent on: which files are unsupported. Q-11 stays open; this page does not answer it.

## 3. Card/RecentTask — node 14619:577 (set Card/RecentTask 11403:5927; Card/Thumbnail 6863:6189; Button/Pill 14291:37277)

The card is 343 × 120 pt, one task per row, as wide as the screen. Statuses: downloading (= 生成中), done, unselect /
select (multi-select), error (= 失敗), nsfw (= 內容不適當).

(a) Confirms R-078 / TC-062: thumbnail, 「date · length」 (「2026/06/06 · 00:12」), the name, while generating 「processing...」 on
the thumbnail with 「9 minutes left ...」, done with 「View」; the multi-select states behind 「Select」. Confirms R-081 / TC-065:
a failed card shows 「Retry」. Confirms R-082 / TC-066: an inappropriate-content card shows 「View Details」.

(b) Adds:
- **Failed card:** the thumbnail stays, with a ⚠ icon and the word 「Error」 over it; 「Retry」 is an outline pill at
  the bottom right; no time-left line and no progress bar. The row for R-081 / TC-065 expects only the 「Retry」 button.
- **Moderation card:** the thumbnail is blurred with a crossed-out eye icon (the picture is not shown) and
  「View Details」 is an outline pill; no 「Error」 word. The row for R-082 / TC-066 expects only the button.
- **Generating card:** a blue progress bar under 「N minutes left ...」. The row for R-078 / TC-062 names the texts, not the bar.
- **No model line:** `showModel` is on only when the user chose the model (「範本生成不開」), so a Reel Creator card
  shows no model name under the template name. No row says so.
- 「View」 is the filled main pill (S, 30 pt high); 「Retry」 and 「View Details」 are outline pills. Design check.
Notes, not conflicts:
- The page draws the generating text in lower case on the thumbnail (「processing...」); the feature's own Design
  board draws 「Processing...」, which the row follows. The row stands; if the app shows lower case, compare with the
  board before filing.
- The page has no separate 「Downloading...」 look (its `downloading` status is the generating card). The row's
  「Downloading...」 step comes from the PM board (pm-home-task) alone.
- The page gives the card states only. That 「Retry」 is the network case, that 「View Details」 is moderation and
  that credits come back are PM §3.7 and KP-007, not this page; the board line 「規則照指南」 adds nothing more.

## What this means for Q-22

All three linked pages are read whole; nothing is left unread and nothing contradicts a row. The points under (b)
are for the analysis to place (design check items and, for the wrapping rule, the MUI rows; the failed and
moderation card looks could be added to the rows' Expected Result). The note 「(not opened, Q-22)」 on the row for
R-081 / TC-065 is now out of date.

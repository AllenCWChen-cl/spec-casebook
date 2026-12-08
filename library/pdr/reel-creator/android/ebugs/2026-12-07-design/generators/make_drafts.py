#!/usr/bin/env python3
"""Reel Creator Android design-check batch (run 2026-12-07-design): sheets + drafts.

    python generators/make_drafts.py [--no-sheets]

Writes 20261207_eBug_drafts_Reel-Creator-Design_17.0.0.md and its _images/ folder (one boxed sheet per image,
made with `design.ts … sheet`, converted to JPEG). Source: runs/2026-12-07-design/design/ebug-findings.md.
"""
import re, os, subprocess, sys, json
from PIL import Image

BATCH = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.abspath(os.path.join(BATCH, *[".."] * 6))
VER, BUILD = "17.0.0", "2612041"
DRAFTS = os.path.join(BATCH, f"20261207_eBug_drafts_Reel-Creator-Design_{VER}.md")
IMGROOT = DRAFTS[:-3] + "_images"
FIG = "https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id="
DEVICE = "Device: Google Pixel 10 / Android 16 (Stage server, signed in, Free)"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from short_texts import T

# ---- common Repro prefixes (what the run did; run-state.md, actions.jsonl) ----
START = ["Launch the APP", "Tap 「Cinematic Reel Creator」 on the Launcher Home tab",
         "Tap ✕ on 「What is Reel Creator?」 if it opens"]
def tpl(name):
    return START + [f"Swipe the Reel Creator home page to the 「{name}」 template", f"Tap the 「{name}」 template"]
def addmedia(name):
    return tpl(name) + ["Tap 「Use」", "Tap 「Next」 on the notice if it opens", "Tap 「Allow」 if the media permission dialog opens"]
def preview(name, pick):
    return addmedia(name) + [pick, "Tap 「Next」"]
def result():
    return preview("Snap & Sway", "Select 6 photos in the grid") + [
        "Tap 「Generate」", "Tap the Home icon at the top of Recent Task",
        "Wait for the 「Good news! Your Reel Creator task has been completed.」 banner", "Tap 「View」 on the banner"]
def feedback():
    return result() + ["Tap the feedback icon at the top right of the result page"]

SNAP = "Snap & Sway (fixed 6 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template."
OUTFIT = "Outfit Recap (fixed 4 Photos) stands in for the Design's 2-10 Photos template: Stage has no 2-10 Photos range template."
PV = "Memory Map (Photos & Videos, up to 40 files and 05:00 of video on Stage) stands in for the Design's Photos & Videos template (20 files, 01:00)."

E = []   # entries
def entry(**k): k.update(T.get(k["slug"], {})); E.append(k)

entry(slug="add_media_title_style", title="The Add Media title is larger, bolder and further right than drawn",
  sd="Add Media title is 20 sp Bold and 11 pt further right, not 18 pt Medium",
  findings=[1, 2, 3], report="1425:37205 position:I1425:37241;13610:4834, size:I1425:37241;13610:4834, weight:I1425:37241;13610:4834",
  images=[("1425:37205", "position:I1425:37241;13610:4834,size:I1425:37241;13610:4834,weight:I1425:37241;13610:4834", "")],
  steps=addmedia("Micro Cinema") + ["Check the 「Add Media」 title"],
  result="The 「Add Media」 title is about 20 sp Bold (700) and starts about 11 pt further right of the back arrow than drawn.",
  result_zh="「Add Media」標題約 20 sp 粗體（700），起點比設計離返回箭頭遠約 11 pt。",
  expect="The title is 18 pt Semibold (Roboto Medium 500 on Android), placed right after the back arrow as the Design draws it.",
  expect_zh="標題應如 Design 為 18 pt Semibold（Android Roboto Medium 500），緊接返回箭頭。",
  link=("1425:37205", "Add Media · 1 Photo"),
  qa="Findings 1–3: one title style (size, weight, start). Builder and reviewer bug on all three. Only the 1 Photo template shows 「Add Media」; the multi-photo templates show the prompt instead (ISS-RC-02).")

entry(slug="title_shows_prompt", title="Add Media's title shows the template's prompt instead of 「Add Media」; the tray has no prompt line",
  sd="Add Media title reads the prompt (「Select 6 photos」), not 「Add Media」",
  findings=[7, 24, 81, 82, 106, 107],
  report="1425:37773 missing:I1425:37821;13610:4834, 1425:38424 position:I1425:38453;1462:16006, 1437:10180 position:I1437:10214;1462:16006, position:1437:10215, 1437:10954 position:I1437:10988;1462:16006, position:1437:10989",
  images=[("1425:38424", "missing:I1425:38480;13610:4834,position:I1425:38453;1462:16006", "")],
  steps=addmedia("Snap & Sway") + ["Select 6 photos in the grid", "Check the title bar and the bottom tray"],
  result="The title bar reads the template's prompt (「Select 6 photos」; 「Select photos & videos」 on a Photos & Videos template) instead of 「Add Media」, and the bottom tray has no prompt line, so the counter and 「Next」 move up to its first line.",
  result_zh="標題列顯示範本提示（「Select 6 photos」；影片相片範本為「Select photos & videos」）而非「Add Media」，底部區塊沒有提示行，計數與「Next」移到第一行。",
  expect="The title reads 「Add Media」 on every Add Media screen, and the prompt sits at the top of the bottom tray with 「Next」 beside it, as the Design draws it.",
  expect_zh="所有 Add Media 畫面標題應為「Add Media」，提示應在底部區塊頂端、「Next」在其旁，如 Design。",
  spec="Spec string: 「Add Media」",
  link=("1425:38424", "Add Media · 2-10 Photos · 6/10"),
  extra_note=["Same on: 2-10 Photos 0/10, below minimum, 6/10, full (1425:37773, 1425:37822, 1425:38424, 1425:38481, 1423:38627); Photos & Videos 0/20, 10/20, files full, video time, both limits (1425:40425, 1425:40468, 1437:10180, 1437:10954, 1437:11728)", SNAP],
  related='DRA262612P0090 (tray reads 「N clips selected」, same screen, another defect)',
  qa="Finding 7 (one problem on 10 screens) with the tray-layout findings 24, 81, 82, 106, 107 folded in: builder bug, reviewer ok on those (the reviewer read the tray as anchored to a taller phone); the builder's reading — the tray lost its prompt line, so the counter and 「Next」 move up — follows from the prompt being in the title. Your decision bug on all. The dedupe scored it 71% against the open DRA262612P0090 (tray reads 「N clips selected」): a different defect (that one is the tray's count line, this one the title and the tray's prompt line), so drafted and cited. The size/weight of 「Select photos & videos」 as a title (n/a, not ticked) is not raised.")

entry(slug="no_tray_at_zero", title="Add Media shows no bottom tray, and no limits, before the first pick",
  sd="Add Media shows no bottom tray or limits until the first pick",
  findings=[6, 26], report="1425:37773 missing:1425:37794, 1425:40425 missing:1438:11585",
  images=[("1425:37773", "missing:1425:37794", "photos", "missing:1425:37794=0,2000,1080,330"), ("1425:40425", "missing:1438:11585", "pv", "missing:1438:11585=0,2000,1080,330")],
  steps=addmedia("Memory Map") + ["Check the bottom of the screen before picking anything"],
  result="With nothing selected there is no bottom tray: no 「0/40 files · Video 00:00 / 05:00」 counter (no 「(0/n)」 line on a photo template) until the first file is picked.",
  result_zh="尚未選取時底部沒有選取區塊：在選第一個檔案前不顯示「0/40 files · Video 00:00 / 05:00」計數（相片範本也沒有「(0/n)」行）。",
  expect="The tray shows from the start with its count at zero (「Select photos & videos」 and 「0/20 files · Video 00:00 / 01:00」; 「Select 2–10 photos (0/10)」), so the limits are visible before the first pick.",
  expect_zh="選取區塊應一開始就顯示且計數為 0（如「0/20 files · Video 00:00 / 01:00」、「Select 2–10 photos (0/10)」），讓使用者先看到上限。",
  link=("1425:40425", "Add Media · Photos & Videos · 0/20"),
  extra_note=["Same on: Add Media · 2-10 Photos · 0/10 (1425:37773, Figma 「Select 2–10 photos (0/10)」) and Photos & Videos · 0/20 (1425:40425)", PV],
  qa="Findings 6 and 26 (major, missing): builder and reviewer bug on both. One problem: the tray only appears after the first pick on both template types.")

entry(slug="clips_selected", title="The photo template's tray reads 「6 clips selected」, not the count against its limit",
  sd="Add Media tray reads 「6 clips selected」, not 「Select 2–10 photos (6/10)」",
  findings=[13], report="1425:38424 missing:1425:38452",
  images=[("1425:38424", "missing:1425:38452", "")],
  steps=addmedia("Snap & Sway") + ["Select 6 photos in the grid", "Check the line in the bottom tray"],
  result="The tray reads 「6 clips selected」: photos are called 「clips」 and the count has no range or limit.",
  result_zh="選取區塊顯示「6 clips selected」：相片被稱為 clips，且計數沒有範圍或上限。",
  expect="The tray reads the prompt with the count against the limit, as the Design writes it: 「Select 2–10 photos (6/10)」.",
  expect_zh="應如 Design 顯示含上限的計數：「Select 2–10 photos (6/10)」。",
  spec="Spec string: 「Select 2–10 photos (6/10)」",
  link=("1425:38424", "Add Media · 2-10 Photos · 6/10"),
  extra_note=["Same on: 1423:38627 (main flow copy of the 6/10 frame)", SNAP + " The numbers are the stand-in's; the line's form is what differs."],
  qa="Finding 13 (major): builder and reviewer bug.")

entry(slug="media_type_buttons", title="The media-type buttons (All / Video / Photo) are 45 pt tall, not 54 pt",
  sd="Add Media type buttons (All / Video / Photo) are 45 pt tall, not 54 pt",
  findings=[4, 37, 38], report="1425:37205 padding:1425:37229, 1425:40425 padding:1425:40455, padding:1425:40458",
  images=[("1425:40425", "padding:1425:40455,padding:1425:40458,padding:1425:40461", "")],
  steps=addmedia("Memory Map") + ["Check the All, Video and Photo buttons at the top"],
  result="The All, Video and Photo buttons are about 45 pt tall, so the icon and label have about 3 pt less space above and 6 pt less below.",
  result_zh="All、Video、Photo 按鈕高約 45 pt，圖示與文字上方少約 3 pt、下方少約 6 pt。",
  expect="Each button is 54 pt tall with the Design's padding around its icon and label.",
  expect_zh="每個按鈕應如 Design 高 54 pt，圖示與文字周圍留白相同。",
  link=("1425:40425", "Add Media · Photos & Videos · 0/20"),
  extra_note=["Same on every Add Media screen (11 screens, 1 Photo, 2-10 Photos and Photos & Videos)"],
  qa="Findings 4, 37, 38: one button style. Builder and reviewer bug.")

entry(slug="title_divider", title="Add Media draws a divider line under the title bar that the Design does not",
  sd="Add Media draws a grey divider under the title bar",
  findings=[5], report="1425:37205 visual:1",
  images=[("1425:37205", "visual:1", "")],
  steps=addmedia("Micro Cinema") + ["Check the line under the title bar"],
  result="A thin grey divider line runs under the title bar.",
  result_zh="標題列下方有一條細灰色分隔線。",
  expect="No divider under the title bar, as the Design draws it.",
  expect_zh="標題列下方應如 Design 沒有分隔線。",
  link=("1425:37205", "Add Media · 1 Photo"),
  extra_note=["Same on every Add Media screen"],
  qa="Finding 5 (cosmetic): builder and reviewer bug.")

entry(slug="selection_number", title="The selection number on a picked tile is 25 sp Bold and one digit, not 16 pt 「01」",
  sd="Add Media selection number is 25 sp Bold 「1」, not 16 pt Medium 「01」",
  findings=[8, 9, 11, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 84, 85, 100, 101, 102, 115, 116, 117, 121, 122, 124, 125, 126],
  report=("1425:37822 size:I1425:37825;15254:1006, weight:I1425:37825;15254:1006, padding:I1425:37825;15254:1006, "
          "1425:38424 size:I1425:38429;15254:1006, weight:I1425:38429;15254:1006, size:I1425:38430;15254:1006, weight:I1425:38430;15254:1006, size:I1425:38431;15254:1006, weight:I1425:38431;15254:1006, size:I1425:38434;15254:1006, weight:I1425:38434;15254:1006, size:I1425:38435;15254:1006, weight:I1425:38435;15254:1006, "
          "1425:40468 size:I1425:40474;15254:920, weight:I1425:40474;15254:920, position:I1425:40475;15254:1006, size:I1425:40475;15254:1006, weight:I1425:40475;15254:1006, size:I1425:40478;15254:920, weight:I1425:40478;15254:920, size:I1425:40479;15254:920, weight:I1425:40479;15254:920, size:I1425:40481;15254:1006, weight:I1425:40481;15254:1006, "
          "1437:10180 size:I1437:10183;15254:920, weight:I1437:10183;15254:920, size:I1437:10184;15254:920, weight:I1437:10184;15254:920, size:I1437:10186;15254:920, weight:I1437:10186;15254:920, size:I1437:10187;15254:1006, weight:I1437:10187;15254:1006, size:I1437:10190;15254:920, weight:I1437:10190;15254:920, position:I1437:10191;15254:920, size:I1437:10191;15254:920, weight:I1437:10191;15254:920, size:I1437:10193;15254:1006, weight:I1437:10193;15254:1006, padding:I1437:10183;15254:920, padding:I1437:10186;15254:920, "
          "1437:10954 position:I1437:10964;15254:920, size:I1437:10964;15254:920, weight:I1437:10964;15254:920, "
          "1437:11728 position:I1437:11731;15254:920, size:I1437:11731;15254:920, weight:I1437:11731;15254:920, size:I1437:11732;15254:920, weight:I1437:11732;15254:920, position:I1437:11734;15254:920, size:I1437:11734;15254:920, weight:I1437:11734;15254:920"),
  images=[("1425:38424", "size:I1425:38427;15254:1006,size:I1425:38429;15254:1006,size:I1425:38430;15254:1006", "")],
  steps=addmedia("Snap & Sway") + ["Select 6 photos in the grid", "Check the number on each picked tile"],
  result="Each picked tile's number is about 25 sp Bold (700) and one digit (「1」), and sits about 5 pt closer to the tile's left edge.",
  result_zh="已選縮圖上的序號約 25 sp 粗體（700）且只有一位數（「1」），離縮圖左緣近約 5 pt。",
  expect="The number is 16 pt Semibold (Roboto Medium 500 on Android), written with two digits (「01」), at the Design's place in the tile's corner.",
  expect_zh="序號應如 Design 為 16 pt Semibold（Android Medium 500）、兩位數（「01」），位置相同。",
  link=("1425:38424", "Add Media · 2-10 Photos · 6/10"),
  extra_note=["Same on every Add Media screen with picks: 1425:37822, 1425:38424, 1425:38481, 1423:38627, 1425:40468, 1437:10180, 1437:10954, 1437:11728", SNAP],
  qa="52 findings, one badge style (size, weight, digit format and the resulting inset/position) linked across 8 screens. Builder and reviewer bug on size and weight; the position items (45, 73, 100, 115, 124) were builder bug / reviewer n/a (sample content: the numbers pair with other picks) and are folded in as a consequence of the larger number; your decision bug.")

entry(slug="next_weight", title="「Next」 in the Add Media tray is Regular, not Medium",
  sd="Add Media 「Next」 is Regular (400), not Medium (500)",
  findings=[10], report="1425:37822 weight:I1425:37846;1462:16006",
  images=[("1425:37822", "weight:I1425:37846;1462:16006", "")],
  steps=addmedia("Snap & Sway") + ["Tap a photo in the grid", "Check 「Next」 in the bottom tray"],
  result="「Next」 is set Regular (400).",
  result_zh="「Next」為 Regular（400）字重。",
  expect="「Next」 is Semibold, Roboto Medium (500) on Android, as the Design sets it.",
  expect_zh="「Next」應如 Design 為 Semibold（Android Medium 500）。",
  link=("1425:37822", "Add Media · 2-10 Photos · below minimum, tap Next"),
  extra_note=["Same on every Add Media screen with a tray (8 screens)"],
  qa="Finding 10: builder and reviewer bug.")

entry(slug="limit_toast", title="Add Media's limit messages are Android system toasts, not the Design's in-app toast",
  sd="Add Media limit messages show as system toasts at the bottom, not in-app",
  findings=[12], report="1425:37822 visual:1",
  images=[("1425:38481", "visual:1", "", "visual:1=166,2183,749,115")],
  steps=addmedia("Outfit Recap") + ["Select 4 photos in the grid", "Tap a fifth photo", "Check the message"],
  result="「Up to 4 photos for this template.」 appears as a light Android system toast with the app icon at the bottom of the screen, over the selection tray.",
  result_zh="「Up to 4 photos for this template.」以淺色 Android 系統 toast（含 App 圖示）顯示在畫面底部，蓋住選取區塊。",
  expect="The message is the Design's dark one-line in-app toast, centred over the grid and clear of the tray.",
  expect_zh="訊息應如 Design 為深色單行 App 內 toast，置中於縮圖區且不蓋住選取區塊。",
  link=("1425:38481", "Add Media · 2-10 Photos · full, then tap"),
  extra_note=["Same for every limit message: below minimum + Next (1425:37822, 「At least 4 photos are required.」), full (1425:38481), file count full (1437:10180), video time (1437:10954), both limits (1437:11728)", OUTFIT],
  qa="Finding 12 (one problem on 5 screens): builder and reviewer bug. The image is the full-then-tap screen; the finding's own screen (below minimum) shows the same toast.")

entry(slug="grid_duration", title="Video durations on Add Media's grid tiles are 12 sp Regular, not 11 pt Medium",
  sd="Add Media grid video durations are 12 sp Regular, not 11 pt Medium",
  findings=[27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 40, 41, 42, 56, 57, 58, 59, 60, 61, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 103, 109, 110, 111, 112, 113, 114, 118, 119, 120, 123, 127, 128, 129, 131, 132],
  report=("1425:40425 size:I1425:40428;15254:879, weight:I1425:40428;15254:879, size:I1425:40430;15254:879, weight:I1425:40430;15254:879, size:I1425:40436;15254:879, weight:I1425:40436;15254:879, size:I1425:40439;15254:879, weight:I1425:40439;15254:879, weight:I1425:40440;15254:879, padding:I1425:40433;15254:937, "
          "1425:40468 position:I1425:40471;15254:907, position:I1425:40472;15254:907, position:I1425:40473;15254:879, padding:I1425:40471;15254:907, padding:I1425:40472;15254:907, padding:I1425:40474;15254:907, padding:I1425:40476;15254:937, padding:I1425:40478;15254:907, padding:I1425:40479;15254:907, "
          "1437:10954 size:I1437:10957;15254:907, weight:I1437:10957;15254:907, size:I1437:10958;15254:907, weight:I1437:10958;15254:907, size:I1437:10959;15254:879, weight:I1437:10959;15254:879, size:I1437:10960;15254:907, weight:I1437:10960;15254:907, position:I1437:10962;15254:937, size:I1437:10962;15254:937, weight:I1437:10962;15254:937, size:I1437:10963;15254:879, size:I1437:10964;15254:907, weight:I1437:10964;15254:907, position:I1437:10965;15254:907, padding:I1437:10957;15254:907, padding:I1437:10958;15254:907, padding:I1437:10960;15254:907, padding:I1437:10962;15254:937, padding:I1437:10964;15254:907, padding:I1437:10965;15254:907, "
          "1437:11728 position:I1437:11732;15254:907, size:I1437:11732;15254:907, weight:I1437:11732;15254:907, position:I1437:11733;15254:879, size:I1437:11736;15254:937, weight:I1437:11736;15254:937, size:I1437:11738;15254:907, padding:I1437:11732;15254:907, padding:I1437:11736;15254:937"),
  images=[("1425:40425", "size:I1425:40428;15254:879,size:I1425:40430;15254:879,size:I1425:40436;15254:879", "")],
  steps=addmedia("Memory Map") + ["Check the duration on the video tiles of the grid"],
  result="Durations on the grid's video tiles are about 12 sp Regular (400) and sit about 3 pt closer to the tile's corner.",
  result_zh="縮圖區影片縮圖上的時長約 12 sp、Regular（400），離縮圖角落近約 3 pt。",
  expect="Durations are 11 pt Semibold (Roboto Medium 500 on Android) at the Design's inset from the tile's bottom-right corner.",
  expect_zh="時長應如 Design 為 11 pt Semibold（Android Medium 500），與縮圖右下角距離相同。",
  link=("1425:40425", "Add Media · Photos & Videos · 0/20"),
  extra_note=["Same on every Photos & Videos screen: 1425:40425, 1425:40468, 1437:10180, 1437:10954, 1437:11728", PV],
  qa="49 findings, one label style (size, weight, and the inset and 4–9 pt shift that follow from it) linked across 5 screens. Builder and reviewer bug on size and weight; on the padding and position items the reviewer read the shift as following the larger text or the slightly wider tiles; your decision bug, folded in here.")

entry(slug="tray_duration", title="Video durations on the tray thumbnails are 9 sp Regular, not 11 pt Medium",
  sd="Add Media tray thumbnail durations are 9 sp Regular, not 11 pt Medium",
  findings=[78, 79, 80, 104, 105],
  report="1437:10180 position:I1437:10201;15254:1038;15254:879, size:I1437:10201;15254:1038;15254:879, weight:I1437:10201;15254:1038;15254:879, 1437:10954 size:I1437:10978;15254:1038;15254:879, weight:I1437:10978;15254:1038;15254:879",
  images=[("1437:10954", "size:I1437:10978;15254:1038;15254:879,weight:I1437:10978;15254:1038;15254:879", "")],
  steps=addmedia("Memory Map") + ["Tap a video in the grid", "Check the duration on its thumbnail in the bottom tray"],
  result="The duration on a video's tray thumbnail is about 9 sp Regular (400), smaller than the grid's.",
  result_zh="選取區塊中影片縮圖的時長約 9 sp、Regular（400），比縮圖區的還小。",
  expect="Tray thumbnail durations are 11 pt Semibold (Roboto Medium 500 on Android), as the Design sets them.",
  expect_zh="選取區塊縮圖時長應如 Design 為 11 pt Semibold（Android Medium 500）。",
  link=("1437:10954", "Add Media · Photos & Videos · video time reached"),
  extra_note=["Same on: 1437:10180, 1437:10954, 1437:11728", PV],
  qa="Findings 79, 80, 104, 105 (builder and reviewer bug); finding 78 (position, both passes called it sample content: paired with another cell) is the same item and is folded in without a claim of its own.")

entry(slug="tray_counter", title="The tray's file and video counter is 15 sp white, not 12 pt grey",
  sd="Add Media tray counter is 15 sp white, not 12 pt grey",
  findings=[54, 55, 83, 108, 130], report="1425:40468 size:1437:10179, colour:1437:10179, 1437:10180 size:1437:10215, 1437:10954 size:1437:10989, 1437:11728 size:1437:11763",
  images=[("1425:40468", "size:1437:10179,colour:1437:10179", "")],
  steps=addmedia("Memory Map") + ["Select 10 files in the grid", "Check the 「10/40 files · Video …」 line in the bottom tray"],
  result="「10/40 files · Video 01:02 / 05:00」 is about 15 sp and white (#FFFFFF).",
  result_zh="「10/40 files · Video 01:02 / 05:00」約 15 sp、白色（#FFFFFF）。",
  expect="The counter is a secondary line: 12 pt in the Design's grey (#CCD5E1).",
  expect_zh="計數應如 Design 為次要文字：12 pt、灰色（#CCD5E1）。",
  link=("1425:40468", "Add Media · Photos & Videos · 10/20"),
  extra_note=["Same on: 1425:40468, 1437:10180, 1437:10954, 1437:11728", PV + " The limits in the line are Stage's; only its size and colour are raised."],
  qa="Findings 54, 83, 108, 130 (size; builder and reviewer bug) and 55 (colour; builder bug, the reviewer's note speaks of the media-type buttons' fills, so it does not answer the counter's colour; your decision bug): one text style.")

entry(slug="unsupported_label", title="A file the picker refuses carries no 「Unsupported File Format」 label in the grid",
  sd="Add Media grid shows no 「Unsupported File Format」 label on a refused file",
  findings=[25, 39, 62], report="1425:40425 missing:I1425:40433;15254:950, 1425:40468 missing:I1425:40476;15254:950, 1437:10180 missing:I1437:10188;15254:950",
  images=[("1437:10180", "missing:I1437:10188;15254:950", "", "RAW")],
  steps=addmedia("Memory Map") + ["Scroll the grid to the orange test image (a file the picker refuses)", "Check the tile", "Tap the tile"],
  result="The tile looks like any other, with no label; only a tap opens 「Please choose another media file」.",
  result_zh="該縮圖與其他縮圖無異、沒有標示；點下後才出現「Please choose another media file」。",
  expect="A file the template cannot use is marked in the grid with the Design's 「Unsupported File Format」 label before it is tapped.",
  expect_zh="範本無法使用的檔案應如 Design 在縮圖區先標示「Unsupported File Format」。",
  spec="Spec string: 「Unsupported File Format」",
  link=("1437:10180", "Add Media · Photos & Videos · files full"),
  extra_note=["The refused test image is outside the picker's resolution range (300×300 to 8000×6000), per the run notes", PV],
  related='DRA262612P0089 (PM: unsupported-file conditions undefined)',
  qa="Finding 62 (major): builder bug, reviewer n/a (「the gallery has no unsupported file in that cell」); findings 25 and 39 are the same Figma label on screens where no refused file was in view (both passes). Your decision bug. Confirm on the review page: the refused image is refused for its resolution, and the Design's label speaks of the format. Related, open: DRA262612P0089 (PM: which files are unsupported is undefined) — that decides when a file is refused; this entry is the missing label once one is.")

entry(slug="preview_delete_target", title="The ✕ on the Preview's media thumbnails can be tapped only on a 10 × 8 pt spot",
  sd="Preview media ✕ has a 10 × 8 pt touch area; taps on it miss", cls="UX",
  cls_why="User decision 2026-12-07 (review): 「可以點的範圍太小應該是UX的問題」 — [AIAgent][UX] kept with owner RD; format check run with --allow-agent-ux for this batch.",
  findings=[133, 134, 135, 136, 137, 138, 164, 165],
  report="1427:45286 unspecced:reelCreatorPreviewMediaDelete, unspecced:reelCreatorPreviewMediaDelete#2, unspecced:reelCreatorPreviewMediaDelete#3, unspecced:reelCreatorPreviewMediaDelete#4, unspecced:reelCreatorPreviewMediaDelete#5, unspecced:reelCreatorPreviewMediaDelete#6, 1423:38687 unspecced:reelCreatorPreviewMediaDelete, unspecced:reelCreatorPreviewMediaDelete#2",
  images=[("1423:38687", "unspecced:reelCreatorPreviewMediaDelete,unspecced:reelCreatorPreviewMediaDelete#2", "")],
  steps=preview("Snap & Sway", "Select 6 photos in the grid") + ["Tap the centre of the ✕ on the first media thumbnail"],
  result="Nothing happens: the ✕'s touch area (reelCreatorPreviewMediaDelete) is only about 10 × 8 pt (29 × 23 px) at the icon's corner, so a tap on the drawn ✕ misses.",
  result_zh="沒有反應：✕ 的可點範圍（reelCreatorPreviewMediaDelete）只有約 10 × 8 pt（29 × 23 px），點在 ✕ 中央會落空。",
  expect="The ✕ removes the media on a tap anywhere on the drawn button (Figma draws a 24 pt button; Android's minimum touch target is 48 dp).",
  expect_zh="點在 ✕ 圖示任何位置都應移除該媒體（Figma 為 24 pt 按鈕，Android 最小觸控範圍 48 dp）。",
  link=("1423:38687", "Preview · 2-10 Photos"),
  extra_note=["Same on every thumbnail of every Preview screen: 1423:38687, 1427:42220, 1427:42271, 1427:42318, 1427:45286", SNAP],
  qa="Findings 133–138 and 164–165 (unspecced: the app's ✕ hit areas): builder and reviewer bug. The run's own taps on the drawn ✕ centre missed (run-state S2 quirks). The 48 dp figure is the Android platform guideline, not the Design.")

entry(slug="credit_pill", title="The credit pill in the Reel Creator header is narrower, with less room beside the number",
  sd="Reel Creator credit pill is 62 pt wide, about 2 pt tighter around the number",
  findings=[139, 167, 169], report="1427:45286 padding:I1427:45298;13730:5101;13730:5052;245:2027, 1423:38687 padding:I1423:38699;13730:5101;13730:5052;245:2027, 1427:42082 padding:I1427:42091;13730:5101;13730:5052;245:2027",
  images=[("1423:38687", "padding:I1423:38699;13730:5101;13730:5052;245:2027", "")],
  steps=preview("Snap & Sway", "Select 6 photos in the grid") + ["Check the credit pill at the top right"],
  result="The credit pill is about 62 pt wide (Design 70 pt): about 2 pt less space on each side of the number.",
  result_zh="點數膠囊寬約 62 pt（Design 70 pt），數字兩側各少約 2 pt 空間。",
  expect="The pill keeps the Design's padding around the credit icon and the number.",
  expect_zh="膠囊應如 Design 保留點數圖示與數字周圍的留白。",
  link=("1423:38687", "Preview · 2-10 Photos"),
  extra_note=["Same pill on every Reel Creator header: Template Preview (1424:36648, 1424:36676, 1424:36776) and Preview (1423:38687, 1427:42082, 1427:42220, 1427:42271, 1427:42318, 1427:42663, 1427:45286)"],
  qa="Findings 167 and 169 (builder and reviewer bug); finding 139 builder bug, reviewer 「fine」 (number is sample content); your decision bug. One pill, one problem.")

entry(slug="generate_centring", title="「Generate」 sits about 4 pt right of the Preview button's centre",
  sd="Preview 「Generate」 label sits 4 pt right of the button's centre",
  findings=[166], report="1423:38687 align:I1423:38696;14559:212;13697:3314",
  images=[("1423:38687", "align:I1423:38696;14559:212;13697:3314", "")],
  steps=preview("Snap & Sway", "Select 6 photos in the grid") + ["Check 「Generate」 and its credit cost in the button"],
  result="The 「Generate」 label sits about 4 pt right of where the Design centres it in the button.",
  result_zh="「Generate」文字比 Design 的置中位置偏右約 4 pt。",
  expect="「Generate」 with its credit icon and cost is centred in the button as the Design draws it.",
  expect_zh="「Generate」與點數圖示、數值應如 Design 在按鈕中置中。",
  link=("1423:38687", "Preview · 2-10 Photos"),
  extra_note=["Same on every Preview screen (7 screens)"],
  related="DRA262611P0413 (Cinematic Reel Creator: Preview 「Generate」 width), another defect",
  qa="Finding 166: builder bug (group 4 pt right), reviewer ok (the group is centred, only the word measured alone is off); your decision bug. Not the button's width (DRA262611P0413, Cinematic Reel).")

entry(slug="language_value", title="Preview's Language reads 「English (United States)」, not 「English」",
  sd="Preview Language reads 「English (United States)」, not 「English」",
  findings=[170], report="1427:42663 copy:I1427:42668;15335:4584",
  images=[("1427:42663", "copy:I1427:42668;15335:4584", "field"), ("1427:42718", "copy:I1427:42773;15339:3278;15335:4588", "menu")],
  steps=preview("Show Time", "Select 10 files in the grid") + ["Check the Language value", "Tap the Language dropdown"],
  result="The field reads 「English (United States)」 and the menu lists locale names with regions, so the field and menu are much wider and 「English (United States)」 wraps to two lines.",
  result_zh="欄位顯示「English (United States)」，選單列出含地區的語系名稱，欄位與選單變寬，「English (United States)」換成兩行。",
  expect="The Language field and menu show the language names the Design writes (「English」, 「Japanese」 …).",
  expect_zh="Language 欄位與選單應如 Design 顯示語言名稱（「English」、「Japanese」…）。",
  spec="Spec string: 「English」",
  link=("1427:42663", "Preview · Photos & Videos"),
  extra_note=["Same in the open menu (1427:42718)", "Show Time (Photos & Videos) stands in for the Design's template"],
  qa="Finding 170: builder and reviewer bug. Text RD: the Design states the string.")

entry(slug="your_media_grid", title="Preview's media thumbnails are smaller and the grid stops short of the right margin",
  sd="Preview media grid tiles are 55 pt, not 60 pt; grid ends short of the margin",
  findings=[171], report="1427:42663 visual:1",
  images=[("1427:42663", "visual:1", "")],
  steps=preview("Show Time", "Select 10 files in the grid") + ["Check the media grid under the template"],
  result="The thumbnails are about 55 pt (Design 60 pt), so the 5-column grid ends about 35 pt short of the right margin; the durations on video thumbnails have no dark rounded backing.",
  result_zh="縮圖約 55 pt（Design 60 pt），5 欄縮圖區右側少約 35 pt；影片時長沒有深色圓角底。",
  expect="Thumbnails are 60 pt and the 5 columns fill the width between the margins; durations sit on the Design's dark rounded backing.",
  expect_zh="縮圖應如 Design 為 60 pt、5 欄填滿左右邊界間，時長有深色圓角底。",
  link=("1427:42663", "Preview · Photos & Videos"),
  extra_note=["Same on every Preview screen", "Show Time (Photos & Videos) stands in for the Design's template; the black video thumbnails are the run's short test clips and are not raised"],
  qa="Finding 171: builder and reviewer bug (the reviewer adds the missing duration backing).")

entry(slug="task_card_column", title="The Recent Task card's thumbnail is smaller and its text column starts 12 pt further left",
  sd="Recent Task card thumbnail is 88 pt, text column 12 pt left of the Design",
  findings=[141, 142, 168], report="1427:45831 position:1427:45838, position:1427:45840, 1423:38741 visual:1",
  images=[("1427:45831", "position:1427:45838,position:1427:45840", "")],
  steps=preview("Snap & Sway", "Select 6 photos in the grid") + ["Tap 「Generate」", "Check the task card in Recent Task"],
  result="The task's thumbnail is about 88 × 88 pt (Design 96 × 96) with about 11 pt after it (16 pt), so the date, name and duration start about 12–15 pt further left.",
  result_zh="任務縮圖約 88 × 88 pt（Design 96 × 96），其後間距約 11 pt（16 pt），日期、名稱與時長左移約 12–15 pt。",
  expect="The thumbnail is 96 × 96 pt with a 16 pt gap, and the text column starts where the Design places it.",
  expect_zh="縮圖應如 Design 為 96 × 96 pt、間距 16 pt，文字欄位置相同。",
  link=("1427:45831", "Recent Task · Processing (before leaving)"),
  extra_note=["Same on every task card: 1427:45831 and 1423:38741 (Processing)", SNAP],
  related="DRA262611P0416, DRA262611P0418 (Cinematic Reel Creator task card), other defects",
  qa="Findings 141–142 (builder and reviewer bug) and 168: its reviewer reading (thumbnail 88 pt, column 12 pt left) is this problem. 168's builder note — a 「Retry」 button for about 5 s while the photos were still uploading — is not drafted: no capture or log shows it (see Not raised). Not the task-list cards of Cinematic Reel (DRA262611P0416, length line; DRA262611P0418, 16 pt lower).")

entry(slug="launcher_name", title="The Launcher and AI Magic name the feature 「Cinematic Reel Creator」, not 「Reel Creator」",
  sd="Launcher and AI Magic name the tile 「Cinematic Reel Creator」, not 「Reel Creator」",
  findings=[143], report="1427:45858 copy:1427:45900",
  images=[("1423:37791", "copy:1423:37833", "launcher"), ("1423:37981", "copy:1423:38000", "ai_magic")],
  steps=["Launch the APP", "Check the feature's tile on the Launcher Home tab", "Tap the 「AI Magic」 tab", "Check the feature's card"],
  result="The tile and the AI Magic card read 「Cinematic Reel Creator」, while the feature's own pages and the completion banner say 「Reel Creator」.",
  result_zh="Launcher 捷徑與 AI Magic 卡片顯示「Cinematic Reel Creator」，但功能頁與完成通知稱「Reel Creator」。",
  expect="The tile and card read 「Reel Creator」, as the Design writes it.",
  expect_zh="捷徑與卡片應如 Design 顯示「Reel Creator」。",
  spec="Spec string: 「Reel Creator」",
  link=("1423:37791", "Launcher"),
  extra_note=["Same on: Launcher with the completion banner (1427:45858), Launcher (1423:37791, 1423:38248), AI Magic (1423:37981)"],
  qa="Finding 143 (one problem on 4 screens): builder and reviewer bug. Text RD: the Design states 「Reel Creator」; the app keeps the older feature's name. If the rename is a product decision still open, RD forwards it to PM.")

entry(slug="new_badge", title="The Reel Creator tile on the Launcher has no 「NEW」 badge",
  sd="Launcher Reel Creator tile has no 「NEW」 badge",
  findings=[144], report="1427:45858 missing:I1427:45901;14828:38683",
  images=[("1423:37791", "missing:I1423:37834;14828:38683", "")],
  steps=["Launch the APP", "Check the feature's tile on the Launcher Home tab"],
  result="The tile has no 「NEW」 badge (the Launcher's 「NEW」 badge is on AI Mini Drama).",
  result_zh="該捷徑沒有「NEW」標籤（Launcher 的「NEW」標籤在 AI Mini Drama 上）。",
  expect="The tile carries the pink 「NEW」 badge the Design draws; if badges come from the server, it is set for Reel Creator.",
  expect_zh="捷徑應如 Design 有粉紅色「NEW」標籤；若標籤由伺服器設定，應為 Reel Creator 設定。",
  spec="Spec string: 「NEW」",
  link=("1423:37791", "Launcher"),
  extra_note=["Same on: 1427:45858, 1423:37791, 1423:38248"],
  qa="Finding 144 (major): builder bug with a question (server-set badge, Stage not configured?), reviewer bug. Filed to RD as a visible difference; RD can answer the server question on the ticket.")

entry(slug="banner_icon", title="The completion banner shows another icon, smaller, and its text starts closer to it",
  sd="Completion banner shows a different, smaller icon; text starts 4 pt closer",
  findings=[145, 146, 147], report="1427:45858 position:I1427:46047;580:16458, padding:I1427:46047;580:16458, visual:1",
  images=[("1427:45858", "visual:1,padding:I1427:46047;580:16458", "")],
  steps=preview("Snap & Sway", "Select 6 photos in the grid") + ["Tap 「Generate」", "Tap the Home icon at the top of Recent Task",
         "Wait for the 「Good news! Your Reel Creator task has been completed.」 banner", "Check the banner's icon and message"],
  result="The banner shows a small purple-blue gradient icon instead of the Reel Creator icon, and the message starts about 4–5 pt closer to the banner's left edge.",
  result_zh="通知顯示小的紫藍漸層圖示而非 Reel Creator 圖示，訊息起點離通知左緣近約 4–5 pt。",
  expect="The banner shows the Reel Creator icon (the photo-with-people outline of its tile) at the Design's size, with the message at the Design's inset.",
  expect_zh="通知應如 Design 顯示 Reel Creator 圖示（與捷徑相同）、尺寸相同，訊息位置相同。",
  link=("1427:45858", "Launcher · completion banner"),
  qa="Findings 145–147: one banner. Icon (147) builder and reviewer bug; text inset (146) both bug; position (145) builder ok (Stage bar and status bar), reviewer bug (follows the smaller icon); your decision bug. The banner came about 5 min after leaving Recent Task.")

entry(slug="quick_action_width", title="The Result page's quick action tiles are narrower, shifting each label left",
  sd="Result quick action tiles are 65 pt wide, not 72 pt; labels shift left",
  findings=[149, 150, 151, 152], report="1427:46048 position:1427:46086, position:1427:46090, position:1427:46094, position:1427:46098",
  images=[("1427:46048", "position:1427:46086,position:1427:46090,position:1427:46094,position:1427:46098", "")],
  steps=result() + ["Check the quick action tiles under the video"],
  result="The tiles are about 65 pt wide (Design 72 pt), so Save, Full Edit, Add Text and Edit Music sit about 5, 10, 14 and 19 pt further left, and a fifth tile comes partly into view.",
  result_zh="快速動作方塊寬約 65 pt（Design 72 pt），Save、Full Edit、Add Text、Edit Music 分別左移約 5、10、14、19 pt，第五個方塊部分露出。",
  expect="The tiles are 72 pt wide with the Design's spacing.",
  expect_zh="方塊應如 Design 寬 72 pt、間距相同。",
  link=("1427:46048", "Result (from the banner)"),
  extra_note=["Same on: 1427:46048, 1449:11587, 1423:38807"],
  related='DRA262607-0097 (16.5.5, same tiles too small, NAB with no reason given, older Design)',
  qa="Findings 149–152: one tile width, builder and reviewer bug. The same tiles were filed on 16.5.5 as DRA262607-0097 (「Quick action buttons size are too small」, NAB 2026-07-25, no reason in its log) against the older Design (Cinematic Reel Creator file); today's Design still draws 72 pt, so drafted again for the reviewer to decide.")

entry(slug="quick_action_colour", title="The Result page's quick action labels are white, not the Design's light grey",
  sd="Result quick action labels are white, not #CCD5E1",
  findings=[153], report="1427:46048 colour:1427:46086",
  images=[("1427:46048", "colour:1427:46086,colour:1427:46090,colour:1427:46094,colour:1427:46098", "")],
  steps=result() + ["Check the colour of the quick action labels"],
  result="Save, Full Edit, Add Text and Edit Music are white (#FFFFFF).",
  result_zh="Save、Full Edit、Add Text、Edit Music 為白色（#FFFFFF）。",
  expect="The labels are the Design's light grey text colour (#CCD5E1).",
  expect_zh="標籤應如 Design 為淺灰色（#CCD5E1）。",
  link=("1427:46048", "Result (from the banner)"),
  extra_note=["Same on: 1427:46048, 1449:11587 (all four labels)"],
  qa="Finding 153 (one problem, 8 labels on 2 screens): builder and reviewer bug. Kept apart from the tile width (ISS-RC-23): another defect.")

entry(slug="feedback_consent", title="Send Feedback's consent line drops 「us」 and adds a full stop",
  sd="Send Feedback consent reads 「agree to send your feedback」, not 「send us your feedback」",
  findings=[154], report="1423:38873 copy:1423:38895",
  images=[("1423:38873", "copy:1423:38895", "")],
  steps=feedback() + ["Check the consent line above 「Submit」"],
  result="The line reads 「By submitting, you agree to send your feedback, …」 and adds a full stop after 「CyberLink Corp」.",
  result_zh="同意文字為「By submitting, you agree to send your feedback, …」，且在「CyberLink Corp」後多一個句點。",
  expect="The line reads as the Design writes it: 「By submitting, you agree to send us your feedback, …」, without the added full stop.",
  expect_zh="應如 Design：「By submitting, you agree to send us your feedback, …」，不加句點。",
  spec="Spec string: 「By submitting, you agree to send us your feedback」",
  link=("1423:38873", "Send Feedback"),
  qa="Finding 154: builder and reviewer bug. Text RD: the Design states the consent wording.")

entry(slug="feedback_fields", title="Send Feedback's input fields have no outline and their text starts 5 pt closer to the edge",
  sd="Send Feedback fields have no border; text 11 pt from the edge, not 16 pt",
  findings=[155, 163], report="1423:38873 position:I1423:38881;872:5908;872:2005, visual:2",
  images=[("1423:38873", "visual:2,position:I1423:38881;872:5908;872:2005", "")],
  steps=feedback() + ["Check the input fields"],
  result="Each field is a dark fill (#141414) with no border, hard to see on the black page, and its text and placeholder start about 11 pt from the field's left edge.",
  result_zh="各輸入欄只有深色底（#141414）沒有框線，在黑色頁面上不易辨識；文字與提示字離欄位左緣約 11 pt。",
  expect="Each field has the Design's rounded light-grey border, and its text starts 16 pt from the edge.",
  expect_zh="輸入欄應如 Design 有淺灰色圓角框線，文字離左緣 16 pt。",
  link=("1423:38873", "Send Feedback"),
  qa="Findings 155 and 163: one field style. Outline (163) builder and reviewer bug; inset (155) builder ok (the box measured is the whole field), reviewer bug (5 pt closer in every field); your decision bug.")

entry(slug="feedback_attach_size", title="「Attach Screenshots (Images)」 is 14 sp, smaller than the other section labels",
  sd="Send Feedback 「Attach Screenshots (Images)」 is 14 sp, not 16 pt",
  findings=[156], report="1423:38873 size:1423:38889",
  images=[("1423:38873", "size:1423:38889", "")],
  steps=feedback() + ["Check 「Attach Screenshots (Images)」"],
  result="「Attach Screenshots (Images)」 is about 14 sp.",
  result_zh="「Attach Screenshots (Images)」約 14 sp。",
  expect="The heading is 16 pt like the other section labels, as the Design sets it.",
  expect_zh="標題應如 Design 為 16 pt，與其他段落標籤相同。",
  link=("1423:38873", "Send Feedback"),
  qa="Finding 156: builder and reviewer bug.")

entry(slug="feedback_submit", title="「Submit」 is 14 sp and its disabled grey is lighter than drawn",
  sd="Send Feedback 「Submit」 is 14 sp, not 17 pt; disabled grey #8C8C8C",
  findings=[157, 162], report="1423:38873 size:I1423:38894;325:297;315:8365, colour:I1423:38894;325:297;315:8365",
  images=[("1423:38873", "size:I1423:38894;325:297;315:8365,colour:I1423:38894;325:297;315:8365", "")],
  steps=feedback() + ["Check 「Submit」 before filling in the form"],
  result="The disabled 「Submit」 label is about 14 sp and light grey (#8C8C8C), so the disabled button looks closer to enabled.",
  result_zh="停用中的「Submit」約 14 sp、淺灰色（#8C8C8C），看起來接近可用狀態。",
  expect="「Submit」 is 17 pt Semibold (Roboto Medium 500 on Android); disabled, its text is the Design's #59616E.",
  expect_zh="「Submit」應如 Design 為 17 pt Semibold（Android Medium 500），停用時文字為 #59616E。",
  link=("1423:38873", "Send Feedback"),
  qa="Findings 157 (size; builder and reviewer bug) and 162 (colour; builder ok, reviewer bug; your decision bug): one button label.")

entry(slug="feedback_bold", title="Send Feedback's title and tabs are Bold, not Medium",
  sd="Send Feedback title and tabs are Bold (700), not Medium (500)",
  findings=[158, 159, 160, 161], report="1423:38873 weight:I1423:38899;716:3002, weight:I1423:38901;5555:5303, weight:I1423:38902;5555:5300, weight:I1423:38903;5555:5303",
  images=[("1423:38873", "weight:I1423:38899;716:3002,weight:I1423:38901;5555:5303,weight:I1423:38902;5555:5300,weight:I1423:38903;5555:5303", "")],
  steps=feedback() + ["Check the page title and the General, AI Issues and Order Problems tabs"],
  result="「Send Feedback」, 「General」, 「AI Issues」 and 「Order Problems」 are Bold (700).",
  result_zh="「Send Feedback」、「General」、「AI Issues」、「Order Problems」為粗體（700）。",
  expect="They are Semibold, Roboto Medium (500) on Android, as the Design sets them.",
  expect_zh="應如 Design 為 Semibold（Android Medium 500）。",
  link=("1423:38873", "Send Feedback"),
  qa="Findings 158–161: builder and reviewer bug.")

entry(slug="my_credits_weight", title="「My Credits」 on the Credit page is Medium, not Regular",
  sd="Credit page 「My Credits」 is Medium (500), not Regular (400)",
  findings=[140], report="1427:45337 weight:1427:45344",
  images=[("1427:45337", "weight:1427:45344", "")],
  steps=START + ["Tap the credit pill at the top right of the Reel Creator home page", "Tap Back on 「Use credits to enjoy AI features」 if it opens", "Check 「My Credits」"],
  result="「My Credits」 is Medium (500).",
  result_zh="「My Credits」為 Medium（500）。",
  expect="「My Credits」 is Regular (400), as the Design sets it.",
  expect_zh="「My Credits」應如 Design 為 Regular（400）。",
  link=("1427:45337", "Credit page"),
  qa="Finding 140: builder and reviewer bug. Reached from the Reel Creator home page's credit pill (the Design's arrow comes from Preview with too few credits; the account had enough).")

entry(slug="demo_video_size", title="The 「What is Reel Creator?」 sheet's demo video is smaller and the sheet starts lower",
  sd="「What is Reel Creator?」 demo video is 283 pt wide, not 311 pt",
  findings=[172], report="1424:36876 visual:1",
  images=[("1424:36876", "visual:1", "", "visual:1=133,1189,816,1088")],
  steps=tpl("Snap & Sway") + ["Tap 「?」 at the top right of the template preview", "Check the demo video in 「What is Reel Creator?」"],
  result="The demo video is about 283 × 378 pt (Design 311 × 415) with wider side margins, and the sheet starts about 90 pt lower.",
  result_zh="示範影片約 283 × 378 pt（Design 311 × 415），左右邊距較寬，面板起點低約 90 pt。",
  expect="The video is 311 × 415 pt and the sheet starts where the Design draws it.",
  expect_zh="影片應如 Design 為 311 × 415 pt，面板位置相同。",
  link=("1424:36876", "Demo (opened from ?)"),
  related="DRA262611P0410 (Cinematic Reel Creator tutorial video margins, older Design)",
  qa="Finding 172: builder and reviewer bug (the video's content is sample). Related, not a duplicate: DRA262611P0410 (Cinematic Reel tutorial video 24 pt margins, the older Design's 32 pt; there the video was too wide).")

# Same-OS open tickets on 17.0.0 (TR261204-0027, filed 2026-12-07) found by the dedupe: these entries are left off
# (kept in dedupe.txt). The old numbers are remapped in every cross-reference.
DROP = {"no_tray_at_zero": ("DRA262612P0083", "Same OS, open on 17.0.0 (TR261204-0027): 「Add Media has no panel or counter until a file is picked」 — the same defect."),
        "clips_selected": ("DRA262612P0090", "Same OS, open on 17.0.0 (TR261204-0027): 「Add Media panel reads 『N clips selected』」 — the same defect."),
        "demo_video_size": ("DRA262611P0410", "Same OS, open (Assigned, Verify Fail 2026-12-02): the same sheet's video width; it expects 32 pt margins (311 pt wide) as today's Design does. The app now draws it 283 pt wide. Left off by the user's decision at filing (2026-12-07, 「那就不發」)."),
        "launcher_name": ("DRA262612P0081", "Same OS, open on 17.0.0 (TR261204-0027, owner PM, RD comment 「CMS issue」): the Launcher / AI Magic name — the same defect.")}
OLDNUM = {e["slug"]: i for i, e in enumerate(E, 1)}
DROPPED = [e for e in E if e["slug"] in DROP]
E[:] = [e for e in E if e["slug"] not in DROP]
NEWNUM = {OLDNUM[e["slug"]]: i for i, e in enumerate(E, 1)}
def renum(t): return re.sub(r"ISS-RC-(\d\d)", lambda m: f"ISS-RC-{NEWNUM[int(m.group(1))]:02d}", t)
for e in E: e["qa"] = renum(e["qa"])

def _item(e, k):
    r = [x.strip() for x in e["report"].split(",")]
    return r[k] if len(r) == len(e["findings"]) else r[0]
LEFT_OFF = [(n, f"{_item(e, k)} ({e['title']})", DROP[e["slug"]][0], DROP[e["slug"]][1] + " Kept in `dedupe.txt` only (overlay, *Dedupe per OS*).")
            for e in DROPPED for k, n in enumerate(e["findings"])]
LEFT_OFF += [(148, "1427:46048 missing:1427:46058 (Share to has no 「Shorts」; also 1449:11587, 1423:38807)", "DRA262611P0422",
             "Same OS, open (Assigned): 「Share to」 has no Shorts button although YouTube is installed (Cinematic Reel Creator result page, 16.9.0). The same share row on the same result page; kept in `dedupe.txt` only (overlay rule 7).")]


def rel(p): return os.path.relpath(p, ROOT).replace("\\", "/")

def make_sheets():
    for i, e in enumerate(E, 1):
        d = os.path.join(IMGROOT, f"{i:02d}_ISS-RC-{i:02d}"); os.makedirs(d, exist_ok=True)
        e["files"] = []
        for img in e["images"]:
            scr, items, suf = img[:3]; box = img[3] if len(img) > 3 else None
            name = f"{VER}_rc{i:02d}_{e['slug']}{'_' + suf if suf else ''}"
            png = os.path.join(d, name + ".png")
            r = subprocess.run(["node", "scripts/design.ts", "pdr/reel-creator", "android", "sheet", "2026-12-07-design",
                                "--screen", scr, "--items", items, "--out", png] + (["--app-box", box] if box and box != "RAW" else []), cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
            if r.returncode or not os.path.exists(png):
                sys.exit(f"sheet failed for {i} {scr}: {r.stdout}\n{r.stderr}")
            if r.stderr.strip(): print(f"  {i:02d} {scr}: {r.stderr.strip()}")
            if box == "RAW":
                # the item's id holds 「;」, which --app-box cannot take: the projected app box lands on the wrong tile,
                # so the app half is replaced by the plain screenshot and boxes.json marks the refused tile
                sh = Image.open(png).convert("RGB"); raw = Image.open(os.path.join(ROOT, "library/pdr/reel-creator/android/runs/2026-12-07-design/screenshots/design", scr.replace(":", "-") + ".png")).convert("RGB")
                w = (sh.width - 20) // 2; raw = raw.resize((w, round(raw.height * w / raw.width)))
                sh.paste((0, 0, 0), (sh.width - w, 0, sh.width, sh.height)); sh.paste(raw, (sh.width - w, 0)); sh.save(png)
            jpg = os.path.join(d, name + ".jpg")
            Image.open(png).convert("RGB").save(jpg, quality=90); os.remove(png)
            e["files"].append(name + ".jpg")

def files_of(i, e):
    d = os.path.join(IMGROOT, f"{i:02d}_ISS-RC-{i:02d}")
    return sorted(f for f in os.listdir(d) if f.endswith(".jpg"))

def write():
    out = []
    n_find = sum(len(e["findings"]) for e in E)
    out += [f"# Reel Creator (Android) — eBug drafts, design check, PDR-A {VER} build {BUILD}", "",
      f"**Source:** pdr-spec-agent-v2 design check run `library/pdr/reel-creator/android/runs/2026-12-07-design/` (`design/ebug-findings.md`, `design/findings.json`), captured 2026-12-07 14:30 → 16:09 (UTC+8) on Google Pixel 10 / Android 16 (adb 58221FDCR003BJ), build {VER} ({BUILD}) re-signed debuggable copy (only android:debuggable added), Stage server, signed in qaapp.pdra@gmail.com (Free). Each image is the run's comparison sheet made by `design.ts … sheet` with only that entry's items boxed: Figma on the left (green), the app on the right (red).", "",
      f"**Status:** reviewed 2026-12-07 (`decisions.md`): file on TR261204-0027 as ALLENCW_CHEN over the API, source tag [AIAgent]; ISS-RC-12 is [AIAgent][UX] with owner RD (user); the demo-video entry is left off for DRA262611P0410 (user).", "",
      "Rules: figma `conformance-review.md` §5, spec-agent-v2 `ebugs.md` and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and a boxed image on every entry, no video). The Design guideline (Reel Creator, node 1423:37776) is the spec; each Spec Link is the finding's Figma frame. Design-check findings are `[AIAgent][UI]`, owner RD; none needs PM (every expectation is the Design's own drawing or text). None is failure-related (layout, text and missing elements), so no log excerpt is attached. Stage has no 2-10 Photos range template: Snap & Sway (fixed 6 Photos) and Outfit Recap (fixed 4 Photos) stand in for it, and Memory Map / Show Time for the Photos & Videos frames, as the run did.", "",
      f"**What is drafted:** {len(E)} entries from the user's 172 ticked findings (all 342 items decided bug + eBug, 2026-12-07): repeated problems are one entry naming every screen, and one style's size, weight and offsets are one entry. Left off as same-OS open tickets: findings 6, 26 (DRA262612P0083), 13 (DRA262612P0090), 143 (DRA262612P0081) and 148 (DRA262611P0422); the 168 Retry note matches DRA262612P0093.", "",
      "Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.", "", "---", ""]
    for i, e in enumerate(E, 1):
        iss = f"ISS-RC-{i:02d}"; e["iss"] = iss
        files = files_of(i, e)
        steps = "\n".join(f"{k}. {s}" for k, s in enumerate(e["steps"], 1))
        cites = "\n".join("{" + f + "}" for f in files)
        spec = ("\n" + e["spec"]) if e.get("spec") else ""
        notes = "\n".join([DEVICE] + (["Related: " + "; ".join(e["extra_note"])] if e.get("extra_note") else []) + (["Related: " + e["related"]] if e.get("related") else []))
        scr, label = e["link"]
        out += [f"## {i}. {iss} — {e['title']}  ·  Class: {e.get('cls', 'UI')}  ·  Severity: S3  ·  Owner: RD", "",
          f"**Report step:** design check {e['report']}  ·  **Reproduce:** 1/1  ·  **Verified on:** {VER}.{BUILD}", "",
          f"> **QA note — not pasted into eBug.** {e['qa']}" + (" " + e["cls_why"] if e.get("cls_why") else ""), "",
          "**Short Description:**", "", "```", f"PDR-A {VER} - [AIAgent][{e.get('cls', 'UI')}] Reel Creator: {e['sd']}", "```", "",
          "**Description:**", "", "```", "Repro Steps:", steps, "", "Result:", e["result"], "摘要：" + e["result_zh"], cites, "",
          "Expect Result:", e["expect"], "摘要：" + e["expect_zh"] + spec, "", "Note:", notes,
          f"Spec Link: Reel Creator Design spec, Reel Creator board ({label}) -", FIG + scr.replace(":", "-"), "<Claude Reviewed>", "```", "",
          f"**Images:** `{os.path.basename(IMGROOT)}/{i:02d}_{iss}/`", "", "---", ""]
    out += ["## Not raised (for the record)", "", "| Finding | Screen | Why not raised |", "|---|---|---|"]
    for n, what, code, why in LEFT_OFF:
        out.append(f"| {n}. {what} | {what.split()[0]} | {code}: {why} |")
    out += ["| 168 (builder's note only) | 1423:38741 | A 「Retry」 button for about 5 s while the photos were still uploading, seen during the S1 capture run: the same as the open DRA262612P0093 (Retry shows for about 1 s, same OS, 17.0.0), so not raised; it also has no screenshot or log line. The finding's reviewer reading (thumbnail and text column) is in "+ renum('ISS-RC-19') +". |", "",
      "## Reconciliation against the report", "", f"Source: `design/ebug-findings.md` of run 2026-12-07-design, 172 ticked findings.", "",
      "| Step | Count |", "|---|---|", "| Ticked findings | 172 |",
      f"| Merged into {len(E)} entries (one problem or one style each) | {n_find} findings |",
      f"| Left off: same-OS open tickets (DRA262612P0083, DRA262612P0090, DRA262612P0081, DRA262611P0422, DRA262611P0410) | {len(LEFT_OFF)} |", f"| Entries drafted | **{len(E)}** |", "",
      "| Finding | Entry |", "|---|---|"]
    rows = {}
    for e in E:
        for n in e["findings"]: rows[n] = f"{E.index(e)+1} — {e['iss']}"
    for n, what, code, why in LEFT_OFF: rows[n] = f"not raised ({code})"
    missing = [n for n in range(1, 173) if n not in rows]
    if missing: sys.exit(f"findings not reconciled: {missing}")
    dup = [n for e in E for n in e["findings"] if sum(n in x["findings"] for x in E) > 1]
    if dup: sys.exit(f"findings in two entries: {sorted(set(dup))}")
    for n in range(1, 173): out.append(f"| {n} | {rows[n]} |")
    open(DRAFTS, "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
    print(f"{rel(DRAFTS)}: {len(E)} entries")

if __name__ == "__main__":
    if "--no-sheets" not in sys.argv: make_sheets()
    write()

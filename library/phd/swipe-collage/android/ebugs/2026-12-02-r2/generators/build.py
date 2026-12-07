#!/usr/bin/env python3
"""Build the Swipe Collage Android eBug draft batch for run 2026-12-02-r2-pixel8a (phase R2, table v5) on
PhotoDirector 20.19.5 (90201950), Google Pixel 8a.

Writes ../20261202_eBug_drafts_Swipe-Collage-R2_20.19.5.md and the sibling _images/ folder (one NN_ISS-ID folder per
entry, red-boxed JPEGs, a logcat excerpt where the entry rests on a charge). Nothing is filed. Every Fail row and
every Blocked (defect) row of results.csv and every observation O-n is mapped (entry, already filed, determined or not
raised); the script stops when one is missing.

    python library/phd/swipe-collage/android/ebugs/2026-12-02-r2/generators/build.py
"""
import csv, os, re, shutil, sys

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(OUT))                      # library/phd/swipe-collage/android
RUN = f"{ROOT}/runs/2026-12-02-r2-pixel8a"
SHOTS = f"{RUN}/screenshots"
LOGS = f"{RUN}/logs"
NAME = "20261202_eBug_drafts_Swipe-Collage-R2_20.19.5"
V, B = "20.19.5", "90201950"
PRE = f"PHD-A {V} - [AIAgent]"
FEAT = "Swipe_Collage"
DEVICE = "Device: Google Pixel 8a / Android 16"
DS_URL = "https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/Swipe_collage?node-id="
PDF = "Swipe Collage PhDM Spec.pdf"


def ds(board, what, node):
    return f"Spec Link: Swipe Collage Design Figma, {board} board ({what}) -\n{DS_URL}{node}"


def pm(board, what):
    return f"Spec Link: {PDF} (PM), {board} board ({what})"


def steps(*s):
    return "\n".join(f"{i}. {x}" for i, x in enumerate(s, 1))


START = ("Launch the APP", "Swipe the Launcher tool grid left", "Tap Collage", "Tap the 「Try Swipe Collage!」 banner")
T3 = START + ("Tap the Year-end Recap 「3 photos · 1 page」 card", "Tap Use Template")
T20 = START + ("Tap the Year-end Recap 「20 photos · 6 pages」 card", "Tap Use Template")
FILL3 = ("Tap the top frame's 「+」", "Tap the 「+」 again", "Tap the album dropdown", "Tap Sample Photos",
         "Select 3 photos", "Tap Next")
FREE = "Account: Free (Debug settings 「Set to subscriber」 OFF, Mine 「Upgrade to Premium!」)."
PREM = "Account: Premium (Debug settings 「Set to subscriber」 ON, Mine 「Hello VIP!」)."
FULL = (0, 0, 1080, 2400)

E = [
 # ---------------------------------------------------------------- RD
 dict(iss="ISS-SWC2-01", cls="Functional", sev=3, owner="RD", rep="5/5", cases=["TC-171"],
      title="The photo picker opened from a frame's 「+」 has no 「Stock」 tab",
      short=f"{PRE} {FEAT}: Photo picker has no 「Stock」 tab, so no stock photo can be added",
      steps=steps(*T3, "Tap the top frame's 「+」", "Tap the 「+」 again", "Check the tabs at the top of the picker"),
      result="The picker's top bar has only the 「All ▾」 album dropdown; there is no 「Photo」 / 「Stock」 tab, so no stock photo can be picked into a frame. 20.19.0 had a Stock tab here.",
      result_zh="從框格「+」開啟的選圖頁只有「All ▾」相簿下拉，沒有「Photo」/「Stock」分頁，無法選用素材庫照片；20.19.0 還有 Stock。",
      expect="The picker shows the 「Photo」 and 「Stock」 tabs, and a stock photo can be imported into a frame like a gallery photo.",
      expect_zh="選圖頁應有「Photo」與「Stock」分頁，素材庫照片可像相簿照片一樣放進框格。",
      notes=["Seen in every picker of the run (3-frame, 1-frame, 20- and 24-slot canvases); the network was up."],
      links=[ds("photo_picker", "tabs Photo / Stock", "23-531")],
      images=[("r2a-tc040-picker.png", "picker_no_stock_tab", [(0, 225, 1080, 360)])],
      why="R-036 / R-214: the Design's picker has Photo / Stock tabs and Stock imports like a gallery photo. 20.19.5 dropped the tab.",
      qa="R-036, R-214 (Design photo_picker 23:531). TC-171 Fail. R1 on 20.19.0 had the Stock tab (Getty / Pexels)."),
 dict(iss="ISS-SWC2-02", cls="Functional", sev=3, owner="RD", rep="1/1", cases=["TC-045"],
      title="The photo picker is not capped at 20: 21 photos can be selected on a canvas with 24 empty frames",
      short=f"{PRE} {FEAT}: Photo picker allows more than 20 photos (21 of 24 selected)",
      steps=steps(*T20, "Tap the top frame on page 1", "Tap Duplicate 4 times", "Tap an empty spot of the page",
                  "Tap a frame's 「+」", "Tap the 「+」 again", "Select 21 photos", "Check the tray count"),
      result="The tray reads 「Select 1 to 24 photos to continue.」 and 「(21/24)」: the limit is the canvas's 24 empty frames and the 21st photo is accepted with no stop.",
      result_zh="選取列顯示「Select 1 to 24 photos to continue.」「(21/24)」，上限是畫布空框數 24，第 21 張照樣能選。",
      expect="The import is capped at 20 photos whatever the number of empty frames.",
      expect_zh="匯入上限應為 20 張，不論空框有幾個。",
      notes=["Related: PHA262026P0074 (closed) fixed the per-page limit; the 20 cap it also asked for is still missing"],
      links=[pm("states-photo-picker", "D2-06: import limit capped at 20 on both platforms")],
      images=[("r2a-tc045-21.png", "tray_21_of_24", [(0, 1880, 1080, 1985)])],
      why="R-038: D2-06 caps the import at 20 on both platforms. P0074 is closed for the per-page part; the cap is still missing, so a new card names it.",
      qa="R-038. TC-045 Fail. Built on a 6-page canvas with 4 duplicated frames (24 empty slots); the limit follows empty slots, so the page count does not change the result."),
 dict(iss="ISS-SWC2-03", cls="UI", sev=3, owner="RD", rep="5/5", cases=["TC-026"],
      title="The Canvas still has a 「‹」 at the top, which the Design does not draw",
      short=f"{PRE}[UI] {FEAT}: Canvas keeps a top 「‹」 beside the new ✕ ↶ ↷ ✓ row",
      steps=steps(*T20, "Check the top left of the Canvas"),
      result="A 「‹」 back button sits at the top left of the Canvas, beside the bottom ✕ ↶ ↷ ✓ row that 20.19.5 added.",
      result_zh="畫布左上角仍有「‹」返回鍵，同時底部已有 ✕ ↶ ↷ ✓。",
      expect="The Canvas has no top bar or 「‹」; ✕ under the tool bar is the way out, as the Design draws it.",
      expect_zh="畫布上方不應有「‹」或頂列，離開用工具列下的 ✕（同 Design）。",
      notes=["Related: PHA262026P0075 (cancelled, 「Behavior changed」: the ✕ ↶ ↷ ✓ row was added); only the 「‹」 is left"],
      links=[ds("canvas_default", "no top bar; ✕ ↶ ↷ ✓ under the tool bar", "69-6711")],
      images=[("r2b-tc026-canvas.png", "canvas_top_back", [(15, 120, 150, 245)])],
      why="R-031 (Design): no top bar. P0075 was cancelled because the bottom row came; the top ‹ it also named is still there.",
      qa="R-031. TC-026 Fail. Year-end Recap 「20 photos · 6 pages」; the rest of the Canvas matches the Design."),
 dict(iss="ISS-SWC2-04", cls="UI", sev=3, owner="RD", rep="5/5", cases=["TC-090", "TC-173", "TC-108", "TC-113"],
      title="The Background and Layers sheets have no ✕ / ✓, while the Sticker, Frame, Text Bubble and Ratio sheets do",
      short=f"{PRE}[UI] {FEAT}: Background and Layers sheets have no ✕ / ✓ like the other sheets",
      steps=steps(*T20, "Tap Background", "Check the bottom of the sheet", "Tap the ⌄", "Tap Layers",
                  "Check the bottom of the list"),
      result="The Background sheet and the Layers list close only by the ⌄ at the top right (or Back) and have no ✕ / ✓ at the bottom; the Canvas's own ✕ ↶ ↷ ✓ row is hidden under them. The Sticker, Frame, Text Bubble and Ratio sheets have ✕ / ✓.",
      result_zh="背景面板與圖層清單只有右上 ⌄（或返回鍵）可關，底部沒有 ✕ / ✓；貼圖、框、對話框、比例面板都有。",
      expect="Background and Layers have ✕ / ✓ at the bottom like the other sheets, as the Design draws them.",
      expect_zh="背景與圖層也應在底部有 ✕ / ✓，與其他面板一致（同 Design）。",
      notes=["Related: PHA262026P0087 (cancelled, 「Behavior changed」: ✓ came to the other sheets); these two still lack it",
             "Layers: a tap on the ⌄ once the list is scrolled does nothing (only Back closes it)"],
      links=[ds("background_panel_solid", "⌄ and ✕ / ✓", "69-6938"), ds("Layers", "⌄ and ✕ / ✓", "73-2199")],
      images=[("r2d-tc090.png", "background_no_x_check", [(0, 1950, 1080, 2275), (930, 1120, 1070, 1240)]),
              ("r2d-tc108.png", "layers_no_x_check", [(0, 1950, 1080, 2275), (930, 1120, 1070, 1240)])],
      why="R-086 / R-206: the Design draws ⌄ and ✕ / ✓ on every sheet. Four of the sheets have them now; Background and Layers do not.",
      qa="R-086, R-206; Q-5 (what ✕ keeps) is ISS-SWC2-19. TC-090 (also 「Custom color」 is a pill, not a colour wheel first; Q-22), TC-173, TC-108, TC-113 Fail."),
 dict(iss="ISS-SWC2-05", cls="Functional", sev=3, owner="RD", rep="3/3", cases=["TC-101", "TC-175", "TC-029"],
      title="Text: Add Layer › Text opens the style sheet, not the editor, and a placed text can never be edited again",
      short=f"{PRE} {FEAT}: A placed text cannot be reopened to change its words",
      steps=steps(*T20, "Tap the round 「+」", "Tap Text", "Check the screen", "Tap the 「Add text」 box",
                  "Tap the ⓧ in the field", "Type Hi", "Tap ✓ above the keyboard", "Tap ✓ on the sheet",
                  "Tap the 「Hi」 text", "Tap the 「Hi」 text again", "Check for a text field or keyboard"),
      result="「Text」 adds an 「Add text」 box and opens the PRESET / FONT / STYLE sheet with no keyboard; the editor opens only on a further tap on the box, and its field holds 「Add text」 as real text (typing appends to it). Once the sheet is closed, a tap, a second tap, a double tap or the tool bar 「Text」 never reopens the editor: the floating bar is Delete / Duplicate / Lock with no edit icon. A text bubble does reopen on a tap.",
      result_zh="點「Text」只加入「Add text」並開樣式面板、沒有鍵盤；再點文字框才進編輯，欄位裡的「Add text」是真文字。關閉面板後，點一下、兩下、雙擊或工具列「Text」都無法再編輯文字，浮動列沒有編輯鍵；對話框則可以。",
      expect="「Text」 opens the text editor with the keyboard and an empty field (「Add text」 as a hint); a placed text has a floating edit icon that reopens the editor.",
      expect_zh="「Text」應直接開文字編輯與鍵盤（「Add text」為提示字）；已放上的文字應有浮動編輯鍵可再編輯。",
      notes=["Related: PHA262026P0078 (closed): typing now works, but only while the creation sheet is open"],
      links=[ds("2_add_text", "text editor with field, ⓧ and keyboard", "54-1487"),
             ds("5_Text_bubble", "floating edit / duplicate / delete", "54-2359")],
      images=[("r2d-tc101-editor.png", "text_opens_style_sheet", [(400, 960, 710, 1120), (0, 1170, 1080, 1430)]),
              ("r2d-tc175-sel.png", "placed_text_no_edit_icon", [(375, 1045, 715, 1175)])],
      why="R-087 / D1-42 and the Design's 2_add_text: Text opens the editor; 5_Text_bubble: the floating bar has an edit icon. P0078 is closed (typing works), but a placed text still cannot be edited.",
      qa="R-087, R-089 (edit icon). TC-101 (editor not opened, pre-filled 「Add text」), TC-175 (no edit icon, no re-edit), TC-029 (content cannot be changed). Text bubbles reopen on a tap."),
 dict(iss="ISS-SWC2-06", cls="Functional", sev=3, owner="RD", rep="2/2",
      cases=["TC-079", "TC-081", "TC-082", "TC-085", "TC-087", "TC-088"],
      title="Locked frames and images: no 「Frame locked」 / 「Image locked」, Delete disabled, and the locked image has no Duplicate",
      short=f"{PRE} {FEAT}: Locked frame and image disable Delete and show no locked label",
      steps=steps(*T20, "Tap the film-strip frame's border", "Tap the floating Lock", "Check the screen",
                  "Tap the floating Delete", "Tap a photo inside a frame", "Tap the photo again", "Tap Lock",
                  "Check the floating icons", "Tap the floating Delete"),
      result="Locking a frame or an image shows no 「Frame locked」 / 「Image locked」. On a locked frame the floating Delete and the tool bar Delete are greyed out and do nothing (Duplicate and Unlock work). On a locked image every tool bar item but Unlock is disabled, Delete included, and the floating icons are Delete (disabled) / Replace (disabled) / Unlock, with no Duplicate.",
      result_zh="鎖定框或圖片都沒有「Frame locked」/「Image locked」。鎖定的框，浮動與工具列的 Delete 都是灰的、按了沒反應；鎖定的圖片除 Unlock 外全部停用（含 Delete），浮動鍵是 Delete（灰）/ Replace（灰）/ Unlock，沒有 Duplicate。",
      expect="Locking shows 「Frame locked」 / 「Image locked」. A locked frame keeps Delete, Duplicate and Unlock working (floating Delete / Duplicate / Unlock); a locked image keeps Unlock and Delete on its tool bar and floating Delete / Duplicate / Unlock.",
      expect_zh="鎖定時應顯示「Frame locked」/「Image locked」；鎖定的框 Delete / Duplicate / Unlock 仍可用；鎖定的圖片工具列保留 Unlock、Delete，浮動鍵為 Delete / Duplicate / Unlock。",
      notes=["Related: PHA262026P0084 (closed) made image Lock work; R1 F-18 (held) had no floating Unlock, now fixed"],
      links=[pm("states-locks", "D1-33: 「Frame locked」; Delete / Duplicate / Unlock stay enabled"),
             pm("states-locks", "D1-34: 「Image locked」; Unlock / Delete stay enabled; floating Delete / Duplicate / Unlock")],
      images=[("r2c-tc079-locked.png", "locked_frame_delete_disabled", [(205, 1055, 550, 1185)]),
              ("r2c-tc085-locked.png", "locked_image_no_duplicate", [(255, 320, 605, 450), (900, 1985, 1080, 2145)])],
      why="R-071 – R-077 (D1-33 / D1-34): the locked label, Delete kept working, and Duplicate on the locked image. 20.19.5 locks but disables Delete and shows no label.",
      qa="R-071 – R-077. TC-079, 081, 082 (frame), 085, 087, 088 (image) Fail. Locked frame: corner handles and rotate / move go away (pass); Duplicate makes a locked copy (pass)."),
 dict(iss="ISS-SWC2-07", cls="Functional", sev=3, owner="RD", rep="2/2", cases=["TC-095"],
      title="The Background eyedropper pin stays at the top of the sheet and cannot pick a photo's colour",
      short=f"{PRE} {FEAT}: Background eyedropper pin cannot be moved to pick a photo's colour",
      steps=steps(*T20, "Tap a frame's 「+」", "Tap the 「+」 again", "Select 5 photos", "Tap Next", "Tap Background",
                  "Tap Custom color", "Tap the eyedropper", "Drag the pin onto a photo", "Tap a photo's blue area"),
      result="The eyedropper's pin appears fixed at the sheet's top edge over the paper; dragging it does not move it, and a tap on a photo picks the pin's own cream colour, not the photo's blue.",
      result_zh="滴管的圖釘固定在面板頂端，拖不動；點照片的藍色區域，取到的是圖釘下的米色，不是照片顏色。",
      expect="The eyedropper's pin follows the finger onto the canvas and picks the colour under it, including a photo's colour.",
      expect_zh="滴管圖釘應跟著手指移到畫布，取得其下的顏色（含照片顏色）。",
      notes=["Related: PHA262026P0088 (closed, verified on 202611231214): the same pin is fixed again on 20.19.5"],
      links=[pm("states-background", "D1-23: the eyedropper picks a colour from the canvas"),
             ds("background_panel_solid", "Custom color picker with eyedropper", "72-1786")],
      images=[("r2d-tc095-drag.png", "eyedropper_pin_fixed", [(470, 1090, 610, 1300)])],
      why="R-084 (D1-23): the eyedropper picks a colour from the canvas. P0088 is closed but the pin is fixed again: a closed ticket whose bug is back.",
      qa="R-084. TC-095 Fail, 2/2 (tap and fingerdrag). O-16: once used, the pin stays drawn over the sheet and the Canvas."),
 dict(iss="ISS-SWC2-08", cls="UI", sev=3, owner="RD", rep="2/2", cases=["TC-118"],
      title="Pages opens with no page selected and no 「Page n / N」, although the Canvas was on a page",
      short=f"{PRE}[UI] {FEAT}: Pages selects no page and shows no 「Page n / N」 on entry",
      steps=steps(*T20, "Tap Pages", "Tap − 3 times", "Tap ✓", "Swipe the Canvas to page 2", "Tap Pages",
                  "Check the page strip and the text above the stepper"),
      result="Pages opens with no page selected (no orange border) and no 「Page 2 / 3」 above the − | + stepper; the text appears only after a page is tapped.",
      result_zh="進入頁面管理時沒有選取任何頁面、也沒有「Page 2 / 3」，要點一頁後才出現。",
      expect="Pages opens with the Canvas's current page selected and 「Page 2 / 3」 shown above the stepper.",
      expect_zh="進入時應選取畫布目前的頁面，並在步進器上方顯示「Page 2 / 3」。",
      notes=["Related: PHA262026P0094 (closed): the stepper and the counter came, but no page is selected on entry"],
      links=[pm("states-pages", "D1-41 / D1-28 / D1-29: selected page, page text, stepper"),
             ds("page", "「Page 5 / 5」 and the − | + stepper", "74-3076")],
      images=[("r2e-tc118-pages.png", "pages_nothing_selected", [(25, 800, 905, 1240), (300, 1895, 780, 2005)])],
      why="R-104 / D1-41: the current page is selected on entry with its page text. P0094's title named 「selects no page on entry」; that part is back.",
      qa="R-103, R-104; Q-9 answered (total pages). TC-118 Fail."),
 dict(iss="ISS-SWC2-09", cls="UI", sev=3, owner="RD", rep="2/2", cases=["TC-120", "TC-121"],
      title="Pages: a tap on a page's ↔ selects the page, and dragging shows no 「Hold ≡ & drag to reorder」",
      short=f"{PRE}[UI] {FEAT}: Pages move button selects on a tap; no reorder hint while dragging",
      steps=steps(*T20, "Tap Pages", "Tap − 3 times", "Tap the third page", "Tap the ↔ under the first page",
                  "Check the selected page", "Long-press the ↔ under the first page", "Drag it to the right",
                  "Check for a hint"),
      result="A plain tap on the ↔ under page 1 selects page 1 (orange border moves, 「Page 3 / 3」 → 「Page 1 / 3」); while a page is dragged it is lifted and tilted, but no 「Hold ≡ & drag to reorder」 appears.",
      result_zh="點一下第 1 頁下的 ↔ 會選取第 1 頁（「Page 3 / 3」變「Page 1 / 3」）；拖曳時頁面會浮起傾斜，但沒有「Hold ≡ & drag to reorder」提示。",
      expect="A tap on ↔ does nothing; while dragging, the page is enlarged and translucent and 「Hold ≡ & drag to reorder」 is shown.",
      expect_zh="點 ↔ 不應有反應；拖曳時頁面放大半透明並顯示「Hold ≡ & drag to reorder」。",
      notes=["Related: PHA262026P0097 (closed, verified for the lifted page); the tap and the hint it also named are unchanged"],
      links=[pm("states-pages", "D1-25: tap does nothing; drag enlarged and translucent, hint"),
             ds("page", "move button", "74-3076")],
      images=[("r2e-tc120-after.png", "move_tap_selects_page", [(135, 885, 445, 1405), (425, 1905, 655, 2005)]),
              ("r2e-tc121-mid2.png", "drag_no_hint", [(90, 1440, 990, 1860)])],
      why="R-107 (D1-25): the move button does nothing on a tap and the drag shows a hint. P0097 was verified for the lifted page only; reviewer may judge the rest accepted.",
      qa="R-107. TC-120, TC-121 Fail. Long-press reorder itself works (TC-129 Pass). P0082's resolution (no swap hint, as the original Collage) may apply to the hint as well: for the reviewer."),
 dict(iss="ISS-SWC2-10", cls="Functional", sev=3, owner="RD", rep="1/2", cases=["TC-159"],
      title="System Back does not close the 「Discard changes?」 dialog (seen once in two segments)",
      short=f"{PRE} {FEAT}: System Back does not close 「Discard changes?」 on the Canvas",
      steps=steps(*T3, *FILL3, "Tap ✕", "Press the system Back key", "Press the system Back key", "Check the dialog"),
      result="With 「Discard changes?」 / 「All your existing changes will be lost.」 open, two presses of system Back left it open; only Keep / Discard closed it (17:20). Later in the run (18:2x) Back did close the same dialog.",
      result_zh="「Discard changes?」開著時按兩次系統返回鍵都沒關（17:20）；只有 Keep / Discard 能關。之後一次（18:2x）返回鍵有關閉。",
      expect="System Back closes the dialog as Keep does and stays on the Canvas with the edits.",
      expect_zh="系統返回鍵應像 Keep 一樣關閉對話框，留在畫布並保留編輯。",
      notes=["Related: PHA262026P0077 (closed, verified on 202611241407)",
             "Team rule R-134 (Q-14): Android system Back equals the screen's own close / cancel"],
      links=[pm("leave-notes", "D1-10: 「Discard changes?」 with Discard / Keep, as Edit Room"),
             ds("canvas_default", "Canvas exit", "69-6711")],
      images=[("r2b-tc159.png", "discard_dialog_after_back", [(105, 1025, 975, 1365)])],
      why="Team rule R-134 (Q-14). P0077 is closed; the dialog ignored Back again once on 20.19.5, so reproduce is 1/2.",
      qa="R-134, Q-14. TC-159 Fail (question in the run: spec silent). TC-158 Pass (Back opens the dialog). R2-d saw Back close it: intermittent, reproduce 1/2."),
 dict(iss="ISS-SWC2-11", cls="UI", sev=3, owner="RD", rep="2/2", cases=["TC-025"],
      title="Free user: the Template Preview of a PRO template shows no 「PRO」 icon",
      short=f"{PRE}[UI] {FEAT}: Template Preview of a PRO template shows no 「PRO」 icon",
      steps=steps(*START, "Tap the crowned Year-end Recap 「10 photos · 1 page」 card", "Check the top right of the preview"),
      result="On Free the crowned card opens the Template Preview 「Template」 / 「10 photos · 1 page」 / 「Use Template」 with no PRO icon or crown anywhere (screen and page source). Use Template opens the Canvas, as it should.",
      result_zh="免費帳號點有皇冠的範本卡，範本預覽沒有任何 PRO 圖示或皇冠；Use Template 可正常進畫布。",
      expect="A CMS-PRO template's preview shows a 「PRO」 icon at the top right; the template can still be used.",
      expect_zh="PRO 範本的預覽右上角應顯示「PRO」圖示，仍可使用。",
      notes=[FREE, "Related: PHA262026P0103 (closed): the preview is now reachable on Free"],
      links=[pm("states-template-preview", "D3-02 / D3-04: PRO icon at the top right; free user can use it, IAP at export")],
      images=[("r2g-tc025-preview.png", "preview_no_pro_icon", [(800, 135, 1065, 295)])],
      why="R-026 (D3-02): a PRO template shows a PRO icon on its preview. The card has the crown; the preview has nothing.",
      qa="R-026. TC-025 Fail. R1's IAP at the card (P0103) is fixed."),
 dict(iss="ISS-SWC2-12", cls="UI", sev=3, owner="RD", rep="1/1", cases=["TC-149"],
      title="Free user exporting a PRO template gets the IAP page without 「Paid style applied」",
      short=f"{PRE}[UI] {FEAT}: Export with a PRO template shows the IAP without 「Paid style applied」",
      steps=steps(*START, "Tap the crowned Year-end Recap 「10 photos · 1 page」 card", "Tap Use Template", "Tap ✓",
                  "Check the page"),
      result="✓ opens 「PhotoDirector Premium」 at once, before anything is saved, but nowhere on it is 「Paid style applied」.",
      result_zh="按 ✓ 直接開「PhotoDirector Premium」（尚未儲存），但頁面上沒有「Paid style applied」。",
      expect="The IAP page for an export with PRO content says 「Paid style applied」.",
      expect_zh="用了 PRO 內容匯出時的 IAP 頁應顯示「Paid style applied」。",
      notes=[FREE, "IAP layout: the Design's B (Yearly / Monthly, 「Start 7-Day Free Trial」), Q-21"],
      links=[pm("states-save-page / states-template-preview", "D3-04: Free user with PRO content gets the IAP (「Paid style applied」) on Export")],
      images=[("r2g-tc149-iap.png", "iap_no_paid_style_text", [(0, 110, 1080, 240)])],
      why="R-128 (D3-04) names the message 「Paid style applied」 on this IAP. The IAP comes at the right time but without it.",
      qa="R-128. TC-149 Fail. Nothing saved before the IAP (MediaStore unchanged)."),
 dict(iss="ISS-SWC2-13", cls="Functional", sev=2, owner="RD", rep="2/2", cases=["TC-105", "TC-093", "TC-150", "TC-151"],
      title="Free user: tapping a PRO frame or PRO texture opens the IAP page instead of applying it",
      short=f"{PRE} {FEAT}: Free user cannot apply a PRO frame or texture: the tap opens the IAP",
      steps=steps(*T3, "Tap the round 「+」", "Tap Frame", "Tap a crowned frame", "Check the page", "Tap ✕",
                  "Tap Background", "Tap TEXTURE", "Tap a crowned texture", "Check the page"),
      result="Tapping a crowned frame (Add Layer › Frame) or a crowned texture (Background › TEXTURE) opens 「PhotoDirector Premium」 at once; ✕ returns with nothing added or applied. So a Free user cannot try PRO frames or textures, and the export IAP for PRO content (TC-150, TC-151) can never be reached.",
      result_zh="免費帳號點有皇冠的框（Add Layer › Frame）或材質（Background › TEXTURE）會直接開 IAP，關掉後什麼都沒加上，因此也無法走到「含 PRO 內容匯出才跳 IAP」的流程。",
      expect="A Free user can add a PRO frame and apply a PRO texture on the Canvas; the IAP page comes only at export.",
      expect_zh="免費帳號應可在畫布上使用 PRO 框與材質，匯出時才跳 IAP。",
      notes=[FREE, "Related: PHA262026P0104 (closed): the crowns now show, the gate moved to the tap",
             "Blocked by this: TC-150 (export with a PRO frame), TC-151 (export with a PRO texture)"],
      links=[pm("states-save-page / states-template-preview", "D3-04: PRO content (template, frame or texture) gates at Export"),
             ds("background_panel_texture", "crown on texture tiles", "72-1505")],
      images=[("r2g-tc105-frames.png", "crowned_frame_tapped", [(540, 1230, 795, 1475)]),
              ("r2g-tc093-applied.png", "texture_tap_opens_iap", [(0, 110, 1080, 240)])],
      why="R-128 / R-026: PRO content can be used by a Free user and gates at Export (as PRO templates now do). Frames and textures gate at the tap instead.",
      qa="R-128, R-093, R-105. TC-105 and TC-093 Fail 2/2; TC-150 and TC-151 Blocked upstream. No NEW tags shown (CMS marks none, as P0104's verify noted)."),
 dict(iss="ISS-SWC2-14", cls="Functional", sev=2, owner="RD", rep="2/2", cases=["TC-036", "TC-037"],
      title="Restore after a kill brings back the state from when the app last left the foreground; later edits are lost",
      short=f"{PRE} {FEAT}: After a kill, Continue editing restores an older state; recent edits are lost",
      steps=steps(*T3, "Tap Background", "Tap a blue swatch", "Tap the ⌄", "Press the Home key", "Tap the APP icon",
                  "Tap the top frame's 「+」", "Tap the 「+」 again", "Select 3 photos", "Tap Next",
                  "Run 「adb shell am force-stop com.cyberlink.photodirector」", "Launch the APP",
                  "Tap Swipe Collage on the Launcher", "Tap Continue", "Check the Canvas"),
      result="「Do you want to continue editing?」 appears only on entering Swipe Collage, and Continue restores the canvas as it was at the Home key (blue background, empty frames): the 3 photos placed afterwards are gone. With no Home before the kill (edits only in the foreground), no dialog appears at all and everything is lost.",
      result_zh="強制關閉後，進入 Swipe Collage 才出現「Do you want to continue editing?」，Continue 只還原到按 Home 當時的狀態（藍底、空框），之後放的 3 張照片不見；若中途沒切到背景，則完全沒有對話框、編輯全失。",
      expect="After the app is killed during editing, 「Continue editing?」 appears and Continue restores the latest edits of the project (pages, photos, background).",
      expect_zh="編輯中 App 被關掉後，應出現「Continue editing?」，Continue 還原最新的編輯（頁面、照片、背景）。",
      notes=["Related: PHA262026P0106 (closed, verified on 202611232103 with a kill after leaving the app)",
             "Dialog copy: 「Do you want to continue editing?」 / 「You have an unsaved image from a previous edit.」 Cancel / Continue (Edit Room's); Q-16: shown on entering Swipe Collage"],
      links=[pm("leave-notes", "D1-10: 「Continue editing?」 after a kill restores the project")],
      images=[("r2h-tc036b-edited.png", "edits_before_kill", []),
              ("r2h-tc037-continue.png", "restored_older_state", [(345, 495, 745, 1565)])],
      why="R-034: continuing restores the project. The draft is saved only when the app leaves the foreground, so a crash or kill while editing loses everything since. P0106 was verified with a kill after Home.",
      qa="R-034. TC-036 (attempt 1 at 20:00: foreground force-stop, no dialog anywhere; attempt 2 at 20:15: dialog on Swipe Collage entry), TC-037 (20:15 Continue → the 20:01 Home state; a second check with Home at 20:17 restored exactly that state). TC-038 Cancel Pass. Undo history is not kept after restore."),
 dict(iss="ISS-SWC2-15", cls="Functional", sev=3, owner="RD", rep="1/1", cases=["TC-039"],
      title="After an Edit Room edit is killed, the older Swipe Collage canvas is still offered on the next Swipe Collage entry",
      short=f"{PRE} {FEAT}: Both the Edit Room edit and an older Swipe Collage edit are offered for restore",
      steps=steps(*T3, "Tap Background", "Tap a blue swatch", "Tap the ⌄", "Press the Home key", "Tap the APP icon",
                  "Tap Edit", "Tap a photo", "Tap Crop", "Tap Flip Horizontally", "Tap ✓",
                  "Run 「adb shell am force-stop com.cyberlink.photodirector」", "Launch the APP", "Tap Cancel",
                  "Swipe the Launcher tool grid left", "Tap Collage", "Tap the 「Try Swipe Collage!」 banner",
                  "Tap Continue"),
      result="At launch the Edit Room's 「Do you want to continue editing?」 is offered (latest edit). After Cancel, entering Swipe Collage offers the same dialog again and Continue restores the older Swipe Collage canvas (blue background).",
      result_zh="重開 App 先詢問 Edit Room 的編輯（最新）；取消後進入 Swipe Collage 又跳同樣的對話框，Continue 還原了較舊的拼貼畫布。",
      expect="Only the latest editing record (the Edit Room edit) is offered; the older Swipe Collage record is not offered afterwards.",
      expect_zh="只應還原最新的一筆（Edit Room 的編輯），之後不應再詢問較舊的拼貼。",
      notes=["Related: ISS-SWC2-14 (the restore snapshot)"],
      links=[pm("leave-notes", "D1-18: only the latest editing record is restored (one task at a time)")],
      images=[("r2h-tc039-relaunch.png", "edit_room_restore_at_launch", [(105, 1315, 975, 1665)]),
              ("r2h-o27-continue.png", "older_collage_restored", [(75, 265, 1005, 1895)])],
      why="R-035 (D1-18): one task at a time, only the latest record is restored. Both records were offered, one after the other.",
      qa="R-035 (hidden clause, TC-039). TC-039 Fail. O-27: four tile entries under a per-app language showed no dialog (WindowLeaked in askResumeDraft when the activity was recreated)."),
 # ---------------------------------------------------------------- PM
 dict(iss="ISS-SWC2-16", cls="UX", sev=3, owner="PM", rep="5/5", cases=["TC-004"],
      title="PM decision: Swipe Collage has a Launcher tile and a Launcher hero banner, which the spec rules out",
      short=f"{PRE}[UX] {FEAT}: Launcher tile and hero banner open it; the spec has no Launcher entry",
      steps=steps("Launch the APP", "Check the Launcher tool grid", "Tap Swipe Collage", "Tap ‹",
                  "Wait for the hero banner 「Swipe Collages」", "Tap the hero banner"),
      result="The Launcher has a 「Swipe Collage」 tile with a 「NEW」 tag on page 1 of the tool grid and a rotating hero banner 「Swipe Collages ›」 (plural); both open the Template Page. 20.19.0 had neither.",
      result_zh="Launcher 第一頁有「Swipe Collage」磚（NEW），也有輪播主橫幅「Swipe Collages ›」（複數），兩者都開範本頁；20.19.0 沒有。",
      expect="Proposal: keep both Launcher entries, name the banner 「Swipe Collage」 (singular, as everywhere else), and add them to the spec's entry list (PM to confirm).",
      expect_zh="提案：保留兩個 Launcher 入口，橫幅改單數「Swipe Collage」，並把它們加入規格的入口清單（請 PM 確認）。",
      notes=["Each new entry gets its own entry pass in the next table (AGENTS 2026-11-26)"],
      links=[pm("entry-banner", "D1-07: the only in-app entry is the Collage banner; no Launcher shortcut")],
      images=[("r2a-tc004-launcher-p1.png", "launcher_swipe_collage_tile", [(535, 1205, 805, 1415)])],
      why="R-001 / D1-07 say the Collage banner is the only entry. The build adds two Launcher entries: likely a product change after the spec, so PM decides.",
      qa="R-001. TC-004 Fail (question). O-4 (plural 「Swipe Collages」) folded in."),
 dict(iss="ISS-SWC2-17", cls="UX", sev=3, owner="PM", rep="2/2", cases=["TC-046", "TC-091"],
      title="PM decision: a template's page backgrounds are locked photo slots: picked photos fill them and they hide the Background colour",
      short=f"{PRE}[UX] {FEAT}: Page backgrounds act as photo slots: photos fill them and hide Background",
      steps=steps(*T20, "Tap a page-1 frame's 「+」", "Tap the 「+」 again", "Select 7 photos", "Tap Next",
                  "Check pages 1 and 2", "Tap Background", "Tap a blue swatch", "Check the pages"),
      result="Of 7 picked photos, 5 fill page 1's frames and 2 become the full-page backgrounds of pages 1 and 2, while page 2's frame keeps its 「+」. The page backgrounds are locked empty photo slots (Layers' bottom rows with a padlock), so a Background swatch changes nothing visible until that slot is unlocked and deleted.",
      result_zh="選 7 張照片時，5 張進第 1 頁框格，另 2 張變成第 1、2 頁的整頁背景，第 2 頁的框還是「+」。各頁背景是鎖定的空照片格，所以背景色看不出變化，要先解鎖刪掉才看得到。",
      expect="Proposal: page backgrounds are not photo slots; picked photos fill frames only, page by page, and a Background swatch or texture replaces the template's page background (PM to confirm).",
      expect_zh="提案：頁面背景不算照片格，選的照片只依序填入框格，背景色或材質直接取代範本頁面背景（請 PM 確認）。",
      notes=["The Template Preview shows sample photos only in the frames, plain page backgrounds"],
      links=[pm("states-canvas", "F2 / F4: every hole is an add-image frame; the limit is the number of empty frames"),
             pm("states-background", "D1-23 / F10: a swatch or texture becomes the page background")],
      images=[("r2a-tc046-pages12.png", "photos_as_page_backgrounds", [("n", 10, 60, 720, 450)]),
              ("r2d-tc091-blue.png", "swatch_hidden_by_slot", [(25, 255, 1080, 1155), (915, 1440, 1055, 1585)])],
      why="The spec does not say a page background is a photo slot; the app treats it as one, which changes both import and Background. Behaviour may be intended, so PM decides.",
      qa="R-037, R-081. TC-046 and TC-091 Fail (question). O-14 (the slot is a separate locked element)."),
 dict(iss="ISS-SWC2-18", cls="UX", sev=3, owner="PM", rep="2/2", cases=["TC-035"],
      title="PM decision (Q-17): ✕ on an unedited Canvas leaves without 「Discard changes?」",
      short=f"{PRE}[UX] {FEAT}: ✕ on an unedited Canvas leaves without asking (Q-17)",
      steps=steps(*T20, "Pinch the Canvas", "Tap ✕", "Check the screen"),
      result="With only zoom and pan done, ✕ returns straight to the Template Preview with no 「Discard changes?」.",
      result_zh="只縮放平移、沒有編輯時，按 ✕ 直接回範本預覽，不會詢問「Discard changes?」。",
      expect="Proposal: an unedited Canvas leaves without 「Discard changes?」, as the app does now; the dialog shows only after an edit (PM to confirm, Q-17).",
      expect_zh="提案：沒編輯過的畫布按 ✕ 直接離開（維持現況），有編輯才詢問（請 PM 確認，Q-17）。",
      notes=["Q-17: the spec does not say whether an unedited Canvas asks", "Held once by the reviewer in R1 (F-10); filed now so Q-17 is settled"],
      links=[pm("leave-notes", "D1-10: leaving the Canvas shows 「Discard changes?」")],
      images=[("r2b-tc035-x.png", "unedited_exit_no_dialog", [(290, 140, 790, 265)])],
      why="Q-17 is open; a completed run files it. R1 held the same question (F-10).",
      qa="R-033, Q-17. TC-035 Fail (question)."),
 dict(iss="ISS-SWC2-19", cls="UX", sev=3, owner="PM", rep="2/2", cases=["TC-117", "TC-162"],
      title="PM decision (Q-5): ✕ on a sheet discards on Ratio, Sticker and Text Bubble but Background keeps on ⌄ / Back",
      short=f"{PRE}[UX] {FEAT}: Sheet ✕ discards on Ratio, Sticker, Text Bubble; Background keeps (Q-5)",
      steps=steps(*T3, "Tap Ratio", "Tap 16:9", "Tap ✕", "Check the Canvas ratio", "Tap the round 「+」", "Tap Sticker",
                  "Tap a sticker", "Tap ✕", "Check the Canvas"),
      result="Ratio ✕ puts the canvas back to the ratio it had (9:16) after 16:9 was applied; Sticker and Text Bubble ✕ (and system Back) remove what was just added. Background (⌄ or Back) keeps the colour applied.",
      result_zh="比例按 ✕ 會回到原比例（9:16）；貼圖、對話框按 ✕（或返回鍵）會移除剛加的內容；背景用 ⌄ 或返回鍵關閉則保留顏色。",
      expect="Proposal: on every sheet ✓ keeps the change and ✕ (and system Back) discards what the sheet changed, as the Design's ✕ / ✓ pair implies; Background gets the same ✕ / ✓ (ISS-SWC2-04) (PM to confirm, Q-5).",
      expect_zh="提案：所有面板 ✓ 保留、✕（含返回鍵）捨棄該面板的變更（Design 的 ✕ / ✓ 配對），背景面板也一樣加上 ✕ / ✓（請 PM 確認，Q-5）。",
      notes=["Q-5 (TBD-4): the PM proposed that ✕ keeps; the Design now draws ✓ beside ✕"],
      links=[pm("flow-table / tbd", "F10 / TBD-4: a sheet's ✕ closes and keeps the applied changes (proposal)"),
             ds("Ratio", "✕ / ✓", "74-2830")],
      images=[("r2e-tc115-16x9.png", "ratio_16x9_applied", []),
              ("r2e-tc117-after.png", "ratio_x_reverted", [(65, 255, 1015, 1905)])],
      why="Q-5 is open: the PM proposal (✕ keeps) and the Design's ✕ / ✓ pair disagree, and the app does both. PM decides.",
      qa="R-086, R-134, Q-5. TC-117 and TC-162 Fail (question); TC-098 (Background ⌄ keeps) and TC-102 (Text ✕ discards) Pass as recorded."),
 dict(iss="ISS-SWC2-20", cls="Functional", sev=3, owner="PM", rep="2/2", cases=["TC-155", "TC-172"],
      title="PM decision (Q-27): Removal charges 2 credits and Advanced Enhance 6 inside Swipe Collage; D4-01 says no credits",
      short=f"{PRE} {FEAT}: Removal (2) and Advanced Enhance (6) charge credits in Swipe Collage (Q-27)",
      steps=steps(*T3, *FILL3, "Tap the bottom photo", "Tap the photo again", "Tap Removal", "Brush over an object",
                  "Tap Generate", "Tap ✓", "Tap the photo", "Tap AI Enhance", "Tap Advanced", "Check the price"),
      result="In the journey, Gen AI Removal charges 2 credits (1992 → 1990, ObjectRemovalV2) and Advanced Enhance shows 「Enhance」 at 6 and charges 6 (1998 → 1992). Standard Enhance is free. The Design draws Enhance at 5.",
      result_zh="流程中 Gen AI Removal 扣 2 點（1992 → 1990），進階 Enhance 標 6 點並扣 6 點（1998 → 1992）；標準 Enhance 免費。Design 畫的是 5 點。",
      expect="Proposal: Removal and Enhance keep their own rooms' prices inside Swipe Collage (Removal 2, Advanced Enhance 6), and the spec's D4-01 「no credits」 and the Design's 「5」 are updated to say so (PM to confirm, Q-27).",
      expect_zh="提案：在 Swipe Collage 中 Removal、Enhance 沿用各自原本價格（Removal 2、進階 Enhance 6），並更新規格 D4-01「不扣點」與 Design 的「5」（請 PM 確認，Q-27）。",
      notes=[PREM, "Q-27: D4-01 says the feature charges no credits; the Design draws Enhance at 5",
             "Held once by the reviewer in R1 (F-22); filed now so Q-27 is settled"],
      links=[pm("overview", "D4-01: non-generative, no credits charged"),
             ds("Enhance_2", "「Enhance」 at 5 credits", "67-6424")],
      images=[("r2c-tc172-adv.png", "advanced_enhance_6_credits", [(755, 1955, 1035, 2095)]),
              ("r2f-tc155-gen.png", "removal_balance_1990", [(805, 145, 1065, 245)])],
      log=dict(segs=[("R2-c-20261202-180024", "17:53:50", "17:57:50"), ("R2-f-20261202-191728", "19:13:00", "19:17:30")],
               keep=r"getMemberCreditRemain|getCreditHistory",
               head="Credit balance lines around Removal (R2-c 17:54: 2000 → 1998), Advanced Enhance (17:57: 1998 → 1992) and the journey's Removal (R2-f 19:15: 1992 → 1990)."),
      why="Q-27 is open: D4-01 (no credits) and the Design's 5-credit Enhance disagree with each other and with the app. PM decides the price.",
      qa="R-130, R-211, Q-27. TC-155 and TC-172 Fail (question). Credit history: ObjectRemovalV2 −2, PhotoEnhance −6."),
]

# Fail / Blocked(defect) rows not drafted, with where they went
ALREADY = [  # same-OS ticket open or ended with a ruling → dedupe.txt only
 ("TC-114, TC-176", "Ratio offers PM's 7 ratios; no 3:2 / Custom / Original (Q-25)", "PHA262026P0092 (NewCreated, PM)"),
 ("TC-139", "Image Quality ignored: 1080 × 1920 at Efficient and Maximum (Q-8)", "PHA262026P0101 (NewCreated, PM)"),
 ("TC-179", "One-page Save & Share has no 「You might also like」", "PHA262026P0100 (NewCreated, PM; its body names the one-page section)"),
 ("TC-069", "No 「Long press & drag to swap」 hint", "PHA262026P0082 (Close: no hint per RD's resolution, as the original Collage)"),
 ("TC-073, TC-104", "Frame thumbnails carry no photo count (Q-24)", "PHA262026P0083 (Close: the slot layout shows the count per RD's resolution)"),
]
DETERMINED = [  # not a bug: a decision, a ruling or the question settled on the device
 ("TC-012, TC-017", "5 category tabs, 「Year-end Recap」, 37 cards", "KF-004 and R1 reviewer (F-48): the Test Server's template set is temporary"),
 ("TC-056", "No PRO tag on Removal / Enhance on Premium (Q-20)", "Q-20 determined: Free shows the crown (TC-061), Premium hides crowns; the Design draws none (Design first)"),
 ("TC-040", "Picker: tray copy 「Select 1 to 3 photos to continue.」, first tap selects the frame", "Copy held by the reviewer in R1 (F-5); first tap ruled by PHA262026P0160 (Close, as RD's fix describes); no Stock tab is ISS-SWC2-01"),
 ("TC-182", "LINE not installed (Blocked test-data)", "Share targets: PHA262026P0102 (Cancelled, 「Behavior changed」)"),
]
OBS = [
 ("O-1", "Not raised: script text drawn past the 3-photo template's page: PHA262026P0161 (RDResolved)."),
 ("O-2", "Not raised: album dropdown panel ~330 px tall (the shared Collage picker)."),
 ("O-3", "Not raised: 「Tap to expand albums」 bubble clipped at the right edge (the shared Collage picker)."),
 ("O-4", "Folded into ISS-SWC2-16 (plural 「Swipe Collages」)."),
 ("O-5", "Not raised: frame 「+」 needs two taps; PHA262026P0160 closed as RD's fix describes."),
 ("O-6", "Not raised: a moved photo may leave part of its cell empty; the spec states no limit."),
 ("O-7", "Not raised: selection outline far wider than the film-strip frame: PHA262026P0167 (Cancelled)."),
 ("O-8", "Not raised: toast 「Frame Selected」 when Back clears image focus. Minor."),
 ("O-9", "Not raised: Frame thumbnails slow to load (network)."),
 ("O-10", "Not raised: tool note (my captures in /sdcard reached MediaStore; removed)."),
 ("O-11", "Not raised: Removal intro shown every time (「Don't show again」 never ticked)."),
 ("O-12", "Not raised: not reproduced in R2-e."),
 ("O-13", "Not raised: download mark kept on downloaded frames. Minor."),
 ("O-14", "Folded into ISS-SWC2-17 (page-background photo slots)."),
 ("O-15", "Not raised: pinch-out shrinks the pages to a strip. Behaviour note."),
 ("O-16", "Folded into ISS-SWC2-07 (eyedropper pin)."),
 ("O-17", "Not raised: Pages ✕ with no change moves the Canvas page and drops redo; to recheck."),
 ("O-18", "Not raised: tiny ↔ / ••• at 10 pages: PHA262026P0166 (NewCreated)."),
 ("O-19", "Not raised: tool artefact (my uiautomator dump crash)."),
 ("O-20", "Not raised: Save toast and export sizes (information)."),
 ("O-21", "Not raised: tool note (IAP carousel blocks UiAutomator)."),
 ("O-22", "Not raised: Test Server balance changed across pm clear (knowledge inbox)."),
 ("O-23", "Not raised: two upsell dialogs before Free Removal (Removal room, another feature)."),
 ("O-24", "Not raised: every-3-exports IAP is a prompt (Q-15 determined)."),
 ("O-25", "Not raised: tool note (activate clears the task)."),
 ("O-26", "Not raised: hero banner kept German text after a language switch until a relaunch. Minor."),
 ("O-27", "Folded into ISS-SWC2-15 (WindowLeaked on the resume dialog under a per-app language)."),
 ("O-28", "Not raised: white / cream swatches without outline on the light sheet (design check)."),
]

NOISE = re.compile(r"VRI\[|ViewPostIme|setFrameRate|Insets|SurfaceView|BLAST|ViewRootImpl|DecorView|OpenGLRenderer|Choreographer")
SECRET = re.compile(r"Bearer|[Aa]uthorization|[?&](token|sig|signature|X-Amz-[A-Za-z]+|Expires|key)=|purchaseToken|uuid", re.I)


def excerpt(L, dst):
    rx, out = re.compile(L["keep"]), []
    for seg, a, b in L["segs"]:
        seen = set()
        for line in open(f"{LOGS}/{seg}/logcat-live.txt", encoding="utf-8", errors="replace"):
            p = line.split(None, 6)
            if len(p) < 7 or not (a <= p[1][:8] <= b) or NOISE.search(line) or SECRET.search(line) or not rx.search(line):
                continue
            k = re.sub(r"\d+", "#", " ".join(p[4:]))[:120]
            if k in seen and "totalRemain" not in line:
                continue
            seen.add(k)
            out.append(line.rstrip("\n")[:220])
    text = (f"PhotoDirector Android {V} ({B}), Google Pixel 8a / Android 16 — logcat excerpt, Swipe Collage.\n"
            f"{L['head']}\nTimes are the phone's (CST); lines cut at 220 characters.\n\n"
            + ("\n".join(out) if out else "(no matching app line in this window)") + "\n")
    open(dst, "w", encoding="utf-8").write(text)


def boxed(src, dst, boxes):
    im = Image.open(f"{SHOTS}/{src}").convert("RGB")
    d = ImageDraw.Draw(im)
    for box in boxes:
        if box[0] == "n":                       # native pixels of a cropped frame
            x0, y0, x1, y1 = box[1:]
        else:
            sx, sy = im.size[0] / 1080, im.size[1] / 2400
            x0, y0, x1, y1 = (round(v * s) for v, s in zip(box, (sx, sy, sx, sy)))
        x1, y1 = min(x1, im.size[0] - 1), min(y1, im.size[1] - 1)
        for k in range(6):
            d.rectangle([x0 + k, y0 + k, x1 - k, y1 - k], outline=(255, 0, 0))
    if im.size[0] > 750:
        im = im.resize((750, round(im.size[1] * 750 / im.size[0])))
    im.save(dst, "JPEG", quality=85)


def main():
    results = list(csv.DictReader(open(f"{RUN}/results.csv", encoding="utf-8-sig")))
    need = {r["ID"] for r in results if r["Result"] == "Fail" or (r["Result"] == "Blocked" and r["Disposition"] == "defect")}
    mapped = {c for e in E for c in e["cases"]}
    for rows in (ALREADY, DETERMINED):
        for ids, _, _ in rows:
            mapped |= {s.strip() for s in ids.split(",")}
    if need - mapped:
        sys.exit(f"unmapped Fail / Blocked(defect) rows: {sorted(need - mapped)}")
    obs = set(re.findall(r"^- \*\*(O-\d+)\*\*", open(f"{RUN}/observations.md", encoding="utf-8").read(), re.M))
    if obs - {o for o, _ in OBS}:
        sys.exit(f"unmapped observations: {sorted(obs - {o for o, _ in OBS})}")
    tally = {}
    for r in results:
        tally[r["Result"]] = tally.get(r["Result"], 0) + 1
    rd = sum(e["owner"] == "RD" for e in E)
    nfail = sum(r["Result"] == "Fail" for r in results)

    sys.path.insert(0, HERE)
    from short import S, NOTES
    from zh import STEP, ZH
    for n, e in enumerate(E, 1):
        r, rz, x, xz = S[n]
        extra = " ".join(e["notes"])
        e["qa"] = (f"Full observation: {e['result']} Full expectation: {e['expect']} {extra} {e['qa']}"
                   .replace("TBD-", "TBD "))
        e["result"], e["result_zh"], e["expect"], e["expect_zh"] = r, rz, x, xz
        e["notes"] = NOTES.get(n, [])

    imgroot = f"{OUT}/{NAME}_images"
    shutil.rmtree(imgroot, ignore_errors=True)
    md = [f"# Swipe Collage (Android) — eBug drafts, run R2 (table v5), PhotoDirector {V} build {B}\n",
          f"**Source:** spec-agent-v2 run `library/phd/swipe-collage/android/runs/2026-12-02-r2-pixel8a/` — phase R2 of draft "
          f"`drafts/20261202-164000` (table v5, 187 rows), 2026-12-02 on Google Pixel 8a (Android 16) through Appium / "
          f"UiAutomator2, Test Server; Premium through the debug switch for R2-a – R2-f, Free for R2-g and R2-h. Tally: "
          f"{tally.get('Pass', 0)} Pass, {tally.get('Fail', 0)} Fail, {tally.get('Blocked', 0)} Blocked, "
          f"{tally.get('Not run', 0)} Not run.\n",
          "**Status:** nothing filed, uploaded or commented. No TR was named for this build (20.19.5); the review page "
          "offers the newest filed batch's account and TR to confirm. Dedupe: `dedupe.txt` (Android pool only, per OS); "
          "R1's tickets PHA262026P0071 – P0106 and the later P0147 – P0168 were read with their comments.\n",
          "Rules: one action per Repro step, a Spec Link on every entry (URL on its own line; the PM spec is a PDF, cited by "
          "board and spec ID), a red-boxed image on every entry, a logcat excerpt on the credit entry, no video. RD findings "
          "are `[AIAgent]` / `[AIAgent][UI]`; open questions go to PM (`[AIAgent][UX]` for user experience, Functional "
          "otherwise) with a proposal. A closed same-OS ticket whose bug is back is a new card naming it; an open one or a "
          "ruling is listed under *Already filed* / *Determined*.\n",
          f"**What is drafted:** {len(E)} entries (ISS-SWC2-01…{len(E):02d}) from {nfail} Fail and "
          f"{len(need) - nfail} Blocked (defect) rows: {rd} to RD, {len(E) - rd} to PM.\n",
          "Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, "
          "S4 minor · Owner: RD / PM.\n\n---\n"]
    for n, e in enumerate(E, 1):
        folder = f"{imgroot}/{n:02d}_{e['iss']}"
        os.makedirs(folder)
        cites = []
        for src, slug, boxes in e["images"]:
            fn = f"{V}_swc2{n:02d}_{slug}.jpg"
            boxed(src, f"{folder}/{fn}", boxes)
            cites.append(fn)
        if e.get("log"):
            fn = f"{V}_swc2{n:02d}_log.txt"
            excerpt(e["log"], f"{folder}/{fn}")
            cites.append(fn)
        note = [DEVICE] + e["notes"] + e["links"] + ["<Claude Reviewed>"]
        desc = (f"Repro Steps:\n{e['steps']}\n\nResult:\n{e['result']}\n摘要：{e['result_zh']}\n"
                + " ".join("{" + c + "}" for c in cites)
                + f"\n\nExpect Result:\n{e['expect']}\n摘要：{e['expect_zh']}\n\nNote:\n" + "\n".join(note))
        if len(e["short"]) > 140:
            sys.exit(f"{e['iss']} short description {len(e['short'])} chars")
        md.append(f"## {n}. {e['iss']} — {e['title']}  ·  Class: {e['cls']}  ·  Severity: S{e['sev']}  ·  Owner: {e['owner']}\n")
        md.append(f"**Report step:** {', '.join(e['cases'])}  ·  **Reproduce:** {e['rep']}  ·  **Verified on:** {V}.{B}\n")
        md.append(f"> **QA note — not pasted into eBug.** {e['qa']}\n")
        md.append(f"**Short Description:**\n\n```\n{e['short']}\n```\n")
        md.append(f"**Description:**\n\n```\n{desc}\n```\n")
        md.append(f"**Images:** `{NAME}_images/{n:02d}_{e['iss']}/`\n")
        z = ZH[n]
        en_steps = [re.sub(r"^\d+\. ", "", s) for s in e["steps"].split("\n")]
        missing = [s for s in en_steps if s not in STEP]
        if missing:
            sys.exit(f"{e['iss']}: no Chinese for step(s) {missing}")
        zsteps = "\n".join(f"{i}. {STEP[s]}" for i, s in enumerate(en_steps, 1))
        md.append("**中文（閱讀用，不貼入 eBug）：**\n\n"
                  f"> **標題：** {z['title']}\n>\n"
                  f"> **判斷依據：** {z['why']}\n>\n"
                  "> **重現步驟：**\n" + "\n".join(f"> {l}  " for l in zsteps.split("\n")) + "\n>\n"
                  f"> **結果：** {e['result_zh']}\n>\n"
                  f"> **預期結果：** {e['expect_zh']}\n>\n"
                  f"> **QA 註記：** {z['qa']}\n\n---\n")
    md.append("## Already filed (same OS) — dedupe.txt only\n")
    md.append("| Cases | Finding | Ticket |\n|---|---|---|")
    md += [f"| {a} | {b} | {c} |" for a, b, c in ALREADY]
    md.append("\n## Not raised — determined or ruled\n")
    md.append("| Cases | Finding | Why |\n|---|---|---|")
    md += [f"| {a} | {b} | {c} |" for a, b, c in DETERMINED]
    md.append("\n## Observations\n")
    md += [f"- {o}: {t}" for o, t in OBS]
    md.append("\n## Reconciliation against the run\n")
    md.append("| Case | Result | Where |\n|---|---|---|")
    where = {}
    for n, e in enumerate(E, 1):
        for c in e["cases"]:
            where.setdefault(c, []).append(f"F-{n} {e['iss']}")
    for rows, label in ((ALREADY, "already filed"), (DETERMINED, "not raised")):
        for ids, _, t in rows:
            for c in ids.split(","):
                where.setdefault(c.strip(), []).append(f"{label}: {t.split(' (')[0]}")
    for r in results:
        if r["Result"] != "Pass":
            w = "; ".join(where.get(r["ID"], [])) or ("— (Blocked: " + r["Disposition"] + ")")
            md.append(f"| {r['ID']} | {r['Result']} {r['Disposition']} | {w} |")
    md.append(f"\nPass rows ({tally.get('Pass', 0)}) need no entry.\n")
    open(f"{OUT}/{NAME}.md", "w", encoding="utf-8").write("\n".join(md))
    print(f"wrote {NAME}.md with {len(E)} entries ({rd} RD, {len(E) - rd} PM)")


if __name__ == "__main__":
    main()

# Result / Expect wording within check_ebug_format's caps (sentence ≤120, English ≤140, 摘要 ≤60); keyed by slug
T = {
 "add_media_title_style": dict(expect_zh="標題應如 Design 為 18 pt Semibold（Android Medium 500），緊接返回箭頭。"),
 "title_shows_prompt": dict(
   result="The title reads the template's prompt (「Select 6 photos」), not 「Add Media」, and the tray has no prompt line.",
   result_zh="標題顯示範本提示「Select 6 photos」而非「Add Media」，底部區塊沒有提示行。",
   expect="The title reads 「Add Media」; the prompt sits at the top of the bottom tray beside 「Next」, as drawn.",
   expect_zh="標題應為「Add Media」，提示應在底部區塊頂端、「Next」旁，如 Design。"),
 "no_tray_at_zero": dict(
   result="With nothing selected there is no bottom tray, so no count or limits show until the first pick.",
   result_zh="尚未選取時沒有底部區塊，選第一個檔案前看不到計數與上限。",
   expect="The tray shows from the start with a zero count (「0/20 files · Video 00:00 / 01:00」), as drawn.",
   expect_zh="底部區塊應一開始就顯示且計數為 0，如 Design。"),
 "media_type_buttons": dict(
   result="The All, Video and Photo buttons are about 45 pt tall: about 3 pt less space above and 6 pt below.",
   result_zh="All、Video、Photo 按鈕高約 45 pt，上方少約 3 pt、下方少約 6 pt。"),
 "selection_number": dict(
   result="Each picked tile's number is about 25 sp Bold and one digit (「1」), about 5 pt closer to the left edge.",
   expect="The number is 16 pt Semibold (Medium 500 on Android), with two digits (「01」), at the Design's place.",
   expect_zh="序號應如 Design 為 16 pt Semibold（Android Medium 500）、兩位數「01」。"),
 "limit_toast": dict(
   result="「Up to 4 photos for this template.」 shows as a light Android system toast at the bottom, over the tray.",
   result_zh="上限訊息以淺色系統 toast 顯示在畫面底部，蓋住選取區塊。"),
 "unsupported_label": dict(
   expect="A file the template cannot use carries the Design's 「Unsupported File Format」 label in the grid."),
 "preview_delete_target": dict(
   result="Nothing happens: the ✕'s touch area is only about 10 × 8 pt at the icon's corner.",
   result_zh="沒有反應：✕ 的可點範圍只有約 10 × 8 pt。",
   expect="A tap anywhere on the drawn ✕ removes the media (Figma draws a 24 pt button; Android asks 48 dp)."),
 "language_value": dict(
   result="The field reads 「English (United States)」, and the menu lists locale names with regions, wrapping to two lines.",
   result_zh="欄位顯示「English (United States)」，選單列出含地區的名稱並換行。"),
 "your_media_grid": dict(
   result="Thumbnails are about 55 pt (Design 60 pt), so the grid ends about 35 pt short of the right margin.",
   expect="Thumbnails are 60 pt and the 5 columns fill the width; durations have the dark rounded backing."),
 "task_card_column": dict(
   result="The thumbnail is about 88 pt (Design 96) with an 11 pt gap (16), so the text starts 12–15 pt further left.",
   result_zh="縮圖約 88 pt（Design 96），間距約 11 pt（16），文字左移 12–15 pt。"),
 "launcher_name": dict(
   sd="Launcher and AI Magic read 「Cinematic Reel Creator」, not 「Reel Creator」",
   result="The tile and the AI Magic card read 「Cinematic Reel Creator」; the feature's own pages say 「Reel Creator」.",
   result_zh="捷徑與 AI Magic 卡片顯示「Cinematic Reel Creator」，功能頁稱「Reel Creator」"),
 "banner_icon": dict(
   result="The banner shows a small purple-blue gradient icon, not the Reel Creator icon; the text starts 4–5 pt closer.",
   expect="The banner shows the Reel Creator icon at the Design's size, with the message at the Design's inset."),
 "quick_action_width": dict(
   result="The tiles are about 65 pt wide (Design 72 pt), so the labels drift up to 19 pt left.",
   result_zh="快速動作方塊寬約 65 pt（Design 72 pt），文字最多左移約 19 pt。"),
 "feedback_consent": dict(
   sd="Send Feedback consent drops 「us」: 「agree to send your feedback」",
   result_zh="同意文字少了「us」，且在「CyberLink Corp」後多一個句點。",
   expect="The line reads 「By submitting, you agree to send us your feedback, …」, as the Design writes it.",
   expect_zh="應如 Design：「agree to send us your feedback」，不加句點。"),
 "feedback_fields": dict(
   result="The fields have no border, only a dark fill (#141414), and their text starts about 11 pt from the edge."),
 "feedback_submit": dict(
   expect_zh="「Submit」應為 17 pt Semibold，停用時文字為 #59616E。"),
 "feedback_bold": dict(
   result_zh="標題與三個分頁標籤為粗體（700）。"),
}

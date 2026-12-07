# Reel Creator — Opus5.5 templates — requirements (android)
Spec: PDRA-701 Jira description.md, reel-creator-pm-spec.md, Reel Creator - PM Figma 899-2.md, Reel Creator - Design Figma 1423-37776.md (spec set specs/2026-12-04, Figma-only: PM page 899:2 read on figma-pm, Design section 1423:37776 「Reel Creator_26.11（交付板 v4）」 read on figma-design, both 2026-12-04; boards pm-* and ds-*)

Scope (Jira PDRA-701, REQ-001): Opus5.5 templates, photos & videos → video. Add Media opens Photo and Video, its panel counts files and the video total live, greys out what no longer fits, toasts by the limit a tap breaks and masks files it cannot import (PM §3.5, §5; Design 「Add Media」 Photos & Videos, 1117 v4). The renamed Reel Creator journey (entries, Demo page, theme-shelf Home, template preview, preview page, delete, Language, Aspect Ratio, Generate with credits, Recent Task, result page) is covered whole on a photos & videos template, because the two Kanban items (PDRA-700, PDRA-701) may ship separately; its requirements are worded as in the sibling table `pdr/reel-creator-ai-transition` (PDRA-700, analysed first from the same spec state) and adapted where a photos & videos screen differs. Photo-template rules (the 1-photo auto advance, the 「Select {min}–{max} photos ({n}/{max})」 panel, the photo-limit toast at a photo template's maximum, the 1 Photo preview) are PDRA-700: their arrows are NOT TESTABLE here and they are listed under update-plan.md › Not added.

Source order (pass 7): Design first. The Design section is the 「交付板 v4」 (changelog 1116 v3, 1117 v4, 1124), all later than the PM text spec of 2026-10-30 and its board; the Design 1117 note 「Photos & Videos 上限改用 PM 的阻擋模式」 shows the photos & videos limits were revised against the PM spec, so the PM's blocking model (greying + toasts) is common to both and the Design's own wording of the toasts wins. The Jira ticket PDRA-701 (PM, updated 2026-11-17T16:21) restates the 2026-10-30 PM spec; its update date is the day of v4, so the dates cannot show it newer: where it disagrees with the Design the row follows the Design, the Notes say 「check on device」 and an Open question asks the user (analysis.md pass 7). The shared conflicts keep the sibling's rulings and question numbers (Q-1 – Q-23); see *Source conflicts* below.

## Entry points
- R-001 [DS:ds-entry-points; DS:ds-main-flow; PM:pm-entry 1021 update] The Launcher shortcut grid shows 「Reel Creator」 (renamed from Cinematic Reel Creator) with the Reel Creator icon and a 「NEW」 badge.
- R-002 [DS:ds-entry-points 「第一次進入：Demo；之後：首頁」; DS:ds-routing-logic] Tapping 「Reel Creator」 on the Launcher opens the Demo page over the Reel Creator Home the first time Reel Creator is entered, and the Reel Creator Home directly on every later entry (PM 2026-10-30: the Demo at every entry, Q-1).
- R-003 [DS:ds-entry-points 「AI Creation 的 Reel Creator 卡片 → 同 Launcher」; PM:pm-entry] AI Magic tab › 「AI Creation」 shows a 「Reel Creator」 card (renamed); it routes as the Launcher shortcut (first entry Demo, else the Home). UI pass from this entry: TC-086, TC-087, TC-088.
- R-004 [DS:ds-entry-points 「Reel Creator 一排縮圖 → Recent Task」; PM:pm-entry 「改名 Reel Creator」] AI Magic › 「My Artwork」 shows a 「Reel Creator」 row of task thumbnails (renamed, a 「+ N」 card for the rest); tapping it opens Recent Task (Reel Creator).
- R-005 [KB: KP-107 toolbar sheet 「2026/11 Auto Reframe」 Global Toolbar › AI Magic (7/E); Rule 12: entry points] In the editor with nothing selected, Global Toolbar › 「AI Magic」 › Reel Creator (the sheet still names it 「Cinematic Reel Creator」) opens the Reel Creator Home as from the Launcher, bringing nothing in; a generated reel lands only in Recent Task and My Artwork and ‹ returns to the unchanged editor (KP-112). UI pass, Q-21.
- R-006 [KB: KP-107 Photo Toolbar › Effects (7/E); Rule 12: entry points] With a main-track photo selected, Photo Toolbar › 「Effects」 › Reel Creator opens the Reel Creator Home as from the Launcher; the selected photo is not brought in (KP-171); ‹ returns to the editor with the photo still selected. UI pass, Q-21.
- R-007 [KB: KP-107 PIP Photo Toolbar › Effects (7/E); Rule 12: entry points] With an overlay photo selected, PIP Photo Toolbar › 「Effects」 › Reel Creator opens the Reel Creator Home as from the Launcher; the overlay photo is not brought in (KP-171); ‹ returns to the editor with it still selected. UI pass, Q-21.

## Demo page
- R-008 [DS:ds-main-flow Demo page; DS:ds-template-preview Demo（點 ? 開啟）; PM:pm-demo] The Demo page is a panel over the Reel Creator Home (dimmed behind) with ✕ at its top-left, the title 「What is Reel Creator?」, the line 「Pick a template, add your media, and AI turns it into a reel.」 and a full-width demo video.
- R-009 [DS:ds-main-flow 「demo 影片在 app 內自動循環」; PM:pm-demo 「Demo 內文寫在 app 內（非 CMS）」] The demo video plays by itself in a loop; the Demo's text and video are in the app, not from the CMS, so they show offline.
- R-010 [DS:ds-main-flow 「點 ✕ 或空白處關閉 → 首頁」] ✕ closes the first-entry Demo page and shows the Reel Creator Home.
- R-011 [DS:ds-main-flow; DS:ds-routing-logic 「✕ / 點空白關閉」] Tapping the dimmed area outside the panel closes the Demo page and shows the Reel Creator Home, without opening what lies under the tap.
- R-012 [PM:pm-demo 「不顯示 Don't show again」] The Demo page has no 「Don't show again」.
- R-013 [PM:pm-demo; Jira TBD 「Demo 標籤說明文案」] The PM spec adds 「Each template tells you what to add」 and three label rows (「1 photo」 「Bring a single photo to life.」, 「2–10 photos」 「Link several photos with AI transitions.」, 「Photos & videos」 「Mix your photos and clips into one reel.」, proposed copy); the Design 26.11 Demo page draws none of them, so the rows expect none (Q-2).

## Home (theme shelf)
- R-014 [DS:ds-main-flow 首頁 · 主題 shelf (drawn)] The Reel Creator Home's top bar shows ‹, the credit balance pill, 「?」 and the Recent Task (history) icon.
- R-015 [DS:ds-main-flow 「不分 tab，每個主題一排」「卡片 9:16，左右滑動」; PM:pm-home-task] The Home has no tabs; each theme is one row (theme name above it) of 9:16 template cards that scroll sideways.
- R-016 [DS:ds-main-flow 「主題名稱、排序、template 由 CMS 設定」; PM §3.3; Jira TBD] Theme names, their order and the templates of each row are server-configured in the CMS (Q-4).
- R-017 [DS:ds-main-flow 「v1 不做 See all」; PM:pm-home-task] No theme row has 「See all」.
- R-018 [DS:ds-main-flow 「卡片左上不放 input 標籤」; PM §3.3 「卡片：縮圖（template 範例影片）」] Each card shows the template's example video as its picture and no input label, a photos & videos card included (PM 2026-10-30 puts 「Photos & videos」 at the card's top-left, Q-3).
- R-019 [PM:pm-home-task 「主題 shelf 不做載入失敗狀態（發生即為 bug）」] No loading or failure state is designed for the shelf: a shelf that does not load is a bug (offline behaviour, Q-5).
- R-020 [DS:ds-main-flow; DS:ds-routing-logic; PM:pm-home-task 點 template] Tapping a card opens that template's preview, a photos & videos card the photos & videos template preview.
- R-021 [Rule 2: leave and return] ‹ on the Home returns to the screen Reel Creator was opened from; re-entering lands on the Home again.
- R-022 [DS:ds-main-flow drawn top bar; Q-6] The Home's 「?」 opens the Demo page, the history icon opens Recent Task (Reel Creator) and the credit pill opens the credit page (controls drawn with no note: assumption, Q-6).

## Template preview
- R-023 [DS:ds-main-flow Template 預覽 · 首次教學; DS:ds-template-preview 首次教學] The first time a template is tapped on the phone (once per device), the hint 「Swipe up and down to switch templates」 with a hand shows over the preview and fades out after about 3 s; it does not show again.
- R-024 [DS:ds-template-preview 「點擊只關提示，不觸發底下動作」] A tap anywhere while the hint shows only closes the hint; the control under the tap does not act.
- R-025 [DS:ds-main-flow 「直接上下滑：提示消失並切換 template」] Swiping up or down while the hint shows closes it and switches the template.
- R-026 [DS:ds-template-preview 播放中; PM §3.4; PM:pm-template-preview 照片 + 影片 「有聲音」「影片載入前用靜態封面圖擋著」] The template's example video plays full screen with sound on by default; a still cover picture shows until the video has loaded.
- R-027 [DS:ds-template-preview 「上下滑切換同主題 template」; PM §3.4] Swiping up shows the next and swiping down the previous template of the same theme row (what happens past either end: Q-7).
- R-028 [DS:ds-template-preview 暫停] Tapping the video pauses it with a play icon in the middle; tapping again resumes.
- R-029 [DS:ds-template-preview 拖曳時間軸; changelog 1116 「時間軸可拖曳」] The blue line at the bottom is the video timeline: dragging it moves the playback position, the line is thicker while dragged and returns to its normal thickness on release (the frame follows during the drag: allowed lag unstated, Q-7).
- R-030 [DS:ds-main-flow drawn volume icon; Q-6] The volume icon on the template preview mutes and unmutes the sound (no note: assumption, Q-6).
- R-031 [DS:ds-template-preview 三種 template 的 info; PM §3.4; PM:pm-template-preview 「input 標籤顯示在 Use Template 上方」] The bottom shows the template name, its one-line description (CMS), the info row (type icon and label, clock icon and output length) and the blue 「Use」 button (PM: 「Use Template」, Q-3).
- R-032 [DS:ds-template-preview Photos & Videos 「round/ic_image_video「Photos & Videos」＋ 成片長度」「示意 template 名稱：Travel Diary」; PM §5 含影片 → "Photos & videos"] On a photos & videos template the type label reads 「Photos & Videos」 with the photo-and-video icon, followed by the output length (Design sample 「Travel Diary」, 「0:20」; PM 「Photos & videos」, Q-3).
- R-033 [DS:ds-template-preview 說明超過兩行 · 收合; changelog 1124] A description longer than two lines shows two lines cut at the end of line 2 with 「… More」; a description of two lines or less shows no 「More」.
- R-034 [DS:ds-template-preview 說明展開] Tapping 「More」 shows the whole description growing upward, with no 「Hide」; 「Use」 and the label row stay in place and the video keeps playing.
- R-035 [DS:ds-template-preview 「點展開後的說明 → 收回 2 行；點其他地方維持暫停 / 播放」] Tapping the expanded description folds it back to two lines; tapping elsewhere pauses or plays as usual and leaves it expanded.
- R-036 [DS:ds-template-preview 「切換 template 時一律回到收合」] Switching template always shows the description folded.
- R-037 [DS:ds-main-flow 「右上 ? → Demo」; DS:ds-template-preview Demo（點 ? 開啟）] 「?」 at the top-right opens the Demo page (same layout as the first-entry Demo) over the template preview; ✕ or a tap outside closes it back to the template preview.
- R-038 [DS:ds-routing-logic 「Template 類型？」 → 「Add Media · Photos & Videos」; PM §3.4; PM:pm-template-preview] 「Use」 on a photos & videos template opens the photos & videos Add Media.
- R-039 [Rule 2: leave and return] ‹ on the template preview returns to the Home.

## Add Media (photos & videos)
- R-040 [DS:ds-add-media Photos & Videos · 0/20 「類型列 All / Video / Photo」; PM §3.5 「依 template 開 Photo，或 Photo + Video」; Jira 「Add Media 開 Photo + Video」] On a photos & videos template Add Media offers the type row 「All」, 「Video」 and 「Photo」 with 「All」 selected, showing photos and videos together (PM: 「Video」 and 「Photo」 tabs only, Q-25).
- R-041 [DS:ds-add-media 10/20 「縮圖上的影片長度兩位數分鐘（tag 寬度固定）」; 共用規則 「影片時間一律兩位數分鐘」] Every video thumbnail carries its length in two-digit minutes (「00:05」, 「01:30」) in a fixed-width tag; photos carry none.
- R-042 [DS:ds-add-media 類型列; Media Room behaviour] 「Video」 shows only the videos and 「Photo」 only the photos; switching the type keeps every pick and the counter, and a pick made under any type counts.
- R-043 [DS:ds-add-media 「來源 Recents ＋ My Cloud；類型列選在 All 時才出現 stock 來源」; PM §3.5 「保留 Recents + My Cloud；關閉 Getty / iStock 等 stock」] The sources are 「Recents」 and 「My Cloud」 with no stock source; the Design note brings stock sources in when the type row is on 「All」, yet its photos & videos phones (on 「All」) draw only Recents and My Cloud (Q-10).
- R-044 [DS:ds-add-media 「已選縮圖序號沿用 Media Room 行為」] A selected thumbnail gets a frame and its order number (「01」, 「02」 …) as in Media Room, one sequence across photos and videos (PM 2026-10-30: a tick and no number, Q-8).
- R-045 [DS:ds-add-media Photos & Videos · 0/20 「panel 標題「Select photos & videos」」「下方計數：{n}/{上限} files · Video {已選總長} / {上限}（兩位數分鐘，例 00:24 / 05:00）」, 10/20 「panel 即時顯示檔案數與影片總長」; PM §5 Add Media 標題（照片 + 影片）; PM §3.5] The bottom panel reads 「Select photos & videos」 with the counter 「{n}/{N} files · Video {used} / {M}」 under it (Design 「0/20 files · Video 00:00 / 01:00」, PM 「4/50 files · Video 00:24 / 05:00」), times in two-digit minutes; each pick and deselect updates both counts at once, and the panel lists the picks, each with ✕ (a video with its length).
- R-046 [DS:ds-add-media ⚠️ 1 「限制的是「檔案總數（照片＋影片）」還是「影片數」？目前依 PM spec 用檔案總數」; PM §3.5 總檔案數] The file limit {N} counts photos and videos together (Q-20 item 1).
- R-047 [PM §3.5 「上限依 template（最大值：照片 < 50、影片總長 < 300s、總檔案數 < 50）」; PM §4 檔案數上限 「≤ 50」, 影片總長上限 「≤ 300s」; DS:ds-add-media 「數量與長度上限都依 template（CMS）」「示意上限：20 files、影片總長 01:00」] The file limit {N} and the video total {M} are server-configured per template (CMS); the largest a template may set is 50 files and 300 s (05:00) (PM §3.5 writes 「< 50」 / 「< 300s」, §4 「≤ 50」 / 「≤ 300s」, Q-24); the counter, greying and toasts use that template's own {N} and {M}.
- R-048 [DS:ds-add-media 共用規則 「到上限後，放不下的縮圖 disable…（不會讓使用者選超過）」; PM:pm-add-media 「上限依 template」] A pick that brings the files to exactly {N}, or the video total to exactly {M}, is accepted; no pick can take either past its limit (one more file, or a video one second too long, is refused).
- R-049 [DS:ds-add-media 檔案數已滿 「未選的縮圖全部 disable（30% 透明度）」「Next 可點」; PM §3.5 「檔案數滿 → 未選的縮圖全部置灰」] With {N} files picked every unselected thumbnail, photos and videos, is disabled (30% opacity) and 「Next」 stays enabled.
- R-050 [DS:ds-add-media 檔案數已滿 「點 disable 的縮圖 → toast：You can add up to {N} files for this template.」; PM §5 「You can add up to {N} files.」] Tapping a thumbnail that breaks only the file limit selects nothing and shows the toast 「You can add up to {N} files for this template.」 (Design 「You can add up to 20 files for this template.」; PM without 「for this template」, Q-20 item 4).
- R-051 [DS:ds-add-media 影片時間不夠 「只有放不下的影片 disable，照片仍可選」「Next 可點」; PM §3.5 「只差影片時間 → 只有放不下的影片置灰（照片仍可選）」] When the video time left is shorter than a video, only the videos longer than the time left are disabled; photos and the videos that still fit stay selectable and 「Next」 stays enabled.
- R-052 [DS:ds-add-media 影片時間不夠 「點 disable 的影片 → toast：Videos can be up to {M} in total for this template.」; 1117 v4 「toast 時間改兩位數分鐘（01:00）」; PM §5 「Videos can be up to {M} min in total.」] Tapping a video that breaks only the video total selects nothing and shows 「Videos can be up to {M} in total for this template.」 with {M} in two-digit minutes (「Videos can be up to 01:00 in total for this template.」; PM 「{M} min」, Q-20 item 4).
- R-053 [DS:ds-add-media 兩個都撞到 「這次點的素材同時違反檔案數與影片總長」「toast：You've reached the limit of {N} files and {M} of video.」; PM §5 兩個都撞到] Tapping a video that breaks both limits selects nothing and shows 「You've reached the limit of {N} files and {M} of video.」 (「You've reached the limit of 20 files and 01:00 of video.」; PM 「{M} min of video」, Q-20 item 4).
- R-054 [DS:ds-add-media 「toast 一次只跳一個，會自動消失」; PM §3.5 「依「這次點的素材會違反哪些上限」決定文案…一次只跳一個」] The toast is chosen by the limits the tapped item would break (a photo can break only the file limit; a video that still fits the time left only the file limit); only one toast shows at a time and it goes by itself.
- R-055 [DS:ds-add-media 「放不下的縮圖 disable」 (state follows the picks); pass 10b control states] Deselecting restores what fits again: below {N} files every thumbnail is enabled again, and freeing video time re-enables the videos that now fit.
- R-056 [DS:ds-add-media ⚠️ 3 「單支影片就超過總長上限時，算「放不下 → disable」還是歸為 Unsupported？」; PM §3.5 TBD 「影片過長」] A single video longer than {M} on its own cannot be picked; whether it is disabled with the video-total toast or masked 「Unsupported File Format」 is open (Q-20 item 3). Assumption: disabled, the video-total toast on a tap.
- R-057 [DS:ds-add-media ⚠️ 2 「「照片數到上限」toast 用在哪個情境？Photos & Videos template 是否也有照片張數上限」; PM §4 照片最少／最多張數; PM §5 「Up to {N} photos for this template.」] Whether a photos & videos template also has a photo limit below {N} is open (Q-20 item 2). Assumption: none; photos alone stop at {N} files with the file toast and 「Up to {N} photos for this template.」 does not show.
- R-058 [DS:ds-add-media 「不支援的檔案：素材格 status = unsupported，不能選（⚠️ 條件 TBD：影片過短／過長、≥4K）」「含不支援的檔案示意」; PM §3.5, §5 Mask; Jira TBD] A file the app cannot import shows the mask 「Unsupported File Format」 on its thumbnail and cannot be selected (the counts do not change); the conditions are TBD, possibly a video too short, too long or 4K and above (PM 「Unsupported format」, Q-11).
- R-059 [PM §3.5 「沒有相簿權限：沿用現有 flow」; PM §6] Without photo and video access, Add Media uses the app's existing permission flow.
- R-060 [DS:ds-add-media 共用規則 「Next：達到最少數量後可點；未達最少數量時外觀為 disable，但仍可點，點了跳 toast」; PM:pm-add-media 照片 + 影片 「最少 1 個素材」; PM §4 照片 + 影片最少數量 TBD; Jira TBD] Below the template's minimum 「Next」 looks disabled but can be tapped: it shows a toast and stays on Add Media. The minimum of a photos & videos template is TBD (Jira, PM §4); the PM board writes 「最少 1 個素材」, so the rows assume one photo or video; the toast text is not given for photos & videos (Q-19, Q-9).
- R-061 [DS:ds-add-media 10/20 「Next 可點」; PM:pm-add-media thumb_media → 預覽] From the minimum on 「Next」 is enabled and opens the preview page with every picked photo and video.
- R-062 [Q-26; PM §0 「部分 template 可放影片」; PM §4 input 類型 photos & videos] A photos & videos template accepts any mix at or above its minimum: photos only, videos only, or both (spec silent on a one-kind pick: assumption, Q-26).
- R-063 [DS:ds-guideline-links Media Room/Source; Media Room behaviour] Tapping a selected thumbnail, or ✕ on it in the panel, deselects it; the file count drops, and the video total drops by that video's length.
- R-064 [Q-6] ‹ on Add Media returns to the template preview (no note: assumption, Q-6).
- R-065 [DS:ds-add-media drawn camera icon and filter button; Q-6] The camera icon and the filter (slider) button of Add Media open the existing Media Room controls (no note: assumption, Q-6).

## Preview page
- R-066 [DS:ds-preview 「template 縮圖 ＋ 名稱 ＋「類型 · 成片長度」」, Photos & Videos 「Travel Diary」] The preview page shows, under a top bar with ‹, the credit pill, 「?」 and the Recent Task icon, the template's picture, its name and 「type · output length」 (「Photos & Videos」 「0:20」) (PM: a large area playing the example video, Q-16).
- R-067 [DS:ds-preview 「Your media 第一格 ＋ → 開 media picker」 Photos & Videos 「計數 n/20，影片顯示長度」「影片時間借用 Media Import 的 tag 位置（showTag），不是 showDuration」] 「Your media」 shows the counter 「{n}/{N}」 (files) and every picked photo and video after a first ＋ cell; each video shows its length in the tag position (「00:16」).
- R-068 [DS:ds-preview ＋ 格; PM §3.6 switch icon 「保留已選狀態」; PM:pm-preview-delete 「switch icon → Add Media · 照片 + 影片」] The ＋ cell opens the photos & videos Add Media with the current photos and videos still selected and their counts in the panel (PM: a switch icon top-right, the Design: the ＋ cell; selection kept: PM, Design silent; Q-12).
- R-069 [PM §3.6 「沒有 Auto Arrange、不能拖曳排序、縮圖不顯示順序編號」「點縮圖沒有動作」] There is no Auto Arrange and no drag to reorder; the thumbnails carry no order number and tapping one (a video too) does nothing.
- R-070 [DS:ds-preview 「素材順序由 AI 決定，所有素材都會用到」; PM §3.6; PM:pm-preview 「所有選的素材都會用到，不會被捨棄」] The AI decides the order and uses every picked photo and video, dropping none.
- R-071 [PM:pm-preview-delete 「素材列可 X 刪除」; DS:ds-preview 計數] ✕ on a photo or video deletes it and the counter drops; while the count stays at or above the minimum 「Generate」 stays enabled.
- R-072 [DS:ds-preview 刪到低於最少張數（2-10 / Photos & Videos 共用） 「可以刪，跳 toast：At least {N} photos are required.」「計數變紅、Generate disable，補回後恢復」; PM:pm-preview-delete 照片 + 影片 · 剩 1 個素材 「至少保留 1 個素材：剩 1 個時點 X 不刪除，跳 toast」, proposed 「At least 1 photo or video is required.」; PM §2 #13 「Preview (photos & videos) · no media：Add N more、Generate 置灰」] Deleting below the minimum (the last item, with a minimum of one) is allowed: a toast shows, the counter turns red and 「Generate」 is disabled until media is added back. The Design's toast text names photos only; the PM board keeps the last item with 「At least 1 photo or video is required.」 and the PM text spec draws an empty preview with 「Add 1 more」 (Q-13, Q-14).
- R-073 [DS:ds-preview 達到上限（2-10 / Photos & Videos 共用） 「＋ 格 disable（30% 透明度），刪掉任一個後恢復」「點 ＋ 跳 toast，文案同 Add Media 選滿再點」] At {N} files the ＋ cell looks disabled (30% opacity); tapping it shows 「You can add up to {N} files for this template.」; deleting any item restores it.
- R-074 [DS:ds-preview 「＋ → 開 media picker」; DS:ds-add-media 影片時間不夠; Q-28] With the video total full but files below {N}, ＋ is not disabled: it opens Add Media, where photos stay selectable and only the videos that do not fit are disabled (spec silent on the ＋ cell in this state: assumption, Q-28).
- R-075 [DS:ds-preview 「返回 → Add Media，不保留已選素材」] ‹ on the preview page opens Add Media with nothing selected (PM keeps the selection on its switch icon, Q-15).
- R-076 [DS:ds-preview 「設定卡（Language / Aspect Ratio）…依 template（CMS）設定」「Aspect Ratio：可選才出現；不可選就隱藏，使用 template 預設比例」「兩個都沒有 → 整張卡拿掉」; PM §3.6; PM:pm-preview 「Language…只有照片 + 影片 template 可能有，是否提供依 template 設定」] The settings card shows 「Language」 only when the template offers it (Design: the template has text; PM: only photos & videos templates may, per template) and 「Aspect Ratio」 only when the template lets the user choose (else it is hidden and the template's default ratio is used); with neither, the card is removed.
- R-077 [PM:pm-preview-language 「template 不提供 Language：隱藏這一列，使用 template 預設語系」; DS:ds-preview 「Language：template 有文字才出現」] A photos & videos template that offers no Language hides the row and makes its result in the template's default language.
- R-078 [DS:ds-preview Language 展開 「Dropdown/Menu size L，往上開」「超過 6 列捲動，目前語系打勾」「⚠️ 語系清單 TBD」; DS:ds-guideline-links Dropdown; PM:pm-preview-language 「選項為 app 支援的語系；目前語系打勾」] 「Language」 opens a menu upward from the field (not a sheet) with the current language ticked; over six languages it scrolls; a pick closes it and shows the language; a tap outside closes it unchanged (PM: a bottom sheet, Q-16; list TBD, Q-17).
- R-079 [DS:ds-preview Aspect Ratio 展開 「Dropdown/Menu size S：9:16 / 16:9」「2 個選項也用浮出選單，不改用 Sheet」] 「Aspect Ratio」 opens a small menu upward with 「9:16」 and 「16:9」; a pick closes it and shows the ratio; the default follows the template (PM: a segmented switch, Q-16).
- R-080 [PM §3.6 「成片長度依 template 設定，使用者不能調整」] The output length is set by the template; the page has no control to change it.
- R-081 [DS:ds-preview 「⚠️ Generate 價格 TBD（XX）」; PM §3.6] 「Generate」 shows the credit icon and the template's price (TBD, Q-18).
- R-082 [DS:ds-preview 「Language：template 有文字才出現，預設跟隨 app 語系」; PM:pm-preview 「預設跟隨 app UI 語系」] The Language field starts on the app's UI language.
- R-083 [PM:pm-preview 「Language（旁白配音 + 文字）」; DS:ds-preview Aspect Ratio] The Language chosen is the language of the result's narration and text, and the Aspect Ratio chosen is the result's ratio; a template without the Aspect Ratio row makes its default ratio.

## Generate and credits
- R-084 [DS:ds-main-flow 「Generate 後直接進這頁，不跳 toast」「取代原本 loading 頁」; PM §1] 「Generate」 with enough credits opens Recent Task at once with the new task 「Processing...」: no toast and no loading page (the old 3-stage page, 「View later」, 「Create another one」 and 「We'll let you know when it's ready!」 are gone).
- R-085 [DS:ds-preview Generate; Rule: credit numbers binding] The balance drops by exactly the price shown on 「Generate」, once per generation.
- R-086 [DS:ds-alt-exception 預覽頁 · credits 不足 「點 Generate 時檢查 credits」「不夠 → 跳 Credit 頁購買」「沒有免費試用」; PM §3.6] With too few credits 「Generate」 opens the credit page (My Credits, 「Buy More」), offers no free trial and creates no task.
- R-087 [DS:ds-alt-exception Credit 頁 「購買成功 → 回預覽頁」「餘額更新，已選素材與設定保留」] After a successful purchase the preview page is back with the new balance and the picked media and settings kept.
- R-088 [Q-6] Leaving the credit page without buying returns to the preview page with media and settings kept (no note: assumption, Q-6).

## Recent Task
- R-089 [DS:ds-main-flow Recent Task · Processing; PM:pm-home-task] Recent Task (Reel Creator) shows the title 「Reel Creator」, 「Select」 and the notice 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」.
- R-090 [DS:ds-main-flow Recent Task · Processing / 完成; PM:pm-home-task; DS:ds-guideline-links Card/RecentTask] A task card shows the thumbnail, the date, the template name, the length and 「Processing...」 with 「N minutes left ...」, then 「Downloading...」, then 「View」.
- R-091 [DS:ds-main-flow 「完成後卡片出現 View」] 「View」 on a finished card opens its result page.
- R-092 [DS:ds-alt-exception 生成中離開 「生成在雲端進行」「使用者可以離開 Reel Creator 做其他事」] The generation runs in the cloud: leaving Reel Creator, or closing the app, does not stop it and the task is there on return.
- R-093 [DS:ds-main-flow 「失敗 / Retry / View Details 照 Guideline」; PM §3.7 「Retry（網路）」] A network error shows 「Retry」 on the card; 「Retry」 brings back the whole result.
- R-094 [PM §3.7 「View Details（moderation，退點）」; KB: KP-007] A moderation failure shows 「View Details」 and the credits are refunded.
- R-095 [PM §3.7 「雲端保存 1 年」] Tasks are kept in the cloud for one year. — NOT TESTABLE: a one-year retention; the notice text is checked by R-089.
- R-096 [DS:ds-main-flow drawn 「Select」 and home icon; Q-6] 「Select」 enters selection mode on Recent Task and the home icon at its top-right leads back to the Reel Creator Home (no note: assumption, Q-6).

## Completion notice
- R-097 [DS:ds-alt-exception 完成通知 「App 在前景：In-app notify，icon 用 Reel Creator 功能 icon」「點 View → 結果頁」] With the app in front, a finished task raises an in-app notice with the Reel Creator icon: 「Good news! Your Reel Creator task has been completed. Tap here to view your results.」, 「Close」 and 「View」; 「View」 opens the result page.
- R-098 [DS:ds-alt-exception 完成通知 (drawn 「Close」)] 「Close」 dismisses the notice and stays on the current screen.
- R-099 [DS:ds-alt-exception 「App 在背景：推播通知，點開 → 結果頁」] With the app in the background a push notification arrives; opening it shows the result page.

## Result page
- R-100 [DS:ds-main-flow 結果頁 「所有 template 相同」; PM:pm-template-preview 「輸出為一支壓平的影片」] The result page is the same for every template and shows one flattened video, a photos & videos result too.
- R-101 [DS:ds-main-flow 「Share to ＋ Quick actions」] It shows 「Share to」 (「Shorts」, 「Youtube」, 「TikTok」, 「IG Reels」, 「Instagram」) and 「Quick actions」 (「Save」, 「Full Edit」, 「Add Text」, 「Edit Music」).
- R-102 [PM §3.7 Save] 「Save」 saves the reel to the phone's gallery.
- R-103 [PM §3.7 Full Edit] 「Full Edit」 opens the reel in the editor.
- R-104 [PM §3.7 Add Text / Edit Music] 「Add Text」 and 「Edit Music」 open their tools on the reel and return to the result page.
- R-105 [DS:ds-main-flow Share to] Each 「Share to」 target opens sharing to that app with the reel.
- R-106 [DS:ds-main-flow 「右上回饋 icon → Send Feedback」] The feedback icon at the top-right opens 「Send Feedback」.
- R-107 [PM §4 成片長度; R-083] The result video has the template's output length and the chosen aspect ratio, whatever the length of the picked videos.
- R-108 [Q-6] ‹ on the result page returns to Recent Task (no note: assumption, Q-6).

## Send Feedback
- R-109 [DS:ds-alt-exception Send Feedback 「AI Issues 分頁」「自動帶入 AI Feature Name = Reel Creator」「自動附上成品截圖」] 「Send Feedback」 opens on the 「AI Issues」 tab with 「AI Feature Name*」 filled 「Reel Creator」 and a screenshot of the result attached; it also shows 「Contact Information*」, 「What is the issue?*」, 「What Prompt did you use?」 and 「Submit」 (tabs 「General」, 「AI Issues」, 「Order Problems」).

## Performance and CMS data
- R-110 [KB: KP-139, KP-140, KP-141, KP-142] Reel Creator is a GAI task: over five generations on a stable network the source upload takes less than 2.5× the picked videos' total length (KP-139) and the average processing time is under 5 minutes (KP-140).
- R-111 [PM §4 Template CMS 欄位] Name, description, example video and cover, input type, file limit, video total, minimum, aspect ratio choice and default, output length and price are CMS fields: each template shows the same name, label and length on every screen, Add Media enforces the limits its counter states, and the result has the length its label states.

## MUI
- R-112 [Req: REQ-002] Every user-facing string of the feature shows in each language of the product list (CHT, CHS, JPN, ESP, KOR, DEU, FRA, ITA, RUS, PTB, NLD, IND, THA, MAY, HIN, ESM, ARA, VIT, PLK, TRK, FAR, HEB, SVE, DAN, NOR, UKR) in that language's own words, with no English, key or placeholder left. No translation sheet: the run judges the translations.
- R-113 [Req: REQ-002] In each of those languages no string of the feature is truncated, clipped or overlapping (the photos & videos counter and the three limit toasts are the longest); the right-to-left languages keep the English layout order (KB: KP-151).

## Flow arrows
- R-114 [DS: flow arrow 1427-46261 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-46261] Preview (credits too low) 「Generate」 → Credit page. Walked by: TC-064.
- R-115 [DS: flow arrow 1427-46898 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-46898] Recent Task processing, user leaves → Launcher with the completion notice. Walked by: TC-074.
- R-116 [DS: flow arrow 1427-46902 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-46902] Completion notice 「View」 → result page (from the notice). Walked by: TC-074.
- R-117 [DS: flow arrow 1423-41326 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-41326] Result feedback icon (Nav/Top/Feature) → Send Feedback. Walked by: TC-083.
- R-118 [DS: flow arrow 1423-39355 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-39355] Launcher 「Reel Creator」 shortcut → Demo page (first entry). Walked by: TC-001.
- R-119 [DS: flow arrow 1423-39429 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-39429] Demo page ✕ → Home (theme shelf). Walked by: TC-002.
- R-120 [DS: flow arrow 1423-39491 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-39491] Home, tap a template → template preview with the first-time hint. Walked by: TC-009.
- R-121 [DS: flow arrow 1423-39567 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-39567] First-time hint, 3 s or a tap → template preview. Walked by: TC-009, TC-010.
- R-122 [DS: flow arrow 1423-40476 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-40476] Recent Task processing → done card with 「View」. Walked by: TC-067.
- R-123 [DS: flow arrow 1423-41318 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-41318] Template preview 「Use」 → Add Media (drawn on the 2-10 Photos main line; walked on a photos & videos template). Walked by: TC-024.
- R-124 [DS: flow arrow 1423-41320 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-41320] Add Media 「Next」 → preview page (drawn on the 2-10 Photos main line; walked on a photos & videos template). Walked by: TC-026.
- R-125 [DS: flow arrow 1423-41322 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-41322] Preview 「Generate」 → Recent Task 「Processing...」. Walked by: TC-057.
- R-126 [DS: flow arrow 1423-41324 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-41324] Recent Task 「View」 → result page. Walked by: TC-072.
- R-127 [DS: flow arrow 1425-39744 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-39744] Add Media · 2-10 Photos 0/10, select one photo → 1/10 with 「Next」 tapped (toast). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-128 [DS: flow arrow 1425-40419 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-40419] Add Media · 2-10 Photos 1/10, select more → 6/10 (minimum reached). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-129 [DS: flow arrow 1428-109639 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1428-109639] Add Media · 2-10 Photos 6/10, select to 10 → 10/10, tap another (toast). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-130 [DS: flow arrow 1425-42536 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1425-42536] Add Media · Photos & Videos 0/20, select media (video 「00:05」) → 10/20 with the counter and video total. Walked by: TC-026.
- R-131 [DS: flow arrow 1427-42653 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-42653] Preview ✕ to below the minimum (state shared by 2-10 and Photos & Videos) → red counter, toast, Generate disabled. Walked by: TC-047.
- R-132 [DS: flow arrow 1427-43069 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-43069] Preview 「Language」 field → Language menu (photos & videos sample). Walked by: TC-051.
- R-133 [DS: flow arrow 1427-43073 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-43073] Preview 「Aspect Ratio」 field → Aspect Ratio menu (photos & videos sample). Walked by: TC-052.
- R-134 [DS: flow arrow 1427-46906 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1427-46906] Preview ＋ added to the limit (shared state) → ＋ disabled. Walked by: TC-048.
- R-135 [DS: flow arrow 1423-38211 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38211] Routing: Launcher / AI Magic → 「first entry?」. Walked by: TC-001, TC-086.
- R-136 [DS: flow arrow 1423-38212 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38212] Routing: first entry yes → Demo page. Walked by: TC-001.
- R-137 [DS: flow arrow 1423-38214 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38214] Routing: first entry no → Home (theme shelf). Walked by: TC-004.
- R-138 [DS: flow arrow 1423-38215 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38215] Routing: Demo ✕ / tap outside → Home. Walked by: TC-002, TC-003.
- R-139 [DS: flow arrow 1423-38217 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38217] Routing: Home (CMS themes) → template preview. Walked by: TC-009.
- R-140 [DS: flow arrow 1423-38218 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38218] Routing: template preview 「Use」 → 「template type?」. Walked by: TC-024.
- R-141 [DS: flow arrow 1423-38220 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38220] Routing: 1 Photo → Add Media · 1 Photo (one tap advances). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-142 [DS: flow arrow 1423-38222 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38222] Routing: 2-10 Photos → Add Media · 2-10 Photos (below minimum Next → toast). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-143 [DS: flow arrow 1423-38224 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38224] Routing: Photos & Videos → Add Media · Photos & Videos (at a limit → thumbnails disabled + toast). Walked by: TC-024, TC-030, TC-031.
- R-144 [DS: flow arrow 1423-38226 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38226] Routing: every Add Media → the same preview page. Walked by: TC-026.
- R-145 [DS: flow arrow 1423-38227 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38227] Routing: preview page → 「template minimum reached?」. Walked by: TC-047.
- R-146 [DS: flow arrow 1423-38229 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38229] Routing: minimum not reached → Generate disabled (counter red + toast). Walked by: TC-047.
- R-147 [DS: flow arrow 1423-38231 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38231] Routing: minimum reached → 「credits enough?」. Walked by: TC-057.
- R-148 [DS: flow arrow 1423-38233 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38233] Routing: credits not enough → Credit page (purchase → back to preview). Walked by: TC-064, TC-065.
- R-149 [DS: flow arrow 1423-38235 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38235] Routing: credits enough, Generate → Recent Task Processing. Walked by: TC-057.
- R-150 [DS: flow arrow 1423-38237 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38237] Routing: Recent Task Processing → 「generation succeeded?」. Walked by: TC-067.
- R-151 [DS: flow arrow 1423-38238 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38238] Routing: succeeded → 「View」 → result page. Walked by: TC-072.
- R-152 [DS: flow arrow 1423-38240 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38240] Routing: failed → Retry (network) / View Details (moderation, refund). Walked by: TC-070, TC-071.
- R-153 [DS: flow arrow 1423-38242 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-38242] Routing: My Artwork → Recent Task. Walked by: TC-089.
- R-154 [DS: flow arrow 1424-37026 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-37026] Template preview: first-time hint → playing (3 s / tap). Walked by: TC-009.
- R-155 [DS: flow arrow 1424-37102 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-37102] Template preview: playing → paused (tap the video). Walked by: TC-015.
- R-156 [DS: flow arrow 1424-37106 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-37106] Template preview: → dragging the timeline. Walked by: TC-016.
- R-157 [DS: flow arrow 1424-37531 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1424-37531] Template preview 「?」 (beside the credit pill; the extractor read the pill 「182」 as its tail) → Demo over the template preview. Walked by: TC-021.
- R-158 [DS: flow arrow 1553-270 https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1553-270] Template preview: description folded → expanded (tap 「More」, Travel Diary sample). Walked by: TC-019.
- R-159 [DS: flow arrow 1008-3924 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3924] PM: Launcher 「Reel Creator」 → Demo page (PM: every entry). Walked by: TC-001.
- R-160 [DS: flow arrow 1008-3925 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3925] PM: AI Magic 「Reel Creator」 card → Demo page (arrow drawn from the gap beside the card). Walked by: TC-086.
- R-161 [DS: flow arrow 1008-3926 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3926] PM: Demo ✕ / tap outside → Home (theme shelf). Walked by: TC-002, TC-003.
- R-162 [DS: flow arrow 1008-3928 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3928] PM: Home, tap a photo template → template preview (photos). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-163 [DS: flow arrow 1008-3939 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3939] PM: Recent Task, finished task tapped → result page. Walked by: TC-072.
- R-164 [DS: flow arrow 1008-3930 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3930] PM: Home, tap a photos & videos template → template preview (photos & videos). Walked by: TC-013.
- R-165 [DS: flow arrow 1008-3931 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3931] PM: template preview (photos) 「Use Template」 → Add Media (photos). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-166 [DS: flow arrow 1008-3932 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3932] PM: template preview (photos & videos) 「Use Template」 → Add Media (photos & videos). Walked by: TC-024.
- R-167 [DS: flow arrow 1008-3933 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3933] PM: Add Media (photos) thumbnail → preview (photos): the 1-photo auto advance. NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-168 [DS: flow arrow 1008-3934 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3934] PM: Add Media (photos & videos) 「Next」 → preview (photos & videos). Walked by: TC-026.
- R-169 [DS: flow arrow 1008-3935 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3935] PM: preview (photos) switch icon → Add Media (photos). NOT TESTABLE: photo-template screen, PDRA-700 (pdr/reel-creator-ai-transition)
- R-170 [DS: flow arrow 1008-3937 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1008-3937] PM: preview (photos & videos) switch icon → Add Media (photos & videos); the Design draws a ＋ cell instead (Q-12). Walked by: TC-045.
- R-171 [DS: flow arrow 1049-3419 https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=1049-3419] PM: preview (photos & videos) 「Language」 → Language bottom sheet; the Design draws a dropdown menu (Q-16). Walked by: TC-051.

## Source conflicts (pass 7)
| Item | PM (2026-10-30; Jira updated 2026-11-17) | Design 26.11 v4 (1116 / 1117 / 1124) | Rows follow | Question |
|---|---|---|---|---|
| Demo page | every entry, three label rows | first entry only, later behind template preview 「?」, no label rows | Design, check on device (sibling ruling) | Q-1, Q-2 |
| Home card label | input label at top-left | 「卡片左上不放 input 標籤」 | Design, check on device (sibling ruling) | Q-3 |
| Label wording, CTA | 「Photos & videos」, 「Use Template」, 「Unsupported format」 | 「Photos & Videos」, 「Use」, 「Unsupported File Format」 | Design (UI strings come from the Design) | Q-3, Q-11 |
| Type row | 「Video」 and 「Photo」 tabs | 「All」 (selected) / 「Video」 / 「Photo」 | Design, check on device | Q-25 |
| Selected thumbnails | tick, no order number | numbered as Media Room | Design, check on device (sibling ruling) | Q-8 |
| Next below minimum | greyed | looks disabled, tappable, toast | Design, check on device (sibling ruling) | Q-9, Q-19 |
| Stock sources | off | off unless type 「All」 (note), yet the photos & videos phones on 「All」 draw none | no stock (PM and the drawn phones) | Q-10 |
| Limit toasts | 「You can add up to {N} files.」, 「Videos can be up to {M} min in total.」, 「…{N} files and {M} min of video.」 | 「… for this template.」 added, {M} as 「01:00」 (1117 v4) | Design, check on device | Q-20 |
| Change / add media on the preview page | switch icon top-right, selection kept | ＋ cell first in 「Your media」 | Design; selection kept from PM (Design silent) (sibling ruling) | Q-12 |
| Below the minimum on the preview page | board: the last item cannot be deleted (toast 「At least 1 photo or video is required.」); text spec: empty preview with 「Add N more」, Generate greyed | delete allowed, toast, red counter, Generate disabled | Design, check on device | Q-13, Q-14 |
| ‹ on the preview page | (switch icon keeps the selection) | back to Add Media, selection not kept | Design, check on device (sibling ruling) | Q-15 |
| Preview top, Language, Aspect Ratio | large playing video; Language only on photos & videos templates, a bottom sheet; Aspect segmented switch | template card; Language when the template has text; dropdown menus | Design, check on device (sibling ruling) | Q-16 |

## Open questions
- Q-1 Demo page: the PM spec (2026-10-30) and the Jira ticket show the Demo page at every entry of Reel Creator; the Design 26.11 v4 shows it only at the first entry and afterwards behind the template preview's 「?」. Which ships, and is 「first entry」 counted per phone, per install or per account? Assumption: first entry only, per install. R-002, TC-001, TC-004, TC-021.
- Q-2 Demo label rows: the PM spec adds 「Each template tells you what to add」 with three input-label rows, 「Photos & videos — Mix your photos and clips into one reel.」 among them (proposed copy, a Jira TBD); the Design 26.11 Demo page has only the title, one line and the video, and its Home cards carry no input labels. Are the label rows dropped, and if not, what is the copy? Assumption: none shown. R-013, TC-002.
- Q-3 Labels and wording: the PM writes the input label 「Photos & videos」, puts it on the Home cards and names the CTA 「Use Template」; the Design writes 「Photos & Videos」 (no label on the cards) and 「Use」. Assumption: the Design strings. R-018, R-031, R-032, TC-005, TC-013.
- Q-4 CMS content (Jira TBD): the theme names, their order and the templates of each row are not given (Design samples 「Cinematic Styles」, 「Year-End Recap」, 「Cool Transition」, photos & videos sample 「Travel Diary」). Which themes and templates ship, and which are Opus5.5 (photos & videos) templates with which {N} and {M}? Assumption: none; the rows record the shelf and each template's limits. R-016, R-047, TC-005, TC-014, TC-024.
- Q-5 Home offline: the PM spec designs no loading or failure state for the shelf and calls one a bug. What should the Home show with no network? Assumption: none; TC-007 records it as Fail (question). R-019, TC-007.
- Q-6 Controls drawn with no note: the Home and preview page 「?」 and history icon, the credit pill, the template preview volume icon, the Add Media camera and filter buttons and ‹, 「Select」 and the home icon on Recent Task, ‹ on the credit page, Recent Task and the result page. Assumptions: 「?」 opens the Demo, the history icon opens Recent Task (Reel Creator), the pill opens the credit page, the volume icon mutes, the Media Room controls work as in Media Room, ‹ on Add Media returns to the template preview, on the credit page to the preview page with everything kept, on the result page to Recent Task, 「Select」 enters selection mode and the home icon opens the Reel Creator Home; where ‹ on Recent Task leads after Generate is recorded. R-022, R-030, R-064, R-065, R-088, R-096, R-108, TC-008, TC-017, TC-041, TC-042, TC-066, TC-073, TC-082.
- Q-7 Template preview gestures: what happens when swiping past the first or last template of a theme row, and how much lag is allowed while the timeline is dragged? Assumptions: past an end the preview stays on that template (recorded); no visible lag. R-027, R-029, TC-014, TC-016.
- Q-8 Order numbers: the PM spec says selected thumbnails get only a tick with no order number (the AI decides the order); the Design 26.11 says they keep Media Room's numbers and draws 「01」–「07」 on photos and videos alike. Assumption: numbers as in Media Room (Design), one sequence across photos and videos. R-044, TC-025, TC-026, TC-028.
- Q-9 「Next」 below the minimum: PM greys it out; the Design makes it look disabled but tappable with a toast. Assumption: the Design; on a photos & videos template the toast text is recorded (Q-19). R-060, TC-025.
- Q-10 Stock sources: the Design note says stock sources appear only when the type row is on 「All」, which is where a photos & videos Add Media opens; the PM turns stock off and the Design's photos & videos phones on 「All」 draw only Recents and My Cloud. Assumption: no stock source. R-043, TC-024.
- Q-11 Unsupported files (Jira TBD): which photos and videos are 「Unsupported」 (the PM lists, as possible, a video too short, too long, or 4K and above, without numbers), and is the mask text 「Unsupported File Format」 (Design) or 「Unsupported format」 (PM)? Assumption: the Design text; the row records which fixture gets the mask. R-058, TC-038.
- Q-12 Adding media on the preview page: the PM spec uses a switch icon at the top-right of 「Your media」 (no ＋ in the row) that returns to the picker with the selection kept; the Design 26.11 draws a ＋ as the first cell and does not say whether the selection is kept. Assumption: the ＋ cell, selection kept with its file count and video total. R-068, TC-045.
- Q-13 Below the minimum on the preview page: the PM text spec draws an empty photos & videos preview with 「Add N more」 under the media and 「Generate」 greyed; the Design (shared 2-10 / Photos & Videos state) allows the delete with a toast, a red counter and 「Generate」 disabled, its toast text 「At least {N} photos are required.」 naming photos only. What does a photos & videos template show, and with which words? Assumption: the Design behaviour; the toast text is recorded. R-072, TC-047.
- Q-14 The last item: the PM board keeps at least one item on a photos & videos template (✕ on the last does nothing, proposed toast 「At least 1 photo or video is required.」); the Design allows deleting below the minimum. Assumption: the Design (the last item is deleted, toast, 0/{N} red, Generate disabled). R-072, TC-047.
- Q-15 ‹ on the preview page: the Design returns to Add Media without the picked media; the PM keeps the selection when the picker opens from the preview page. Assumption: the Design (selection not kept). R-075, TC-050.
- Q-16 Preview page layout: PM draws a large area playing the example video, Language only on photos & videos templates opening a bottom sheet, and an Aspect Ratio segmented switch; the Design draws a template card, Language whenever the template has text, and both as dropdown menus. Assumption: the Design. R-066, R-076, R-078, R-079, TC-043, TC-051, TC-052.
- Q-17 Language list (Design ⚠️ 「語系清單 TBD」, PM TBD): which languages does the Language menu offer (PM sample: English, 繁體中文, 日本語, 한국어, Deutsch, Français, Español; Design sample: English, Japanese, Traditional Chinese, German, French, Italian, Korean)? Assumption: the app's languages, in the app's wording; English and Traditional Chinese are generated and read in the result (narration and text). R-078, R-083, TC-051, TC-059.
- Q-18 Price (Jira TBD, Design 「XX」): the credit price of each template is not given, nor whether it depends on the media picked. Assumption: the price shown on 「Generate」 is charged once and does not change with the mix; the rows record it. R-081, R-085, TC-043, TC-057.
- Q-19 Minimum for photos & videos templates (Jira TBD, PM §4 TBD): the PM board writes 「最少 1 個素材」 and the Design draws no below-minimum state for photos & videos. What is the minimum, and what does 「Next」 say below it? Assumption: one photo or video; below it 「Next」 answers with a toast (text recorded, PM's proposed words 「At least 1 photo or video is required.」). R-060, TC-025, TC-047.
- Q-20 The Design's own ⚠️ Add Media questions for PM (Photos & Videos limits): (1) is the limit the file total (photos + videos) or the video count — now the file total, as in the PM; (2) where is 「Up to {N} photos for this template.」 used, and do photos & videos templates also have a photo limit; (3) is a single video longer than the total 「cannot fit → disabled」 or 「Unsupported」; (4) every toast ends 「for this template」 (and the Design writes {M} as 「01:00」, the PM 「{M} min」). Assumptions: (1) file total; (2) no photo limit below {N}; (3) disabled, video-total toast; (4) the Design text. R-046, R-057, R-056, R-050, R-052, R-053, TC-030, TC-036, TC-031, TC-034, TC-037.
- Q-21 Editor entries: the toolbar sheet (tab 「2026/11 Auto Reframe」) still places 「Cinematic Reel Creator」 under Global › AI Magic and Photo / PIP Photo › Effects, and no board draws these entries. Are they renamed 「Reel Creator」 and do they open the new Reel Creator (Demo first entry, else the Home)? Assumption: renamed, the Home opens directly as from the Launcher, nothing brought in, results only in Recent Task and My Artwork. R-005, R-006, R-007, TC-090, TC-091, TC-092, TC-093, TC-094, TC-095, TC-096, TC-097, TC-098.
- Q-22 Guideline links not opened: the Design's 「Guideline 連結」 board links three design-system pages (Dropdown, Media Room/Thumb and Source with the video and unsupported thumbnail states, Card/RecentTask) that were not read (Figma quota). The rows follow the board's own lines; what those pages add (menu sizes, thumbnail states, card failure states) is to be read before the design check. R-078, R-058, R-090, TC-051, TC-038, TC-070.
- Q-23 Completion notice timing (KB: KP-061): the spec does not say whether the notice comes when the server finishes or when the reel is downloaded. Assumption: when 「View」 is available. R-097, TC-074.
- Q-24 Largest limits: PM §3.5 writes the template maxima as 「照片 < 50、影片總長 < 300s、總檔案數 < 50」 and §4 as 「≤ 50」 and 「≤ 300s」. Can a template allow 50 files and exactly 05:00 of video, or at most 49 and 04:59? Assumption: the template's own {N} and {M} as its counter shows, a pick reaching exactly either accepted. R-047, R-048, TC-024, TC-030, TC-033.
- Q-25 Type row: the Design draws 「All」 (selected), 「Video」 and 「Photo」; the PM board draws only 「Video」 and 「Photo」. Which tabs ship and which is selected on entry? Assumption: the Design, 「All」 selected. R-040, TC-024, TC-027.
- Q-26 One kind only: can a photos & videos template go on with photos only, or videos only? The spec gives no rule (minimum TBD). Assumption: any mix at or above the minimum; the rows record 「Next」 and the result. R-062, TC-029, TC-061, TC-062.
- Q-27 Video time counting: the counter and tags show whole seconds in two-digit minutes, but a clip is rarely a whole number of seconds. Is a clip's length rounded, cut or counted to the frame toward {M}, and does a set whose tags add up to exactly {M} fit? Assumption: the counter adds the tags shown; the boundary rows record the counter and whether the last pick is accepted. R-045, R-048, TC-033.
- Q-28 Video time full on the preview page: the Design disables the ＋ cell only at the file limit; with the video total full and files below {N} it says nothing. Assumption: ＋ opens Add Media, photos selectable, only the videos that do not fit disabled. R-074, TC-049.

## Added 2026-12-04 — coverage passes and standing inputs
### Flow arrows walked by existing rows
- Every arrow requirement above (R-114 – R-171) names its rows with 「Walked by:」. The arrows that exist only on photo-template screens (Add Media · 1 Photo and · 2-10 Photos states, the 1 Photo and 2-10 Photos routing, the PM photo template card, Add Media and preview) are NOT TESTABLE here (PDRA-700). The main-line arrows drawn on the 2-10 Photos screens (「Use」 → Add Media → 「Next」 → preview → 「Generate」) and the shared preview states (「2-10 / Photos & Videos 共用」) are walked on a photos & videos template. The PM arrows 1008-3925, 1008-3926, 1008-3928, 1008-3930, 1008-3939 start in the gap beside a phone (tail on no screen); the board shows each joins two steps, so their `arrows.json` entries carry `flow: true` and the corrected edge, as in the sibling's copy of the same spec state (figma-inventory.md, *Check the arrows*). Arrow 1424-37531 starts on 「?」, not on the credit pill its geometry names.

### Job states

| Job | Start / loading | Success | Failure (copy and refund) | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Reel generation (Generate → result) | TC-057, TC-067 | TC-072, TC-077 | TC-070, TC-071 | TC-070 | n/a (spec silent) | n/a (one flattened video, no partial result) | n/a (no Stop or cancel in the spec) | TC-068, TC-069 | TC-067, TC-084 | TC-074, TC-075, TC-076 |
| Media upload (photos and videos, after Generate) | TC-057, TC-084 | TC-067 | TC-070 | TC-070 | n/a (spec silent) | n/a (spec silent: one task) | n/a (no Stop in the spec) | TC-069 | TC-084 | n/a (spec names no upload notice) |
| Result download (Downloading...) | TC-067 | TC-072 | TC-070 | TC-070 | n/a (spec silent) | n/a (one file) | n/a (no Stop in the spec) | TC-069 | TC-067 | TC-074 |
| Save to gallery | TC-078 | TC-078 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (one file) | n/a (no Stop) | n/a (instant save) | TC-078 | n/a (spec names no notice) |

### Error classes

| Job | Network error (Retry) | Moderation (View Details, refund) |
|---|---|---|
| Reel generation | TC-070 | TC-071 |
| Result download | TC-070 | n/a (moderation happens before the download) |

### Exit × stage

| Stage | ‹ / ✕ | Leave the app (background, close) | PowerDirector tab bar |
|---|---|---|---|
| Demo page (first entry) | TC-002 | n/a (nothing to keep on the Demo) | n/a (no tab bar inside Reel Creator) |
| Home | TC-004 | TC-004 | n/a (no tab bar inside Reel Creator) |
| Template preview | TC-023 | n/a (nothing to keep) | n/a (no tab bar inside Reel Creator) |
| Add Media with photos and videos picked | TC-041 | n/a (spec silent on a pick after leaving the app) | n/a (no tab bar inside Reel Creator) |
| Preview page with media and settings | TC-050 | n/a (spec silent) | n/a (no tab bar inside Reel Creator) |
| Credit page | TC-066 | n/a (spec silent) | n/a (no tab bar) |
| Generation processing | TC-068 | TC-069 | TC-068 |
| Result page | TC-082 | n/a (the task stays in Recent Task) | n/a (no tab bar) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | The Demo's text and video are in the app, not from the CMS | The Demo opened from 「?」 with the network off | TC-022 |
| R-016 | Theme names, order and templates are server-configured in the CMS | The shelf recorded and compared between platforms and runs (no CMS access, Q-4) | TC-005, TC-014 |
| R-047 | File limit and video total are server-configured per template | The empty counter of two photos & videos templates and the limits they enforce | TC-024, TC-030, TC-033, TC-039 |
| R-046 | The file limit counts photos and videos together | A mix reaching {N} files greys the photos and the videos alike | TC-030 |
| R-070 | The AI uses every picked photo and video and decides the order | A screen recording of the result made from six distinct photos and four distinct videos | TC-063 |
| R-085 | Exactly the shown price is charged, once | The balance before and after and Mine › Credits › Details | TC-057, TC-058 |
| R-089 | Tasks are stored on the cloud for one year (notice) | The notice text only (retention NOT TESTABLE) | TC-067 |
| R-092 | The generation runs in the cloud, not on the phone | The task finishing after leaving and after closing the app | TC-068, TC-069 |
| R-094 | The credits of a moderation failure are refunded | Mine › Credits › Details refund line (KP-007) | TC-071 |
| R-109 | A screenshot of the result is attached for sending; nothing is submitted by the row | The Send Feedback form, closed without Submit | TC-083 |
| R-110 | Upload and processing times on the server | The app log and the card times, five runs | TC-084 |
| R-111 | Template fields come from the CMS | The same template's name, label, limits and length compared across screens and the result | TC-085 |
| R-077 | A template without Language makes its result in the template's default language | The result's narration and text language | TC-053 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-083 | Language=English | TC-057, TC-058 |
| R-083 | Language=Traditional Chinese | TC-059, TC-060 |
| R-083 | Aspect Ratio=9:16 | TC-057, TC-059 |
| R-083 | Aspect Ratio=16:9 | TC-058, TC-060 |
| R-077 | template without Language (row hidden) | TC-053 |
| R-082 | app language Traditional Chinese | TC-056 |
| R-062 | media mix photos and videos | TC-057 |
| R-062 | media mix videos only | TC-029, TC-061 |
| R-062 | media mix photos only | TC-029, TC-062 |
| R-042 | type All | TC-024 |
| R-042 | type Video | TC-027 |
| R-042 | type Photo | TC-027 |
| R-112 | CHT (Traditional Chinese) | TC-099 |
| R-113 | CHT (Traditional Chinese) | TC-100 |
| R-112 | CHS (Simplified Chinese) | TC-099 |
| R-113 | CHS (Simplified Chinese) | TC-101 |
| R-112 | JPN (Japanese) | TC-099 |
| R-113 | JPN (Japanese) | TC-102 |
| R-112 | ESP (Spanish) | TC-099 |
| R-113 | ESP (Spanish) | TC-103 |
| R-112 | KOR (Korean) | TC-099 |
| R-113 | KOR (Korean) | TC-104 |
| R-112 | DEU (German) | TC-099 |
| R-113 | DEU (German) | TC-105 |
| R-112 | FRA (French) | TC-099 |
| R-113 | FRA (French) | TC-106 |
| R-112 | ITA (Italian) | TC-099 |
| R-113 | ITA (Italian) | TC-107 |
| R-112 | RUS (Russian) | TC-099 |
| R-113 | RUS (Russian) | TC-108 |
| R-112 | PTB (Portuguese (Brazil)) | TC-099 |
| R-113 | PTB (Portuguese (Brazil)) | TC-109 |
| R-112 | NLD (Dutch) | TC-099 |
| R-113 | NLD (Dutch) | TC-110 |
| R-112 | IND (Indonesian) | TC-099 |
| R-113 | IND (Indonesian) | TC-111 |
| R-112 | THA (Thai) | TC-099 |
| R-113 | THA (Thai) | TC-112 |
| R-112 | MAY (Malay) | TC-099 |
| R-113 | MAY (Malay) | TC-113 |
| R-112 | HIN (Hindi) | TC-099 |
| R-113 | HIN (Hindi) | TC-114 |
| R-112 | ESM (Spanish (Mexico)) | TC-099 |
| R-113 | ESM (Spanish (Mexico)) | TC-115 |
| R-112 | ARA (Arabic) | TC-099 |
| R-113 | ARA (Arabic) | TC-116 |
| R-112 | VIT (Vietnamese) | TC-099 |
| R-113 | VIT (Vietnamese) | TC-117 |
| R-112 | PLK (Polish) | TC-099 |
| R-113 | PLK (Polish) | TC-118 |
| R-112 | TRK (Turkish) | TC-099 |
| R-113 | TRK (Turkish) | TC-119 |
| R-112 | FAR (Persian) | TC-099 |
| R-113 | FAR (Persian) | TC-120 |
| R-112 | HEB (Hebrew) | TC-099 |
| R-113 | HEB (Hebrew) | TC-121 |
| R-112 | SVE (Swedish) | TC-099 |
| R-113 | SVE (Swedish) | TC-122 |
| R-112 | DAN (Danish) | TC-099 |
| R-113 | DAN (Danish) | TC-123 |
| R-112 | NOR (Norwegian Bokmål) | TC-099 |
| R-113 | NOR (Norwegian Bokmål) | TC-124 |
| R-112 | UKR (Ukrainian) | TC-099 |
| R-113 | UKR (Ukrainian) | TC-125 |

### Combinations
- Setting Language: English, Traditional Chinese
- Setting Aspect Ratio: 9:16, 16:9

| Combination | Rows |
|---|---|
| Language=English · Aspect Ratio=9:16 | TC-057 |
| Language=English · Aspect Ratio=16:9 | TC-058 |
| Language=Traditional Chinese · Aspect Ratio=9:16 | TC-059 |
| Language=Traditional Chinese · Aspect Ratio=16:9 | TC-060 |

Other languages wait for the list (Q-17). The media mix (R-062) is not crossed with the settings: it changes what is uploaded, not a setting of the result.

### Limit combinations (Add Media, pass 10)
The Add Media state is three things chosen together by the picks: the files (below {N} or at {N}), the video time left (enough for the tapped video, or shorter than it) and what is tapped (a photo or a video). Every combination is a row; with the time left short, a video shorter than the time left still fits, so that case has its own line.
- Files: below {N}, at {N}
- Video time left: enough, short
- Tapped: photo, video

| Combination | Expected | Rows |
|---|---|---|
| Files=below · Video time left=enough · Tapped=photo | selected, counts update | TC-026 |
| Files=below · Video time left=enough · Tapped=video | selected, both counts update | TC-026, TC-033 |
| Files=below · Video time left=short · Tapped=photo | selected (photos still selectable) | TC-034 |
| Files=below · Video time left=short · Tapped=video (longer than the time left) | refused, 「Videos can be up to {M} in total for this template.」 | TC-034, TC-033 |
| Files=below · Video time left=short · Tapped=video that still fits | selected | TC-033 |
| Files=at · Video time left=enough · Tapped=photo | refused, 「You can add up to {N} files for this template.」 | TC-031 |
| Files=at · Video time left=enough · Tapped=video | refused, the file toast | TC-031 |
| Files=at · Video time left=short · Tapped=photo | refused, the file toast | TC-037 |
| Files=at · Video time left=short · Tapped=video (longer than the time left) | refused, 「You've reached the limit of {N} files and {M} of video.」 | TC-037 |
| Files=at · Video time left=short · Tapped=video that still fits | refused, the file toast | TC-037 |

Boundaries: exactly {N} files (TC-030), exactly {M} of video (TC-033), one second over {M} (TC-033), a single video of exactly {M} and one of {M} + 1 s (TC-036); deselecting back below each limit (TC-032, TC-035); the same state reached from the preview page's ＋ (TC-048, TC-049).

### Repeated screens

| Board | Screen | What differs | Rows |
|---|---|---|---|
| ds-add-media | * | The five 「Add Media · Photos 」 copies (name cut with a trailing space) are the photos & videos states: 0/20 empty with an unsupported thumbnail · 10/20 picking · files full (all unselected disabled, file toast) · video time short (only the long videos disabled, video toast) · both limits (combined toast); the four 「Add Media · 2-10 Ph」 copies are photo-template states | same: each copy is one Add Media state of this table, checked by TC-024, TC-026, TC-031, TC-034, TC-037; the 2-10 Photos copies are photo-template states analysed in PDRA-700 (pdr/reel-creator-ai-transition) |
| ds-preview | * | The four 「Preview · Photos & 」 copies: the photos & videos sample (10/20, video length tags), Language menu open, Aspect Ratio menu open, no settings card; the three 「Preview · 2-10 Phot」 copies: 6/10, below the minimum and at the maximum, states the Design marks 「2-10 / Photos & Videos 共用」 | same: each copy is one state, checked by TC-043, TC-051, TC-052, TC-054; the shared below-minimum and maximum states by TC-047 and TC-048 on a photos & videos template |
| ds-template-preview | * | Nine 「Template Preview · 」 copies: first-time hint, playing, paused, dragging the timeline, 1 Photo info, 2-10 Photos info, Photos & Videos info, description folded, description expanded | same: each copy is one state, checked by TC-009, TC-015, TC-016, TC-013, TC-018, TC-019 (the 1 Photo and 2-10 Photos info rows are PDRA-700) |

The Design draws every phone in dark only (frame names 「/ Dark」); no light copies, so no appearance variants.

### Domain rules

| Entry | Requirements |
|---|---|
| KP-007 A failed generation refunds its credits | R-094 (TC-071) |
| KP-139 GAI performance: upload time limit | R-110: the picked videos are uploaded, so the upload is held under 2.5× their total length (TC-084) |
| KP-140 GAI performance: processing time limit | R-110 (TC-084) |
| KP-143 Non-generative AI performance: upload time limit | n/a (Reel Creator makes new video from photos and videos: a GAI task, KP-142) |
| KP-144 Non-generative AI performance: processing time limit | n/a (a GAI task, KP-142) |
| KP-066 Android text is held to the Android equivalent of the iOS font | n/a (no text-style rule in this table; it applies to the design check, figma skill) |

### Entry points
- Launcher › 「Reel Creator」 shortcut — primary: Design ds-main-flow and ds-entry-points · ios, android · the full table (every section but the Entry sections) · R-001, R-002
- Launcher › 「AI Magic」 tab › 「AI Creation」 › 「Reel Creator」 card — Design ds-entry-points (「同 Launcher」), PM pm-entry · ios, android · UI pass, Section 「Entry › AI Magic tab › Reel Creator」 · TC-086, TC-087, TC-088 · R-003
- Launcher › 「AI Magic」 › 「My Artwork」 › 「Reel Creator」 row — Design ds-entry-points, PM pm-entry · ios, android · Section 「Entry › My Artwork › Reel Creator」 (an entry to Recent Task and results, not to the Home) · TC-089 · R-004
- Editor (nothing selected) › Global Toolbar › 「AI Magic」 › Reel Creator — toolbar sheet 「2026/11 Auto Reframe」 (7/E), KP-107, no platform note · ios, android · UI pass · TC-090, TC-091, TC-092 · R-005, Q-21
- Editor › main-track photo › Photo Toolbar › 「Effects」 › Reel Creator — toolbar sheet (7/E) · ios, android · UI pass · TC-093, TC-094, TC-095 · R-006, Q-21
- Editor › overlay photo › PIP Photo Toolbar › 「Effects」 › Reel Creator — toolbar sheet (7/E) · ios, android · UI pass · TC-096, TC-097, TC-098 · R-007, Q-21
- Completion notice and push — Design ds-alt-exception: they open the result page only (Section Completion notice, TC-074, TC-076), not an entry to the Home.
- Shared state across entries (pass 9): the first-entry Demo and the first-time hint are kept on the phone, so each other entry's landing row expects the Home directly and no hint.

### System back
- Demo page (first entry): TC-126 closes it to the Home, as ✕.
- Demo page (from 「?」): TC-130 back to the template preview.
- Home: TC-127 back to the Launcher.
- Template preview: TC-128 back to the Home; with the description expanded TC-129 (recorded).
- First-time hint: n/a (it fades within 3 s; Back then acts on the template preview, TC-128).
- Add Media (photos & videos): TC-131 back to the template preview; with a limit toast showing TC-132 (the toast does not block Back).
- Preview page: TC-133 back to Add Media; Language menu TC-134 and Aspect Ratio menu TC-135 close.
- Credit page: TC-136 back to the preview page.
- Recent Task: TC-137 (recorded, Q-6).
- Result page: TC-138 back to Recent Task.
- Send Feedback: TC-139 back to the result page.
- Completion notice: n/a (an in-app banner over another screen; Back acts on that screen).
- Photo and video permission prompt: n/a (a system dialog, not the app's).

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (analysis, both: the Jira tickets' PM and Design links are the spec) | R-001 – R-111 (the whole table) |
| REQ-002 (table, both: MUI in the 26 languages of the product list, no translation sheet) | R-112, R-113 |

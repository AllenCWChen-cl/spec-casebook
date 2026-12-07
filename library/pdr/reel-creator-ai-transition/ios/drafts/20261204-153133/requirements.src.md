# Reel Creator — AI Transition templates — requirements ({{PLATFORM}})
Spec: PDRA-700 Jira description.md, reel-creator-pm-spec.md, Reel Creator - PM Figma 899-2.md, Reel Creator - Design Figma 1423-37776.md (spec set specs/2026-12-04, Figma-only: PM page 899:2 read on figma-pm, Design section 1423:37776 「Reel Creator_26.11（交付板 v4）」 read on figma-design, both 2026-12-04; boards pm-* and ds-*)

Scope (Jira PDRA-700, REQ-001): AI Transition templates, photos → video: the 1-photo template and the photo-range templates (N–M photos). Add Media opens only Photo, counts against the template's photo range and toasts at the upper limit (PM §3.5, §5). The renamed Reel Creator journey (entries, Demo page, theme-shelf Home, template preview, Add Media, preview page, delete, Aspect Ratio, Generate with credits, Recent Task, result page) is covered whole, because the two Kanban items (PDRA-700, PDRA-701) may ship separately. Photos & videos templates (file count, video total, video greying, combined toasts, the video mask) are PDRA-701, table `pdr/reel-creator-opus`; their arrows are marked NOT TESTABLE here. Requirements of shared screens are worded to be copied as they are.

Source order (pass 7): Design first. The Design section is the 「交付板 v4」 (changelog 1116 v3, 1117 v4, 1124), all later than the PM text spec of 2026-10-30 and its board; the Design 1117 note 「Photos & Videos 上限改用 PM 的阻擋模式」 shows it was revised against the PM spec. The Jira ticket (PM, updated 2026-11-17T16:20) restates the 2026-10-30 PM spec; its update date is the day of v4, so the dates cannot show it newer: where it disagrees with the Design the row follows the Design, the Notes say 「check on device」 and an Open question asks the user (analysis.md pass 7). See *Source conflicts* below.

## Entry points
- R-001 [DS:ds-entry-points; DS:ds-main-flow; PM:pm-entry 1021 update] The Launcher shortcut grid shows 「Reel Creator」 (renamed from Cinematic Reel Creator) with the Reel Creator icon and a 「NEW」 badge.
- R-002 [DS:ds-entry-points 「第一次進入：Demo；之後：首頁」; DS:ds-routing-logic] Tapping 「Reel Creator」 on the Launcher opens the Demo page over the Reel Creator Home the first time Reel Creator is entered, and the Reel Creator Home directly on every later entry (PM 2026-10-30: the Demo at every entry, Q-1).
- R-003 [DS:ds-entry-points 「AI Creation 的 Reel Creator 卡片 → 同 Launcher」; PM:pm-entry] AI Magic tab › 「AI Creation」 shows a 「Reel Creator」 card (renamed); it routes as the Launcher shortcut (first entry Demo, else the Home). UI pass from this entry: TC-087, TC-088, TC-089.
- R-004 [DS:ds-entry-points 「Reel Creator 一排縮圖 → Recent Task」; PM:pm-entry 「改名 Reel Creator」] AI Magic › 「My Artwork」 shows a 「Reel Creator」 row of task thumbnails (renamed, a 「+ N」 card for the rest); tapping it opens Recent Task (Reel Creator).
- R-005 [KB: KP-107 toolbar sheet 「2026/11 Auto Reframe」 Global Toolbar › AI Magic (7/E); Rule 12: entry points] In the editor with nothing selected, Global Toolbar › 「AI Magic」 › Reel Creator (the sheet still names it 「Cinematic Reel Creator」) opens the Reel Creator Home as from the Launcher, bringing nothing in; a generated reel lands only in Recent Task and My Artwork and ‹ returns to the unchanged editor (KP-112). UI pass, Q-21.
- R-006 [KB: KP-107 Photo Toolbar › Effects (7/E); Rule 12: entry points] With a main-track photo selected, Photo Toolbar › 「Effects」 › Reel Creator opens the Reel Creator Home as from the Launcher; the selected photo is not brought in{{AND: (KP-171)}}; ‹ returns to the editor with the photo still selected. UI pass, Q-21.
- R-007 [KB: KP-107 PIP Photo Toolbar › Effects (7/E); Rule 12: entry points] With an overlay photo selected, PIP Photo Toolbar › 「Effects」 › Reel Creator opens the Reel Creator Home as from the Launcher; the overlay photo is not brought in{{AND: (KP-171)}}; ‹ returns to the editor with it still selected. UI pass, Q-21.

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
- R-018 [DS:ds-main-flow 「卡片左上不放 input 標籤」; PM §3.3 「卡片：縮圖（template 範例影片）」] Each card shows the template's example video as its picture and no input label (PM 2026-10-30 puts the label at the card's top-left, Q-3).
- R-019 [PM:pm-home-task 「主題 shelf 不做載入失敗狀態（發生即為 bug）」] No loading or failure state is designed for the shelf: a shelf that does not load is a bug (offline behaviour, Q-5).
- R-020 [DS:ds-main-flow; DS:ds-routing-logic] Tapping a card opens that template's preview.
- R-021 [Rule 2: leave and return] ‹ on the Home returns to the screen Reel Creator was opened from; re-entering lands on the Home again.
- R-022 [DS:ds-main-flow drawn top bar; Q-6] The Home's 「?」 opens the Demo page, the history icon opens Recent Task (Reel Creator) and the credit pill opens the credit page (controls drawn with no note: assumption, Q-6).

## Template preview
- R-023 [DS:ds-main-flow Template 預覽 · 首次教學; DS:ds-template-preview 首次教學] The first time a template is tapped on the phone (once per device), the hint 「Swipe up and down to switch templates」 with a hand shows over the preview and fades out after about 3 s; it does not show again.
- R-024 [DS:ds-template-preview 「點擊只關提示，不觸發底下動作」] A tap anywhere while the hint shows only closes the hint; the control under the tap does not act.
- R-025 [DS:ds-main-flow 「直接上下滑：提示消失並切換 template」] Swiping up or down while the hint shows closes it and switches the template.
- R-026 [DS:ds-template-preview 播放中; PM §3.4] The template's example video plays full screen with sound on by default; a still cover picture shows until the video has loaded.
- R-027 [DS:ds-template-preview 「上下滑切換同主題 template」; PM §3.4] Swiping up shows the next and swiping down the previous template of the same theme row (what happens past either end: Q-7).
- R-028 [DS:ds-template-preview 暫停] Tapping the video pauses it with a play icon in the middle; tapping again resumes.
- R-029 [DS:ds-template-preview 拖曳時間軸; changelog 1116 「時間軸可拖曳」] The blue line at the bottom is the video timeline: dragging it moves the playback position, the line is thicker while dragged and returns to its normal thickness on release (the frame follows during the drag: allowed lag unstated, Q-7).
- R-030 [DS:ds-main-flow drawn volume icon; Q-6] The volume icon on the template preview mutes and unmutes the sound (no note: assumption, Q-6).
- R-031 [DS:ds-template-preview 三種 template 的 info; PM §3.4] The bottom shows the template name, its one-line description (CMS), the info row (type icon and label, clock icon and output length) and the blue 「Use」 button (PM: 「Use Template」, Q-3).
- R-032 [DS:ds-template-preview 「round/ic_image「1 Photo」＋ 成片長度」「round/ic_image_library「2-10 Photos」」; PM §5] The type label reads 「1 Photo」 for a template of exactly one photo and 「{min}-{max} Photos」 for a photo range (Design 「2-10 Photos」; PM 「1 photo」 / 「2–10 photos」, Q-3), followed by the output length (Design 「0:08」, 「0:18」).
- R-033 [DS:ds-template-preview 說明超過兩行 · 收合; changelog 1124] A description longer than two lines shows two lines cut at the end of line 2 with 「… More」; a description of two lines or less shows no 「More」.
- R-034 [DS:ds-template-preview 說明展開] Tapping 「More」 shows the whole description growing upward, with no 「Hide」; 「Use」 and the label row stay in place and the video keeps playing.
- R-035 [DS:ds-template-preview 「點展開後的說明 → 收回 2 行；點其他地方維持暫停 / 播放」] Tapping the expanded description folds it back to two lines; tapping elsewhere pauses or plays as usual and leaves it expanded.
- R-036 [DS:ds-template-preview 「切換 template 時一律回到收合」] Switching template always shows the description folded.
- R-037 [DS:ds-main-flow 「右上 ? → Demo」; DS:ds-template-preview Demo（點 ? 開啟）] 「?」 at the top-right opens the Demo page (same layout as the first-entry Demo) over the template preview; ✕ or a tap outside closes it back to the template preview.
- R-038 [DS:ds-routing-logic 「Template 類型？」; PM §3.4] 「Use」 opens Add Media for the template's kind: the 1-photo Add Media or the photo-range Add Media.
- R-039 [Rule 2: leave and return] ‹ on the template preview returns to the Home.

## Add Media (photo templates)
- R-040 [DS:ds-add-media 「只開 Photo」; PM §3.5; Jira 「Add Media 只開 Photo」] For a photo template Add Media offers only the 「Photo」 type (no 「All」, no 「Video」), so no video can be picked.
- R-041 [DS:ds-add-media 「來源 Recents ＋ My Cloud；類型列選在 All 時才出現 stock 來源」; PM §3.5 「關閉 Getty / iStock 等 stock」] The sources are 「Recents」 and 「My Cloud」 with no stock source (the Design phones still draw stock tabs, Q-10).
- R-042 [DS:ds-add-media 「已選縮圖序號沿用 Media Room 行為」] A selected thumbnail gets a frame and its order number (「01」, 「02」 …) as in Media Room (PM 2026-10-30: a tick and no number, Q-8).
- R-043 [DS:ds-add-media 「不支援的檔案：素材格 status = unsupported，不能選」; PM §3.5; Jira TBD] A file the app cannot import shows the mask 「Unsupported File Format」 and cannot be selected; the conditions are TBD (Q-11).
- R-044 [PM §3.5 「沒有相簿權限：沿用現有 flow」] Without photo access, Add Media uses the app's existing permission flow.
- R-045 [DS:ds-add-media 「數量與長度上限都依 template（CMS）」; PM §4 照片最少／最多張數] Each template's photo minimum and maximum are server-configured CMS fields (examples 1–1, 2–10; at most under 50 photos) and every count, toast and label uses that template's own numbers.
- R-046 [DS:ds-add-media 1 Photo 「只開 Photo，沒有 Next」「點任一張照片 → 直接進預覽頁」; DS:ds-routing-logic 「點 1 張直接前進」; PM §3.5] On a 1-photo template Add Media has no 「Next」 and no selection panel title; tapping one photo opens the preview page at once.
- R-047 [DS:ds-add-media 2-10 Photos · 0/10; PM §5] On a photo-range template the bottom panel reads 「Select {min}–{max} photos ({n}/{max})」 (「Select 2–10 photos (0/10)」), counts each pick live and lists the picked photos, each with ✕ (PM: 「{n}/{max}」 at the right, Q-3).
- R-048 [DS:ds-add-media 未達最少張數 · 點 Next] Below the minimum 「Next」 looks disabled but can be tapped: it shows the toast 「At least {N} photos are required.」 (「At least 2 photos are required.」) and stays on Add Media (PM: Next greyed, Q-9).
- R-049 [DS:ds-add-media 達到最少張數] From the minimum on 「Next」 is enabled and opens the preview page with the picked photos.
- R-050 [DS:ds-add-media 選滿 10 張 · 再點素材; 共用規則 「到上限後，放不下的縮圖 disable；點了跳 toast…一次只跳一個」; PM §5 「Up to {N} photos for this template.」] At the maximum, tapping another photo selects nothing and shows the toast 「Up to {N} photos for this template.」 (「Up to 10 photos for this template.」); only one toast shows at a time and it goes by itself.
- R-051 [DS:ds-guideline-links Media Room/Source; Media Room behaviour] Tapping a selected thumbnail, or ✕ on it in the panel, deselects it and the count drops.
- R-052 [Q-6] ‹ on Add Media returns to the template preview (no note: assumption, Q-6).
- R-053 [DS:ds-add-media drawn camera icon and filter button; Q-6] The camera icon and the filter (slider) button of Add Media open the existing Media Room controls (no note: assumption, Q-6).

## Preview page
- R-054 [DS:ds-preview 「template 縮圖 ＋ 名稱 ＋「類型 · 成片長度」」] The preview page shows, under a top bar with ‹, the credit pill, 「?」 and the Recent Task icon, the template's picture, its name and 「type · output length」 (「2-10 Photos」 「0:18」) (PM: a large area playing the example video, Q-16).
- R-055 [DS:ds-preview 「Your media 第一格 ＋ → 開 media picker（1 Photo 沒有 ＋ 格）」「計數 n/10」「Your media 1/1，沒有 ＋ 格」] 「Your media」 shows the counter 「{n}/{max}」 and the picked photos; on a range template the first cell is ＋, on a 1-photo template there is no ＋ cell (「1/1」).
- R-056 [DS:ds-preview ＋ 格; PM §3.6 switch icon 「保留已選狀態」] The ＋ cell opens Add Media with the current photos still selected (PM: a switch icon top-right, the Design: the ＋ cell; selection kept: PM, Design silent; Q-12).
- R-057 [PM §3.6 「沒有 Auto Arrange、不能拖曳排序、縮圖不顯示順序編號」「點縮圖沒有動作」] There is no Auto Arrange and no drag to reorder; the thumbnails carry no order number and tapping one does nothing.
- R-058 [DS:ds-preview 「素材順序由 AI 決定，所有素材都會用到」; PM §3.6] The AI decides the order and uses every picked photo, dropping none.
- R-059 [PM:pm-preview-delete 照片類 · 刪除素材後] ✕ on a photo deletes it and the counter drops; while the count stays within the range 「Generate」 stays enabled.
- R-060 [DS:ds-preview 刪到低於最少張數 「可以刪，跳 toast：At least {N} photos are required.」「計數變紅、Generate disable，補回後恢復」] Deleting below the minimum is allowed: the toast 「At least {N} photos are required.」 shows, the counter turns red and 「Generate」 is disabled until photos are added back (PM: 「Add N more」 under the media, Q-13).
- R-061 [PM:pm-preview-delete 「至少保留 1 個素材：剩 1 個時點 X 不刪除，跳 toast」, proposed toast 「At least 1 photo is required.」] With one photo left, ✕ does not delete it and shows a toast (the Design is silent, Q-14).
- R-062 [DS:ds-preview 1 Photo 「按縮圖 ✕ → 回 Add Media 重選」] On a 1-photo template ✕ on the photo opens Add Media to choose again (PM keeps at least one, Q-14).
- R-063 [DS:ds-preview 達到上限 「＋ 格 disable（30% 透明度），刪掉任一個後恢復」「點 ＋ 跳 toast，文案同 Add Media 選滿再點」] At the maximum the ＋ cell looks disabled (30% opacity); tapping it shows 「Up to {N} photos for this template.」; deleting any photo restores it.
- R-064 [DS:ds-preview 「返回 → Add Media，不保留已選素材」] ‹ on the preview page opens Add Media with no photo selected (PM keeps the selection on its switch icon, Q-15).
- R-065 [DS:ds-preview 「設定卡（Language / Aspect Ratio）…依 template（CMS）設定」「Aspect Ratio：可選才出現；不可選就隱藏，使用 template 預設比例」「兩個都沒有 → 整張卡拿掉」; PM §3.6] The settings card shows 「Language」 only when the template has text and 「Aspect Ratio」 only when the template lets the user choose (else it is hidden and the template's default ratio is used); with neither, the card is removed (PM: photo templates have no Language, Q-16).
- R-066 [DS:ds-preview Language 展開 「Dropdown/Menu size L，往上開」「超過 6 列捲動，目前語系打勾」; DS:ds-guideline-links Dropdown] 「Language」 opens a menu upward from the field (not a sheet) with the current language ticked; over six languages it scrolls; a pick closes it and shows the language; a tap outside closes it unchanged (list TBD, Q-17).
- R-067 [DS:ds-preview Aspect Ratio 展開 「Dropdown/Menu size S：9:16 / 16:9」「2 個選項也用浮出選單，不改用 Sheet」] 「Aspect Ratio」 opens a small menu upward with 「9:16」 and 「16:9」; a pick closes it and shows the ratio; the default follows the template (PM: a segmented switch, Q-16).
- R-068 [PM §3.6 「成片長度依 template 設定，使用者不能調整」] The output length is set by the template; the page has no control to change it.
- R-069 [DS:ds-preview 「⚠️ Generate 價格 TBD（XX）」; PM §3.6] 「Generate」 shows the credit icon and the template's price (TBD, Q-18).
- R-070 [DS:ds-preview 「Language：template 有文字才出現，預設跟隨 app 語系」; PM:pm-preview] The Language field starts on the app's UI language.
- R-071 [PM:pm-preview 「Language（旁白配音 + 文字）」; DS:ds-preview Aspect Ratio] The Language chosen is the language of the result's text and narration, and the Aspect Ratio chosen is the result's ratio; a template without the Aspect Ratio row makes its default ratio.

## Generate and credits
- R-072 [DS:ds-main-flow 「Generate 後直接進這頁，不跳 toast」「取代原本 loading 頁」; PM §1] 「Generate」 with enough credits opens Recent Task at once with the new task 「Processing...」: no toast and no loading page (the old 3-stage page, 「View later」, 「Create another one」 and 「We'll let you know when it's ready!」 are gone).
- R-073 [DS:ds-preview Generate; Rule: credit numbers binding] The balance drops by exactly the price shown on 「Generate」, once per generation.
- R-074 [DS:ds-alt-exception 預覽頁 · credits 不足 「點 Generate 時檢查 credits」「不夠 → 跳 Credit 頁購買」「沒有免費試用」; PM §3.6] With too few credits 「Generate」 opens the credit page (My Credits, 「Buy More」), offers no free trial and creates no task.
- R-075 [DS:ds-alt-exception Credit 頁 「購買成功 → 回預覽頁」「餘額更新，已選素材與設定保留」] After a successful purchase the preview page is back with the new balance and the picked photos and settings kept.
- R-076 [Q-6] Leaving the credit page without buying returns to the preview page with photos and settings kept (no note: assumption, Q-6).

## Recent Task
- R-077 [DS:ds-main-flow Recent Task · Processing; PM:pm-home-task] Recent Task (Reel Creator) shows the title 「Reel Creator」, 「Select」 and the notice 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」.
- R-078 [DS:ds-main-flow Recent Task · Processing / 完成; PM:pm-home-task; DS:ds-guideline-links Card/RecentTask] A task card shows the thumbnail, the date, the template name, the length (「00:18」) and 「Processing...」 with 「N minutes left ...」, then 「Downloading...」, then 「View」.
- R-079 [DS:ds-main-flow 「完成後卡片出現 View」] 「View」 on a finished card opens its result page.
- R-080 [DS:ds-alt-exception 生成中離開 「生成在雲端進行」「使用者可以離開 Reel Creator 做其他事」] The generation runs in the cloud: leaving Reel Creator, or closing the app, does not stop it and the task is there on return.
- R-081 [DS:ds-main-flow 「失敗 / Retry / View Details 照 Guideline」; PM §3.7 「Retry（網路）」] A network error shows 「Retry」 on the card; 「Retry」 brings back the whole result.
- R-082 [PM §3.7 「View Details（moderation，退點）」; KB: KP-007] A moderation failure shows 「View Details」 and the credits are refunded.
- R-083 [PM §3.7 「雲端保存 1 年」] Tasks are kept in the cloud for one year. — NOT TESTABLE: a one-year retention; the notice text is checked by R-077.
- R-084 [DS:ds-main-flow drawn 「Select」 and home icon; Q-6] 「Select」 enters selection mode on Recent Task and the home icon at its top-right leads back to the Reel Creator Home (no note: assumption, Q-6).

## Completion notice
- R-085 [DS:ds-alt-exception 完成通知 「App 在前景：In-app notify，icon 用 Reel Creator 功能 icon」「點 View → 結果頁」] With the app in front, a finished task raises an in-app notice with the Reel Creator icon: 「Good news! Your Reel Creator task has been completed. Tap here to view your results.」, 「Close」 and 「View」; 「View」 opens the result page.
- R-086 [DS:ds-alt-exception 完成通知 (drawn 「Close」)] 「Close」 dismisses the notice and stays on the current screen.
- R-087 [DS:ds-alt-exception 「App 在背景：推播通知，點開 → 結果頁」] With the app in the background a push notification arrives; opening it shows the result page.

## Result page
- R-088 [DS:ds-main-flow 結果頁 「所有 template 相同」; PM:pm-template-preview 「輸出為一支壓平的影片」] The result page is the same for every template and shows one flattened video.
- R-089 [DS:ds-main-flow 「Share to ＋ Quick actions」] It shows 「Share to」 (「Shorts」, 「Youtube」, 「TikTok」, 「IG Reels」, 「Instagram」) and 「Quick actions」 (「Save」, 「Full Edit」, 「Add Text」, 「Edit Music」).
- R-090 [PM §3.7 Save] 「Save」 saves the reel to the phone's gallery.
- R-091 [PM §3.7 Full Edit] 「Full Edit」 opens the reel in the editor.
- R-092 [PM §3.7 Add Text / Edit Music] 「Add Text」 and 「Edit Music」 open their tools on the reel and return to the result page.
- R-093 [DS:ds-main-flow Share to] Each 「Share to」 target opens sharing to that app with the reel.
- R-094 [DS:ds-main-flow 「右上回饋 icon → Send Feedback」] The feedback icon at the top-right opens 「Send Feedback」.
- R-095 [PM §4 成片長度; R-071] The result video has the template's output length and the chosen aspect ratio.
- R-096 [Q-6] ‹ on the result page returns to Recent Task (no note: assumption, Q-6).

## Send Feedback
- R-097 [DS:ds-alt-exception Send Feedback 「AI Issues 分頁」「自動帶入 AI Feature Name = Reel Creator」「自動附上成品截圖」] 「Send Feedback」 opens on the 「AI Issues」 tab with 「AI Feature Name*」 filled 「Reel Creator」 and a screenshot of the result attached; it also shows 「Contact Information*」, 「What is the issue?*」, 「What Prompt did you use?」 and 「Submit」 (tabs 「General」, 「AI Issues」, 「Order Problems」).

## Performance and CMS data
- R-098 [KB: KP-140, KP-141, KP-142] Reel Creator is a GAI task: over five generations on a stable network the average processing time is under 5 minutes; each upload time is recorded (KP-139 limits an upload by the video's length, so a photo upload has no limit).
- R-099 [PM §4 Template CMS 欄位] Name, description, example video and cover, input type, photo minimum and maximum, aspect ratio choice and default, output length and price are CMS fields: each template shows the same name, label and length on every screen, Add Media enforces the range its label states, and the result has the length its label states.

## MUI
- R-100 [Req: REQ-002] Every user-facing string of the feature shows in each language of the product list (CHT, CHS, JPN, ESP, KOR, DEU, FRA, ITA, RUS, PTB, NLD, IND, THA, MAY, HIN, ESM, ARA, VIT, PLK, TRK, FAR, HEB, SVE, DAN, NOR, UKR) in that language's own words, with no English, key or placeholder left. No translation sheet: the run judges the translations.
- R-101 [Req: REQ-002] In each of those languages no string of the feature is truncated, clipped or overlapping; the right-to-left languages keep the English layout order (KB: KP-151).

## Flow arrows
{{FLOWS}}

## Source conflicts (pass 7)
| Item | PM (2026-10-30; Jira updated 2026-11-17) | Design 26.11 v4 (1116 / 1117 / 1124) | Rows follow | Question |
|---|---|---|---|---|
| Demo page | every entry, three label rows | first entry only, later behind template preview 「?」, no label rows | Design, check on device | Q-1, Q-2 |
| Home card label | input label at top-left | 「卡片左上不放 input 標籤」 | Design, check on device | Q-3 |
| Label wording, CTA | 「1 photo」, 「2–10 photos」, 「Use Template」, 「Unsupported format」 | 「1 Photo」, 「2-10 Photos」, 「Use」, 「Unsupported File Format」 | Design (UI strings come from the Design) | Q-3, Q-11 |
| Selected thumbnails | tick, no order number | numbered as Media Room | Design, check on device | Q-8 |
| Next below minimum | greyed | looks disabled, tappable, toast 「At least {N} photos are required.」 | Design, check on device | Q-9 |
| Stock sources | off | off unless type 「All」 (note), yet stock tabs drawn on photo phones | the notes (no stock) | Q-10 |
| Change / add media on the preview page | switch icon top-right, selection kept | ＋ cell first in 「Your media」 | Design; selection kept from PM (Design silent) | Q-12 |
| Below minimum on the preview page | 「Add N more」, Generate greyed | toast, red counter, Generate disabled | Design, check on device | Q-13 |
| Last photo | keep at least 1 (toast) | 1 Photo: ✕ back to Add Media; range: silent | Design for 1 Photo, PM for the range | Q-14 |
| ‹ on the preview page | (switch icon keeps the selection) | back to Add Media, selection not kept | Design, check on device | Q-15 |
| Preview top, Language, Aspect Ratio | large playing video; no Language on photo templates; Language bottom sheet; Aspect segmented switch | template card; Language when the template has text; dropdown menus | Design, check on device | Q-16 |

## Open questions
- Q-1 Demo page: the PM spec (2026-10-30) and the Jira ticket show the Demo page at every entry of Reel Creator; the Design 26.11 v4 shows it only at the first entry and afterwards behind the template preview's 「?」. Which ships, and is 「first entry」 counted per phone, per install or per account? Assumption: first entry only, per install. R-002, TC-001, TC-004, TC-023.
- Q-2 Demo label rows: the PM spec adds 「Each template tells you what to add」 with three input-label rows (proposed copy, a Jira TBD); the Design 26.11 Demo page has only the title, one line and the video, and its Home cards carry no input labels. Are the label rows dropped, and if not, what is the copy? Assumption: none shown. R-013, TC-002.
- Q-3 Labels and wording: the PM writes the input labels 「1 photo」 / 「2–10 photos」, puts them on the Home cards, counts 「Select 2–10 photos」 with 「2/10」 at the right and names the CTA 「Use Template」; the Design writes 「1 Photo」 / 「2-10 Photos」 (no label on the cards), 「Select 2–10 photos (6/10)」 and 「Use」. Assumption: the Design strings. R-018, R-031, R-032, R-047, TC-005, TC-014, TC-029.
- Q-4 CMS content (Jira TBD): the theme names, their order and the templates of each row are not given (Design samples 「Cinematic Styles」, 「Year-End Recap」, 「Cool Transition」). Which themes and templates ship, and which are AI Transition (photo) templates? Assumption: none; the rows record the shelf. R-016, TC-005, TC-016.
- Q-5 Home offline: the PM spec designs no loading or failure state for the shelf and calls one a bug. What should the Home show with no network? Assumption: none; TC-007 records it as Fail (question). R-019, TC-007.
- Q-6 Controls drawn with no note: the Home and preview page 「?」 and history icon, the credit pill, the template preview volume icon, the Add Media camera and filter buttons and ‹, 「Select」 and the home icon on Recent Task, ‹ on the credit page, Recent Task and the result page. Assumptions: 「?」 opens the Demo, the history icon opens Recent Task (Reel Creator), the pill opens the credit page, the volume icon mutes, the Media Room controls work as in Media Room, ‹ on Add Media returns to the template preview, on the credit page to the preview page with everything kept, on the result page to Recent Task, 「Select」 enters selection mode and the home icon opens the Reel Creator Home; where ‹ on Recent Task leads after Generate is recorded. R-022, R-030, R-052, R-053, R-076, R-084, R-096, TC-008, TC-019, TC-038, TC-039, TC-065, TC-073, TC-083.
- Q-7 Template preview gestures: what happens when swiping past the first or last template of a theme row, and how much lag is allowed while the timeline is dragged? Assumptions: past an end the preview stays on that template (recorded); no visible lag. R-027, R-029, TC-016, TC-018.
- Q-8 Order numbers: the PM spec says selected thumbnails get only a tick with no order number (the AI decides the order); the Design 26.11 says they keep Media Room's numbers and draws 「01」–「07」. Assumption: numbers as in Media Room (Design). R-042, TC-030, TC-032.
- Q-9 「Next」 below the minimum: PM greys it out; the Design makes it look disabled but tappable with the toast 「At least {N} photos are required.」. Assumption: the Design. R-048, TC-030.
- Q-10 Stock sources: the Design note says stock sources appear only when the type row is on 「All」 and the PM turns stock off, yet the Design's photo-template phones draw gettyimages, iStock, GIPHY and pixabay tabs. Assumption: no stock source on a photo template. R-041, TC-027, TC-029.
- Q-11 Unsupported files (Jira TBD): which files are 「Unsupported」 for a photo template (the listed conditions, too short / too long / ≥4K, are about videos), and is the mask text 「Unsupported File Format」 (Design) or 「Unsupported format」 (PM)? Assumption: the Design text; the row records which unusual photos get the mask. R-043, TC-036.
- Q-12 Adding media on the preview page: the PM spec uses a switch icon at the top-right of 「Your media」 (no ＋ in the row) that returns to the picker with the selection kept; the Design 26.11 draws a ＋ as the first cell and does not say whether the selection is kept. Assumption: the ＋ cell, selection kept. R-056, TC-044.
- Q-13 Below the minimum on the preview page: PM greys 「Generate」 and shows 「Add N more」 under the media; the Design allows the delete with the toast 「At least {N} photos are required.」, a red counter and 「Generate」 disabled. Assumption: the Design. R-060, TC-046.
- Q-14 The last photo: the PM spec keeps at least one photo (✕ on the last one does nothing, proposed toast 「At least 1 photo is required.」); the Design sends a 1-photo template back to Add Media on ✕ and is silent on deleting the last photo of a range template. Assumption: the Design for 1 Photo, the PM rule for a range template. R-061, R-062, TC-047, TC-049.
- Q-15 ‹ on the preview page: the Design returns to Add Media without the picked photos; the PM keeps the selection when the picker opens from the preview page. Assumption: the Design (selection not kept). R-064, TC-050.
- Q-16 Preview page layout: PM draws a large area playing the example video, no Language on photo templates, a Language bottom sheet and an Aspect Ratio segmented switch; the Design draws a template card, Language whenever the template has text (on its 2-10 Photos sample too), and both as dropdown menus. Assumption: the Design. R-054, R-065, R-066, R-067, TC-042, TC-051, TC-052.
- Q-17 Language list (Design ⚠️ 「語系清單 TBD」, PM TBD): which languages does the Language menu offer, and on a photo template what does the language change (text in the video, narration)? Assumption: the menu lists the app's languages; English and Traditional Chinese are generated and read in the result. R-066, R-071, TC-051, TC-058.
- Q-18 Price (Jira TBD, Design 「XX」): the credit price of each template is not given. Assumption: the price shown on 「Generate」 is charged once; the rows record it. R-069, R-073, TC-042, TC-056.
- Q-19 Minimum for photos & videos templates (Jira TBD). No row: photos & videos templates are PDRA-701 (`pdr/reel-creator-opus`).
- Q-20 The Design's own ⚠️ Add Media questions for PM: (1) file total or video count, (2) where the 「Up to {N} photos for this template.」 toast is used and whether photos & videos templates also have a photo limit, (3) a single video longer than the total, (4) adding 「for this template」 to every toast. Items 1 and 3 are PDRA-701; for this feature the photo toast keeps its Design text. Assumption: 「Up to {N} photos for this template.」 at a photo template's maximum. R-050, TC-033.
- Q-21 Editor entries: the toolbar sheet (tab 「2026/11 Auto Reframe」) still places 「Cinematic Reel Creator」 under Global › AI Magic and Photo / PIP Photo › Effects, and no board draws these entries. Are they renamed 「Reel Creator」 and do they open the new Reel Creator (Demo first entry, else the Home)? Assumption: renamed, the Home opens directly as from the Launcher, nothing brought in, results only in Recent Task and My Artwork. R-005, R-006, R-007, TC-091, TC-092, TC-093, TC-094, TC-095, TC-096, TC-097, TC-098, TC-099.
- Q-22 Guideline links not opened: the Design's 「Guideline 連結」 board links three design-system pages (Dropdown, Media Room/Thumb and Source, Card/RecentTask) that were not read (Figma quota). The rows follow the board's own lines; what those pages add (menu sizes, thumbnail states, card failure states) is to be read before the design check. R-066, R-042, R-078, TC-051, TC-030, TC-070.
- Q-23 Completion notice timing (KB: KP-061): the spec does not say whether the notice comes when the server finishes or when the reel is downloaded. Assumption: when 「View」 is available. R-085, TC-074.

## Added 2026-12-04 — coverage passes and standing inputs
### Flow arrows walked by existing rows
- Every arrow requirement above (R-102 – R-159) names its rows with 「Walked by:」; the Photos & Videos ones are NOT TESTABLE here (PDRA-701). The PM arrows 1008-3925, 1008-3926, 1008-3928, 1008-3930, 1008-3939 start in the gap beside a phone (tail on no screen); the board shows each joins two steps, so their `arrows.json` entries carry `flow: true` and the corrected edge (figma-inventory.md, *Check the arrows*). Arrow 1424-37531 starts on 「?」, not on the credit pill its geometry names.

### Job states

| Job | Start / loading | Success | Failure (copy and refund) | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Reel generation (Generate → result) | TC-056, TC-067 | TC-072, TC-077 | TC-070, TC-071 | TC-070 | n/a (spec silent) | n/a (one flattened video, no partial result) | n/a (no Stop or cancel in the spec) | TC-068, TC-069 | TC-067, TC-085 | TC-074, TC-075, TC-076 |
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
| Template preview | TC-025 | n/a (nothing to keep) | n/a (no tab bar inside Reel Creator) |
| Add Media with photos picked | TC-038 | n/a (spec silent on a pick after leaving the app) | n/a (no tab bar inside Reel Creator) |
| Preview page with photos and settings | TC-050 | n/a (spec silent) | n/a (no tab bar inside Reel Creator) |
| Credit page | TC-065 | n/a (spec silent) | n/a (no tab bar) |
| Generation processing | TC-068 | TC-069 | TC-068 |
| Result page | TC-083 | n/a (the task stays in Recent Task) | n/a (no tab bar) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | The Demo's text and video are in the app, not from the CMS | The Demo opened from 「?」 with the network off | TC-024 |
| R-016 | Theme names, order and templates are server-configured in the CMS | The shelf recorded and compared between platforms and runs (no CMS access, Q-4) | TC-005, TC-016 |
| R-045 | Photo minimum and maximum are server-configured per template | Panel text and toasts of two range templates against their labels | TC-029, TC-035 |
| R-058 | The AI uses every picked photo and decides the order | A screen recording of the result made from ten distinct photos | TC-062 |
| R-073 | Exactly the shown price is charged, once | The balance before and after and Mine › Credits › Details | TC-056, TC-057 |
| R-077 | Tasks are stored on the cloud for one year (notice) | The notice text only (retention NOT TESTABLE) | TC-067 |
| R-080 | The generation runs in the cloud, not on the phone | The task finishing after leaving and after closing the app | TC-068, TC-069 |
| R-082 | The credits of a moderation failure are refunded | Mine › Credits › Details refund line (KP-007) | TC-071 |
| R-097 | A screenshot of the result is attached for sending; nothing is submitted by the row | The Send Feedback form, closed without Submit | TC-084 |
| R-098 | Upload and processing times on the server | The app log and the card times, five runs | TC-085 |
| R-099 | Template fields come from the CMS | The same template's name, label and length compared across screens and the result | TC-086 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-032 | template kind 1 Photo | TC-015 |
| R-032 | template kind photo range (2-10 Photos) | TC-014 |
| R-055 | template kind 1 Photo (no ＋, 1/1) | TC-049 |
| R-055 | template kind photo range (＋, n/10) | TC-042 |
| R-071 | Language=English | TC-056, TC-057 |
| R-071 | Language=Traditional Chinese | TC-058, TC-059 |
| R-071 | Aspect Ratio=9:16 | TC-056, TC-058 |
| R-071 | Aspect Ratio=16:9 | TC-057, TC-059 |
| R-071 | 1 Photo template, ratio 9:16 | TC-060 |
| R-071 | 1 Photo template, ratio 16:9 | TC-061 |
| R-070 | app language Traditional Chinese | TC-055 |
{{MUIROWS}}

### Combinations
- Setting Language: English, Traditional Chinese
- Setting Aspect Ratio: 9:16, 16:9

| Combination | Rows |
|---|---|
| Language=English · Aspect Ratio=9:16 | TC-056 |
| Language=English · Aspect Ratio=16:9 | TC-057 |
| Language=Traditional Chinese · Aspect Ratio=9:16 | TC-058 |
| Language=Traditional Chinese · Aspect Ratio=16:9 | TC-059 |

The 1-photo sample has no text (no Language), so its two ratios are rows of their own (TC-060, TC-061). Other languages wait for the list (Q-17).

### Repeated screens

| Board | Screen | What differs | Rows |
|---|---|---|---|
| ds-add-media | Reel Creator / iOS / Add Media · 2-10 Ph | 0/10 empty panel · 1/10 with 「Next」 tapped and the minimum toast · 6/10 minimum reached, 「Next」 blue · 10/10 with the maximum toast | TC-029, TC-030, TC-031, TC-033 |
| ds-add-media | * | The five 「Add Media · Photos 」 copies (name cut with a trailing space) are photos & videos states | same: Photos & Videos template states, analysed in PDRA-701 (pdr/reel-creator-opus); the 2-10 copies are listed in the line above |
| ds-preview | Reel Creator / iOS / Preview · 2-10 Phot | 6/10 normal · 1/10 after a delete below the minimum (red counter, toast, Generate disabled) · 10/10 with ＋ disabled | TC-042, TC-046, TC-048 |
| ds-preview | * | The four 「Preview · Photos & 」 copies: the photos & videos sample, plus the shared states Language menu open, Aspect Ratio menu open, no settings card | same: shared states checked on a photo template by TC-051, TC-052, TC-053; the photos & videos sample itself is PDRA-701 |
| ds-template-preview | * | Nine 「Template Preview · 」 copies: first-time hint, playing, paused, dragging the timeline, 1 Photo info, 2-10 Photos info, Photos & Videos info, description folded, description expanded | same: each copy is one state, checked by TC-010, TC-017, TC-018, TC-015, TC-014, TC-020, TC-021 (the Photos & Videos info is PDRA-701) |

The Design draws every phone in dark only (frame names 「/ Dark」); no light copies, so no appearance variants.

### Domain rules

| Entry | Requirements |
|---|---|
| KP-007 A failed generation refunds its credits | R-082 (TC-071) |
| KP-139 GAI performance: upload time limit | R-098: the limit is 2.5× a video's length; a photo source has none, so the upload is recorded only (TC-085) |
| KP-140 GAI performance: processing time limit | R-098 (TC-085) |
| KP-143 Non-generative AI performance: upload time limit | n/a (Reel Creator makes new video from photos: a GAI task, KP-142) |
| KP-144 Non-generative AI performance: processing time limit | n/a (a GAI task, KP-142) |
{{AND:| KP-066 Android text is held to the Android equivalent of the iOS font | n/a (no text-style rule in this table; it applies to the design check, figma skill) |
}}
### Entry points
- Launcher › 「Reel Creator」 shortcut — primary: Design ds-main-flow and ds-entry-points · ios, android · the full table (every section but the Entry sections) · R-001, R-002
- Launcher › 「AI Magic」 tab › 「AI Creation」 › 「Reel Creator」 card — Design ds-entry-points (「同 Launcher」), PM pm-entry · ios, android · UI pass, Section 「Entry › AI Magic tab › Reel Creator」 · TC-087, TC-088, TC-089 · R-003
- Launcher › 「AI Magic」 › 「My Artwork」 › 「Reel Creator」 row — Design ds-entry-points, PM pm-entry · ios, android · Section 「Entry › My Artwork › Reel Creator」 (an entry to Recent Task and results, not to the Home) · TC-090 · R-004
- Editor (nothing selected) › Global Toolbar › 「AI Magic」 › Reel Creator — toolbar sheet 「2026/11 Auto Reframe」 (7/E), KP-107, no platform note · ios, android · UI pass · TC-091, TC-092, TC-093 · R-005, Q-21
- Editor › main-track photo › Photo Toolbar › 「Effects」 › Reel Creator — toolbar sheet (7/E) · ios, android · UI pass · TC-094, TC-095, TC-096 · R-006, Q-21
- Editor › overlay photo › PIP Photo Toolbar › 「Effects」 › Reel Creator — toolbar sheet (7/E) · ios, android · UI pass · TC-097, TC-098, TC-099 · R-007, Q-21
- Completion notice and push — Design ds-alt-exception: they open the result page only (Section Completion notice, TC-074, TC-076), not an entry to the Home.
- Shared state across entries (pass 9): the first-entry Demo and the first-time hint are kept on the phone, so each other entry's landing row expects the Home directly and no hint.
{{AND:
### System back
- Demo page (first entry): TC-124 closes it to the Home, as ✕.
- Demo page (from 「?」): TC-128 back to the template preview.
- Home: TC-125 back to the Launcher.
- Template preview: TC-126 back to the Home; with the description expanded TC-127 (recorded).
- First-time hint: n/a (it fades within 3 s; Back then acts on the template preview, TC-126).
- Add Media (1 Photo): TC-129; Add Media (photo range): TC-130 back to the template preview.
- Preview page: TC-131 back to Add Media; Language menu TC-132 and Aspect Ratio menu TC-133 close.
- Credit page: TC-134 back to the preview page.
- Recent Task: TC-135 (recorded, Q-6).
- Result page: TC-136 back to Recent Task.
- Send Feedback: TC-137 back to the result page.
- Completion notice: n/a (an in-app banner over another screen; Back acts on that screen).
- Photo-permission prompt: n/a (a system dialog, not the app's).
}}
### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (analysis, both: the Jira tickets' PM and Design links are the spec) | R-001 – R-099 (the whole table) |
| REQ-002 (table, both: MUI in the 26 languages of the product list, no translation sheet) | R-100, R-101 |

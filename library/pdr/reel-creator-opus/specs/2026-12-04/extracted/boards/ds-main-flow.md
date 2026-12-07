# Design — Main Flow · 2-10 Photos

Source: Design Figma https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37776 · board `ds-main-flow` · node 1423:38244 · box x=-2310 y=-3372 w=5556 h=1492 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-04, group d-main, figma-design / qa-dm); no PDF export exists, so no OCR. Columns: y, x (offset from the board's top-left, Figma points), text; [phone] = inside a phone mockup. A note on several lines keeps its line breaks on the lines below it.

```
    40     40  Main Flow · 2-10 Photos（主線）
   110     60  Launcher → Demo（第一次）→ 首頁 shelf → 首次教學 → Template 預覽 → Use → Add Media → Next → 預覽頁 → Generate → Recent Task → View → 結果頁
   270    231  Launcher
   270    706  Demo page（第一次進入）
   270   1181  首頁 · 主題 shelf
   270   1656  Template 預覽 · 首次教學
   270   2131  Template 預覽
   270   2606  Add Media · 2-10 Photos
   270   3081  預覽頁 · 2-10 Photos
   270   3556  Recent Task · Processing
   270   4031  Recent Task · 完成
   270   4506  結果頁
   307    231  ・點功能捷徑格的 Reel Creator（NEW 角標）
   307    231  ・AI Magic 卡片進入相同，見 Entry Points
   307    706  ・只在第一次進入功能時顯示
   307    706  ・之後收在 Template 預覽右上 ?
   307    706  ・點 ✕ 或空白處關閉 → 首頁
   307    706  ・demo 影片在 app 內自動循環
   307   1181  ・不分 tab，每個主題一排
   307   1181  ・卡片 9:16，左右滑動
   307   1181  ・主題名稱、排序、template 由 CMS 設定
   307   1181  ・v1 不做 See all
   307   1181  ・卡片左上不放 input 標籤
   307   1656  ・第一次點 template 時顯示（每台裝置一次）
   307   1656  ・顯示 3 秒後淡出
   307   1656  ・點任一處只關提示，不觸發底下動作
   307   1656  ・直接上下滑：提示消失並切換 template
   307   2131  ・全螢幕播範例影片
   307   2131  ・聲音預設開啟
   307   2131  ・影片載入前用靜態封面擋著
   307   2131  ・上下滑切換同主題 template
   307   2131  ・點畫面暫停（見狀態）
   307   2131  ・右上 ? → Demo
   307   2606  ・只開 Photo
   307   2606  ・張數區間依 template（CMS）
   307   2606  ・已選縮圖序號沿用 Media Room
   307   2606  ・達到最少張數後 Next 可點
   307   3081  ・Your media 第一格 ＋ 開 media picker
   307   3081  ・素材順序由 AI 決定，全部都會用到
   307   3081  ・Language 只在 template 有文字時出現
   307   3081  ・Aspect Ratio 依 template 可選或隱藏
   307   3081  ・兩個都沒有時卡片整個拿掉
   307   3081  ・返回 → Add Media，不保留已選
   307   3081  ・⚠️ 價格 TBD（XX）
   307   3556  ・Generate 後直接進這頁，不跳 toast
   307   3556  ・取代原本 loading 頁
   307   3556  ・credits 不足見 Alternative & Exception
   307   4031  ・完成後卡片出現 View
   307   4031  ・失敗 / Retry / View Details 照 Guideline
   307   4506  ・所有 template 相同
   307   4506  ・Share to ＋ Quick actions
   307   4506  ・右上回饋 icon → Send Feedback（見 Alternative & Exception）
   517   2658  [phone] Add Media
   517   3608  [phone] Reel Creator
   517   4083  [phone] Reel Creator
   522    319  [phone] Try Pro+ 7 days for free
   519    955  [phone] 182
   519   1430  [phone] 182
   519   1905  [phone] 182
   519   2380  [phone] 182
   519   3330  [phone] 182
   556   3572  [phone] Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.
   556   3873  [phone] Select
   556   4047  [phone] Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.
   556   4348  [phone] Select
   564    722  [phone] Cinematic Styles
   564   1197  [phone] Cinematic Styles
   564   3206  [phone] Doodle-Vibes
   595   3230  [phone] 2-10 Photos
   595   3339  [phone] 0:18
   598   2740  [phone] Photo
   612   3692  [phone] 2026/06/06
   612   4167  [phone] 2026/06/06
   630   3692  [phone] Doodle-Vibes
   630   4167  [phone] Doodle-Vibes
   645   2626  [phone] Recents
   648   2846  [phone] TM
   650   3692  [phone] 00:18
   650   4167  [phone] 00:18
   653   3598  [phone] Processing...
   684   3692  [phone] 1 minutes left ...
   686   4330  [phone] View
   692    247  [phone] AI Mini Drama with Seedance 2.0
   696   2631  [phone] 01
   696   2867  [phone] 02
   701    762  [phone] What is Reel Creator?
   728   3097  [phone] Your media
   729   3413  [phone] 6/10
   735    742  [phone] Pick a template, add your media, and AI turns it into a reel.
   774    251  [phone] New Project
   774    369  [phone] Video Edit by Chat
   774    488  [phone] Video
   774    488  [phone] Enhance
   814   2631  [phone] 03
   814   2749  [phone] 04
   834    478  [phone] NEW
   831   1568  點 template
   831   2047  3 秒 / 點擊
   835    722  [phone] Year-End Recap
   835   1197  [phone] Year-End Recap
   884   1098  ✕ / 空白處
   884   3967  完成
   890    246  [phone] Image to Video
   890    334  [phone] Character Motion Swap
   890    422  [phone] Reel
   890    422  [phone] Creator
   890    510  [phone] AI Mini
   890    510  [phone] Drama
   930   1727  [phone] Swipe up and down to switch templates
   932   2749  [phone] 05
   932   2867  [phone] 06
   994    246  [phone] Text to
   994    246  [phone] Video
   994    334  [phone] Auto Edit
   994    422  [phone] Auto
   994    422  [phone] Captions
   994    510  [phone] Photo Enhance
   992   4522  [phone] Share to
  1066    247  [phone] What’s Trending
  1068    509  [phone] View more
  1073   4522  [phone] Shorts
  1073   4598  [phone] Youtube
  1073   4674  [phone] TikTok
  1073   4750  [phone] IG Reels
  1073   4826  [phone] Instagram
  1088   3109  [phone] Language
  1090   3362  [phone] English
  1106    722  [phone] Cool Transition
  1106   1197  [phone] Cool Transition
  1103   2630  [phone] Select 2–10 photos (6/10)
  1105   2913  [phone] Next
  1120   4522  [phone] Quick actions
  1132   1680  [phone] Doodle-Vibes
  1132   2155  [phone] Doodle-Vibes
  1132   3109  [phone] Aspect Ratio
  1134   3362  [phone] 9:16
  1156   1680  [phone] Dreamy close-ups build a cinematic visual story
  1156   2155  [phone] Dreamy close-ups build a cinematic visual story
  1184   1955  [phone] Use
  1184   2430  [phone] Use
  1190    255  [phone] USA Winner
  1190    383  [phone] Team ARG
  1190    511  [phone] USA Cam
  1196   1700  [phone] 2-10 Photos
  1196   1809  [phone] 0:18
  1196   2175  [phone] 2-10 Photos
  1196   2284  [phone] 0:18
  1206   3204  [phone] Generate
  1206   3309  [phone] XX
  1218    239  [phone] Home
  1218    312  [phone] AI Magic
  1218    385  [phone] Template
  1218    457  [phone] Project
  1218    530  [phone] Mine
  1214   4522  [phone] Save
  1214   4606  [phone] Full Edit
  1214   4690  [phone] Add Text
  1214   4774  [phone] Edit Music
  1234    247  [phone] Meme Dance Creator
  1236    509  [phone] View more
```

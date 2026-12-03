# pm-4-gai-alpha

Source: PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-24 · board `pm-4-gai-alpha` · node 2879:24 · box x=0 y=4391 w=2470 h=1094 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-02, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (from the section's top-left), text (one line per text line); [phone] = inside a phone mockup.

```
    50     60  4. GAI 功能遇到透明圖：alpha 提醒
   130     60  問題
   130   1980  Alpha 提醒 dialog（NEW，按鈕與文案 PM 已確認）
   173     72  • GAI（Removal / Enhance）不支援帶透明度的圖；cutout 後的圖層有 alpha，送進去透明處會變全黑或全白  [D1-53]
   193   1052  image focus
   215   1052  點 Removal / Enhance
   245     60  處理（RD 確認可做）
   288     72  • 進 Removal / Enhance 房間前，偵測選取圖片是否帶 alpha（任何來源的圖都偵測）  [D1-53]
   330     72  • 沒有 alpha → 直接進房間（照舊）  [D1-53]
   364   1112  圖片帶 alpha？
   372     72  • 有 alpha → 跳提醒 dialog：透明部分在結果中會變成黑色或白色  [D1-53]
   395   1330  是
   414     72  • dialog 附「Don't show again today」；勾選後當天不再跳，直接進房間  [D1-53]
   456     72  • Cancel → 留在畫布；Continue → 進 Removal / Enhance 房間（按鈕與文案 PM 已確認）  [D1-53]
   483   1472  Alpha dialog
   505   1472  （今天未勾 Don't show）
   488   2030  [phone] Transparent area detected
   510   1338  Continue
   520   1618  Cancel
   524   2030  [phone] This image contains transparent areas. Transparent parts may turn black or white in the result.
   528     72  • 偵測範圍：所有帶 alpha 的圖（含用戶匯入的 PNG），不只 cutout 圖層；這是全 app 全房間的改動，Scrollable Collage 這邊剛好也要支援  [D1-53]
   540   1192  否 / 今天已勾
   603   2058  [phone] Don't show again today
   764   1052  進 Removal / Enhance 房間
   764   1472  留在畫布
```

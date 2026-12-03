# pm-2-cutout

Source: PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2877-2 · board `pm-2-cutout` · node 2877:2 · box x=0 y=1814 w=5193 h=1800 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-02, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (from the section's top-left), text (one line per text line); [phone] = inside a phone mockup.

```
    50     60  2. Cutout（自由圖層 & Template cutout 格）
   124   3312  SCRL 做法
   130     60  A. 自由圖層（Add Layer → Image）
   130   1040  A. 自由圖層 image select：第一顆 Cutout
   130   1510  B. Frame 照片 image select：沒有 Cutout
   130   1980  C. Template cutout 格（未放圖）
   130   2450  C. 選完照片 → 直接 auto cutout
   173     72  • Add image 時不再詢問，直接新增原圖自由圖層  [D1-45]
   181   1358  [phone] ≋
   181   1828  [phone] ≋
   181   2298  [phone] ≋
   181   2768  [phone] ≋
   185   1074  [phone] 9:41
   185   1544  [phone] 9:41
   185   2014  [phone] 9:41
   185   2484  [phone] 9:41
   214   1058  [phone] ‹
   214   1528  [phone] ‹
   214   1998  [phone] ‹
   214   2468  [phone] ‹
   215     72  • 選取自由圖層（image select）→ 下方工具列第一顆改為 Cutout  [D1-45]
   226   1190  [phone] ↶
   226   1230  [phone] ↷
   226   1660  [phone] ↶
   226   1700  [phone] ↷
   226   2130  [phone] ↶
   226   2170  [phone] ↷
   226   2600  [phone] ↶
   226   2640  [phone] ↷
   231   1330  [phone] Export
   231   1800  [phone] Export
   231   2270  [phone] Export
   231   2740  [phone] Export
   257     72  • 點 Cutout → 在本房間內開 Cutout 面板（見第 3 點），自動去背，可再用 Brush / Eraser 修 mask、加 Stroke  [D1-52]
   329     60  B. Frame 內的照片
   372     72  • Frame 內照片即使在 image select 狀態也不支援 Cutout，工具列沒有 Cutout 這顆  [D1-45]
   414     72  • 原「frame 內照片 cutout 後是否壓平」（TBD-11）題目取消  [D1-51]
   456     60  C. Template 的 cutout 格
   477   2070  [phone] +
   477   2540  [phone] +
   499     72  • 未放圖：方形、虛線 stroke ＋ [+] 上加人像剪影 icon  [D1-46]
   520   1076  [phone] a year in pictures
   520   1546  [phone] a year in pictures
   520   2016  [phone] a year in pictures
   520   2486  [phone] a year in pictures
   541     72  • 點格 → Photo Picker → 選完照片直接 auto cutout 放進格子，不帶用戶去畫 mask  [D1-46]
   550   2189  [phone] +
   557   2070  [phone] +
   557   2540  [phone] +
   583     72  • 要調整：用戶自己選取該照片（image select）點 Cutout，才打開 Cutout 面板  [D1-46]
   625     72  • Archer 協助提供 cutout grid 元件，實作方式待討論  [D1-55]
   630   1130  [phone] +
   630   1600  [phone] +
   630   2070  [phone] +
   630   2540  [phone] +
   667     60  D. 不壓平
   710     72  • 自由圖層、template cutout 格的結果都保留 mask，直到儲存（Export）才壓平  [D1-47]
   710   1040  [phone] Image selected
   710   1510  [phone] Image selected
   752     72  • 再點 Cutout → 回 Cutout 面板，先前的 mask 與 Stroke 都保留可再改  [D1-47]
   756   4547  直接
   794     60  E. Cutout 面板內容（參考現有 Cutout 房間）
   837     72  • 保留：Brush / Eraser、Stroke；拿掉：Background  [D1-47]
   865   1852  [phone] PRO
   879     72  • hint bubble（Tap to edit cutout area manually）保留  [D1-54]
   908   2146  [phone] +
   908   2616  [phone] +
   912   1060  [phone] Cutout
   912   1118  [phone] Replace
   912   1176  [phone] Flip H
   912   1234  [phone] Flip V
   912   1292  [phone] Adjust
   912   1350  [phone] Filter
   912   1530  [phone] Replace
   912   1588  [phone] Flip H
   912   1646  [phone] Flip V
   912   1704  [phone] Adjust
   912   1762  [phone] Filter
   912   1820  [phone] Removal
   921     72  • bubble 顏色跟其他地方不一致 → 請 RD / Yvonne 檢查  [D1-54]
   942   1990  [phone] Background
   942   2064  [phone] Layers
   942   2212  [phone] Ratio
   942   2286  [phone] Pages
   942   2460  [phone] Background
   942   2534  [phone] Layers
   942   2682  [phone] Ratio
   942   2756  [phone] Pages
   963     72  • 參考：本段右側「SCRL 做法」（PM 截圖）
  1024   1510  工具列維持原樣（Replace 起頭），不支援 Cutout
  1024   2380  tap 格 → Photo Picker → 選照片
  1104   1040  D. Cutout 面板（只在 image select 點 Cutout 才打開，本房間內）→ 保留 Brush/Eraser、Stroke，拿掉 Background
  1154   1040  Brush / Eraser ✓ 保留
  1154   1330  Stroke ✓ 保留
  1154   1620  Background ✕ 拿掉
  1344   1707  ✕
  1730   1040  hint bubble（Tap to edit cutout area manually）保留；bubble 顏色跟其他地方不一致 → 請 RD / Yvonne 檢查  [D1-54]
```

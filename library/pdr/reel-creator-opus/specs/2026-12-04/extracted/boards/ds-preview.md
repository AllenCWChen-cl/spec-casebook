# Design — Preview

Source: Design Figma https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37776 · board `ds-preview` · node 1427:42078 · box x=-2310 y=1676 w=5556 h=1872 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-04, group d-preview, figma-design / qa-dm); no PDF export exists, so no OCR. Columns: y, x (offset from the board's top-left, Figma points), text; [phone] = inside a phone mockup. A note on several lines keeps its line breaks on the lines below it.

```
    40     40  Preview（預覽頁）
   132     66  共用規則（三種 template 都適用）
   166     66  ・template 縮圖 ＋ 名稱 ＋「類型 · 成片長度」
   166     66  ・Your media 第一格 ＋ → 開 media picker（1 Photo 沒有 ＋ 格）
   166     66  ・素材順序由 AI 決定，所有素材都會用到
   166     66  ・設定卡（Language / Aspect Ratio）三種 template 都不一定有，依 template（CMS）設定
   166     66  ・Language：template 有文字才出現，預設跟隨 app 語系
   166     66  ・Aspect Ratio：可選才出現；不可選就隱藏，使用 template 預設比例
   166     66  ・兩個都沒有 → 整張卡拿掉（見「沒有設定項」）
   166     66  ・返回 → Add Media，不保留已選素材
   166     66  ・⚠️ Generate 價格 TBD（XX）
   166     66  ・影片時間借用 Media Import 的 tag 位置（showTag），不是 showDuration
   410     56  1 Photo
   410   1142  2-10 Photos
   410   3292  Photos & Videos
   636    231  1 Photo
   636   1317  2-10 Photos
   636   1792  刪到低於最少張數（2-10 / Photos & Videos 共用）
   636   2267  達到上限（2-10 / Photos & Videos 共用）
   636   3467  Photos & Videos
   636   3942  Language 展開（共用）
   636   4417  Aspect Ratio 展開（共用）
   636   4892  沒有設定項（共用）
   673    231  ・Your media 1/1，沒有 ＋ 格
   673    231  ・按縮圖 ✕ → 回 Add Media 重選
   673    231  ・示意 template 沒有文字 → 只顯示 Aspect Ratio
   673   1317  ・計數 n/10
   673   3467  ・計數 n/20，影片顯示長度
   673   3942  ・Dropdown/Menu size L，往上開
   673   3942  ・超過 6 列捲動，目前語系打勾
   673   3942  ・⚠️ 語系清單 TBD
   673   4417  ・Dropdown/Menu size S：9:16 / 16:9
   673   4417  ・2 個選項也用浮出選單，不改用 Sheet
   673   4892  ・Language、Aspect Ratio 都不顯示時，設定卡片整個拿掉
   702   1792  ・可以刪，跳 toast：At least {N} photos are required.
   702   1792  ・計數變紅、Generate disable，補回後恢復
   702   2267  ・＋ 格 disable（30% 透明度），刪掉任一個後恢復
   702   2267  ・點 ＋ 跳 toast，文案同 Add Media 選滿再點
   819    480  [phone] 182
   819   1566  [phone] 182
   819   2041  [phone] 182
   819   2516  [phone] 182
   819   3716  [phone] 182
   819   4191  [phone] 182
   819   4666  [phone] 182
   819   5141  [phone] 182
   864    356  [phone] Micro Cinema
   864   1442  [phone] Doodle-Vibes
   864   1917  [phone] Doodle-Vibes
   864   2392  [phone] Doodle-Vibes
   864   3592  [phone] Travel Diary
   864   4067  [phone] Travel Diary
   864   4542  [phone] Travel Diary
   864   5017  [phone] Travel Diary
   895    380  [phone] 1 Photo
   895    462  [phone] 0:08
   895   1466  [phone] 2-10 Photos
   895   1575  [phone] 0:18
   895   1941  [phone] 2-10 Photos
   895   2050  [phone] 0:18
   895   2416  [phone] 2-10 Photos
   895   2525  [phone] 0:18
   895   3616  [phone] Photos & Videos
   895   3749  [phone] 0:20
   895   4091  [phone] Photos & Videos
   895   4224  [phone] 0:20
   895   4566  [phone] Photos & Videos
   895   4699  [phone] 0:20
   895   5041  [phone] Photos & Videos
   895   5174  [phone] 0:20
  1028    247  [phone] Your media
  1029    573  [phone] 1/1
  1028   1333  [phone] Your media
  1029   1649  [phone] 6/10
  1028   1808  [phone] Your media
  1029   2126  [phone] 1/10
  1028   2283  [phone] Your media
  1029   2593  [phone] 10/10
  1028   3483  [phone] Your media
  1029   3791  [phone] 10/20
  1028   3958  [phone] Your media
  1029   4266  [phone] 10/20
  1028   4433  [phone] Your media
  1029   4741  [phone] 10/20
  1028   4908  [phone] Your media
  1029   5216  [phone] 10/20
  1104   3561  [phone] 00:16
  1104   3771  [phone] 00:08
  1104   4036  [phone] 00:16
  1104   4246  [phone] 00:08
  1104   4511  [phone] 00:16
  1104   4721  [phone] 00:08
  1104   4986  [phone] 00:16
  1104   5196  [phone] 00:08
  1123   4115  [phone] English
  1130   3850  點 Language
  1159   1901  [phone] At least 2 photos are required.
  1163   4115  [phone] Japanese
  1180   3491  [phone] 00:25
  1180   3631  [phone] 00:07
  1180   3701  [phone] 00:04
  1180   3771  [phone] 00:46
  1180   3966  [phone] 00:25
  1180   4106  [phone] 00:07
  1180   4176  [phone] 00:04
  1180   4246  [phone] 00:46
  1180   4441  [phone] 00:25
  1180   4581  [phone] 00:07
  1180   4651  [phone] 00:04
  1180   4721  [phone] 00:46
  1180   4916  [phone] 00:25
  1180   5056  [phone] 00:07
  1180   5126  [phone] 00:04
  1180   5196  [phone] 00:46
  1184   1714  ✕ 刪到
  1184   1714  低於下限
  1203   4115  [phone] Traditional Chinese
  1243   4115  [phone] German
  1283   4115  [phone] French
  1323   4115  [phone] Italian
  1351   4632  [phone] 9:16
  1363   4115  [phone] Korean
  1388   1345  [phone] Language
  1388   1820  [phone] Language
  1388   2295  [phone] Language
  1388   3495  [phone] Language
  1388   3970  [phone] Language
  1388   4445  [phone] Language
  1390   1598  [phone] English
  1390   2073  [phone] English
  1390   2548  [phone] English
  1390   3748  [phone] English
  1390   4223  [phone] English
  1391   4632  [phone] 16:9
  1390   4698  [phone] English
  1432    259  [phone] Aspect Ratio
  1434    512  [phone] 9:16
  1432   1345  [phone] Aspect Ratio
  1434   1598  [phone] 9:16
  1432   1820  [phone] Aspect Ratio
  1434   2073  [phone] 9:16
  1432   2295  [phone] Aspect Ratio
  1434   2548  [phone] 9:16
  1432   3495  [phone] Aspect Ratio
  1434   3748  [phone] 9:16
  1432   3970  [phone] Aspect Ratio
  1434   4223  [phone] 9:16
  1432   4445  [phone] Aspect Ratio
  1434   4698  [phone] 9:16
  1506    354  [phone] Generate
  1506    459  [phone] XX
  1506   1440  [phone] Generate
  1506   1545  [phone] XX
  1506   1915  [phone] Generate
  1506   2020  [phone] XX
  1506   2390  [phone] Generate
  1506   2495  [phone] XX
  1506   3590  [phone] Generate
  1506   3695  [phone] XX
  1506   4065  [phone] Generate
  1506   4170  [phone] XX
  1506   4540  [phone] Generate
  1506   4645  [phone] XX
  1506   5015  [phone] Generate
  1506   5120  [phone] XX
  1624   1863  從 ＋ 加到上限
  1624   4143  點 Aspect Ratio
```

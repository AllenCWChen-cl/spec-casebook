# Design — Add Media

Source: Design Figma https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=1423-37776 · board `ds-add-media` · node 1425:37201 · box x=-2310 y=-196 w=5567 h=1772 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-04, group d-media, figma-design / qa-dm); no PDF export exists, so no OCR. Columns: y, x (offset from the board's top-left, Figma points), text; [phone] = inside a phone mockup. A note on several lines keeps its line breaks on the lines below it.

```
    40     40  Add Media
   132     66  共用規則（三種 template 都適用）
   132   1257  ⚠️ 待確認（Photos & Videos 上限）
   166     66  ・來源 Recents ＋ My Cloud；類型列選在 All 時才出現 stock 來源
   166     66  ・已選縮圖序號沿用 Media Room 行為
   166     66  ・到上限後，放不下的縮圖 disable；點了跳 toast 說明原因，一次只跳一個（不會讓使用者選超過）
   166     66  ・Next：達到最少數量後可點；未達最少數量時外觀為 disable，但仍可點，點了跳 toast
   166     66  ・不支援的檔案：素材格 status = unsupported，不能選（⚠️ 條件 TBD：影片過短／過長、≥4K）
   166     66  ・數量與長度上限都依 template（CMS）
   166     66  ・影片時間一律兩位數分鐘（例 00:24 / 01:00 / 01:30），toast 的 {M} 也一樣
   166   1257  1. 限制的是「檔案總數（照片＋影片）」還是「影片數」？目前依 PM spec 用檔案總數
   166   1257  2. 「照片數到上限」toast 用在哪個情境？Photos & Videos template 是否也有照片張數上限
   166   1257  3. 單支影片就超過總長上限時，算「放不下 → disable」還是歸為 Unsupported？
   166   1257  4. toast 句尾統一加「for this template」（照片數 toast 已有），請 PM 確認文案
   410     56  1 Photo
   410    760  2-10 Photos
   410   2908  Photos & Videos
   627    151  1 Photo
   627    825  2-10 Photos · 0/10
   627   1300  未達最少張數 · 點 Next
   627   1775  達到最少張數
   627   2250  選滿 10 張 · 再點素材
   627   2965  Photos & Videos · 0/20
   627   3440  10/20
   627   3915  檔案數已滿
   627   4390  影片時間不夠
   627   4865  兩個都撞到
   664    151  ・只開 Photo，沒有 Next
   664    151  ・點任一張照片 → 直接進預覽頁
   664    825  ・只開 Photo
   664    825  ・panel「Select 2–10 photos (0/10)」
   664   1300  ・Next 外觀為 disable，但仍可點，點了跳 toast
   664   1300  ・At least {N} photos are required.
   664   1775  ・Next 可點進入下一步
   664   2250  ・跳 toast：Up to {N} photos for this template.
   664   2965  ・類型列 All / Video / Photo
   664   2965  ・panel 標題「Select photos & videos」
   664   2965  ・下方計數：{n}/{上限} files · Video {已選總長} / {上限}（兩位數分鐘，例 00:24 / 05:00）
   664   2965  ・含不支援的檔案示意
   664   3440  ・panel 即時顯示檔案數與影片總長
   664   3440  ・縮圖上的影片長度兩位數分鐘（tag 寬度固定）
   664   3440  ・示意上限：20 files、影片總長 01:00
   664   3915  ・未選的縮圖全部 disable（30% 透明度）
   664   3915  ・點 disable 的縮圖 → toast：
   664   3915  ・You can add up to {N} files for this template.
   664   3915  ・Next 可點
   664   4390  ・只有放不下的影片 disable，照片仍可選
   664   4390  ・點 disable 的影片 → toast：
   664   4390  ・Videos can be up to {M} in total for this template.
   664   4390  ・Next 可點
   664   4865  ・這次點的素材同時違反檔案數與影片總長
   664   4865  ・toast：You've reached the limit of {N} files and {M} of video.
   664   4865  ・toast 一次只跳一個，會自動消失
   817    203  [phone] Add Media
   817    877  [phone] Add Media
   817   1352  [phone] Add Media
   817   1827  [phone] Add Media
   817   2302  [phone] Add Media
   817   3017  [phone] Add Media
   817   3492  [phone] Add Media
   817   3967  [phone] Add Media
   817   4442  [phone] Add Media
   817   4917  [phone] Add Media
   898    285  [phone] Photo
   898    959  [phone] Photo
   898   1434  [phone] Photo
   898   1909  [phone] Photo
   898   2384  [phone] Photo
   898   2998  [phone] All
   898   3099  [phone] Video
   898   3200  [phone] Photo
   898   3473  [phone] All
   898   3574  [phone] Video
   898   3675  [phone] Photo
   898   3948  [phone] All
   898   4049  [phone] Video
   898   4150  [phone] Photo
   898   4423  [phone] All
   898   4524  [phone] Video
   898   4625  [phone] Photo
   898   4898  [phone] All
   898   4999  [phone] Video
   898   5100  [phone] Photo
   945    171  [phone] Recents
   945    845  [phone] Recents
   945   1320  [phone] Recents
   945   1795  [phone] Recents
   945   2270  [phone] Recents
   945   2985  [phone] Recents
   945   3081  [phone] My Cloud
   945   3460  [phone] Recents
   945   3556  [phone] My Cloud
   945   3935  [phone] Recents
   945   4031  [phone] My Cloud
   945   4410  [phone] Recents
   945   4506  [phone] My Cloud
   945   4885  [phone] Recents
   945   4981  [phone] My Cloud
   948    391  [phone] TM
   948   1065  [phone] TM
   948   1540  [phone] TM
   948   2015  [phone] TM
   948   2490  [phone] TM
   996   1325  [phone] 01
   996   1800  [phone] 01
   996   2036  [phone] 02
   996   2275  [phone] 01
   996   2511  [phone] 02
   996   3465  [phone] 01
   996   3583  [phone] 02
   996   3940  [phone] 01
   996   4058  [phone] 02
   996   4415  [phone] 01
   996   4533  [phone] 02
   996   4890  [phone] 01
   996   5008  [phone] 02
  1080   3051  [phone] 00:05
  1080   3169  [phone] 00:05
  1080   3287  [phone] 00:05
  1080   3526  [phone] 00:05
  1080   3644  [phone] 00:05
  1080   3762  [phone] 00:05
  1080   4001  [phone] 00:05
  1080   4119  [phone] 00:05
  1080   4237  [phone] 00:05
  1080   4476  [phone] 00:05
  1080   4594  [phone] 00:05
  1080   4712  [phone] 00:05
  1080   4951  [phone] 00:05
  1080   5069  [phone] 00:05
  1080   5187  [phone] 00:05
  1114   1800  [phone] 03
  1114   1918  [phone] 04
  1114   2275  [phone] 03
  1114   2393  [phone] 04
  1114   3465  [phone] 03
  1114   3583  [phone] 04
  1114   3940  [phone] 03
  1114   4058  [phone] 04
  1114   4415  [phone] 03
  1114   4533  [phone] 04
  1114   4890  [phone] 03
  1114   5008  [phone] 04
  1147   3231  [phone] Unsupported File Format
  1147   3706  [phone] Unsupported File Format
  1147   4181  [phone] Unsupported File Format
  1147   4656  [phone] Unsupported File Format
  1147   5131  [phone] Unsupported File Format
  1159   1409  [phone] At least 2 photos are required.
  1159   2351  [phone] Up to 10 photos for this template.
  1159   3989  [phone] You can add up to 20 files for this template.
  1159   4448  [phone] Videos can be up to 01:00 in total for this template.
  1159   4915  [phone] You've reached the limit of 20 files and 01:00 of video.
  1184   1229  選 1 張
  1184   2167  選到 10 張
  1184   3369  選素材
  1188   1697  再選幾張
  1198   3051  [phone] 00:05
  1198   3287  [phone] 00:05
  1198   3526  [phone] 00:05
  1198   3762  [phone] 00:05
  1198   4001  [phone] 00:05
  1198   4237  [phone] 00:05
  1198   4476  [phone] 00:05
  1198   4712  [phone] 00:05
  1198   4951  [phone] 00:05
  1198   5187  [phone] 00:05
  1232   1918  [phone] 05
  1232   2036  [phone] 06
  1232   2393  [phone] 05
  1232   2511  [phone] 06
  1232   3583  [phone] 05
  1232   3701  [phone] 06
  1232   4058  [phone] 05
  1232   4176  [phone] 06
  1232   4533  [phone] 05
  1232   4651  [phone] 06
  1232   5008  [phone] 05
  1232   5126  [phone] 06
  1316   3051  [phone] 00:05
  1316   3169  [phone] 00:05
  1316   3287  [phone] 00:05
  1316   3526  [phone] 00:05
  1316   3644  [phone] 00:05
  1316   3762  [phone] 00:05
  1316   4001  [phone] 00:05
  1316   4119  [phone] 00:05
  1316   4237  [phone] 00:05
  1316   4476  [phone] 00:05
  1316   4594  [phone] 00:05
  1316   4712  [phone] 00:05
  1316   4951  [phone] 00:05
  1316   5069  [phone] 00:05
  1316   5187  [phone] 00:05
  1350   2393  [phone] 07
  1350   3583  [phone] 07
  1350   4058  [phone] 07
  1350   4533  [phone] 07
  1350   5008  [phone] 07
  1385   3464  [phone] Select photos & videos
  1385   3939  [phone] Select photos & videos
  1385   4414  [phone] Select photos & videos
  1385   4889  [phone] Select photos & videos
  1387   3747  [phone] Next
  1387   4222  [phone] Next
  1387   4697  [phone] Next
  1387   5172  [phone] Next
  1403   1324  [phone] Select 2–10 photos (1/10)
  1405   1607  [phone] Next
  1403   1799  [phone] Select 2–10 photos (6/10)
  1405   2082  [phone] Next
  1403   2274  [phone] Select 2–10 photos (10/10)
  1405   2557  [phone] Next
  1411   3464  [phone] 10/20 files · Video 00:30 / 01:00
  1411   3939  [phone] 20/20 files · Video 00:40 / 01:00
  1411   4414  [phone] 12/20 files · Video 00:57 / 01:00
  1411   4889  [phone] 20/20 files · Video 00:58 / 01:00
  1434   3051  [phone] 00:05
  1434   3287  [phone] 00:05
  1434   3526  [phone] 00:05
  1434   3762  [phone] 00:05
  1434   4001  [phone] 00:05
  1434   4237  [phone] 00:05
  1434   4476  [phone] 00:05
  1434   4712  [phone] 00:05
  1434   4951  [phone] 00:05
  1434   5187  [phone] 00:05
  1478   2989  [phone] Select photos & videos
  1496    849  [phone] Select 2–10 photos (0/10)
  1508   2989  [phone] 0/20 files · Video 00:00 / 01:00
  1508   3503  [phone] 00:05
  1508   3794  [phone] 00:05
  1508   3978  [phone] 00:05
  1508   4269  [phone] 00:05
  1508   4453  [phone] 00:05
  1508   4744  [phone] 00:05
  1508   4928  [phone] 00:05
  1508   5219  [phone] 00:05
  1552   3051  [phone] 00:05
  1552   3169  [phone] 00:05
  1552   3287  [phone] 00:05
  1552   3526  [phone] 00:05
  1552   3644  [phone] 00:05
  1552   3762  [phone] 00:05
  1552   4001  [phone] 00:05
  1552   4119  [phone] 00:05
  1552   4237  [phone] 00:05
  1552   4476  [phone] 00:05
  1552   4594  [phone] 00:05
  1552   4712  [phone] 00:05
  1552   4951  [phone] 00:05
  1552   5069  [phone] 00:05
  1552   5187  [phone] 00:05
```

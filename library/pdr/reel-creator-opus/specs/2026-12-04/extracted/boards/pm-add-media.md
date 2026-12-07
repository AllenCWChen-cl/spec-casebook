# PM — Add Media (photos; photos & videos)

Source: PM Figma https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2 · board `pm-add-media` · node 899:2/pm-add-media · box x=1950 y=-200 w=500 h=4200 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-04, group pm-d, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (offset from the board's top-left, Figma points), text; [phone] = inside a phone mockup. A note on several lines keeps its line breaks on the lines below it.

```
  1131     30  Add Media · 照片類 template（到上限時點縮圖）
  1201    425  switch icon
  1262     82  [phone] Add Media
  1343    164  [phone] Photo
  1390     50  [phone] Recents
  1390    146  [phone] My Cloud
  1813    131  [phone] Up to 10 photos for this template.
  1889     46  [phone] Select 2–10 photos
  1889    187  [phone] 2/10
  1888    352  [phone] Next
  2037     42  張數區間依 template（例 2–10），未達下限 Next 置灰
  2113     42  到上限後再點縮圖 → 在 media picker 跳 toast 說明
  2189     42  1 photo template：選 1 張後自動進預覽頁（沒有 Next）
  2265     42  已選縮圖只打勾，不顯示順序編號
  2315     42  沒有相簿權限：沿用現有 flow
  2467     30  Add Media · 照片 + 影片 template
  2506    425  switch icon
  2567     82  [phone] Add Media
  2648     88  [phone] Video
  2648    239  [phone] Photo
  2695     50  [phone] Recents
  2695    146  [phone] My Cloud
  2832    238  [phone] 00:05
  2950    357  [phone] 00:19
  3068    120  [phone] 00:05
  3068    356  [phone] 00:05
  3135     64  [phone] Unsupported format
  3180     46  [phone] Select photos & videos
  3179    352  [phone] Next
  3202     46  [phone] 4/50 files · Video 00:24 / 05:00
  3342     42  不可匯入的檔案蓋 mask，文案 Unsupported format
  3418     42  上限依 template：檔案 < 50、影片總長 < 300s；panel 即時顯示數量與影片總長
  3494     42  置灰：檔案數滿 → 未選的全部置灰；只差影片時間 → 只有放不下的影片置灰
  3570     42  toast 文案（點到被擋的縮圖時跳，一次只跳一個）
  3570     42  • 照片數到上限：Up to {N} photos for this template.
  3570     42  • 檔案數到上限：You can add up to {N} files.
  3570     42  • 影片時間不夠：Videos can be up to {M} min in total.
  3570     42  • 兩個都撞到：You’ve reached the limit of {N} files and {M} min of video.
  3570     42  判斷：看這次點的素材會違反哪些上限；兩個都違反就顯示合併文案。{N}／{M} 依 template
  3932     42  最少 1 個素材
  3982     42  已選縮圖只打勾，不顯示順序編號
  4032     42  TBD · Unsupported format 條件（可能：影片過短／過長、≥4K）
```

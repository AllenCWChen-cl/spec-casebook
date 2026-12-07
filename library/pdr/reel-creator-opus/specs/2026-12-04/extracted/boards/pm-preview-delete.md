# PM — Preview editing (after delete, last item)

Source: PM Figma https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2 · board `pm-preview-delete` · node 899:2/pm-preview-delete · box x=2950 y=3265 w=1550 h=1700 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-04, group pm-f, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (offset from the board's top-left, Figma points), text; [phone] = inside a phone mockup. A note on several lines keeps its line breaks on the lines below it.

```
    25     40  ➡️ 預覽頁編輯
   420     20  ← 來自「預覽 · 照片類」按縮圖上的 X 刪除
   420    515  ← 來自預覽頁：刪到剩 1 個後再點 X
   447     20  照片類 · 刪除素材後
   447    515  照片 + 影片 · 剩 1 個素材（不能再刪）
   490    970  預覽頁：上方大畫面播 template 範例影片；下方是已選素材
   490    970  素材列可 X 刪除；至少保留 1 個，剩 1 個時點 X 跳 toast；點縮圖沒有動作；不能拖曳排序
   490    970  換素材／新增素材：右上角 switch icon → media picker（所有 template 一致，沒有「+」）
   490    970  素材順序一律由 AI 決定（沒有 Auto Arrange）；AI 會用到使用者選的所有素材，不會捨棄
   490    970  Language（旁白配音 + 文字）：純照片 template 沒有；照片 + 影片 template 是否提供依 template 設定；預設跟隨 app UI 語系；點了開 bottom sheet
   490    970  Aspect Ratio 9:16／16:9：是否可選、預設值依 template；成片長度依 template，使用者不能調整
   490    970  低於 template 最少數量時 Generate 置灰，提示 Add N more；credits 不夠按 Generate → credit page
   549    341  [phone] 182
   549    836  [phone] 182
   878    609  [phone] At least 1 photo or video is required.
   917     56  [phone] 00:13
   917    551  [phone] 00:13
   986     36  [phone] Template name
   986    531  [phone] Template name
  1108    137  [phone] Generate
  1108    242  [phone] TBD
  1108    632  [phone] Generate
  1108    737  [phone] TBD
  1322     32  switch icon → Add Media · 照片類
  1322    527  switch icon → Add Media · 照片 + 影片
  1372     32  刪到剩 1 個後不能再刪：點 X 不刪除，跳 toast
  1372    527  所有選的素材都會用到
  1422    527  至少保留 1 個素材：剩 1 個時點 X 不刪除，跳 toast
  1498    527  建議文案 · toast：照片類 At least 1 photo is required.／照片 + 影片 At least 1 photo or video is required.
```

# PM — page notes, local components

Source: PM Figma https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=899-2 · board `pm-notes` · node 899:2/pm-notes · box x=-50 y=-1100 w=4550 h=910 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-04, group pm-a, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (offset from the board's top-left, Figma points), text; [phone] = inside a phone mockup. A note on several lines keeps its line breaks on the lines below it.

```
    68     62  需設計師補正式元件（目前為暫用 local component）
   140     50  Local components（設計師參考）
   711     50  Reel Creator（原 Cinematic Reel Creator）：不分 tab，首頁為主題 shelf（CMS）；template 依 input 分三種：1 張照片、多張照片、照片 + 影片
   711     50  每張 template 卡片標 input（icon + 文字）；v1 不做 See all；點 template 進全螢幕預覽（上下滑切換，影片載入前顯示靜態封面）
   711     50  Add Media 依 template 開 Photo 或 Photo + Video；保留 Recents + My Cloud，關閉 stock；已選只打勾不編號；1 photo template 選 1 張自動進預覽頁
   711     50  流程：Demo → 主題 shelf → 全螢幕預覽 → Use Template → Add Media → 預覽頁 → Generate → Recent Task 顯示 Processing...（不跳 toast）
   711     50  移除原本的 loading 頁（AP 3 段 × 3s、View later、Create another one、We’ll let you know when it’s ready!）
   711     50  結果頁所有 template 一致：Save / Add Text / Edit Music / Full Edit / 分享
   711     50  Recent Task 沿用：Processing → Downloading；Retry / View Details（退點）；雲端保存 1 年；完成通知
```

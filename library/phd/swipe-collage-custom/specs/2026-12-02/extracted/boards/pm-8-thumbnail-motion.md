# pm-8-thumbnail-motion

Source: PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2895-3 · board `pm-8-thumbnail-motion` · node 2895:3 · box x=0 y=8149 w=2306 h=1026 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-02, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (from the section's top-left), text (one line per text line); [phone] = inside a phone mockup.

```
    50     60  8. Template thumbnail 動態  Vivistickers 參考
   130     60  行為
   130   1040  示意：所有 template 同一個 clock，每 1.5 秒一起換頁
   173     72  • Template page 瀑布流的 thumbnail 自動輪播該 template 的各頁，每 1.5 秒換下一張  [D1-56]
   190   1397  0s
   190   1567  1.5s
   190   1737  3.0s
   190   1907  4.5s
   190   2077  6.0s
   215     72  • 最後一頁後回第 1 頁，循環播放  [D1-56]
   257     72  • 換頁動效：slide（往左滑到下一頁）  [D1-56]
   281   1040  Template A（3 頁）
   282   1340  p1/3
   282   1510  p2/3
   282   1680  p3/3
   282   1850  p1/3
   282   2020  p2/3
   299     72  • 只有單頁的 template 不會有動畫，固定顯示第 1 頁  [D1-56]
   341     60  節奏一致（RD handle）
   384     72  • 所有 template 共用同一個計時：同一個時間點一起換頁，不能有的在動、有的靜止  [D1-56]
   415   1040  Template B（5 頁）
   416   1340  p1/5
   416   1510  p2/5
   416   1680  p3/5
   416   1850  p4/5
   416   2020  p5/5
   426     72  • 不同頁數的 template 一起換頁，各自循環自己的頁數  [D1-56]
   468     72  • 捲動列表時新出現的 thumbnail 從第 1 頁開始，但不另起計時：在下一個全域 tick 跟大家一起換到第 2 頁  [D1-56]
   549   1040  Template C（2 頁）
   550   1340  p1/2
   550   1510  p2/2
   550   1680  p1/2
   550   1850  p2/2
   550   2020  p1/2
   683   1040  Template D（1 頁，不動）
   684   1340  p1/1
   684   1510  p1/1
   684   1680  p1/1
   684   1850  p1/1
   684   2020  p1/1
   803   1040  Template E（4 頁）
   827   1040  3.0s 才捲進畫面
   818   1680  p1/4
   818   1850  p2/4
   818   2020  p3/4
   822   1340  不在畫面
   822   1510  不在畫面
   906   1040  peach 框 = 這個 tick 有換頁；藍框 = 剛捲進畫面，從 p1 開始；單頁 template 永遠 p1/1
```

# AI Creative Studio: 9E Add Model List in Custom — context (Figma only)

Source: PM Figma AI Creative Studio (6QzcJRmn3l1HRkg4ePtdOC), page 「9E Add Model List in Custom」 (2873:47), sections
「ORG」 3457:6047 and 「9/9 UPDATE」 3457:6046 · board `pm-model-list-context`. Read for the rules the Inspiration page
relies on (model switch, image limit). Figma text layer from get_metadata. Columns: y, x (points from the section's top-left), text.

```
   100    932  9/E GM add model list, CMS config UI · AI Creative Studio room default at Custom · Layout basically no change, need to add a scroll bar, first view show 5 個完整 model 以及第 6 個的一點點 · Model (TBD, 以 cms 為準): GPT-Image-2 [hot], Seedream 5.0 [new], Nano Banana Pro, Nano Banana 2, Nano Banana 2 Lite [new], Seedream 5.0 Lite, FlUX.2 Pro, FLUX 3(TBD) [new] · CMS type:
  1100    932  9/16 Add model list, CMS config (9/9 update)
  1130    932  UI UX 需要 handle 所選圖片數量超出限制的 case
  1160    932  photo picker & UI 上顯示的圖片數量限制 data from CMS, 但 user 依舊有機會切換到限制不同的 model
  1190    932  超出上限時, 所選圖片數量會變成紅字, 無法生成
  1220    932  photo picker 踩到上限的行為與 current flow 一致
  1250    932  即便已經有 prompt, 圖片超過數量上限, generate btn 依舊 disable
  1150    511  Add your images (0/5)
  1150    900  Add your images (8/5)
```

# AI Creative Studio Inspiration — board notes (spec set 2026-12-02)

Figma only (PM file AI Creative Studio, 6QzcJRmn3l1HRkg4ePtdOC). Texts from get_metadata, layout from the page
screenshot `figma/pm-add-inspiration.png`. No Design or MX file.

## pm-add-inspiration — page 「27 1M Add inspiration」 (3863:53)
Two iPhone frames of AI Creative Studio › 「Custom」 (both 「template_custom」) and one note.
- Frame 3863:495: model 「Banana Pro」 (「NEW」 badge), 「Add your images (0/5)」 empty add box, **「Inspiration」** row
  of square thumbnails (5 drawn, about 3½ visible; the row is wider than the screen and scrolls sideways), each with a
  model icon at its top-left (Banana, GPT, GPT, Banana in the screenshot), 「Prompts」 + 「My Prompt」, input 「Hello」
  with x and 「0/5000」, 「Generate」 (disabled look) with credit 「-6」.
- Frame 3863:688: the same page with 8 photos added on a 5-photo model: 「Add your images (8/5)」, the 8 in red, two
  rows of photos with x buttons, then 「Inspiration」 — the row sits below the added photos.
- Note 3866:290 「Add Inspiration」 (rules):
  - thumbnail ratio 1:1
  - thumbnail 上會放 model icon, 目前只會有 GPT 跟 Banana 兩種 (吃 CMS)
  - tap inspiration 會將 model list 的所選 model 換成推薦的
    - 用戶可以再自己換回他想用的
    - 字數上限在 model 切換時的 handle 不變
  - inspiration 毫無調整就 generate 的, 不記 My Prompt (I2V 亦同)
- Not drawn: what the tap does to the prompt box (KP-006: an inspiration is a suggested prompt), a selected state,
  where I2V shows its inspirations.

### Controls (PDF-read)
Read by eye from the frames (no inventory read; figma-pending.json).
- Inspiration thumbnail (choice set, any one): tap → model switches, prompt filled — TC-005 – TC-010
- Inspiration row (sideways scroll) — TC-002
- 「Model」 dropdown — TC-013, TC-015
- 「Prompts」 input, its x clear button — TC-012, TC-021 (keyboard closed by tapping outside)
- 「My Prompt」 — TC-020 – TC-024
- Photo x (delete) — TC-018
- Add images box — preconditions of TC-011, TC-017
- 「Generate」 — TC-019, TC-021 – TC-024
- Unchanged by this spec (n/a): back, credit pill (+), history icon, 「Custom」 / 「Templates」 tabs

## pm-model-list-context — page 「9E Add Model List in Custom」 (2873:47), context
- ORG note 3415:5880: model list from CMS, first view 5 models + part of the 6th; models (TBD, CMS decides):
  GPT-Image-2 [hot], Seedream 5.0 [new], Nano Banana Pro, Nano Banana 2, Nano Banana 2 Lite [new], Seedream 5.0 Lite,
  FlUX.2 Pro, FLUX 3 (TBD) [new].
- 9/9 UPDATE notes 3457:6044 / 3457:6045: image limit per model from CMS; over the limit the count turns red and
  nothing can be generated; the photo picker at the limit behaves as today; with a prompt, 「Generate」 stays disabled.
  Used for R-014 (an inspiration can switch to a model with a smaller limit).

# AI Creative Studio Inspiration — requirements (android)
Spec: AI Creative Studio Inspiration - PM Figma 3863-53.md (spec set 2026-12-02, Figma only: PM file AI Creative Studio, page 「27 1M Add inspiration」 3863:53; context from page 「9E Add Model List in Custom」 2873:47, sections 「ORG」 and 「9/9 UPDATE」)
Read from the Figma text layer (get_metadata) and the page screenshot; the control inventory is owed (figma-pending.json). No Design or MX file was supplied: the PM mockups are iPhone frames, so the strings they draw (「Inspiration」, 「Prompts」, 「My Prompt」, 「Add your images (n/m)」) are the expected UI text.

## Inspiration row
- R-001 [PM:pm-add-inspiration] AI Creative Studio › 「Custom」 shows an 「Inspiration」 section between 「Add your images (n/m)」 and 「Prompts」: one row of inspiration thumbnails that scrolls sideways (more thumbnails than fit, the last visible one cut at the screen edge).
- R-002 [PM:pm-add-inspiration] Each inspiration thumbnail is square (「thumbnail ratio 1:1」).
- R-003 [PM:pm-add-inspiration] Each thumbnail carries a model icon at its top-left corner; today there are only two icons, GPT and Banana (「目前只會有 GPT 跟 Banana 兩種」).
- R-004 [PM:pm-add-inspiration] The inspirations and their model icons come from the CMS (「吃 CMS」).

## Tap an inspiration
- R-005 [PM:pm-add-inspiration] Tapping an inspiration changes the selected model in the 「Model」 list to the inspiration's recommended model, the one its icon shows (「tap inspiration 會將 model list 的所選 model 換成推薦的」).
- R-009 [PM:pm-add-inspiration; KB: KP-006] Tapping an inspiration puts its prompt into the 「Prompts」 box (an inspiration is a suggested prompt: KP-006), and the counter under the box shows its length against the selected model's limit.
- R-015 [PM:pm-add-inspiration] Tapping an inspiration leaves the photos already added under 「Add your images」 in place (the spec draws the 「Inspiration」 row together with added photos and says nothing removes them; Q-1).

## Model and limits after a tap
- R-007 [PM:pm-add-inspiration] After tapping an inspiration the user can switch the model back to any model they want through the 「Model」 list (「用戶可以再自己換回他想用的」); the prompt stays.
- R-008 [PM:pm-add-inspiration] The prompt character limit is handled on a model switch caused by an inspiration (and on a switch back by hand) exactly as on any model switch today (「字數上限在 model 切換時的 handle 不變」).
- R-014 [PM:pm-model-list-context] When the photos added exceed the selected model's image limit (also after an inspiration switched the model), the count in 「Add your images (8/5)」 turns red and 「Generate」 stays disabled even with a prompt (9/9 update: 「超出上限時, 所選圖片數量會變成紅字, 無法生成」, 「即便已經有 prompt … generate btn 依舊 disable」).
- R-016 [PM:pm-add-inspiration] The price on 「Generate」 follows the model selected after the tap, the same as choosing that model by hand.

## Generate and My Prompt
- R-017 [PM:pm-add-inspiration; KB: KP-036] Generating right after tapping an inspiration uses its prompt and the model then selected.
- R-010 [PM:pm-add-inspiration] An inspiration generated with no adjustment at all is not recorded in 「My Prompt」 (「inspiration 毫無調整就 generate 的, 不記 My Prompt」).
- R-011 [PM:pm-add-inspiration] An inspiration whose prompt the user edited before generating is recorded in 「My Prompt」 like a typed prompt (only unadjusted ones are left out).
- R-012 [PM:pm-add-inspiration] A prompt the user types without any inspiration is still recorded in 「My Prompt」 as before.

## Image to Video
- R-013 [PM:pm-add-inspiration] The same rule holds in Image to Video (「I2V 亦同」): an inspiration generated unchanged is not recorded in 「My Prompt」, an edited one is.

## Flow arrows
None drawn on these boards (arrows.json is empty).

## Open questions
- Q-1 The spec does not draw what a tap does to the 「Prompts」 box and to added photos. Assumption: the inspiration's prompt replaces what the box held (no appending) and the added photos stay. A kept or appended 「Hello」 is recorded as Fail (question). R-009, R-015; TC-008, TC-009, TC-011.
- Q-2 「字數上限在 model 切換時的 handle 不變」 points at today's handling of the prompt limit on a model switch, which this spec set does not restate (cut, red counter or 「Generate」 disabled; the 9E page draws 「0/5000」 for every model). Assumption: the inspiration path behaves exactly as the same text on a switch by hand, and an inspiration prompt is never cut while its recommended model is selected (KP-077). R-008; TC-015, TC-016.
- Q-3 「毫無調整」 does not say which changes count as an adjustment. Assumption: only a change to the prompt text counts; switching the model back by hand, or editing the text back to the identical words, does not, so those generations are not recorded in 「My Prompt」. Any other outcome is recorded as Fail (question) for PM. R-010; TC-023, TC-024.
- Q-5 The icons name only GPT and Banana, while the model list holds several Nano Banana models (Nano Banana Pro, Nano Banana 2, Nano Banana 2 Lite) and GPT-Image-2. Assumption: a GPT icon selects 「GPT-Image-2」 and a Banana icon selects one Nano Banana model set per inspiration in the CMS; the row records which. R-003, R-005; TC-004, TC-005, TC-006.
- Q-6 「I2V 亦同」 does not draw where Image to Video shows inspirations or its 「My Prompt」. Assumption: Image to Video › 「Custom」 › 「Try with inspirations」 and the I2V input page's 「My Prompt」 list, as in today's app. R-013; TC-025, TC-026.

## Added 2026-12-02 — coverage passes and standing inputs
### System back
- AI Creative Studio › 「Custom」 with an inspiration tapped: n/a (the page and its exits are unchanged by this spec; Back leaves as today).
- 「Model」 list: n/a (unchanged by this spec).
- 「My Prompt」 list: n/a (unchanged by this spec; TC-020 – TC-024 only read it).

### Hidden clauses
Pass 9: each clause the screen does not show, how a tester observes it and the rows.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | Inspirations and their model come from the CMS | The thumbnails and icons the app shows, and the model each one selects when tapped | TC-004, TC-005, TC-006 |
| R-010 | An unchanged inspiration is not stored in My Prompt | Opening 「My Prompt」 after the generation | TC-020, TC-023, TC-024 |
| R-013 | The same holds for Image to Video | Opening I2V's 「My Prompt」 after the generation | TC-025, TC-026 |

### Variants
Pass 10: one line per variant.

| Requirement | Variant | Rows |
|---|---|---|
| R-003 | GPT icon | TC-004 |
| R-003 | Banana icon | TC-004 |
| R-005 | Banana-icon inspiration from GPT-Image-2 | TC-005 |
| R-005 | GPT-icon inspiration from a Nano Banana model | TC-006 |
| R-005 | Recommended model already selected | TC-007 |
| R-010 | Inspiration generated unchanged | TC-020 |
| R-010 | Model switched back by hand, prompt unchanged | TC-023 |
| R-010 | Text edited back to the same words | TC-024 |
| R-013 | Image to Video, inspiration unchanged | TC-025 |
| R-013 | Image to Video, inspiration edited | TC-026 |

### Domain rules
Every applicable spec / team rule of knowledge.md.

| Entry | Requirements |
|---|---|
| KP-006 Inspiration | R-009 |
| KP-036 A custom prompt reaches the generator | R-017 |
| KP-019 A burst of Generate taps charges once | n/a (Generate is unchanged by this spec; TC-019 checks one charge for one tap) |
| KP-020 Blue credit button opens Buy Credit | n/a (the credit button is unchanged by this spec) |
| KP-026 History button opens the feature's Artwork tab | n/a (the history button is unchanged by this spec) |
| KP-024 Finished AI images save to their feature tab | n/a (where results are saved is unchanged by this spec) |
| KP-012 Android has one paid mode: VIP = Pro = paid user | n/a (tier is unchanged by this spec; any tier with credits runs the rows) |
| KP-014 AI Exposure is paid-only | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-015 Mine refreshes entitlement after buying Premium | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-016 A one-time free trial is consumed at once | n/a (no free trial is part of this spec) |
| KP-017 Credit Detail lists every AI use with feature name and amounts | n/a (the credit detail is unchanged by this spec; TC-019 reads the balance only) |
| KP-018 Credit Auto Pass keeps its own name in the Detail | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-021 Premium chat quota is higher, not unlimited | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-025 AI Exposure results go to Recent and the AI Exposure tab | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-027 New features' works reach Recent | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-028 Empty Artwork filter shows Nothing yet | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-029 Long-task tiles and completion notifications | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-030 Saved output matches the last preview | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-032 Features opened from Edit Room get the edited image | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-033 Banners and deep links preselect the linked style | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-034 Discover tip bubble lifecycle | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-035 AI Replace: reference image or prompt enables Next | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-037 AI Try-On: no face check on clothing or pets | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-038 AI Group Shot photo picking | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-039 Agent job finished in background shows on return | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-040 Crop tabs keep one consistent state | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-041 Undo, Redo and Reset | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-042 Restored state restores highlight and transform together | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-043 Video Editing template titles keep their look | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-044 Video Editing panels: X discards, V commits | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-045 Audio Range Select close target | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-046 Try-On / Hairstyle Back keeps the style | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-047 Masks survive returning from Artwork or Store | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |
| KP-048 Arabic may keep Western digits | n/a (MUI is its own phase, not part of this draft) |
| KP-049 Localised strings keep their placeholders | n/a (MUI is its own phase, not part of this draft) |
| KP-050 RTL mirrors layout, not only text | n/a (MUI is its own phase, not part of this draft) |
| KP-134 Android Adjustment Undo switches the tab | n/a (other feature or flow: not part of AI Creative Studio Custom inspirations or My Prompt) |

### Request ledger coverage
Every open table entry of requests.md for android.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-017 (the whole table) |

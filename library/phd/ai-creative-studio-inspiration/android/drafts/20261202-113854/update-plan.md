# Update plan — phd/ai-creative-studio-inspiration / android: new table → draft 20261202-113854
## Spec files
- New: AI Creative Studio Inspiration - PM Figma 3863-53.md (Figma-only snapshot of PM page 「27 1M Add inspiration」; context from 「9E Add Model List in Custom」)
## Case changes
- New (26): TC-001 – TC-026 (R-001 – R-017)
## Found by the analysis
- Annotation trace: 3 blocks traced; the 9/9 image-limit rule became R-014 (an inspiration can switch to a model with a smaller image limit) → TC-017, TC-018
- Pass 9 hidden clauses: R-004 (CMS source), R-010 / R-013 (My Prompt not recorded) → observed through the icons and the My Prompt list
- Pass 10 variants: both icons, both switch directions, three kinds of 「no adjustment」, Creative Studio and Image to Video
- Domain knowledge: KP-006 (inspiration = suggested prompt) → R-009; KP-036 → R-017; KP-077 (an inspiration cut by a model looked user-edited) → TC-016
## Not added (value check)
- Model list layout, scroll bar, 「first view 5 models」 (9/E page): context only, not changed by this spec — park — belongs to a Model list table
- Photo picker at the image limit (9/9 note 「與 current flow 一致」): unchanged by this spec — drop
- A selected state on the tapped thumbnail: not drawn and not stated — drop (no row asserts it)
- Inspiration roster per CMS (every inspiration generated once): not asked; the rows use any GPT-icon and any Banana-icon inspiration — drop unless the user wants a per-inspiration run (new_ai_content_testing)
## PM-only rows
- All rows (no Design file supplied): PM-only, no Design frame yet
## Questions for PM
- Q-1 What a tap does to typed text and added photos (replace vs append; photos kept)
- Q-2 Today's prompt-limit handling on a model switch is not restated
- Q-3 What counts as an 「adjustment」 for My Prompt
- Q-5 Which Nano Banana model a Banana icon selects
- Q-6 Where Image to Video shows inspirations and My Prompt

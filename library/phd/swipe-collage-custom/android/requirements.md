# Swipe Collage Custom — requirements (android)
Spec: Swipe Collage Custom - PM Figma 2864-2.md (text snapshot of the PM Figma page 2864:2 「27 1M Swipe Collage supports Custom & Cutout」, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2864-2, read 2026-12-02 on figma-pm / qa1). Figma-only spec set; no Design spec was supplied for this release, so UI strings come from the PM mockups (Q-11).
Base feature: this page changes the Scrollable / Swipe Collage room (the app titles it 「Scrollable Collage」); the unchanged base rules are in the tables of `phd/scrollable-collage`. The page cites the base rules it changes: D2-02 / F10 (defaults), F8 (Adjust / Filter), F6 (frame tap).

## 1. Custom canvas entry (pm-1-custom-entry)
- R-001 [PM:pm-1-custom-entry D1-44] The Template page shows a full-width bar 「Custom my canvas」 (a 「＋」 before it, no 「NEW」 badge: removed in the 2026-12-02 afternoon redraw, REQ-003) at the top of the masonry thumbnail list, above the first row of thumbnails.
- R-002 [PM:pm-1-custom-entry D1-44] Every category tab of the Template page has the 「Custom my canvas」 bar.
- R-003 [PM:pm-1-custom-entry D1-44] The bar is fixed above the first row of thumbnails and scrolls together with the list (it is not pinned to the top).
- R-004 [PM:pm-1-custom-entry D1-44] Tapping 「Custom my canvas」 opens the canvas directly, without the Template Preview.
- R-005 [PM:pm-1-custom-entry D1-44, D2-02] The canvas opened from 「Custom my canvas」 has 1 page, ratio 1:1 and a solid white background, with no frame, text or sticker.
- R-006 [PM:pm-1-custom-entry D1-44] On that canvas the Ratio panel opens with 1:1 selected.
- R-007 [PM:pm-1-custom-entry D1-44] On that canvas the Background panel opens with the white swatch selected.
- R-008 [PM:pm-1-custom-entry D1-44] Every later edit on that canvas (add a page, change the ratio, Add Layer …) works exactly as on a canvas opened from a template.
- R-009 [PM:pm-1-custom-entry D1-44] Tracking records template_guid as 「custom」 for a canvas opened from 「Custom my canvas」, to tell it from a template. On Android the Mixpanel events are written to logcat (KC/KP fact KP-140).
- R-010 [PM:pm-1-custom-entry D2-02, F10] Changed base rule D2-02 / F10: only the Custom entry defaults to 1:1 and white; a canvas opened from a template keeps that template's own ratio and background.
- R-011 [PM: flow arrow pm1-tap https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=pm1-tap] Template Page 「Custom my canvas」 → Canvas · custom 1:1 white (the board's 「tap →」). Walked by: TC-004.

## 8. Template thumbnail motion (pm-8-thumbnail-motion)
- R-012 [PM:pm-8-thumbnail-motion D1-56] A thumbnail on the Template page plays that template's pages by itself, moving to the next page every 1.5 s.
- R-013 [PM:pm-8-thumbnail-motion D1-56] After the last page it goes back to page 1 and keeps looping.
- R-014 [PM:pm-8-thumbnail-motion D1-56] The page change is a slide to the left.
- R-015 [PM:pm-8-thumbnail-motion D1-56] A template with only one page does not animate and always shows page 1.
- R-016 [PM:pm-8-thumbnail-motion D1-56] All thumbnails share one clock: they change page at the same moment; none moves while another stands still.
- R-017 [PM:pm-8-thumbnail-motion D1-56] Templates with different page counts change together, each looping over its own page count (2-page: p1 p2 p1…, 5-page: p1 … p5 p1…).
- R-018 [PM:pm-8-thumbnail-motion D1-56] A thumbnail that scrolls into view starts at page 1 and starts no clock of its own: it moves to page 2 at the next shared tick, together with the others.

## 7. Tapping an empty frame (pm-7-empty-frame)
- R-019 [PM:pm-7-empty-frame D1-50; ruling REQ-002 (Q-12)] Tapping a frame that holds no photo (usually right after opening a template) opens the Photo Picker directly; the chosen photo goes into that frame. Closing the picker without a photo leaves the canvas unchanged and the frame empty (ruling REQ-002, Q-12).
- R-020 [PM:pm-7-empty-frame D1-50, F6] That tap no longer goes through frame select / frame focus first (base rule F6 does not apply to an empty frame).
- R-021 [PM:pm-7-empty-frame D1-50] A long press on an empty frame enters frame select, where the frame can be moved, scaled, deleted or changed.
- R-022 [PM:pm-7-empty-frame D1-50] Tapping a frame that already holds a photo behaves as before (the board writes 「進 image focus」, Q-4).
- R-023 [PM: flow arrow 2880-303 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2880-303] Canvas · empty frame, tap → Photo Picker. Walked by: TC-030.
- R-024 [PM: flow arrow 2880-305 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2880-305] Canvas · empty frame, long press → Canvas · empty frame selected (frame select). Walked by: TC-032.

## 2A. Cutout on a free image layer (pm-2-cutout)
- R-025 [PM:pm-2-cutout D1-45] Add Layer › Image no longer asks anything: the original photo is added at once as a free image layer.
- R-026 [PM:pm-2-cutout D1-45] With a free image layer selected (image select, 「Image selected」), the first tool of the bottom toolbar is 「Cutout」, followed by 「Replace」 「Flip H」 「Flip V」 「Adjust」 「Filter」 ….
- R-027 [PM:pm-2-cutout D1-52] Tapping 「Cutout」 opens the Cutout panel inside this room and removes the background automatically.
- R-028 [PM:pm-2-cutout D1-52] In the Cutout panel the mask can be refined with Brush / Eraser.
- R-029 [PM:pm-2-cutout D1-52] In the Cutout panel a Stroke can be added to the cut-out.

## 2B. Photo in a frame (pm-2-cutout)
- R-030 [PM:pm-2-cutout D1-45] A photo inside a frame does not support Cutout, even in image select: its toolbar has no 「Cutout」 and stays as before, starting with 「Replace」 (「Replace」 「Flip H」 「Flip V」 「Adjust」 「Filter」 「Removal」 PRO …).
- R-031 [PM:pm-2-cutout D1-51] The question 「is a frame photo flattened after cutout」 (TBD-11) is cancelled — NOT TESTABLE: it removes a question, not a behaviour (covered by R-030).

## 2C. Template cutout slot (pm-2-cutout)
- R-032 [PM:pm-2-cutout D1-46] An empty cutout slot of a template is a square with a dashed stroke and a 「+」 with a person-silhouette icon above it.
- R-033 [PM:pm-2-cutout D1-46] Tapping the slot opens the Photo Picker; the chosen photo is cut out automatically and placed in the slot, without taking the user to draw a mask.
- R-034 [PM:pm-2-cutout D1-46] To adjust it the user selects that photo (image select) and taps 「Cutout」; only then does the Cutout panel open.
- R-035 [PM:pm-2-cutout D1-55] Archer provides the cutout grid component; how it is built is still to be discussed — NOT TESTABLE: implementation note (Q-9).
- R-036 [PM: flow arrow 2888-188 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2888-188] Canvas · template cutout slot → Canvas · template cutout slot · auto cutout done (photo chosen in the Picker). Walked by: TC-067.

## 2D. Not flattened (pm-2-cutout)
- R-037 [PM:pm-2-cutout D1-47] The result of a free layer and of a template cutout slot keeps its mask (not flattened) until the work is saved (Export); only then is it flattened.
- R-038 [PM:pm-2-cutout D1-47] Tapping 「Cutout」 again opens the Cutout panel with the earlier mask and Stroke kept, and both can be changed again.

## 2E. Cutout panel content (pm-2-cutout)
- R-039 [PM:pm-2-cutout D1-47] The Cutout panel keeps Brush / Eraser and Stroke from the existing Cutout room and drops Background.
- R-040 [PM:pm-2-cutout D1-54] The hint bubble 「Tap to edit cutout area manually」 is kept in the Cutout panel.
- R-041 [PM:pm-2-cutout, pm-open-items D1-54] The hint bubble's colour differs from other bubbles; RD / Yvonne to check, and day 1 keeps the existing style (Q-8).

## 3. Adjust / Filter / Cutout inside the room (pm-3-in-room-tools)
- R-042 [PM:pm-3-in-room-tools D1-52, F8] In image focus, 「Adjust」, 「Filter」 and 「Cutout」 open their panel at the bottom of the Scrollable Collage room; the app does not jump to another room and back.
- R-043 [PM:pm-3-in-room-tools D1-52] The panel's ✓ applies the change and returns to image focus.
- R-044 [PM:pm-3-in-room-tools D1-52] The panel's ✕ discards this change and returns to image focus.
- R-045 [PM:pm-3-in-room-tools D1-52] 「Removal」 and 「Enhance」 still jump to their GAI room (out of this change's scope).
- R-046 [PM: flow arrow 2879-22 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-22] Changed base rule F8: the old path image focus → Adjust / Filter / Cutout room → back to Collage (drawn crossed out, 「✕ 不再這樣做」) no longer happens. Walked by: TC-075, TC-078.
- R-047 [PM: flow arrow 2879-16 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-16] Canvas · image focus, tap a tool → Adjust / Filter / Cutout panel in this room. Walked by: TC-075.
- R-048 [PM: flow arrow 2879-18 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-18] Panel ✓ / ✕ → Canvas · image focus (result applied). Walked by: TC-076, TC-077.

## 4. Transparent images and GAI tools (pm-4-gai-alpha)
- R-049 [PM:pm-4-gai-alpha D1-53] Before entering the Removal / Enhance room, the app checks whether the selected image has transparency (alpha), whatever its source.
- R-050 [PM:pm-4-gai-alpha D1-53] No alpha: the room opens directly, as before.
- R-051 [PM:pm-4-gai-alpha D1-53] Alpha: a dialog appears, title 「Transparent area detected」, text 「This image contains transparent areas. Transparent parts may turn black or white in the result.」, a checkbox 「Don't show again today」 and the buttons 「Cancel」 / 「Continue」 (buttons and copy confirmed by PM).
- R-052 [PM:pm-4-gai-alpha D1-53; ruling REQ-002 (Q-3)] With 「Don't show again today」 ticked, that tool's dialog does not appear again for the rest of that day: its room opens directly. Removal and Enhance each keep their own tick (ruling REQ-002, Q-3: 「分開」): a tick on one never hides the other's dialog.
- R-053 [PM:pm-4-gai-alpha D1-53] 「Cancel」 closes the dialog and stays on the canvas.
- R-054 [PM:pm-4-gai-alpha D1-53] 「Continue」 opens the Removal / Enhance room.
- R-055 [PM:pm-4-gai-alpha D1-53] Every image with alpha is detected, including a PNG the user imports, not only cut-out layers.
- R-056 [PM:pm-4-gai-alpha D1-53] The check is an app-wide change for every room; Scrollable Collage supports it too (Q-10).
- R-057 [PM: flow arrow 2879-58 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-58] image focus, tap Removal / Enhance → the alpha check. Walked by: TC-090.
- R-058 [PM: flow arrow 2879-59 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-59] Alpha check: no alpha, or ticked today → Removal / Enhance room. Walked by: TC-082, TC-095.
- R-059 [PM: flow arrow 2879-61 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-61] Alpha check: alpha and not ticked today → Alpha dialog. Walked by: TC-090.
- R-060 [PM: flow arrow 2879-63 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-63] Alpha dialog 「Continue」 → Removal / Enhance room. Walked by: TC-092.
- R-061 [PM: flow arrow 2879-65 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-65] Alpha dialog 「Cancel」 → stays on the canvas. Walked by: TC-091.

## 5. Aligning a photo inside its frame (pm-5-frame-align)
- R-062 [PM:pm-5-frame-align D1-48] Alignment guides between elements still work as before.
- R-063 [PM:pm-5-frame-align D1-48] New: dragging a photo inside its frame aligns it to the frame's centre lines and edges: a guide line appears and the photo snaps to it.
- R-064 [PM:pm-5-frame-align D1-48] Scaling a photo inside its frame aligns and snaps the same way.
- R-065 [PM:pm-5-frame-align D1-48] These guides look like the element alignment guides (same colour and thickness).
- R-066 [PM:pm-5-frame-align] Snap distance and whether edges are included follow the existing element alignment rules; the board's drawing is only illustrative (Q-5).

## 6. Mask outside the page (pm-6-offcanvas-mask)
- R-067 [PM:pm-6-offcanvas-mask D1-49] When an element is dragged partly outside the canvas (page), the part outside is covered by a semi-transparent mask, showing it will not be exported.
- R-068 [PM:pm-6-offcanvas-mask D1-49; KB: KP-030] Export writes only what lies inside each page.

## Open questions
- Q-1 The alpha dialog mockup draws its two buttons without words; the flow arrows name them 「Cancel」 and 「Continue」 and the text says they are confirmed by PM. Assumption: grey left 「Cancel」, peach right 「Continue」. (R-051; TC-090)
- Q-2 If the user ticks 「Don't show again today」 and then taps 「Cancel」, does the tick count for the rest of the day? Assumption: none; the row records what the app does and the outcome goes to PM. (R-052, R-053; TC-097)
- Q-4 Tapping a frame that holds a photo 「behaves as before」, but the board writes 「(進 image focus)」 while base rule F6 selects the frame first. Which is it? Assumption: unchanged base F6 behaviour. (R-022; TC-034)
- Q-5 Snap distance and whether the frame's edges (not only its centre lines) snap are 「示意」 on the board and follow the existing element rules. Assumption: centre lines and all four edges snap. (R-063, R-066; TC-112)
- Q-6 「保留 mask 直到儲存（Export）才壓平」: after an Export, can the cut-out's mask still be edited in the project, or is the layer flattened? Assumption: only the saved file is flattened. (R-037; TC-052)
- Q-7 How is an element that crosses the edge between two pages exported: each page only its own part, or does the part outside a page disappear? Assumption: each page holds its own part. (R-068; TC-122)
- Q-8 D1-54: the Cutout hint bubble's colour differs from other bubbles; RD / Yvonne to check, day 1 keeps the existing style. Assumption: the existing Cutout room style. (R-041; TC-045)
- Q-9 D1-55: Archer provides the cutout grid component and its implementation is still to be discussed, so the empty slot's look may change; also which templates hold a cutout slot is not stated (fixture). Assumption: the PM mockup's look. (R-032, R-035; TC-065)
- Q-10 The alpha check is an app-wide change for every room: which rooms and builds get it? This table checks the collage room and the photo editor's Removal only. Assumption: every room. (R-056; TC-100)
- Q-11 No Design spec was supplied for this release; the strings 「Custom my canvas」 and the dialog copy come from the PM mockups. Assumption: the PM wording (the dialog copy is marked PM-confirmed). (R-001, R-051; TC-001, TC-090)
- Q-13 A page added on a Custom canvas: is it 1:1 white like the first page? Assumption: it copies the first page's ratio and background. (R-008; TC-009)
- Q-14 The spec draws no system Back for the Cutout, Adjust and Filter panels, the alpha dialog or an empty frame in frame select. Assumption: Back acts as ✕ / 「Cancel」; for frame select the row records what happens. (R-044, R-053, R-021; TC-131, TC-132, TC-133, TC-134, TC-135)

## Answered questions
- Q-3 — answered by the user, 2026-12-02 (REQ-002): Removal and Enhance keep separate 「Don't show again today」 ticks (「分開」): R-052; TC-095.
- Q-12 — answered by the user, 2026-12-02 (REQ-002): closing the picker leaves the canvas unchanged and the frame empty (「畫布不變，相框維持空的。」): R-019; TC-035.

## Added 2026-12-02 — coverage passes and standing inputs
### Job states
| Job | start/loading | success | failure | retry | leave and return | longest wait |
|---|---|---|---|---|---|---|
| Auto cutout (Cutout panel) | n/a (spec silent) | TC-042 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Auto cutout (template slot) | n/a (spec silent) | TC-067 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Error classes
| Job | any failure |
|---|---|
| Auto cutout | n/a (spec names no error classes) |

### Exit × stage
| Stage | ✓ | ✕ / Cancel | Continue | System back |
|---|---|---|---|---|
| Cutout panel | TC-048 | TC-049 | n/a (no such button) | TC-131 |
| Adjust panel | TC-076 | TC-077 | n/a (no such button) | TC-132 |
| Filter panel | TC-079 | TC-080 | n/a (no such button) | TC-133 |
| Alpha dialog | n/a (no such button) | TC-091 | TC-092 | TC-134 |

### System back
- Template page with the 「Custom my canvas」 bar: base table (phd/scrollable-collage), n/a (unchanged)
- Canvas opened from 「Custom my canvas」: TC-136
- Photo Picker opened from an empty frame: TC-130
- Empty frame in frame select: TC-135
- Cutout panel: TC-131
- Adjust panel: TC-132
- Filter panel: TC-133
- Alpha dialog: TC-134

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | template_guid 「custom」 is sent with the tracking events | logcat Mixpanel lines (KP-140) | TC-012 |
| R-037 | the mask is kept (not flattened) until Export | reopening 「Cutout」 after ✓ and after Export, Undo / Redo | TC-050, TC-052, TC-053, TC-069 |
| R-049 | the transparency check runs before the room opens, for every source | the dialog appearing or not for a cut-out, a slot photo, an imported PNG and a JPG | TC-082, TC-090, TC-098, TC-099 |
| R-052 | the tick lasts for the rest of that day only | moving the phone date one day ahead | TC-094, TC-096 |
| R-052 | each tool keeps its own tick (REQ-002) | ticking on Removal, then opening Enhance | TC-095 |
| R-068 | only what lies inside each page is exported | opening the saved images | TC-011, TC-121, TC-122 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-002 | every category tab | TC-002 |
| R-042 | Adjust | TC-075 |
| R-042 | Filter | TC-078 |
| R-042 | Cutout | TC-042 |
| R-042 | free image layer (Adjust, Filter) | TC-081 |
| R-043 | Adjust ✓ | TC-076 |
| R-043 | Filter ✓ | TC-079 |
| R-043 | Cutout ✓ | TC-048 |
| R-044 | Adjust ✕ | TC-077 |
| R-044 | Filter ✕ | TC-080 |
| R-044 | Cutout ✕ | TC-049 |
| R-049 | Removal | TC-090 |
| R-049 | Enhance | TC-093 |
| R-055 | cut-out free layer | TC-090 |
| R-055 | template cutout slot photo | TC-099 |
| R-055 | imported PNG | TC-098 |
| R-050 | JPG, Removal | TC-082 |
| R-050 | JPG, Enhance | TC-083 |
| R-063 | vertical centre line | TC-110 |
| R-063 | horizontal centre line | TC-111 |
| R-063 | four edges | TC-112 |
| R-064 | scaling | TC-113 |
| R-017 | 2, 3 and 5 pages | TC-022 |
| R-015 | 1 page | TC-021 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-012 Android has one paid mode | R-045, R-049 (Removal / Enhance rows use a Premium account) |
| KP-030 Saved output matches the last preview | R-068 |
| KP-041 Undo, Redo and Reset | R-037 (TC-053) |
| KP-014 | n/a (no job, screen or input of this feature) |
| KP-015 | n/a (no job, screen or input of this feature) |
| KP-016 | n/a (no job, screen or input of this feature) |
| KP-017 | n/a (no job, screen or input of this feature) |
| KP-018 | n/a (no job, screen or input of this feature) |
| KP-019 | n/a (no job, screen or input of this feature) |
| KP-020 | n/a (no job, screen or input of this feature) |
| KP-021 | n/a (no job, screen or input of this feature) |
| KP-024 | n/a (no job, screen or input of this feature) |
| KP-025 | n/a (no job, screen or input of this feature) |
| KP-026 | n/a (no job, screen or input of this feature) |
| KP-027 | n/a (no job, screen or input of this feature) |
| KP-028 | n/a (no job, screen or input of this feature) |
| KP-029 | n/a (no job, screen or input of this feature) |
| KP-032 | n/a (no job, screen or input of this feature) |
| KP-033 | n/a (no job, screen or input of this feature) |
| KP-034 | n/a (no job, screen or input of this feature) |
| KP-035 | n/a (no job, screen or input of this feature) |
| KP-036 | n/a (no job, screen or input of this feature) |
| KP-037 | n/a (no job, screen or input of this feature) |
| KP-038 | n/a (no job, screen or input of this feature) |
| KP-039 | n/a (no job, screen or input of this feature) |
| KP-040 | n/a (no job, screen or input of this feature) |
| KP-042 | n/a (no job, screen or input of this feature) |
| KP-043 | n/a (no job, screen or input of this feature) |
| KP-044 | n/a (no job, screen or input of this feature) |
| KP-045 | n/a (no job, screen or input of this feature) |
| KP-046 | n/a (no job, screen or input of this feature) |
| KP-047 | n/a (no job, screen or input of this feature) |
| KP-048 | n/a (no job, screen or input of this feature) |
| KP-049 | n/a (no job, screen or input of this feature) |
| KP-050 | n/a (no job, screen or input of this feature) |
| KP-134 | n/a (no job, screen or input of this feature) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-068 (the table itself) |
| REQ-002 | R-052, R-019 (Q-3 and Q-12 answered); TC-095, TC-035 |
| REQ-003 | R-001 (「NEW」 badge removed from the PM board); TC-001 |

// Builds requirements.md and draft.csv for phd/swipe-collage-custom (both platforms) from the PM Figma page 2864:2
// 「27 1M Swipe Collage supports Custom & Cutout」 (read 2026-12-02, figma-pm / qa1; Figma-only spec set 2026-12-02).
// Usage: node library/phd/swipe-collage-custom/android/drafts/20261202-160121/build-draft.ts <ios|android> <out dir>
import { writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const platform = process.argv[2] as 'ios' | 'android';
const out = process.argv[3];
if (!['ios', 'android'].includes(platform) || !out) { console.error('Usage: build-draft.ts <ios|android> <out dir>'); process.exit(2); }
const A = platform === 'android';
const URL = 'https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=';
const arrow = (node: string) => `PM: flow arrow ${node} ${URL}${node}`;
const tier = A ? 'Premium (VIP) account, KP-012' : 'Pro account (Pro or Pro+, KP-013)';

// ---------------------------------------------------------------- requirements
const R: [string, string][] = [];
const r = (id: string, text: string) => R.push([id, text]);
const sec: string[] = [];
let req = `# Swipe Collage Custom — requirements (${platform})\nSpec: Swipe Collage Custom - PM Figma 2864-2.md (text snapshot of the PM Figma page 2864:2 「27 1M Swipe Collage supports Custom & Cutout」, ${URL}2864-2, read 2026-12-02 on figma-pm / qa1). Figma-only spec set; no Design spec was supplied for this release, so UI strings come from the PM mockups (Q-11).\nBase feature: this page changes the Scrollable / Swipe Collage room (the app titles it 「Scrollable Collage」); the unchanged base rules are in the tables of \`phd/scrollable-collage\`. The page cites the base rules it changes: D2-02 / F10 (defaults), F8 (Adjust / Filter), F6 (frame tap).\n`;
const head = (t: string) => { req += `\n## ${t}\n`; };
const line = (id: string, src: string, text: string) => { req += `- ${id} [${src}] ${text}\n`; r(id, text); };

head('1. Custom canvas entry (pm-1-custom-entry)');
line('R-001', 'PM:pm-1-custom-entry D1-44', 'The Template page shows a full-width bar 「Custom my canvas」 (a 「＋」 before it, no 「NEW」 badge: removed in the 2026-12-02 afternoon redraw, REQ-003) at the top of the masonry thumbnail list, above the first row of thumbnails.');
line('R-002', 'PM:pm-1-custom-entry D1-44', 'Every category tab of the Template page has the 「Custom my canvas」 bar.');
line('R-003', 'PM:pm-1-custom-entry D1-44', 'The bar is fixed above the first row of thumbnails and scrolls together with the list (it is not pinned to the top).');
line('R-004', 'PM:pm-1-custom-entry D1-44', 'Tapping 「Custom my canvas」 opens the canvas directly, without the Template Preview.');
line('R-005', 'PM:pm-1-custom-entry D1-44, D2-02', 'The canvas opened from 「Custom my canvas」 has 1 page, ratio 1:1 and a solid white background, with no frame, text or sticker.');
line('R-006', 'PM:pm-1-custom-entry D1-44', 'On that canvas the Ratio panel opens with 1:1 selected.');
line('R-007', 'PM:pm-1-custom-entry D1-44', 'On that canvas the Background panel opens with the white swatch selected.');
line('R-008', 'PM:pm-1-custom-entry D1-44', 'Every later edit on that canvas (add a page, change the ratio, Add Layer …) works exactly as on a canvas opened from a template.');
line('R-009', 'PM:pm-1-custom-entry D1-44', `Tracking records template_guid as 「custom」 for a canvas opened from 「Custom my canvas」, to tell it from a template.${A ? ' On Android the Mixpanel events are written to logcat (KC/KP fact KP-140).' : ''}`);
line('R-010', 'PM:pm-1-custom-entry D2-02, F10', 'Changed base rule D2-02 / F10: only the Custom entry defaults to 1:1 and white; a canvas opened from a template keeps that template\'s own ratio and background.');
line('R-011', arrow('pm1-tap'), 'Template Page 「Custom my canvas」 → Canvas · custom 1:1 white (the board\'s 「tap →」). Walked by: TC-004.');

head('8. Template thumbnail motion (pm-8-thumbnail-motion)');
line('R-012', 'PM:pm-8-thumbnail-motion D1-56', 'A thumbnail on the Template page plays that template\'s pages by itself, moving to the next page every 1.5 s.');
line('R-013', 'PM:pm-8-thumbnail-motion D1-56', 'After the last page it goes back to page 1 and keeps looping.');
line('R-014', 'PM:pm-8-thumbnail-motion D1-56', 'The page change is a slide to the left.');
line('R-015', 'PM:pm-8-thumbnail-motion D1-56', 'A template with only one page does not animate and always shows page 1.');
line('R-016', 'PM:pm-8-thumbnail-motion D1-56', 'All thumbnails share one clock: they change page at the same moment; none moves while another stands still.');
line('R-017', 'PM:pm-8-thumbnail-motion D1-56', 'Templates with different page counts change together, each looping over its own page count (2-page: p1 p2 p1…, 5-page: p1 … p5 p1…).');
line('R-018', 'PM:pm-8-thumbnail-motion D1-56', 'A thumbnail that scrolls into view starts at page 1 and starts no clock of its own: it moves to page 2 at the next shared tick, together with the others.');

head('7. Tapping an empty frame (pm-7-empty-frame)');
line('R-019', 'PM:pm-7-empty-frame D1-50; ruling REQ-002 (Q-12)', 'Tapping a frame that holds no photo (usually right after opening a template) opens the Photo Picker directly; the chosen photo goes into that frame. Closing the picker without a photo leaves the canvas unchanged and the frame empty (ruling REQ-002, Q-12).');
line('R-020', 'PM:pm-7-empty-frame D1-50, F6', 'That tap no longer goes through frame select / frame focus first (base rule F6 does not apply to an empty frame).');
line('R-021', 'PM:pm-7-empty-frame D1-50', 'A long press on an empty frame enters frame select, where the frame can be moved, scaled, deleted or changed.');
line('R-022', 'PM:pm-7-empty-frame D1-50', 'Tapping a frame that already holds a photo behaves as before (the board writes 「進 image focus」, Q-4).');
line('R-023', arrow('2880-303'), 'Canvas · empty frame, tap → Photo Picker. Walked by: TC-030.');
line('R-024', arrow('2880-305'), 'Canvas · empty frame, long press → Canvas · empty frame selected (frame select). Walked by: TC-032.');

head('2A. Cutout on a free image layer (pm-2-cutout)');
line('R-025', 'PM:pm-2-cutout D1-45', 'Add Layer › Image no longer asks anything: the original photo is added at once as a free image layer.');
line('R-026', 'PM:pm-2-cutout D1-45', 'With a free image layer selected (image select, 「Image selected」), the first tool of the bottom toolbar is 「Cutout」, followed by 「Replace」 「Flip H」 「Flip V」 「Adjust」 「Filter」 ….');
line('R-027', 'PM:pm-2-cutout D1-52', 'Tapping 「Cutout」 opens the Cutout panel inside this room and removes the background automatically.');
line('R-028', 'PM:pm-2-cutout D1-52', 'In the Cutout panel the mask can be refined with Brush / Eraser.');
line('R-029', 'PM:pm-2-cutout D1-52', 'In the Cutout panel a Stroke can be added to the cut-out.');

head('2B. Photo in a frame (pm-2-cutout)');
line('R-030', 'PM:pm-2-cutout D1-45', 'A photo inside a frame does not support Cutout, even in image select: its toolbar has no 「Cutout」 and stays as before, starting with 「Replace」 (「Replace」 「Flip H」 「Flip V」 「Adjust」 「Filter」 「Removal」 PRO …).');
line('R-031', 'PM:pm-2-cutout D1-51', 'The question 「is a frame photo flattened after cutout」 (TBD-11) is cancelled — NOT TESTABLE: it removes a question, not a behaviour (covered by R-030).');

head('2C. Template cutout slot (pm-2-cutout)');
line('R-032', 'PM:pm-2-cutout D1-46', 'An empty cutout slot of a template is a square with a dashed stroke and a 「+」 with a person-silhouette icon above it.');
line('R-033', 'PM:pm-2-cutout D1-46', 'Tapping the slot opens the Photo Picker; the chosen photo is cut out automatically and placed in the slot, without taking the user to draw a mask.');
line('R-034', 'PM:pm-2-cutout D1-46', 'To adjust it the user selects that photo (image select) and taps 「Cutout»; only then does the Cutout panel open.'.replace('»', '」'));
line('R-035', 'PM:pm-2-cutout D1-55', 'Archer provides the cutout grid component; how it is built is still to be discussed — NOT TESTABLE: implementation note (Q-9).');
line('R-036', arrow('2888-188'), 'Canvas · template cutout slot → Canvas · template cutout slot · auto cutout done (photo chosen in the Picker). Walked by: TC-067.');

head('2D. Not flattened (pm-2-cutout)');
line('R-037', 'PM:pm-2-cutout D1-47', 'The result of a free layer and of a template cutout slot keeps its mask (not flattened) until the work is saved (Export); only then is it flattened.');
line('R-038', 'PM:pm-2-cutout D1-47', 'Tapping 「Cutout」 again opens the Cutout panel with the earlier mask and Stroke kept, and both can be changed again.');

head('2E. Cutout panel content (pm-2-cutout)');
line('R-039', 'PM:pm-2-cutout D1-47', 'The Cutout panel keeps Brush / Eraser and Stroke from the existing Cutout room and drops Background.');
line('R-040', 'PM:pm-2-cutout D1-54', 'The hint bubble 「Tap to edit cutout area manually」 is kept in the Cutout panel.');
line('R-041', 'PM:pm-2-cutout, pm-open-items D1-54', 'The hint bubble\'s colour differs from other bubbles; RD / Yvonne to check, and day 1 keeps the existing style (Q-8).');

head('3. Adjust / Filter / Cutout inside the room (pm-3-in-room-tools)');
line('R-042', 'PM:pm-3-in-room-tools D1-52, F8', 'In image focus, 「Adjust」, 「Filter」 and 「Cutout」 open their panel at the bottom of the Scrollable Collage room; the app does not jump to another room and back.');
line('R-043', 'PM:pm-3-in-room-tools D1-52', 'The panel\'s ✓ applies the change and returns to image focus.');
line('R-044', 'PM:pm-3-in-room-tools D1-52', 'The panel\'s ✕ discards this change and returns to image focus.');
line('R-045', 'PM:pm-3-in-room-tools D1-52', '「Removal」 and 「Enhance」 still jump to their GAI room (out of this change\'s scope).');
line('R-046', arrow('2879-22'), 'Changed base rule F8: the old path image focus → Adjust / Filter / Cutout room → back to Collage (drawn crossed out, 「✕ 不再這樣做」) no longer happens. Walked by: TC-075, TC-078.');
line('R-047', arrow('2879-16'), 'Canvas · image focus, tap a tool → Adjust / Filter / Cutout panel in this room. Walked by: TC-075.');
line('R-048', arrow('2879-18'), 'Panel ✓ / ✕ → Canvas · image focus (result applied). Walked by: TC-076, TC-077.');

head('4. Transparent images and GAI tools (pm-4-gai-alpha)');
line('R-049', 'PM:pm-4-gai-alpha D1-53', 'Before entering the Removal / Enhance room, the app checks whether the selected image has transparency (alpha), whatever its source.');
line('R-050', 'PM:pm-4-gai-alpha D1-53', 'No alpha: the room opens directly, as before.');
line('R-051', 'PM:pm-4-gai-alpha D1-53', 'Alpha: a dialog appears, title 「Transparent area detected」, text 「This image contains transparent areas. Transparent parts may turn black or white in the result.」, a checkbox 「Don\'t show again today」 and the buttons 「Cancel」 / 「Continue」 (buttons and copy confirmed by PM).');
line('R-052', 'PM:pm-4-gai-alpha D1-53; ruling REQ-002 (Q-3)', 'With 「Don\'t show again today」 ticked, that tool\'s dialog does not appear again for the rest of that day: its room opens directly. Removal and Enhance each keep their own tick (ruling REQ-002, Q-3: 「分開」): a tick on one never hides the other\'s dialog.');
line('R-053', 'PM:pm-4-gai-alpha D1-53', '「Cancel」 closes the dialog and stays on the canvas.');
line('R-054', 'PM:pm-4-gai-alpha D1-53', '「Continue」 opens the Removal / Enhance room.');
line('R-055', 'PM:pm-4-gai-alpha D1-53', 'Every image with alpha is detected, including a PNG the user imports, not only cut-out layers.');
line('R-056', 'PM:pm-4-gai-alpha D1-53', 'The check is an app-wide change for every room; Scrollable Collage supports it too (Q-10).');
line('R-057', arrow('2879-58'), 'image focus, tap Removal / Enhance → the alpha check. Walked by: TC-090.');
line('R-058', arrow('2879-59'), 'Alpha check: no alpha, or ticked today → Removal / Enhance room. Walked by: TC-082, TC-095.');
line('R-059', arrow('2879-61'), 'Alpha check: alpha and not ticked today → Alpha dialog. Walked by: TC-090.');
line('R-060', arrow('2879-63'), 'Alpha dialog 「Continue」 → Removal / Enhance room. Walked by: TC-092.');
line('R-061', arrow('2879-65'), 'Alpha dialog 「Cancel」 → stays on the canvas. Walked by: TC-091.');

head('5. Aligning a photo inside its frame (pm-5-frame-align)');
line('R-062', 'PM:pm-5-frame-align D1-48', 'Alignment guides between elements still work as before.');
line('R-063', 'PM:pm-5-frame-align D1-48', 'New: dragging a photo inside its frame aligns it to the frame\'s centre lines and edges: a guide line appears and the photo snaps to it.');
line('R-064', 'PM:pm-5-frame-align D1-48', 'Scaling a photo inside its frame aligns and snaps the same way.');
line('R-065', 'PM:pm-5-frame-align D1-48', 'These guides look like the element alignment guides (same colour and thickness).');
line('R-066', 'PM:pm-5-frame-align', 'Snap distance and whether edges are included follow the existing element alignment rules; the board\'s drawing is only illustrative (Q-5).');

head('6. Mask outside the page (pm-6-offcanvas-mask)');
line('R-067', 'PM:pm-6-offcanvas-mask D1-49', 'When an element is dragged partly outside the canvas (page), the part outside is covered by a semi-transparent mask, showing it will not be exported.');
line('R-068', `PM:pm-6-offcanvas-mask D1-49${A ? '; KB: KP-030' : ''}`, 'Export writes only what lies inside each page.');

// ---------------------------------------------------------------- rows
type Row = { id: string; sec: string; pre: string; act: string; exp: string; pri: string; ref: string; notes?: string };
const rows: Row[] = [];
const S = {
  entry: 'Custom canvas entry', motion: 'Template thumbnail motion', empty: 'Empty frame tap', free: 'Cutout: free image layer',
  frame: 'Cutout: photo in a frame', slot: 'Cutout: template cutout slot', panel: 'In-room Adjust / Filter panels',
  alpha: 'Transparent image warning (Removal / Enhance)', align: 'Photo alignment inside a frame', mask: 'Outside the page and Export',
  back: 'Android system Back',
};
const add = (id: string, s: string, pre: string, act: string, exp: string, pri: string, ref: string, notes = '') => rows.push({ id, sec: s, pre, act, exp, pri, ref, notes });
const TP = 'Template page open (Collage room › 「Scrollable Collage」 banner), first category tab';
const CC = 'Canvas opened from 「Custom my canvas」 (TC-004)';
const TPL = 'A template opened with 「Use Template」, its frames still empty';
const FREE = `1. ${CC}\n2. A photo added with ＋ › 「Image」 (free image layer)`;
const FREEC = `1. ${CC}\n2. A free image layer cut out with 「Cutout」 › ✓ (TC-048)`;
const FR = '1. A template opened with 「Use Template」\n2. A photo placed in one of its frames\n3. That photo in image focus (「Image selected」)';
const PNG = 'A PNG with transparent areas in the phone gallery (fixtures.md)';

add('TC-001', S.entry, TP, 'Look at the top of the thumbnail list', 'A full-width bar 「＋ Custom my canvas」 sits above the first row of thumbnails\nThe bar has no 「NEW」 badge', 'P1', 'R-001', 'Strings from the PM mockup (Q-11). The 「NEW」 badge was removed from the PM board on 2026-12-02 (REQ-003).');
add('TC-002', S.entry, 'Template page open', '1. Tap each category tab in turn, every tab the page shows\n2. On each, look at the top of the list', 'Every category tab shows the 「Custom my canvas」 bar above its first row of thumbnails', 'P2', 'R-002', 'Record the tab names checked.');
add('TC-003', S.entry, TP, '1. Scroll the thumbnail list down by two screens\n2. Scroll back to the top', 'Step 1: the bar scrolls away with the thumbnails (it is not pinned to the top)\nStep 2: the bar is back above the first row', 'P2', 'R-003');
add('TC-004', S.entry, TP, 'Tap 「Custom my canvas」', 'The canvas opens directly\nNo Template Preview is shown in between', 'P1', 'R-004, R-011');
add('TC-005', S.entry, CC, 'Look at the canvas and at 「Pages」', 'The canvas has 1 page\nThe page is square (1:1)\nThe background is solid white\nThere is no frame, text or sticker on it', 'P1', 'R-005');
add('TC-006', S.entry, CC, 'Tap 「Ratio」', 'The Ratio panel opens with 「1:1」 selected', 'P2', 'R-006');
add('TC-007', S.entry, CC, 'Tap 「Background」', 'The Background panel opens with the white swatch selected', 'P2', 'R-007');
add('TC-008', S.entry, CC, '1. Tap 「Ratio」\n2. Choose 「9:16」\n3. Tap ✓', 'The page changes to 9:16 as on a template canvas\nThe background stays white', 'P2', 'R-008');
add('TC-009', S.entry, CC, '1. Tap 「Pages」\n2. Add a page', 'A second page is added as on a template canvas\nThe new page is 1:1 with a white background', 'P2', 'R-008', 'Q-13: the spec does not say what a new page looks like; the row assumes it copies the first page.');
add('TC-010', S.entry, CC, '1. Tap ＋ (Add Layer)\n2. Add a text, a sticker and an image, one after the other', 'Each layer is added as on a template canvas', 'P2', 'R-008');
add('TC-011', S.entry, `1. ${CC}\n2. One image layer added`, '1. Tap 「Export」\n2. Save the result\n3. Open the saved image in the gallery', 'The saved image is square, white, with the image layer as placed on the canvas', 'P1', 'R-008, R-068');
add('TC-012', S.entry, `1. ${A ? 'Logcat capture started (KP-140)' : 'App log capture started'}\n2. Template page open`, '1. Tap 「Custom my canvas」\n2. Tap 「Export」 and save\n3. Pull the log', `The template events of this canvas carry template_guid 「custom」${A ? ' (「[PHD-A][Mixpanel]」 lines)' : ''}`, 'P3', 'R-009', `Hidden clause: tracking. ${A ? 'Observed in logcat (KP-140).' : 'If the iOS log does not print the event, record Blocked (unavailable: tracking not in the log).'}`);
add('TC-013', S.entry, 'Template page open', '1. Open a template whose ratio is not 1:1 and whose background is not white, with 「Use Template」\n2. Tap 「Ratio」\n3. Tap 「Background」', 'Step 2: the template\'s own ratio is selected, not 1:1\nStep 3: the template\'s own background is selected, not white', 'P2', 'R-010', 'Changed base rule D2-02 / F10 applies only to the Custom entry.');
add('TC-014', S.entry, CC, 'Tap ‹', 'The app returns to the Template page as it does from a template canvas', 'P2', 'R-008', 'Leaving the canvas follows the base table (phd/scrollable-collage).');

add('TC-020', S.motion, `1. ${TP}\n2. A template with 3 or more pages in view\n3. Screen recording on`, 'Watch that thumbnail for 10 s without touching the screen', 'It moves to the next page every 1.5 s\nEach change slides to the left\nAfter the last page it shows page 1 again and keeps looping', 'P2', 'R-012, R-013, R-014', 'Evidence: screen recording; time the changes from the recording.');
add('TC-021', S.motion, `1. ${TP}\n2. A template with only 1 page in view\n3. Screen recording on`, 'Watch that thumbnail for 6 s', 'It never moves and always shows page 1', 'P2', 'R-015', 'Evidence: screen recording.');
add('TC-022', S.motion, `1. ${TP}\n2. Templates with 2, 3 and 5 pages in view together (fixtures.md)\n3. Screen recording on`, 'Watch them for 9 s', 'All of them change page at the same moment\nNone moves while another stands still\nThe 2-page one loops p1 p2 p1, the 5-page one p1 to p5 then p1', 'P2', 'R-016, R-017', 'Evidence: screen recording, frame by frame at each tick.');
add('TC-023', S.motion, `1. ${TP}\n2. Screen recording on`, '1. Wait until the visible thumbnails are past page 1\n2. Scroll so a multi-page template comes into view between two ticks\n3. Watch it until the next tick', 'Step 2: the new thumbnail shows page 1\nStep 3: it moves to page 2 at the same moment the others change page', 'P2', 'R-018', 'Evidence: screen recording.');

add('TC-030', S.empty, TPL, 'Tap an empty frame', 'The Photo Picker opens directly\nThe frame is not selected first (no 「Frame selected」)', 'P1', 'R-019, R-020, R-023');
add('TC-031', S.empty, `1. ${TPL}\n2. The Photo Picker opened from an empty frame (TC-030)`, 'Choose a photo', 'The picker closes\nThe photo is placed in the frame that was tapped', 'P1', 'R-019');
add('TC-032', S.empty, TPL, 'Long-press an empty frame', 'The frame enters frame select (「Frame selected」)\nThe Photo Picker does not open', 'P2', 'R-021, R-024');
add('TC-033', S.empty, `1. ${TPL}\n2. An empty frame in frame select (TC-032)`, '1. Drag the frame to a new place\n2. Pinch to scale it\n3. Change the frame\n4. Delete the frame', 'Steps 1–3: the frame moves, scales and changes as for a frame with a photo\nStep 4: the frame is removed', 'P2', 'R-021');
add('TC-034', S.empty, '1. A template opened with 「Use Template」\n2. A photo placed in one of its frames\n3. Nothing selected', 'Tap the frame that holds the photo', 'The app behaves as before this change (base rule F6)\nRecord whether the tap selects the frame or the photo (Q-4)', 'P2', 'R-022', 'Q-4: the board writes 「進 image focus」; base F6 says frame focus first. Any difference from the base table is recorded as a Fail (question) for PM.');
add('TC-035', S.empty, `1. ${TPL}\n2. The Photo Picker opened from an empty frame (TC-030)`, 'Close the Photo Picker without choosing a photo', 'The canvas is back as it was\nThe frame is still empty and not selected', 'P3', 'R-019', 'Ruling REQ-002 (Q-12): the canvas is unchanged and the frame stays empty.');

add('TC-040', S.free, CC, '1. Tap ＋ (Add Layer)\n2. Tap 「Image」\n3. Choose a photo', 'The original photo is added at once as a free image layer\nNo question or dialog appears before it is added', 'P1', 'R-025');
add('TC-041', S.free, FREE, 'Tap the image layer', '「Image selected」 shows\nThe first tool of the bottom toolbar is 「Cutout」\nThe next tools are 「Replace」 「Flip H」 「Flip V」 「Adjust」 「Filter」', 'P1', 'R-026', 'Scroll the toolbar to record every tool after 「Filter」.');
add('TC-042', S.free, `${FREE}\n3. The layer selected`, 'Tap 「Cutout」', 'The Cutout panel opens at the bottom of the same room\nNo other room opens\nThe background of the photo is removed automatically', 'P1', 'R-027, R-042');
add('TC-043', S.free, `${FREE}\n3. The Cutout panel open (TC-042)`, 'Look at the panel\'s tools', 'Brush / Eraser and Stroke are there\nThere is no Background tool', 'P1', 'R-039');
add('TC-044', S.free, `${FREE}\n3. The Cutout panel open (TC-042)`, 'Look at the panel right after it opens', 'The hint bubble 「Tap to edit cutout area manually」 shows', 'P2', 'R-040');
add('TC-045', S.free, `${FREE}\n3. The Cutout panel open with its hint bubble (TC-044)`, 'Compare the hint bubble with the one in the existing Cutout room', 'The bubble has the same style as the existing Cutout room\'s bubble (day-1 style)\nRecord its colour', 'P3', 'R-041', 'Q-8: PM asks RD / Yvonne to check the colour; any change is a later decision.');
add('TC-046', S.free, `${FREE}\n3. The Cutout panel open (TC-042)`, '1. With Brush, paint over a removed area\n2. With Eraser, erase part of the kept area', 'Step 1: the painted area comes back\nStep 2: the erased area is removed\nThe canvas preview follows each stroke', 'P2', 'R-028');
add('TC-047', S.free, `${FREE}\n3. The Cutout panel open (TC-042)`, '1. Tap Stroke\n2. Choose a stroke', 'An outline is drawn around the cut-out', 'P2', 'R-029');
add('TC-048', S.free, `${FREE}\n3. The Cutout panel open with a stroke added (TC-047)`, 'Tap ✓', 'The panel closes\nThe canvas shows the cut-out with its stroke\nThe layer is still selected (image select)', 'P1', 'R-027, R-043');
add('TC-049', S.free, `${FREE}\n3. The Cutout panel open (TC-042)`, '1. Erase part of the photo\n2. Tap ✕', 'The panel closes\nThe layer is back to the photo as it was before 「Cutout」 was tapped', 'P2', 'R-044');
add('TC-050', S.free, FREEC, '1. Select the cut-out layer\n2. Tap 「Cutout」', 'The Cutout panel opens with the earlier mask and stroke\nThe background is not removed again from scratch', 'P1', 'R-037, R-038');
add('TC-051', S.free, `${FREEC}\n3. The Cutout panel reopened (TC-050)`, '1. Paint back part of the photo with Brush\n2. Change the stroke\n3. Tap ✓\n4. Tap 「Cutout」 again', 'Step 3: the canvas shows the new mask and stroke\nStep 4: the panel shows the mask and stroke of step 3', 'P2', 'R-038');
add('TC-052', S.free, FREEC, '1. Tap 「Export」 and save\n2. Open the saved image\n3. Back in the room, select the layer and tap 「Cutout」', 'Step 2: the saved image shows the cut-out with its stroke, as on the canvas\nStep 3: record whether the mask can still be edited (Q-6)', 'P2', 'R-037, R-068', 'Q-6: 「flattened when saved」 may mean only the file. Any outcome of step 3 is recorded as a Fail (question) until PM answers.');
add('TC-053', S.free, FREEC, '1. Tap Undo\n2. Tap Redo', 'Step 1: the layer is back to the photo before the cutout\nStep 2: the cut-out with its stroke is back', 'P2', 'R-037', A ? 'KP-041 Undo / Redo.' : '');

add('TC-060', S.frame, FR, 'Scroll the bottom toolbar from start to end', 'There is no 「Cutout」 anywhere\nThe toolbar starts with 「Replace」, then 「Flip H」 「Flip V」 「Adjust」 「Filter」 「Removal」 (PRO badge)', 'P1', 'R-030');

add('TC-065', S.slot, 'A template with a cutout slot opened with 「Use Template」 (fixtures.md)', 'Look at the empty cutout slot', 'It is a square with a dashed outline\nIt shows a 「+」 with a person-silhouette icon above it', 'P1', 'R-032', 'Q-9: the cutout grid component may still change (D1-55).');
add('TC-066', S.slot, 'A template with a cutout slot opened with 「Use Template」', 'Tap the empty cutout slot', 'The Photo Picker opens', 'P1', 'R-033');
add('TC-067', S.slot, '1. A template with a cutout slot opened with 「Use Template」\n2. The Photo Picker opened from the slot (TC-066)', 'Choose a photo of a person', 'The photo is cut out automatically and placed in the slot\nNo mask-drawing step or Cutout panel opens', 'P1', 'R-033, R-036');
add('TC-068', S.slot, '1. A template with a cutout slot\n2. A photo placed in the slot (TC-067)', '1. Tap the photo in the slot\n2. Tap 「Cutout」', 'Step 1: 「Image selected」 shows and the first tool is 「Cutout」\nStep 2: the Cutout panel opens with the automatic mask', 'P2', 'R-034');
add('TC-069', S.slot, '1. A template with a cutout slot\n2. The slot photo\'s Cutout panel open (TC-068)', '1. Erase part of the person with Eraser\n2. Tap ✓\n3. Tap 「Cutout」 again', 'Step 2: the slot shows the edited cut-out\nStep 3: the panel shows the mask of step 1, still editable', 'P2', 'R-037, R-038');

add('TC-075', S.panel, FR, 'Tap 「Adjust」', 'The Adjust panel opens at the bottom of this room\nNo other room opens', 'P1', 'R-042, R-046, R-047');
add('TC-076', S.panel, `${FR}\n4. The Adjust panel open (TC-075)`, '1. Change one adjustment value\n2. Tap ✓', 'The panel closes and the photo shows the change\nThe photo is still in image focus', 'P1', 'R-043, R-048');
add('TC-077', S.panel, `${FR}\n4. The Adjust panel open (TC-075)`, '1. Change one adjustment value\n2. Tap ✕', 'The panel closes and the photo is as before\nThe photo is still in image focus', 'P2', 'R-044, R-048');
add('TC-078', S.panel, FR, 'Tap 「Filter」', 'The Filter panel opens at the bottom of this room\nNo other room opens', 'P1', 'R-042, R-046');
add('TC-079', S.panel, `${FR}\n4. The Filter panel open (TC-078)`, '1. Choose a filter\n2. Tap ✓', 'The panel closes and the photo shows the filter\nThe photo is still in image focus', 'P1', 'R-043');
add('TC-080', S.panel, `${FR}\n4. The Filter panel open (TC-078)`, '1. Choose a filter\n2. Tap ✕', 'The panel closes and the photo is as before\nThe photo is still in image focus', 'P2', 'R-044');
add('TC-081', S.panel, `${FREE}\n3. The layer selected`, '1. Tap 「Adjust」, change a value, tap ✓\n2. Tap 「Filter」, choose a filter, tap ✓'.replace('1. Tap 「Adjust」, change a value, tap ✓\n2. Tap 「Filter」, choose a filter, tap ✓', '1. Tap 「Adjust」\n2. Change a value\n3. Tap ✓\n4. Tap 「Filter」\n5. Choose a filter\n6. Tap ✓'), 'Steps 1 and 4: each panel opens in this room\nSteps 3 and 6: each change shows on the free layer', 'P2', 'R-042, R-043');
add('TC-082', S.panel, `1. ${tier}\n2. A JPG photo (no transparency) in a frame, in image focus`, 'Tap 「Removal」', 'The Removal room opens directly\nNo transparency dialog appears', 'P2', 'R-045, R-050, R-058');
add('TC-083', S.panel, `1. ${tier}\n2. A JPG photo (no transparency) in a frame, in image focus`, 'Scroll the toolbar and tap 「Enhance」', 'The Enhance room opens directly\nNo transparency dialog appears', 'P2', 'R-045, R-050');

const AL = `1. ${tier}\n2. ${FREEC.replace(/^1\. /, '').replace(/\n2\. A /, ', with a ')}\n3. The cut-out layer selected\n4. 「Don't show again today」 not ticked today`;
add('TC-090', S.alpha, AL, 'Tap 「Removal」', 'A dialog appears with the title 「Transparent area detected」\nThe text reads 「This image contains transparent areas. Transparent parts may turn black or white in the result.」\nA checkbox 「Don\'t show again today」, not ticked\nThe buttons 「Cancel」 and 「Continue」', 'P1', 'R-049, R-051, R-057, R-059', 'Q-1: the mockup draws the two buttons without words; the flow names them Cancel / Continue.');
add('TC-091', S.alpha, `${AL}\n5. The transparency dialog open (TC-090)`, 'Tap 「Cancel」', 'The dialog closes\nThe canvas stays, with the layer still selected\nNo room opens', 'P1', 'R-053, R-061');
add('TC-092', S.alpha, `${AL}\n5. The transparency dialog open (TC-090)`, 'Tap 「Continue」', 'The Removal room opens with the cut-out image', 'P1', 'R-054, R-060');
add('TC-093', S.alpha, AL, '1. Tap 「Enhance」\n2. Tap 「Cancel」\n3. Tap 「Enhance」 again\n4. Tap 「Continue」', 'Step 1: the transparency dialog appears\nStep 2: the canvas stays\nStep 4: the Enhance room opens', 'P2', 'R-049, R-053, R-054');
add('TC-094', S.alpha, AL, '1. Tap 「Removal」\n2. Tick 「Don\'t show again today」\n3. Tap 「Continue」\n4. Return to the canvas\n5. Tap 「Removal」 again', 'Step 3: the Removal room opens\nStep 5: no dialog appears\nStep 5: the Removal room opens directly', 'P1', 'R-052, R-058');
add('TC-095', S.alpha, `${AL.replace('\n4. 「Don\'t show again today」 not ticked today', '')}\n4. 「Don't show again today」 ticked for Removal and continued today (TC-094)\n5. Not ticked for Enhance today`, '1. Tap 「Enhance」\n2. Tick 「Don\'t show again today」\n3. Tap 「Continue」\n4. Return to the canvas\n5. Tap 「Enhance」 again', 'Step 1: the transparency dialog appears (the Removal tick does not cover Enhance)\nStep 3: the Enhance room opens\nStep 5: no dialog appears\nStep 5: the Enhance room opens directly', 'P2', 'R-052, R-058', 'Ruling REQ-002 (Q-3): Removal and Enhance keep separate ticks. Runs after TC-093 (one-way state).');
add('TC-096', S.alpha, `${AL.replace('\n4. 「Don\'t show again today」 not ticked today', '')}\n4. 「Don't show again today」 ticked yesterday (phone date moved one day ahead after TC-094)`, 'Tap 「Removal」', 'The transparency dialog appears again', 'P3', 'R-052', 'Hidden clause 「today」: move the phone date one day ahead (or run the next day); restore the date after.');
add('TC-097', S.alpha, AL, '1. Tap 「Removal」\n2. Tick 「Don\'t show again today」\n3. Tap 「Cancel」\n4. Tap 「Removal」 again', 'Step 3: the canvas stays\nStep 4: record whether the dialog appears (Q-2)', 'P2', 'R-052, R-053', 'Q-2: the spec does not say whether a tick with Cancel counts. Any outcome of step 4 is recorded as a Fail (question) until PM answers. Run before TC-094 on a day with no tick (one-way state).');
add('TC-098', S.alpha, `1. ${tier}\n2. ${PNG}\n3. That PNG placed in a frame of a template, in image focus\n4. No tick today`, 'Tap 「Removal」', 'The transparency dialog appears', 'P2', 'R-055', 'Variant: imported PNG, not a cutout.');
add('TC-099', S.alpha, `1. ${tier}\n2. A cut-out photo in a template cutout slot (TC-067), in image focus\n3. No tick today`, 'Tap 「Removal」', 'The transparency dialog appears', 'P2', 'R-055', 'Variant: template cutout slot.');
add('TC-100', S.alpha, `1. ${tier}\n2. ${PNG}\n3. No tick today`, '1. Open the PNG in the photo editor (Edit)\n2. Tap 「Removal」', 'The transparency dialog appears there too', 'P3', 'R-056', 'Q-10: the check is app-wide; this table checks one room outside the collage.');

add('TC-110', S.align, FR, 'Drag the photo inside its frame until its centre nears the frame\'s vertical centre line', 'A guide line appears on the vertical centre line\nThe photo snaps to it', 'P2', 'R-063', 'Evidence: screen recording of the whole drag.');
add('TC-111', S.align, FR, 'Drag the photo inside its frame until its centre nears the frame\'s horizontal centre line', 'A guide line appears on the horizontal centre line\nThe photo snaps to it', 'P2', 'R-063', 'Evidence: screen recording of the whole drag.');
add('TC-112', S.align, FR, '1. Drag the photo until its left edge nears the frame\'s left edge\n2. Repeat for the right, top and bottom edges', 'Steps 1–2: at each edge a guide line appears and the photo snaps to the edge', 'P2', 'R-063, R-066', 'Q-5: edges are assumed to snap. Evidence: screen recording.');
add('TC-113', S.align, FR, 'Pinch to scale the photo inside its frame until its edge nears a frame edge or its centre a centre line', 'A guide line appears\nThe photo snaps while scaling', 'P2', 'R-064', 'Evidence: screen recording of the whole pinch.');
add('TC-114', S.align, `${FR}\n4. A sticker on the page`, '1. Drag the sticker next to another element until a guide shows\n2. Drag the photo inside its frame until a guide shows', 'Step 1: the element guide still appears and snaps\nStep 2: the frame guide has the same colour and thickness as the element guide of step 1', 'P2', 'R-062, R-065');

add('TC-120', S.mask, `1. ${CC}\n2. A sticker on the page`, 'Drag the sticker so half of it lies outside the page', 'The part outside the page is covered by a semi-transparent mask\nThe part inside looks normal', 'P2', 'R-067');
add('TC-121', S.mask, `1. ${CC}\n2. A sticker half outside the page (TC-120)`, '1. Tap 「Export」 and save\n2. Open the saved image', 'Only the part of the sticker inside the page is in the saved image', 'P2', 'R-068');
add('TC-122', S.mask, `1. ${CC}\n2. A second page added\n3. A sticker placed across the edge between page 1 and page 2`, '1. Tap 「Export」 and save\n2. Open the saved images', 'Each page\'s image holds only the part of the sticker inside that page\nRecord whether page 2 shows the other half (Q-7)', 'P3', 'R-068', 'Q-7: the spec does not say how an element across two pages is exported.');

if (A) {
  add('TC-130', S.back, '1. Template page open\n2. The Photo Picker opened from an empty frame (TC-030)', 'Press system Back', 'The picker closes and the canvas is back with the frame still empty', 'P2', 'R-019', 'System Back (KP-098).');
  add('TC-131', S.back, `${FREE}\n3. The Cutout panel open with a mask change (TC-042)`, 'Press system Back', 'The panel closes as with ✕: the change is discarded and the layer stays selected', 'P2', 'R-044', 'Q-14: the spec draws no Back; the row assumes it acts as ✕.');
  add('TC-132', S.back, `${FR}\n4. The Adjust panel open with a change`, 'Press system Back', 'The panel closes as with ✕: the change is discarded, the photo stays in image focus', 'P2', 'R-044', 'Q-14.');
  add('TC-133', S.back, `${FR}\n4. The Filter panel open with a filter chosen`, 'Press system Back', 'The panel closes as with ✕: the filter is discarded, the photo stays in image focus', 'P2', 'R-044', 'Q-14.');
  add('TC-134', S.back, `${AL}\n5. The transparency dialog open (TC-090)`, 'Press system Back', 'The dialog closes as with 「Cancel」 and the canvas stays', 'P2', 'R-053', 'Q-14.');
  add('TC-135', S.back, '1. A template opened with 「Use Template」\n2. An empty frame in frame select (TC-032)', 'Press system Back', 'Record what system Back does (deselects the frame, or the leave flow of the base table)', 'P3', 'R-021', 'Q-14: any outcome is recorded as a Fail (question) until PM answers.');
  add('TC-136', S.back, CC, 'Press system Back', 'The app leaves the canvas as with ‹ (TC-014)', 'P2', 'R-008', 'Leaving follows the base table.');
}

// ---------------------------------------------------------------- open questions and grids
req += `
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
${A ? '- Q-14 The spec draws no system Back for the Cutout, Adjust and Filter panels, the alpha dialog or an empty frame in frame select. Assumption: Back acts as ✕ / 「Cancel」; for frame select the row records what happens. (R-044, R-053, R-021; TC-131, TC-132, TC-133, TC-134, TC-135)\n' : ''}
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
| Stage | ✓ | ✕ / Cancel | Continue |${A ? ' System back |' : ''}
|---|---|---|---|${A ? '---|' : ''}
| Cutout panel | TC-048 | TC-049 | n/a (no such button) |${A ? ' TC-131 |' : ''}
| Adjust panel | TC-076 | TC-077 | n/a (no such button) |${A ? ' TC-132 |' : ''}
| Filter panel | TC-079 | TC-080 | n/a (no such button) |${A ? ' TC-133 |' : ''}
| Alpha dialog | n/a (no such button) | TC-091 | TC-092 |${A ? ' TC-134 |' : ''}
${A ? `
### System back
- Template page with the 「Custom my canvas」 bar: base table (phd/scrollable-collage), n/a (unchanged)
- Canvas opened from 「Custom my canvas」: TC-136
- Photo Picker opened from an empty frame: TC-130
- Empty frame in frame select: TC-135
- Cutout panel: TC-131
- Adjust panel: TC-132
- Filter panel: TC-133
- Alpha dialog: TC-134
` : ''}
### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | template_guid 「custom」 is sent with the tracking events | ${A ? 'logcat Mixpanel lines (KP-140)' : 'the app log after a log pull (Blocked when the event is not printed)'} | TC-012 |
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
${A ? `| KP-012 Android has one paid mode | R-045, R-049 (Removal / Enhance rows use a Premium account) |
| KP-030 Saved output matches the last preview | R-068 |
| KP-041 Undo, Redo and Reset | R-037 (TC-053) |
${['KP-014', 'KP-015', 'KP-016', 'KP-017', 'KP-018', 'KP-019', 'KP-020', 'KP-021', 'KP-024', 'KP-025', 'KP-026', 'KP-027', 'KP-028', 'KP-029', 'KP-032', 'KP-033', 'KP-034', 'KP-035', 'KP-036', 'KP-037', 'KP-038', 'KP-039', 'KP-040', 'KP-042', 'KP-043', 'KP-044', 'KP-045', 'KP-046', 'KP-047', 'KP-048', 'KP-049', 'KP-050', 'KP-134'].map(k => `| ${k} | n/a (no job, screen or input of this feature) |`).join('\n')}
` : `| KP-013 iOS has two paid modes: Pro and Pro+ | R-045, R-049 (Removal / Enhance rows use a Pro account) |
| KP-016 A one-time free trial is consumed at once | n/a (no free trial in this feature) |
`}
### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-068 (the table itself) |
| REQ-002 | R-052, R-019 (Q-3 and Q-12 answered); TC-095, TC-035 |
| REQ-003 | R-001 (「NEW」 badge removed from the PM board); TC-001 |
`;

// ---------------------------------------------------------------- write
const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const header = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
// --base <approved cases.csv>: mark rows unchanged / modified / new against the approved table (an update draft).
const baseAt = process.argv.indexOf('--base');
const base = new Map<string, string>();
if (baseAt > 0) {
  const txt = readFileSync(process.argv[baseAt + 1], 'utf8').replace(/^﻿/, '');
  const recs: string[][] = []; let rec: string[] = [], cell = '', inq = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (inq) { if (c === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else inq = false; } else cell += c; }
    else if (c === '"') inq = true; else if (c === ',') { rec.push(cell); cell = ''; }
    else if (c === '\n') { rec.push(cell.replace(/\r$/, '')); recs.push(rec); rec = []; cell = ''; } else cell += c;
  }
  if (cell || rec.length) { rec.push(cell); recs.push(rec); }
  for (const r of recs.slice(1)) if (r[0]) base.set(r[0], r.slice(0, 8).join('\u0001'));
}
const REASON: Record<string, string> = {
  'TC-095': 'REQ-002 (Q-3 answered): Removal and Enhance keep separate ticks, so Enhance still shows the dialog after a Removal tick',
  'TC-035': 'REQ-002 (Q-12 answered): the assumption is now the ruling; note updated',
  'TC-001': 'REQ-003: the PM board no longer draws the 「NEW」 badge on the Custom my canvas bar (Figma re-read 2026-12-02)',
};
const change = (x: Row): string[] => {
  if (!base.size) return ['new', 'New table from the PM Figma page 2864:2 (2026-12-02)'];
  const cur = [x.id, x.sec, x.pre, x.act, x.exp, x.pri, x.ref, x.notes ?? ''].join('\u0001');
  if (!base.has(x.id)) return ['new', REASON[x.id] ?? 'New row'];
  return base.get(x.id) === cur ? ['unchanged', ''] : ['modified', REASON[x.id] ?? 'Updated'];
};
const csv = [header.join(','), ...rows.map(x => [x.id, x.sec, x.pre, x.act, x.exp, x.pri, x.ref, x.notes ?? '', ...change(x)].map(q).join(','))].join('\n') + '\n';
writeFileSync(join(out, 'requirements.md'), req);
writeFileSync(join(out, 'draft.csv'), csv);
console.log(`${platform}: ${R.length} requirements, ${rows.length} rows`);

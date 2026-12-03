// requirements.md of draft 20261202-091844 (REQ-027): the approved Android requirements plus Batch Edit phase 2
// (PM Figma page 584:2617, right half 「1/M support new features」, spec set 2026-12-02).
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-091844/build-req.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let md = readFileSync(join(here, '..', '..', 'requirements.md'), 'utf8').replace(/\r\n/g, '\n');
const URL = (n: string) => `https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=${n.replace(':', '-')}`;
const swap = (from: string | RegExp, to: string) => { const before = md; md = md.replace(from, to); if (md === before) throw new Error(`not found: ${from}`); };
const after = (line: RegExp, text: string) => { const m = md.match(line); if (!m) throw new Error(`no line ${line}`); const i = md.indexOf(m[0]) + m[0].length; md = md.slice(0, i) + text + md.slice(i); };

// header
after(/\*\*Re-read 2026-11-18 \(REQ-019\):\*\*[^\n]*\n/, `
**Phase 2, 27 1M (REQ-027, 2026-12-02):** spec set 2026-12-02 = the PM Figma page 584:2617 「27 1M UI/UX optimization &
Support new features」, right half 「1/M support new features」 only (sections 594:1044 notice, 594:1047 Spec - Flow,
596:2356 Spec - UI), read through figma-pm (qa1) in one inventory call. \`[PM:p2-<board>; <rule IDs>]\` = a board of that set
(\`specs/2026-12-02/extracted/boards/\`). Phase 2 adds Filter, Text, Sticker and Background Art rooms, paid-content rules,
photo removal (delete mode) and a Discard Dialog in every feature room. The Design file has no phase-2 frames yet, so every
phase-2 row is PM-only (pass 7) and needs a 1/M build; rows changed by phase 2 say what an 11/E build shows. The left half
(「UI/UX Optimization」) is outside this request.
`);

// requirements changed by phase 2
swap(/(- R-001 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** also the Launcher Batch edit shortcut (R-242).\n`);
swap(/(- R-003 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** seven tools (R-244); an 11/E build keeps three.\n`);
swap(/(- R-022 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** the shortcut opens the Picker directly on 「Batch」 (D0-04c, R-242); Q-15 now covers only the deeplink.\n`);
swap(/(- R-030 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** seven buttons (R-244).\n`);
swap(/(- R-033 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** photos are still never added, but a long press opens delete mode (R-272 – R-277).\n`);
swap(/(- R-085 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** with a change made, ✕ first asks in the feature-room Discard Dialog (R-247).\n`);
swap(/(- R-102 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** with a change made, ✕ first asks in the feature-room Discard Dialog (R-247).\n`);
swap(/(- R-130 \[[^\n]*)\n/, `$1 **1/M (REQ-027):** copy and results as R-247 (「Changes made in this tool will be lost.」; 「Discard」 drops every parameter).\n`);

const P2 = `
## Phase 2 (27 1M) — entry and Batch Edit Room
- R-242 [PM:p2-flow-entry; D0-01, D0-04b, D0-04c] The feature keeps the name 「Batch Edit」. Entries: the Launcher 「Edit」 Picker (opens on 「Single」, can switch to 「Batch」) and the Launcher Batch edit shortcut, whose Picker opens directly on 「Batch」; 「Next」 → Batch Edit Room.
- R-243 [PM:p2-flow-entry; D0-02] Success metrics: entry ratio, save ratio and each new feature's use in batch. — NOT TESTABLE: analytics.
- R-244 [PM:p2-ui-room; D1-01] The main screen's bottom bar has seven buttons in this order: 「Crop & Rotate」 → 「Adjustment」 → 「AI Enhance」 → 「Filter」 → 「Text」 → 「Sticker」 → 「Background」 (the 11/E three unchanged, the four new ones after them).
- R-245 [PM:p2-ui-room; DR-01, DR-02] The four new tools have the Edit Room icons and contents: the same categories, paid marks and ⊕ objects.
- R-246 [PM:p2-ui-room; DR-03] Every 11/E rule holds in the new rooms: 「All」 (Apply to all) is a one-shot button that copies the current photo's setting over the other photos; each room keeps one Undo / Redo / Reset history shared by all photos; on the main screen each photo keeps its own Undo / Redo, one room visit ended with ✓ being one step.

## Delete photo
- R-272 [PM:p2-ui-delete; 刪除 D1-01] A long press on a thumbnail of the strip opens delete mode: a delete button (×) at the top right of every thumbnail.
- R-273 [PM:p2-ui-delete; 刪除 D1-11] In delete mode a small oval 「Done」 sits at the front of the strip; tapping it leaves delete mode.
- R-274 [PM:p2-ui-delete; 刪除 D1-09, 刪除 D1-18] × opens a dialog saying the photo will leave the batch and its edits cannot be recovered: 「Remove this photo?」 / 「This photo will be removed from this batch, and its edits can't be recovered.」 / 「Remove」 / 「Cancel」, with a checkbox 「Don't show again today」.
- R-275 [PM:p2-ui-delete; 刪除 D1-09] 「Remove」 takes the photo and its edits out of the batch (it is no longer saved); 「Cancel」 keeps it.
- R-276 [PM:p2-ui-delete; 刪除 D1-10] 「Don't show again today」 is shared by Batch Edit Room and the feature rooms: ticked in either, the dialog does not appear in either for the rest of the day (× removes at once).
- R-277 [PM:p2-ui-delete; 刪除 D1-02] Every feature room's thumbnail strip has the same delete mode (× and 「Done」).

## Feature-room Discard Dialog
- R-247 [PM:p2-ui-room, p2-ui-delete; DR-03, 刪除 D1-07, 刪除 D1-08, 刪除 D1-15] In every feature room (Crop & Rotate, Adjustment, AI Enhance, Filter, Text, Sticker, Background Art), ✕ after an edit opens a Discard Dialog styled like Batch Edit Room's: 「Discard changes?」 / 「Changes made in this tool will be lost.」 / 「Discard」 / 「Keep Editing」. 「Discard」 drops every change of the room; 「Keep Editing」 stays in the room. With no edit ✕ returns at once.

## Filter room
- R-262 [PM:p2-ui-filter, p2-flow-filter; DR-02] The Filter room is the Edit Room Filter: strength slider, categories (Basic / Pure / Warm …) and 「Custom Filter」; bottom ✕, Reset, Undo, Redo, ✓.
- R-263 [PM:p2-ui-filter] Filter thumbnails use the CMS images, not the user's photo (the flow callout says 「縮圖一律用第 1 張預覽」: Q-24).
- R-264 [PM:p2-ui-filter; DR-01d] Custom Filter: the source photo is picked as today; 「All」 applies the same extracted filter at the same strength; free today (no IAP, no credits).
- R-265 [PM:p2-ui-filter, p2-flow-filter; DR-04d] 「All」 applies the same filter and strength to every other photo with the toast 「Applied to N photos」; there is no object selection, and 「All」 follows the 11/E Adjustment states (R-234).

## Text room
- R-248 [PM:p2-ui-room, p2-flow-text; DR-01c] 「Text」 first opens the Text / Text bubble menu (as Edit Room); 「Text」 opens the Text Room.
- R-249 [PM:p2-ui-text; DR-02] The Text Room is the Edit Room's: 「Preset」 / 「Font」 / 「Style」; paid presets are marked.
- R-250 [PM:p2-ui-text; DR-04] 「All」 can be tapped only when no object is selected.
- R-251 [PM:p2-ui-text; DR-04d] With an object selected 「All」 is disabled; tapping it shows the toast 「Deselect to apply to all」.
- R-252 [PM:p2-ui-text; DR-04e] 「All」 copies the whole object layer: Text, Text Bubble and the Stickers and Photos added with ⊕.
- R-253 [PM:p2-ui-text; DR-04b] Each copied object keeps its position relative to the photo, is sized by the photo's short side, and keeps content, style, rotation and mirroring.
- R-254 [PM:p2-ui-text; DR-04f] An object that would fall outside a photo is scaled down in proportion until it fits and pushed inwards.
- R-255 [PM:p2-ui-text; DR-03] After 「All」 the toast reads 「Applied to N photos」 (N = every photo but the current one; the drawn 「Applied to 19 photos」 is a 20-photo batch) and 「All」 returns to disabled (as 11/E).
- R-256 [PM:p2-ui-text; DR-04c] The other photos' own objects are replaced as a whole set.
- R-257 [PM:p2-ui-text; DR-04c] With no object on the current photo 「All」 is disabled, so one tap cannot clear the other photos.
- R-258 [PM:p2-ui-text; DR-01c] ⊕ keeps all four of today's items: 「Add Photo」 / 「Add Text」 / 「Add Text Bubble」 / 「Add Sticker」; Add Photo is for a logo or watermark on a whole batch.
- R-259 [PM:p2-ui-text; DR-03] The Text and Sticker rooms' own Undo / Redo become one history per room shared by all photos.

## Sticker room
- R-260 [PM:p2-ui-sticker, p2-flow-sticker; DR-04, DR-04e] The Sticker Room follows the Text Room rules: disabled while an object is selected, the whole layer, relative position and short-side size, scaled down when outside, the whole set replaced.
- R-261 [PM:p2-ui-sticker; DR-02] Its content is the Edit Room Sticker panel; paid stickers are marked; 「Sticker」 opens it directly.

## Background Art room
- R-266 [PM:p2-ui-bgart; D1-05] Background Art keeps today's 「Background」 / 「Template」 tabs; Template also supports 「All」 (the template on every photo, each with its own cutout).
- R-267 [PM:p2-ui-bgart, p2-flow-bgart; D1-03] 「All」 copies only which background was chosen; every photo uses its own automatic cutout; Brush / Eraser changes are not carried over.
- R-268 [PM:p2-ui-bgart, p2-notice; DR-02c, DR-02d] Stock images (Getty / iStock, Pexels) are Premium-only in batch: applying one to N photos counts N times; a Free user tapping 「All」 gets the upgrade dialog / paywall and the other photos are not changed (single editing gives Free users one a day; batch differs on purpose).
- R-269 [PM:p2-ui-bgart, p2-flow-bgart; D1-04] A photo where no subject is detected gets no background and stays as it is; its thumbnail shows a red !, and the toast reads 「N photos skipped: no subject detected」 (drawn: 「2 photos skipped: no subject detected」; RD feasibility to be confirmed).

## Paid content
- R-270 [PM:p2-ui-iap, p2-notice, p2-flow-delete; DR-02b, D5-02] Paid content (Text presets, Stickers, Filters …) is blocked when ✓ is tapped in the feature room, which opens the existing Premium IAP page (as Edit Room); 「All」 is never blocked (try before buy).
- R-271 [PM:p2-ui-iap; DR-02c] Background Art stock images are the exception: a Free user is blocked at 「All」 (R-268).
`;
swap('\n## Save\n', `${P2}\n## Save\n`);

// Open questions
swap(/- Q-15 Where do the Launcher[^\n]*\n/, `- Q-15 Where does the deeplink \`phd://navigate/page?name=batch_edit\` land (Photo Picker on 「Batch」?)? The 1/M overview (D0-04c, REQ-027) now says the Launcher shortcut opens the Picker on 「Batch」 (TC-022); the deeplink is still unstated. Assumption: the same; TC-152 records it. (R-022)\n`);
after(/- Q-23 [^\n]*\n/, `- Q-24 Filter thumbnails: the Spec - UI note says 「縮圖用 CMS load 的, 不用用戶自己的圖片」, the flow callout says 「縮圖一律用第 1 張預覽」. Which one? Assumption: the CMS images (the UI note). (R-263, TC-196)
- Q-25 The PM note 「⭐ waiting time?」 on Background Art: what shows while each photo's cutout runs after 「All」, and how long may it take? Assumption: a progress indicator, the QA wait rule holds; the row records the time. (R-267, TC-242)
- Q-26 Removing photos: which photo becomes current when the current one is removed, and what happens near the smallest batch (2 → 1 photo)? Assumption: the next photo becomes current; the rows record it. (R-275, TC-183, TC-184)
- Q-27 DR-03 names one shared Reset in each room, but not its reach: does Reset in the Filter room clear the current photo or every photo, and is it a history step? Assumption: none; TC-201 records it.
- Q-28 Only the Text Room is drawn: does the Text bubble room follow the same 「All」 rules? Assumption: yes. (R-248, R-252, TC-219)
- Q-29 Background Art: the spec draws only the skipped toast. Does a plain 「All」 show 「Applied to N photos」 like the other rooms? Assumption: yes; TC-241 records it. (R-267)
- Q-30 「套 N 張算 N 次」 for stock backgrounds: counted against what (licence, usage quota), and where can a tester see it? Assumption: one use per photo; TC-246 records the app log. (R-268)
- Q-31 Does the strip stay in delete mode after 「Cancel」 or 「Remove」? Assumption: it stays until 「Done」. (R-273, R-275, TC-181)
- Q-32 Free user, stock background, 「All」 blocked: does photo 1 keep the stock background it shows (single editing allows one a day)? Assumption: none; TC-247 records it. (R-268)
`);

// grids
swap("the processing mask and the saving dialog. Rows record what Back does.", "the processing mask and the saving dialog. Rows record what Back does (TC-137 – TC-149; phase 2: TC-210, TC-226, TC-237, TC-239, TC-252, TC-256, TC-257, TC-258).");
swap('| Batch save | TC-122 |', '| Background Art 「All」 (cutouts) | TC-242 | TC-241 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-245 | n/a (spec silent) | n/a (spec silent) | TC-242 | TC-241 |\n| Batch save | TC-122 |');
swap('| Saving | n/a (no control) |', `| Filter room, changed | TC-205 | n/a (not on this screen) | TC-258 | n/a (spec silent) |
| Text room, changed | TC-225 | n/a (not on this screen) | TC-226 | n/a (spec silent) |
| Sticker room, changed | TC-236 | n/a (not on this screen) | TC-237 | n/a (spec silent) |
| Background Art room, changed | TC-251 | n/a (not on this screen) | TC-252 | n/a (spec silent) |
| Delete mode / Remove dialog | TC-179, TC-181 | n/a (not tested in delete mode) | TC-256, TC-257 | n/a (spec silent) |
| Saving | n/a (no control) |`);
swap('- Manual pixel input with keyboard → keyboard first: TC-149\n', `- Manual pixel input with keyboard → keyboard first: TC-149
- Text / Text bubble menu → closes the menu: TC-210
- Filter / Text / Sticker / Background Art rooms, changed → as ✕ (Discard Dialog): TC-258, TC-226, TC-237, TC-252
- Premium IAP page from a feature room ✓ → back to the room: TC-239
- Delete mode → as 「Done」: TC-256; Remove dialog → as 「Cancel」: TC-257
- Text edit keyboard (✎) → keyboard first: TC-220 (Done / outside)
`);
swap(/(\| R-238 \| folding[^\n]*\n)/, `$1| R-264 | Custom Filter is free today | credit balance and no IAP page after ✓ | TC-203 |
| R-268 | a stock background on N photos counts N times | app log after a log pull (Q-30) | TC-246 |
| R-275 | a removed photo's edits are dropped and it is not saved | Batch Save page count and the gallery files | TC-182 |
`);
swap('| R-012 | 「AI Enhance」 shortcut picker | TC-006 |\n', `| R-012 | 「AI Enhance」 shortcut picker | TC-006 |
| R-247 | Crop & Rotate | TC-067, TC-253, TC-255 |
| R-247 | Adjustment | TC-080, TC-254 |
| R-247 | AI Enhance | TC-100, TC-171 |
| R-247 | Filter | TC-204, TC-205 |
| R-247 | Text | TC-224, TC-225 |
| R-247 | Sticker | TC-235, TC-236 |
| R-247 | Background Art | TC-250, TC-251 |
| R-277 | Crop & Rotate | TC-185 |
| R-277 | Adjustment | TC-186 |
| R-277 | AI Enhance | TC-187 |
| R-277 | Filter | TC-188, TC-192 |
| R-277 | Text | TC-189 |
| R-277 | Sticker | TC-190 |
| R-277 | Background Art | TC-191 |
| R-276 | ticked in Batch Edit Room | TC-193 |
| R-276 | ticked in a feature room | TC-194 |
| R-270 | Text preset | TC-227 |
| R-270 | Sticker | TC-238 |
| R-270 | Filter | TC-206 |
| R-268 | Premium user | TC-246 |
| R-268 | Free user | TC-247, TC-248 |
| R-260 | selected object | TC-230 |
| R-260 | whole layer | TC-233 |
| R-260 | relative position and short side | TC-231 |
| R-260 | scaled down when outside | TC-232 |
| R-260 | whole set replaced | TC-233 |
| R-257 | Text | TC-211 |
| R-257 | Sticker | TC-229 |
| R-266 | Background tab | TC-241 |
| R-266 | Template tab | TC-244 |
`);
const arrows: [string, string, string, string][] = [
  ['R-278', '595:2431', 'Text Room ✓ → Batch Edit Room', 'TC-223'],
  ['R-279', '595:2434', 'Sticker Room ✓ → Batch Edit Room', 'TC-234'],
  ['R-280', '606:1908', 'Picker 「Batch」 「Next」 → Batch Edit Room (seven tools)', 'TC-018'],
  ['R-281', '595:2440', 'Background Art Room ✓ → Batch Edit Room', 'TC-249'],
  ['R-282', '606:1911', 'Main 「Text」 → Text / Text bubble menu', 'TC-208'],
  ['R-283', '606:1917', 'Text Room: tap a text object → selected, 「All」 disabled', 'TC-212'],
  ['R-284', '606:1920', 'Text Room 「All」 → 「Applied to N photos」', 'TC-213'],
  ['R-285', '609:1932', 'Text menu 「Text」 → Text Room', 'TC-209'],
  ['R-286', '606:1902', 'Launcher 「Edit」 → Photo Picker on 「Single」', 'TC-001'],
  ['R-287', '606:1923', 'Main 「Sticker」 → Sticker Room', 'TC-228'],
  ['R-288', '606:1905', 'Picker tab 「Batch」 → Batch tab', 'TC-005'],
  ['R-289', '644:2134', 'Filter Room ✓ → Batch Edit Room', 'TC-202'],
  ['R-290', '606:1926', 'Main 「Filter」 → Filter Room', 'TC-195'],
  ['R-291', '606:1929', 'Filter Room 「All」 → 「Applied to N photos」', 'TC-197'],
  ['R-292', '606:1932', 'Main 「Background」 → Background Art Room', 'TC-240'],
  ['R-293', '606:1938', 'Background Art 「All」 → skipped photos marked !', 'TC-245'],
  ['R-294', '701:1670', 'Feature room ✓ with paid content → Premium IAP; ✓ / close returns (red line)', 'TC-238'],
];
swap(/(- R-241 \[DS: flow arrow 16:13763[^\n]*\n)/, `$1${arrows.map(([r, n, e, t]) => `- ${r} [PM:p2 flow arrow ${n.replace(":", "-")} ; DS: flow arrow ${n.replace(":", "-")} ${URL(n)} ; Req: REQ-027] ${e}. Walked by: ${t}.`).join('\n')}\n`);
swap('| REQ-020 | R-090,', `| REQ-027 | R-242 – R-294 (phase 2, 27 1M: PM page 584:2617 right half; TC-178 – TC-257 new; TC-018, TC-022, TC-023, TC-028, TC-067, TC-080, TC-100, TC-140, TC-141 modified) |\n| REQ-020 | R-090,`);
// Q-15 onwards were appended after the ledger table (outside 「## Open questions」, so the Cases page never listed them): move them in
{
  const i = md.indexOf('### Request ledger coverage');
  const tail = md.slice(i).split('\n');
  const isQ = (l: string) => /^- Q-\d+ /.test(l);
  const qs = tail.filter(isQ);
  md = md.slice(0, i) + tail.filter(l => !isQ(l)).join('\n').replace(/\n+$/, '\n');
  swap('\n## Answered questions', `\n${qs.join('\n')}\n\n## Answered questions`);
}
writeFileSync(join(here, 'requirements.md'), md);
console.log('requirements.md written');

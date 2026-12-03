// requirements.md of draft 20261202-160346 (REQ-030): approved v13 plus the PM Figma delete sections of 2026-12-02;
// also adds the 19 flow arrows of 「Spec - Flow」 703:4440 to the spec set's arrows.json.
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-160346/build-req.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const table = join(here, '..', '..');
const src = existsSync(join(table, 'history', 'v13-requirements.md')) ? join(table, 'history', 'v13-requirements.md') : join(table, 'requirements.md');
let md = readFileSync(src, 'utf8').replace(/\r\n/g, '\n');
const swap = (from: string | RegExp, to: string) => { const before = md; md = md.replace(from, to); if (md === before) throw new Error(`not found: ${from}`); };
const line = (id: string) => { const m = md.match(new RegExp(`^- ${id} [^\\n]*$`, 'm')); if (!m) throw new Error(id); return m[0]; };
const setLine = (id: string, text: string) => swap(line(id), text);
const T = 'PMF:p2-del-ui';

// ---- delete photo: changed
setLine('R-272', `- R-272 [PM:p2-ui-delete; ${T}; 刪除 D1-01, D1-20] A long press on any thumbnail of the strip opens delete mode: a delete button (×) at the top right of every thumbnail.`);
setLine('R-273', `- R-273 [PM:p2-ui-delete; ${T}; 刪除 D1-11, D1-19] In delete mode a small oval 「Done」 sits at the front of the strip; tapping it leaves delete mode. After 「Remove」 or 「Cancel」 the strip stays in delete mode until 「Done」 (D1-19 and the red Cancel arrows; answers Q-31).`);
setLine('R-275', `- R-275 [PM:p2-ui-delete; ${T}; 刪除 D1-09, D1-13; ruling REQ-028] 「Remove」 takes the photo and its edits out of the batch (it is no longer saved); 「Cancel」 keeps it. When the current photo is removed, the photo to its right becomes current; when it was the last photo, the one to its left (Q-26 answered, D1-13).`);
setLine('R-276', `- R-276 [PM:p2-ui-delete; ${T}; 刪除 D1-10] 「Don't show again today」 is shared by Batch Edit Room and the feature rooms: ticked in either, the dialog does not appear in either for the rest of the day (× removes at once); the tick is cleared at 00:00 and the dialog shows again.`);
setLine('R-277', `- R-277 [PM:p2-ui-delete; ${T}; 刪除 D1-02] Every feature room's thumbnail strip has the same delete mode (× and 「Done」) and the same Delete Confirm Dialog; Crop & Rotate and AI Enhance are named explicitly (drawn on Adjustment).`);

// ---- delete photo: new
swap(/(^- R-277 [^\n]*\n)/m, `$1- R-295 [${T}; 刪除 D1-03, D1-04] Removal is permanent (no trash) and is no Undo / Redo step, on the main screen and in a feature room: Undo / Redo never bring a removed photo back, and the Undo / Redo of other edits work as before.
- R-296 [${T}; 刪除 D1-05, D1-16, D1-17] With 2 photos left, removing one switches to the single-photo Edit Room (today's Edit Room) on the remaining photo, with the toast 「Switched to single photo editing」; that photo's confirmed (✓) edits come along. In a feature room the room is confirmed (auto ✓) before the switch.
- R-297 [${T}; 刪除 D1-08, D1-12] In a feature room, 「Discard」 drops the room's edits but never brings back photos removed in that visit.
- R-298 [${T}; 刪除 D1-14] In a feature room, removing photos alone is no edit: ✕ returns straight to Batch Edit Room with no Discard Dialog.
- R-299 [PMF:p2-del-flow; 刪除 D1-06] Home on the main screen after any edit opens the Batch Edit Discard Dialog (as R-034), also from a batch with photos removed; 「Keep Editing」 returns to the room as it was, 「Discard」 goes to the Launcher. Whether a removal alone counts as an edit here is not stated (Q-33).
- R-300 [PMF:p2-del-flow; 刪除 D2-01, D2-02, D3-01] Input (Photo Picker Batch tab, at most 20 photos) and output (Batch Save page) stay those of 26'11/E Batch Edit; deleting changes no credits (the batch shows none, R-113). — NOT TESTABLE: nothing new to observe; input and output are checked by the 11/E rows (R-012, R-151, R-153).
`);

// ---- flow arrows of the delete section
const ARROWS: [string, string, string, string][] = [
  ['703-9000', 'thumb 3 (long press) → Batch Edit Room · delete_mode', 'delete mode opens (R-272)', 'TC-178'],
  ['703-9004', 'delete × → Delete Confirm Dialog', 'Remove dialog (R-274)', 'TC-180'],
  ['703-9008', 'Remove → Batch Edit Room · deleted_delete_mode', 'photo gone, delete mode stays (R-273, R-275)', 'TC-182'],
  ['703-9012', 'Done → Batch Edit Room · deleted', 'delete mode closes (R-273)', 'TC-182'],
  ['703-9016', 'Cancel → Batch Edit Room · delete_mode', 'photo kept, delete mode stays (R-273)', 'TC-181'],
  ['703-9020', 'Adjustment thumb (long press) → Adjustment · delete_mode', 'delete mode in the room (R-277)', 'TC-186'],
  ['703-9024', 'delete × (Adjustment) → Delete Confirm Dialog', 'same dialog in the room (R-277)', 'TC-261'],
  ['703-9028', 'Remove → Adjustment · deleted_delete_mode', 'photo gone, delete mode stays (R-273)', 'TC-261'],
  ['703-9032', 'Done → Adjustment · deleted', 'delete mode closes (R-273)', 'TC-261'],
  ['703-9036', '✕ (room edited) → Feature room Discard Dialog', 'Discard Dialog (R-247)', 'TC-261'],
  ['703-9040', 'Cancel → Adjustment · delete_mode', 'photo kept (R-273)', 'TC-261'],
  ['703-9044', 'Discard → Batch Edit Room', 'room edits dropped, removed photo stays gone (R-297)', 'TC-261'],
  ['703-9048', 'Keep Editing → Adjustment · deleted', 'stays in the room (R-247)', 'TC-261'],
  ['703-9052', 'delete × (2 left) → Delete Confirm Dialog', 'dialog with 2 photos left (R-296)', 'TC-184'],
  ['703-9056', 'Remove (2 left) → single Edit Room', 'switch with toast (R-296)', 'TC-184'],
  ['703-9060', 'Cancel (2 left) → two_left_delete_mode', 'photo kept (R-273)', 'TC-184'],
  ['703-9064', 'Home (edited) → Discard Dialog', 'Batch Edit Discard Dialog (R-299)', 'TC-265'],
  ['703-9068', 'Discard → Launcher', 'Launcher (R-299)', 'TC-265'],
  ['703-9072', 'Keep Editing → Batch Edit Room · deleted', 'room as it was (R-299)', 'TC-265'],
];
const flowLines = ARROWS.map(([id, edge, , tc], i) => `- R-${301 + i === 301 ? '301' : String(301 + i)} [PMF:p2-del-flow flow arrow ${id} ; Req: REQ-030] ${edge}. Walked by: ${tc}.`);
// one requirement per arrow keeps 「Walked by」 exact; IDs R-301 – R-319
swap(/(^- R-279 [^\n]*\n)/m, `$1${flowLines.join('\n')}\n`);

// ---- questions
swap(/^- Q-31 [^\n]*\n/m, '');
swap(/(## Answered questions\n)/, `$1- Q-31 — answered by the PM Figma redraw, 2026-12-02 (REQ-030): the strip stays in delete mode after 「Remove」 and 「Cancel」 until 「Done」 (D1-19): R-273; TC-181, TC-182.\n`);
swap(/(^- Q-32 [^\n]*\n)/m, `$1- Q-33 On the main screen, does removing photos alone count as an edit, so that Home opens the Discard Dialog? D1-14 says it does not in the feature rooms; the flow 703:4440 starts Home from a batch with a photo removed and other edits. Assumption: no edit, Home goes straight to the Launcher; TC-266 records it. (R-299)\n`);

// ---- ledger
swap(/(\| REQ-029 \|[^\n]*\n)/, `$1| REQ-030 | R-272, R-273, R-275, R-276, R-277 changed; R-295 – R-319 new (PM Figma delete sections 703:4440 / 703:9077; Q-31 answered, Q-33 new; TC-178, TC-180 – TC-187 modified, TC-259 – TC-266 new) |\n`);

md = md.trimEnd() + '\n\n### Repeated screens\n\nScreens drawn more than once on one board (pass 10).\n\n| Board | Screen | What differs | Rows |\n|---|---|---|---|\n| p2-del-flow | * | flow repeats | same: the same state drawn again where another flow starts or returns (Batch Edit Room default, deleted) |\n';
writeFileSync(join(here, 'requirements.md'), md);

// arrows.json of the spec set
const ap = join(table, '..', 'specs', '2026-12-02', 'extracted', 'arrows.json');
const aj = JSON.parse(readFileSync(ap, 'utf8'));
for (const [id, edge, expected] of ARROWS) if (!aj.arrows.some((a: any) => a.arrow === id))
  aj.arrows.push({ arrow: id, node: id, edge: `p2 delete: ${edge}`, expected, source: 'figma-inventory', flow: true,
    checked: '2026-12-02: a GROUP (line + 「· head」) named 「<from> --> <to>」 in 「Spec - Flow」 703:4440; direction and ends from its name (REQ-030)' });
aj.count = aj.arrows.length;
writeFileSync(ap, JSON.stringify(aj, null, 2) + '\n');
console.log(`requirements.md written; arrows.json ${aj.count}`);

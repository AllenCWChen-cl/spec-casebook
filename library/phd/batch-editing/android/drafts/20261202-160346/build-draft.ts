// Draft 20261202-160346 (REQ-030): the PM Figma redraw of 2026-12-02 — new 「Spec - Flow」 703:4440 and 「Spec - UI」 703:9077
// sections for deleting photos (D1-01 – D1-20), on approved Android v13 (history/v13.csv once a later version is saved).
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-160346/build-draft.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const here = dirname(fileURLToPath(import.meta.url));
const table = join(here, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const base = existsSync(join(table, 'history', 'v13.csv')) ? join(table, 'history', 'v13.csv') : join(table, 'cases.csv');
const rows = readRecords(readFileSync(base, 'utf8')).map(r => ({ ...r, Change: 'unchanged', 'Change Reason': '' }));
if (rows.length !== 257) throw new Error(`expected v13 (257 rows), got ${rows.length}`);
const byId = new Map(rows.map(r => [r.ID, r]));
const PM = 'PM-only: no Design frame yet (Design 12:2321, read 2026-11-18). Phase 2 (27 1M, REQ-027): needs a 1/M build.';
const DEL = 'Delete flow: PM Figma 「Spec - Flow」 703:4440 / 「Spec - UI」 703:9077 (REQ-030).';
const SIGNED = '1. Signed in with a PhotoDirector Premium account';
const ROOM12 = '2. Batch Edit Room open with 12 photos (Launcher 「Edit」 › 「Batch」), no edit yet';
const DIALOG = '「Remove this photo?」, 「This photo will be removed from this batch, and its edits can\'t be recovered.」, an unticked checkbox 「Don\'t show again today」, 「Remove」, 「Cancel」';
const BATCH_DISCARD = '「Discard changes?」, 「Your edits to these photos will be lost.」, 「Discard」, 「Keep Editing」';
const ROOM_DISCARD = '「Discard changes?」, 「Changes made in this tool will be lost.」, 「Discard」, 「Keep Editing」';

function mod(id: string, f: Partial<Record<string, string>>, reason: string) {
  const r = byId.get(id); if (!r) throw new Error(id);
  Object.assign(r, f, { Change: 'modified', 'Change Reason': reason });
}
let next = 259;
function add(after: string, f: Record<string, string>, reason: string) {
  const i = rows.findIndex(r => r.ID === after); if (i < 0) throw new Error(after);
  const r = { ID: `TC-${next++}`, Section: 'Delete photo', ...f, Change: 'new', 'Change Reason': reason } as any;
  rows.splice(i + 1, 0, r); byId.set(r.ID, r); return r.ID;
}

// ---- modified
mod('TC-178', { 'Spec Ref': 'R-272, R-273, R-301', Notes: `Walks flow arrow 703-9000. ${DEL} ${PM}` },
  'R-272: D1-20 (× on every thumbnail) and the flow arrow 703-9000 of the new delete section');
mod('TC-180', { 'Spec Ref': 'R-274, R-302', Notes: `Walks flow arrow 703-9004. ${DEL} ${PM}` }, 'R-274: flow arrow 703-9004 (× → Delete Confirm Dialog)');
mod('TC-181', {
  'Expected Result': 'The dialog closes\nPhoto 3 is still in the strip (12 photos)\nThe strip stays in delete mode (× on every thumbnail, 「Done」 shown)',
  'Spec Ref': 'R-275, R-273, R-305',
  Notes: `Q-31 answered by the redraw: D1-19 and the red arrow 703-9016 (Cancel → delete_mode). ${DEL} ${PM}`,
}, 'R-273: D1-19 answers Q-31 (delete mode stays after Cancel)');
mod('TC-182', {
  'Expected Result': 'Step 2: Photo 3 is gone from the strip and the batch has 11 photos\nStep 2: The strip stays in delete mode (× on every thumbnail, 「Done」 shown)\nStep 3: Delete mode closes\nStep 4: 「Saved 11 photos」 and 11 new files in the gallery, none of them the Square crop of photo 3',
  'Spec Ref': 'R-275, R-273, R-151, R-303, R-304',
  Notes: `D1-19: delete mode stays until 「Done」. Walks flow arrows 703-9008, 703-9012. ${DEL} ${PM}`,
}, 'R-273: D1-19 (stays in delete mode after Remove), flow arrows 703-9008 / 703-9012');
mod('TC-183', {
  'Expected Result': 'Photo 5 is removed\nThe photo to its right (photo 6) becomes current',
  Notes: `Ruling REQ-028 (Q-26) and D1-13 (「切到右邊下一張」). ${DEL} ${PM}`,
}, 'R-275: D1-13 (the photo to the right becomes current)');
mod('TC-184', {
  Precondition: `${SIGNED}\n2. Batch Edit Room open with 3 photos (Launcher 「Edit」 › 「Batch」)\n3. Photo 1 cropped to Square and back on the main screen (✓)\n4. 「Don't show again today」 not ticked\n5. Delete mode open`,
  Action: '1. Tap × on photo 3 and tap 「Remove」\n2. Tap × on photo 2\n3. Tap 「Cancel」\n4. Tap × on photo 2 again\n5. Tap 「Remove」',
  'Expected Result': 'Step 1: 2 photos left, the room stays Batch Edit Room in delete mode\nStep 2: The Delete Confirm Dialog opens (same copy as with more photos)\nStep 3: The dialog closes, 2 photos left, still in delete mode\nStep 5: The single-photo Edit Room opens on photo 1 (today\'s Edit Room: Quick Action / Edit / Enhance / Portrait / Effects)\nStep 5: Toast 「Switched to single photo editing」\nStep 5: Photo 1 still shows its Square crop',
  Priority: 'P1', 'Spec Ref': 'R-296, R-275, R-314, R-315, R-316',
  Notes: `D1-05, D1-16, D1-17 replace the open smallest-batch question. Walks flow arrows 703-9052, 703-9060, 703-9056. ${DEL} ${PM}`,
}, 'R-296: new rule D1-05 / D1-16 / D1-17 (2 photos left, removing one switches to the single Edit Room)');
mod('TC-185', { Notes: `D1-02: the Crop & Rotate strip has the same delete mode as Adjustment. ${DEL} ${PM}` }, 'R-277: D1-02 names Crop & Rotate');
mod('TC-187', { Notes: `D1-02: the AI Enhance strip has the same delete mode as Adjustment. ${DEL} ${PM}` }, 'R-277: D1-02 names AI Enhance');
mod('TC-186', { 'Spec Ref': 'R-277, R-306', Notes: `Walks flow arrow 703-9020. ${DEL} ${PM}` }, 'R-277: flow arrow 703-9020');

// ---- new rows
const t259 = add('TC-183', {
  Precondition: `${SIGNED}\n${ROOM12}\n3. Photo 12 (the last photo) is the current photo\n4. Delete mode open`,
  Action: '1. Tap × on photo 12\n2. Tap 「Remove」',
  'Expected Result': 'Photo 12 is removed\nThe photo to its left (photo 11) becomes current',
  Priority: 'P2', 'Spec Ref': 'R-275', Notes: `D1-13: removing the last photo switches to the left. ${DEL} ${PM}`,
}, 'R-275: D1-13 (removing the last photo switches to the left)');
const t260 = add('TC-182', {
  Precondition: `${SIGNED}\n2. Batch Edit Room open with 12 photos (Launcher 「Edit」 › 「Batch」)\n3. Photo 1 cropped to Square and back on the main screen (✓), photo 1 current\n4. 「Don't show again today」 not ticked`,
  Action: '1. Long-press a thumbnail, tap × on photo 3 and tap 「Remove」\n2. Tap 「Done」\n3. Tap Undo\n4. Tap Redo',
  'Expected Result': 'Step 2: 11 photos, delete mode closed\nStep 3: Photo 1 loses its Square crop\nStep 3: Photo 3 does not come back (11 photos)\nStep 4: Photo 1 is Square again and photo 3 is still gone',
  Priority: 'P1', 'Spec Ref': 'R-295', Notes: `D1-03 / D1-04: removal is no Undo / Redo step and cannot be undone; other edits keep their Undo / Redo. ${DEL} ${PM}`,
}, 'R-295: new rule D1-03 / D1-04 (removal is permanent and no history step)');
const t261 = add('TC-186', {
  Precondition: `${SIGNED}\n${ROOM12}\n3. Adjustment room open on photo 1\n4. Exposure +20 on photo 1\n5. 「Don't show again today」 not ticked`,
  Action: '1. Long-press the thumbnail of photo 3 and tap × on it\n2. Tap 「Cancel」\n3. Tap × on photo 3 again and tap 「Remove」\n4. Tap 「Done」\n5. Tap Undo in the room\n6. Tap Redo\n7. Tap ✕\n8. Tap 「Keep Editing」\n9. Tap ✕ again\n10. Tap 「Discard」',
  'Expected Result': `Step 1: The Delete Confirm Dialog opens over the Adjustment room: ${DIALOG}\nStep 2: The dialog closes, photo 3 stays, still in delete mode\nStep 3: Photo 3 is gone from the room's strip (11 photos), still in delete mode\nStep 4: Delete mode closes\nStep 5: Exposure +20 is undone on photo 1\nStep 5: Photo 3 does not come back\nStep 6: Exposure +20 is back\nStep 7: The feature-room Discard Dialog opens: ${ROOM_DISCARD}\nStep 8: The dialog closes\nStep 8: The Adjustment room stays with 11 photos and Exposure +20\nStep 10: Back in Batch Edit Room with 11 photos\nStep 10: Photo 1 has no Exposure change\nStep 10: Photo 3 does not come back`,
  Priority: 'P1', 'Spec Ref': 'R-277, R-295, R-297, R-247, R-307, R-308, R-309, R-310, R-311, R-312, R-313',
  Notes: `D1-03, D1-04, D1-07, D1-08, D1-12, D1-19. Walks flow arrows 703-9024, 703-9040, 703-9028, 703-9032, 703-9036, 703-9048, 703-9044. ${DEL} ${PM}`,
}, 'R-297: new rules D1-08 / D1-12 (Discard does not restore removed photos) on the Adjustment flow of the new delete section');
const t262 = add(t261, {
  Precondition: `${SIGNED}\n${ROOM12}\n3. Adjustment room open on photo 1, no change made\n4. 「Don't show again today」 not ticked`,
  Action: '1. Long-press a thumbnail, tap × on photo 3 and tap 「Remove」\n2. Tap 「Done」\n3. Tap ✕',
  'Expected Result': 'Step 3: Returns to Batch Edit Room at once, no Discard Dialog\nStep 3: The batch has 11 photos (photo 3 stays removed)',
  Priority: 'P2', 'Spec Ref': 'R-298', Notes: `D1-14: removing photos alone is no edit. ${DEL} ${PM}`,
}, 'R-298: new rule D1-14 (removal alone is no edit in a feature room)');
const t263 = add(t262, {
  Precondition: `${SIGNED}\n2. Batch Edit Room open with 2 photos (Launcher 「Edit」 › 「Batch」), no edit yet\n3. Adjustment room open on photo 1\n4. Exposure +20 on photo 1 (not confirmed with ✓)\n5. 「Don't show again today」 not ticked`,
  Action: '1. Long-press a thumbnail, tap × on photo 2 and tap 「Remove」',
  'Expected Result': 'The room confirms itself (as ✓) and the single-photo Edit Room opens on photo 1\nToast 「Switched to single photo editing」\nPhoto 1 keeps Exposure +20',
  Priority: 'P2', 'Spec Ref': 'R-296', Notes: `D1-16: in a feature room the last-but-one removal first applies the room (auto ✓). ${DEL} ${PM}`,
}, 'R-296: new rule D1-16 (in a feature room, auto ✓ before the switch)');
const t264 = add('TC-194', {
  Section: 'Delete photo',
  Precondition: `${SIGNED}\n${ROOM12}\n3. 「Don't show again today」 ticked today (by TC-194 or here: tick it on one removal)\n4. Delete mode open`,
  Action: '1. Tap × on photo 2\n2. Set the phone\'s date to the next day (Settings › Date & time: automatic off)\n3. Return to the app\n4. Tap × on photo 3\n5. Tap 「Cancel」\n6. Set the phone\'s date back to automatic',
  'Expected Result': `Step 1: Photo 2 is removed at once, no dialog\nStep 4: The Delete Confirm Dialog shows again: ${DIALOG}`,
  Priority: 'P3', 'Spec Ref': 'R-276', Notes: `D1-10: the tick holds for the day and is cleared at 00:00. Runs last (one-way state); the date is restored in step 6. ${DEL} ${PM}`,
}, 'R-276: new detail D1-10 (the tick is cleared at 00:00)');
const t265 = add('TC-116', {
  Section: 'Leaving Batch Edit',
  Precondition: `${SIGNED}\n2. Batch Edit Room open with 12 photos, photo 1 cropped to Square and back on the main screen (✓)\n3. Photo 3 removed (delete mode, 「Remove」, 「Done」)`,
  Action: '1. Tap Home\n2. Tap 「Keep Editing」\n3. Tap Home again\n4. Tap 「Discard」',
  'Expected Result': `Step 1: The Batch Edit Discard Dialog opens: ${BATCH_DISCARD}\nStep 2: Back in Batch Edit Room with 11 photos and photo 1 still Square\nStep 4: Goes to the Launcher\nStep 4: Nothing is saved`,
  Priority: 'P2', 'Spec Ref': 'R-299, R-034, R-317, R-318, R-319', Notes: `D1-06. Walks flow arrows 703-9064, 703-9072, 703-9068. ${DEL} ${PM}`,
}, 'R-299: new flow D1-06 (Home after edits, from a batch with a photo removed)');
const t266 = add(t265, {
  Section: 'Leaving Batch Edit',
  Precondition: `${SIGNED}\n${ROOM12}\n3. 「Don't show again today」 not ticked`,
  Action: '1. Long-press a thumbnail, tap × on photo 3 and tap 「Remove」\n2. Tap 「Done」\n3. Tap Home',
  'Expected Result': 'Step 3: The run records whether the Discard Dialog opens or the Launcher opens at once\nAny outcome is recorded as Fail (question) for PM, not a pass',
  Priority: 'P3', 'Spec Ref': 'R-299', Notes: `Q-33: does a removal alone count as an edit for Home on the main screen (D1-14 says no in feature rooms)? ${DEL} ${PM}`,
}, 'R-299: Q-33 (removal alone, then Home)');

writeFileSync(join(here, 'draft.csv'), writeRecords(COLS, rows));
const n = (c: string) => rows.filter(r => r.Change === c).length;
console.log(`draft.csv: ${rows.length} rows, ${n('new')} new (${[t259, t260, t261, t262, t263, t264, t265, t266].join(', ')}), ${n('modified')} modified`);

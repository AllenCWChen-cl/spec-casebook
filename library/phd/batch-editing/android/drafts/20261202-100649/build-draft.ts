// Draft 20261202-100649 (REQ-028): the user's answers of 2026-12-02 on the Cases page, applied to approved Android v11.
// Built on v11 (history/v11.csv); saved as v12 on 2026-12-02. Rebuild: node library/phd/batch-editing/android/drafts/20261202-100649/build-draft.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const here = dirname(fileURLToPath(import.meta.url));
const table = join(here, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const rows = readRecords(readFileSync(join(table, 'history', 'v11.csv'), 'utf8')).map(r => ({ ...r, Change: 'unchanged', 'Change Reason': '' }));
const byId = new Map(rows.map(r => [r.ID, r]));
const DIALOG = 'The Discard Dialog opens: 「Discard changes?」, 「Changes made in this tool will be lost.」, 「Discard」, 「Keep Editing」';
function mod(id: string, f: Partial<Record<string, string>>, reason: string) {
  const r = byId.get(id); if (!r) throw new Error(id);
  Object.assign(r, f, { Change: 'modified', 'Change Reason': reason });
}
function edit(id: string, field: string, from: string, to: string, reason: string) {
  const r = byId.get(id); if (!r) throw new Error(id);
  if (!r[field].includes(from)) throw new Error(`${id} ${field}: ${from}`);
  mod(id, { [field]: r[field].replace(from, to) }, reason);
}

// ---- rows of the approved table
mod('TC-152', { 'Expected Result': 'PhotoDirector opens the Photo Picker directly on the 「Batch」 tab (the same as the Launcher shortcut)', Notes: 'Ruling REQ-028 (Q-15 answered: 「和捷徑一樣」).' },
  'R-022: Q-15 answered (REQ-028): the deeplink lands like the shortcut');
mod('TC-070', { 'Expected Result': 'Same as the 26\'10/E Adjustment room\nNo Subject Detection\nNo 「AI Exposure」 in the tool row (AI Exposure is in the single-photo Edit Room only)\n「Apply to all」 (icon + 「All」, semi-transparent dark capsule) at the top right\nⓘ at the top left\nBatch strip at the bottom', Notes: 'Ruling REQ-028 (Q-18 answered: 「單張才會出現ai exposure, batch的不會出現」): PM DR-06 holds over the Design frames that draw it.' },
  'R-090: Q-18 answered (REQ-028): no AI Exposure in batch');
mod('TC-172', { Action: 'On 「Light」 tap Exposure, Contrast and Highlight in turn and move the slider for each', 'Expected Result': 'Each tool changes photo 1 only\nEach tool enables 「All」\nNo 「AI Exposure」 tool among them', 'Spec Ref': 'R-090, R-095', Notes: 'Ruling REQ-028 (Q-18): no AI Exposure in batch; the 「Try it」 step is gone.' },
  'R-090: Q-18 answered (REQ-028): AI Exposure step dropped');
mod('TC-173', { Change: 'removed' } as any, 'R-090: Q-18 answered (REQ-028): batch has no AI Exposure, so the Free 「Upgrade to VIP」 variant cannot occur');
byId.get('TC-173')!.Change = 'removed';
mod('TC-084', { 'Expected Result': 'The button shows no credit count\nNo credit pill on the page', 'Spec Ref': 'R-113', Notes: 'Ruling REQ-028 (Q-19 answered: 「不會出現credit」); the Design Discard frame\'s pill is not in the app.' },
  'R-113: Q-19 answered (REQ-028): no credit pill');
mod('TC-128', { 'Expected Result': 'A thumbnail grid of the 12 saved photos under the title 「Saved 12 photos」\n「‹」 top left, Home top right, 「Edit Next Batch」 fixed at the bottom\nNo Video tab and no 「Turn it to video」', Notes: 'Ruling REQ-028 (Q-20 answered): 「Saved 12 photos」 (PM D1-07), not the Design\'s 「Save 12 photos」.' },
  'R-153: Q-20 answered (REQ-028): title 「Saved N photos」');
mod('TC-024', { Notes: 'Ruling REQ-028 (Q-21 answered): the feedback button belongs in the batch room; missing = Fail.' },
  'R-031: Q-21 answered (REQ-028): the feedback button must be there');
mod('TC-154', { 'Expected Result': 'The feedback page opens (for sending feedback to CyberLink)\nClosing it returns to Batch Edit Room with nothing changed', Notes: 'Ruling REQ-028 (Q-21 answered: 「這個feedback會開啟feedback page」).' },
  'R-031: Q-21 answered (REQ-028): opens the feedback page');
mod('TC-155', { Action: '1. Tap ‹ at the top left\n2. Tap 「Discard」', 'Expected Result': `Step 1: Same as ✕: ${DIALOG.replace('The Discard Dialog opens', 'the Discard Dialog opens')}\nStep 2: Back to Batch Edit Room with the room's changes dropped`, 'Spec Ref': 'R-050, R-085, R-247', Notes: 'Ruling REQ-028 (Q-22 answered: ‹ is the same as ✕). The dialog is the 1/M rule (REQ-027); an 11/E build returns at once.' },
  'R-050: Q-22 answered (REQ-028): ‹ = ✕, which asks first from 1/M');
mod('TC-175', { Notes: 'Ruling REQ-028 (Q-23 answered: 「會 就跟目前Adjustment一樣」).' }, 'R-239: Q-23 answered (REQ-028)');

// ---- phase-2 rows of v11 that the answers settle
edit('TC-182', 'Expected Result', '「Save 11 photos」', '「Saved 11 photos」', 'R-153: Q-20 answered (REQ-028): title 「Saved N photos」');
mod('TC-183', { 'Expected Result': 'Photo 5 is removed\nThe next photo (photo 6) becomes current', Notes: 'Ruling REQ-028 (Q-26 answered: 「換下一張」). PM-only: no Design frame yet (Design 12:2321, read 2026-11-18). Phase 2 (27 1M, REQ-027): needs a 1/M build.' }, 'R-275: Q-26 answered (REQ-028): the next photo becomes current');
edit('TC-196', 'Notes', 'The Spec - UI note says CMS images; the flow callout says photo 1 (Q-24). Row asserts the UI note.', 'Ruling REQ-028 (Q-24 answered: 「用CMS的」); the flow callout 「縮圖一律用第 1 張預覽」 is superseded.', 'R-263: Q-24 answered (REQ-028)');
mod('TC-201', { Action: '1. Choose 「Vintage」 on photo 1 and tap 「All」\n2. Tap Reset\n3. Tap Undo', 'Expected Result': 'Step 2: The run records what Reset clears (current photo or every photo)\nStep 3: Undo brings back what Reset cleared (Reset is one history step)', Notes: 'Ruling REQ-028 (Q-27): Reset is one history step; its reach is still being asked (Q-27 open), so step 2 is recorded as Fail (question) for PM, not a pass. PM-only: no Design frame yet (Design 12:2321, read 2026-11-18). Phase 2 (27 1M, REQ-027): needs a 1/M build.' }, 'R-246: Q-27 partly answered (REQ-028): Reset is a history step');
edit('TC-219', 'Notes', 'The spec draws only the Text Room; the bubble room is assumed to follow the same rules (Q-28).', 'Ruling REQ-028 (Q-28 answered: the bubble room follows the Text Room rules).', 'R-248: Q-28 answered (REQ-028)');
edit('TC-241', 'Expected Result', 'Step 2: The run records the toast (assumed 「Applied to 11 photos」) and how long it takes', 'Step 2: Toast 「Applied to 11 photos」', 'R-255, R-267: Q-29 answered (REQ-028): the toast shows');
edit('TC-241', 'Notes', 'The spec draws only the skipped toast for this room (Q-29).', 'Ruling REQ-028 (Q-29 answered: the toast shows here too).', 'R-255, R-267: Q-29 answered (REQ-028): the toast shows');

writeFileSync(join(here, 'draft.csv'), writeRecords(COLS, rows));
console.log(`draft.csv: ${rows.length} rows, ${rows.filter(r => r.Change === 'modified').length} modified, ${rows.filter(r => r.Change === 'removed').length} removed`);

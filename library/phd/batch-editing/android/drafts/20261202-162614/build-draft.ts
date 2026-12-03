// Draft 20261202-162614 (REQ-031): Batch Editing rolled back to the table without phase 2 (v10, 26'11/E) on approved
// Android v14; the user's 11/E rulings since v10 stay (REQ-028 Q-15, Q-18 – Q-23; REQ-029). Phase 2 (REQ-027, REQ-030)
// moves to its own feature, phd/batch-editing-phase2 (app 20.20.0).
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-162614/build-draft.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const here = dirname(fileURLToPath(import.meta.url));
const table = join(here, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const F = ['Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];
const v14 = readRecords(readFileSync(existsSync(join(table, 'history', 'v14.csv')) ? join(table, 'history', 'v14.csv') : join(table, 'cases.csv'), 'utf8'));
const v10 = new Map(readRecords(readFileSync(join(table, 'history', 'v10.csv'), 'utf8')).map(r => [r.ID, r]));
if (v14.length !== 265) throw new Error(`expected v14 (265 rows), got ${v14.length}`);

// 11/E rulings made after v10: keep the v14 text of these rows
const KEEP: Record<string, string> = {
  'TC-012': 'REQ-029', 'TC-152': 'REQ-028 Q-15', 'TC-024': 'REQ-028 Q-21', 'TC-154': 'REQ-028 Q-21', 'TC-070': 'REQ-028 Q-18',
  'TC-172': 'REQ-028 Q-18', 'TC-175': 'REQ-028 Q-23', 'TC-084': 'REQ-028 Q-19', 'TC-128': 'REQ-028 Q-20',
};
const rows: any[] = [];
for (const r of v14) {
  const old = v10.get(r.ID);
  if (!old) { rows.push({ ...r, Change: 'removed', 'Change Reason': 'Phase 2 (27 1M, REQ-027 / REQ-030): moved to phd/batch-editing-phase2 (20.20.0), REQ-031' }); continue; }
  if (KEEP[r.ID]) { rows.push({ ...r, Change: 'unchanged', 'Change Reason': '' }); continue; }
  const back: any = { ...r };
  for (const f of F) back[f] = old[f];
  const changed = F.some(f => back[f] !== r[f]);
  rows.push({ ...back, Change: changed ? 'modified' : 'unchanged', 'Change Reason': changed ? 'Back to the 26\'11/E row of v10: its 1/M (phase 2) wording moved to phd/batch-editing-phase2, REQ-031' : '' });
}
// TC-155: v10 text with the Q-22 answer (‹ = ✕; on 11/E ✕ drops the room's changes at once)
const t155 = rows.find(r => r.ID === 'TC-155');
Object.assign(t155, {
  'Expected Result': 'Same as ✕: back to Batch Edit Room with the room\'s changes dropped',
  Notes: 'Ruling REQ-028 (Q-22 answered: ‹ is the same as ✕).',
  Change: 'modified', 'Change Reason': 'Back to the 26\'11/E row of v10 with the Q-22 answer (REQ-028); the Discard Dialog is phase 2 (REQ-031)',
});
// TC-173 was removed by Q-18 (no AI Exposure in batch) and stays removed: v14 has no TC-173, so nothing to add.

writeFileSync(join(here, 'draft.csv'), writeRecords(COLS, rows));
const n = (c: string) => rows.filter(r => r.Change === c).length;
console.log(`draft.csv: ${rows.length} rows, ${rows.length - n('removed')} active, ${n('modified')} modified, ${n('removed')} removed`);

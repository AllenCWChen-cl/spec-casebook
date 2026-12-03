// Draft 20261202-102955 (REQ-029): the 21st-photo toast copy, on approved Android v12.
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-102955/build-draft.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const here = dirname(fileURLToPath(import.meta.url));
const table = join(here, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const rows = readRecords(readFileSync(join(table, 'cases.csv'), 'utf8')).map(r => ({ ...r, Change: 'unchanged', 'Change Reason': '' }));
const r = rows.find(x => x.ID === 'TC-012');
if (!r || !r['Expected Result'].includes('「Please pick at most 20 photos.」')) throw new Error('TC-012 not as expected');
Object.assign(r, {
  'Expected Result': r['Expected Result'].replace('「Please pick at most 20 photos.」', '「You can only select 20 photos.」'),
  Notes: 'Ruling REQ-029 (user, 2026-12-02): the app\'s copy is the expected one; PM wrote 「Please pick at most 20 photos.」 (R1 ticket PHA262026P0061 was filed on the old wording).',
  Change: 'modified', 'Change Reason': 'R-018: ruling REQ-029, the toast copy is 「You can only select 20 photos.」',
});
writeFileSync(join(here, 'draft.csv'), writeRecords(COLS, rows));

let md = readFileSync(join(table, 'requirements.md'), 'utf8').replace(/\r\n/g, '\n');
const swap = (a: string | RegExp, b: string) => { const before = md; md = md.replace(a, b); if (md === before) throw new Error(`not found: ${a}`); };
swap(/^- R-018 [^\n]*$/m, '- R-018 [PM:picker-over-max; DR-01; ruling REQ-029] Selecting a 21st photo is blocked with the toast 「You can only select 20 photos.」 (user, 2026-12-02: the app\'s copy is expected; PM wrote 「Please pick at most 20 photos.」).');
swap(/(\| REQ-028 \|[^\n]*\n)/, '$1| REQ-029 | R-018 (21st-photo toast copy; TC-012) |\n');
writeFileSync(join(here, 'requirements.md'), md);
writeFileSync(join(here, 'update-plan.md'), `# Update plan — phd/batch-editing / android: approved v12 → draft 20261202-102955

Ruling REQ-029 (user, 2026-12-02): 「TC-012 顯示You can only select 20 photos.是預期的」.

## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-018 | modified | toast 「Please pick at most 20 photos.」 (PM) | toast 「You can only select 20 photos.」 (the app's copy, ruled expected) |

## Case changes
- Modified (1): TC-012 — expects 「You can only select 20 photos.」.
- Unchanged: 256.

## Not added (value check)
- Nothing.

## Questions for you
- The R1 ticket PHA262026P0061 (Assigned) asks for the PM wording. The spec agent v2 does not comment on or close existing eBugs; close or reject it in eCL yourself if it is no longer wanted.
`);
console.log('draft.csv, requirements.md, update-plan.md written');

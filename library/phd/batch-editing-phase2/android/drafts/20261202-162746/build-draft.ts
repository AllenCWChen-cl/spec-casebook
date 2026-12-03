// Draft 20261202-162746 (REQ-001): Batch Editing Phase 2 (27 1M, app 20.20.0) as its own table, split from
// phd/batch-editing Android v14 (REQ-031 there). Rows: every phase-2 row of v14 (TC-178 – TC-266) and the 1/M wording of
// the ten 11/E rows that phase 2 changed (TC-018, 022, 023, 028, 067, 080, 100, 140, 141, 155), renumbered TC-001 … in
// file order (id-map.json). Requirements: the phase-2 ones (R-242 – R-319, kept IDs), the 11/E rules with a 1/M note,
// and the 11/E rules these rows cite, as context. Traces come from Batch Editing draft 20261202-160346.
// Rebuild: node library/phd/batch-editing-phase2/android/drafts/20261202-162746/build-draft.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const here = dirname(fileURLToPath(import.meta.url));
const be = join(here, '..', '..', '..', '..', 'batch-editing', 'android');
const pick = (h: string, cur: string) => existsSync(join(be, 'history', h)) ? join(be, 'history', h) : join(be, cur);
const v14 = readRecords(readFileSync(pick('v14.csv', 'cases.csv'), 'utf8'));
if (v14.length !== 265) throw new Error(`expected Batch Editing v14 (265 rows), got ${v14.length}`);
const v10ids = new Set(readRecords(readFileSync(join(be, 'history', 'v10.csv'), 'utf8')).map(r => r.ID));
const CHANGED_BY_P2 = new Set(['TC-018', 'TC-022', 'TC-023', 'TC-028', 'TC-067', 'TC-080', 'TC-100', 'TC-140', 'TC-141', 'TC-155']);
const src = v14.filter(r => !v10ids.has(r.ID) || CHANGED_BY_P2.has(r.ID));

// ---- id map (file order)
const map = new Map<string, string>();
src.forEach((r, i) => map.set(r.ID, `TC-${String(i + 1).padStart(3, '0')}`));
const remap = (s: string) => s.replace(/TC-(\d{3})(?!\d)/g, (m) => map.get(m) ?? `Batch Editing #${m.slice(3)}`)
  // ranges "TC-137 – TC-149" of the old table that fall outside: already rewritten above
  ;
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const F = ['Precondition', 'Action', 'Expected Result', 'Notes'];
const rows = src.map(r => {
  const o: any = { ...r, ID: map.get(r.ID)! };
  for (const f of F) o[f] = remap(r[f] ?? '');
  o.Notes = `${o.Notes}${o.Notes ? ' ' : ''}(Batch Editing ${r.ID}${CHANGED_BY_P2.has(r.ID) ? ', 1/M wording; the 11/E row stays in phd/batch-editing' : ''}.)`;
  o.Change = 'new';
  o['Change Reason'] = `Split from phd/batch-editing v14 ${r.ID} (REQ-001; Batch Editing REQ-031)`;
  return o;
});
// The Picker tabs of 1/M (R-242, arrows 606-1902 / 606-1905) were walked only by 11/E rows in Batch Editing: own row here
rows.unshift({
  ID: `TC-${String(rows.length + 1).padStart(3, '0')}`, Section: 'Entry',
  Precondition: '1. Signed in with a PhotoDirector Premium account\n2. A 1/M build, on the Launcher',
  Action: '1. Tap 「Edit」\n2. Tap the 「Batch」 tab\n3. Select 3 photos and tap 「Next」',
  'Expected Result': 'Step 1: The Photo Picker opens on the 「Single」 tab\nStep 2: The 「Batch」 tab opens, with multiple selection\nStep 3: Batch Edit Room opens with the 3 photos',
  Priority: 'P1', 'Spec Ref': 'R-242, R-286, R-288',
  Notes: 'D0-04b: the 「Edit」 Picker opens on 「Single」 and can switch to 「Batch」. PM-only: no Design frame yet (Design 12:2321, read 2026-11-18). Phase 2 (27 1M): needs a 1/M build.',
  Change: 'new', 'Change Reason': 'R-242: the Picker tabs (arrows 606-1902 / 606-1905) had only 11/E rows in Batch Editing (REQ-001)',
} as any);
const pickerRow = rows[0].ID;
writeFileSync(join(here, 'id-map.json'), JSON.stringify(Object.fromEntries(map), null, 1) + '\n');
writeFileSync(join(here, 'draft.csv'), writeRecords(COLS, rows));

// ---- requirements
const req = readFileSync(pick('v14-requirements.md', 'requirements.md'), 'utf8').replace(/\r\n/g, '\n');
const lines = req.split('\n');
const P2 = (id: string) => { const n = +id.slice(2); return n >= 242 && n <= 319; };
const cited = new Set(rows.flatMap(r => (r['Spec Ref'].match(/R-\d{3}/g) ?? []) as string[]));
const traceDir = join(be, 'drafts', '20261202-160346');
const ann = JSON.parse(readFileSync(join(traceDir, 'annotation-trace.json'), 'utf8'));
for (const b of ann.blocks) for (const id of String(b.trace).match(/R-\d{3}/g) ?? []) cited.add(id);
const reqLine = (l: string) => l.match(/^- (R-\d{3}) /)?.[1];
const p2Reqs: string[] = [], ctxReqs: string[] = [];
let section = '';
for (const l of lines) {
  if (/^## /.test(l)) section = l.slice(3);
  const id = reqLine(l); if (!id) continue;
  if (P2(id) || /\*\*1\/M \(REQ-027\):\*\*/.test(l)) p2Reqs.push(`${l.startsWith('- ') && !P2(id) ? `${l} (11/E rule of Batch Editing, here for its 1/M change)` : l}`.replace(/^/, '') + `\u0000${section}`);
  else if (cited.has(id)) ctxReqs.push(l);
}
// group phase-2 requirements under their sections
const bySec = new Map<string, string[]>();
for (const x of p2Reqs) {
  const [l, s] = x.split('\u0000');
  const k = /^(Added|Open|Answered)/.test(s) ? 'Flow arrows' : s === 'Scope' ? 'Scope of 11/E with a 1/M change' : s;
  bySec.set(k, [...(bySec.get(k) ?? []), remap(l).replace(/(- R-28[68] [^\n]*Walked by: )Batch Editing #\d{3}\./, `$1${pickerRow}.`)]);
}
const qOpen = lines.filter(l => /^- Q-(11|25|27|30|32|33) /.test(l)).map(remap);
const qAns = lines.filter(l => /^- Q-(24|26|28|29|31) — /.test(l)).map(remap);
// grids: rows / bullets that name a phase-2 row or requirement
const gridHeads = ['Job states', 'Error classes', 'Exit × stage', 'System back', 'Hidden clauses', 'Variants', 'Domain rules'];
const grid = (name: string) => {
  const i = lines.findIndex(l => l === `### ${name}`); if (i < 0) return '';
  let j = i + 1; while (j < lines.length && !/^#{2,3} /.test(lines[j])) j++;
  const body = lines.slice(i + 1, j);
  const isRow = (l: string) => /^\|/.test(l) && !/^\|[- |]+\|$/.test(l);
  const head = body.filter(l => /^\|/.test(l)).slice(0, 2);
  const keep = body.filter(l => (isRow(l) || /^- /.test(l)) && !head.includes(l) && ((l.match(/TC-\d{3}/g) ?? []).some(t => map.has(t)) || (l.match(/R-\d{3}/g) ?? []).some(P2)));
  if (name === 'Domain rules' || name === 'Error classes') keep.splice(0, keep.length, ...body.filter(l => (isRow(l) || /^- /.test(l)) && !head.includes(l))
    .map(l => name === 'Domain rules' && /^\| KP-\d+ \|/.test(l) && !(l.match(/TC-\d{3}/g) ?? []).some(t => map.has(t)) && !(l.match(/R-\d{3}/g) ?? []).some(P2)
      ? `${l.match(/^\| KP-\d+ \|/)![0]} n/a (11/E domain rule, covered in phd/batch-editing) |` : l));
  if (!keep.length) return '';
  const text = body.filter(l => !/^\|/.test(l) && !/^- /.test(l)).join('\n').trim();
  return `### ${name}\n\n${text ? text + '\n\n' : ''}${head.length ? head.join('\n') + '\n' : ''}${keep.map(remap).join('\n')}\n`;
};
const ledger = lines.filter(l => /^\| REQ-0(27|30) \|/.test(l)).map(remap)
  .concat('| REQ-028 (Batch Editing) | R-246, R-248, R-263, R-267, R-275 (phase-2 answers to Q-24, Q-26 – Q-29) |');

const md = `# Batch Editing Phase 2 — requirements (android)
Spec: the PM Figma page 584:2617 「27 1M UI/UX optimization & Support new features」 (file iWlQTjlmfykHfmlNvg9J4p), right half
「1/M support new features」 (sections 594:1044 notice, 594:1047 Spec - Flow, 596:2356 Spec - UI) and the delete sections
703:4440 Spec - Flow / 703:9077 Spec - UI (added 2026-12-02), read through figma-pm (qa1); spec set 2026-12-02.
\`[PM:p2-<board>; <rule IDs>]\` / \`[PMF:p2-del-*]\` = a board of that set (\`specs/2026-12-02/extracted/boards/\`).

**Own feature since 2026-12-02 (REQ-001):** split from phd/batch-editing Android v14 (its REQ-031), where phase 2 had been
merged on 2026-12-02 (REQ-027, REQ-028, REQ-030). App version 20.20.0 (Kanban: 「Batch editing: add text, filter,
backgound, sticker」, 「Batch editing UX Refinement」). Requirement IDs are kept from Batch Editing; rows are renumbered
(\`drafts/20261202-162746/id-map.json\`). 「Batch Editing #nnn」 names a row that stays in phd/batch-editing. The Design file
has no phase-2 frames yet, so every row is PM-only (pass 7) and needs a 1/M build.

## Scope
- R-320 [Req: REQ-001] This table covers what 1/M adds to or changes in Batch Edit (26'11/E, phd/batch-editing): the Batch edit shortcut and Picker tabs, seven tools, Filter / Text / Sticker / Background Art rooms, paid content, photo removal and the feature-room Discard Dialog. — NOT TESTABLE: scope statement.

${[...bySec].map(([s, ls]) => `## ${s}\n${ls.join('\n')}\n`).join('\n')}
## Batch Editing 11/E rules these rows rely on
Context from phd/batch-editing (tested there); listed because a row or a board trace here names them.
${ctxReqs.map(remap).map(l => /NOT TESTABLE/.test(l) || rows.some(r => r['Spec Ref'].includes(reqLine(l)!)) ? l : `${l} — NOT TESTABLE here: tested in phd/batch-editing.`).join('\n')}

## Open questions
${qOpen.join('\n')}

## Answered questions
${qAns.join('\n')}

## Coverage passes and standing inputs
${gridHeads.map(grid).filter(Boolean).join('\n')}
### Request ledger coverage

| Request | Requirements |
|---|---|
| REQ-001 | R-320 (this table: phase 2 split from phd/batch-editing v14) |
${ledger.join('\n')}

### Repeated screens

Screens drawn more than once on one board (pass 10).

| Board | Screen | What differs | Rows |
|---|---|---|---|
| p2-del-flow | * | flow repeats | same: the same state drawn again where another flow starts or returns (Batch Edit Room default, deleted) |
`;
// 11/E requirements only mentioned in passing (not defined here): name them as Batch Editing's
const defined = new Set([...md.matchAll(/^- (R-\d{3}) /gm)].map(m => m[1]));
const mdOut = md.split('\n').map(l => l.replace(/(?<!^- )\bR-(\d{3})\b/g, (m, n) => defined.has(m) || P2(m) ? m : `Batch Editing rule ${n}`)).join('\n');
writeFileSync(join(here, 'requirements.md'), mdOut);

// ---- traces from Batch Editing draft 20261202-160346 (same spec set), row ids remapped
const annOut = { ...ann, blocks: ann.blocks.map((b: any) => ({ ...b, trace: remap(String(b.trace)), carried_from: 'phd/batch-editing 20261202-160346' })) };
writeFileSync(join(here, 'annotation-trace.json'), JSON.stringify(annOut, null, 2) + '\n');
const ct = JSON.parse(readFileSync(join(traceDir, 'control-trace.json'), 'utf8'));
for (const e of ct.entries) if (e.press && /TC-\d/.test(e.press)) {
  const ids = (e.press.match(/TC-\d{3}/g) ?? []).map((t: string) => map.get(t)).filter(Boolean);
  e.press = ids.length ? ids.join(', ') : `n/a: pressed by the 11/E rows of phd/batch-editing (${e.press})`;
}
writeFileSync(join(here, 'control-trace.json'), JSON.stringify(ct, null, 1) + '\n');
console.log(`draft.csv ${rows.length} rows; requirements: ${p2Reqs.length} phase 2, ${ctxReqs.length} context; open Q ${qOpen.length}`);

// Draft 20261207-160000 (REQ-025): PM's PDRIOS-722 comment of 2026-10-01 「meta data: 決定全部feature都做…」 settles Q-13.
// Rebuilds draft.csv, requirements.md, spec.json, phases.json and questions.zh-Hant.json of this draft from the approved
// table, for the platform this file sits under (iOS only since 2026-12-08: PDRIOS-722 is an iOS ticket; the android branch below is unused).
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const STAMP = '20261207-160000';
const platform = process.argv[2] ?? (fileURLToPath(import.meta.url).includes('/android/') ? 'android' : 'ios');
const FEAT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const TABLE = join(FEAT, platform), DIR = join(TABLE, 'drafts', STAMP);
const P = platform === 'ios'
  ? { exp: 'TC-154', off: 'TC-064', anime: 'TC-070', on: 'TC-065', parked: 'TC-121 – TC-125', nonAi: 'TC-081', newId: 'TC-334', seg: 'R1-g', phase: 'R1',
      entries: ['TC-270', 'TC-275', 'TC-280', 'TC-285', 'TC-290', 'TC-295', 'TC-300', 'TC-305'] }
  : { exp: 'TC-157', off: 'TC-065', anime: 'TC-071', on: 'TC-066', parked: 'TC-123 – TC-127', nonAi: 'TC-082', newId: 'TC-375', seg: 'R5-g', phase: 'R5',
      entries: ['TC-295', 'TC-301', 'TC-307', 'TC-313', 'TC-319', 'TC-325', 'TC-331', 'TC-337'] };
const RULE = 'REQ-025';
const manifest = platform === 'ios' ? readFileSync(join(TABLE, 'manifest.json'), 'utf8') : readFileSync(join(TABLE, 'manifest.json'), 'utf8');
const version = JSON.parse(manifest).version;

// --- rows
const rows = readRecords(readFileSync(join(TABLE, 'cases.csv'), 'utf8').replace(/^﻿/, ''));
const out: Record<string, string>[] = [];
const mark = (r: Record<string, string>, reason: string) => Object.assign(r, { Change: 'modified', 'Change Reason': reason });
for (const r of rows) {
  r.Change = 'unchanged'; r['Change Reason'] = '';
  if (r.ID === P.exp) {
    r['Expected Result'] = [
      'Steps 1–3: each file carries one valid C2PA manifest, signed by CyberLink',
      'Steps 1–3: the manifest marks the content as containing AI (record its digitalSourceType), has one action and no ingredient',
      'Step 3: the switch On export carries the same manifest as the switch Off export of the same project (step 1), apart from its IDs and hash',
    ].join('\n');
    r['Spec Ref'] = 'R-066, R-052, R-056; REQ-014, REQ-025';
    r.Notes = `REQ-025: PM ruled on PDRIOS-722 (2026-10-01) that every feature adds metadata so it is not lost when an AI result is edited; Q-13 is closed. No new export: the row reads the files ${P.off}, ${P.anime} and ${P.on} produced, so keep them in the run folder's files/. The timeline tool's own asset is still parked (${P.parked}).`;
    mark(r, 'R-066 (REQ-025): editor exports that hold AI content keep a CyberLink manifest; the row now asserts it instead of recording it for PM (Q-13 closed)');
  } else if (P.entries.includes(r.ID)) {
    const exp = r['Expected Result'].split('\n');
    const i = exp.findIndex(l => /Q-13/.test(l));
    if (i < 0) throw new Error(`${r.ID}: no Q-13 step`);
    const step = exp[i].match(/^Step \d+/)![0];
    exp[i] = `${step}: one valid C2PA manifest signed by CyberLink that marks the content as containing AI (record its digitalSourceType), one action and no ingredient, as ${P.exp}`;
    r['Expected Result'] = exp.join('\n');
    r['Spec Ref'] = r['Spec Ref'].replace('R-053', 'R-066').replace('REQ-015', 'REQ-015, REQ-025');
    mark(r, 'R-066 (REQ-025): the export\'s manifest is now asserted, no longer recorded for PM (Q-13 closed)');
  }
  out.push(r);
  if (r.ID === P.exp) out.push({
    ID: P.newId, Section: 'C2PA metadata',
    Precondition: '1. A project with only non-AI clips, text and stickers: no AI content on any track (the project of ' + P.nonAi + ' may be reused)',
    Action: ['1. Tap 「Export」', '2. Tap 「Produce」', '3. Copy the file to the computer', '4. Read its Content Credentials (c2patool <file>)'].join('\n'),
    'Expected Result': [
      'Step 4: record whether the file carries a C2PA manifest or c2patool answers 「No claim found」',
      'Step 4: for a manifest, record its signer, its actions with their digitalSourceType, and any ingredient',
      'Step 4: the PM ruling names only files that hold AI content (R-066, Q-24), so no outcome is a Pass: record what was read as Fail (question) for PM',
    ].join('\n'),
    Priority: 'P2', 'Spec Ref': 'R-066; REQ-014, REQ-025',
    Notes: 'Q-24. The export of a project with no AI content: whether 「全部feature都做」 reaches it.',
    Change: 'new', 'Change Reason': 'Q-24 (REQ-025, REQ-014): the PM ruling says every feature adds metadata but names only files holding AI content; this row observes an export with none',
  });
}
const cols = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
writeFileSync(join(DIR, 'draft.csv'), '﻿' + writeRecords(cols, out));

// --- requirements
// the approved requirements.md lost the Repeated screens grid on the last Save; the draft it came from still has it
let req = readFileSync(join(TABLE, 'drafts', '20261201-130000', 'requirements.md'), 'utf8');
const sub = (from: RegExp | string, to: string) => { const b = req; req = req.replace(from as any, to); if (b === req) throw new Error('no match: ' + from); };
const QUOTE = '「meta data: 決定全部feature都做 因為就算是非gen AI的功能，user也有可能把AI生成的結果拿過去編輯，這時候要確保metadata不會掉」';
sub(/\n\n## Settings entry/, `\n\nDraft ${STAMP} [Req: REQ-025]: PM's comment on the iOS Jira PDRIOS-722 (Phoebe_Chang, 2026-10-01) ${QUOTE} was\nmissed when the ticket was read: the spec set kept only the description. It settles Q-13 for exports: an editor export that holds\nAI content keeps a CyberLink manifest. New: R-066, Q-24, ${P.newId}; changed: ${P.exp} (asserts the manifest) and the eight editor-entry exports\n(${P.entries.join(', ')}, the export's Content Credentials step asserts it). Q-13 leaves the Open questions; the timeline assets stay parked under R-053.\n\n## Settings entry`);
sub(/(\n- R-056 [^\n]*)/, `$1\n- R-066 [Jira PDRIOS-722 comment (PM Phoebe_Chang, 2026-10-01) ${QUOTE}; Req: REQ-025] Every feature adds metadata, not only the generative ones: a file the app exports or saves from a non-AI feature (the editor's Export, a result opened in 「Full Editor」) that holds AI content keeps one C2PA manifest signed by CyberLink, marking the content as containing AI (\`digitalSourceType\` compositeWithTrainedAlgorithmicMedia or trainedAlgorithmicMedia), with one action and no ingredient as R-056; the switch does not change it (R-052). Whether an export with no AI content carries one is Q-24.`);
sub(/no file of it can be read \(Q-13\)\./, `no file of it can be read (rows ${P.parked} parked).`);
sub(/\n- Q-13 [^\n]*/, '');
sub(/(\n- Q-22 [^\n]*)/, `$1\n- Q-24 R-066 (PM, REQ-025) says every feature adds metadata so it is not lost when an AI result is edited, but names only files that hold AI content. Does an export of a project with no AI content (only non-AI clips, text and stickers) carry a C2PA manifest, and what does it state? Assumption: nothing is required of it. ${P.newId} exports such a project, reads its Content Credentials and records what it carries as Fail (question) for PM. R-066.`);
sub(/\(parked, Q-13\)/, '(parked)');
sub(/\| R-053 \| whether an editor export that holds signed AI content carries a manifest \(Q-13\) \|[^\n]*/,
  `| R-066 | an editor export that holds AI content keeps a CyberLink manifest | c2patool on the exported files of the AI Text to Speech and AI Anime projects (switch Off and On) and of each editor entry's export | ${[P.exp, ...P.entries].join(', ')} |\n| R-066 | whether an export with no AI content carries a manifest (Q-24) | c2patool on the export of a project with only non-AI content | ${P.newId} |`);
sub(/(\| REQ-015 \(table: every entry point[^\n]*)/, `$1\n| REQ-025 (table: PM ruling on PDRIOS-722, metadata in every feature, 2026-10-01; recorded 2026-12-07) | R-066 (${P.exp}, ${P.entries.join(', ')}); Q-24 (${P.newId}); Q-13 closed |`);
sub(/(\n### Domain rules\n\| Entry \| Requirements \|\n\|---\|---\|)/, `$1\n| KF-012 The tools in the AIGC watermark scope | Q-11 (the tool list; RD puts Video Object Removal and Music Generator outside the visible-watermark scope, while R-050 / R-066 keep every saved AI result signed). Not re-applied to rows in draft ${STAMP}, which carries REQ-025 only |`);
writeFileSync(join(DIR, 'requirements.md'), req);

// --- spec.json, phases.json, questions.zh-Hant.json
const spec = JSON.parse(readFileSync(join(TABLE, 'drafts', '20261201-130000', 'spec.json'), 'utf8'));
Object.assign(spec, { draft: STAMP, created_at: new Date().toISOString(), based_on_version: version });
writeFileSync(join(DIR, 'spec.json'), JSON.stringify(spec, null, 2) + '\n');
const ph = JSON.parse(readFileSync(join(DIR, 'phases.json'), 'utf8'));
const seg = ph.phases.find((x: any) => x.id === P.phase).segments.find((s: any) => s.id === P.seg);
if (!seg.cases.includes(P.newId)) seg.cases.splice(seg.cases.indexOf(P.exp) + 1, 0, P.newId);
ph.needs[P.newId] = ['c2pa-tool'];
writeFileSync(join(DIR, 'phases.json'), JSON.stringify(ph, null, 2) + '\n');
const q = JSON.parse(readFileSync(join(DIR, 'questions.zh-Hant.json'), 'utf8'));
delete q['Q-13'];
q['Q-24'] = `R-066（PM，REQ-025）說每個功能都要加 metadata，避免 AI 結果拿去編輯後 metadata 掉了，但只講到含有 AI 內容的檔案。只有非 AI 素材（一般影片、文字、貼圖）的專案匯出時，要不要帶 C2PA manifest？內容該寫什麼？假設：對它沒有要求。${P.newId} 匯出這樣的專案、讀它的 Content Credentials，把讀到的內容記為 Fail（question）交給 PM。`;
writeFileSync(join(DIR, 'questions.zh-Hant.json'), JSON.stringify(q, null, 2) + '\n');
console.log(platform, { rows: out.length, modified: out.filter(r => r.Change === 'modified').map(r => r.ID), new: P.newId });

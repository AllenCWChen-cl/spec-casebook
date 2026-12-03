// requirements.md of draft 20261202-162614 (REQ-031): v10 (no phase 2) plus the user's 11/E rulings since
// (REQ-028 Q-15, Q-18 – Q-23; REQ-029). Phase 2 moved to phd/batch-editing-phase2.
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-162614/build-req.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let md = readFileSync(join(here, '..', '..', 'history', 'v10-requirements.md'), 'utf8').replace(/\r\n/g, '\n');
const swap = (from: string | RegExp, to: string) => { const before = md; md = md.replace(from, to); if (md === before) throw new Error(`not found: ${from}`); };
const line = (id: string) => { const m = md.match(new RegExp(`^- ${id} [^\\n]*$`, 'm')); if (!m) throw new Error(id); return m[0]; };
const setLine = (id: string, text: string) => swap(line(id), text);
const appendTo = (id: string, text: string) => swap(line(id), `${line(id)} ${text}`);

// Q-15 onwards sat after the ledger table (outside 「## Open questions」): move them in (as v11 did)
{
  const i = md.indexOf('### Request ledger coverage');
  const tail = md.slice(i).split('\n');
  const isQ = (l: string) => /^- Q-\d+ /.test(l);
  const qs = tail.filter(isQ);
  md = md.slice(0, i) + tail.filter(l => !isQ(l)).join('\n').replace(/\n+$/, '\n');
  swap('\n## Answered questions', `\n${qs.join('\n')}\n\n## Answered questions`);
}

// rulings (REQ-028, REQ-029)
setLine('R-018', '- R-018 [PM:picker-over-max; DR-01; ruling REQ-029] Selecting a 21st photo is blocked with the toast 「You can only select 20 photos.」 (user, 2026-12-02: the app\'s copy is expected; PM wrote 「Please pick at most 20 photos.」).');
appendTo('R-022', '**Ruling REQ-028 (Q-15):** the deeplink lands like the shortcut, on the Picker 「Batch」 tab (TC-152).');
setLine('R-090', '- R-090 [PM:adjust-default; D1-11, DR-03, DR-06; DS:design-light-adjust 「adjust」 41:923; REQ-020; ruling REQ-028] The room matches the 26\'10/E Adjustment room (Light / Color / Details), without Subject Detection and without 「AI Exposure」: AI Exposure is in the single-photo Edit Room only (user, Q-18 answered: 「單張才會出現ai exposure, batch的不會出現」; PM DR-06 holds over the Design frames that draw it).');
appendTo('R-113', '**Ruling REQ-028 (Q-19):** the AI Enhance page shows no credit pill either (TC-084).');
setLine('R-153', '- R-153 [PM:save-saved; D1-07; DS:ds-save2; ruling REQ-028] The new Batch Save page shows a thumbnail grid under the title 「Saved N photos」 (user, Q-20 answered: the PM copy, not the Design\'s 「Save N photos」).');
appendTo('R-031', '**Ruling REQ-028 (Q-21):** the feedback button belongs in the batch room and opens the feedback page for sending feedback to CyberLink (TC-024, TC-154).');
appendTo('R-050', '**Ruling REQ-028 (Q-22):** ‹ is the same as ✕: it drops the room\'s changes (TC-155).');
setLine('R-239', '- R-239 [DS:design-light-adjust 41:923 「top/ic_info」; REQ-020; ruling REQ-028] ⓘ at the top left of the batch Adjustment room opens the existing help for Adjustment, as in today\'s Adjustment room (Q-23 answered).');

const answered: Record<string, string> = {
  'Q-15': 'the deeplink lands like the shortcut (「和捷徑一樣」): R-022; TC-152.',
  'Q-18': 'no AI Exposure in batch, only in the single Edit Room (「單張才會出現ai exposure, batch的不會出現」): R-090; TC-070, TC-172 modified, TC-173 removed.',
  'Q-19': 'no credit pill (「不會出現credit」): R-113; TC-084.',
  'Q-20': '「Saved 12 photos」: R-153; TC-128.',
  'Q-21': 'the feedback button is there and opens the feedback page: R-031; TC-024, TC-154.',
  'Q-22': '‹ is the same as ✕ (「一樣」): R-050; TC-155.',
  'Q-23': 'ⓘ opens the help as in today\'s Adjustment room: R-239; TC-175.',
};
const added: string[] = [];
for (const [q, a] of Object.entries(answered)) { swap(new RegExp(`^- ${q} [^\\n]*\\n`, 'm'), ''); added.push(`- ${q} — answered by the user, 2026-12-02 (REQ-028): ${a}`); }
swap(/(## Answered questions\n)/, `$1${added.join('\n')}\n`);

swap('| R-090 | Premium user, AI Exposure (「Try it」, KP-014) | TC-172 |\n| R-090 | Free user, AI Exposure (「Upgrade to VIP」, KP-014) | TC-173 |\n', '');
swap(/\| KP-014 \| R-090 \(AI Exposure shown[^\n]*\|/, '| KP-014 | n/a (batch has no AI Exposure: ruling REQ-028, Q-18; R-090) |');
swap(/\| KP-020 \| n\/a \(the batch AI Enhance page shows no credit count, R-113; a pill drawn on the Discard frame: Q-19\) \|/, '| KP-020 | n/a (the batch AI Enhance page shows no credit count and no credit pill, R-113, ruling REQ-028) |');
swap(/\| KP-025 \| n\/a \(where an AI Exposure result[^\n]*\|/, '| KP-025 | n/a (batch has no AI Exposure, R-090; batch saves go to the gallery, R-150) |');

// scope and ledger
swap(/(## Scope\n)/, '$1Phase 2 (27 1M: Filter, Text, Sticker, Background Art, photo removal, feature-room Discard Dialog; REQ-027, REQ-030) is its own feature since 2026-12-02: phd/batch-editing-phase2, app 20.20.0 (REQ-031). This table covers 26\'11/E only.\n\n');
swap(/(\| REQ-020 \| R-090,[^\n]*\n)/, `$1| REQ-028 | R-022, R-031, R-050, R-090, R-113, R-153, R-239 (11/E answers to Q-15, Q-18 – Q-23; TC-024, TC-070, TC-084, TC-128, TC-152, TC-154, TC-155, TC-172, TC-175 modified, TC-173 removed) |\n| REQ-029 | R-018 (21st-photo toast copy; TC-012) |\n| REQ-031 | scope: phase 2 moved to phd/batch-editing-phase2; the v11 – v14 phase-2 rows and requirements left this table |\n`);

swap(/^(- Q-11 [^\n]*?)\s*$/m, '$1 Rows: TC-137 – TC-149.');
md = md.trimEnd() + `\n\n### Repeated screens\n\nScreens drawn more than once on one board (pass 10, added 2026-12-02 with REQ-031).\n\n| Board | Screen | What differs | Rows |\n|---|---|---|---|
| design-light-enhance | Enhance_1 | the AI Enhance page in its states | same: one frame name reused for the states named by the board's own labels; each state has its AI Enhance row (R-110 – R-129) |
| design-dark-enhance | Enhance_1 | the AI Enhance page in its states (dark) | same: the dark copies of design-light-enhance, checked by the design check |
| design-light-save | canvas_img_focus | the Batch Save page before / after scrolling | same: one layout drawn twice; R-153 – R-157 rows |
| design-dark-save | canvas_img_focus | the Batch Save page (dark) | same: the dark copies of design-light-save |
| pm-flow-1 | Launcher（同 Launcher） | flow repeat | same: the Launcher drawn again where another flow starts |
| pm-flow-3 | Batch Edit Room · default (NEW) | flow repeat | same: the same state where another flow returns |
| pm-ui-5 | Batch Edit Room · AI Enhance · network_i | flow repeat | same: the network-interrupted state drawn for both failure counts (R-126) |
`;
writeFileSync(join(here, 'requirements.md'), md);
console.log('requirements.md written');

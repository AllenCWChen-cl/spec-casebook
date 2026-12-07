// Builds draft 20261111-170000 for pdr/video-enhance (REQ-011: the spec agent v1's main PDF is a 2026-10-07 export of the
// old 26.09_v2 state; a rule that today's board contradicts is dropped). Same script in the ios and android drafts.
// Usage: node library/pdr/video-enhance/<platform>/drafts/20261111-170000/build-draft.ts
// Starts from the approved cases.csv and requirements.md of its platform; changes R-015, R-044, R-196, Q-13, Q-23 and
// rows TC-022 / TC-058; every other row is `unchanged`.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const PLAT = basename(join(HERE, '..', '..'));
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const DS = 'Design ds-ai-video-enhance 預設值規則 「Resolution 依來源（選不低於來源解析度的最小選項；來源超過最高選項時取最高）」, lookup 1081p → 4K';

const rows = readRecords(readFileSync(join(HERE, '..', '..', 'cases.csv'), 'utf8')).map(r => ({ ...r, Change: 'unchanged', 'Change Reason': '' }));
const set = (id: string, f: Record<string, string>, reason: string) => {
  const r = rows.find(x => x.ID === id); if (!r) throw new Error(id);
  Object.assign(r, f, { Change: 'modified', 'Change Reason': reason });
};
set('TC-022', {
  'Expected Result': 'Steps 1–3: each opens the panel like any other source: 「4K」 is selected (a source above the highest option takes the highest), the Preview shows the video and plays it, and the badge at its lower right shows the source\'s own fps and resolution (e.g. 「30fps · 1440p」, 「30fps · 2160p」, 「30fps · 4320p」). Steps 4–5: each is greyed, the tap shows 「This video isn\'t supported. Try one up to 4K.」 and no panel opens',
  'Spec Ref': 'R-196, R-044, R-015',
  Notes: `Steps 1–3: ${DS} [Req: REQ-011]; the spec agent v1's 2K+ block (TC-VE2-097 / 098) follows the 2026-10-07 export of the old board and is dropped. PM E1 [待確認] (≤ 4K, over 4K greyed) is older than the Design (Q-13), so a difference on the 8K step is still filed. Steps 4–5: PM E1 / A2 [建議] and [待確認] (Q-13), a difference is a PM question. Needs the five fixtures (fixtures.md).`,
}, 'REQ-011: today\'s Design board takes the highest option (4K) for a source above it, so 2K+ sources open the panel; the 2K+ block came from the old board (spec agent v1 TC-VE2-097 / 098, R-196)');
set('TC-058', {
  Notes: `1440p, 4K and 8K sources also default to 4K (R-196, TC-022 steps 1–3): ${DS} [Req: REQ-011]. Needs the two fixture videos.`,
}, 'REQ-011: Note only; the 1440p+ sources are checked in TC-022 again instead of being rejected');
// REQ-012 (reviewer rulings on batch 2, 2026-11-11), Android only: no 「You're all set」 dialog (iOS only); Android sells
// only Free and Pro (Pro+ is iOS only).
if (PLAT === 'android') {
  const R12 = 'REQ-012: Android has only Free and Pro; 「Pro+」 is iOS only (reviewer ruling on batch 2, F-10; KP-006)';
  set('TC-004', {
    'Expected Result': 'The tool carries the 「Pro」 badge, the same badge 「Fix Shake」 carries (Android has no 「Pro+」)',
    Notes: 'The Design draws 「Pro+」 (Timeline_default) for iOS; Android sells only Free and Pro [Req: REQ-012; KP-006]. Badges show only on a Free account.',
  }, R12);
  set('TC-093', {
    Action: '1. Tap 「Monthly」\n2. Tap 「Yearly」',
    'Expected Result': 'A single 「PowerDirector Pro」 page with no Pro / Pro+ tabs: a yearly and a monthly plan, 「Continue」 and the footer 「Terms of Service」 「Privacy Policy」 「Restore Purchase」; each plan tap selects that plan',
    Notes: 'The Design\'s IAP_US frame (Pro / Pro+ tabs, 「Tap to compare」) is the iOS page; Android sells only Free and Pro [Req: REQ-012; KP-006]. Plan tags, discounts and prices are store data: never assert them (KP-042). Q-7 (trial line) not asserted.',
  }, R12);
  set('TC-095', {
    Action: '1. Tap 「Continue」\n2. Complete the Google Play purchase sheet',
    'Expected Result': 'After step 2 the IAP page closes and the panel is back (no 「You\'re all set」 dialog on Android) with the balance updated in the credit pill, the selection and 「Sharp」 kept, the CTA 「Enhance ◆ <credits>」, and nothing sent until the CTA is tapped',
    Notes: 'Parked: needs a purchase (user go-ahead each time). 「You\'re all set」 / 「Your purchase was successful.」 (Design arrows 3293-13678 / 13679) is the iOS dialog [Req: REQ-012]; 「no auto-send」 is PM C2 [建議].',
  }, 'REQ-012: the 「You\'re all set」 dialog is iOS only; Android returns straight to the panel (reviewer ruling on batch 2, F-3)');
}
writeFileSync(join(HERE, 'draft.csv'), writeRecords(COLS, rows));

let req = readFileSync(join(HERE, '..', '..', 'requirements.md'), 'utf8');
const rep = (re: RegExp, to: string) => { if (!re.test(req)) throw new Error('not found: ' + re); req = req.replace(re, to); };
rep(/^- R-015 (\[[^\n]*?\]) (A video the feature cannot take[^\n]*?)Sources of 2K and up \(PM E1's 「over 4K」 included\) follow R-196\.$/m,
  '- R-015 $1 $2Sources of 2K and up, over 4K included, open the panel (R-196, the Design\'s lookup; PM E1\'s 「over 4K」 greying is older, Q-13).');
rep(/^- R-196 \[[^\n]*$/m,
  `- R-196 [DS:ds-ai-video-enhance 預設值規則 「來源超過最高選項時取最高」 + lookup 1081p → 4K; Req: REQ-011] A source of 2K or higher (1440p, 4K 3840 × 2160, 8K 7680 × 4320; either orientation) opens the panel like any other: 「4K」 is selected, the Preview shows and plays the video and its badge shows the source's own fps and resolution. Before 2026-11-11 this was a 2K+ block taken from the spec agent v1 (TC-VE2-097 / 098), whose PDF is a 2026-10-07 export of the old board state; today's board contradicts it (REQ-011). PM E1's 「≤ 4K」 is older than the Design (Q-13).`);
rep(/^- R-044 \[DS:ds-ai-video-enhance 預設值規則 \+ 對照表; Req: REQ-008; spec agent v1 TC-VE2-030, TC-VE2-096 – TC-VE2-098\] ([^\n]*?)1081p up to below 2K \(1439p\) → 「4K」\. A 1440p \(2K\) or larger source never reaches the panel \(R-196\); the 4K output option stays \(R-045\)\./m,
  '- R-044 [DS:ds-ai-video-enhance 預設值規則 + 對照表; Req: REQ-008, REQ-011; spec agent v1 TC-VE2-030, TC-VE2-096] $11081p and above → 「4K」 (a source above the highest option takes the highest, so 1440p, 4K and 8K select 4K too, R-196); the 4K output option stays (R-045).');
rep(/^- Q-13 Supported sources \[待確認\]: ([^\n]*?)Partly settled by REQ-008:[^\n]*?\(R-196\)\. /m,
  '- Q-13 Supported sources [待確認]: $1The Design\'s 預設值規則 (newer, 1005 labels) takes the highest option for a larger source, so 2K, 4K and 8K sources open the panel with 4K (R-196, REQ-011); PM E1\'s 「≤ 4K」 and its greying of larger sources stay open for PM. ');
rep(/^- Q-23 2K\+ rejection[^\n]*\n/m, '');
rep(/^\| R-196 \| a 2K\+ source is not loaded and no task starts \| [^\n]*$/m,
  '| R-196 | a 2K+ source opens the panel with 4K | 「4K」 selected; the Preview plays; the badge shows the source fps and resolution | TC-022 |');
rep(/^\| R-044 \| 1081p\+ → 4K \| TC-058 \|$/m, '| R-044 | 1081p+ → 4K | TC-058, TC-022 |');
req = req.replace(/(^## Entry points)/m,
  'Draft 20261111-170000 [Req: REQ-011]: the spec agent v1\'s main PDF (74bcea79) is a 2026-10-07 export of the old state of\nthe same 26.09_v2 section, so its cases never override today\'s board. R-196 (2K+ rejected) is contradicted by the\nDesign\'s 預設值規則 (「來源超過最高選項時取最高」) and now states that rule; changed: R-015, R-044, R-196, Q-13;\nremoved: Q-23 (no 2K+ block, no message to ask about).\n\n$1');
const ledger = /^(\| REQ-008 \([^\n]*\|[^\n]*\|)$/m;
if (!ledger.test(req)) throw new Error('ledger');
req = req.replace(ledger, '$1\n| REQ-011 (analysis: spec agent v1 cases from the old 26.09_v2 export never override today\'s board; the 2K+ block dropped) | R-015, R-044, R-196, Q-13 |');
if (PLAT === 'android') {
  rep(/^(- R-005 \[DS:ds-entry-points Timeline_default\] The clip toolbar's 「AI Video Enhance」 tool carries a 「Pro\+」 badge\.)$/m,
    '$1 On Android it is 「Pro」: Android sells only Free and Pro, 「Pro+」 is iOS only [Req: REQ-012; KP-006].');
  rep(/^(- R-072 \[DS:ds-main-flow IAP_US\] [^\n]*)$/m,
    '$1 On Android the page is a single 「PowerDirector Pro」 page with no tabs and no 「Tap to compare」 (Android sells only Free and Pro) [Req: REQ-012].');
  rep(/^(- R-074 \[DS:ds-main-flow arrows 3293-13677, 3293-13678\] [^\n]*)$/m,
    '$1 That dialog is iOS only: on Android the IAP page closes and the panel is back at once (R-075) [Req: REQ-012].');
  const q = /^- Q-25 Android unlock wording[^\n]*\n/m;
  const m = req.match(q); if (!m) throw new Error('Q-25');
  req = req.replace(q, '');
  req = req.replace(/^(## Answered questions\n)/m, `$1- ${m[0].slice(2).trim()} Answer (2026-11-11, REQ-012, reviewer ruling on batch 2): Android has only Free and Pro; 「Pro+」 is iOS only, so the badge reads 「Pro」 and the IAP is a single Pro page (R-005, R-072); the 「You're all set」 dialog is iOS only (R-074).\n`);
  rep(/^(\| Requirement \| Variant \| Rows \|\n\|[^\n]*\|\n)/m,
    '$1| R-005 | Free on Android: the 「Pro」 badge | TC-004 |\n| R-005 | 「Pro+」 badge (iOS) | n/a (Android has no Pro+, REQ-012) |\n');
  req = req.replace(/(\n\| REQ-011 [^\n]*)/, '$1\n| REQ-012 (rulings, Android: no Pro+; no 「You\'re all set」 dialog) | R-005, R-072, R-074, Q-25 |');
}
writeFileSync(join(HERE, 'requirements.md'), req);
console.log(`${PLAT}: ${rows.length} rows, ${rows.filter(r => r.Change !== 'unchanged').length} modified`);

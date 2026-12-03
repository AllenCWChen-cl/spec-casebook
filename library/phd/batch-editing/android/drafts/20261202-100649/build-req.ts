// requirements.md of draft 20261202-100649 (REQ-028): approved v11 with the user's answers of 2026-12-02.
// Rebuild: node library/phd/batch-editing/android/drafts/20261202-100649/build-req.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let md = readFileSync(join(here, '..', '..', 'history', 'v11-requirements.md'), 'utf8').replace(/\r\n/g, '\n');
const swap = (from: string | RegExp, to: string) => { const before = md; md = md.replace(from, to); if (md === before) throw new Error(`not found: ${from}`); };
const line = (id: string) => { const m = md.match(new RegExp(`^- ${id} [^\\n]*$`, 'm')); if (!m) throw new Error(id); return m[0]; };
const setLine = (id: string, text: string) => swap(line(id), text);
const appendTo = (id: string, text: string) => swap(line(id), `${line(id)} ${text}`);

// requirements
appendTo('R-022', '**Ruling REQ-028 (Q-15):** the deeplink lands like the shortcut, on the Picker 「Batch」 tab (TC-152).');
setLine('R-090', '- R-090 [PM:adjust-default; D1-11, DR-03, DR-06; DS:design-light-adjust 「adjust」 41:923; REQ-020; ruling REQ-028] The room matches the 26\'10/E Adjustment room (Light / Color / Details), without Subject Detection and without 「AI Exposure」: AI Exposure is in the single-photo Edit Room only (user, Q-18 answered: 「單張才會出現ai exposure, batch的不會出現」; PM DR-06 holds over the Design frames that draw it).');
appendTo('R-113', '**Ruling REQ-028 (Q-19):** the AI Enhance page shows no credit pill either (TC-084).');
setLine('R-153', '- R-153 [PM:save-saved; D1-07; DS:ds-save2; ruling REQ-028] The new Batch Save page shows a thumbnail grid under the title 「Saved N photos」 (user, Q-20 answered: the PM copy, not the Design\'s 「Save N photos」).');
appendTo('R-031', '**Ruling REQ-028 (Q-21):** the feedback button belongs in the batch room and opens the feedback page for sending feedback to CyberLink (TC-024, TC-154).');
appendTo('R-050', '**Ruling REQ-028 (Q-22):** ‹ is the same as ✕ (TC-155).');
setLine('R-239', '- R-239 [DS:design-light-adjust 41:923 「top/ic_info」; REQ-020; ruling REQ-028] ⓘ at the top left of the batch Adjustment room opens the existing help for Adjustment, as in today\'s Adjustment room (Q-23 answered).');
swap('Filter thumbnails use the CMS images, not the user\'s photo (the flow callout says 「縮圖一律用第 1 張預覽」: Q-24).', 'Filter thumbnails use the CMS images, not the user\'s photo (ruling REQ-028, Q-24 answered: 「用CMS的」; the flow callout 「縮圖一律用第 1 張預覽」 is superseded).');
appendTo('R-275', '**Ruling REQ-028 (Q-26):** when the current photo is removed, the next photo becomes current (TC-183).');
appendTo('R-246', '**Ruling REQ-028 (Q-27):** Reset is one step of the room history (what it clears is still open: Q-27).');
appendTo('R-248', '**Ruling REQ-028 (Q-28):** 「Text bubble」 opens the Text bubble room, which follows the Text Room 「All」 rules (TC-219).');
appendTo('R-267', '**Ruling REQ-028 (Q-29):** a plain 「All」 shows 「Applied to N photos」 here too (TC-241).');


// open questions → answered
const answered: Record<string, string> = {
  'Q-15': 'the deeplink lands like the shortcut (「和捷徑一樣」): R-022; TC-152.',
  'Q-18': 'no AI Exposure in batch, only in the single Edit Room (「單張才會出現ai exposure, batch的不會出現」): R-090; TC-070, TC-172 modified, TC-173 removed.',
  'Q-19': 'no credit pill (「不會出現credit」): R-113; TC-084.',
  'Q-20': '「Saved 12 photos」: R-153; TC-128, TC-182.',
  'Q-21': 'the feedback button is there and opens the feedback page: R-031; TC-024, TC-154.',
  'Q-22': '‹ is the same as ✕ (「一樣」): R-050; TC-155.',
  'Q-23': 'ⓘ opens the help as in today\'s Adjustment room: R-239; TC-175.',
  'Q-24': 'CMS images (「用CMS的」): R-263; TC-196.',
  'Q-26': 'the next photo becomes current (「換下一張」): R-275; TC-183.',
  'Q-28': 'the Text bubble room follows the Text Room rules (「一樣」): R-248; TC-219.',
  'Q-29': 'a plain 「All」 shows 「Applied to N photos」 (「會」): R-267; TC-241.',
};
const added: string[] = [];
for (const [q, a] of Object.entries(answered)) { md = md.replace(new RegExp(`^- ${q} [^\\n]*\\n`, 'm'), ''); added.push(`- ${q} — answered by the user, 2026-12-02 (REQ-028): ${a}`); }
swap(line('Q-27'), '- Q-27 DR-03 names one shared Reset in each room. Answered in part (REQ-028): Reset is one history step. Still open: does Reset in the Filter room clear the current photo or every photo? 「清除範圍還要再詢問」. TC-201 records it. (R-246)');
swap(/(## Answered questions\n)/, `$1${added.join('\n')}\n`);

// grids
swap('| R-090 | Premium user, AI Exposure (「Try it」, KP-014) | TC-172 |\n| R-090 | Free user, AI Exposure (「Upgrade to VIP」, KP-014) | TC-173 |\n', '');
swap(/\| KP-014 \| R-090 \(AI Exposure shown[^\n]*\|/, '| KP-014 | n/a (batch has no AI Exposure: ruling REQ-028, Q-18; R-090) |');
swap(/\| KP-020 \| n\/a \(the batch AI Enhance page shows no credit count, R-113; a pill drawn on the Discard frame: Q-19\) \|/, '| KP-020 | n/a (the batch AI Enhance page shows no credit count and no credit pill, R-113, ruling REQ-028) |');
swap(/\| KP-025 \| n\/a \(where an AI Exposure result[^\n]*\|/, '| KP-025 | n/a (batch has no AI Exposure, R-090; batch saves go to the gallery, R-150) |');
swap(/(\| REQ-027 \|[^\n]*\n)/, `$1| REQ-028 | R-022, R-031, R-050, R-090, R-113, R-153, R-239, R-246, R-248, R-263, R-267, R-275 (answers to Q-15, Q-18 – Q-24, Q-26 – Q-29; TC-024, TC-070, TC-084, TC-128, TC-152, TC-154, TC-155, TC-172, TC-175, TC-182, TC-183, TC-196, TC-201, TC-219, TC-241 modified, TC-173 removed) |\n`);

writeFileSync(join(here, 'requirements.md'), md);
console.log('requirements.md written');

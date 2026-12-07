// Builds the iOS draft of pdr/christmas-new-year-sale from the Android draft 20261127-140007
// (approved v3 + the unsaved Auto Pass draft), per the user's request of 2026-12-04 (REQ-018):
// every Android row that also exists on iOS, rewritten for iOS controls (App Store, developer server,
// sandbox Apple Account, edge swipe instead of system Back). Rerun: node <this file>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const androidDraft = join(here, '../../../android/drafts/20261127-140007');

// --- tiny CSV reader / writer (RFC 4180, as the casebook writes it) ---
function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let f = ''; let q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows;
}
const cell = (s: string) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;

type Row = Record<string, string>;
const [head, ...body] = parseCsv(readFileSync(join(androidDraft, 'draft.csv'), 'utf8'));
const rows: Row[] = body.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));

// --- platform terms, applied to every text field in this order ---
const terms: [RegExp, string][] = [
  [/Stage server, RD test date/g, 'Developer server, test date'],
  [/stage server, RD test date/g, 'developer server, test date'],
  [/(\d\. )Stage server/g, '$1Developer server'],
  [/RD test date/g, 'test date'],
  [/Google Play account in the US store \(Play Billing Lab\)/g, 'Sandbox Apple Account on the US App Store'],
  [/Play Billing Lab sets the test account's country to (\w+)/g, "The sandbox Apple Account's App Store country is $1"],
  [/Q-17 ruling \(REQ-002\): the country comes from Play Billing Lab\./g, 'Q-17 ruling (REQ-002) on iOS: the country of the sandbox Apple Account (Q-20: whether the iOS sale keeps this rule).'],
  [/Play country (\w+)/g, 'App Store country $1 (sandbox Apple Account)'],
  [/Free license-tester account \(Play sheet shows 「Test card, always approves」\)/g, 'Free account on a sandbox Apple Account (the App Store sheet shows 「Sandbox」; the user types its password, KP-064)'],
  [/Free license-tester account/g, 'Free account on a sandbox Apple Account'],
  [/Pro license-tester account/g, 'Pro account on a sandbox Apple Account'],
  [/Subscribe in the Google Play panel/g, 'Subscribe in the App Store sheet (the user types the sandbox password)'],
  [/The Google Play payment panel/g, 'The App Store payment sheet'],
  [/the Google Play payment panel/g, 'the App Store payment sheet'],
  [/The Google Play panel/g, 'The App Store payment sheet'],
  [/the Google Play panel/g, 'the App Store payment sheet'],
  [/checks Google Play for purchases/g, 'checks the App Store for purchases'],
  [/Payment panel opened/g, 'App Store payment sheet opened'],
  [/The panel closes/g, 'The sheet closes'],

  [/Logcat running/g, 'App log on (Launcher ⋯ › Write Log)'],
  [/SKU annualsubscription_christmas_2611/g, 'the iOS Christmas annual campaign product (Q-20)'],
  [/SKU monthlysubscription_christmas_2611/g, 'the iOS Christmas monthly campaign product (Q-20)'],
  [/SKU annualsubscription_newyear_2611/g, 'the iOS New Year annual campaign product (Q-20)'],
  [/SKU monthlysubscription_newyear_2611/g, 'the iOS New Year monthly campaign product (Q-20)'],
  [/the same SKU pdrm_2000_credit_paiduser_christmas/g, 'the same iOS 2000-credit campaign product (Q-20)'],
  [/SKU pdrm_2000_credit_paiduser_christmas/g, 'the iOS 2000-credit campaign product (Q-20)'],
  [/SKU pdrm_500_credit_freeuser_christmas/g, 'the iOS 500-credit campaign product (Q-20)'],
  [/ \(logcat\)/g, ' (product id in the app log)'],
  [/The panel is for /g, 'The sheet is for '],
  [/\(SKU table\)/g, '(price table, Q-20)'],
  [/Tablet or a phone the app turns to landscape/g, 'iPad in landscape'],
];
const fields = ['Precondition', 'Action', 'Expected Result', 'Notes'];
function iosify(r: Row) { for (const f of fields) for (const [a, b] of terms) r[f] = r[f].replace(a, b); }

// --- per-row rewrites (whole fields) where a term swap is not enough ---
const pill = 'The pill reads 「Try Pro+ 7 days for free」 as the Design draws it, with the Santa-hat icon';
const priceLines = (season: string) => [
  `Title art 「${season} Special」 (never 「Sale」)`,
  '「SAVE」 「<xx>」 「%」 is the largest element, xx computed from the App Store campaign prices (R-036)',
  '「vs. paying <monthly price>/mo × 12」 under it, the App Store campaign monthly price',
  '「<annual price>/year」, the App Store campaign annual price',
  'Yellow CTA 「Get 7-Day Free Trial」',
  'Trial terms, 「More subscription plan」, 「Terms of Service」 | 「Privacy Policy」 | 「Restore purchase」',
  'No struck-through price and no countdown',
].join('\n');
const terms22 = '「7 days free, then <annual price>/year.」 followed by the App Store renewal and cancel wording (Q-22), with no Android store name\nThe same annual price as the big price';
const reinstall = 'Blocked on the QA iPhone while PowerDirector may not be reinstalled there (AGENTS.md, 2026-10-29): run on another iPhone, or once the rule is lifted.';

const edits: Record<string, Partial<Row>> = {
  'TC-006': { Notes: reinstall },
  'TC-007': { Notes: reinstall },
  'TC-008': { Precondition: '1. Fresh install (delete the app, then install the build under test)\n2. Christmas window: developer server, test date 2026-12-15', Notes: reinstall },
  'TC-011': { Precondition: '1. Free account on the previous app build, already past its first launches\n2. Christmas window: developer server, test date 2026-12-15\n3. Install the build under test over it (TestFlight update, app data kept)' },
  'TC-013': { 'Expected Result': priceLines('Christmas'), Notes: 'Design 2749:17877; PM 1104 Update. Q-3 ruling (REQ-002): prices from the price table, the % computed; the iOS campaign prices are not in the SKU table read (Q-20). The mockups\' 57% / $6.79 / $34.99 are recorded, not asserted.' },
  'TC-020': { 'Expected Result': priceLines('New Year'), Notes: 'Design 2844:27481; PM 1104 Update. Q-3 ruling (REQ-002): prices from the price table, the % computed; the iOS campaign prices are not in the SKU table read (Q-20).' },
  'TC-014': { 'Expected Result': terms22, Notes: 'Q-6 ruling (REQ-002): one annual price. The spec text says 「Cancel in Google Play」 (Android); iOS wording: Q-22.' },
  'TC-021': { 'Expected Result': terms22, Notes: 'Q-6 ruling (REQ-002): one annual price. The spec text says 「Cancel in Google Play」 (Android); iOS wording: Q-22.' },
  'TC-016': { Action: 'Swipe down on the interstitial', 'Expected Result': 'Either the interstitial stays (it is not a dismissable sheet), or it closes to the Launcher as X does\nIt never lands on a blank or half-closed screen', Notes: 'iOS has no system Back (Android TC-016); R-025 for iOS.' },
  'TC-023': { Action: 'Swipe down on the interstitial', 'Expected Result': 'Either the interstitial stays (it is not a dismissable sheet), or it closes to the Launcher as X does\nIt never lands on a blank or half-closed screen', Notes: 'iOS has no system Back (Android TC-023); R-025 for iOS.' },
  'TC-018': { Action: 'Close the App Store sheet (✕, or swipe it down)', 'Expected Result': 'The sheet closes with no purchase\nThe interstitial is still there' },
  'TC-025': { Action: 'Close the App Store sheet (✕, or swipe it down)', 'Expected Result': 'The sheet closes with no purchase\nThe interstitial is still there' },
  'TC-087': { 'Expected Result': pill + '\nThe Christmas IAP page opens', Notes: 'iOS: Q-21 (the Android ruling Q-8, 「Pro」 never 「Pro+」, is for Android only).' },
  'TC-090': { 'Expected Result': 'The pill reads 「Try Pro+ 7 days for free」 with no countdown', Notes: 'Q-21.' },
  'TC-095': { 'Expected Result': 'The Free card shows 「Free」 and 「20+ Benefits」\nA yellow 「Claim Holiday Deal」 button on the card\nThe top pill 「Try Pro+ 7 days for free」', Notes: 'Q-21.' },
  'TC-101': { 'Expected Result': 'A and M are the App Store campaign prices shown on the App Store sheet for the same plans\nxx = (M × 12 − A) ÷ (M × 12) × 100, rounded\nA fixed 「Save 57%」 (the mockups) that disagrees is wrong', Notes: 'Q-3 ruling (REQ-002): the % computed from the store prices. iOS prices: Q-20.' },
  'TC-103': { 'Expected Result': 'A and M are the App Store campaign prices shown on the App Store sheet for the same plans\nxx = (M × 12 − A) ÷ (M × 12) × 100, rounded\nA fixed 「Save 57%」 (the mockups) that disagrees is wrong', Notes: 'Q-3 ruling (REQ-002): the % computed from the store prices. iOS prices: Q-20.' },
  'TC-109': { Action: 'Swipe right from the left edge of the screen', 'Expected Result': 'Back where the IAP page was opened from, as the back arrow does', Notes: 'iOS edge swipe in place of Android system Back (R-061).' },
  'TC-117': { Action: 'Swipe right from the left edge of the screen', 'Expected Result': 'Back on Mine', Notes: 'iOS edge swipe in place of Android system Back (R-063).' },
  'TC-130': { Action: '1. Tap the back arrow ‹\n2. Open the page again\n3. Swipe right from the left edge of the screen', 'Expected Result': 'Step 1: back on Mine\nStep 3: back on Mine, as the arrow does', Notes: 'iOS edge swipe in place of Android system Back (R-061).' },
  'TC-143': { Precondition: '1. Free account (not subscribed) signed in\n2. Christmas window: developer server, test date 2026-12-15\n3. A small iPhone (iPhone SE, 375×667 pt), or Display Zoom 「Larger Text」', Notes: 'Design 「短裝置」 frames 2750:20070, 2750:20280 (drawn on a Pixel 2; the iOS counterpart is the smallest supported iPhone).' },
};
const dropped: Record<string, string> = {
  'TC-142': 'Android system Back on the Not Enough Credit dialog (R-062): iOS has no system Back and the dialog has no other gesture the spec names; ⓧ is TC-141.',
};

const out: Row[] = [];
for (const r of rows) {
  const id = r.ID;
  if (dropped[id]) continue;
  const androidChange = r.Change;
  iosify(r);
  Object.assign(r, edits[id] ?? {});
  r.Change = 'new';
  r['Change Reason'] = `New iOS table (REQ-018) from Android ${id}` + (androidChange === 'new' || androidChange === 'modified' ? ' (added or changed after Android v2)' : '');
  out.push(r);
}

// Anything Android-only left over is a mistake in the lists above.
const leftover = /Google Play|Play Billing|logcat|adb |pm clear|license-tester|system Back|Android|\bSKU\b|Stage server/;
for (const r of out) for (const f of fields) {
  if (f === 'Notes') continue;
  if (leftover.test(r[f])) console.warn(`${r.ID} ${f}: still names an Android control: ${r[f].match(leftover)![0]}`);
}

writeFileSync(join(here, 'draft.csv'), '﻿' + [head, ...out.map(r => head.map(h => r[h]))].map(r => r.map(cell).join(',')).join('\n') + '\n');
console.log(`draft.csv: ${out.length} rows (${rows.length} Android rows, ${Object.keys(dropped).length} dropped)`);

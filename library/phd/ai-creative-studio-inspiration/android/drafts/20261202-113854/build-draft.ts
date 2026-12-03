// Builds draft.csv for AI Creative Studio Inspiration (spec set 2026-12-02) for one platform.
// Usage: node build-draft.ts <android|ios>   (run from this draft folder; writes ./draft.csv)
// The same file sits in the iOS and Android drafts of 20261202-113854; rows differ only in the platform wording.
import { writeFileSync } from 'node:fs';

const platform = (process.argv[2] || 'android') as 'android' | 'ios';
const A = platform === 'android';
const phone = A ? 'Android phone' : 'iPhone';
const room = 'AI Creative Studio › 「Custom」 open (Launcher › 「AI Creative Studio」 › 「Try now」 › 「Custom」)';
const base = [`${phone}, PhotoDirector (build under test), signed in with enough credits`, room];

type Row = { id: string; section: string; pre: string[]; action: string[]; expected: string[]; pri: string; ref: string; notes?: string };
const num = (xs: string[]) => (xs.length === 1 ? xs[0] : xs.map((x, i) => `${i + 1}. ${x}`).join('\n'));

const S1 = 'Inspiration row', S2 = 'Tap an inspiration', S3 = 'Model and limits after a tap', S4 = 'Generate and My Prompt', S5 = 'Image to Video (I2V 亦同)';
const rows: Row[] = [
  { id: 'TC-001', section: S1, pre: base, action: ['Look at the 「Custom」 page from 「Add your images」 down to 「Prompts」'],
    expected: ['An 「Inspiration」 heading sits below the 「Add your images (n/m)」 area and above 「Prompts」', 'A single row of inspiration thumbnails is shown under the heading, the last visible one cut at the screen edge'],
    pri: 'P2', ref: 'R-001' },
  { id: 'TC-002', section: S1, pre: base, action: ['Swipe the 「Inspiration」 row to the left until its end', 'Swipe it back to the right'],
    expected: ['Step 1: the row scrolls sideways and shows further thumbnails, the page itself does not scroll up or down', 'Step 2: the row returns to its first thumbnail', 'No thumbnail is tapped by the swipes: the 「Model」 and the 「Prompts」 box stay as they were'],
    pri: 'P2', ref: 'R-001' },
  { id: 'TC-003', section: S1, pre: base, action: ['Look at every thumbnail of the 「Inspiration」 row (swipe to reach the rest)'],
    expected: ['Every thumbnail is square (1:1), the same size as the others'],
    pri: 'P3', ref: 'R-002' },
  { id: 'TC-004', section: S1, pre: base, action: ['Look at the top-left corner of every thumbnail of the 「Inspiration」 row (swipe to reach the rest)'],
    expected: ['Every thumbnail shows a model icon at its top-left corner', 'Each icon is either the GPT icon or the Banana icon, no other model icon', 'Both icons appear in the row'],
    pri: 'P2', ref: 'R-003, R-004', notes: 'Q-5: only GPT and Banana exist 「目前」 (CMS); a third icon is recorded, not failed, until PM adds it' },

  { id: 'TC-005', section: S2, pre: [...base, '「Model」 set by hand to 「GPT-Image-2」'], action: ['Tap a thumbnail with the Banana icon'],
    expected: ['The 「Model」 dropdown changes from 「GPT-Image-2」 to a Nano Banana model (the inspiration\'s recommended model)'],
    pri: 'P1', ref: 'R-005', notes: 'Q-5: the Banana icon does not say which Nano Banana model; record the one selected' },
  { id: 'TC-006', section: S2, pre: [...base, '「Model」 set by hand to a Nano Banana model (e.g. 「Banana Pro」)'], action: ['Tap a thumbnail with the GPT icon'],
    expected: ['The 「Model」 dropdown changes to 「GPT-Image-2」 (the inspiration\'s recommended model)'],
    pri: 'P1', ref: 'R-005', notes: 'Q-5' },
  { id: 'TC-007', section: S2, pre: [...base, '「Model」 already set to the model a Banana-icon inspiration selected in TC-005'], action: ['Tap the same Banana-icon thumbnail again'],
    expected: ['The 「Model」 dropdown keeps the same Nano Banana model', 'No error or message appears'],
    pri: 'P3', ref: 'R-005' },
  { id: 'TC-008', section: S2, pre: [...base, 'The 「Prompts」 box empty (tap its x if it holds text)'], action: ['Tap any inspiration thumbnail'],
    expected: ['The 「Prompts」 box is filled with that inspiration\'s prompt text', 'The counter under the box shows the prompt\'s length against the selected model\'s limit (e.g. 「212/5000」)'],
    pri: 'P1', ref: 'R-009', notes: 'Q-1' },
  { id: 'TC-009', section: S2, pre: [...base, 'The 「Prompts」 box holds a typed prompt 「Hello」'], action: ['Tap any inspiration thumbnail'],
    expected: ['The 「Prompts」 box now holds the inspiration\'s prompt in place of 「Hello」', 'If 「Hello」 is kept or the text is appended to it, record it as Fail (question) for PM'],
    pri: 'P2', ref: 'R-009', notes: 'Q-1: replace or append is not drawn' },
  { id: 'TC-010', section: S2, pre: [...base, 'An inspiration with the GPT icon tapped (prompt and 「GPT-Image-2」 filled in)'], action: ['Tap an inspiration with the Banana icon'],
    expected: ['The 「Prompts」 box holds the second inspiration\'s prompt', 'The 「Model」 dropdown shows the second inspiration\'s Nano Banana model'],
    pri: 'P2', ref: 'R-005, R-009' },
  { id: 'TC-011', section: S2, pre: [...base, '2 photos added under 「Add your images」 (「Add your images (2/n)」)'], action: ['Tap any inspiration thumbnail'],
    expected: ['Both photos stay under 「Add your images」 with their x buttons', 'The count still reads 2'],
    pri: 'P2', ref: 'R-015', notes: 'Q-1: the spec does not say images stay; assumption' },
  { id: 'TC-012', section: S2, pre: [...base, 'An inspiration tapped (its prompt in the 「Prompts」 box)'], action: ['Tap the x at the top right of the 「Prompts」 box'],
    expected: ['The 「Prompts」 box is empty and the counter reads 0 against the limit', 'The 「Model」 dropdown keeps the inspiration\'s recommended model'],
    pri: 'P3', ref: 'R-009, R-007' },

  { id: 'TC-013', section: S3, pre: [...base, '「Model」 set by hand to 「GPT-Image-2」', 'A Banana-icon inspiration tapped (model now a Nano Banana model)'],
    action: ['Open the 「Model」 dropdown', 'Choose 「GPT-Image-2」'],
    expected: ['The 「Model」 dropdown shows 「GPT-Image-2」 again', 'The 「Prompts」 box still holds the inspiration\'s prompt'],
    pri: 'P1', ref: 'R-007' },
  { id: 'TC-014', section: S3, pre: [...base, 'The 「Generate」 price noted with 「GPT-Image-2」 chosen by hand and with the Banana-icon inspiration\'s model chosen by hand'],
    action: ['Set 「Model」 to 「GPT-Image-2」', 'Tap a Banana-icon inspiration', 'Read the price on 「Generate」', 'Choose 「GPT-Image-2」 again in the 「Model」 dropdown', 'Read the price on 「Generate」'],
    expected: ['Step 3: the price equals the one noted for the inspiration\'s Nano Banana model', 'Step 5: the price equals the one noted for 「GPT-Image-2」'],
    pri: 'P1', ref: 'R-016, R-007' },
  { id: 'TC-015', section: S3, pre: [...base, 'The limit each model shows on the counter noted by switching models by hand with a short typed prompt'],
    action: ['Set 「Model」 to a model whose limit differs from the GPT-icon inspiration\'s model, if any', 'Tap a GPT-icon inspiration', 'Read the counter', 'Choose the first model again in the 「Model」 dropdown', 'Read the counter'],
    expected: ['Step 3: the counter shows the inspiration\'s prompt length against the limit noted for 「GPT-Image-2」', 'Step 5: the counter shows the limit noted for the first model, as on any switch by hand', 'If every model has the same limit, record the one limit and pass on the counter matching it'],
    pri: 'P2', ref: 'R-008', notes: 'Q-2: the current handling on a model switch is not restated in this spec set' },
  { id: 'TC-016', section: S3, pre: [...base, 'The longest inspiration prompt in the row found (compare counters after tapping)', 'A model with a smaller limit than that prompt\'s length known from TC-015, if one exists'],
    action: ['Tap the longest inspiration', 'Choose the smaller-limit model in the 「Model」 dropdown', 'Type the same text by hand into an empty box on that model and compare'],
    expected: ['Step 2: the prompt over the limit is handled exactly as the typed text of step 3 (cut, red counter or 「Generate」 disabled, whichever the app does today)', 'The inspiration prompt is never cut while the model stays the recommended one', 'If no model has a smaller limit, record n/a with the limits seen'],
    pri: 'P3', ref: 'R-008', notes: 'Q-2. KP-077: an inspiration cut by a model looked user-edited before' },
  { id: 'TC-017', section: S3, pre: [...base, '「Model」 set by hand to 「GPT-Image-2」', '8 photos added (count reads 「Add your images (8/n)」, n ≥ 8 for 「GPT-Image-2」)'],
    action: ['Tap an inspiration with the Banana icon whose model allows fewer images (e.g. 「Banana Pro」, 5)'],
    expected: ['「Add your images (8/5)」 shows the 8 in red', '「Generate」 is disabled although the 「Prompts」 box holds the inspiration\'s prompt', 'All 8 photos stay with their x buttons'],
    pri: 'P1', ref: 'R-014, R-005' },
  { id: 'TC-018', section: S3, pre: ['State left by TC-017 (8 photos, 「Add your images (8/5)」 in red)'], action: ['Tap x on 3 of the photos'],
    expected: ['The count reads 「Add your images (5/5)」, no longer red', '「Generate」 becomes enabled with the inspiration\'s prompt'],
    pri: 'P2', ref: 'R-014' },

  { id: 'TC-019', section: S4, pre: [...base, 'Credits noted', 'Photos added within the recommended model\'s limit if the inspiration needs one'],
    action: ['Tap an inspiration thumbnail', 'Change nothing', 'Tap 「Generate」', 'Wait for the result'],
    expected: ['The image is generated with the inspiration\'s recommended model (shown on the result or in its details)', 'The credits drop by the price shown on 「Generate」, once'],
    pri: 'P1', ref: 'R-017, R-016', notes: 'Uses one generation' },
  { id: 'TC-020', section: S4, pre: [...base, 'TC-019 done (an unchanged inspiration generated)'], action: ['Return to the 「Custom」 page', 'Tap 「My Prompt」'],
    expected: ['The inspiration\'s prompt used in TC-019 is not listed in 「My Prompt」'],
    pri: 'P1', ref: 'R-010' },
  { id: 'TC-021', section: S4, pre: [...base, 'Credits enough for one generation'],
    action: ['Tap an inspiration thumbnail', 'Tap the end of the text in the 「Prompts」 box', 'Type 「 at sunset」', 'Tap outside the box to close the keyboard', 'Tap 「Generate」 and wait for the result', 'Tap 「My Prompt」'],
    expected: ['Step 4: the keyboard closes and the edited text stays', 'Step 6: the edited prompt (ending 「at sunset」) is listed in 「My Prompt」'],
    pri: 'P1', ref: 'R-011', notes: 'Uses one generation' },
  { id: 'TC-022', section: S4, pre: [...base, 'Credits enough for one generation', 'The 「Prompts」 box empty'],
    action: ['Type 「A red bicycle in the rain」 in the 「Prompts」 box', 'Tap outside the box to close the keyboard', 'Tap 「Generate」 and wait for the result', 'Tap 「My Prompt」'],
    expected: ['「A red bicycle in the rain」 is listed in 「My Prompt」 as before this change'],
    pri: 'P2', ref: 'R-012', notes: 'Uses one generation' },
  { id: 'TC-023', section: S4, pre: [...base, 'Credits enough for one generation', '「Model」 set by hand to 「GPT-Image-2」'],
    action: ['Tap a Banana-icon inspiration', 'Choose 「GPT-Image-2」 again in the 「Model」 dropdown', 'Leave the prompt untouched', 'Tap 「Generate」 and wait for the result', 'Tap 「My Prompt」'],
    expected: ['The inspiration\'s prompt is not listed in 「My Prompt」 (a model change is not a prompt adjustment)', 'If it is listed, record it as Fail (question) for PM'],
    pri: 'P2', ref: 'R-010, R-007', notes: 'Q-3: what counts as 「調整」 is not stated. Uses one generation' },
  { id: 'TC-024', section: S4, pre: [...base, 'Credits enough for one generation'],
    action: ['Tap an inspiration thumbnail', 'Type one letter at the end of the prompt', 'Delete that letter', 'Tap outside the box to close the keyboard', 'Tap 「Generate」 and wait for the result', 'Tap 「My Prompt」'],
    expected: ['The prompt (identical to the inspiration\'s) is not listed in 「My Prompt」', 'If it is listed, record it as Fail (question) for PM'],
    pri: 'P3', ref: 'R-010', notes: 'Q-3. Uses one generation' },

  { id: 'TC-025', section: S5, pre: [`${phone}, PhotoDirector (build under test), signed in with enough credits for Image to Video`, 'AI Videos › 「Image to Video」 › 「Custom」 open with one photo added'],
    action: ['Tap an inspiration under 「Try with inspirations」', 'Change nothing', 'Tap 「Generate」 and wait for the video', 'Return to the Image to Video input page', 'Open its 「My Prompt」 list'],
    expected: ['The inspiration\'s prompt is not listed in 「My Prompt」'],
    pri: 'P1', ref: 'R-013', notes: 'Q-6: where I2V shows inspirations and My Prompt is taken from today\'s app. Uses one video generation' },
  { id: 'TC-026', section: S5, pre: [`${phone}, PhotoDirector (build under test), signed in with enough credits for Image to Video`, 'AI Videos › 「Image to Video」 › 「Custom」 open with one photo added'],
    action: ['Tap an inspiration under 「Try with inspirations」', 'Type 「 slowly」 at the end of its prompt', 'Tap outside the box to close the keyboard', 'Tap 「Generate」 and wait for the video', 'Open the 「My Prompt」 list'],
    expected: ['The edited prompt (ending 「slowly」) is listed in 「My Prompt」'],
    pri: 'P2', ref: 'R-013', notes: 'Q-6. Uses one video generation' },
];

const q = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const head = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const lines = rows.map(r => [r.id, r.section, num(r.pre), num(r.action), r.expected.join('\n'), r.pri, r.ref, r.notes || '', 'new', 'New table'].map(q).join(','));
writeFileSync(new URL('./draft.csv', import.meta.url), '﻿' + [head.join(','), ...lines].join('\r\n') + '\r\n');
console.log(`draft.csv: ${rows.length} rows (${platform})`);

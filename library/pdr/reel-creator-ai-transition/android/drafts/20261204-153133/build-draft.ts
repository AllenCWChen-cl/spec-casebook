// Builds draft.csv and requirements.md of pdr/reel-creator-ai-transition for iOS and Android (draft 20261204-153133).
// Run from the repo root: node library/pdr/reel-creator-ai-transition/ios/drafts/20261204-153133/build-draft.ts
// The same file sits in the Android draft folder; either copy writes both platforms.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FEATURE = 'library/pdr/reel-creator-ai-transition';
const DRAFT = '20261204-153133';
const PLATFORMS = ['ios', 'android'] as const;
type P = typeof PLATFORMS[number];

const N = (...steps: string[]) => steps.length === 1 ? steps[0] : steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
const L = (...lines: string[]) => lines.join('\n');

// ---------- fixtures ----------
const SIGNED = 'PowerDirector signed in on the test account, Stage server, app language English';
const GALLERY = 'The gallery holds at least 12 photos (different subjects) and a few videos';
const T1 = 'a 1-photo template (label 「1 Photo」; Design sample 「Micro Cinema」, 0:08)';
const TR = 'a photo-range template (label 「2-10 Photos」; Design sample 「Doodle-Vibes」, 0:18) that offers Language and Aspect Ratio';
const SEEN = 'Reel Creator entered before on this phone (Demo page already seen)';
const NUMS = 'Numbers are those of a 2–10 template: with another range use its own {min} and {max}.';
const reset = (p: P, what: string) => p === 'ios'
  ? `Reset (part of this case): ${what} again needs a reinstall, which the QA iPhone does not allow: record Blocked as test-data (「PowerDirector cannot be reinstalled on the QA iPhone」)`
  : `Reset (part of this case): pull logs, \`adb shell pm clear\` PowerDirector, put \`testserver.config\` in /sdcard/cyberlink/PDR/, launch and sign in with the phone's Google account, so ${what} shows again`;
const back = (p: P) => p === 'ios' ? 'Tap ‹' : 'Tap ‹';
const credit = (p: P) => p === 'ios'
  ? 'Buying credits is a store purchase: on iOS it is parked (needs: purchase; test purchases only on a Google Play test sheet, product rule)'
  : 'Buy the smallest credit pack with the Google Play license-tester sheet (「Test card, always approves」, product rule); close the follow-up offer and backup dialogs (KP-071)';

interface Row { id: string; sec: string; pre: string; act: string; exp: string; pri: string; ref: string; notes?: string; only?: P }
const rows = (p: P): Row[] => {
  const A = p === 'android';
  const out: Row[] = [];
  const r = (x: Row) => { if (!x.only || x.only === p) out.push(x); };
  const sysBack = (id: string, sec: string, pre: string, where: string, exp: string, ref: string, notes?: string) =>
    r({ id, sec, pre, act: `Press system Back on ${where}`, exp, pri: 'P2', ref, notes: notes ?? 'Android system Back (analysis.md pass 8).', only: 'android' });

  // ---- Entry points (Launcher, primary) ----
  r({ id: 'TC-001', sec: 'Entry points', pre: N(SIGNED, 'Reel Creator never entered on this phone since the build was installed (first entry)', 'Launcher open on Home'),
    act: N('Find the shortcut 「Reel Creator」 in the Launcher shortcut grid (swipe the grid to its second page when it is not on the first, KP-012)', 'Tap 「Reel Creator」'),
    exp: L('Step 1: the shortcut reads 「Reel Creator」 (no longer 「Cinematic Reel Creator」) with the Reel Creator icon and a 「NEW」 badge',
      'Step 2: the Demo page opens over the Reel Creator Home (theme shelf), not the Home alone'),
    pri: 'P1', ref: 'R-001, R-002, R-102, R-123, R-124, R-148', notes: 'Demo first time only (Design 26.11 v4) vs every time (PM 2026-10-30): Q-1, check on device. One-way state: run before every other row.' });
  // ---- Demo page ----
  r({ id: 'TC-002', sec: 'Demo page', pre: N(SIGNED, 'TC-001 just done: the first-entry Demo page open'),
    act: N('Look at the Demo page and watch the demo video for two loops', 'Tap ✕ at the top-left of the Demo page'),
    exp: L('Step 1: the Demo page is a panel over the Reel Creator Home, the Home dimmed behind it',
      'Step 1: it shows ✕ at the top-left, the title 「What is Reel Creator?」 and the line 「Pick a template, add your media, and AI turns it into a reel.」',
      'Step 1: the full-width demo video starts by itself and loops without a tap',
      'Step 1: there is no 「Don\'t show again」 tick',
      'Step 1: no 「Each template tells you what to add」 block or input-label rows show (Design 26.11 draws none, Q-2)',
      'Step 2: the Demo page closes and the Reel Creator Home (theme shelf) is shown'),
    pri: 'P1', ref: 'R-008, R-009, R-010, R-012, R-013, R-103, R-126, R-147', notes: 'PM 2026-10-30 adds three label rows with proposed copy (Q-2): the Design wins until PM answers.' });
  r({ id: 'TC-003', sec: 'Demo page', pre: N(SIGNED, reset(p, 'the first-entry Demo page'), 'Launcher open on Home'),
    act: N('Tap 「Reel Creator」', 'Tap the dimmed area above the Demo panel'),
    exp: L('Step 1: the first-entry Demo page opens', 'Step 2: the Demo page closes and the Reel Creator Home (theme shelf) is shown', 'Step 2: nothing under the tapped spot opens (no template preview)'),
    pri: 'P2', ref: 'R-011, R-126, R-147' });
  r({ id: 'TC-004', sec: 'Demo page', pre: N(SIGNED, SEEN, 'Launcher open on Home'),
    act: N('Tap 「Reel Creator」', 'Tap ‹ on the Reel Creator Home', 'Close PowerDirector from the app switcher and launch it again', 'Tap 「Reel Creator」'),
    exp: L('Step 1: the Reel Creator Home (theme shelf) opens directly, no Demo page', 'Step 2: back on the Launcher', 'Step 4: again the Home directly, no Demo page'),
    pri: 'P1', ref: 'R-002, R-021, R-125', notes: 'Q-1: the PM spec shows the Demo at every entry; the Design only at the first. A Demo here is recorded as Fail (question) for PM, not filed.' });
  r({ id: 'TC-124', sec: 'Demo page', pre: N(SIGNED, reset(p, 'the first-entry Demo page'), 'Launcher open on Home'),
    act: N('Tap 「Reel Creator」', 'Press system Back on the Demo page'),
    exp: L('Step 2: the Demo page closes and the Reel Creator Home is shown, as ✕ does'), pri: 'P3', ref: 'R-010', notes: 'Android system Back (analysis.md pass 8).', only: 'android' });

  // ---- Home ----
  r({ id: 'TC-005', sec: 'Home (theme shelf)', pre: N(SIGNED, SEEN, 'Reel Creator Home open'),
    act: N('Look at the top bar and the first screen of the Home', 'Scroll the Home down to its last theme row'),
    exp: L('Step 1: the top bar shows ‹, the credit balance pill, 「?」 and the Recent Task (history) icon',
      'Step 1: there are no tabs',
      'Step 1: each theme is one row: its theme name above a row of 9:16 template cards',
      'Step 1: each card shows the template\'s example video as its picture and no input label (no 「1 Photo」 / 「2-10 Photos」 tag) at its top-left',
      'Steps 1–2: no 「See all」 on any theme row',
      'Step 2: record every theme name and the templates of each row in order (theme names, order and templates come from the CMS, Q-4)'),
    pri: 'P1', ref: 'R-014, R-015, R-016, R-017, R-018', notes: 'Card input labels: PM 2026-10-30 draws them, Design 26.11 v4 says 「卡片左上不放 input 標籤」 (Q-3, check on device). Design sample themes: Cinematic Styles, Year-End Recap, Cool Transition.' });
  r({ id: 'TC-006', sec: 'Home (theme shelf)', pre: N(SIGNED, SEEN, 'Reel Creator Home open'),
    act: N('Swipe the first theme row left to its last card', 'Swipe it back right to its first card', 'Do the same on the last theme row'),
    exp: L('Steps 1–3: the row scrolls sideways card by card and the page does not scroll up or down', 'Steps 1–3: every card keeps its 9:16 shape and picture', 'Steps 1–3: the other rows do not move'),
    pri: 'P2', ref: 'R-015' });
  r({ id: 'TC-007', sec: 'Home (theme shelf)', pre: N(SIGNED, SEEN, 'Wi-Fi and mobile data off', 'PowerDirector closed from the app switcher'),
    act: N('Launch PowerDirector', 'Tap 「Reel Creator」', 'Turn Wi-Fi back on and wait 10 s'),
    exp: L('Step 2: record what the Home shows offline (empty rows, cached cards, a message): the spec designs no loading or failure state and calls one a bug (Q-5), so anything but a usable shelf is recorded as Fail (question) for PM',
      'Step 3: record whether the shelf fills in by itself once online'),
    pri: 'P2', ref: 'R-019', notes: 'Restore Wi-Fi after the row.' });
  r({ id: 'TC-008', sec: 'Home (theme shelf)', pre: N(SIGNED, SEEN, 'Reel Creator Home open'),
    act: N('Tap 「?」 in the top bar', 'Close what opened', 'Tap the Recent Task (history) icon', 'Tap ‹', 'Tap the credit balance pill', 'Tap ‹'),
    exp: L('Step 1: the Demo page opens (Q-6: no note says where Home 「?」 leads)', 'Step 3: Recent Task (Reel Creator) opens (Q-6)', 'Step 4: back on the Home', 'Step 5: the credit page (My Credits) opens (Q-6)', 'Step 6: back on the Home, nothing changed'),
    pri: 'P2', ref: 'R-022', notes: 'Controls drawn with no note (Q-6): the rows assert the assumption; another destination is recorded as Fail (question).' });
  sysBack('TC-125', 'Home (theme shelf)', N(SIGNED, SEEN, 'Reel Creator Home opened from the Launcher'), 'the Reel Creator Home', 'Back on the Launcher, as ‹ does', 'R-021');

  // ---- Template preview ----
  r({ id: 'TC-010', sec: 'Template preview', pre: N(SIGNED, SEEN, 'No template opened on this phone yet (first-time hint not seen)', 'Reel Creator Home open'),
    act: N(`Tap the card of ${TR}`, 'Watch for 5 s without touching the screen'),
    exp: L('Step 1: the template preview opens full screen and its example video plays',
      'Step 1: the hint 「Swipe up and down to switch templates」 with a hand shows over the video',
      'Step 2: the hint fades out by itself about 3 s after it appeared', 'Step 2: the video keeps playing'),
    pri: 'P1', ref: 'R-020, R-023, R-104, R-105, R-128, R-139, R-140, R-150', notes: 'One-way state (hint once per device): run before every other template preview row.' });
  r({ id: 'TC-011', sec: 'Template preview', pre: N(SIGNED, SEEN, reset(p, 'the first-time hint'), 'Reel Creator Home open (close the Demo page with ✕ if it shows)'),
    act: N(`Tap the card of ${TR}`, 'While the hint shows, tap the 「Use」 button under it'),
    exp: L('Step 2: only the hint closes', 'Step 2: Add Media does not open and the video does not pause'),
    pri: 'P2', ref: 'R-024, R-105, R-139' });
  r({ id: 'TC-012', sec: 'Template preview', pre: N(SIGNED, SEEN, reset(p, 'the first-time hint'), 'Reel Creator Home open (close the Demo page with ✕ if it shows)'),
    act: N(`Tap the first card of a theme row that holds ${TR}`, 'While the hint shows, swipe up on the video'),
    exp: L('Step 2: the hint disappears and the next template of the same theme row shows and plays'),
    pri: 'P2', ref: 'R-025, R-027' });
  r({ id: 'TC-013', sec: 'Template preview', pre: N(SIGNED, 'First-time hint already seen (TC-010)', 'Reel Creator Home open'),
    act: N('Tap a template card', 'Tap ‹', 'Close PowerDirector from the app switcher and launch it again', 'Open Reel Creator and tap another template card'),
    exp: L('Steps 1 and 4: the template preview opens with no hint'), pri: 'P2', ref: 'R-023' });
  r({ id: 'TC-014', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', 'Reel Creator Home open', 'Phone not on silent, media volume up'),
    act: N(`Tap the card of ${TR} and watch the first second`, 'Look at the whole preview'),
    exp: L('Step 1: a still cover picture shows until the video starts (no black or blank frame)',
      'Step 2: the example video fills the screen and plays with sound (sound on by default)',
      'Step 2: the top bar shows ‹, the credit balance pill, 「?」 and the Recent Task icon',
      'Step 2: at the bottom: the template name, its one-line description, the image-library icon with 「2-10 Photos」, the clock icon with the output length 「0:18」, the volume icon and a blue 「Use」 button',
      'Step 2: a thin blue timeline runs along the bottom edge and advances with the video'),
    pri: 'P1', ref: 'R-026, R-031, R-032, R-106', notes: 'CTA 「Use」 (Design 26.11) beats PM 「Use Template」 (2026-10-30). Label 「2-10 Photos」 as the Design writes it (PM 「2–10 photos」). Q-3 for the PM wording.' });
  r({ id: 'TC-015', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', 'Reel Creator Home open'),
    act: `Tap the card of ${T1}`,
    exp: L('The info row shows the single-image icon with 「1 Photo」 and the output length (Design sample 「0:08」)', 'The template name and description show above it and 「Use」 beside it'),
    pri: 'P1', ref: 'R-031, R-032' });
  r({ id: 'TC-016', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', 'Template preview of the first template of a theme row open'),
    act: N('Swipe up', 'Swipe up again until the last template of that theme row', 'Swipe up once more on the last template', 'Swipe down back to the first template', 'Swipe down once more on the first template'),
    exp: L('Steps 1–2: each swipe shows the next template of the same theme in the Home order, with its own name, description, label and video',
      'Step 4: each swipe down shows the previous template',
      'Steps 3 and 5: record what happens past either end (stays, bounces, moves to another theme): the spec says only 「same theme」 (Q-7)'),
    pri: 'P2', ref: 'R-027', notes: 'Compare with the theme row read in TC-005.' });
  r({ id: 'TC-017', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', `Template preview of ${TR} playing`),
    act: N('Tap the middle of the video', 'Tap it again'),
    exp: L('Step 1: the video pauses and a play icon shows in the middle', 'Step 2: the play icon goes and the video plays on from where it paused'),
    pri: 'P2', ref: 'R-028, R-141' });
  r({ id: 'TC-018', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', `Template preview of ${TR} playing`, 'Screen recording on'),
    act: N('Press on the blue timeline and drag it to about three quarters of the way', 'Without lifting, drag back to about one quarter', 'Release'),
    exp: L('Steps 1–2: the timeline becomes thicker while it is dragged', 'Steps 1–2: the video frame follows the finger at several moments of each drag, forward and backward, with no visible lag',
      'Step 3: the timeline goes back to its thin look and the video plays on from the released point'),
    pri: 'P2', ref: 'R-029, R-142', notes: 'Evidence: screen recording of the whole drag (analysis.md pass 4, During a gesture). No allowed delay stated: assumption no visible lag (Q-7).' });
  r({ id: 'TC-019', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', `Template preview of ${TR} playing with sound`),
    act: N('Tap the volume icon', 'Swipe up to the next template', 'Tap the volume icon again'),
    exp: L('Step 1: the sound mutes and the icon shows muted (Q-6: no note for the icon)', 'Step 2: record whether the next template starts muted or with sound', 'Step 3: the sound comes back'),
    pri: 'P3', ref: 'R-030' });
  r({ id: 'TC-020', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', 'A template whose description is longer than two lines and one whose description fits in two lines (CMS; Design sample 「Travel Diary」)'),
    act: N('Open the template preview of the long-description template', 'Swipe to the short-description template'),
    exp: L('Step 1: the description shows two lines, cut at the end of line 2 with 「… More」', 'Step 2: the description shows in full with no 「More」'),
    pri: 'P2', ref: 'R-033', notes: 'Design changelog 1124. If no CMS template has a description over two lines, record Blocked (test-data).' });
  r({ id: 'TC-021', sec: 'Template preview', pre: N(SIGNED, 'Template preview of a template with a description over two lines, playing'),
    act: N('Tap 「More」', 'Tap the video away from the description', 'Tap the video again', 'Tap the expanded description'),
    exp: L('Step 1: the whole description shows, growing upward', 'Step 1: no 「Hide」 shows', 'Step 1: 「Use」 and the label / length row stay where they were', 'Step 1: the video keeps playing',
      'Step 2: the video pauses and the description stays expanded', 'Step 3: the video plays again', 'Step 4: the description folds back to two lines with 「… More」'),
    pri: 'P2', ref: 'R-034, R-035, R-143' });
  r({ id: 'TC-022', sec: 'Template preview', pre: N(SIGNED, 'Template preview of a template with a description over two lines, expanded with 「More」'),
    act: N('Swipe up to the next template', 'Swipe down back to the first template'),
    exp: L('Step 2: the description is folded to two lines with 「… More」 again'), pri: 'P3', ref: 'R-036' });
  r({ id: 'TC-023', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', `Template preview of ${TR} playing`),
    act: N('Tap 「?」 in the top bar', 'Look at the Demo page', 'Tap ✕'),
    exp: L('Step 1: the Demo page opens over the template preview', 'Step 2: the same layout and texts as the first-entry Demo page (✕, 「What is Reel Creator?」, the line, the looping demo video)',
      'Step 3: the Demo closes and the same template preview is shown'),
    pri: 'P2', ref: 'R-037, R-144', notes: 'Design 26.11: after the first entry the Demo is kept behind the template preview 「?」 (Q-1).' });
  r({ id: 'TC-024', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', `Template preview of ${TR} open, its video loaded`),
    act: N('Turn Wi-Fi and mobile data off', 'Tap 「?」', 'Watch the demo video for 10 s', 'Tap the dimmed area outside the Demo panel', 'Turn Wi-Fi back on'),
    exp: L('Steps 2–3: the Demo page shows its title, line and demo video, and the video plays offline (written in the app, not the CMS)',
      'Step 4: the Demo closes and the template preview is shown'),
    pri: 'P3', ref: 'R-009, R-037' });
  r({ id: 'TC-025', sec: 'Template preview', pre: N(SIGNED, 'Hint already seen', 'Template preview open from the Home'),
    act: 'Tap ‹', exp: 'The Reel Creator Home is shown, at the same theme row', pri: 'P2', ref: 'R-039' });
  sysBack('TC-126', 'Template preview', N(SIGNED, 'Hint already seen', 'Template preview open from the Home'), 'the template preview', 'The Reel Creator Home is shown, as ‹ does', 'R-039');
  sysBack('TC-127', 'Template preview', N(SIGNED, 'Template preview of a template with a description over two lines, expanded with 「More」'), 'the template preview with its description expanded', 'Record whether Back folds the description or leaves to the Home (spec silent): either is fine, a crash or a blank screen is not', 'R-034');
  sysBack('TC-128', 'Template preview', N(SIGNED, 'Template preview open, Demo opened with 「?」'), 'the Demo page opened from 「?」', 'The Demo closes and the template preview is shown, as ✕ does', 'R-037');

  // ---- Add Media · 1 Photo ----
  r({ id: 'TC-027', sec: 'Add Media · 1 Photo', pre: N(SIGNED, GALLERY, `Template preview of ${T1} open`),
    act: N('Tap 「Use」', 'Look at Add Media'),
    exp: L('Step 1: Add Media opens', 'Step 2: the type row holds only 「Photo」 (no 「All」, no 「Video」) and no video thumbnail shows',
      'Step 2: the sources are 「Recents」 and 「My Cloud」 and no stock source (gettyimages, iStock, GIPHY, pixabay) shows (Q-10)',
      'Step 2: there is no 「Next」 and no 「Select … photos」 panel'),
    pri: 'P1', ref: 'R-038, R-040, R-041, R-046, R-131, R-132', notes: 'Design 26.11 note: stock only with type 「All」, PM: stock off. The Design phones still draw stock tabs (Q-10).' });
  r({ id: 'TC-028', sec: 'Add Media · 1 Photo', pre: N(SIGNED, GALLERY, `Add Media of ${T1} open`),
    act: 'Tap one photo', exp: L('The preview page opens at once with that photo under 「Your media」, counter 「1/1」', 'No order number, tick-and-Next step or toast comes first'),
    pri: 'P1', ref: 'R-046, R-136, R-152' });
  sysBack('TC-129', 'Add Media · 1 Photo', N(SIGNED, `Add Media of ${T1} open`), 'Add Media', 'The template preview of the same template is shown (as ‹, Q-6)', 'R-052');

  // ---- Add Media · photo range ----
  r({ id: 'TC-029', sec: 'Add Media · photo range', pre: N(SIGNED, GALLERY, `Template preview of ${TR} open`),
    act: N('Tap 「Use」', 'Look at Add Media'),
    exp: L('Step 1: Add Media opens', 'Step 2: the type row holds only 「Photo」 and no video thumbnail shows', 'Step 2: the sources are 「Recents」 and 「My Cloud」 and no stock source shows (Q-10)',
      'Step 2: the bottom panel reads 「Select 2–10 photos (0/10)」', 'Step 2: 「Next」 looks disabled'),
    pri: 'P1', ref: 'R-038, R-040, R-041, R-047, R-111, R-130, R-133, R-151', notes: NUMS });
  r({ id: 'TC-030', sec: 'Add Media · photo range', pre: N(SIGNED, GALLERY, `Add Media of ${TR} open, nothing selected`),
    act: N('Tap one photo', 'Tap 「Next」'),
    exp: L('Step 1: the photo gets a blue frame with the number 「01」 (Q-8)', 'Step 1: the panel reads 「Select 2–10 photos (1/10)」 and shows the photo with ✕', 'Step 1: 「Next」 still looks disabled',
      'Step 2: the toast 「At least 2 photos are required.」 shows on Add Media', 'Step 2: Add Media stays open'),
    pri: 'P1', ref: 'R-042, R-047, R-048, R-112', notes: 'Design 26.11: Next looks disabled but answers with a toast, numbers as in Media Room. PM 2026-10-30: Next greyed, ticks without numbers (Q-8, Q-9, check on device).' });
  r({ id: 'TC-031', sec: 'Add Media · photo range', pre: N(SIGNED, GALLERY, `Add Media of ${TR} open, one photo selected`),
    act: N('Tap a second photo', 'Tap four more photos', 'Tap 「Next」'),
    exp: L('Step 1: it is numbered 「02」, the panel reads 「(2/10)」 and 「Next」 turns enabled (blue)', 'Step 2: they are numbered 「03」 to 「06」 and the panel reads 「(6/10)」 with all six photos',
      'Step 3: the preview page opens with the six photos under 「Your media」, counter 「6/10」'),
    pri: 'P1', ref: 'R-047, R-049, R-113, R-129, R-145', notes: NUMS });
  r({ id: 'TC-032', sec: 'Add Media · photo range', pre: N(SIGNED, GALLERY, `Add Media of ${TR} open, three photos selected (01–03)`),
    act: N('Tap the photo numbered 「02」 in the grid', 'Tap ✕ on a photo in the bottom panel'),
    exp: L('Step 1: it is deselected, the panel reads 「(2/10)」 and the numbers left follow Media Room (record whether 「03」 becomes 「02」)',
      'Step 2: that photo leaves the panel and the grid, the panel reads 「(1/10)」 and 「Next」 looks disabled again'),
    pri: 'P2', ref: 'R-042, R-051' });
  r({ id: 'TC-033', sec: 'Add Media · photo range', pre: N(SIGNED, GALLERY, `Add Media of ${TR} open, nothing selected`),
    act: N('Select photos until the panel reads 「(10/10)」', 'Tap an eleventh photo', 'Quickly tap two more unselected photos', 'Wait 5 s'),
    exp: L('Step 1: 「Next」 is enabled at 10/10', 'Step 2: the toast 「Up to 10 photos for this template.」 shows and the photo is not selected (still 10/10)',
      'Step 3: only one toast shows at a time and the count stays 10/10', 'Step 4: the toast has gone by itself'),
    pri: 'P1', ref: 'R-045, R-050, R-114, R-146', notes: `${NUMS} Q-20: Design asks PM which situations use this toast.` });
  r({ id: 'TC-034', sec: 'Add Media · photo range', pre: N(SIGNED, GALLERY, `Add Media of ${TR} open with 10 photos selected`),
    act: 'Tap 「Next」', exp: L('The preview page opens with the ten photos, counter 「10/10」'), pri: 'P2', ref: 'R-049, R-050' });
  r({ id: 'TC-035', sec: 'Add Media · photo range', pre: N(SIGNED, 'Another photo-range template with other numbers than 2–10, if the CMS has one (record the label it shows)'),
    act: N('Open its template preview and tap 「Use」', 'Select photos one below its minimum and tap 「Next」', 'Select up to its maximum and tap one more photo'),
    exp: L('Step 1: the panel reads 「Select {min}–{max} photos (0/{max})」 with that template\'s own numbers, matching its label',
      'Step 2: the toast reads 「At least {min} photos are required.」', 'Step 3: the toast reads 「Up to {max} photos for this template.」'),
    pri: 'P2', ref: 'R-045, R-047, R-048, R-050', notes: 'Ranges are CMS fields (PM §4: 1–1, 2–10, photos < 50). If every range template is 2–10, record Blocked (test-data) and name the templates.' });
  r({ id: 'TC-036', sec: 'Add Media · photo range', pre: N(SIGNED, `Gallery holds unusual photos: a very large photo (over 8000 px), a panorama, an HEIC, a GIF, a WebP and a PNG with transparency`, `Add Media of ${TR} open`),
    act: N('Find each unusual photo in Recents', 'Tap each one'),
    exp: L('Step 1: record which, if any, show the 「Unsupported File Format」 mask (conditions TBD, Q-11)', 'Step 2: a masked photo cannot be selected and the count does not change', 'Step 2: an unmasked one is selected normally'),
    pri: 'P2', ref: 'R-043', notes: 'Design text 「Unsupported File Format」 beats PM 「Unsupported format」. Video-only conditions belong to PDRA-701.' });
  r({ id: 'TC-037', sec: 'Add Media · photo range', pre: N(SIGNED, `PowerDirector's photo access set to none in the phone settings (restored after the row)`, `Template preview of ${TR} open`),
    act: N('Tap 「Use」', 'Follow the permission prompt and allow access'),
    exp: L('Step 1: the app\'s existing photo-permission flow shows (no new Reel Creator screen)', 'Step 2: the photos show in Recents and can be selected'),
    pri: 'P2', ref: 'R-044', notes: 'Phone setting changed and restored by the run (AGENTS.md, Phone settings for fixtures).' });
  r({ id: 'TC-038', sec: 'Add Media · photo range', pre: N(SIGNED, `Add Media of ${TR} open with two photos selected`),
    act: N('Tap ‹', 'Tap 「Use」 again'),
    exp: L('Step 1: the template preview of the same template is shown (Q-6)', 'Step 2: Add Media opens and record whether the two photos are still selected'),
    pri: 'P2', ref: 'R-052' });
  r({ id: 'TC-039', sec: 'Add Media · photo range', pre: N(SIGNED, `Add Media of ${TR} open`),
    act: N('Tap the camera icon at the top-right', 'Close the camera without taking a picture', 'Tap the filter (slider) button beside 「Photo」', 'Close it', 'Tap 「Recents」 ▾', 'Close the album list', 'Tap 「My Cloud」'),
    exp: L('Steps 1–4: each opens the existing Media Room control (camera, filter) and closes back to Add Media with nothing selected (Q-6)', 'Step 5: the album list opens', 'Step 7: My Cloud lists its photos only'),
    pri: 'P3', ref: 'R-041, R-053', notes: 'My Cloud may need the corporate Wi-Fi (KP-034, iOS).' });
  sysBack('TC-130', 'Add Media · photo range', N(SIGNED, `Add Media of ${TR} open with two photos selected`), 'Add Media', 'The template preview of the same template is shown (as ‹, Q-6)', 'R-052');

  // ---- Preview page ----
  r({ id: 'TC-042', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR} with six photos (TC-031)`),
    act: 'Look at the whole preview page',
    exp: L('The top bar shows ‹, the credit balance pill, 「?」 and the Recent Task icon',
      'Under it: the template picture, its name and 「2-10 Photos」 · 「0:18」 with their icons (a picture card, not a large playing video, Q-16)',
      '「Your media」 with the counter 「6/10」 at the right', 'The first cell is a ＋ cell, then the six photos, each with ✕ and no order number',
      'There is no Auto Arrange, drag handle or output-length control', 'The settings card shows 「Language」 「English」 ▾ and 「Aspect Ratio」 「9:16」 ▾',
      'At the bottom 「Generate」 with the credit icon and a price (Design 「XX」, Q-18)'),
    pri: 'P1', ref: 'R-054, R-055, R-057, R-065, R-068, R-069', notes: 'Language on a photo template: Design 26.11 shows it when the template has text, PM says photo templates have none (Q-16).' });
  r({ id: 'TC-043', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR} with six photos`),
    act: N('Tap the second photo', 'Long-press the second photo and drag it onto the fifth'),
    exp: L('Step 1: nothing happens (no viewer, no selection)', 'Step 2: the photos do not move and keep their order'), pri: 'P2', ref: 'R-057' });
  r({ id: 'TC-044', sec: 'Preview page', pre: N(SIGNED, GALLERY, `Preview page of ${TR} with six photos`),
    act: N('Tap the ＋ cell', 'Look at Add Media', 'Select two more photos', 'Tap 「Next」'),
    exp: L('Step 1: Add Media opens', 'Step 2: the six photos are still selected and the panel reads 「(6/10)」 (Q-12)', 'Step 4: the preview page shows eight photos, counter 「8/10」'),
    pri: 'P1', ref: 'R-056, R-153', notes: 'Design 26.11 ＋ cell vs PM 2026-10-30 switch icon top-right (Q-12, check on device). PM: the picker keeps the selection, the Design is silent.' });
  r({ id: 'TC-045', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR} with six photos`),
    act: 'Tap ✕ on one photo', exp: L('That photo is gone, the counter reads 「5/10」', '「Generate」 stays enabled and no toast shows'), pri: 'P1', ref: 'R-059' });
  r({ id: 'TC-046', sec: 'Preview page', pre: N(SIGNED, GALLERY, `Preview page of ${TR} with two photos`),
    act: N('Tap ✕ on one photo', 'Tap 「Generate」', 'Tap the ＋ cell, select one more photo and tap 「Next」'),
    exp: L('Step 1: the photo is deleted, the toast 「At least 2 photos are required.」 shows, the counter 「1/10」 turns red and 「Generate」 is disabled',
      'Step 2: nothing is generated and no credits are taken', 'Step 3: the counter reads 「2/10」 in its normal colour and 「Generate」 is enabled again'),
    pri: 'P1', ref: 'R-060, R-118, R-119, R-120, R-137', notes: 'Design 26.11 toast + red counter beats PM 「Add N more」 under the media (Q-13, check on device).' });
  r({ id: 'TC-047', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR} with one photo left (after TC-046 step 1)`),
    act: 'Tap ✕ on the last photo',
    exp: L('Record whether the photo is deleted and what shows (toast text, the counter, 「Generate」)', 'Assumption (PM, Q-14): the last photo is not deleted and a toast shows'),
    pri: 'P2', ref: 'R-061', notes: 'PM proposes 「At least 1 photo is required.」; the Design is silent on deleting the last one (Q-14).' });
  r({ id: 'TC-048', sec: 'Preview page', pre: N(SIGNED, GALLERY, `Preview page of ${TR} with eight photos`),
    act: N('Tap ＋ and add photos until 10, tap 「Next」', 'Tap the ＋ cell', 'Tap ✕ on one photo', 'Tap the ＋ cell'),
    exp: L('Step 1: the counter reads 「10/10」 and the ＋ cell looks disabled (faded)', 'Step 2: the toast 「Up to 10 photos for this template.」 shows and Add Media does not open',
      'Step 3: the counter reads 「9/10」 and the ＋ cell looks normal again', 'Step 4: Add Media opens'),
    pri: 'P2', ref: 'R-063, R-121' });
  r({ id: 'TC-049', sec: 'Preview page', pre: N(SIGNED, GALLERY, `Preview page of ${T1} with one photo (TC-028)`),
    act: N('Look at the preview page', 'Tap ✕ on the photo', 'Tap another photo'),
    exp: L('Step 1: 「Your media」 「1/1」 with the photo and no ＋ cell', 'Step 1: the settings card shows only 「Aspect Ratio」 (the sample has no text, so no Language)',
      'Step 2: Add Media opens to choose again', 'Step 3: the preview page shows the new photo, 「1/1」'),
    pri: 'P1', ref: 'R-055, R-062, R-065' });
  r({ id: 'TC-050', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR} with six photos`),
    act: N('Tap ‹', 'Look at Add Media'),
    exp: L('Step 1: Add Media opens', 'Step 2: no photo is selected and the panel reads 「(0/10)」 (Design 26.11: back does not keep the selection, Q-15)'),
    pri: 'P2', ref: 'R-064', notes: 'PM keeps the selection when the picker opens from the switch icon (Q-15, check on device).' });
  r({ id: 'TC-051', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR}`),
    act: N('Tap 「English」 ▾ beside 「Language」', 'Scroll the menu', 'Tap 「Traditional Chinese」', 'Open the menu again and tap outside it'),
    exp: L('Step 1: a menu opens upward from the field (not a bottom sheet) with the current language 「English」 ticked', 'Step 2: with more than six languages the menu scrolls (record the list, Q-17)',
      'Step 3: the menu closes and the field reads 「Traditional Chinese」', 'Step 4: the menu closes and the field is unchanged'),
    pri: 'P1', ref: 'R-066, R-116, R-160', notes: 'Design dropdown menu beats PM bottom sheet (Q-16).' });
  r({ id: 'TC-052', sec: 'Preview page', pre: N(SIGNED, `Preview page of ${TR}`),
    act: N('Tap 「9:16」 ▾ beside 「Aspect Ratio」', 'Tap 「16:9」', 'Open the menu again and tap outside it'),
    exp: L('Step 1: a small menu opens upward with exactly 「9:16」 and 「16:9」, the current one ticked (not a sheet, not a segmented switch)', 'Step 2: the field reads 「16:9」', 'Step 3: the menu closes and the field is unchanged'),
    pri: 'P1', ref: 'R-067, R-117' });
  r({ id: 'TC-053', sec: 'Preview page', pre: N(SIGNED, 'A photo template that offers neither Language nor Aspect Ratio, if the CMS has one'),
    act: 'Open its preview page with enough photos', exp: L('No settings card shows: 「Your media」 is followed by 「Generate」'), pri: 'P3', ref: 'R-065', notes: 'Design 「沒有設定項」. No such template: Blocked (test-data).' });
  r({ id: 'TC-054', sec: 'Preview page', pre: N(SIGNED, 'A photo template whose aspect ratio is fixed (no Aspect Ratio row), if the CMS has one'),
    act: N('Open its preview page with enough photos and look at the settings card', 'Generate and open the result (when TC-056 is done, reuse the order)'),
    exp: L('Step 1: no 「Aspect Ratio」 row', 'Step 2: record the result\'s aspect ratio (the template default)'), pri: 'P3', ref: 'R-065, R-071', notes: 'No such template: Blocked (test-data).' });
  r({ id: 'TC-055', sec: 'Preview page', pre: N('PowerDirector signed in, app language Traditional Chinese (restored after the row)', `Preview page of ${TR}`),
    act: 'Look at the Language field', exp: 'The Language field shows Traditional Chinese (in the app\'s language list wording) without being chosen', pri: 'P2', ref: 'R-070' });
  sysBack('TC-131', 'Preview page', N(SIGNED, `Preview page of ${TR} with six photos`), 'the preview page', 'Add Media opens with no photo selected, as ‹ does (Q-15)', 'R-064');
  sysBack('TC-132', 'Preview page', N(SIGNED, `Preview page of ${TR}, Language menu open`), 'the open Language menu', 'The menu closes, the preview page stays and the language is unchanged', 'R-066');
  sysBack('TC-133', 'Preview page', N(SIGNED, `Preview page of ${TR}, Aspect Ratio menu open`), 'the open Aspect Ratio menu', 'The menu closes, the preview page stays and the ratio is unchanged', 'R-067');

  // ---- Generate and credits ----
  const gen = (id: string, lang: string, ar: string, extra: string[], ref: string, pri = 'P1') => r({ id, sec: 'Generate and credits',
    pre: N(SIGNED, 'Credits enough for one generation, balance read', `Preview page of ${TR} with six photos`, `Language 「${lang}」, Aspect Ratio 「${ar}」`),
    act: N('Note the price on 「Generate」', 'Tap 「Generate」', 'Wait for the task to finish and open it with 「View」'),
    exp: L(...extra, `Step 3: the result is a ${ar} video of the template's length (0:18), its text and narration (if any) in ${lang}`),
    pri, ref, notes: `Combination Language=${lang} · Aspect Ratio=${ar}. Credit numbers are binding.` });
  gen('TC-056', 'English', '9:16', ['Step 2: Recent Task (Reel Creator) opens at once with the new task 「Processing...」', 'Step 2: no toast, no loading page, no 「View later」, 「Create another one」 or 「We\'ll let you know when it\'s ready!」',
    'Step 2: the balance drops by exactly the price of step 1, once (Mine › Credits › Details shows one charge)'], 'R-058, R-071, R-072, R-073, R-115, R-121, R-122, R-134');
  gen('TC-057', 'English', '16:9', ['Step 2: Recent Task opens with the new task and the balance drops by the price once'], 'R-071, R-073');
  gen('TC-058', 'Traditional Chinese', '9:16', ['Step 2: Recent Task opens with the new task and the balance drops by the price once'], 'R-071, R-073');
  gen('TC-059', 'Traditional Chinese', '16:9', ['Step 2: Recent Task opens with the new task and the balance drops by the price once'], 'R-071, R-073', 'P2');
  for (const [id, ar] of [['TC-060', '9:16'], ['TC-061', '16:9']]) r({ id, sec: 'Generate and credits',
    pre: N(SIGNED, 'Credits enough for one generation, balance read', `Preview page of ${T1} with one photo`, `Aspect Ratio 「${ar}」`),
    act: N('Note the price on 「Generate」', 'Tap 「Generate」', 'Wait for the task to finish and open it with 「View」'),
    exp: L('Step 2: Recent Task opens with the new task 「Processing...」 and the balance drops by the price once', `Step 3: the result is a ${ar} video of the template's length (Design sample 0:08) made from that one photo`),
    pri: id === 'TC-060' ? 'P1' : 'P2', ref: 'R-071, R-072, R-073', notes: `1 Photo template, Aspect Ratio=${ar}.` });
  r({ id: 'TC-062', sec: 'Generate and credits', pre: N(SIGNED, 'Credits enough for one generation', `Preview page of ${TR} with ten clearly different photos (note each)`, 'Screen recording on'),
    act: N('Tap 「Generate」', 'Open the finished task with 「View」', 'Play the whole result'),
    exp: L('Step 3: each of the ten photos appears in the result at least once (AI uses all of them)', 'Step 3: record the order they appear in (the AI decides it)'),
    pri: 'P2', ref: 'R-058', notes: 'Hidden clause (pass 9): observed through the result recording.' });
  r({ id: 'TC-063', sec: 'Generate and credits', pre: N(SIGNED, 'Credit balance below the template price (needs: low-credit account; spend credits on earlier rows or use an account with few credits)', `Preview page of ${TR} with six photos`),
    act: 'Tap 「Generate」',
    exp: L('The credit page opens (My Credits with 「Buy More」)', 'No free-trial offer is shown on the way', 'No task is created and no credits are taken'),
    pri: 'P1', ref: 'R-074, R-101, R-127', notes: 'Daily free credits may raise the balance (KP-041): read it right before.' });
  r({ id: 'TC-064', sec: 'Generate and credits', pre: N(SIGNED, 'Credit page opened from 「Generate」 with too few credits (TC-063)', 'Language 「Traditional Chinese」 and Aspect Ratio 「16:9」 were set before 「Generate」'),
    act: N(credit(p), 'Look at the screen after the purchase'),
    exp: L('Step 2: the preview page is back with the new balance in the credit pill', 'Step 2: the six photos, 「Traditional Chinese」 and 「16:9」 are kept'),
    pri: 'P1', ref: 'R-075, R-127', notes: A ? 'Product rule: test purchases only when the sheet shows a test purchase.' : 'iOS: Blocked (needs: purchase) unless the user lifts the product rule.' });
  r({ id: 'TC-065', sec: 'Generate and credits', pre: N(SIGNED, 'Credit page opened from 「Generate」 with too few credits'),
    act: 'Tap ‹ on the credit page without buying', exp: L('The preview page is back with its photos and settings kept (Q-6)', 'No task was created'), pri: 'P2', ref: 'R-076' });
  sysBack('TC-134', 'Generate and credits', N(SIGNED, 'Credit page opened from 「Generate」 with too few credits'), 'the credit page', 'The preview page is back with its photos and settings kept, as ‹ (Q-6)', 'R-076');

  // ---- Recent Task ----
  r({ id: 'TC-067', sec: 'Recent Task', pre: N(SIGNED, 'TC-056 just tapped 「Generate」'),
    act: N('Look at Recent Task', 'Stay on the page until the task finishes, reading the card every minute'),
    exp: L('Step 1: the title reads 「Reel Creator」 with 「Select」 and the notice 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」',
      'Step 1: the new card shows a thumbnail, the date, the template name, the length 「00:18」, 「Processing...」 and 「N minutes left ...」',
      'Step 2: the card goes to 「Downloading...」 and then shows 「View」', 'Step 2: no wait without a moving indicator lasts over 10 s'),
    pri: 'P1', ref: 'R-077, R-078, R-083, R-107, R-108, R-138', notes: 'Card name: Design template name, PM 「Template Name 01」; record it (KP-125, Android names with a counter).' });
  r({ id: 'TC-068', sec: 'Recent Task', pre: N(SIGNED, 'A task 「Processing...」 in Recent Task'),
    act: N('Tap the Home tab of PowerDirector and open another tool', 'After 1 minute go to AI Magic › My Artwork › 「Reel Creator」'),
    exp: L('Step 2: Recent Task shows the same task still processing or finished, nothing lost', 'Step 2: no extra task or second charge'), pri: 'P1', ref: 'R-080, R-109' });
  r({ id: 'TC-069', sec: 'Recent Task', pre: N(SIGNED, 'A task 「Processing...」 in Recent Task'),
    act: N('Close PowerDirector from the app switcher', 'Wait 2 minutes and launch it again', 'Open Recent Task (Reel Creator)'),
    exp: L('Step 3: the task is there and goes on to finish (generated in the cloud)'), pri: 'P2', ref: 'R-080' });
  r({ id: 'TC-070', sec: 'Recent Task', pre: N(SIGNED, 'A task 「Processing...」 in Recent Task'),
    act: N('Turn Wi-Fi and mobile data off and keep Recent Task open until the card changes (at most 5 min)', 'Turn Wi-Fi on', 'Tap 「Retry」', 'When 「View」 shows, tap it'),
    exp: L('Step 1: the card shows 「Retry」 (network error)', 'Step 3: the card goes back to processing or downloading', 'Step 4: the whole result opens and plays', 'Steps 1–4: no second charge'),
    pri: 'P2', ref: 'R-081, R-110, R-154', notes: 'Retry and View Details follow the Card/RecentTask guideline (not opened, Q-22). Card states seen before: KP-056 (iOS), KP-061.' });
  r({ id: 'TC-071', sec: 'Recent Task', pre: N(SIGNED, 'A photo the moderation refuses (needs: moderation fixture from RD)', `Preview page of ${TR} with that photo and another`, 'Balance read'),
    act: N('Tap 「Generate」 and wait for the card to change', 'Tap 「View Details」', 'Read the balance and Mine › Credits › Details'),
    exp: L('Step 1: the card shows 「View Details」', 'Step 2: the moderation explanation opens', 'Step 3: the price is refunded (a refund line matching the charge, KP-007)'),
    pri: 'P2', ref: 'R-082, R-110, R-154', notes: 'Parked until RD gives a refusal fixture: Blocked (test-data). A refund can arrive late (KP-174): read the ledger again before filing.' });
  r({ id: 'TC-072', sec: 'Recent Task', pre: N(SIGNED, 'A finished task with 「View」 in Recent Task'),
    act: 'Tap 「View」', exp: 'The result page opens with that reel', pri: 'P1', ref: 'R-079, R-109, R-135, R-155' });
  r({ id: 'TC-073', sec: 'Recent Task', pre: N(SIGNED, 'Two finished tasks in Recent Task'),
    act: N('Tap 「Select」', 'Tap one task', 'Leave selection without deleting (Cancel / ‹)', 'Tap the home icon at the top-right'),
    exp: L('Step 1: the page enters selection mode (Q-6)', 'Step 2: the task is marked selected', 'Step 3: both tasks are still there', 'Step 4: record where it leads (assumption: the Reel Creator Home, Q-6)'), pri: 'P3', ref: 'R-084' });
  sysBack('TC-135', 'Recent Task', N(SIGNED, 'Recent Task opened by 「Generate」'), 'Recent Task', L('Record where Back leads (the preview page, Add Media or the Reel Creator Home, Q-6)', 'A crash or blank screen is a fail'), 'R-077');

  // ---- Completion notice ----
  r({ id: 'TC-074', sec: 'Completion notice', pre: N(SIGNED, 'A task just started (TC-057)', 'PowerDirector in front on the Launcher'),
    act: N('Wait on the Launcher until the task finishes', 'Tap 「View」 on the notice'),
    exp: L('Step 1: an in-app notice shows with the Reel Creator icon and 「Good news! Your Reel Creator task has been completed. Tap here to view your results.」, 「Close」 and 「View」',
      'Step 1: record whether it comes when the task is done on the server or once downloaded (KP-061, Q-23)', 'Step 2: the result page of that task opens'),
    pri: 'P1', ref: 'R-085, R-100, R-149', notes: A ? 'Android banners queue one per task (KP-114).' : 'Banner seen in the editor before: KP-055.' });
  r({ id: 'TC-075', sec: 'Completion notice', pre: N(SIGNED, 'A task just started', 'PowerDirector in front on the Launcher'),
    act: N('Wait for the completion notice', 'Tap 「Close」'),
    exp: L('Step 2: the notice goes, the Launcher stays', 'Step 2: the task shows 「View」 in Recent Task'), pri: 'P2', ref: 'R-086' });
  r({ id: 'TC-076', sec: 'Completion notice', pre: N(SIGNED, 'Notifications allowed for PowerDirector', 'A task just started'),
    act: N('Send PowerDirector to the background (home screen)', 'Wait for the push notification', 'Tap it'),
    exp: L('Step 2: a push notification for the Reel Creator task arrives', 'Step 3: PowerDirector opens on the result page of that task'), pri: 'P1', ref: 'R-087' });

  // ---- Result page ----
  r({ id: 'TC-077', sec: 'Result page', pre: N(SIGNED, 'Result page of TC-056 open'),
    act: N('Watch the result to the end', 'Look at the page'),
    exp: L('Step 1: one video (flattened) plays, 9:16, length 0:18', 'Step 2: 「Share to」 with 「Shorts」, 「Youtube」, 「TikTok」, 「IG Reels」, 「Instagram」',
      'Step 2: 「Quick actions」 with 「Save」, 「Full Edit」, 「Add Text」, 「Edit Music」', 'Step 2: a feedback icon at the top-right'),
    pri: 'P1', ref: 'R-088, R-089, R-095' });
  r({ id: 'TC-078', sec: 'Result page', pre: N(SIGNED, 'Result page open'), act: N('Tap 「Save」', 'Open the phone\'s gallery'),
    exp: L('Step 1: the save is confirmed', 'Step 2: the reel is in the gallery and plays with the same length and aspect'), pri: 'P1', ref: 'R-090' });
  r({ id: 'TC-079', sec: 'Result page', pre: N(SIGNED, 'Result page open'), act: 'Tap 「Full Edit」',
    exp: 'The editor opens with the reel on the timeline', pri: 'P2', ref: 'R-091' });
  r({ id: 'TC-080', sec: 'Result page', pre: N(SIGNED, 'Result page open'), act: N('Tap 「Add Text」', 'Go back to the result page', 'Tap 「Edit Music」', 'Go back to the result page'),
    exp: L('Step 1: the text (title) tool opens on the reel', 'Step 3: the music tool opens on the reel', 'Steps 2 and 4: the result page is back unchanged'), pri: 'P2', ref: 'R-092' });
  r({ id: 'TC-081', sec: 'Result page', pre: N(SIGNED, 'Result page open'), act: N('Tap 「Shorts」 and come back', 'Tap 「Youtube」 and come back', 'Tap 「TikTok」 and come back', 'Tap 「IG Reels」 and come back', 'Tap 「Instagram」 and come back'),
    exp: L('Steps 1–5: each opens sharing to that app with the reel (or the store page when the app is not installed) and nothing is posted unless confirmed there'), pri: 'P2', ref: 'R-093', notes: 'Do not post: back out of each app.' });
  r({ id: 'TC-082', sec: 'Result page', pre: N(SIGNED, 'Result page of the 1 Photo task (TC-060)'), act: 'Look at the page',
    exp: L('The same layout as the range result: one video, 「Share to」, 「Quick actions」 and the feedback icon'), pri: 'P2', ref: 'R-088' });
  r({ id: 'TC-083', sec: 'Result page', pre: N(SIGNED, 'Result page opened from Recent Task'), act: 'Tap ‹',
    exp: 'Recent Task (Reel Creator) is shown (Q-6)', pri: 'P2', ref: 'R-096' });
  sysBack('TC-136', 'Result page', N(SIGNED, 'Result page opened from Recent Task'), 'the result page', 'Recent Task is shown, as ‹ (Q-6)', 'R-096');

  // ---- Send Feedback ----
  r({ id: 'TC-084', sec: 'Send Feedback', pre: N(SIGNED, 'Result page open'),
    act: N('Tap the feedback icon at the top-right', 'Look at the form', 'Close the form without 「Submit」'),
    exp: L('Step 1: 「Send Feedback」 opens on the 「AI Issues」 tab (tabs 「General」, 「AI Issues」, 「Order Problems」)', 'Step 2: 「AI Feature Name*」 is filled with 「Reel Creator」',
      'Step 2: a screenshot of the result is already attached under 「Attach Screenshots (Images)」', 'Step 2: 「Contact Information*」, 「What is the issue?*」 and 「What Prompt did you use?」 show with 「Submit」',
      'Step 3: back on the result page'),
    pri: 'P2', ref: 'R-094, R-097, R-156', notes: '「Submit」 is not pressed: it sends real feedback to CyberLink.' });
  sysBack('TC-137', 'Send Feedback', N(SIGNED, 'Send Feedback open from the result page'), 'Send Feedback', 'Back on the result page, nothing sent', 'R-097');

  // ---- Performance and data ----
  r({ id: 'TC-085', sec: 'Performance', pre: N(SIGNED, 'Stable Wi-Fi', 'Credits for five generations', `Preview page of ${TR} with six photos`),
    act: N('Generate five times one after the other with the same photos', 'For each task note the time from 「Generate」 to the end of the upload (log) and from there to 「View」'),
    exp: L('Step 2: the average processing time of the five is under 5 minutes (KP-140)', 'Step 2: every upload and processing time is recorded'),
    pri: 'P2', ref: 'R-098', notes: 'KP-141: five runs, average judged. Photo upload has no video-length limit (KP-139): recorded only.' });
  r({ id: 'TC-086', sec: 'Performance', pre: N(SIGNED, 'Tasks of TC-056 and TC-060 finished'),
    act: N('Compare each template\'s name, label and length on the template preview, Add Media, preview page, Recent Task and result'),
    exp: L('The name is the same on every screen', 'The label range is the one Add Media enforces', 'The length on the label is the result\'s length (0:18, 0:08)'),
    pri: 'P3', ref: 'R-099' });

  // ---- Entry › AI Magic tab ----
  const ent = (ids: [string, string, string], sec: string, path: string[], landing: string, ref: string, notes: string, back: string, brings: string) => {
    r({ id: ids[0], sec, pre: N(SIGNED, SEEN, 'Hint already seen'), act: N(...path, 'Look at the landing screen', 'Tap ‹'),
      exp: L(`Step ${path.length}: ${landing}`, `Step ${path.length + 1}: ${brings}`, `Step ${path.length + 2}: ${back}`), pri: 'P2', ref, notes });
    r({ id: ids[1], sec, pre: N(SIGNED, SEEN, `Reel Creator Home opened through ${path.join(' › ').replace(/Tap /g, '')}`, GALLERY),
      act: N('Tap 「?」 and close the Demo with ✕', `Open ${TR}`, 'Tap the video twice, drag the timeline, tap the volume icon twice', 'Tap 「Use」, select two photos, tap 「Next」', 'Tap ＋, add one photo, tap 「Next」, tap ✕ on one photo', 'Open the Language and Aspect Ratio menus and pick a value in each'),
      exp: L('Steps 1–6: each control responds as on the Launcher entry (TC-014 – TC-052) with no error, crash, freeze or empty screen'), pri: 'P2', ref, notes: `${notes} UI pass checklist: the primary rows' controls (control-trace.json).` });
    r({ id: ids[2], sec, pre: N(SIGNED, `Preview page reached through ${path.join(' › ').replace(/Tap /g, '')} with three photos`, 'Credits enough for one generation'),
      act: N('Tap 「Generate」', 'Wait for 「View」 and tap it', 'Tap ‹ until Reel Creator is left'),
      exp: L('Step 1: Recent Task opens with the task and the price is taken once', 'Step 2: the result plays', `Step 3: ${back}`, 'Step 3: the reel is also in AI Magic › My Artwork › 「Reel Creator」'),
      pri: 'P2', ref, notes });
  };
  ent(['TC-087', 'TC-088', 'TC-089'], 'Entry › AI Magic tab › Reel Creator', ['Tap the 「AI Magic」 tab', 'Tap the 「Reel Creator」 card under 「AI Creation」'],
    'the card reads 「Reel Creator」 (renamed) and the Reel Creator Home opens directly (Demo already seen)', 'R-003', 'Design Entry Points: AI Creation card 「同 Launcher」.', 'back on the AI Magic tab', 'nothing is brought in (no photo, no template chosen)');
  r({ id: 'TC-090', sec: 'Entry › My Artwork › Reel Creator', pre: N(SIGNED, 'At least five Reel Creator tasks, one finished'),
    act: N('Tap the 「AI Magic」 tab › 「My Artwork」', 'Look at the 「Reel Creator」 row', 'Tap the row', 'Tap 「View」 on a finished task', 'Tap ‹ twice'),
    exp: L('Step 2: the recent-task block is named 「Reel Creator」 (not Cinematic Reel Creator) with thumbnails and a 「+ N」 card for the rest', 'Step 3: Recent Task (Reel Creator) opens', 'Step 4: the result opens', 'Step 5: back on My Artwork'),
    pri: 'P1', ref: 'R-004, R-157', notes: 'Design Entry Points: 「Reel Creator 一排縮圖 → Recent Task」.' });
  ent(['TC-091', 'TC-092', 'TC-093'], 'Entry › Editor › Global Toolbar › AI Magic › Reel Creator', ['Open a project in the editor with nothing selected', 'Tap 「AI Magic」 in the Global Toolbar', 'Tap 「Reel Creator」 (the sheet still says 「Cinematic Reel Creator」)'],
    'the Reel Creator Home opens directly (Q-21)', 'R-005', 'Toolbar sheet 2026/11 Auto Reframe, Global › AI Magic (7/E), KP-107. Sheet-only entry (Q-21).', 'back in the editor, the project unchanged (KP-112)', 'nothing is brought in from the project');
  ent(['TC-094', 'TC-095', 'TC-096'], 'Entry › Editor › Photo Toolbar › Effects › Reel Creator', ['Open a project and select a main-track photo', 'Tap 「Effects」', 'Tap 「Reel Creator」 (the sheet still says 「Cinematic Reel Creator」)'],
    'the Reel Creator Home opens directly (Q-21)', 'R-006', 'Toolbar sheet, Photo › Effects (7/E), KP-107. Sheet-only entry (Q-21).', 'back in the editor with the photo still selected and unchanged', `the selected photo is not brought in${A ? ' (KP-171)' : ''}`);
  ent(['TC-097', 'TC-098', 'TC-099'], 'Entry › Editor › PIP Photo Toolbar › Effects › Reel Creator', ['Open a project and select an overlay photo', 'Tap 「Effects」', 'Tap 「Reel Creator」 (the sheet still says 「Cinematic Reel Creator」)'],
    'the Reel Creator Home opens directly (Q-21)', 'R-007', 'Toolbar sheet, PIP Photo › Effects (7/E), KP-107. Sheet-only entry (Q-21).', 'back in the editor with the overlay photo still selected and unchanged', `the selected overlay photo is not brought in${A ? ' (KP-171)' : ''}`);

  // ---- MUI ----
  const prod = JSON.parse(readFileSync('library/pdr/product.json', 'utf8'));
  const langs: { tag: string; name: string; code: string }[] = prod.mui.languages.filter((l: { tag: string }) => l.tag !== 'ENU');
  const SCREENS = 'Launcher shortcut, AI Magic card, My Artwork row, Demo page, Home, template preview (hint, info row, 「… More」), Add Media (panel, toasts), preview page (counter, toasts, Language and Aspect Ratio menus, Generate), credit page, Recent Task (notice, card states), completion notice, result page, Send Feedback';
  let n = 500;
  const tc = () => `TC-${String(n++).padStart(3, '0')}`;
  if (A) r({ id: tc(), sec: 'MUI', pre: N('The APK of the build under test in `~/.spec-agent-v2/android/apks/<build>/`', '`mui.json` names the feature\'s string resources (`android_prefixes`, filled at the first MUI run)'),
    act: N('Run `node scripts/mui-strings.ts pdr/reel-creator-ai-transition --apk <build dir> --out <run dir>/mui`', 'Read every string of `mui-strings.json` in each language against its English'),
    exp: N(`Each of the 26 languages (${langs.map(l => l.tag).join(', ')}) has its own text for every quoted string of the table (「Reel Creator」 as the feature name, 「What is Reel Creator?」, 「Pick a template, add your media, and AI turns it into a reel.」, 「Swipe up and down to switch templates」, 「Use」, 「Select 2–10 photos」, 「At least 2 photos are required.」, 「Up to 10 photos for this template.」, 「Unsupported File Format」, 「Your media」, 「Language」, 「Aspect Ratio」, 「Generate」, the Recent Task notice and the completion notice)`,
      'Placeholders ({N}, %d, %1$s) are kept as in English', 'Each translation says what the English says in that language\'s script and regional wording', 'No translation sheet: a string that only seems off is a translation doubt, not a fail'),
    pri: 'P2', ref: 'R-100; REQ-002', notes: 'MUI, all languages from the APK (no phone, no credits).' });
  for (const l of langs) r({ id: tc(), sec: 'MUI', pre: N(SIGNED.replace('app language English', `app language ${l.name} (run: launch --lang ${l.code})`), 'Finished, failed and processing Reel Creator tasks already in Recent Task (no new generation)', 'Restore English after the language block'),
    act: N(`Walk the screens the rows reach: ${SCREENS}`, 'Read the texts and take one screenshot per screen'),
    exp: N(...(A ? [] : [`Every string of the feature shows in ${l.name}: no English, key name or placeholder left (template names and descriptions are CMS text: record their language)`]),
      'No string is cut off, clipped, overlapping or pushing a control out of its box', 'Long strings checked: the Add Media panel 「Select 2–10 photos (n/10)」, both toasts, the Recent Task notice and the completion notice',
      ...(['ARA', 'FAR', 'HEB'].includes(l.tag) ? ['The layout keeps the English order; text inside each label runs right to left (KP-151)'] : [])),
    pri: 'P3', ref: A ? 'R-101' : 'R-100, R-101', notes: `MUI ${l.tag}. ${A ? 'Truncation walk; translations from the APK row.' : 'Translation and truncation together (no .ipa).'} The completion notice needs a finishing task: listed under Not added for the walk when none finishes.` });
  return out;
};

// ---------- flow arrows ----------
const arrowReq: [string, string, string][] = [
  ['1427-46261', 'Preview (credits too low) 「Generate」 → Credit page', 'Walked by: TC-063'],
  ['1427-46898', 'Recent Task processing, user leaves → Launcher with the completion notice', 'Walked by: TC-074'],
  ['1427-46902', 'Completion notice 「View」 → result page (from the notice)', 'Walked by: TC-074'],
  ['1423-41326', 'Result feedback icon (Nav/Top/Feature) → Send Feedback', 'Walked by: TC-084'],
  ['1423-39355', 'Launcher 「Reel Creator」 shortcut → Demo page (first entry)', 'Walked by: TC-001'],
  ['1423-39429', 'Demo page ✕ → Home (theme shelf)', 'Walked by: TC-002'],
  ['1423-39491', 'Home, tap a template → template preview with the first-time hint', 'Walked by: TC-010'],
  ['1423-39567', 'First-time hint, 3 s or a tap → template preview', 'Walked by: TC-010, TC-011'],
  ['1423-40476', 'Recent Task processing → done card with 「View」', 'Walked by: TC-067'],
  ['1423-41318', 'Template preview 「Use」 → Add Media · 2-10 Photos', 'Walked by: TC-029'],
  ['1423-41320', 'Add Media 「Next」 → preview page', 'Walked by: TC-031'],
  ['1423-41322', 'Preview 「Generate」 → Recent Task 「Processing...」', 'Walked by: TC-056'],
  ['1423-41324', 'Recent Task 「View」 → result page', 'Walked by: TC-072'],
  ['1425-39744', 'Add Media 0/10, select one photo → 1/10 with 「Next」 tapped (toast)', 'Walked by: TC-030'],
  ['1425-40419', 'Add Media 1/10, select more → 6/10 (minimum reached)', 'Walked by: TC-031'],
  ['1428-109639', 'Add Media 6/10, select to 10 → 10/10, tap another (toast)', 'Walked by: TC-033'],
  ['1425-42536', 'Add Media · Photos & Videos state change (video thumbnail 「00:05」)', 'NOT TESTABLE: Photos & Videos template, PDRA-701 (pdr/reel-creator-opus)'],
  ['1427-42653', 'Preview ✕ to below the minimum → 1/10 with the toast', 'Walked by: TC-046'],
  ['1427-43069', 'Preview 「Language」 field → Language menu (shared state)', 'Walked by: TC-051'],
  ['1427-43073', 'Preview 「Aspect Ratio」 field → Aspect Ratio menu (shared state)', 'Walked by: TC-052'],
  ['1427-46906', 'Preview ＋ added to the limit → 10/10 with ＋ disabled', 'Walked by: TC-048'],
  ['1423-38211', 'Routing: Launcher / AI Magic → 「first entry?」', 'Walked by: TC-001, TC-087'],
  ['1423-38212', 'Routing: first entry yes → Demo page', 'Walked by: TC-001'],
  ['1423-38214', 'Routing: first entry no → Home (theme shelf)', 'Walked by: TC-004'],
  ['1423-38215', 'Routing: Demo ✕ / tap outside → Home', 'Walked by: TC-002, TC-003'],
  ['1423-38217', 'Routing: Home (CMS themes) → template preview', 'Walked by: TC-010'],
  ['1423-38218', 'Routing: template preview 「Use」 → 「template type?」', 'Walked by: TC-027, TC-029'],
  ['1423-38220', 'Routing: 1 Photo → Add Media · 1 Photo (one tap advances)', 'Walked by: TC-027, TC-028'],
  ['1423-38222', 'Routing: 2-10 Photos → Add Media · 2-10 Photos (below minimum Next → toast)', 'Walked by: TC-029, TC-030'],
  ['1423-38224', 'Routing: Photos & Videos → Add Media · Photos & Videos', 'NOT TESTABLE: Photos & Videos template, PDRA-701 (pdr/reel-creator-opus)'],
  ['1423-38226', 'Routing: every Add Media → the same preview page', 'Walked by: TC-028, TC-031'],
  ['1423-38227', 'Routing: preview page → 「template minimum reached?」', 'Walked by: TC-046'],
  ['1423-38229', 'Routing: minimum not reached → Generate disabled (counter red + toast)', 'Walked by: TC-046'],
  ['1423-38231', 'Routing: minimum reached → 「credits enough?」', 'Walked by: TC-056'],
  ['1423-38233', 'Routing: credits not enough → Credit page (purchase → back to preview)', 'Walked by: TC-063, TC-064'],
  ['1423-38235', 'Routing: credits enough, Generate → Recent Task Processing', 'Walked by: TC-056'],
  ['1423-38237', 'Routing: Recent Task Processing → 「generation succeeded?」', 'Walked by: TC-067'],
  ['1423-38238', 'Routing: succeeded → 「View」 → result page', 'Walked by: TC-072'],
  ['1423-38240', 'Routing: failed → Retry (network) / View Details (moderation, refund)', 'Walked by: TC-070, TC-071'],
  ['1423-38242', 'Routing: My Artwork → Recent Task', 'Walked by: TC-090'],
  ['1424-37026', 'Template preview: first-time hint → playing (3 s / tap)', 'Walked by: TC-010'],
  ['1424-37102', 'Template preview: playing → paused (tap the video)', 'Walked by: TC-017'],
  ['1424-37106', 'Template preview: → dragging the timeline', 'Walked by: TC-018'],
  ['1424-37531', 'Template preview 「?」 (beside the credit pill; the extractor read the pill 「182」 as its tail) → Demo over the template preview', 'Walked by: TC-023'],
  ['1553-270', 'Template preview: description folded → expanded (tap 「More」)', 'Walked by: TC-021'],
  ['1008-3924', 'PM: Launcher 「Reel Creator」 → Demo page (PM: every entry)', 'Walked by: TC-001'],
  ['1008-3925', 'PM: AI Magic 「Reel Creator」 card → Demo page (arrow drawn from the gap beside the card)', 'Walked by: TC-087'],
  ['1008-3926', 'PM: Demo ✕ / tap outside → Home (theme shelf)', 'Walked by: TC-002, TC-003'],
  ['1008-3928', 'PM: Home, tap a photo template → template preview (photos)', 'Walked by: TC-010'],
  ['1008-3939', 'PM: Recent Task, finished task tapped → result page', 'Walked by: TC-072'],
  ['1008-3930', 'PM: Home, tap a photos & videos template → template preview (photos & videos)', 'NOT TESTABLE: Photos & Videos template, PDRA-701 (pdr/reel-creator-opus)'],
  ['1008-3931', 'PM: template preview (photos) 「Use Template」 → Add Media (photos)', 'Walked by: TC-029'],
  ['1008-3932', 'PM: template preview (photos & videos) → Add Media (photos & videos)', 'NOT TESTABLE: Photos & Videos template, PDRA-701 (pdr/reel-creator-opus)'],
  ['1008-3933', 'PM: Add Media (photos) thumbnail → preview (photos): the 1-photo auto advance', 'Walked by: TC-028'],
  ['1008-3934', 'PM: Add Media (photos & videos) → preview (photos & videos)', 'NOT TESTABLE: Photos & Videos template, PDRA-701 (pdr/reel-creator-opus)'],
  ['1008-3935', 'PM: preview (photos) switch icon → Add Media (photos); the Design draws a ＋ cell instead (Q-12)', 'Walked by: TC-044'],
  ['1008-3937', 'PM: preview (photos & videos) switch icon → Add Media (photos & videos)', 'NOT TESTABLE: Photos & Videos template, PDRA-701 (pdr/reel-creator-opus)'],
  ['1049-3419', 'PM: preview (photos & videos) 「Language」 → Language bottom sheet; the Design draws a dropdown menu for every template with text (Q-16)', 'Walked by: TC-051'],
];
const URL = (n: string) => n.startsWith('10') && (n.startsWith('100') || n.startsWith('104'))
  ? `https://www.figma.com/design/ITGFcSoXzw6dAXYBY3GMGR/CineStory?node-id=${n}`
  : `https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Reel-Creator?node-id=${n}`;

// ---------- write ----------
const csvq = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
for (const p of PLATFORMS) {
  const dir = join(FEATURE, p, 'drafts', DRAFT);
  const raw = rows(p);
  const ids = new Set<string>();
  for (const x of raw) { if (ids.has(x.id)) throw new Error(`dup ${x.id}`); ids.add(x.id); }
  // Final IDs: shared rows in table order, then MUI, then Android-only rows (same IDs on both platforms for shared rows).
  const order = [...raw.filter(x => !x.only && x.sec !== 'MUI'), ...raw.filter(x => x.sec === 'MUI'), ...raw.filter(x => x.only)];
  const map = new Map(order.map((x, i) => [x.id, `TC-${String(i + 1).padStart(3, '0')}`]));
  const re = (s: string) => s.replace(/TC-\d{3}/g, m => map.get(m) ?? m);
  const keepRef = (s: string) => s.split(/,\s*/).filter(t => !/^R-(\d+)$/.test(t) || +t.slice(2) < 102).join(', ');
  const rs = raw.map(x => ({ ...x, id: map.get(x.id)!, pre: re(x.pre), act: re(x.act), exp: re(x.exp), notes: re(x.notes ?? ''), ref: keepRef(x.ref) }));
  const head = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
  const lines = [head.join(',')];
  for (const x of rs) lines.push([x.id, x.sec, x.pre, x.act, x.exp, x.pri, x.ref, x.notes ?? '', 'new', 'New table'].map(csvq).join(','));
  writeFileSync(join(dir, 'draft.csv'), lines.join('\n') + '\n');
  const req = readFileSync(join(FEATURE, 'ios', 'drafts', DRAFT, 'requirements.src.md'), 'utf8');
  const flows = arrowReq.map(([a, e, w], i) => `- R-${String(102 + i).padStart(3, '0')} [DS: flow arrow ${a} ${URL(a)}] ${e}. ${w}${/NOT TESTABLE/.test(w) ? '' : '.'}`).join('\n');
  const out = req.replace('{{FLOWS}}', flows).replace(/\{\{IOS:([\s\S]*?)\}\}/g, p === 'ios' ? '$1' : '').replace(/\{\{AND:([\s\S]*?)\}\}/g, p === 'android' ? '$1' : '')
    .replace('{{PLATFORM}}', p).replace('{{MUIROWS}}', muiGrid(p, raw));
  writeFileSync(join(dir, 'requirements.md'), re(out));
  console.log(p, rs.length, 'rows');
}
function muiGrid(p: P, rs: Row[]) {
  const mui = rs.filter(r => r.sec === 'MUI');
  const prod = JSON.parse(readFileSync('library/pdr/product.json', 'utf8'));
  const langs: { tag: string; name: string }[] = prod.mui.languages.filter((l: { tag: string }) => l.tag !== 'ENU');
  const walk = mui.filter(r => !/APK/.test(r.pre));
  const apk = mui.find(r => /APK/.test(r.pre));
  return langs.map((l, i) => p === 'android'
    ? `| R-100 | ${l.tag} (${l.name}) | ${apk!.id} |\n| R-101 | ${l.tag} (${l.name}) | ${walk[i].id} |`
    : `| R-100 | ${l.tag} (${l.name}) | ${walk[i].id} |\n| R-101 | ${l.tag} (${l.name}) | ${walk[i].id} |`).join('\n');
}

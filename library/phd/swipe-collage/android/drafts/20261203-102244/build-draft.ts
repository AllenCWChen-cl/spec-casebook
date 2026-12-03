// Draft on approved v5: same spec set 2026-11-05 (Swipe Collage PhDM Spec.pdf + the Design Figma, unchanged),
// applying the reviewer's rulings of 2026-12-03 on the R2 eBug review (REQ-021, ebugs/2026-12-02-r2/decisions.md;
// build 20.19.5) and the R2 wrap-up's two determined questions (Q-3, Q-20). Request REQ-022.
// Run from the repo root: node library/phd/swipe-collage/android/drafts/20261203-102244/build-draft.ts
import { join } from 'node:path';
import { DRAFT_COLUMNS, readTable, tableDir, writeTable } from '../../../../../../scripts/lib/library.ts';

type Row = Record<string, string>;
const here = import.meta.dirname;
const rows: Row[] = readTable(join(tableDir('phd/swipe-collage', 'android'), 'cases.csv'));
const CANVAS = 'On the Canvas of a Year End template (opened from Template Preview › 「Use Template」)';
const R = (f: string, words: string) => `REQ-021 ${f} 「${words}」`;
const F1 = R('F-1', '本來就這樣設計');
const F2 = R('F-2', '選圖上限設定成畫框上限');
const F3 = R('F-3', '可以保留');
const F4 = R('F-4', '設計就是這樣');
const F5 = R('F-5', '打開樣式面板後再點一次text就可以修改了');
const F6 = R('F-6', '鎖住之後不能delete是正常的, 鎖住的可以正常duplicate');
const F8 = R('F-8', '點↔按鈕有顯示');
const F9 = R('F-9', '排序提示在移動到指定位置後就會顯示');
const F12 = R('F-12', '不用跳，有顯示IAP代表沒有存成功');
const F13 = R('F-13', '預期行為');
const F14 = R('F-14', '有正常還原');
const F15 = R('F-15', '這兩個是分別存的 不干涉彼此');
const F16 = R('F-16', '設計就是如此');
const F17 = R('F-17', '正常設計');
const F18 = R('F-18', '正常設計');
const F19 = R('F-19', '正常設計');
const F20 = R('F-20', '正常設計');

// Modified rows: only the fields given change; every one names its reason.
const edits: Record<string, Row> = {
  'TC-004': {
    Precondition: 'Launcher open',
    Action: '1. Look through page 1 of the Launcher tool grid\n2. Watch (or swipe) the Launcher hero banner through all its banners',
    'Expected Result': 'Step 1: the tool grid has a 「Swipe Collage」 tile with a 「NEW」 tag\nStep 2: one hero banner reads 「Swipe Collages」 with 「›」',
    Priority: 'P2',
    'Spec Ref': 'R-005, R-001',
    Notes: `Ruling ${F16}: both Launcher entries are intended (the spec said no Launcher shortcut). Each opens the Template Page; their UI passes are the 「Entry › Launcher …」 Sections (TC-189 – TC-196). The banner's plural 「Swipe Collages」 is the app's wording.`,
    'Change Reason': `${F16}: the Launcher tile and hero banner are intended entries (R-005 reversed, R-001)`,
  },
  'TC-026': {
    'Expected Result': 'At the top left only a 「‹」 (no other top bar controls)\nAt the bottom: a tool bar 「Background」, 「Layers」, a round 「+」, 「Ratio」, 「Pages」, and under it ✕, ↶, ↷, ✓',
    Notes: `Ruling ${F3}: the top 「‹」 may stay (the Design draws none; it is pressed in TC-188). PM mock: top 「‹」, ↶ / ↷ and 「Export」.`,
    'Change Reason': `${F3}: the Canvas keeps its top-left 「‹」 (R-031)`,
  },
  'TC-029': {
    Action: '1. Tap the text element\n2. Tap 「Text」 on its tool bar (the style sheet opens)\n3. Tap the text element again\n4. Change its words and tap ✓ in the editor\n5. Change its font and colour in the style sheet',
    'Expected Result': 'Step 3: the text editor opens with the keyboard\nStep 4: the canvas text shows the new words\nStep 5: the canvas text shows the new font and colour',
    Notes: `Ruling ${F5}: a placed text is edited by tapping it again while its style sheet is open. If the template's own lines are not selectable text, add one with + › 「Text」.`,
    'Change Reason': `${F5}: a placed text's words are changed through the style sheet and a second tap (R-032, R-216)`,
  },
  'TC-035': {
    Action: '1. Zoom and pan the Canvas only\n2. Tap ✕ (bottom left)',
    'Expected Result': 'No 「Discard changes?」 dialog: the Canvas closes straight to the Template Preview (zoom and pan are not edits)',
    Notes: `Ruling ${F18}: an unedited Canvas leaves on ✕ without asking (Q-17 answered).`,
    'Change Reason': `${F18}: ✕ on an unedited Canvas leaves without 「Discard changes?」 (R-033, Q-17)`,
  },
  'TC-036': {
    Precondition: `1. ${CANVAS}\n2. Several edits made (photos placed, a flip, a background)`,
    Action: '1. Press Home (the app leaves the foreground)\n2. Reopen PhotoDirector (back on the Canvas)\n3. Force-stop PhotoDirector (adb `am force-stop`)\n4. Relaunch PhotoDirector\n5. Open the Collage room › the Swipe Collage banner',
    'Expected Result': 'Step 4: no dialog at launch\nStep 5: 「Do you want to continue editing?」 / 「You have an unsaved image from a previous edit.」 with 「Cancel」 / 「Continue」 appears on entering Swipe Collage (the Edit Room\'s copy and buttons)',
    Notes: `Ruling ${F14}: restore works as intended. The dialog shows on entering Swipe Collage (by the Collage banner or the Launcher tile), not at launch (Q-16 determined in R2). The restore record is saved when the app leaves the foreground, so a force-stop with no Home first offers nothing (R2 TC-036).`,
    'Change Reason': `${F14}: the resume dialog shows on entering Swipe Collage and is fed by the record saved at the last Home (R-034, Q-16)`,
  },
  'TC-037': {
    Precondition: `1. ${CANVAS}\n2. Edits A made (3 photos placed, background blue)\n3. Home pressed\n4. The app reopened on the Canvas\n5. Edits B made (one more photo flipped)\n6. App force-stopped\n7. App relaunched\n8. 「Do you want to continue editing?」 shown on entering Swipe Collage`,
    Action: 'Tap 「Continue」',
    'Expected Result': 'The Canvas reopens as it was when Home was pressed: edits A (same template, pages, ratio, photos and background)\nEdits B made after the app came back are not restored',
    Notes: `Ruling ${F14}: Continue restores the state saved when the app last left the foreground. Undo history is not kept. Flagged for the reviewer in update-plan.md (reading of 「有正常還原」).`,
    'Change Reason': `${F14}: Continue restores the record saved when the app last left the foreground (R-034)`,
  },
  'TC-039': {
    Precondition: '1. A Swipe Collage canvas edited (background blue)\n2. Home pressed\n3. An Edit Room photo edit started (Crop › 「Flip Horizontally」 › ✓)\n4. App force-stopped',
    Action: '1. Relaunch PhotoDirector\n2. Tap 「Cancel」 on the dialog\n3. Open the Collage room › the Swipe Collage banner\n4. Tap 「Continue」',
    'Expected Result': 'Step 1: the Edit Room\'s 「Do you want to continue editing?」 appears at launch (its own record)\nStep 3: Swipe Collage offers its own record on entry, unaffected by the Edit Room\'s Cancel\nStep 4: the Swipe Collage canvas (blue background) is restored',
    Notes: `Ruling ${F15}: Edit Room and Swipe Collage keep separate restore records; each is offered on its own entry and neither affects the other.`,
    'Change Reason': `${F15}: Edit Room and Swipe Collage keep separate restore records (R-035 reversed: not 「only the latest」)`,
  },
  'TC-040': {
    'Expected Result': 'The photo picker opens (same as the Collage picker): 「‹」, the albums 「Recents」 「Sample Photos」 「Favorites」 「Instagram」, the photo grid, and a tray reading 「Select 1 to 3 photos to continue.」 with 「(0/3)」\nNo 「Photo」 / 「Stock」 tabs',
    Notes: `Ruling ${F1}: the picker has no Stock tab by design. Tray copy follows ${F2} (limit = the canvas's empty frames). PM mock: title 「Select up to 3 photos」; the Design draws 「Please select 3 photos to continue.」.`,
    'Change Reason': `${F1}: no Photo / Stock tabs (R-036); ${F2}: tray names the empty-frame limit (R-037)`,
  },
  'TC-045': {
    Precondition: `${CANVAS} with more than 20 empty photo slots (add frames with + › Frame if needed)`,
    Action: '1. Tap 「+」 in an empty frame\n2. Select photos until the picker stops',
    'Expected Result': 'Step 1: the tray reads 「Select 1 to N photos to continue.」 with 「(0/N)」, N = the canvas\'s empty slots (more than 20)\nStep 2: exactly N photos can be selected: no cap at 20, and Android is not held to its default 6',
    Notes: `Ruling ${F2}: the import limit is the canvas's empty-frame count, not 20. Page-background photo slots count as empty slots (F-17).`,
    'Change Reason': `${F2}: the limit is the number of empty frames, no 20 cap (R-038 reversed)`,
  },
  'TC-046': {
    Precondition: `${CANVAS} with 7 to 20 empty photo slots`,
    Action: '1. Tap 「+」 in an empty frame\n2. Select 7 photos\n3. Tap the tray\'s confirm button',
    'Expected Result': '7 photos can be selected (more than the Android default 6)\nThe 7 photos fill 7 empty photo slots: frames and the template\'s page-background slots both take photos',
    Notes: `Ruling ${F17}: a template's page backgrounds are locked photo slots; a picked photo may become a page background. The tray count follows F-2 (「(7/N)」).`,
    'Change Reason': `${F17}: page backgrounds are photo slots filled by picked photos (R-037)`,
  },
  'TC-056': {
    'Expected Result': 'One horizontally scrolling bar: 「Replace」 「Horizontal Flip」 「Vertical Flip」 「Adjustments」 「Filter」 「Removal」 「AI Enhance」 「Lock」 「Delete」\nRemoval and AI Enhance carry no 「PRO」 tag or crown (Premium)',
    Notes: 'Q-20 determined in R2: Premium shows no tag, Free shows a crown on both (TC-061); the Design draws none and outranks the PM (Design first, 2026-11-13). Ruling REQ-013 (2026-11-23, PHA262026P0081 OK) 「P0081是對的」: the build\'s labels Horizontal Flip / Vertical Flip / Adjustments / AI Enhance are accepted (R-049).',
    'Change Reason': 'R-054: Q-20 determined at the R2 wrap-up (no PRO tag on Premium, Design first)',
  },
  'TC-073': {
    Action: 'Tap 「Replace」 (the first item of the frame tool bar)',
    'Expected Result': 'The Frame sheet opens with square thumbnails, each labelled with its photo count (「1 photo」, 「3 photos」 …)\nDragging a frame onto another does not change its style',
    Notes: 'Q-3 determined in R2: the frame-style switch is the frame tool bar\'s 「Replace」 (TBD-2 proposed a 「Frame」 button). Photo-count labels: PHA262026P0083 was closed (the slot layout shows the count); not changed in this draft (update-plan.md).',
    'Change Reason': 'R-066: Q-3 determined at the R2 wrap-up (the style switch is 「Replace」)',
  },
  'TC-079': {
    'Expected Result': 'The frame shows 「Frame locked」\nThe floating icons become Delete (disabled) / Duplicate / Unlock',
    Notes: `Ruling ${F6}: a locked frame cannot be deleted; Duplicate works. The locked label was not ruled and stays.`,
    'Change Reason': `${F6}: Delete is disabled on a locked frame (R-073)`,
  },
  'TC-081': {
    'Expected Result': 'The toolbar is shown\nOnly Duplicate and Unlock respond\nDelete and the others are disabled',
    Notes: `Ruling ${F6}.`,
    'Change Reason': `${F6}: a locked frame cannot be deleted from the tool bar (R-072)`,
  },
  'TC-082': {
    Action: '1. Tap the floating Duplicate\n2. Tap the floating Delete',
    'Expected Result': 'Duplicate adds a copy of the frame\nThe floating Delete is disabled: the frame stays',
    Notes: `Ruling ${F6}.`,
    'Change Reason': `${F6}: Duplicate works on a locked frame, Delete does not (R-073)`,
  },
  'TC-085': {
    'Expected Result': 'The photo shows 「Image locked」\nThe floating icons become Delete (disabled) / Duplicate / Unlock',
    Notes: `Ruling ${F6}. R2 showed Delete / Replace / Unlock on a locked image (no Duplicate): whether a locked image must offer Duplicate is asked in update-plan.md. The locked label was not ruled and stays.`,
    'Change Reason': `${F6}: Delete is disabled on a locked image (R-077)`,
  },
  'TC-087': {
    'Expected Result': 'One toolbar is shown\nOnly 「Unlock」 responds\n「Delete」 and the others are disabled',
    Notes: `Ruling ${F6}.`,
    'Change Reason': `${F6}: a locked image cannot be deleted from the tool bar (R-076)`,
  },
  'TC-088': {
    Action: '1. Tap the floating Duplicate\n2. Tap the floating Delete',
    'Expected Result': 'Duplicate adds a copy\nThe floating Delete is disabled: the photo stays in its frame',
    Notes: `Ruling ${F6}. See TC-085 for the missing floating Duplicate.`,
    'Change Reason': `${F6}: Duplicate works on a locked image, Delete does not (R-077)`,
  },
  'TC-090': {
    'Expected Result': 'The 「Background」 sheet opens with a collapse ⌄ and tabs 「Solid」 and 「Texture」\nThe sheet has no ✕ / ✓ (it closes by ⌄ or Back)\nSolid shows a colour-wheel 「Custom color」 swatch first and 32 colour swatches\nSolid shows no gradients',
    Notes: `Ruling ${F4}: Background and Layers close by ⌄ with no ✕ / ✓, by design. PM: 8 × 4 grid and a 「Custom color」 button; the Design draws rows of 7 (Q-22): count the swatches.`,
    'Change Reason': `${F4}: the Background sheet has no ✕ / ✓ (R-079)`,
  },
  'TC-091': {
    Precondition: `1. ${CANVAS}, a template whose pages have page-background photo slots\n2. Background sheet, Solid tab`,
    Action: '1. Tap several swatches\n2. Close the sheet with ⌄\n3. Open 「Layers」, unlock and delete page 1\'s background slot (the bottom row with a padlock)\n4. Look at page 1',
    'Expected Result': 'Step 1: each swatch is selected at once\nStep 1: pages covered by a page-background slot keep showing the slot\nStep 4: page 1 shows the last swatch as its background',
    Notes: `Ruling ${F17}: page backgrounds are locked photo slots; a Background swatch is hidden while the slot covers the page.`,
    'Change Reason': `${F17}: a page-background photo slot hides the Background swatch (R-080)`,
  },
  'TC-093': {
    Action: '1. Look for PRO and NEW tags\n2. Tap a PRO texture\n3. Tap ✕ on the IAP page',
    'Expected Result': 'Step 1: PRO textures carry a crown icon and NEW ones a 「NEW」 tag\nStep 2: the IAP page 「PhotoDirector Premium」 opens\nStep 2: the texture is not applied\nStep 3: back on the Texture tab with nothing applied',
    Notes: `Ruling ${F13}: on Free a tap on a PRO texture opens the IAP, by design (the PM said IAP at export).`,
    'Change Reason': `${F13}: a Free tap on a PRO texture opens the IAP (R-082 reversed)`,
  },
  'TC-098': {
    Action: 'Tap ⌄ (top right of the sheet)',
    'Expected Result': 'The sheet closes and the applied background stays',
    Notes: `Ruling ${F4} / ${F19}: Background has no ✕; ⌄ (or Back) closes it and keeps the change (Q-5 answered).`,
    'Change Reason': `${F4}, ${F19}: Background closes by ⌄ and keeps (R-086)`,
  },
  'TC-173': {
    Precondition: 'Background sheet open, Texture tab, a free texture applied',
    Action: 'Tap ⌄ (top right of the sheet)',
    'Expected Result': 'The sheet closes and the texture stays on every page',
    'Spec Ref': 'R-086, R-206',
    Notes: `Ruling ${F4}: Background has no ✓; ⌄ keeps what was applied.`,
    'Change Reason': `${F4}: Background has no ✓; the row now closes a texture with ⌄ (R-206)`,
  },
  'TC-101': {
    Action: '1. Tap 「Text」\n2. Tap the 「Add text」 box on the page\n3. Type 「Hello 2026」\n4. Tap ✓',
    'Expected Result': 'Step 1: an 「Add text」 box is added to the page and the text style sheet opens (PRESET / FONT / STYLE, ✕ / ✓)\nStep 2: the text editor opens: a bar with ✕, 「B」, 「I」, align left / centre / right and ✓ above a text field with ⓧ and the keyboard\nStep 3: 「Add text」 is a hint: the typed words replace it\nStep 4: the keyboard closes and 「Hello 2026」 is on the Canvas',
    Notes: `Ruling ${F5}: Text adds a box and opens the style sheet; a tap on the text then opens the editor. 「Add text」 as a hint was not ruled (R2: it is real text and typing appends). PM: Collage text input with 「Cancel」 / 「Done」.`,
    'Change Reason': `${F5}: Add Layer › Text adds a box and opens the style sheet; a second tap opens the editor (R-089)`,
  },
  'TC-175': {
    Action: '1. Tap the text\n2. Tap the floating Duplicate icon\n3. Tap 「Text」 on the tool bar (the style sheet opens)\n4. Tap the text again\n5. Tap ✕ in the editor\n6. Tap the floating Delete icon\n7. Repeat steps 1–6 on the text bubble',
    'Expected Result': 'Step 1: a floating Delete / Duplicate / Lock bar (the bubble also Flip) and a rotate handle\nStep 2: a copy is added\nStep 4: the editor opens with the keyboard\nStep 5: the editor closes, nothing changed\nStep 6: the copy is removed',
    Notes: `Ruling ${F5}: a placed text or bubble is edited by tapping it again with its style sheet open; no floating edit icon is needed.`,
    'Change Reason': `${F5}: editing a placed text goes through the style sheet and a second tap, not a floating edit icon (R-216)`,
  },
  'TC-105': {
    Action: '1. Look for NEW and PRO tags\n2. Tap a PRO frame\n3. Tap ✕ on the IAP page',
    'Expected Result': 'Step 1: NEW and PRO (crown) tags show on the thumbnails the CMS marks\nStep 2: the IAP page 「PhotoDirector Premium」 opens\nStep 2: the frame is not added\nStep 3: back on the Frame panel with nothing added',
    Notes: `Ruling ${F13}: on Free a tap on a PRO frame opens the IAP, by design (the PM said IAP at export).`,
    'Change Reason': `${F13}: a Free tap on a PRO frame opens the IAP (R-094 reversed)`,
  },
  'TC-108': {
    'Expected Result': 'The Layers list opens with a collapse ⌄ and no ✕ / ✓\nEach layer shows its thumbnail on a transparency grid, ⋯ on the left and ≡ on the right',
    Notes: `Ruling ${F4}: Layers closes by ⌄ (or Back) with no ✕ / ✓.`,
    'Change Reason': `${F4}: the Layers list has no ✕ / ✓ (R-095)`,
  },
  'TC-113': {
    Action: '1. Tap ⌄\n2. Open 「Layers」 and make another change\n3. Press system Back\n4. Open 「Layers」',
    'Expected Result': 'Step 1: the list closes and the change stays\nStep 3: the list closes and the change stays\nStep 4: the list shows both changes',
    'Spec Ref': 'R-086, R-095',
    Notes: `Ruling ${F4} / ${F19}: Layers closes by ⌄ or Back and keeps (Q-5 answered).`,
    'Change Reason': `${F4}, ${F19}: Layers closes by ⌄ or Back and keeps (R-086, R-095)`,
  },
  'TC-117': {
    Precondition: 'Ratio bar opened at one ratio, another ratio applied',
    'Expected Result': 'The bar closes and the canvas goes back to the ratio it had when the bar opened',
    Notes: `Ruling ${F19}: ✕ discards what the sheet changed (Q-5 answered).`,
    'Change Reason': `${F19}: Ratio ✕ discards the sheet's change (R-086, Q-5)`,
  },
  'TC-118': {
    Action: '1. Tap 「Pages」\n2. Tap page 2\'s thumbnail',
    'Expected Result': 'Step 1: Pages opens: the pages joined in one strip with only a thin line between them, a move button (↔) and ••• under each page, a 「+」 at the end of the strip, a − | + stepper, ✕ and ✓ at the bottom\nStep 1: no page is selected yet\nStep 2: page 2 is selected and the small text 「Page 2 / 3」 shows above the stepper',
    Notes: `Ruling ${F8}: 「Page n / N」 shows once a page is tapped; Pages may open with no page selected.`,
    'Change Reason': `${F8}: Pages may open with no page selected; 「Page n / N」 after a tap (R-104)`,
  },
  'TC-120': {
    'Expected Result': 'The page does not move\nThe tap selects that page (「Page n / 3」)',
    Notes: `Ruling ${F9}: a tap on ↔ selecting the page is accepted. PM: ≡; the Design draws ↔.`,
    'Change Reason': `${F9}: a tap on ↔ selects the page, accepted (R-107)`,
  },
  'TC-121': {
    'Expected Result': 'While dragging the thumbnail is enlarged and translucent and the others make room\n「Hold ≡ & drag to reorder」 shows once the dragged page reaches its new place\nOn release page 1 is last',
    Notes: `Ruling ${F9}: the reorder hint shows after the page reaches its new place. PM: ≡; the Design draws ↔ with normal / press / selected / disabled states.`,
    'Change Reason': `${F9}: the reorder hint shows after the page reaches its new place (R-106)`,
  },
  'TC-149': {
    'Expected Result': 'The IAP page 「PhotoDirector Premium」 appears before anything is saved\nNo new image in the Gallery 「PhotoDirector」 album',
    Notes: `Ruling ${F12}: no 「Paid style applied」 message is needed; the IAP itself means nothing was saved.`,
    'Change Reason': `${F12}: the PRO-content IAP needs no 「Paid style applied」 (R-128)`,
  },
  'TC-150': {
    Notes: `Removed by ruling ${F13}: on Free a PRO frame cannot be added (TC-105), so this export cannot happen.`,
    'Change Reason': `${F13}: a Free user cannot add a PRO frame, so no export with one (R-128)`,
  },
  'TC-151': {
    Notes: `Removed by ruling ${F13}: on Free a PRO texture cannot be applied (TC-093), so this export cannot happen.`,
    'Change Reason': `${F13}: a Free user cannot apply a PRO texture, so no export with one (R-128)`,
  },
  'TC-154': {
    'Expected Result': 'No IAP page at export: Removal / Enhance are gated in their rooms, not here\nThe images save',
    'Change Reason': `${F12}: the reversed 「Paid style applied」 wording removed (R-128, R-129)`,
  },
  'TC-155': {
    'Expected Result': 'Removal\'s apply charges 2 credits (balance down by 2)\nNo other step charges credits (template, photos, ✓, 「Save」)',
    Notes: `Ruling ${F20}: Removal charges 2 credits and Advanced Enhance 6 inside Swipe Collage (Q-27 answered; Enhance in TC-172). No new SKU (R-130) is seen on the Free IAP pages (TC-061, TC-149).`,
    'Change Reason': `${F20}: Removal charges 2 credits in Swipe Collage (R-130, Q-27)`,
  },
  'TC-172': {
    Action: '1. Tap 「AI Enhance」\n2. Tap 「Advanced」\n3. Read the 「Enhance」 button and the top bar\n4. Tap 「Enhance」\n5. Tap ✓',
    'Expected Result': 'Step 3: the top bar has no credit button\nStep 3: 「Enhance」 shows a price of 6 credits under 「Advanced」 (「Maximize detail and clarity with advanced AI.」)\nSteps 4–5: the balance drops by 6',
    Notes: `Ruling ${F20}: Advanced Enhance charges 6 credits in Swipe Collage, Standard is free (TC-065); the Design's 5 is older (Q-27 answered). Ruling REQ-018 (2026-11-23, PHA262026P0086 OK) 「UI已經改動了 算過」: the credit button was removed from this room (R-211).`,
    'Change Reason': `${F20}: Advanced Enhance charges 6 credits (R-211, Q-27)`,
  },
  'TC-162': {
    Precondition: 'Each Canvas sheet in turn (Background, Layers, Ratio, Sticker, Frame, Text Bubble) open with a change made in it',
    'Expected Result': 'Background and Layers close as with ⌄: the change stays\nRatio, Sticker, Frame and Text Bubble close as with ✕: what the sheet changed is undone',
    Notes: `Ruling ${F19} / ${F4}: sheet ✕ (and Back) discards on Ratio, Sticker, Text Bubble; Background and Layers ⌄ / Back keep (Q-5 answered).`,
    'Change Reason': `${F19}, ${F4}: Back discards like ✕ on Ratio / Sticker / Text Bubble and keeps on Background / Layers (R-086, R-134)`,
  },
};

// Removed rows (kept in the draft for the reviewer).
const removed = new Set(['TC-150', 'TC-151']);

// Entry UI passes (pass 12, AGENTS 2026-11-26): every control once, the main action once, every exit.
const entryRows = (start: number, section: string, reach: string, pre: string, from: string): Row[] => {
  const id = (n: number) => `TC-${String(start + n).padStart(3, '0')}`;
  const note = `UI pass of the ${from} entry (analysis pass 12); checklist = the primary rows' controls (TC-003 – TC-035, control-trace.json). Ruling ${F16}.`;
  const reason = `${F16}: the ${from} is an intended entry; its UI pass (pass 12)`;
  return [
    { ID: id(0), Section: section, Precondition: pre, Action: reach,
      'Expected Result': 'The Template Page titled 「Swipe Collage」 opens with 「‹」, its category tabs (the first selected) and the templates as a two-column waterfall, as from the Collage banner (TC-003, TC-009)',
      Priority: 'P2', 'Spec Ref': 'R-005, R-004, R-010', Notes: note, 'Change Reason': reason },
    { ID: id(1), Section: section, Precondition: `Template Page opened from the ${from}`,
      Action: '1. Tap another category tab\n2. Swipe a card thumbnail to the right\n3. Tap a card\n4. Swipe the preview left\n5. Tap 「‹」 on the Template Preview\n6. Tap the card again\n7. Tap 「Use Template」',
      'Expected Result': 'Step 1: the list switches to that category\nStep 2: the thumbnail shows the template\'s next page\nStep 3: the Template Preview opens\nStep 4: the preview moves one page\nStep 5: back on the Template Page\nStep 7: the Canvas opens with the template, empty frames showing 「+」\nNo step shows an error, freeze or empty screen',
      Priority: 'P2', 'Spec Ref': 'R-005, R-014, R-017, R-021, R-023, R-025, R-027', Notes: note, 'Change Reason': reason },
    { ID: id(2), Section: section, Precondition: `1. Signed in with a PhotoDirector Premium account\n2. Canvas opened from the ${from}`,
      Action: '1. Tap a frame\'s 「+」\n2. Pick photos for the empty slots and confirm\n3. Tap 「Background」\n4. Tap a swatch\n5. Tap ⌄\n6. Tap 「Layers」\n7. Tap ⌄\n8. Tap the round 「+」\n9. Tap outside the card\n10. Tap 「Ratio」\n11. Tap ✕\n12. Tap 「Pages」\n13. Tap ✕\n14. Tap ↶\n15. Tap ↷\n16. Tap ✓ (Export)\n17. Tap 「Save」',
      'Expected Result': 'Step 2: the photos fill the empty slots\nSteps 3–13: each sheet or card opens and closes with no error\nStep 14: the last edit is undone\nStep 15: it is redone\nStep 16: 「Save & Share」 opens with one image per page\nStep 17: the images are saved to the Gallery 「PhotoDirector」 album',
      Priority: 'P2', 'Spec Ref': 'R-005, R-031, R-036, R-079, R-087, R-095, R-099, R-103, R-030, R-119, R-120', Notes: note, 'Change Reason': reason },
    { ID: id(3), Section: section, Precondition: `Canvas opened from the ${from}, one edit made`,
      Action: `1. Tap ✕\n2. Tap 「Discard」\n3. Tap 「‹」 on the Template Preview\n4. Tap 「‹」 on the Template Page\n5. Open the Template Page from the ${from} again\n6. Press system Back`,
      'Expected Result': 'Step 1: 「Discard changes?」 appears\nStep 2: the Template Preview opens\nStep 3: the Template Page opens\nStep 4: back on the Launcher (where it was opened)\nStep 6: back on the Launcher',
      Priority: 'P2', 'Spec Ref': 'R-005, R-033, R-027, R-020, R-134', Notes: `${note} The spec draws ‹ back to the Collage room for the banner entry (R-020); from the Launcher it returns where it was opened.`, 'Change Reason': reason },
  ];
};

// New rows, each placed right after the row it extends (REQ-033).
const add: { after: string; row: Row }[] = [
  { after: 'TC-032', row: { ID: 'TC-188', Section: 'Canvas', Precondition: `${CANVAS}, at least one edit made`,
    Action: 'Tap 「‹」 (top left)', 'Expected Result': 'Same as ✕: the 「Discard changes?」 dialog with 「Discard」 and 「Keep」 appears',
    Priority: 'P2', 'Spec Ref': 'R-031, R-033',
    Notes: `Ruling ${F3} keeps the top 「‹」; the spec gives it no rule. Assumption: it leaves like ✕ (asks after an edit, leaves at once when unedited, TC-035).`,
    'Change Reason': `${F3}: the kept top 「‹」 is a control every row set must press (R-031)` } },
  ...entryRows(189, 'Entry › Launcher › Swipe Collage tile', 'Tap the 「Swipe Collage」 tile (「NEW」) in the Launcher tool grid', 'Launcher open, tool grid page 1', 'Launcher tile')
    .map((row, i, a) => ({ after: i === 0 ? 'TC-008' : a[i - 1].ID, row })),
  ...entryRows(193, 'Entry › Launcher › hero banner', 'Tap the 「Swipe Collages」 hero banner', 'Launcher open, the hero banner showing 「Swipe Collages」 (wait for or swipe the banner carousel to it)', 'Launcher hero banner')
    .map((row, i, a) => ({ after: i === 0 ? 'TC-192' : a[i - 1].ID, row })),
];

// A modified row's inherited one-line Precondition joined by 「; 」 goes one item per numbered line (formats.md).
const onePerLine = (s: string) => {
  if (s.includes('\n') || !s.includes('; ')) return s;
  return s.split('; ').map((p, i) => `${i + 1}. ${p.charAt(0).toUpperCase()}${p.slice(1)}`).join('\n');
};
const out: Row[] = rows.map(r => {
  if (removed.has(r.ID)) return { ...r, ...edits[r.ID], Change: 'removed' };
  if (edits[r.ID]) { const m = { ...r, ...edits[r.ID], Change: 'modified' }; m.Precondition = onePerLine(m.Precondition); return m; }
  return { ...r, Change: 'unchanged', 'Change Reason': '' };
});
for (const { after, row } of add) {
  const i = out.findIndex(r => r.ID === after);
  if (i < 0) throw new Error(`no row ${after}`);
  out.splice(i + 1, 0, { ...row, Change: 'new' });
}
for (const id of Object.keys(edits)) if (!rows.some(r => r.ID === id)) throw new Error(`edit for missing ${id}`);
writeTable(join(here, 'draft.csv'), DRAFT_COLUMNS, out);
const n = (c: string) => out.filter(r => r.Change === c).length;
console.log(`${out.length} rows: ${n('unchanged')} unchanged, ${n('modified')} modified, ${n('new')} new, ${n('removed')} removed`);

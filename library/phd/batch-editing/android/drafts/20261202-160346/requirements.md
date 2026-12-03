# Batch Editing — requirements (android)
Spec: UI UX flow 2.pdf (PM "Demo + Spec", Batch Edit, 26'11/E, re-exported 2026-11-09), Section 3 · 美圖 Apply to all
實測.pdf (crop Apply to all decision) and the Design Figma frames exported one PDF per frame (`Design - *.pdf`, light and
dark copies), spec set 2026-11-09.

Source tags: `[PM:<board>; <rule IDs>]`, board IDs from `specs/2026-11-09/extracted/boards.json`, rule IDs as the boards
print them (`D1-08`, `DR-05b` …); `[S3:<board>]` for Section 3 · 美圖 Apply to all 實測. The flow file is PM-owned and also
carries the UI; `[DS:<board>]` = a Design frame (`ds-*` boards, `design-text.md`). UI strings follow the Design frames,
rules the PM boards; where the two disagree on a rule the question is open and the row says which it follows. Mockups
are iPhone frames; Android differences are in "System back". The Design Figma was read from PDF exports, not through
Figma (quota ran out mid read: `figma-pending.json`, Q-12). Request ledger: REQ-001 (this table), REQ-003 (this update), REQ-004 (UI copy follows the Design), REQ-011 (v5).

**Re-read 2026-11-18 (REQ-019):** the Figma change check found the PM page unchanged and one new Design board, 225:3699 「launcher · Light · orange · rest」, with the 「Batch Edit」 shortcut in the Launcher Features grid (R-022, Q-15).

**Phase 2, 27 1M (REQ-027, 2026-12-02):** spec set 2026-12-02 = the PM Figma page 584:2617 「27 1M UI/UX optimization &
Support new features」, right half 「1/M support new features」 only (sections 594:1044 notice, 594:1047 Spec - Flow,
596:2356 Spec - UI), read through figma-pm (qa1) in one inventory call. `[PM:p2-<board>; <rule IDs>]` = a board of that set
(`specs/2026-12-02/extracted/boards/`). Phase 2 adds Filter, Text, Sticker and Background Art rooms, paid-content rules,
photo removal (delete mode) and a Discard Dialog in every feature room. The Design file has no phase-2 frames yet, so every
phase-2 row is PM-only (pass 7) and needs a 1/M build; rows changed by phase 2 say what an 11/E build shows. The left half
(「UI/UX Optimization」) is outside this request.

**Also read (REQ-011, 2026-11-11):** the PM and Design Figma pages themselves (PM page 0:1, Design page 12:2321), as the
text snapshot of spec set 2026-11-09-figma (re-read 2026-11-11). `[PMF:<board>; <rule IDs>]` = a PM Figma board
(`specs/2026-11-09-figma/extracted/figma-inventory-pm-*.json`). The PDF export 「UI UX flow 2.pdf」 is an older state
of that page: it lacks the 【NEW】 「All」 states and the width / height rule (DR-04), the Curve / HSL strip rule (D1-12)
and has DR-05g before its 2026-11-11 change (KF-005). Where the two differ, the Figma page wins.

## Scope
- R-001 [PM:overview; D0-04, D0-04b] The feature is named 「Batch Edit」 / 「Batch Edit Room」 and is reached only from the Photo Picker of the Launcher 「Edit」 button and of the Launcher 「AI Enhance」 shortcut. **1/M (REQ-027):** also the Launcher Batch edit shortcut (R-242).
- R-002 [PM:overview; D0-04] Edit Room itself offers no Batch Edit tool (its toolbar has no batch entry); the only way from Edit Room is Replace photo → Picker Batch tab (R-017).
- R-003 [PM:overview, room-default; D0-07, D0-06, DR-03, D1-11] Batch Edit offers only three tools: 「Crop & Rotate」, 「Adjustment」, 「AI Enhance」 (no Filter, no Preset). **1/M (REQ-027):** seven tools (R-244); an 11/E build keeps three.
- R-004 [PM:overview, enhance-default; D0-08, D5-01b, DR-11] Batch Edit is free: Crop & Rotate and Adjustment cost nothing and AI Enhance deducts no credits (the credit balance is unchanged after a batch enhance).
- R-005 [PM:overview; D0-05] Released on iOS and Android together in 26'11/E. — NOT TESTABLE: release planning.

## Photo Picker
- R-010 [PM:picker-single; DR-01b] The Photo Picker has a 「Single」 / 「Batch」 tab at the top; it opens on 「Single」 every time.
- R-011 [PM:picker-single; DR-13] On 「Single」, choosing one photo opens the existing single-photo Edit Room; that flow is unchanged.
- R-012 [PM:picker-single; DR-01b, D0-04b] The Launcher 「Edit」 picker and the 「AI Enhance」 shortcut picker carry the same 「Single」 / 「Batch」 tabs.
- R-013 [PM:picker-batch, pm-decisions; DR-01, D5-01b] Only the 「Batch」 tab allows several photos; at most 20 for Free and Premium users alike, with no IAP at any count (Q2 decided 10/30: no Premium lock day-1, not Meitu's IAP at the 13th photo), and the same on both platforms, so Android is not held to a lower cap.
- R-014 [PM:picker-batch; D2-01] Selected thumbnails show their selection order 1, 2, 3 …; Batch Edit Room lists the photos in that order.
- R-015 [PM:picker-batch, entry-enhance-shortcut; DR-01; DS:ds-photo-picker; ruling REQ-021] The bottom bar of the Batch tab shows the hint with the count, 「Select 1 to 20 photos to continue. (n/20)」, and 「Next」 (Design copy; PM draws 「n selected (max 20)」 and 「Done」); 「Next」 is grey with no photo selected and lights up as soon as one is selected (Q-1, Q-13 answered).
- R-019 [DS:ds-photo-picker; ruling REQ-021] On the Batch tab a tray under the bottom bar lists the selected photos in selection order, each with ✕; ✕ (or tapping the tile again) deselects that photo: the tile loses its number, the count drops and the numbers of the photos after it move up in order (Q-13 answered).
- R-233 [DS:ds-photo-picker; ruling REQ-021, REQ-023] The expand at the top of the picker (the album name with ▼) opens the album selection screen (Q-13 answered: 「上面expand」). Every tile also carries an expand icon at its bottom right; no source says what it opens (the build opens the photo in a full-size viewer, R3 / R4).
- R-016 [PM:picker-batch-one, batch-one; DR-01b] On the 「Batch」 tab, 「Next」 with only one photo selected opens the single-photo Edit Room.
- R-017 [PM:picker-batch-one, batch-one; D1-08c, DR-13] In the single-photo Edit Room, Replace photo opens the Photo Picker, where switching to 「Batch」 and choosing several photos goes to Batch Edit Room.
- R-018 [PM:picker-over-max; DR-01; ruling REQ-029] Selecting a 21st photo is blocked with the toast 「You can only select 20 photos.」 (user, 2026-12-02: the app's copy is expected; PM wrote 「Please pick at most 20 photos.」).

## Entry
- R-020 [PM:entry-edit; D1-01] From the Launcher 「Edit」 picker, Batch tab → 「Next」 lands on the Batch Edit Room main screen.
- R-021 [PM:entry-enhance-shortcut, enhance-default; DR-02] From the Launcher 「AI Enhance」 shortcut picker, Batch tab with several photos → 「Next」 lands directly on the Batch Edit Room AI Enhance page.
- R-022 [PM:entry-batch-shortcut; DS:design-launcher 225:3699] The Launcher has a Batch Edit shortcut: the Design Figma (read 2026-11-18) draws 「Batch Edit」 with its own icon in the Launcher 「Features」 grid, second row between 「AI Removal」 and 「Beautify」 (UI UX flow 2: icon still to be designed, after Meitu; Design first). The deeplink `phd://navigate/page?name=batch_edit` opens Batch Edit; where the shortcut and the deeplink land is not stated (Q-15). **1/M (REQ-027):** the shortcut opens the Picker directly on 「Batch」 (D0-04c, R-242); Q-15 now covers only the deeplink. **Ruling REQ-028 (Q-15):** the deeplink lands like the shortcut, on the Picker 「Batch」 tab (TC-152).

## Batch Edit Room
- R-030 [PM:room-default; D1-11, D1-01] The main screen looks like the current Edit Room; its bottom bar has only three buttons, in the order 「Crop & Rotate」 → 「Adjustment」 → 「AI Enhance」, each opening a room like the current feature room. **1/M (REQ-027):** seven buttons (R-244).
- R-031 [PM:room-default; D1-11; DS:ds-canvas-img-focus] Top bar: Home and Replace photo at the left; a feedback button (speech bubble with !), Save (unchanged from Edit Room) and a Setting button at the right (the feedback button is drawn by Design only: Q-21). **Ruling REQ-028 (Q-21):** the feedback button belongs in the batch room and opens the feedback page for sending feedback to CyberLink (TC-024, TC-154).
- R-032 [PM:room-default; D1-12] A thumbnail strip on the main screen; tapping a thumbnail switches the current photo.
- R-033 [PM:room-default; D1-09] Photos cannot be removed or added in Batch Edit Room (no × on thumbnails, no add button). **1/M (REQ-027):** photos are still never added, but a long press opens delete mode (R-272 – R-277).
- R-034 [PM:room-default; D1-08] Home with no edit yet goes straight to the Launcher; after an edit it opens the Discard Dialog, and 「Discard」 goes to the Launcher.
- R-035 [PM:room-default, leave-flow; D1-08, D1-08b] Replace photo with no edit yet goes straight to the Photo Picker Batch tab; after an edit it opens the Discard Dialog, and 「Discard」 goes to the Photo Picker Batch tab. Both keep the earlier selected photos selected; Discard drops every edit of this Batch Edit.
- R-036 [PM:room-default; DR-05, DR-05d] The main screen's Undo / Redo keeps one history per photo and acts only on the current photo; one visit to a room ended with ✓ is one step in each changed photo's history.
- R-037 [PM:room-default, enhance-done; DR-10b, DR-12e] On the main screen, Undo on an enhanced photo returns only that photo to its pre-Enhance state; Redo brings the Enhance result back.
- R-038 [PM:room-default; DR-10b, DR-12e] After an Enhance was undone, any other edit to that photo clears the Redo: the Enhance result cannot be brought back, but the photo can be enhanced again from the AI Enhance room (R-229).
- R-039 [PM:room-default; ruling REQ-021] The Setting button opens the same Setting page as the single-photo Edit Room (Q-3 answered); the compare button drawn on the photo works as in Edit Room: hold shows the original (Q-4 answered).

## Crop & Rotate room
- R-050 [PM:crop-default; D1-11, DR-03; DS:ds-3, ds-main-down-tool-box] The room matches the current Crop & Rotate room (Rotate, Flip, Flip Vertically, Original, Custom, Square, 2:3, 3:2, 3:4 and more ratios, angle slider, ✕ / undo / redo / ✓), with no title above the tool panel. Its top bar has ‹ at the left, the current photo's pixel size 「W x H」 with a pencil (manual pixel input, R-066) in the middle and 「All」 at the right (‹ beside ✕: Q-22). **Ruling REQ-028 (Q-22):** ‹ is the same as ✕ (TC-155).
- R-051 [PM:crop-default; DR-04] Top right: an 「Apply to all」 button (icon + 「All」, semi-transparent dark capsule). It is a one-shot button, not a checkbox; it has a normal and a disabled state (R-234).
- R-234 [DS:ds-status; PMF:pm-ui-3, pm-ui-4 DR-04 【NEW】] 「All」 (Crop & Rotate and Adjustment) is normal or disabled by the current photo: disabled on entering the room while the current photo has no change; normal once it has a change not yet applied; disabled once applied, until the current photo changes again; on switching photos, set by that photo's own unapplied changes; Undo of the Apply to all step → normal, Redo of it → disabled.
- R-236 [PMF:pm-ui-3 DR-04 【NEW】] Crop manual size (W x H ✎): with width and height linked, a size-only change keeps the ratio, so there is nothing to apply and 「All」 stays disabled; with them unlinked the ratio changes to 「Free」 (custom) and 「All」 turns normal, applying that Free ratio.
- R-052 [PM:crop-default, crop-applied; DR-04, DR-04c] Tapping 「All」 applies this room's settings from the current photo to every other photo; the screen stays in the room.
- R-053 [PM:crop-applied; DR-04] After 「All」 the toast 「Applied to x photos」 appears; x = the number of photos other than the current one.
- R-054 [PM:crop-default, crop-applied; DR-04] The thumbnail strip updates at once to show the applied result on every photo.
- R-055 [PM:crop-default; DR-04] After applying, tapping a thumbnail switches to that photo to check or fine-tune it; a fine-tune changes only that photo.
- R-056 [PM:crop-default; DR-04; S3:meitu-conclusion] Changing the source and tapping 「All」 again re-applies the current photo's latest settings to the others, overwriting their earlier crop (recomputed from each original).
- R-057 [PM:crop-default; DR-07; S3:meitu-conclusion] Apply to all carries the ratio, the rotation angle and the flips; the 「Free」 ratio can be applied too.
- R-058 [S3:meitu-conclusion] The current (source) photo keeps the box the user adjusted (size and position unchanged).
- R-059 [S3:meitu-conclusion, meitu-summary] Every other photo gets the largest box of that ratio (one side flush with its original, only the part outside the ratio cut); the box size is not synced (Meitu syncs relative size, PhD does not).
- R-060 [S3:meitu-conclusion] The largest box of each other photo is placed at the source's relative position: horizontal = left margin ÷ (width − box width), vertical = top margin ÷ (height − box height); 0 = left / top, 0.5 = centre, 1 = right / bottom.
- R-061 [S3:meitu-conclusion] Only a direction in which a photo's box has room to move takes the relative position; a direction with no room is centred, and a source direction with no room counts as 0.5 (centred). (DR-07's 「boxes default to centred」 is superseded by the 「✅ 結論」 board: ruling REQ-021, Q-5 answered.)
- R-062 [S3:meitu-conclusion] Output size is computed from each original, so the saved photos' pixel sizes differ; this is expected.
- R-063 [S3:meitu-conclusion] 「Free」 counts as a custom ratio: its ratio and relative position are applied, other photos get the largest box of that ratio.
- R-064 [S3:meitu-conclusion] 「Original」 applied to all returns each photo to its own original ratio, uncropped.
- R-065 [S3:meitu-conclusion] A photo whose ratio equals the chosen ratio keeps the whole photo (no crop).
- R-066 [S3:meitu-conclusion, meitu-cases C12] Manual pixel input accepts 238 px up to the photo's own width / height; a value beyond the range shows a toast and is not taken (Meitu: 「Width and height exceed the range」 with the range under the field; PhD copy: Q-6).
- R-067 [S3:meitu-conclusion] Apply to all after a manual pixel input applies only its ratio, not the pixel values.
- R-068 [S3:meitu-conclusion] Rotation applied to all: 90° rotation and horizontal / vertical flips apply to every photo as they are.
- R-069 [S3:meitu-conclusion] An angle fine-tune applies the same angle to every photo; each photo's box shrinks by its own size to avoid black edges, then the crop rules above apply.
- R-070 [S3:meitu-cases C1] With Apply to all not tapped, choosing 3:4 on the seascape (2730×1535) gives the largest box 1151×1535, full height, centred, on that photo only.
- R-071 [S3:meitu-cases C5] Choosing 3:2 on the escalator photo and applying to all gives every photo its own largest 3:2 box, centred.
- R-072 [S3:meitu-cases C6] Square on the seascape dragged fully left, applied to all: photos with no horizontal room stay centred.
- R-073 [S3:meitu-cases C7] Square on the 101 photo dragged fully down, applied to all: the escalator photo's box sits low (vertical position synced); the seascape has no vertical room and stays centred.
- R-074 [S3:meitu-cases C8] Square on the seascape shrunk to 865×865 at the bottom right, applied to all: the seascape keeps 865×865 at the bottom right; the escalator gets 1706×1706 flush with the bottom; the 101 gets 1576×1576 flush with the bottom; the 1:1 tea cup stays whole.
- R-075 [S3:meitu-cases C9] Square applied from the seascape leaves the 1:1 tea cup uncropped.
- R-076 [S3:meitu-cases C10] 「Free」 on the escalator dragged to 1236×611 at the top left, applied to all: every other photo gets the largest ≈2:1 box at the top left (not 72 % of its width).
- R-077 [S3:meitu-cases C11] After all photos are 3:2, 「Original」 on any photo applied to all returns all four to their original ratios.
- R-080 [PM:crop-default; D1-12] The batch thumbnail strip is shown at the bottom of the room; tapping a thumbnail switches the current photo.
- R-081 [PM:crop-default; DR-05, DR-05b] The room has one Undo / Redo with one shared history recording, in order, ① Apply to all (several photos at once) and ② a single parameter edit on one photo.
- R-082 [PM:crop-default; DR-05b] Undo / Redo steps back / forward the latest step: an Apply to all step for all photos together; a single edit only on the photo it was made on, whichever photo is current.
- R-083 [PM:crop-default; DR-05e] Switching photos does not clear the room's history.
- R-084 [PM:crop-default; DR-05h] When Undo / Redo changes a single edit of a photo that is not current, the room switches to that photo (the thumbnail strip selects it).
- R-085 [PM:crop-default; DR-05c] ✕ drops every change made to every photo since entering the room, Apply to all included. **1/M (REQ-027):** with a change made, ✕ first asks in the feature-room Discard Dialog (R-247).
- R-086 [PM:crop-default; DR-05d] ✓ returns to Batch Edit Room; the room's changes to each photo are one step in that photo's main-screen history.
- R-087 [PM:crop-applied; DR-05b; S3:meitu-conclusion] Apply to all is one step of the room history: one Undo takes it back on all photos, one Redo restores it on all (Section 3 「Undo」 rule; whether it also means the main screen: Q-9).

## Adjustment room
- R-090 [PM:adjust-default; D1-11, DR-03, DR-06; DS:design-light-adjust 「adjust」 41:923; REQ-020; ruling REQ-028] The room matches the 26'10/E Adjustment room (Light / Color / Details), without Subject Detection and without 「AI Exposure」: AI Exposure is in the single-photo Edit Room only (user, Q-18 answered: 「單張才會出現ai exposure, batch的不會出現」; PM DR-06 holds over the Design frames that draw it).
- R-230 [DS:ds-9-adjust-hsl, ds-9-adjust-curve, ds-9-adjust-hsl-collapse, ds-9-adjust-curve-collapse; PM:adjust-guideline-note] The Color tab has an HSL panel (「Hue」 / 「Saturation」 / 「Lightness」 sliders and eight colour dots: red, orange, yellow, green, cyan, blue, purple, magenta) and a Curve panel (channel buttons RGB / red / green / blue beside the tone curve), as the current Adjustment room; each panel folds down with a chevron (﹀) and opens again with ︿, and reset and compare sit on the photo.
- R-239 [DS:design-light-adjust 41:923 「top/ic_info」; REQ-020; ruling REQ-028] ⓘ at the top left of the batch Adjustment room opens the existing help for Adjustment, as in today's Adjustment room (Q-23 answered).
- R-240 [DS:design-light-adjust 「adjust」 「ic_magic_wand」; PMF:pm-flow-2 「Auto」; REQ-020] The first tool, 「Auto」, adjusts the current photo automatically; like any setting of the room, 「All」 copies it to every other photo (R-092).
- R-231 [PM:adjust-default; DR-04, DR-04c; DS:ds-9-adjust-hsl, ds-9-adjust-curve] 「All」 carries the HSL and Curve values with the rest of the set (the whole set of the room, R-092).
- R-232 [PM:adjust-guideline-note] PM asks Design for the HSL / Curve layout with the thumbnail strip (the photo gets small) and prefers the proposal 「Adjustment 縮圖列（draft）」: A. thumbnails 50→40 px, strip 62→48 px; B. the strip fades out while a finger holds a slider or a curve point and fades back on release. — NOT TESTABLE: direction only, not drawn yet (Q-17). Decided in the PM Figma (D1-12): R-237, R-238.
- R-237 [PMF:pm-ui-4 D1-12; DS:9_Adjust_curve, 9_Adjust_HSL] Opening Color › Curve or HSL fades the batch thumbnail strip out; it cannot be tapped (the panel lies over the photo); 「All」 stays shown at the top right.
- R-238 [PMF:pm-ui-4 D1-12; DS:9_Adjust_curve_collapse, 9_Adjust_HSL_collapse] Collapsing the panel (﹀), or going back to a slider tool such as Exposure, shows the strip again; to switch photos the panel is collapsed first.
- R-091 [PM:adjust-default; DR-04] Top right: the one-shot 「Apply to all」 button (icon + 「All」, semi-transparent dark capsule, as PDR), not a checkbox.
- R-092 [PM:adjust-default, adjust-applied; DR-04, DR-04c] Tapping 「All」 applies the whole set of this room's settings from the current photo to every other photo; the screen stays in the room.
- R-093 [PM:adjust-applied; DR-04] The toast 「Applied to x photos」 appears, x = the photos other than the current one.
- R-094 [PM:adjust-applied; DR-04] The thumbnail strip shows the applied result.
- R-095 [PM:adjust-default; DR-04] After applying, a thumbnail switches to that photo; a fine-tune there changes only that photo.
- R-096 [PM:adjust-default; DR-04, DR-04c] Changing the source and tapping 「All」 again replaces the others' whole set with the source's: e.g. photo 1 Exposure +20 → All → all +20; photo 3 Contrast +10; photo 1 Exposure +30 → All → every other photo equals photo 1 and photo 3 loses its Contrast +10.
- R-097 [PM:adjust-default; D1-12] The thumbnail strip is at the bottom of the room; tapping switches the current photo.
- R-098 [PM:adjust-default; DR-05, DR-05b] One shared Undo / Redo history records Apply to all steps and single parameter edits in order.
- R-099 [PM:adjust-default; DR-05b] Undo / Redo of an Apply to all step affects all photos together; of a single edit, only that photo whichever is current.
- R-100 [PM:adjust-default; DR-05e] Switching photos does not clear the history.
- R-101 [PM:adjust-default; DR-05h] Undo / Redo of a single edit on a non-current photo switches to that photo (strip selection follows).
- R-102 [PM:adjust-default; DR-05c] ✕ drops every change to every photo since entering the room, Apply to all included. **1/M (REQ-027):** with a change made, ✕ first asks in the feature-room Discard Dialog (R-247).
- R-103 [PM:adjust-default; DR-05d] ✓ returns to Batch Edit Room; the room's changes are one step in each photo's main-screen history.
- R-104 [PM:adjust-default; PMF:pm-ui-4 DR-05g, changed 2026-11-11] Undo / Redo switches to the Light / Color / Details tab of the value it undoes or redoes, as the Android single Adjustment room (was: no tab switch).
- R-105 [PM:adjust-applied; DR-05b] Apply to all is one step: Undo takes it back on all photos at once.

## AI Enhance
- R-110 [PM:enhance-default; DR-09, DR-12a, D1-11, DR-09b] Batch AI Enhance supports only Standard: no Standard / Advanced tab, no scenario / Scene Presets (General, Portrait, Scenery, Pets, Concert, Product, Anime), only one 「Enhance」 button with 「Maximize detaill and clarity with advanced AI.」 (spelling: Q-10).
- R-111 [PM:enhance-default; DR-09d] The 「Enhance」 button runs the 10/E Standard · Portrait enhancement on each photo.
- R-112 [PM:enhance-default, confirm-dialog; DR-12h, DR-12] 「Enhance」 applies to all photos of the batch and first opens the AI Enhance Confirm Dialog, every time.
- R-113 [PM:enhance-default; DR-11, D5-01b] The 「Enhance」 button shows no credit count and no credits are deducted. **Ruling REQ-028 (Q-19):** the AI Enhance page shows no credit pill either (TC-084).
- R-114 [PM:enhance-default; DR-10] Results are applied as soon as they finish; there is no per-photo ✓.
- R-115 [PM:enhance-default; D1-12] The thumbnail strip is above the 「Enhance」 button; tapping a thumbnail switches the current photo.
- R-116 [PM:enhance-done; DR-12e, DR-12h] Each visit of the AI Enhance room allows one Enhance, applied to every photo of the batch; after it the button reads 「Enhanced」 and is disabled for the rest of the visit.
- R-117 [PM:enhance-done] (removed 2026-11-09: UI UX flow 2 dropped 「Undo 退回 Enhance 的照片仍算做過，不能再 Enhance」; R-229 replaces it.) — NOT TESTABLE: no longer a rule.
- R-229 [PM:enhance-done, room-default; DR-12e, DR-10b] Leaving the AI Enhance room and entering it again allows another Enhance; it processes the current images (results already enhanced are enhanced again, an undone photo from its state now), as in the single Edit Room.
- R-118 [PM:enhance-done; DR-12b, DR-12f, DR-12g] Advanced-only rules do not apply to batch. — NOT TESTABLE: no Advanced mode in batch (checked as R-110).
- R-119 [PM:enhance-free, free-user-iap; DR-12d, D3-01, D3-02] A Free user tapping 「Enhance」 goes straight to the existing Premium IAP page; there is no trial of one photo.
- R-120 [PM:enhance-processing; D1-02] Processing uses the current loading screen with 「Creating Your AI Image」 and 「Enhancing k / N」 (k = finished, N = number of enhance requests); the mask covers the whole screen and the thumbnail strip is under it.
- R-121 [PM:enhance-processing; D1-02] While processing, the user cannot switch to Crop & Rotate / Adjustment or tap thumbnails until every photo has finished.
- R-122 [PM:enhance-processing, server-task-notes; D1-03, D1-02] Processing cannot be cancelled and nothing can be saved before it finishes.
- R-123 [PM:enhance-result, server-task-notes; D1-04; DS:ds-enhance-1-2] Partial failure shows one summary card after every photo has finished (no dialog per photo): 「X completed, Y failed」 and 「Failed photos are marked with ! on the thumbnails.」 (Design copy; the PM state board drops 「with !」); each failed thumbnail has a red ! at its top right, successful ones none; tapping a failed thumbnail switches to it. The card has a ✕ that closes it (Design).
- R-124 [PM:enhance-result; D1-04, DR-12e] The button reads 「Retry Failed (x)」, x = failed photos; Retry reruns only the failed photos, not the successful ones; the ! of a retried photo disappears; a failed photo does not count as enhanced.
- R-125 [PM:enhance-result; D1-04] After a retry the summary counts the whole batch: 15 photos 「12 completed, 3 failed」 → retry 3, 2 succeed → 「14 completed, 1 failed」 and 「Retry Failed (1)」; when all succeed the failure message and the Retry button are gone.
- R-126 [PM:enhance-network, server-task-notes; D1-05, D1-04] Losing the connection counts as failure: finished photos are kept, unfinished photos get a red !, the message is 「X completed, Y failed」 「Connection lost. Check your connection and retry.」; with both failures and a lost connection the counts merge and the second line shows the connection message.
- R-127 [PM:enhance-network, enhance-offline; D1-05] 「Retry Failed (x)」 reruns the unfinished photos; tapped while still offline it shows the toast 「No internet connection」 and does not start.
- R-128 [PM:enhance-network, server-task-notes; D1-05, D1-10] If the app is killed, Batch Edit Room is gone and finished AI Enhance results are not kept (Standard results are not saved to My AI Artwork).
- R-129 [PM:server-task-notes; D1-05] Sending the app to the background pauses processing; it continues on return.
- R-130 [PM:flow-ai-enhance; DS: Discard Dialog over the AI Enhance page; ruling REQ-018] ✕ (and Android Back) on the AI Enhance page asks 「Discard changes?」 once an edit has been made (a finished Enhance counts); with no edit it returns straight to Batch Edit Room (user ruling 2026-11-17, Q-19). **1/M (REQ-027):** copy and results as R-247 (「Changes made in this tool will be lost.」; 「Discard」 drops every parameter).

## AI Enhance Confirm Dialog
- R-135 [PM:confirm-dialog; D1-02, D1-03] Copy (as drawn, confirmed with RD): 「Enhance {xx} photos?」 / 「Processing takes a moment and cannot be canceled once started.」 / 「Cancel」 / 「Start」; {xx} = the photos to enhance.
- R-136 [PM:confirm-dialog; DR-12, DR-12h, DR-11] The dialog appears on every 「Enhance」 tap, covers all photos of the batch and shows no credits.
- R-137 [PM:confirm-dialog; DR-12] 「Cancel」 returns to the AI Enhance page with nothing processed; 「Start」 starts the batch.

## Discard Dialog
- R-140 [PM:discard-dialog; D1-08b] Copy: 「Discard changes?」 / 「Your edits to these photos will be lost.」 / 「Discard」 / 「Keep Editing」.
- R-141 [PM:discard-dialog; D1-08] The dialog appears only after an edit; with no edit, Home / Replace photo leave at once.
- R-142 [PM:discard-dialog; D1-08] 「Keep Editing」 stays in Batch Edit Room with the edits.
- R-143 [PM:discard-dialog; D1-10] Standard AI Enhance results are not saved to My AI Artwork.

## Phase 2 (27 1M) — entry and Batch Edit Room
- R-242 [PM:p2-flow-entry; D0-01, D0-04b, D0-04c] The feature keeps the name 「Batch Edit」. Entries: the Launcher 「Edit」 Picker (opens on 「Single」, can switch to 「Batch」) and the Launcher Batch edit shortcut, whose Picker opens directly on 「Batch」; 「Next」 → Batch Edit Room.
- R-243 [PM:p2-flow-entry; D0-02] Success metrics: entry ratio, save ratio and each new feature's use in batch. — NOT TESTABLE: analytics.
- R-244 [PM:p2-ui-room; D1-01] The main screen's bottom bar has seven buttons in this order: 「Crop & Rotate」 → 「Adjustment」 → 「AI Enhance」 → 「Filter」 → 「Text」 → 「Sticker」 → 「Background」 (the 11/E three unchanged, the four new ones after them).
- R-245 [PM:p2-ui-room; DR-01, DR-02] The four new tools have the Edit Room icons and contents: the same categories, paid marks and ⊕ objects.
- R-246 [PM:p2-ui-room; DR-03] Every 11/E rule holds in the new rooms: 「All」 (Apply to all) is a one-shot button that copies the current photo's setting over the other photos; each room keeps one Undo / Redo / Reset history shared by all photos; on the main screen each photo keeps its own Undo / Redo, one room visit ended with ✓ being one step. **Ruling REQ-028 (Q-27):** Reset is one step of the room history (what it clears is still open: Q-27).

## Delete photo
- R-272 [PM:p2-ui-delete; PMF:p2-del-ui; 刪除 D1-01, D1-20] A long press on any thumbnail of the strip opens delete mode: a delete button (×) at the top right of every thumbnail.
- R-273 [PM:p2-ui-delete; PMF:p2-del-ui; 刪除 D1-11, D1-19] In delete mode a small oval 「Done」 sits at the front of the strip; tapping it leaves delete mode. After 「Remove」 or 「Cancel」 the strip stays in delete mode until 「Done」 (D1-19 and the red Cancel arrows; answers Q-31).
- R-274 [PM:p2-ui-delete; 刪除 D1-09, 刪除 D1-18] × opens a dialog saying the photo will leave the batch and its edits cannot be recovered: 「Remove this photo?」 / 「This photo will be removed from this batch, and its edits can't be recovered.」 / 「Remove」 / 「Cancel」, with a checkbox 「Don't show again today」.
- R-275 [PM:p2-ui-delete; PMF:p2-del-ui; 刪除 D1-09, D1-13; ruling REQ-028] 「Remove」 takes the photo and its edits out of the batch (it is no longer saved); 「Cancel」 keeps it. When the current photo is removed, the photo to its right becomes current; when it was the last photo, the one to its left (Q-26 answered, D1-13).
- R-276 [PM:p2-ui-delete; PMF:p2-del-ui; 刪除 D1-10] 「Don't show again today」 is shared by Batch Edit Room and the feature rooms: ticked in either, the dialog does not appear in either for the rest of the day (× removes at once); the tick is cleared at 00:00 and the dialog shows again.
- R-277 [PM:p2-ui-delete; PMF:p2-del-ui; 刪除 D1-02] Every feature room's thumbnail strip has the same delete mode (× and 「Done」) and the same Delete Confirm Dialog; Crop & Rotate and AI Enhance are named explicitly (drawn on Adjustment).
- R-295 [PMF:p2-del-ui; 刪除 D1-03, D1-04] Removal is permanent (no trash) and is no Undo / Redo step, on the main screen and in a feature room: Undo / Redo never bring a removed photo back, and the Undo / Redo of other edits work as before.
- R-296 [PMF:p2-del-ui; 刪除 D1-05, D1-16, D1-17] With 2 photos left, removing one switches to the single-photo Edit Room (today's Edit Room) on the remaining photo, with the toast 「Switched to single photo editing」; that photo's confirmed (✓) edits come along. In a feature room the room is confirmed (auto ✓) before the switch.
- R-297 [PMF:p2-del-ui; 刪除 D1-08, D1-12] In a feature room, 「Discard」 drops the room's edits but never brings back photos removed in that visit.
- R-298 [PMF:p2-del-ui; 刪除 D1-14] In a feature room, removing photos alone is no edit: ✕ returns straight to Batch Edit Room with no Discard Dialog.
- R-299 [PMF:p2-del-flow; 刪除 D1-06] Home on the main screen after any edit opens the Batch Edit Discard Dialog (as R-034), also from a batch with photos removed; 「Keep Editing」 returns to the room as it was, 「Discard」 goes to the Launcher. Whether a removal alone counts as an edit here is not stated (Q-33).
- R-300 [PMF:p2-del-flow; 刪除 D2-01, D2-02, D3-01] Input (Photo Picker Batch tab, at most 20 photos) and output (Batch Save page) stay those of 26'11/E Batch Edit; deleting changes no credits (the batch shows none, R-113). — NOT TESTABLE: nothing new to observe; input and output are checked by the 11/E rows (R-012, R-151, R-153).

## Feature-room Discard Dialog
- R-247 [PM:p2-ui-room, p2-ui-delete; DR-03, 刪除 D1-07, 刪除 D1-08, 刪除 D1-15] In every feature room (Crop & Rotate, Adjustment, AI Enhance, Filter, Text, Sticker, Background Art), ✕ after an edit opens a Discard Dialog styled like Batch Edit Room's: 「Discard changes?」 / 「Changes made in this tool will be lost.」 / 「Discard」 / 「Keep Editing」. 「Discard」 drops every change of the room; 「Keep Editing」 stays in the room. With no edit ✕ returns at once.

## Filter room
- R-262 [PM:p2-ui-filter, p2-flow-filter; DR-02] The Filter room is the Edit Room Filter: strength slider, categories (Basic / Pure / Warm …) and 「Custom Filter」; bottom ✕, Reset, Undo, Redo, ✓.
- R-263 [PM:p2-ui-filter] Filter thumbnails use the CMS images, not the user's photo (ruling REQ-028, Q-24 answered: 「用CMS的」; the flow callout 「縮圖一律用第 1 張預覽」 is superseded).
- R-264 [PM:p2-ui-filter; DR-01d] Custom Filter: the source photo is picked as today; 「All」 applies the same extracted filter at the same strength; free today (no IAP, no credits).
- R-265 [PM:p2-ui-filter, p2-flow-filter; DR-04d] 「All」 applies the same filter and strength to every other photo with the toast 「Applied to N photos」; there is no object selection, and 「All」 follows the 11/E Adjustment states (R-234).

## Text room
- R-248 [PM:p2-ui-room, p2-flow-text; DR-01c] 「Text」 first opens the Text / Text bubble menu (as Edit Room); 「Text」 opens the Text Room. **Ruling REQ-028 (Q-28):** 「Text bubble」 opens the Text bubble room, which follows the Text Room 「All」 rules (TC-219).
- R-249 [PM:p2-ui-text; DR-02] The Text Room is the Edit Room's: 「Preset」 / 「Font」 / 「Style」; paid presets are marked.
- R-250 [PM:p2-ui-text; DR-04] 「All」 can be tapped only when no object is selected.
- R-251 [PM:p2-ui-text; DR-04d] With an object selected 「All」 is disabled; tapping it shows the toast 「Deselect to apply to all」.
- R-252 [PM:p2-ui-text; DR-04e] 「All」 copies the whole object layer: Text, Text Bubble and the Stickers and Photos added with ⊕.
- R-253 [PM:p2-ui-text; DR-04b] Each copied object keeps its position relative to the photo, is sized by the photo's short side, and keeps content, style, rotation and mirroring.
- R-254 [PM:p2-ui-text; DR-04f] An object that would fall outside a photo is scaled down in proportion until it fits and pushed inwards.
- R-255 [PM:p2-ui-text; DR-03] After 「All」 the toast reads 「Applied to N photos」 (N = every photo but the current one; the drawn 「Applied to 19 photos」 is a 20-photo batch) and 「All」 returns to disabled (as 11/E).
- R-256 [PM:p2-ui-text; DR-04c] The other photos' own objects are replaced as a whole set.
- R-257 [PM:p2-ui-text; DR-04c] With no object on the current photo 「All」 is disabled, so one tap cannot clear the other photos.
- R-258 [PM:p2-ui-text; DR-01c] ⊕ keeps all four of today's items: 「Add Photo」 / 「Add Text」 / 「Add Text Bubble」 / 「Add Sticker」; Add Photo is for a logo or watermark on a whole batch.
- R-259 [PM:p2-ui-text; DR-03] The Text and Sticker rooms' own Undo / Redo become one history per room shared by all photos.

## Sticker room
- R-260 [PM:p2-ui-sticker, p2-flow-sticker; DR-04, DR-04e] The Sticker Room follows the Text Room rules: disabled while an object is selected, the whole layer, relative position and short-side size, scaled down when outside, the whole set replaced.
- R-261 [PM:p2-ui-sticker; DR-02] Its content is the Edit Room Sticker panel; paid stickers are marked; 「Sticker」 opens it directly.

## Background Art room
- R-266 [PM:p2-ui-bgart; D1-05] Background Art keeps today's 「Background」 / 「Template」 tabs; Template also supports 「All」 (the template on every photo, each with its own cutout).
- R-267 [PM:p2-ui-bgart, p2-flow-bgart; D1-03] 「All」 copies only which background was chosen; every photo uses its own automatic cutout; Brush / Eraser changes are not carried over. **Ruling REQ-028 (Q-29):** a plain 「All」 shows 「Applied to N photos」 here too (TC-241).
- R-268 [PM:p2-ui-bgart, p2-notice; DR-02c, DR-02d] Stock images (Getty / iStock, Pexels) are Premium-only in batch: applying one to N photos counts N times; a Free user tapping 「All」 gets the upgrade dialog / paywall and the other photos are not changed (single editing gives Free users one a day; batch differs on purpose).
- R-269 [PM:p2-ui-bgart, p2-flow-bgart; D1-04] A photo where no subject is detected gets no background and stays as it is; its thumbnail shows a red !, and the toast reads 「N photos skipped: no subject detected」 (drawn: 「2 photos skipped: no subject detected」; RD feasibility to be confirmed).

## Paid content
- R-270 [PM:p2-ui-iap, p2-notice, p2-flow-delete; DR-02b, D5-02] Paid content (Text presets, Stickers, Filters …) is blocked when ✓ is tapped in the feature room, which opens the existing Premium IAP page (as Edit Room); 「All」 is never blocked (try before buy).
- R-271 [PM:p2-ui-iap; DR-02c] Background Art stock images are the exception: a Free user is blocked at 「All」 (R-268).

## Save
- R-150 [PM:save-saving; D5-01b; DS:ds-canvas-img-focus-8] While saving, 「Saving k / N」 and 「Please do not leave this page or quit the app.」 are shown with progress over the main screen, whose top bar is dimmed (no feedback button); the Batch Save page opens only when saving has finished.
- R-151 [PM:save-saving; D1-06] Every photo is saved as a new file; originals are not overwritten.
- R-152 [PM:save-saving; D1-06] Every input photo is saved, unedited ones included, each as a new file.
- R-153 [PM:save-saved; D1-07; DS:ds-save2; ruling REQ-028] The new Batch Save page shows a thumbnail grid under the title 「Saved N photos」 (user, Q-20 answered: the PM copy, not the Design's 「Save N photos」).
- R-154 [PM:save-saved; D1-07] 「‹」 at the top left returns to Batch Edit Room; Home at the top right goes to the Launcher.
- R-155 [PM:save-saved, leave-flow; D1-07] 「Edit Next Batch」, fixed at the bottom, opens the Photo Picker on the Batch tab with nothing selected; Back (‹) from that Picker returns to Batch Edit Room showing the edits as they were (day-1 follows the Android single Edit Room; iOS single goes to the Launcher today, batch follows Android).
- R-156 [PM:save-saved; D1-07] Thumbnails on the Batch Save page cannot be opened.
- R-157 [PM:save-saved; D1-07] No Video tab and no 「Turn it to video」 on the Batch Save page.
- R-158 [PM:save-saved; D1-07] The rating dialog counts one batch save as one save; IAP flyers and ads appear as usual.

## Tracking
- R-160 [PM:tracking; D0-02, D4-01, D1-07] Events: an enter event (name pending) when the Picker switches to Batch and enters Batch Edit Room; GenAI_Feature_Generate with from = BatchEdit and batch_size, once per photo; Photo_Result_Save per batch save; a new event per 「Edit Next Batch」 tap; names PascalCase in three parts, parameters snake_case. — NOT TESTABLE: analytics, names still pending and no event viewer on the phone.

## Android
- R-170 [Rule: Android system Back, REQ-051] Android system Back on every screen of the feature does what the screen's own back / close does (listed under "System back"); where the spec draws none, the row records what Back does (Q-11).

## Open questions
- Q-6 PhD toast copy for a manual pixel value out of range (Meitu: 「Width and height exceed the range」). (R-066)
- Q-9 Section 3 「Undo（Apply to all 後回到編輯頁按 Undo）」 says one Undo reverts the application on all photos. If 「編輯頁」 means the main screen, it conflicts with D1/DR-05d (main-screen Undo per photo). Rows: in the room all photos (R-087), on the main screen per photo (R-036). Confirm.
- Q-10 「Maximize detaill and clarity with advanced AI.」 has 「detaill」; the Crop panel shows 「Squre」 and Adjustment 「Hightlight」. Typos in the mockups or in the app strings? Rows expect correct spelling.
- Q-11 Android system Back is not specified for Batch Edit Room main (Home or Replace photo behaviour?), the rooms, the processing mask and the saving dialog. Rows record what Back does (TC-137 – TC-149; phase 2: TC-210, TC-226, TC-237, TC-239, TC-252, TC-256, TC-257, TC-258).
- Q-14 Does 「‹」 on the Batch Save page return to an editable Batch Edit Room (edits kept, Save again saves another N new files)? Spec only says it returns. (R-154)

- Q-25 The PM note 「⭐ waiting time?」 on Background Art: what shows while each photo's cutout runs after 「All」, and how long may it take? Assumption: a progress indicator, the QA wait rule holds; the row records the time. (R-267, TC-242)
- Q-27 DR-03 names one shared Reset in each room. Answered in part (REQ-028): Reset is one history step. Still open: does Reset in the Filter room clear the current photo or every photo? 「清除範圍還要再詢問」. TC-201 records it. (R-246)
- Q-30 「套 N 張算 N 次」 for stock backgrounds: counted against what (licence, usage quota), and where can a tester see it? Assumption: one use per photo; TC-246 records the app log. (R-268)
- Q-32 Free user, stock background, 「All」 blocked: does photo 1 keep the stock background it shows (single editing allows one a day)? Assumption: none; TC-247 records it. (R-268)
- Q-33 On the main screen, does removing photos alone count as an edit, so that Home opens the Discard Dialog? D1-14 says it does not in the feature rooms; the flow 703:4440 starts Home from a batch with a photo removed and other edits. Assumption: no edit, Home goes straight to the Launcher; TC-266 records it. (R-299)

## Answered questions
- Q-31 — answered by the PM Figma redraw, 2026-12-02 (REQ-030): the strip stays in delete mode after 「Remove」 and 「Cancel」 until 「Done」 (D1-19): R-273; TC-181, TC-182.
- Q-15 — answered by the user, 2026-12-02 (REQ-028): the deeplink lands like the shortcut (「和捷徑一樣」): R-022; TC-152.
- Q-18 — answered by the user, 2026-12-02 (REQ-028): no AI Exposure in batch, only in the single Edit Room (「單張才會出現ai exposure, batch的不會出現」): R-090; TC-070, TC-172 modified, TC-173 removed.
- Q-19 — answered by the user, 2026-12-02 (REQ-028): no credit pill (「不會出現credit」): R-113; TC-084.
- Q-20 — answered by the user, 2026-12-02 (REQ-028): 「Saved 12 photos」: R-153; TC-128, TC-182.
- Q-21 — answered by the user, 2026-12-02 (REQ-028): the feedback button is there and opens the feedback page: R-031; TC-024, TC-154.
- Q-22 — answered by the user, 2026-12-02 (REQ-028): ‹ is the same as ✕ (「一樣」): R-050; TC-155.
- Q-23 — answered by the user, 2026-12-02 (REQ-028): ⓘ opens the help as in today's Adjustment room: R-239; TC-175.
- Q-24 — answered by the user, 2026-12-02 (REQ-028): CMS images (「用CMS的」): R-263; TC-196.
- Q-26 — answered by the user, 2026-12-02 (REQ-028): the next photo becomes current (「換下一張」): R-275; TC-183.
- Q-28 — answered by the user, 2026-12-02 (REQ-028): the Text bubble room follows the Text Room rules (「一樣」): R-248; TC-219.
- Q-29 — answered by the user, 2026-12-02 (REQ-028): a plain 「All」 shows 「Applied to N photos」 (「會」): R-267; TC-241.
- Q-1 (「Next」 state on the picker) — answered by the user, 2026-11-18 (REQ-021): 「Next」 lights up once a photo is selected; the copy stays the Design's (REQ-004): R-015; TC-005, TC-007.
- Q-3 (Setting in the Batch Edit Room) — answered by the user, 2026-11-18 (REQ-021): the same Setting as the Edit Room: R-039; TC-025.
- Q-4 (compare on the photo) — answered by the user, 2026-11-18 (REQ-021): hold shows the original: R-039; TC-026.
- Q-5 (crop Apply to all placement) — answered by the user, 2026-11-18 (REQ-021): follow the 「✅ 結論」 board (largest box at the current photo's relative position), not DR-07's 「centred」: R-060, R-061, R-073; TC-047, TC-051, TC-052, TC-053.
- Q-13 (deselect, empty 「Next」, the tile's expand icon) — answered by the user, 2026-11-18 (REQ-021): the numbers move up in order, 「Next」 is grey with nothing selected, the expand at the top (album name ▼) opens the album selection screen (REQ-023 corrects the earlier reading as the tile icon): R-015, R-019, R-233; TC-009, TC-010, TC-150, TC-151.
- Q-12 (Design read from PDF exports, not through Figma) — answered by REQ-020, 2026-11-18: the table is based on the Figma spec set 2026-11-09-figma, read through Figma (inventory of 102 control groups, all traced in control-trace.json); the four boards the old read missed are gone from the file.
- Q-16 (when 「All」 is greyed) — answered by the PM Figma DR-04 【NEW】 list (REQ-011): R-234, R-236; TC-042, TC-153, TC-162, TC-163, TC-059, TC-062, TC-063, TC-075, TC-076, TC-164, TC-165.
- Q-17 (the strip in HSL / Curve) — answered by the PM Figma D1-12 rule: the strip hides while the panel is open (REQ-011): R-237, R-238; TC-166, TC-167, TC-168.
- Q-19 (✕ / Back on the AI Enhance page) — answered by the user, 2026-11-17 (REQ-018): with edits made it asks 「Discard changes?」, with none it goes straight back: R-130; TC-100, TC-142, TC-171.

## Added 2026-10-30 (updated 2026-11-09) — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Batch AI Enhance | TC-089 | TC-092 | TC-106 | TC-103 | TC-104 | TC-101 | n/a (no cancel by spec, R-122: TC-091) | TC-110 | TC-094 | TC-092 |
| Background Art 「All」 (cutouts) | TC-242 | TC-241 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-245 | n/a (spec silent) | n/a (spec silent) | TC-242 | TC-241 |
| Batch save | TC-122 | TC-128 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-124 | TC-123 | TC-128 |

### Error classes

| Job | Error classes |
|---|---|
| All jobs | n/a (the spec names no error classes; failure copy is checked in Job states) |

### Exit × stage

| Stage | Home / ‹ / ✕ / Cancel | Replace photo | System Back | App killed |
|---|---|---|---|---|
| Batch Edit Room, no edit | TC-113 | TC-114 | TC-138 | n/a (nothing to keep; spec silent) |
| Batch Edit Room, edited | TC-115 | TC-117 | TC-139 | TC-121 |
| Crop & Rotate room, changed | TC-067 | n/a (not on this screen) | TC-140 | n/a (spec silent) |
| Adjustment room, changed | TC-080 | n/a (not on this screen) | TC-141 | n/a (spec silent) |
| AI Enhance page | TC-100 | n/a (not on this screen) | TC-142 | TC-111 |
| AI Enhance processing | n/a (no control under the mask, R-121) | n/a (under the mask) | TC-143 | TC-111 |
| Filter room, changed | TC-205 | n/a (not on this screen) | TC-258 | n/a (spec silent) |
| Text room, changed | TC-225 | n/a (not on this screen) | TC-226 | n/a (spec silent) |
| Sticker room, changed | TC-236 | n/a (not on this screen) | TC-237 | n/a (spec silent) |
| Background Art room, changed | TC-251 | n/a (not on this screen) | TC-252 | n/a (spec silent) |
| Delete mode / Remove dialog | TC-179, TC-181 | n/a (not tested in delete mode) | TC-256, TC-257 | n/a (spec silent) |
| Saving | n/a (no control) | n/a (no control) | TC-146 | n/a (spec silent) |
| Batch Save page | TC-131 | n/a (not on this screen) | TC-147 | n/a (already saved) |

### System back

- Photo Picker → Launcher (as ‹): TC-137
- Batch Edit Room, no edit / edited: TC-138, TC-139
- Crop & Rotate / Adjustment rooms → as ✕: TC-140, TC-141
- AI Enhance page → as ✕: TC-142; processing mask: TC-143
- Confirm Dialog → as 「Cancel」: TC-144; Discard Dialog → as 「Keep Editing」: TC-145
- Saving: TC-146; Batch Save page → as ‹: TC-147
- Picker opened from 「Edit Next Batch」 → Launcher: TC-148
- Manual pixel input with keyboard → keyboard first: TC-149
- Text / Text bubble menu → closes the menu: TC-210
- Filter / Text / Sticker / Background Art rooms, changed → as ✕ (Discard Dialog): TC-258, TC-226, TC-237, TC-252
- Premium IAP page from a feature room ✓ → back to the room: TC-239
- Delete mode → as 「Done」: TC-256; Remove dialog → as 「Cancel」: TC-257
- Text edit keyboard (✎) → keyboard first: TC-220 (Done / outside)

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-111 | Enhance runs Standard · Portrait | result look compared with the single Edit Room AI Enhance Standard · Portrait on the same photo; app log after a log pull | TC-095 |
| R-124 | Retry reruns only the failed photos | count k / N on the retry loading screen, successful photos unchanged, app log | TC-103 |
| R-127 | Retry reruns only the unfinished photos; offline it does not start | k / N count on the retry loading screen, finished photos unchanged, toast | TC-108, TC-107 |
| R-128 | finished results not kept on the device after a kill | relaunch, gallery and My AI Artwork | TC-111 |
| R-143 | Standard results not saved to My AI Artwork | My AI Artwork after a batch enhance and save | TC-112 |
| R-151 | new files, originals not overwritten | Gallery / file manager: originals unchanged, new files dated now | TC-125 |
| R-152 | unedited photos saved too | Gallery count = N new files | TC-126 |
| R-158 | rating dialog counts a batch as one save | rating dialog timing over several batch saves (needs the rating trigger count from RD) | TC-136 |
| R-238 | folding the Curve / HSL panel only hides it: the curve, its point and channel, the HSL colour and its three values stay as set | the photo while folded, the panel after ︿ (pass 10b, Figma Agent comparison 2026-11-12) | TC-169, TC-170 |
| R-264 | Custom Filter is free today | credit balance and no IAP page after ✓ | TC-203 |
| R-268 | a stock background on N photos counts N times | app log after a log pull (Q-30) | TC-246 |
| R-275 | a removed photo's edits are dropped and it is not saved | Batch Save page count and the gallery files | TC-182 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Free user (Crop / Adjustment free) | TC-082 |
| R-004 | Premium user (AI Enhance without credits) | TC-093 |
| R-013 | Free user, 20 photos (no IAP at any count) | TC-156 |
| R-013 | Premium user, 20 photos | TC-011 |
| R-234 | Crop & Rotate room | TC-153, TC-162, TC-042, TC-062, TC-063 |
| R-234 | Adjustment room | TC-164, TC-075, TC-076, TC-165 |
| R-236 | width / height linked | TC-163 |
| R-236 | width / height unlinked | TC-059 |
| R-237 | Curve | TC-166 |
| R-237 | HSL | TC-168 |
| R-229 | photos already enhanced (enhanced again) | TC-157 |
| R-229 | photo whose Enhance was undone | TC-097 |
| R-231 | HSL values | TC-158 |
| R-231 | Curve values | TC-158 |
| R-119 | Free user | TC-098 |
| R-119 | Premium user | TC-092 |
| R-012 | 「Edit」 picker | TC-005 |
| R-012 | 「AI Enhance」 shortcut picker | TC-006 |
| R-247 | Crop & Rotate | TC-067, TC-253, TC-255 |
| R-247 | Adjustment | TC-080, TC-254 |
| R-247 | AI Enhance | TC-100, TC-171 |
| R-247 | Filter | TC-204, TC-205 |
| R-247 | Text | TC-224, TC-225 |
| R-247 | Sticker | TC-235, TC-236 |
| R-247 | Background Art | TC-250, TC-251 |
| R-277 | Crop & Rotate | TC-185 |
| R-277 | Adjustment | TC-186 |
| R-277 | AI Enhance | TC-187 |
| R-277 | Filter | TC-188, TC-192 |
| R-277 | Text | TC-189 |
| R-277 | Sticker | TC-190 |
| R-277 | Background Art | TC-191 |
| R-276 | ticked in Batch Edit Room | TC-193 |
| R-276 | ticked in a feature room | TC-194 |
| R-270 | Text preset | TC-227 |
| R-270 | Sticker | TC-238 |
| R-270 | Filter | TC-206 |
| R-268 | Premium user | TC-246 |
| R-268 | Free user | TC-247, TC-248 |
| R-260 | selected object | TC-230 |
| R-260 | whole layer | TC-233 |
| R-260 | relative position and short side | TC-231 |
| R-260 | scaled down when outside | TC-232 |
| R-260 | whole set replaced | TC-233 |
| R-257 | Text | TC-211 |
| R-257 | Sticker | TC-229 |
| R-266 | Background tab | TC-241 |
| R-266 | Template tab | TC-244 |

### Flow arrows walked by existing rows

Read first from the PDF's drawn flows (node = `<board>-a<n>`); since REQ-020 each also names the Figma arrow it repeats (`DS: flow arrow <node>`, spec set 2026-11-09-figma `arrows.json`).
- R-200 [PM:entry-edit flow arrow entry-edit-a1 ; DS: flow arrow 16:10599 ] Launcher 「Edit」 → Photo Picker (Single by default). Walked by: TC-001.
- R-201 [PM:entry-edit flow arrow entry-edit-a2 ; DS: flow arrow 16:10603 ] Picker Batch 「Done」 → Batch Edit Room main. Walked by: TC-018.
- R-202 [PM:entry-edit flow arrow entry-edit-a3 ; DS: flow arrow 16:10607 ] Main 「Crop & Rotate」 → Crop & Rotate room. Walked by: TC-029.
- R-203 [PM:entry-edit flow arrow entry-edit-a4 ; DS: flow arrow 16:10611 ] Picker ‹ → Launcher. Walked by: TC-016.
- R-204 [PM:entry-edit flow arrow entry-edit-a5 ; DS: flow arrow 16:10615 ] Crop & Rotate ✓ → main. Walked by: TC-068.
- R-205 [PM:flow-adjustment flow arrow flow-adjustment-a1 ; DS: flow arrow 16:11038 ] Main 「Adjustment」 → Adjustment room. Walked by: TC-069.
- R-206 [PM:flow-adjustment flow arrow flow-adjustment-a2 ; DS: flow arrow 297:3116 ] 「All」 → 「Applied to 11 photos」. Walked by: TC-071.
- R-207 [PM:flow-adjustment flow arrow flow-adjustment-a3 ; DS: flow arrow 16:11042 ] Adjustment ✓ → main. Walked by: TC-081.
- R-208 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a1 ; DS: flow arrow 16:11813 ] Main 「AI Enhance」 → AI Enhance page. Walked by: TC-083.
- R-209 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a2 ; DS: flow arrow 31:1858 ] 「Enhance」 → Confirm Dialog. Walked by: TC-086.
- R-210 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a3 ; DS: flow arrow 16:11821 ] 「Start」 → processing. Walked by: TC-089.
- R-211 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a4 ; DS: flow arrow 31:1863 ] processing → result summary. Walked by: TC-101.
- R-212 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a5 ; DS: flow arrow 16:11829 ] 「Cancel」 → AI Enhance page. Walked by: TC-087.
- R-213 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a6 ] AI Enhance ✕ → main. Walked by: TC-100.
- R-214 [PM:entry-enhance-shortcut flow arrow entry-enhance-shortcut-a1 ; DS: flow arrow 16:12859 ] Launcher 「AI Enhance」 → Picker. Walked by: TC-006.
- R-215 [PM:entry-enhance-shortcut flow arrow entry-enhance-shortcut-a2 ; DS: flow arrow 16:12863 ] Picker Batch 「Done」 → AI Enhance page. Walked by: TC-019.
- R-216 [PM:entry-enhance-shortcut flow arrow entry-enhance-shortcut-a3 ; DS: flow arrow 16:12867 ] Picker ‹ → Launcher. Walked by: TC-017.
- R-217 [PM:free-user-iap flow arrow free-user-iap-a1 ; DS: flow arrow 151:2352 ] Free user 「Enhance」 → Premium IAP. Walked by: TC-098.
- R-218 [PM:batch-one flow arrow batch-one-a1 ; DS: flow arrow 16:13109 ] Batch 「Done」 with 1 photo → single Edit Room. Walked by: TC-014.
- R-219 [PM:batch-one flow arrow batch-one-a2 ; DS: flow arrow 137:4368 ] Single Edit Room Replace photo → Picker (Batch available). Walked by: TC-020.
- R-220 [PM:save-flow flow arrow save-flow-a1 ; DS: flow arrow 16:13426 ] Save → 「Saving k / N」. Walked by: TC-122.
- R-221 [PM:save-flow flow arrow save-flow-a2 ; DS: flow arrow 16:13430 ] Saving → Batch Save page. Walked by: TC-128.
- R-222 [PM:save-flow flow arrow save-flow-a3 ; DS: flow arrow 141:2038 ] Save page ‹ → Batch Edit Room. Walked by: TC-131.
- R-223 [PM:save-flow flow arrow save-flow-a4 ; DS: flow arrow 141:2042 ] Save page Home → Launcher. Walked by: TC-132.
- R-224 [PM:save-flow flow arrow save-flow-a5 ; DS: flow arrow 141:2046 ] 「Edit Next Batch」 → Picker Batch tab, nothing selected. Walked by: TC-133.
- R-225 [PM:leave-flow flow arrow leave-flow-a1 ; DS: flow arrow 16:13746 ] Picker 「Done」 → main. Walked by: TC-018.
- R-226 [PM:leave-flow flow arrow leave-flow-a2 ; DS: flow arrow 16:13750 ; flow arrow 37:2034 ] Home / Replace photo after an edit → Discard Dialog. Walked by: TC-115, TC-117.
- R-227 [PM:leave-flow flow arrow leave-flow-a3 ; DS: flow arrow 16:13754 ] 「Discard」 from Replace photo → Picker Batch tab, photos still selected. Walked by: TC-117.
- R-228 [PM:leave-flow flow arrow leave-flow-a4 ; DS: flow arrow 16:13758 ] 「Keep Editing」 → Batch Edit Room. Walked by: TC-118.
- R-235 [PM:leave-flow flow arrow leave-flow-a5 ; DS: flow arrow 357:2620 ] Photo Picker ‹ (opened by 「Edit Next Batch」) → Batch Edit Room main with the edits (red arrow new in UI UX flow 2). Walked by: TC-134, TC-148.
- R-241 [DS: flow arrow 16:13763 ; REQ-020] AI Enhance ✓ → Batch Edit Room: ✓ returns with every photo enhanced. Walked by: TC-177.
- R-278 [PM:p2 flow arrow 595-2431 ; DS: flow arrow 595-2431 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=595-2431 ; Req: REQ-027] Text Room ✓ → Batch Edit Room. Walked by: TC-223.
- R-279 [PM:p2 flow arrow 595-2434 ; DS: flow arrow 595-2434 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=595-2434 ; Req: REQ-027] Sticker Room ✓ → Batch Edit Room. Walked by: TC-234.
- R-301 [PMF:p2-del-flow flow arrow 703-9000 ; Req: REQ-030] thumb 3 (long press) → Batch Edit Room · delete_mode. Walked by: TC-178.
- R-302 [PMF:p2-del-flow flow arrow 703-9004 ; Req: REQ-030] delete × → Delete Confirm Dialog. Walked by: TC-180.
- R-303 [PMF:p2-del-flow flow arrow 703-9008 ; Req: REQ-030] Remove → Batch Edit Room · deleted_delete_mode. Walked by: TC-182.
- R-304 [PMF:p2-del-flow flow arrow 703-9012 ; Req: REQ-030] Done → Batch Edit Room · deleted. Walked by: TC-182.
- R-305 [PMF:p2-del-flow flow arrow 703-9016 ; Req: REQ-030] Cancel → Batch Edit Room · delete_mode. Walked by: TC-181.
- R-306 [PMF:p2-del-flow flow arrow 703-9020 ; Req: REQ-030] Adjustment thumb (long press) → Adjustment · delete_mode. Walked by: TC-186.
- R-307 [PMF:p2-del-flow flow arrow 703-9024 ; Req: REQ-030] delete × (Adjustment) → Delete Confirm Dialog. Walked by: TC-261.
- R-308 [PMF:p2-del-flow flow arrow 703-9028 ; Req: REQ-030] Remove → Adjustment · deleted_delete_mode. Walked by: TC-261.
- R-309 [PMF:p2-del-flow flow arrow 703-9032 ; Req: REQ-030] Done → Adjustment · deleted. Walked by: TC-261.
- R-310 [PMF:p2-del-flow flow arrow 703-9036 ; Req: REQ-030] ✕ (room edited) → Feature room Discard Dialog. Walked by: TC-261.
- R-311 [PMF:p2-del-flow flow arrow 703-9040 ; Req: REQ-030] Cancel → Adjustment · delete_mode. Walked by: TC-261.
- R-312 [PMF:p2-del-flow flow arrow 703-9044 ; Req: REQ-030] Discard → Batch Edit Room. Walked by: TC-261.
- R-313 [PMF:p2-del-flow flow arrow 703-9048 ; Req: REQ-030] Keep Editing → Adjustment · deleted. Walked by: TC-261.
- R-314 [PMF:p2-del-flow flow arrow 703-9052 ; Req: REQ-030] delete × (2 left) → Delete Confirm Dialog. Walked by: TC-184.
- R-315 [PMF:p2-del-flow flow arrow 703-9056 ; Req: REQ-030] Remove (2 left) → single Edit Room. Walked by: TC-184.
- R-316 [PMF:p2-del-flow flow arrow 703-9060 ; Req: REQ-030] Cancel (2 left) → two_left_delete_mode. Walked by: TC-184.
- R-317 [PMF:p2-del-flow flow arrow 703-9064 ; Req: REQ-030] Home (edited) → Discard Dialog. Walked by: TC-265.
- R-318 [PMF:p2-del-flow flow arrow 703-9068 ; Req: REQ-030] Discard → Launcher. Walked by: TC-265.
- R-319 [PMF:p2-del-flow flow arrow 703-9072 ; Req: REQ-030] Keep Editing → Batch Edit Room · deleted. Walked by: TC-265.
- R-280 [PM:p2 flow arrow 606-1908 ; DS: flow arrow 606-1908 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1908 ; Req: REQ-027] Picker 「Batch」 「Next」 → Batch Edit Room (seven tools). Walked by: TC-018.
- R-281 [PM:p2 flow arrow 595-2440 ; DS: flow arrow 595-2440 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=595-2440 ; Req: REQ-027] Background Art Room ✓ → Batch Edit Room. Walked by: TC-249.
- R-282 [PM:p2 flow arrow 606-1911 ; DS: flow arrow 606-1911 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1911 ; Req: REQ-027] Main 「Text」 → Text / Text bubble menu. Walked by: TC-208.
- R-283 [PM:p2 flow arrow 606-1917 ; DS: flow arrow 606-1917 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1917 ; Req: REQ-027] Text Room: tap a text object → selected, 「All」 disabled. Walked by: TC-212.
- R-284 [PM:p2 flow arrow 606-1920 ; DS: flow arrow 606-1920 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1920 ; Req: REQ-027] Text Room 「All」 → 「Applied to N photos」. Walked by: TC-213.
- R-285 [PM:p2 flow arrow 609-1932 ; DS: flow arrow 609-1932 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=609-1932 ; Req: REQ-027] Text menu 「Text」 → Text Room. Walked by: TC-209.
- R-286 [PM:p2 flow arrow 606-1902 ; DS: flow arrow 606-1902 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1902 ; Req: REQ-027] Launcher 「Edit」 → Photo Picker on 「Single」. Walked by: TC-001.
- R-287 [PM:p2 flow arrow 606-1923 ; DS: flow arrow 606-1923 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1923 ; Req: REQ-027] Main 「Sticker」 → Sticker Room. Walked by: TC-228.
- R-288 [PM:p2 flow arrow 606-1905 ; DS: flow arrow 606-1905 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1905 ; Req: REQ-027] Picker tab 「Batch」 → Batch tab. Walked by: TC-005.
- R-289 [PM:p2 flow arrow 644-2134 ; DS: flow arrow 644-2134 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=644-2134 ; Req: REQ-027] Filter Room ✓ → Batch Edit Room. Walked by: TC-202.
- R-290 [PM:p2 flow arrow 606-1926 ; DS: flow arrow 606-1926 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1926 ; Req: REQ-027] Main 「Filter」 → Filter Room. Walked by: TC-195.
- R-291 [PM:p2 flow arrow 606-1929 ; DS: flow arrow 606-1929 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1929 ; Req: REQ-027] Filter Room 「All」 → 「Applied to N photos」. Walked by: TC-197.
- R-292 [PM:p2 flow arrow 606-1932 ; DS: flow arrow 606-1932 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1932 ; Req: REQ-027] Main 「Background」 → Background Art Room. Walked by: TC-240.
- R-293 [PM:p2 flow arrow 606-1938 ; DS: flow arrow 606-1938 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1938 ; Req: REQ-027] Background Art 「All」 → skipped photos marked !. Walked by: TC-245.
- R-294 [PM:p2 flow arrow 701-1670 ; DS: flow arrow 701-1670 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=701-1670 ; Req: REQ-027] Feature room ✓ with paid content → Premium IAP; ✓ / close returns (red line). Walked by: TC-238.

### Domain rules

| Entry | Requirements |
|---|---|
| KP-134 | R-104 |
| KP-012 | n/a (batch has no paid mode split: Free and Premium are R-004, R-013, R-119) |
| KP-014 | n/a (batch has no AI Exposure: ruling REQ-028, Q-18; R-090) |
| KP-015 | n/a (no purchase in this feature) |
| KP-016 | n/a (no free trial in batch, R-119) |
| KP-017 | n/a (batch AI Enhance deducts no credits, R-004) |
| KP-018 | n/a (no Credit Auto Pass) |
| KP-019 | R-112, R-136 (every Enhance tap opens the Confirm Dialog; one batch per Start) |
| KP-020 | n/a (the batch AI Enhance page shows no credit count and no credit pill, R-113, ruling REQ-028) |
| KP-021 | n/a (no chat) |
| KP-024 | n/a (spec: Standard batch results are not saved to My AI Artwork, R-143) |
| KP-025 | n/a (batch has no AI Exposure, R-090; batch saves go to the gallery, R-150) |
| KP-026 | n/a (no History button drawn in the batch AI Enhance room; Q-19 notes one on the Discard frame) |
| KP-027 | n/a (batch results are not artworks, R-143) |
| KP-028 | n/a (no Artwork filter) |
| KP-029 | n/a (batch Enhance runs in the foreground under a mask, R-120) |
| KP-030 | R-151, R-062 (saved files from each edited photo) |
| KP-032 | n/a (Batch Edit is not opened from Edit Room, R-002) |
| KP-033 | R-022 (the batch_edit deeplink; no style to preselect) |
| KP-034 | n/a (no Discover tip) |
| KP-035 | n/a (AI Replace) |
| KP-036 | n/a (no prompt) |
| KP-037 | n/a (AI Try-On) |
| KP-038 | n/a (AI Group Shot; batch picking is R-013, R-014, R-019) |
| KP-039 | n/a (no Agent) |
| KP-040 | R-050, R-057 (one crop state per photo; Apply to all carries ratio, rotation, flips) |
| KP-041 | R-081, R-082, R-098 (the batch rooms keep their own shared history; Design draws no reset in Crop) |
| KP-042 | n/a (no restored state) |
| KP-043 | n/a (Video Editing) |
| KP-044 | R-085, R-086, R-102, R-103 (✕ drops, ✓ keeps) |
| KP-045 | n/a (Video Editing) |
| KP-046 | n/a (Try-On / Hairstyle) |
| KP-047 | n/a (no masks) |
| KP-048 | n/a (English UI only in this table) |
| KP-049 | n/a (placeholders 「{xx}」 / 「n/20」 checked in English only) |
| KP-050 | n/a (no RTL run) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | every requirement of this table (first Android draft) |
| REQ-003 | R-013, R-015, R-019, R-022, R-031, R-038, R-050, R-090, R-116, R-123, R-130, R-150, R-153, R-155, R-229, R-230, R-231, R-232, R-233, R-234, R-235 (Design frames and UI UX flow 2) |
| REQ-004 | R-015, R-016, R-017, R-020, R-021, R-123, R-153 (Design copy over PM wording) |
| REQ-011 | R-051, R-103, R-104, R-232, R-234, R-236, R-237, R-238 (PM Figma rules the PDF lacks; spec agent v1 comparison) |
| REQ-010 | every requirement of this table (kept over main's Android v1 when the branch merged main, re-saved as v4) |
| REQ-013 | R-238 (hidden clause: folding the Curve / HSL panel keeps its values and selection; TC-169, TC-170) |
| REQ-019 | R-022 (Design Launcher board 225:3699 draws the 「Batch Edit」 shortcut; TC-022) |
| REQ-027 | R-242 – R-294 (phase 2, 27 1M: PM page 584:2617 right half; TC-178 – TC-257 new; TC-018, TC-022, TC-023, TC-028, TC-067, TC-080, TC-100, TC-140, TC-141 modified) |
| REQ-028 | R-022, R-031, R-050, R-090, R-113, R-153, R-239, R-246, R-248, R-263, R-267, R-275 (answers to Q-15, Q-18 – Q-24, Q-26 – Q-29; TC-024, TC-070, TC-084, TC-128, TC-152, TC-154, TC-155, TC-172, TC-175, TC-182, TC-183, TC-196, TC-201, TC-219, TC-241 modified, TC-173 removed) |
| REQ-029 | R-018 (21st-photo toast copy; TC-012) |
| REQ-030 | R-272, R-273, R-275, R-276, R-277 changed; R-295 – R-319 new (PM Figma delete sections 703:4440 / 703:9077; Q-31 answered, Q-33 new; TC-178, TC-180 – TC-187 modified, TC-259 – TC-266 new) |
| REQ-020 | R-090, R-116, R-230, R-239, R-240, R-241 (Figma as the base: every Figma control and flow arrow traced; TC-070, TC-157 modified, TC-172 – TC-177 new) |

### Repeated screens

Screens drawn more than once on one board (pass 10).

| Board | Screen | What differs | Rows |
|---|---|---|---|
| p2-del-flow | * | flow repeats | same: the same state drawn again where another flow starts or returns (Batch Edit Room default, deleted) |

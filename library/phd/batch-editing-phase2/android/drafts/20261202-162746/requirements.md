# Batch Editing Phase 2 — requirements (android)
Spec: the PM Figma page 584:2617 「27 1M UI/UX optimization & Support new features」 (file iWlQTjlmfykHfmlNvg9J4p), right half
「1/M support new features」 (sections 594:1044 notice, 594:1047 Spec - Flow, 596:2356 Spec - UI) and the delete sections
703:4440 Spec - Flow / 703:9077 Spec - UI (added 2026-12-02), read through figma-pm (qa1); spec set 2026-12-02.
`[PM:p2-<board>; <rule IDs>]` / `[PMF:p2-del-*]` = a board of that set (`specs/2026-12-02/extracted/boards/`).

**Own feature since 2026-12-02 (REQ-001):** split from phd/batch-editing Android v14 (its REQ-031), where phase 2 had been
merged on 2026-12-02 (REQ-027, REQ-028, REQ-030). App version 20.20.0 (Kanban: 「Batch editing: add text, filter,
backgound, sticker」, 「Batch editing UX Refinement」). Requirement IDs are kept from Batch Editing; rows are renumbered
(`drafts/20261202-162746/id-map.json`). 「Batch Editing #nnn」 names a row that stays in phd/batch-editing. The Design file
has no phase-2 frames yet, so every row is PM-only (pass 7) and needs a 1/M build.

## Scope
- R-320 [Req: REQ-001] This table covers what 1/M adds to or changes in Batch Edit (26'11/E, phd/batch-editing): the Batch edit shortcut and Picker tabs, seven tools, Filter / Text / Sticker / Background Art rooms, paid content, photo removal and the feature-room Discard Dialog. — NOT TESTABLE: scope statement.

## Scope of 11/E with a 1/M change
- R-001 [PM:overview; D0-04, D0-04b] The feature is named 「Batch Edit」 / 「Batch Edit Room」 and is reached only from the Photo Picker of the Launcher 「Edit」 button and of the Launcher 「AI Enhance」 shortcut. **1/M (REQ-027):** also the Launcher Batch edit shortcut (R-242). (11/E rule of Batch Editing, here for its 1/M change)
- R-003 [PM:overview, room-default; D0-07, D0-06, DR-03, D1-11] Batch Edit offers only three tools: 「Crop & Rotate」, 「Adjustment」, 「AI Enhance」 (no Filter, no Preset). **1/M (REQ-027):** seven tools (R-244); an 11/E build keeps three. (11/E rule of Batch Editing, here for its 1/M change)

## Entry
- R-022 [PM:entry-batch-shortcut; DS:design-launcher 225:3699] The Launcher has a Batch Edit shortcut: the Design Figma (read 2026-11-18) draws 「Batch Edit」 with its own icon in the Launcher 「Features」 grid, second row between 「AI Removal」 and 「Beautify」 (UI UX flow 2: icon still to be designed, after Meitu; Design first). The deeplink `phd://navigate/page?name=batch_edit` opens Batch Edit; where the shortcut and the deeplink land is not stated (Q-15). **1/M (REQ-027):** the shortcut opens the Picker directly on 「Batch」 (D0-04c, R-242); Q-15 now covers only the deeplink. **Ruling REQ-028 (Q-15):** the deeplink lands like the shortcut, on the Picker 「Batch」 tab (Batch Editing #152). (11/E rule of Batch Editing, here for its 1/M change)

## Batch Edit Room
- R-030 [PM:room-default; D1-11, D1-01] The main screen looks like the current Edit Room; its bottom bar has only three buttons, in the order 「Crop & Rotate」 → 「Adjustment」 → 「AI Enhance」, each opening a room like the current feature room. **1/M (REQ-027):** seven buttons (R-244). (11/E rule of Batch Editing, here for its 1/M change)
- R-033 [PM:room-default; D1-09] Photos cannot be removed or added in Batch Edit Room (no × on thumbnails, no add button). **1/M (REQ-027):** photos are still never added, but a long press opens delete mode (R-272 – R-277). (11/E rule of Batch Editing, here for its 1/M change)

## Crop & Rotate room
- R-085 [PM:crop-default; DR-05c] ✕ drops every change made to every photo since entering the room, Apply to all included. **1/M (REQ-027):** with a change made, ✕ first asks in the feature-room Discard Dialog (R-247). (11/E rule of Batch Editing, here for its 1/M change)

## Adjustment room
- R-102 [PM:adjust-default; DR-05c] ✕ drops every change to every photo since entering the room, Apply to all included. **1/M (REQ-027):** with a change made, ✕ first asks in the feature-room Discard Dialog (R-247). (11/E rule of Batch Editing, here for its 1/M change)

## AI Enhance
- R-130 [PM:flow-ai-enhance; DS: Discard Dialog over the AI Enhance page; ruling REQ-018] ✕ (and Android Back) on the AI Enhance page asks 「Discard changes?」 once an edit has been made (a finished Enhance counts); with no edit it returns straight to Batch Edit Room (user ruling 2026-11-17, Q-19). **1/M (REQ-027):** copy and results as R-247 (「Changes made in this tool will be lost.」; 「Discard」 drops every parameter). (11/E rule of Batch Editing, here for its 1/M change)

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
- R-300 [PMF:p2-del-flow; 刪除 D2-01, D2-02, D3-01] Input (Photo Picker Batch tab, at most 20 photos) and output (Batch Save page) stay those of 26'11/E Batch Edit; deleting changes no credits (the batch shows none, Batch Editing rule 113). — NOT TESTABLE: nothing new to observe; input and output are checked by the 11/E rows (Batch Editing rule 012, R-151, Batch Editing rule 153).

## Feature-room Discard Dialog
- R-247 [PM:p2-ui-room, p2-ui-delete; DR-03, 刪除 D1-07, 刪除 D1-08, 刪除 D1-15] In every feature room (Crop & Rotate, Adjustment, AI Enhance, Filter, Text, Sticker, Background Art), ✕ after an edit opens a Discard Dialog styled like Batch Edit Room's: 「Discard changes?」 / 「Changes made in this tool will be lost.」 / 「Discard」 / 「Keep Editing」. 「Discard」 drops every change of the room; 「Keep Editing」 stays in the room. With no edit ✕ returns at once.

## Filter room
- R-262 [PM:p2-ui-filter, p2-flow-filter; DR-02] The Filter room is the Edit Room Filter: strength slider, categories (Basic / Pure / Warm …) and 「Custom Filter」; bottom ✕, Reset, Undo, Redo, ✓.
- R-263 [PM:p2-ui-filter] Filter thumbnails use the CMS images, not the user's photo (ruling REQ-028, Q-24 answered: 「用CMS的」; the flow callout 「縮圖一律用第 1 張預覽」 is superseded).
- R-264 [PM:p2-ui-filter; DR-01d] Custom Filter: the source photo is picked as today; 「All」 applies the same extracted filter at the same strength; free today (no IAP, no credits).
- R-265 [PM:p2-ui-filter, p2-flow-filter; DR-04d] 「All」 applies the same filter and strength to every other photo with the toast 「Applied to N photos」; there is no object selection, and 「All」 follows the 11/E Adjustment states (R-234).

## Text room
- R-248 [PM:p2-ui-room, p2-flow-text; DR-01c] 「Text」 first opens the Text / Text bubble menu (as Edit Room); 「Text」 opens the Text Room. **Ruling REQ-028 (Q-28):** 「Text bubble」 opens the Text bubble room, which follows the Text Room 「All」 rules (TC-060).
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
- R-267 [PM:p2-ui-bgart, p2-flow-bgart; D1-03] 「All」 copies only which background was chosen; every photo uses its own automatic cutout; Brush / Eraser changes are not carried over. **Ruling REQ-028 (Q-29):** a plain 「All」 shows 「Applied to N photos」 here too (TC-082).
- R-268 [PM:p2-ui-bgart, p2-notice; DR-02c, DR-02d] Stock images (Getty / iStock, Pexels) are Premium-only in batch: applying one to N photos counts N times; a Free user tapping 「All」 gets the upgrade dialog / paywall and the other photos are not changed (single editing gives Free users one a day; batch differs on purpose).
- R-269 [PM:p2-ui-bgart, p2-flow-bgart; D1-04] A photo where no subject is detected gets no background and stays as it is; its thumbnail shows a red !, and the toast reads 「N photos skipped: no subject detected」 (drawn: 「2 photos skipped: no subject detected」; RD feasibility to be confirmed).

## Paid content
- R-270 [PM:p2-ui-iap, p2-notice, p2-flow-delete; DR-02b, D5-02] Paid content (Text presets, Stickers, Filters …) is blocked when ✓ is tapped in the feature room, which opens the existing Premium IAP page (as Edit Room); 「All」 is never blocked (try before buy).
- R-271 [PM:p2-ui-iap; DR-02c] Background Art stock images are the exception: a Free user is blocked at 「All」 (R-268).

## Flow arrows
- R-278 [PM:p2 flow arrow 595-2431 ; DS: flow arrow 595-2431 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=595-2431 ; Req: REQ-027] Text Room ✓ → Batch Edit Room. Walked by: TC-064.
- R-279 [PM:p2 flow arrow 595-2434 ; DS: flow arrow 595-2434 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=595-2434 ; Req: REQ-027] Sticker Room ✓ → Batch Edit Room. Walked by: TC-075.
- R-301 [PMF:p2-del-flow flow arrow 703-9000 ; Req: REQ-030] thumb 3 (long press) → Batch Edit Room · delete_mode. Walked by: TC-005.
- R-302 [PMF:p2-del-flow flow arrow 703-9004 ; Req: REQ-030] delete × → Delete Confirm Dialog. Walked by: TC-007.
- R-303 [PMF:p2-del-flow flow arrow 703-9008 ; Req: REQ-030] Remove → Batch Edit Room · deleted_delete_mode. Walked by: TC-009.
- R-304 [PMF:p2-del-flow flow arrow 703-9012 ; Req: REQ-030] Done → Batch Edit Room · deleted. Walked by: TC-009.
- R-305 [PMF:p2-del-flow flow arrow 703-9016 ; Req: REQ-030] Cancel → Batch Edit Room · delete_mode. Walked by: TC-008.
- R-306 [PMF:p2-del-flow flow arrow 703-9020 ; Req: REQ-030] Adjustment thumb (long press) → Adjustment · delete_mode. Walked by: TC-015.
- R-307 [PMF:p2-del-flow flow arrow 703-9024 ; Req: REQ-030] delete × (Adjustment) → Delete Confirm Dialog. Walked by: TC-016.
- R-308 [PMF:p2-del-flow flow arrow 703-9028 ; Req: REQ-030] Remove → Adjustment · deleted_delete_mode. Walked by: TC-016.
- R-309 [PMF:p2-del-flow flow arrow 703-9032 ; Req: REQ-030] Done → Adjustment · deleted. Walked by: TC-016.
- R-310 [PMF:p2-del-flow flow arrow 703-9036 ; Req: REQ-030] ✕ (room edited) → Feature room Discard Dialog. Walked by: TC-016.
- R-311 [PMF:p2-del-flow flow arrow 703-9040 ; Req: REQ-030] Cancel → Adjustment · delete_mode. Walked by: TC-016.
- R-312 [PMF:p2-del-flow flow arrow 703-9044 ; Req: REQ-030] Discard → Batch Edit Room. Walked by: TC-016.
- R-313 [PMF:p2-del-flow flow arrow 703-9048 ; Req: REQ-030] Keep Editing → Adjustment · deleted. Walked by: TC-016.
- R-314 [PMF:p2-del-flow flow arrow 703-9052 ; Req: REQ-030] delete × (2 left) → Delete Confirm Dialog. Walked by: TC-013.
- R-315 [PMF:p2-del-flow flow arrow 703-9056 ; Req: REQ-030] Remove (2 left) → single Edit Room. Walked by: TC-013.
- R-316 [PMF:p2-del-flow flow arrow 703-9060 ; Req: REQ-030] Cancel (2 left) → two_left_delete_mode. Walked by: TC-013.
- R-317 [PMF:p2-del-flow flow arrow 703-9064 ; Req: REQ-030] Home (edited) → Discard Dialog. Walked by: TC-094.
- R-318 [PMF:p2-del-flow flow arrow 703-9068 ; Req: REQ-030] Discard → Launcher. Walked by: TC-094.
- R-319 [PMF:p2-del-flow flow arrow 703-9072 ; Req: REQ-030] Keep Editing → Batch Edit Room · deleted. Walked by: TC-094.
- R-280 [PM:p2 flow arrow 606-1908 ; DS: flow arrow 606-1908 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1908 ; Req: REQ-027] Picker 「Batch」 「Next」 → Batch Edit Room (seven tools). Walked by: TC-001.
- R-281 [PM:p2 flow arrow 595-2440 ; DS: flow arrow 595-2440 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=595-2440 ; Req: REQ-027] Background Art Room ✓ → Batch Edit Room. Walked by: TC-090.
- R-282 [PM:p2 flow arrow 606-1911 ; DS: flow arrow 606-1911 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1911 ; Req: REQ-027] Main 「Text」 → Text / Text bubble menu. Walked by: TC-049.
- R-283 [PM:p2 flow arrow 606-1917 ; DS: flow arrow 606-1917 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1917 ; Req: REQ-027] Text Room: tap a text object → selected, 「All」 disabled. Walked by: TC-053.
- R-284 [PM:p2 flow arrow 606-1920 ; DS: flow arrow 606-1920 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1920 ; Req: REQ-027] Text Room 「All」 → 「Applied to N photos」. Walked by: TC-054.
- R-285 [PM:p2 flow arrow 609-1932 ; DS: flow arrow 609-1932 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=609-1932 ; Req: REQ-027] Text menu 「Text」 → Text Room. Walked by: TC-050.
- R-286 [PM:p2 flow arrow 606-1902 ; DS: flow arrow 606-1902 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1902 ; Req: REQ-027] Launcher 「Edit」 → Photo Picker on 「Single」. Walked by: TC-100.
- R-287 [PM:p2 flow arrow 606-1923 ; DS: flow arrow 606-1923 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1923 ; Req: REQ-027] Main 「Sticker」 → Sticker Room. Walked by: TC-069.
- R-288 [PM:p2 flow arrow 606-1905 ; DS: flow arrow 606-1905 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1905 ; Req: REQ-027] Picker tab 「Batch」 → Batch tab. Walked by: TC-100.
- R-289 [PM:p2 flow arrow 644-2134 ; DS: flow arrow 644-2134 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=644-2134 ; Req: REQ-027] Filter Room ✓ → Batch Edit Room. Walked by: TC-042.
- R-290 [PM:p2 flow arrow 606-1926 ; DS: flow arrow 606-1926 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1926 ; Req: REQ-027] Main 「Filter」 → Filter Room. Walked by: TC-035.
- R-291 [PM:p2 flow arrow 606-1929 ; DS: flow arrow 606-1929 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1929 ; Req: REQ-027] Filter Room 「All」 → 「Applied to N photos」. Walked by: TC-037.
- R-292 [PM:p2 flow arrow 606-1932 ; DS: flow arrow 606-1932 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1932 ; Req: REQ-027] Main 「Background」 → Background Art Room. Walked by: TC-081.
- R-293 [PM:p2 flow arrow 606-1938 ; DS: flow arrow 606-1938 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1938 ; Req: REQ-027] Background Art 「All」 → skipped photos marked !. Walked by: TC-086.
- R-294 [PM:p2 flow arrow 701-1670 ; DS: flow arrow 701-1670 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=701-1670 ; Req: REQ-027] Feature room ✓ with paid content → Premium IAP; ✓ / close returns (red line). Walked by: TC-079.

## Batch Editing 11/E rules these rows rely on
Context from phd/batch-editing (tested there); listed because a row or a board trace here names them.
- R-020 [PM:entry-edit; D1-01] From the Launcher 「Edit」 picker, Batch tab → 「Next」 lands on the Batch Edit Room main screen.
- R-034 [PM:room-default; D1-08] Home with no edit yet goes straight to the Launcher; after an edit it opens the Discard Dialog, and 「Discard」 goes to the Launcher.
- R-050 [PM:crop-default; D1-11, DR-03; DS:ds-3, ds-main-down-tool-box] The room matches the current Crop & Rotate room (Rotate, Flip, Flip Vertically, Original, Custom, Square, 2:3, 3:2, 3:4 and more ratios, angle slider, ✕ / undo / redo / ✓), with no title above the tool panel. Its top bar has ‹ at the left, the current photo's pixel size 「W x H」 with a pencil (manual pixel input, Batch Editing rule 066) in the middle and 「All」 at the right (‹ beside ✕: Q-22). **Ruling REQ-028 (Q-22):** ‹ is the same as ✕ (TC-028).
- R-234 [DS:ds-status; PMF:pm-ui-3, pm-ui-4 DR-04 【NEW】] 「All」 (Crop & Rotate and Adjustment) is normal or disabled by the current photo: disabled on entering the room while the current photo has no change; normal once it has a change not yet applied; disabled once applied, until the current photo changes again; on switching photos, set by that photo's own unapplied changes; Undo of the Apply to all step → normal, Redo of it → disabled.
- R-114 [PM:enhance-default; DR-10] Results are applied as soon as they finish; there is no per-photo ✓.
- R-140 [PM:discard-dialog; D1-08b] Copy: 「Discard changes?」 / 「Your edits to these photos will be lost.」 / 「Discard」 / 「Keep Editing」. — NOT TESTABLE here: tested in phd/batch-editing.
- R-151 [PM:save-saving; D1-06] Every photo is saved as a new file; originals are not overwritten.
- R-152 [PM:save-saving; D1-06] Every input photo is saved, unedited ones included, each as a new file.
- R-170 [Rule: Android system Back, REQ-051] Android system Back on every screen of the feature does what the screen's own back / close does (listed under "System back"); where the spec draws none, the row records what Back does (Q-11).
- R-201 [PM:entry-edit flow arrow entry-edit-a2 ; DS: flow arrow 16:10603 ] Picker Batch 「Done」 → Batch Edit Room main. Walked by: TC-001.
- R-213 [PM:flow-ai-enhance flow arrow flow-ai-enhance-a6 ] AI Enhance ✕ → main. Walked by: TC-034.
- R-225 [PM:leave-flow flow arrow leave-flow-a1 ; DS: flow arrow 16:13746 ] Picker 「Done」 → main. Walked by: TC-001.

## Open questions
- Q-11 Android system Back is not specified for Batch Edit Room main (Home or Replace photo behaviour?), the rooms, the processing mask and the saving dialog. Rows record what Back does (Batch Editing #137 – Batch Editing #149; phase 2: TC-051, TC-067, TC-078, TC-080, TC-093, TC-098, TC-099, TC-046).
- Q-25 The PM note 「⭐ waiting time?」 on Background Art: what shows while each photo's cutout runs after 「All」, and how long may it take? Assumption: a progress indicator, the QA wait rule holds; the row records the time. (R-267, TC-083)
- Q-27 DR-03 names one shared Reset in each room. Answered in part (REQ-028): Reset is one history step. Still open: does Reset in the Filter room clear the current photo or every photo? 「清除範圍還要再詢問」. TC-041 records it. (R-246)
- Q-30 「套 N 張算 N 次」 for stock backgrounds: counted against what (licence, usage quota), and where can a tester see it? Assumption: one use per photo; TC-087 records the app log. (R-268)
- Q-32 Free user, stock background, 「All」 blocked: does photo 1 keep the stock background it shows (single editing allows one a day)? Assumption: none; TC-088 records it. (R-268)
- Q-33 On the main screen, does removing photos alone count as an edit, so that Home opens the Discard Dialog? D1-14 says it does not in the feature rooms; the flow 703:4440 starts Home from a batch with a photo removed and other edits. Assumption: no edit, Home goes straight to the Launcher; TC-095 records it. (R-299)

## Answered questions
- Q-31 — answered by the PM Figma redraw, 2026-12-02 (REQ-030): the strip stays in delete mode after 「Remove」 and 「Cancel」 until 「Done」 (D1-19): R-273; TC-008, TC-009.
- Q-24 — answered by the user, 2026-12-02 (REQ-028): CMS images (「用CMS的」): R-263; TC-036.
- Q-26 — answered by the user, 2026-12-02 (REQ-028): the next photo becomes current (「換下一張」): R-275; TC-011.
- Q-28 — answered by the user, 2026-12-02 (REQ-028): the Text bubble room follows the Text Room rules (「一樣」): R-248; TC-060.
- Q-29 — answered by the user, 2026-12-02 (REQ-028): a plain 「All」 shows 「Applied to N photos」 (「會」): R-267; TC-082.

## Coverage passes and standing inputs
### Job states

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Background Art 「All」 (cutouts) | TC-083 | TC-082 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-086 | n/a (spec silent) | n/a (spec silent) | TC-083 | TC-082 |

### Error classes

| Job | Error classes |
|---|---|
| All jobs | n/a (the spec names no error classes; failure copy is checked in Job states) |

### Exit × stage

| Stage | Home / ‹ / ✕ / Cancel | Replace photo | System Back | App killed |
|---|---|---|---|---|
| Crop & Rotate room, changed | TC-029 | n/a (not on this screen) | TC-096 | n/a (spec silent) |
| Adjustment room, changed | TC-032 | n/a (not on this screen) | TC-097 | n/a (spec silent) |
| AI Enhance page | TC-034 | n/a (not on this screen) | Batch Editing #142 | Batch Editing #111 |
| Filter room, changed | TC-045 | n/a (not on this screen) | TC-046 | n/a (spec silent) |
| Text room, changed | TC-066 | n/a (not on this screen) | TC-067 | n/a (spec silent) |
| Sticker room, changed | TC-077 | n/a (not on this screen) | TC-078 | n/a (spec silent) |
| Background Art room, changed | TC-092 | n/a (not on this screen) | TC-093 | n/a (spec silent) |
| Delete mode / Remove dialog | TC-006, TC-008 | n/a (not tested in delete mode) | TC-098, TC-099 | n/a (spec silent) |

### System back

- Crop & Rotate / Adjustment rooms → as ✕: TC-096, TC-097
- Text / Text bubble menu → closes the menu: TC-051
- Filter / Text / Sticker / Background Art rooms, changed → as ✕ (Discard Dialog): TC-046, TC-067, TC-078, TC-093
- Premium IAP page from a feature room ✓ → back to the room: TC-080
- Delete mode → as 「Done」: TC-098; Remove dialog → as 「Cancel」: TC-099
- Text edit keyboard (✎) → keyboard first: TC-061 (Done / outside)

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-264 | Custom Filter is free today | credit balance and no IAP page after ✓ | TC-043 |
| R-268 | a stock background on N photos counts N times | app log after a log pull (Q-30) | TC-087 |
| R-275 | a removed photo's edits are dropped and it is not saved | Batch Save page count and the gallery files | TC-009 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-247 | Crop & Rotate | TC-029, TC-031, TC-030 |
| R-247 | Adjustment | TC-032, TC-033 |
| R-247 | AI Enhance | TC-034, Batch Editing #171 |
| R-247 | Filter | TC-044, TC-045 |
| R-247 | Text | TC-065, TC-066 |
| R-247 | Sticker | TC-076, TC-077 |
| R-247 | Background Art | TC-091, TC-092 |
| R-277 | Crop & Rotate | TC-014 |
| R-277 | Adjustment | TC-015 |
| R-277 | AI Enhance | TC-019 |
| R-277 | Filter | TC-020, TC-024 |
| R-277 | Text | TC-021 |
| R-277 | Sticker | TC-022 |
| R-277 | Background Art | TC-023 |
| R-276 | ticked in Batch Edit Room | TC-025 |
| R-276 | ticked in a feature room | TC-026 |
| R-270 | Text preset | TC-068 |
| R-270 | Sticker | TC-079 |
| R-270 | Filter | TC-047 |
| R-268 | Premium user | TC-087 |
| R-268 | Free user | TC-088, TC-089 |
| R-260 | selected object | TC-071 |
| R-260 | whole layer | TC-074 |
| R-260 | relative position and short side | TC-072 |
| R-260 | scaled down when outside | TC-073 |
| R-260 | whole set replaced | TC-074 |
| R-257 | Text | TC-052 |
| R-257 | Sticker | TC-070 |
| R-266 | Background tab | TC-082 |
| R-266 | Template tab | TC-085 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-134 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-012 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-014 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-015 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-016 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-017 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-018 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-019 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-020 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-021 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-024 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-025 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-026 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-027 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-028 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-029 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-030 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-032 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-033 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-034 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-035 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-036 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-037 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-038 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-039 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-040 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-041 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-042 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-043 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-044 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-045 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-046 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-047 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-048 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-049 | n/a (11/E domain rule, covered in phd/batch-editing) |
| KP-050 | n/a (11/E domain rule, covered in phd/batch-editing) |

### Request ledger coverage

| Request | Requirements |
|---|---|
| REQ-001 | R-320 (this table: phase 2 split from phd/batch-editing v14) |
| REQ-027 | R-242 – R-294 (phase 2, 27 1M: PM page 584:2617 right half; TC-005 – TC-099 new; TC-001, TC-002, TC-003, TC-004, TC-029, TC-032, TC-034, TC-096, TC-097 modified) |
| REQ-030 | R-272, R-273, R-275, R-276, R-277 changed; R-295 – R-319 new (PM Figma delete sections 703:4440 / 703:9077; Q-31 answered, Q-33 new; TC-005, TC-007 – TC-019 modified, TC-012 – TC-095 new) |
| REQ-028 (Batch Editing) | R-246, R-248, R-263, R-267, R-275 (phase-2 answers to Q-24, Q-26 – Q-29) |

### Repeated screens

Screens drawn more than once on one board (pass 10).

| Board | Screen | What differs | Rows |
|---|---|---|---|
| p2-del-flow | * | flow repeats | same: the same state drawn again where another flow starts or returns (Batch Edit Room default, deleted) |

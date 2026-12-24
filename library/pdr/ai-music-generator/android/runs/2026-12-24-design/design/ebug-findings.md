# Design check bugs — 2026-12-24-design

Build 17.1.0 (2612232) · pdr/ai-music-generator · android. Drafted through spec-agent-v2 references/ebugs.md: [UI], owner RD (PM when the spec's own text must change), never [UX].

## 1. AI Music Generator — visual (minor)

- Screen: AI Music Generator (AI Music Generator), Figma 2907:21011 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2907-21011
- Reached by: TC-011 — Precondition: AI Music Generator page open from the AI Magic tab with an empty form; Action: 1. Tap the text box
2. Type 「Warm piano」
3. Close the keyboard with the keyboard’s hide key
4. Tap the text box and tap an empty area of the page
- Figma: 
- App: 
- Verdict: The credit pill outline is one flat green (#1EF5B5); Figma draws a gradient from green to light blue. The AI Magic page of the app does show a gradient. / The credit pill has a solid green outline (#1EF5B5); the Design draws a green to light blue gradient (#1EF5B5 to #6DC2FF). The pill on the home page has the gradient. (user 2026-12-24)
- Image: screenshots/design/2907-21011-sheet.png (Figma left, app right)
- Finding id: 2907:21011 visual:1
- Same problem on 14 screens (one eBug; list every screen in the Repro steps or Note): AI Music Generator 2907:21011 (visual:1, image screenshots/design/2907-21011-sheet.png); AI Music Generator 2885:55441 (visual:1, image screenshots/design/2885-55441-sheet.png); AI Music Generator 2897:14458 (visual:1, image screenshots/design/2897-14458-sheet.png); AI Music Generator 2907:21315 (visual:1, image screenshots/design/2907-21315-sheet.png); AI Music Generator 2907:22152 (visual:1, image screenshots/design/2907-22152-sheet.png); AI Music Generator 2907:22385 (visual:1, image screenshots/design/2907-22385-sheet.png); AI Music Generator 2907:22598 (visual:1, image screenshots/design/2907-22598-sheet.png); AI Music Generator 2907:21520 (visual:1, image screenshots/design/2907-21520-sheet.png); AI Music Generator 2907:21924 (visual:1, image screenshots/design/2907-21924-sheet.png); AI Music Generator 2907:22842 (visual:1, image screenshots/design/2907-22842-sheet.png); AI Music Generator 2899:15649 (visual:1, image screenshots/design/2899-15649-sheet.png); AI Music Generator 2979:52282 (visual:2, image screenshots/design/2979-52282-sheet.png); AI Music Generator 2985:54723 (visual:2, image screenshots/design/2985-54723-sheet.png); AI Music Generator 3007:20054 (visual:1, image screenshots/design/3007-20054-sheet.png)

## 2. AI Music Generator — visual (minor)

- Screen: AI Music Generator (AI Music Generator), Figma 2907:21011 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2907-21011
- Reached by: TC-011 — Precondition: AI Music Generator page open from the AI Magic tab with an empty form; Action: 1. Tap the text box
2. Type 「Warm piano」
3. Close the keyboard with the keyboard’s hide key
4. Tap the text box and tap an empty area of the page
- Figma: 
- App: 
- Verdict: With 「Vocal」 off, the knob is grey (#9D9EA1) and a little smaller; Figma draws it white. It reads as disabled although it can be switched on. / With 「Vocal」 off, the switch knob is grey (#9D9EA1); the Design draws it white (#FFFFFF), so the app switch looks disabled. (user 2026-12-24)
- Image: screenshots/design/2907-21011-sheet.png (Figma left, app right)
- Finding id: 2907:21011 visual:2
- Same problem on 8 screens (one eBug; list every screen in the Repro steps or Note): AI Music Generator 2907:21011 (visual:2, image screenshots/design/2907-21011-sheet.png); AI Music Generator 2885:55441 (visual:2, image screenshots/design/2885-55441-sheet.png); AI Music Generator 2897:14458 (visual:2, image screenshots/design/2897-14458-sheet.png); AI Music Generator 2907:21315 (visual:2, image screenshots/design/2907-21315-sheet.png); AI Music Generator 2907:21520 (visual:2, image screenshots/design/2907-21520-sheet.png); AI Music Generator 2907:21924 (visual:2, image screenshots/design/2907-21924-sheet.png); AI Music Generator 2979:52282 (visual:1, image screenshots/design/2979-52282-sheet.png); AI Music Generator 2985:54723 (visual:1, image screenshots/design/2985-54723-sheet.png)

## 3. AI Music Generator — visual (minor)

- Screen: AI Music Generator (AI Music Generator), Figma 2907:22385 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2907-22385
- Reached by: TC-015 — Precondition: 1. AI Music Generator page open from the AI Magic tab
2. A description of about 285 characters typed, longer than the box; Action: 1. Look at the text box
2. Tap the expand icon
3. Edit the text in the larger view
4. Close the larger view
- Figma: 
- App: 
- Verdict: The menu fill has square corners that stick out over the rounded outline; in Figma the fill follows the rounded corners. / The menu rows have square corners that stick out past the rounded outline, so the corners look broken; the Design clips them to the rounded shape. (user 2026-12-24)
- Image: screenshots/design/2907-22385-sheet.png (Figma left, app right)
- Finding id: 2907:22385 visual:8
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): AI Music Generator 2907:22385 (visual:8, image screenshots/design/2907-22385-sheet.png); AI Music Generator 2907:22598 (visual:8, image screenshots/design/2907-22598-sheet.png)

## 4. AI Music Generator — visual (minor)

- Screen: AI Music Generator (main flow), Figma 2899:15649 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2899-15649
- Reached by: TC-049 — Precondition: 1. AI Music Generator page open from the AI Magic tab with an empty form
2. Description 「A short instrumental acoustic guitar piece, warm and relaxing.」 typed
3. 「Vocal」 off, length 01:30, 2 songs
4. Enough credits on the account for the songs of this row; Action: 1. Read the balance on the credit pill
2. Tap 「Generate Song」
3. Watch the dialog until the percentage changes
4. Tap 「Go to My AI Music」
- Figma: 
- App: 
- Verdict: The page behind the dialog is dimmed much more than in Figma (about 88 % black against 70 %), so it is almost unreadable. / The page behind the dialog is almost black (about 88% dark; Design 70%), so it can hardly be read. The strip at the top of the screen is dimmed less, which leaves a visible edge. (user 2026-12-24)
- Image: screenshots/design/2899-15649-sheet.png (Figma left, app right)
- Finding id: 2899:15649 visual:2
- Same problem on 4 screens (one eBug; list every screen in the Repro steps or Note): AI Music Generator 2899:15649 (visual:2, image screenshots/design/2899-15649-sheet.png); Recent Task 2914:27666 (visual:2, image screenshots/design/2914-27666-sheet.png); Recent Task 2914:60030 (visual:2, image screenshots/design/2914-60030-sheet.png); AI Music Generator 2995:61024 (visual:1, image screenshots/design/2995-61024-sheet.png)

## 5. Recent Task — missing (major)

- Screen: Recent Task (main flow), Figma 2900:16692 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2900-16692
- Reached by: TC-049 — Precondition: 1. AI Music Generator page open from the AI Magic tab with an empty form
2. Description 「A short instrumental acoustic guitar piece, warm and relaxing.」 typed
3. 「Vocal」 off, length 01:30, 2 songs
4. Enough credits on the account for the songs of this row; Action: 1. Read the balance on the credit pill
2. Tap 「Generate Song」
3. Watch the dialog until the percentage changes
4. Tap 「Go to My AI Music」
- Figma: 「Manage」
- App: 
- Verdict: Design shows 「Manage」 while the only task is generating; the app removes the button until a task has finished. / While the only task is generating the app removes 「Manage」; Figma keeps it, in blue. It is there when finished tasks are also listed. (user 2026-12-24)
- Image: screenshots/design/2900-16692-sheet.png (Figma left, app right)
- Finding id: 2900:16692 missing:I2909:14241;12810:7482

## 6. Recent Task — visual (minor)

- Screen: Recent Task (main flow), Figma 2900:16692 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2900-16692
- Reached by: TC-049 — Precondition: 1. AI Music Generator page open from the AI Magic tab with an empty form
2. Description 「A short instrumental acoustic guitar piece, warm and relaxing.」 typed
3. 「Vocal」 off, length 01:30, 2 songs
4. Enough credits on the account for the songs of this row; Action: 1. Read the balance on the credit pill
2. Tap 「Generate Song」
3. Watch the dialog until the percentage changes
4. Tap 「Go to My AI Music」
- Figma: 
- App: 
- Verdict: 「- Generating...」 is drawn Medium like the date; Design keeps the date Semibold and the status Regular. / Figma sets the date in Semibold and 「- Generating...」 in Regular; the app draws the whole line in Medium, so the date no longer stands out from the status. (user 2026-12-24)
- Image: screenshots/design/2900-16692-sheet.png (Figma left, app right)
- Finding id: 2900:16692 visual:1
- Same problem on 6 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2900:16692 (visual:1, image screenshots/design/2900-16692-sheet.png); Recent Task 2971:8176 (visual:2, image screenshots/design/2971-8176-sheet.png); Recent Task 2971:7169 (visual:1, image screenshots/design/2971-7169-sheet.png); Recent Task 2914:25001 (visual:1, image screenshots/design/2914-25001-sheet.png); AI Music Generator 2995:59254 (visual:2, image screenshots/design/2995-59254-sheet.png); AI Music Generator 2995:59254 (visual:5, image screenshots/design/2995-59254-sheet.png)

## 7. Recent Task — visual (minor)

- Screen: Recent Task (main flow), Figma 2900:16692 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2900-16692
- Reached by: TC-049 — Precondition: 1. AI Music Generator page open from the AI Magic tab with an empty form
2. Description 「A short instrumental acoustic guitar piece, warm and relaxing.」 typed
3. 「Vocal」 off, length 01:30, 2 songs
4. Enough credits on the account for the songs of this row; Action: 1. Read the balance on the credit pill
2. Tap 「Generate Song」
3. Watch the dialog until the percentage changes
4. Tap 「Go to My AI Music」
- Figma: 
- App: 
- Verdict: The play icon of a generating song is almost invisible (#242425); Design dims it to the same gray as the other icons (#555657). / The play buttons of the generating songs are dimmed much more (icon about #242425) than in Figma (about #555657) and almost vanish, while the heart, add and more icons beside them have the right dimming. (user 2026-12-24)
- Image: screenshots/design/2900-16692-sheet.png (Figma left, app right)
- Finding id: 2900:16692 visual:2
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2900:16692 (visual:2, image screenshots/design/2900-16692-sheet.png); Recent Task 2914:25001 (visual:2, image screenshots/design/2914-25001-sheet.png)

## 8. Recent Task — weight (minor)

- Screen: Recent Task (Error), Figma 2971:8176 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2971-8176
- Reached by: TC-161 — Precondition: 1. AI Music Generator page open from the AI Magic tab with an empty form
2. A test description that the content check refuses (fixture from RD)
3. 2 songs
4. Enough credits on the account for the songs of this row; Action: 1. Read the balance
2. Tap 「Generate Song」
3. Open My AI Music and wait
4. Tap 「View Details」
5. Tap 「OK」
6. Read Mine › Credits › Details
- Figma: 「View Details」
- App: 「View Details」 (app 500, figma 400, android 400)
- Verdict: 「View Details」 is Medium in the app, Regular in Design, so it reads heavier than the frame. The same on every failed song. / 「View Details」 is Medium in the app, Figma draws it Regular. Same on every failed song. (user 2026-12-24)
- Image: screenshots/design/2971-8176-sheet.png (Figma left, app right)
- Finding id: 2971:8176 weight:I2971:8181;3051:9363;1979:8547
- Same problem on 4 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2971:8176 (weight:I2971:8181;3051:9363;1979:8547, image screenshots/design/2971-8176-sheet.png); Recent Task 2971:8176 (weight:I2971:8182;3051:9363;1979:8547, image screenshots/design/2971-8176-sheet.png); Recent Task 2971:8176 (weight:I2971:8184;3051:9363;1979:8547, image screenshots/design/2971-8176-sheet.png); AI Music Generator 2995:59254 (visual:7, image screenshots/design/2995-59254-sheet.png)

## 9. Recent Task — visual (minor)

- Screen: Recent Task (Error), Figma 2971:8176 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2971-8176
- Reached by: TC-161 — Precondition: 1. AI Music Generator page open from the AI Magic tab with an empty form
2. A test description that the content check refuses (fixture from RD)
3. 2 songs
4. Enough credits on the account for the songs of this row; Action: 1. Read the balance
2. Tap 「Generate Song」
3. Open My AI Music and wait
4. Tap 「View Details」
5. Tap 「OK」
6. Read Mine › Credits › Details
- Figma: 
- App: 
- Verdict: The warning triangle of a failed song is red (#F44056); Design draws it grey (#8893A6). / The warning triangle of a failed song is red (#F44056); Figma draws it grey-blue. (user 2026-12-24)
- Image: screenshots/design/2971-8176-sheet.png (Figma left, app right)
- Finding id: 2971:8176 visual:1
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2971:8176 (visual:1, image screenshots/design/2971-8176-sheet.png); AI Music Generator 2995:59254 (visual:4, image screenshots/design/2995-59254-sheet.png)

## 10. Recent Task — visual (minor)

- Screen: Recent Task (Recent task), Figma 2914:25649 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-25649
- Reached by: TC-123 — Precondition: 1. My AI Music › Generated open with at least two finished tasks of two songs each
2. Media volume on; Action: 1. Tap play on the first song
2. Drag the waveform to the left
3. Tap pause
4. Tap play again
5. Tap play on another song
- Figma: 
- App: 
- Verdict: The waveform is a stronger purple (#8B89FF); Design uses a light lavender (#B1B0FE). / The waveform is a stronger violet (#8B89FF) than the light lavender in Figma (#B1B0FE). (user 2026-12-24)
- Image: screenshots/design/2914-25649-sheet.png (Figma left, app right)
- Finding id: 2914:25649 visual:2
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2914:25649 (visual:2, image screenshots/design/2914-25649-sheet.png); AI Music Generator 2995:59254 (visual:3, image screenshots/design/2995-59254-sheet.png)

## 11. Recent Task — weight (minor)

- Screen: Recent Task (Recent task), Figma 2914:60370 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-60370
- Reached by: TC-127 — Precondition: My AI Music › Generated open with at least two finished tasks of two songs each; Action: 1. Tap ⋮ › 「Share」
2. Look at the share sheet
3. Share the song to the phone’s Files app and play it
- Figma: 「Select All」
- App: 「Select All」 (app 400, figma 590, android 500)
- Verdict: The manage-mode text buttons are drawn Regular; Design uses Semibold (Medium on Android). Same on every manage-mode screen. / The text actions at the top of Manage mode are Regular; Figma uses Semibold, which is Medium in Roboto. (user 2026-12-24)
- Image: screenshots/design/2914-60370-sheet.png (Figma left, app right)
- Finding id: 2914:60370 weight:I2914:60488;12810:7485
- Same problem on 14 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2914:60370 (weight:I2914:60488;12810:7485, image screenshots/design/2914-60370-sheet.png); Recent Task 2914:60370 (weight:I2914:60488;12810:7487, image screenshots/design/2914-60370-sheet.png); Recent Task 2914:60608 (weight:I2914:60618;12810:7485, image screenshots/design/2914-60608-sheet.png); Recent Task 2914:60608 (weight:I2914:60618;12810:7487, image screenshots/design/2914-60608-sheet.png); Recent Task 2914:28004 (weight:I2914:28030;12810:7485, image screenshots/design/2914-28004-sheet.png); Recent Task 2914:28004 (weight:I2914:28030;12810:7487, image screenshots/design/2914-28004-sheet.png); Recent Task 2914:60881 (weight:I2914:60891;12810:7485, image screenshots/design/2914-60881-sheet.png); Recent Task 2914:60881 (weight:I2914:60891;12810:7487, image screenshots/design/2914-60881-sheet.png); Recent Task 2914:58943 (weight:I2914:58970;12810:7485, image screenshots/design/2914-58943-sheet.png); Recent Task 2914:58943 (weight:I2914:58970;12810:7487, image screenshots/design/2914-58943-sheet.png); Recent Task 2914:59217 (weight:I2914:59244;12810:7485, image screenshots/design/2914-59217-sheet.png); Recent Task 2914:59217 (weight:I2914:59244;12810:7487, image screenshots/design/2914-59217-sheet.png); AI Music Generator 3000:10289 (weight:I3000:10613;12810:7485, image screenshots/design/3000-10289-sheet.png); AI Music Generator 3000:10289 (weight:I3000:10613;12810:7487, image screenshots/design/3000-10289-sheet.png)

## 12. Recent Task — visual (minor)

- Screen: Recent Task (Recent task), Figma 2914:60370 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-60370
- Reached by: TC-127 — Precondition: My AI Music › Generated open with at least two finished tasks of two songs each; Action: 1. Tap ⋮ › 「Share」
2. Look at the share sheet
3. Share the song to the phone’s Files app and play it
- Figma: 
- App: 
- Verdict: The thin vertical divider between 「Select All」 / 「Deselect All」 and 「Cancel」 is missing, and the two buttons sit about half as far apart. / The thin vertical divider between the select action and 「Cancel」 is missing, and the two sit closer together (about 13 instead of 25 pt). (user 2026-12-24)
- Image: screenshots/design/2914-60370-sheet.png (Figma left, app right)
- Finding id: 2914:60370 visual:1
- Same problem on 7 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2914:60370 (visual:1, image screenshots/design/2914-60370-sheet.png); Recent Task 2914:60608 (visual:1, image screenshots/design/2914-60608-sheet.png); Recent Task 2914:28004 (visual:1, image screenshots/design/2914-28004-sheet.png); Recent Task 2914:60881 (visual:1, image screenshots/design/2914-60881-sheet.png); Recent Task 2914:58943 (visual:1, image screenshots/design/2914-58943-sheet.png); Recent Task 2914:59217 (visual:1, image screenshots/design/2914-59217-sheet.png); AI Music Generator 3000:10289 (visual:1, image screenshots/design/3000-10289-sheet.png)

## 13. Recent Task — visual (minor)

- Screen: Recent Task (Recent task), Figma 2914:60370 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-60370
- Reached by: TC-127 — Precondition: My AI Music › Generated open with at least two finished tasks of two songs each; Action: 1. Tap ⋮ › 「Share」
2. Look at the share sheet
3. Share the song to the phone’s Files app and play it
- Figma: 
- App: 
- Verdict: With nothing selected the trash icon is almost invisible (#2B2E31); Design dims it to the same gray as the share icon (#575B61). / With nothing selected the trash icon is nearly invisible (about #2B2E31), while Figma gives trash and share the same grey (about #575B61). The share icon beside it is right, so the two do not match. (user 2026-12-24)
- Image: screenshots/design/2914-60370-sheet.png (Figma left, app right)
- Finding id: 2914:60370 visual:4
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2914:60370 (visual:4, image screenshots/design/2914-60370-sheet.png); Recent Task 2914:28004 (visual:4, image screenshots/design/2914-28004-sheet.png)

## 14. Recent Task — visual (minor)

- Screen: Recent Task (Recent task), Figma 2914:60608 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-60608
- Reached by: TC-127 — Precondition: My AI Music › Generated open with at least two finished tasks of two songs each; Action: 1. Tap ⋮ › 「Share」
2. Look at the share sheet
3. Share the song to the phone’s Files app and play it
- Figma: 
- App: 
- Verdict: The checked box is dark blue (#1A66C0) with a white border; Design draws it bright blue (#2588FD) without a border. / The ticked checkbox is dark blue (#1A66C0) with a white border and a large tick; Figma draws a bright blue (#2588FD) fill with no border and a smaller tick. (user 2026-12-24)
- Image: screenshots/design/2914-60608-sheet.png (Figma left, app right)
- Finding id: 2914:60608 visual:4
- Same problem on 5 screens (one eBug; list every screen in the Repro steps or Note): Recent Task 2914:60608 (visual:4, image screenshots/design/2914-60608-sheet.png); Recent Task 2914:60881 (visual:4, image screenshots/design/2914-60881-sheet.png); Recent Task 2914:58943 (visual:4, image screenshots/design/2914-58943-sheet.png); Recent Task 2914:59217 (visual:4, image screenshots/design/2914-59217-sheet.png); AI Music Generator 3000:10289 (visual:3, image screenshots/design/3000-10289-sheet.png)

## 15. Recent Task — visual (minor)

- Screen: Recent Task (Recent task), Figma 2914:59524 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-59524
- Reached by: TC-138 — Precondition: 1. No song marked as favorite
2. My AI Music open; Action: Tap the 「Favorite」 tab
- Figma: 
- App: 
- Verdict: The illustration and texts sit clearly lower than in Design, which centres them on the full screen; the app centres them in the area below the tabs. / The picture and its texts sit clearly below the middle of the screen (centre at about 60 % of the height); Figma centres the block on the screen (50 %). (user 2026-12-24)
- Image: screenshots/design/2914-59524-sheet.png (Figma left, app right)
- Finding id: 2914:59524 visual:2

## 16. AI Music Generator — visual (minor)

- Screen: AI Music Generator (AI Music Generator), Figma 3007:20054 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=3007-20054
- Reached by: TC-173 — Precondition: 1. Phone turned to landscape with auto-rotate on
2. AI Music Generator page open from the AI Magic tab with an empty form; Action: 1. Turn 「Vocal」 on
2. Open 「Vocal Gender」 and choose 「Male」
3. Open 「Language」, scroll it to the end and choose the last language
4. Tap both ⓘ
- Figma: 
- App: 
- Verdict: In landscape the language menu opens over its own field, so the field and its blue open border cannot be seen, and it covers part of 「Generate Song」. Design opens the menu above the field, as portrait does. / In landscape the language list opens over its own dropdown and over 「Generate Song」; Figma opens it above the dropdown, which stays visible with a blue border. (user 2026-12-24)
- Image: screenshots/design/3007-20054-sheet.png (Figma left, app right)
- Finding id: 3007:20054 visual:3

## 17. Music library — size (minor)

- Screen: Music library (Other), Figma 2914:61760 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-61760
- Reached by: TC-211 — Precondition: Generator page opened by TC-209; Action: Tap ‹
- Figma: 「Personal Library」
- App: 「Personal Library」 (sp 17.9, pt 16)
- Verdict: The 「Personal Library」 heading is larger and bolder than in Design (Bold 18 sp against Semibold 16 pt), and heavier than 「By Theme」 and 「By Mood」. / 「Personal Library」 is bigger and bolder (about 18 sp Bold) than Figma (16 pt Semibold, Medium on Android). (user 2026-12-24)
- Image: screenshots/design/2914-61760-sheet.png (Figma left, app right)
- Finding id: 2914:61760 size:2914:61814

## 18. Music library — weight (minor)

- Screen: Music library (Other), Figma 2914:61760 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-61760
- Reached by: TC-211 — Precondition: Generator page opened by TC-209; Action: Tap ‹
- Figma: 「Personal Library」
- App: 「Personal Library」 (app 700, figma 590, android 500)
- Verdict: The 「Personal Library」 heading is larger and bolder than in Design (Bold 18 sp against Semibold 16 pt), and heavier than 「By Theme」 and 「By Mood」. / 「Personal Library」 is bigger and bolder (about 18 sp Bold) than Figma (16 pt Semibold, Medium on Android). (user 2026-12-24)
- Image: screenshots/design/2914-61760-sheet.png (Figma left, app right)
- Finding id: 2914:61760 weight:2914:61814

## 19. Music library — colour (minor)

- Screen: Music library (Other), Figma 2914:61760 — https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ?node-id=2914-61760
- Reached by: TC-211 — Precondition: Generator page opened by TC-209; Action: Tap ‹
- Figma: #8893a6
- App: #B3FFFFFF (dE 41, dE_drawn 18)
- Verdict: The tab that is not selected is neutral grey (white at 70%, seen as #B7B7B7); Design uses blue-grey #8893A6. 「Meta」 beside it differs the same way. / The unselected tab 「AI Music Generator」 is a neutral grey (#B7B7B7); Figma uses blue-grey #8893A6. (user 2026-12-24)
- Image: screenshots/design/2914-61760-sheet.png (Figma left, app right)
- Finding id: 2914:61760 colour:I2914:61767;5895:3375

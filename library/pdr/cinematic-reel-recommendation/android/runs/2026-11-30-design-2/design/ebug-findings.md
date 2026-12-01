# Design check bugs — 2026-11-30-design-2

Build (not recorded) · pdr/cinematic-reel-recommendation · android. Drafted through spec-casebook references/ebugs.md: [UI], owner RD (PM when the spec's own text must change), never [UX].

## 1. CineStory — position (minor)

- Screen: CineStory (26.07_v2), Figma 1106:5162 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=1106-5162
- Reached by: TC-081 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page
5. Credits on the account for two Micro Cinema generations
6. A gallery photo that is not in the project, the generation photo (fixtures.md); Action: 1. Read the credit pill on the template page
2. Swipe the template cards to the 「Micro Cinema」 card
3. Tap 「Import a Photo」
4. In Add Media, tap the generation photo (skip when Add Media does not open)
5. Tap 「Generate」 on the preview
6. If a notice or a credit confirmation opens, tap 「I Agree」 or 「OK」
7. Wait until Analyzing & Generating hands over to the task list
8. Read the credit pill
- Figma: 「Rich Visual Details」
- App: 「Rich Visual Details」 (x -6.1, y -5.2)
- Verdict: In the photo-tips sheet the second column sits about 4–6 pt left of Figma's: each photo tile is about 135 pt wide where Figma draws 138 pt (same 12 pt gap), so 「Rich Visual Details」 and 「Visible Text or Logos」, centred under their tiles, move left with them. / The caption is centred under its photo as in Figma. It is 6 pt further left only because the app's photo tiles are about 3 pt narrower (135 pt against 138 pt), so the second and third columns start a little further left; the caption follows its tile. Down, the difference is the measured box height, not the place. (user 2026-11-30)
- Image: screenshots/design/1106-5162-sheet.png (Figma left, app right)
- Finding id: 1106:5162 position:I1106:5373;13177:18049

## 2. CineStory — visual (cosmetic)

- Screen: CineStory (26.07_v2), Figma 185:13809 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=185-13809
- Reached by: TC-081 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page
5. Credits on the account for two Micro Cinema generations
6. A gallery photo that is not in the project, the generation photo (fixtures.md); Action: 1. Read the credit pill on the template page
2. Swipe the template cards to the 「Micro Cinema」 card
3. Tap 「Import a Photo」
4. In Add Media, tap the generation photo (skip when Add Media does not open)
5. Tap 「Generate」 on the preview
6. If a notice or a credit confirmation opens, tap 「I Agree」 or 「OK」
7. Wait until Analyzing & Generating hands over to the task list
8. Read the credit pill
- Figma: 
- App: 
- Verdict:  / The tutorial video is wider than drawn: about 24 pt from each side of the sheet against 32 pt in the Design, and correspondingly taller (about 436 pt against 414 pt). (user 2026-11-30)
- Image: screenshots/design/185-13809-sheet.png (Figma left, app right)
- Finding id: 185:13809 visual:r1

## 3. CineStory — copy (minor)

- Screen: CineStory (26.07_v2), Figma 107:2500 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2500
- Reached by: TC-081 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page
5. Credits on the account for two Micro Cinema generations
6. A gallery photo that is not in the project, the generation photo (fixtures.md); Action: 1. Read the credit pill on the template page
2. Swipe the template cards to the 「Micro Cinema」 card
3. Tap 「Import a Photo」
4. In Add Media, tap the generation photo (skip when Add Media does not open)
5. Tap 「Generate」 on the preview
6. If a notice or a credit confirmation opens, tap 「I Agree」 or 「OK」
7. Wait until Analyzing & Generating hands over to the task list
8. Read the credit pill
- Figma: 「Import a Photo」
- App: 「Import a photo」
- Verdict: The template card's button reads 「Import a photo」; the Design (and the spec) write 「Import a Photo」 with a capital P. Same on every template card. / The template card's button reads 「Import a photo」 in sentence case; the Design (and the iOS app) write it in title case, 「Import a Photo」. Same on every template card in the carousel. (user 2026-11-30)
- Image: screenshots/design/107-2500-sheet.png (Figma left, app right)
- Finding id: 107:2500 copy:I107:2504;52:7643;11115:4628

## 4. CineStory — padding (minor)

- Screen: CineStory (26.07_v2), Figma 107:2500 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2500
- Reached by: TC-081 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page
5. Credits on the account for two Micro Cinema generations
6. A gallery photo that is not in the project, the generation photo (fixtures.md); Action: 1. Read the credit pill on the template page
2. Swipe the template cards to the 「Micro Cinema」 card
3. Tap 「Import a Photo」
4. In Add Media, tap the generation photo (skip when Add Media does not open)
5. Tap 「Generate」 on the preview
6. If a notice or a credit confirmation opens, tap 「I Agree」 or 「OK」
7. Wait until Analyzing & Generating hands over to the task list
8. Read the credit pill
- Figma: 「Micro Cinema」
- App: 「Micro Cinema」 (top 2, bottom 22.4)
- Verdict: The card's text area is about 24 pt taller than Figma's: the gap between the description and 「Import a photo」 is about 52 pt where Figma has 29 pt, so the button sits low with empty space above it. The title's top inset (17 pt, Figma 15 pt) is fine. Same on every template card. / The measure took the full-width title area as the box. The title sits about 18 pt under the preview against 15 pt in the Design, which follows from the card's other proportions (raised on the card). (user 2026-11-30)
- Image: screenshots/design/107-2500-sheet.png (Figma left, app right)
- Finding id: 107:2500 padding:I107:2504;48:7581

## 5. CineStory — visual (minor)

- Screen: CineStory (26.07_v2), Figma 107:2500 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2500
- Reached by: TC-081 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page
5. Credits on the account for two Micro Cinema generations
6. A gallery photo that is not in the project, the generation photo (fixtures.md); Action: 1. Read the credit pill on the template page
2. Swipe the template cards to the 「Micro Cinema」 card
3. Tap 「Import a Photo」
4. In Add Media, tap the generation photo (skip when Add Media does not open)
5. Tap 「Generate」 on the preview
6. If a notice or a credit confirmation opens, tap 「I Agree」 or 「OK」
7. Wait until Analyzing & Generating hands over to the task list
8. Read the credit pill
- Figma: 
- App: 
- Verdict: The template card is narrower than Figma's: about 279 pt wide instead of 300 pt, with a preview about 371 pt tall instead of 399 pt, so the neighbouring cards show about 40 pt at each side instead of about 28 pt. Same on every template card. / The template card is narrower than drawn: about 274 pt wide against 298 pt, with nearly the same height, so the preview is shorter (about 371 pt against 400 pt) and the neighbouring cards show more at the sides. The app seems to size the card from the screen height rather than its width. (user 2026-11-30)
- Image: screenshots/design/107-2500-sheet.png (Figma left, app right)
- Finding id: 107:2500 visual:1

## 6. Add Media — visual

- Screen: Add Media (26.07_v2), Figma 107:2556 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2556
- Reached by: TC-086 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. The Launcher shown on its Home tab
5. Cinematic Reel Creator opened from Launcher › 「AI Magic」 tab › 「Cinematic Reel Creator」, on its template page
6. A gallery photo that is not in the project, the generation photo (fixtures.md); Action: 1. Swipe the template cards to the 「Micro Cinema」 card
2. Tap 「Import a Photo」
3. Tap 「?」 in the Add Media header (skip steps that need Add Media when it did not open)
4. Tap 「Got it」
5. Tap 「?」 in the Add Media header
6. Press system Back
7. Tap each Add Media source tab once, ending on 「Recents」
8. Tap ‹ in the Add Media header
9. Tap 「Import a Photo」
10. Press system Back
11. Tap 「Import a Photo」
12. Tap the generation photo
13. Tap ‹ on the preview
- Figma: 
- App: 
- Verdict:  / The app adds a 「?」 button beside the camera button, which this Design does not draw; it is the photo tips entry the newer PM spec adds (R-004), so it is expected. (user 2026-11-30)
- Image: screenshots/design/107-2556-sheet.png (Figma left, app right)
- Finding id: 107:2556 visual:r3

## 7. CineStory — visual

- Screen: CineStory (26.07_v2), Figma 240:6516 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=240-6516
- Reached by the Design's arrows: CineStory › Action Button_M › CineStory › icon › CineStory › (bring about 「CineStory」 here)
- Figma: 
- App: 
- Verdict:  / The Design draws an 「Edit another one」 button at the bottom of the task list; the app's task list (opened from the history button, one finished task) has none. 107:2653, the same list without the button, matches the app; which entry should show the button? (user 2026-11-30)
- Image: screenshots/design/240-6516-sheet.png (Figma left, app right)
- Finding id: 240:6516 visual:r5

## 8. CineStory — visual (cosmetic)

- Screen: CineStory (26.07_v2), Figma 240:6516 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=240-6516
- Reached by the Design's arrows: CineStory › Action Button_M › CineStory › icon › CineStory › (bring about 「CineStory」 here)
- Figma: 
- App: 
- Verdict:  / The task card stacks date, template name and length on three lines in the Design (「2026/06/06」, name, 「00:12」); the app puts the length on the date line (「2026/11/30 · 0:08」) and shows two lines. Same on 107:2653 and 110:15624. (user 2026-11-30)
- Image: screenshots/design/240-6516-sheet.png (Figma left, app right)
- Finding id: 240:6516 visual:r6
- Same problem on 3 screens (one eBug; list every screen in the Repro steps or Note): CineStory 240:6516 (visual:r6, image screenshots/design/240-6516-sheet.png); CineStory 110:15624 (visual:r6, image screenshots/design/110-15624-sheet.png); CineStory 107:2653 (visual:r7, image screenshots/design/107-2653-sheet.png)

## 9. CineStory — visual (cosmetic)

- Screen: CineStory (26.07_v2), Figma 107:2615 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2615
- Reached by: TC-010 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page; Action: 1. Swipe the template cards to the 「Horror Movie」 card
2. Tap 「Import a Photo」
3. Tap 「?」 in the Add Media header
- Figma: 
- App: 
- Verdict:  / The 「Generate」 button is wider than drawn: about 24 pt from each screen edge against 43 pt in the Design (327 pt wide against 293 pt). (user 2026-11-30)
- Image: screenshots/design/107-2615-sheet.png (Figma left, app right)
- Finding id: 107:2615 visual:r9

## 10. CineStory — visual (cosmetic)

- Screen: CineStory (26.07_v2), Figma 107:2653 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2653
- Reached by: TC-010 — Precondition: 1. PowerDirector signed in on the test account
2. App language English
3. The Cinematic Reel Creator tutorial was dismissed before (its template page opens directly)
4. Launcher › 「Cinematic Reel Creator」 open on its template page; Action: 1. Swipe the template cards to the 「Horror Movie」 card
2. Tap 「Import a Photo」
3. Tap 「?」 in the Add Media header
- Figma: 
- App: 
- Verdict:  / The storage note and the task card start about 16 pt lower than drawn (the note's first line at about 118 pt against 102 pt under the same title bar). Same on 110:15624 and 240:6516. (user 2026-11-30)
- Image: screenshots/design/107-2653-sheet.png (Figma left, app right)
- Finding id: 107:2653 visual:r8

## 11. CineStory — visual

- Screen: CineStory (26.07_v2), Figma 107:2675 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=107-2675
- Reached by the Design's arrows: CineStory › Action Button_M › CineStory › (arrow without a control) › CineStory › cards
- Figma: 
- App: 
- Verdict:  / 「Share to」 offers YouTube, Facebook and More in a panel that hugs them; the Design draws a full-width scrolling row of Shorts, Youtube, TikTok, IG Reels and Instagram. Does the Android list depend on the apps installed or the region, or should it match the Design? (user 2026-11-30)
- Image: screenshots/design/107-2675-sheet.png (Figma left, app right)
- Finding id: 107:2675 visual:r10

## 12. Title_template — visual

- Screen: Title_template (26.07_v2), Figma 111:24942 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=111-24942
- Reached by the Design's arrows: CineStory › Action Button_M › CineStory › (arrow without a control) › CineStory › cards › CineStory › tool_button
- Figma: 
- App: 
- Verdict:  / The preview behind 「Tap to Edit」 is black with only the PowerDirector watermark; the Design shows the generated video's frame. Check whether the clip fails to draw when Add Text is opened from the result page, or the playhead is on a black frame. (user 2026-11-30)
- Image: screenshots/design/111-24942-sheet.png (Figma left, app right)
- Finding id: 111:24942 visual:r11

## 13. Title_template — visual

- Screen: Title_template (26.07_v2), Figma 111:24942 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=111-24942
- Reached by the Design's arrows: CineStory › Action Button_M › CineStory › (arrow without a control) › CineStory › cards › CineStory › tool_button
- Figma: 
- App: 
- Verdict:  / The Design starts the title template categories with a search button and a divider before 「Favorite」; the app's row starts at 「Favorites」 with no search. This is the editor's shared title panel: is search dropped there on purpose? (user 2026-11-30)
- Image: screenshots/design/111-24942-sheet.png (Figma left, app right)
- Finding id: 111:24942 visual:r12

## 14. Music library — visual (cosmetic)

- Screen: Music library (26.07_v2), Figma 111:24460 — https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t?node-id=111-24460
- Reached by the Design's arrows: CineStory › Action Button_M › CineStory › (arrow without a control) › CineStory › cards › CineStory › tool_button
- Figma: 
- App: 
- Verdict:  / The By Theme and By Mood tile grids do not reach the right margin: 16 pt on the left but about 25 pt on the right, while the Design (and the Personal Library row below) keeps 16 pt on both sides. The tiles' content (themes and moods) is from the server. (user 2026-11-30)
- Image: screenshots/design/111-24460-sheet.png (Figma left, app right)
- Finding id: 111:24460 visual:r13

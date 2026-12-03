# Design check bugs — 2026-11-30-design

Build (not recorded) · pdr/recent-task-model-info · android. Drafted through spec-agent-v2 references/ebugs.md: [UI], owner RD (PM when the spec's own text must change), never [UX].

## 1. My Artwork — weight (minor)

- Screen: My Artwork (Video), Figma 1036:2960 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-2960
- Reached by: TC-001 — Precondition: Signed in with the test account (fixtures.md); Action: 1. Open AI Magic › 「My Artwork」
2. Tap the 「Image to Video」 card row
- Figma: 「Image to Video」
- App: 「Image to Video」 (app 700, figma 590, android 500)
- Verdict: The feature row title 「Image to Video」 (and every My Artwork row title) is drawn Bold (700); Figma uses SF Pro Semibold, whose Android equivalent in the PDRM guideline is Roboto Medium (500), so the title looks heavier than designed. / 「Image to Video」 is Bold (700); Figma's Semibold maps to Medium (500) on Android, so it reads heavier than designed. The 「AI Magic」 tab is Bold too. (user 2026-11-30)
- Image: screenshots/design/1036-2960-sheet.png (Figma left, app right)
- Finding id: 1036:2960 weight:1036:2984
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): My Artwork 1036:2960 (weight:1036:2984, image screenshots/design/1036-2960-sheet.png); My Artwork 1285:13428 (weight:1285:13452, image screenshots/design/1285-13428-sheet.png)

## 2. My Artwork — weight (minor)

- Screen: My Artwork (Video), Figma 1036:2960 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-2960
- Reached by: TC-001 — Precondition: Signed in with the test account (fixtures.md); Action: 1. Open AI Magic › 「My Artwork」
2. Tap the 「Image to Video」 card row
- Figma: 「My Artwork」
- App: 「My Artwork」 (app 700, figma 590, android 500)
- Verdict: The selected header tab 「My Artwork」 is drawn Bold (700); Figma uses SF Pro Semibold, whose Android equivalent in the PDRM guideline is Roboto Medium (500), so the title looks heavier than designed. / 「My Artwork」 is Bold (700); Figma's Semibold maps to Medium (500) on Android, so it reads heavier than designed. The 「AI Magic」 tab is Bold too. (user 2026-11-30)
- Image: screenshots/design/1036-2960-sheet.png (Figma left, app right)
- Finding id: 1036:2960 weight:I1036:2998;1187:7885;1187:7874;138:5126
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): My Artwork 1036:2960 (weight:I1036:2998;1187:7885;1187:7874;138:5126, image screenshots/design/1036-2960-sheet.png); My Artwork 1285:13428 (weight:I1285:13466;1187:7885;1187:7874;138:5126, image screenshots/design/1285-13428-sheet.png)

## 3. Recent — copy (minor)

- Screen: Recent (Video), Figma 1036:3088 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3088
- Reached by: TC-001 — Precondition: Signed in with the test account (fixtures.md); Action: 1. Open AI Magic › 「My Artwork」
2. Tap the 「Image to Video」 card row
- Figma: 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」
- App: 「Tasks are stored on the cloud for 1 year. Please download any you want to keep in local storage.」
- Verdict: The cloud-storage notice reads 「…for 1 year.…」 in the app; the Design writes 「…for 1 Year.…」 with a capital Y. App and Design should use the same wording; lowercase 「year」 is the usual English, so the Design text may be the one to change (PM / Design to confirm). / Only the capital letter differs: the Design writes 「1 Year」 in the middle of a sentence, the app 「1 year」, which is the usual sentence case. Every other word matches. The Design capital reads as a typo, and the same notice is shared by the other AI tools' Recent pages (exploration already found the app matching word for word apart from this letter). (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1036-3088-sheet.png (Figma left, app right)
- Finding id: 1036:3088 copy:1036:3101
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3088 (copy:1036:3101, image screenshots/design/1036-3088-sheet.png); Recent 1285:13513 (copy:1285:13526, image screenshots/design/1285-13513-sheet.png)

## 4. Recent — visual (cosmetic)

- Screen: Recent (Video), Figma 1036:3088 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3088
- Reached by: TC-001 — Precondition: Signed in with the test account (fixtures.md); Action: 1. Open AI Magic › 「My Artwork」
2. Tap the 「Image to Video」 card row
- Figma: 
- App: 
- Verdict: The Recent page's top-left control is a close cross ✕ in the app; Figma draws a back chevron ‹. Same on every Recent page and in edit mode. / The top-left button is an X (close) icon; Figma draws a back chevron ‹. The page returns to My Artwork, which the chevron says. Repeats in edit mode. (user 2026-11-30)
- Image: screenshots/design/1036-3088-sheet.png (Figma left, app right)
- Finding id: 1036:3088 visual:1

## 5. Recent — missing (major)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「View」
- App: 
- Verdict: In edit mode the app hides 「View」 on every card, while the Video · 編輯模式 board (drawn before the model tag) keeps it. The card state table in Design Guideline · Cards decides whether unselect / select show a button; confirm with Design. / In edit mode the app hides the 「View」 button on every card; Figma keeps it on each card (dimmed on selected ones). Repeats on all edit-mode states. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 missing:I1036:3108;12395:9370;576:13056
- Same problem on 12 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (missing:I1036:3108;12395:9370;576:13056, image screenshots/design/1036-3106-sheet.png); Recent 1036:3106 (missing:I1036:3109;12395:9370;576:13056, image screenshots/design/1036-3106-sheet.png); Recent 1285:13531 (missing:I1285:13533;12395:9370;576:13056, image screenshots/design/1285-13531-sheet.png); Recent 1285:13531 (missing:I1285:13534;12395:9370;576:13056, image screenshots/design/1285-13531-sheet.png); Recent 1036:3124 (missing:I1036:3126;12395:9390;576:13056, image screenshots/design/1036-3124-sheet.png); Recent 1036:3124 (missing:I1036:3127;12395:9370;576:13056, image screenshots/design/1036-3124-sheet.png); Recent 1285:13549 (missing:I1285:13551;12395:9390;576:13056, image screenshots/design/1285-13549-sheet.png); Recent 1285:13549 (missing:I1285:13552;12395:9370;576:13056, image screenshots/design/1285-13549-sheet.png); Recent 1036:3142 (missing:I1036:3144;12395:9390;576:13056, image screenshots/design/1036-3142-sheet.png); Recent 1036:3142 (missing:I1036:3145;12395:9390;576:13056, image screenshots/design/1036-3142-sheet.png); Recent 1285:13567 (missing:I1285:13569;12395:9390;576:13056, image screenshots/design/1285-13567-sheet.png); Recent 1285:13567 (missing:I1285:13570;12395:9390;576:13056, image screenshots/design/1285-13567-sheet.png)

## 6. Recent — missing (major)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「Select All」
- App: 
- Verdict: Edit mode shows no 「Select All」 / 「Deselect All」 button beside 「Cancel」 in any selection state (none, one or all cards selected), so the user must tick cards one by one. Same OS ticket already exists: DRA262609-0033 (QA Propose Won't Fix); recorded for the Design comparison, not to be refiled. / Edit mode has no 「Select All」 button: only 「Cancel」 is shown, so the user cannot select or clear every card at once. The cloud-storage notice stays in its place instead. (user 2026-11-30)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 missing:1036:3121
- Same problem on 4 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (missing:1036:3121, image screenshots/design/1036-3106-sheet.png); Recent 1285:13531 (missing:1285:13546, image screenshots/design/1285-13531-sheet.png); Recent 1036:3124 (missing:1036:3139, image screenshots/design/1036-3124-sheet.png); Recent 1285:13549 (missing:1285:13564, image screenshots/design/1285-13549-sheet.png)

## 7. Recent — size (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「Delete」
- App: 「Delete」 (sp 9.05, pt 11)
- Verdict: The 「Delete」 label is 10 dp in the app against 11 pt in Figma (the app's fixed dp size; the sp figure has the 1.1 font scale taken out). / 「Delete」 under the trash icon is set at 10 dp, Figma 11 pt: about 9 % smaller. Repeats on every edit-mode state. (user 2026-11-30)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 size:I1036:3114;186:3543;186:3495;186:3127
- Same problem on 6 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (size:I1036:3114;186:3543;186:3495;186:3127, image screenshots/design/1036-3106-sheet.png); Recent 1285:13531 (size:I1285:13539;186:3543;186:3495;186:3127, image screenshots/design/1285-13531-sheet.png); Recent 1036:3124 (size:I1036:3132;186:3543;186:3495;186:3127, image screenshots/design/1036-3124-sheet.png); Recent 1285:13549 (size:I1285:13557;186:3543;186:3495;186:3127, image screenshots/design/1285-13549-sheet.png); Recent 1036:3142 (size:I1036:3150;186:3543;186:3495;186:3127, image screenshots/design/1036-3142-sheet.png); Recent 1285:13567 (size:I1285:13575;186:3543;186:3495;186:3127, image screenshots/design/1285-13567-sheet.png)

## 8. Recent — weight (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「Delete」
- App: 「Delete」 (app 400, figma 590, android 500)
- Verdict: The 「Delete」 label in the bottom bar is drawn Regular (400); Figma uses SF Pro Semibold, whose Android equivalent is Roboto Medium (500), so it reads lighter than designed. / 「Delete」 is Regular (400); Figma's Semibold maps to Medium (500) on Android, so it reads lighter than designed. Repeats on every edit-mode state. (user 2026-11-30)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 weight:I1036:3114;186:3543;186:3495;186:3127
- Same problem on 6 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (weight:I1036:3114;186:3543;186:3495;186:3127, image screenshots/design/1036-3106-sheet.png); Recent 1285:13531 (weight:I1285:13539;186:3543;186:3495;186:3127, image screenshots/design/1285-13531-sheet.png); Recent 1036:3124 (weight:I1036:3132;186:3543;186:3495;186:3127, image screenshots/design/1036-3124-sheet.png); Recent 1285:13549 (weight:I1285:13557;186:3543;186:3495;186:3127, image screenshots/design/1285-13549-sheet.png); Recent 1036:3142 (weight:I1036:3150;186:3543;186:3495;186:3127, image screenshots/design/1036-3142-sheet.png); Recent 1285:13567 (weight:I1285:13575;186:3543;186:3495;186:3127, image screenshots/design/1285-13567-sheet.png)

## 9. Recent — weight (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「Cancel」
- App: 「Cancel」 (app 400, figma 590, android 500)
- Verdict: 「Cancel」 is drawn Regular (400); Figma uses SF Pro Semibold, whose Android equivalent is Roboto Medium (500), so it reads lighter than designed. / 「Cancel」 is Regular (400); Figma's Semibold maps to Medium (500) on Android, so it reads lighter than designed. Repeats on every edit-mode state. (user 2026-11-30)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 weight:1036:3123
- Same problem on 6 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (weight:1036:3123, image screenshots/design/1036-3106-sheet.png); Recent 1285:13531 (weight:1285:13548, image screenshots/design/1285-13531-sheet.png); Recent 1036:3124 (weight:1036:3141, image screenshots/design/1036-3124-sheet.png); Recent 1285:13549 (weight:1285:13566, image screenshots/design/1285-13549-sheet.png); Recent 1036:3142 (weight:1036:3159, image screenshots/design/1036-3142-sheet.png); Recent 1285:13567 (weight:1285:13584, image screenshots/design/1285-13567-sheet.png)

## 10. Recent — colour (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: #ffffff
- App: #FF2589FE (dE 80, dE_drawn 74)
- Verdict: 「Cancel」 is blue (#2589FE, the same blue as 「Select」); the Design draws it white, as a plain header action. Repeats in every edit-mode state. / 「Cancel」 is blue (#2589FE) in the app; Figma draws it white (#FFFFFF) in edit mode, keeping blue for 「Manage」 only. (user 2026-11-30)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 colour:1036:3123
- Same problem on 3 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (colour:1036:3123, image screenshots/design/1036-3106-sheet.png); Recent 1036:3124 (colour:1036:3141, image screenshots/design/1036-3124-sheet.png); Recent 1036:3142 (colour:1036:3159, image screenshots/design/1036-3142-sheet.png)

## 11. Recent — colour

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: #2589fe
- App: #0e0e0f (dE 86)
- Verdict: In edit mode the app hides 「View」 on every card, while the Video · 編輯模式 board (drawn before the model tag) keeps it. The card state table in Design Guideline · Cards decides whether unselect / select show a button; confirm with Design. / No 「View」 button is drawn here in edit mode (see the missing 「View」 item), so the sample is the card background, not a button colour. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 colour:I1036:3108;12395:9370
- Same problem on 6 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (colour:I1036:3108;12395:9370, image screenshots/design/1036-3106-sheet.png); Recent 1036:3106 (colour:I1036:3109;12395:9370, image screenshots/design/1036-3106-sheet.png); Recent 1036:3124 (colour:I1036:3126;12395:9390, image screenshots/design/1036-3124-sheet.png); Recent 1036:3124 (colour:I1036:3127;12395:9370, image screenshots/design/1036-3124-sheet.png); Recent 1036:3142 (colour:I1036:3144;12395:9390, image screenshots/design/1036-3142-sheet.png); Recent 1036:3142 (colour:I1036:3145;12395:9390, image screenshots/design/1036-3142-sheet.png)

## 12. Recent — visual (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: In edit mode Figma replaces the cloud-storage notice row with 「Select All」 and 「Cancel」; the app keeps the notice and puts 「Cancel」 beside it. Same in every edit-mode state. / In edit mode the cloud-storage notice stays on screen; Figma replaces that row with 「Select All」 and 「Cancel」 and hides the notice. Same in every edit-mode state. (user 2026-11-30)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 visual:1

## 13. Recent — visual (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3106 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3106
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict:  / No bottom action bar behind 「Delete」: Figma draws a dark grey bar (#14161A) with a top line; the app shows the page background. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1036-3106-sheet.png (Figma left, app right)
- Finding id: 1036:3106 visual:r1
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3106 (visual:r1, image screenshots/design/1036-3106-sheet.png); Recent 1036:3142 (visual:r1, image screenshots/design/1036-3142-sheet.png)

## 14. Recent — appearance (major)

- Screen: Recent (Video · 編輯模式), Figma 1285:13531 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13531
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: Same single finding as the Recent page (1285:13513): the page stays dark with the phone in the light theme. File it once, not per screen. / With the phone in light theme My Artwork turns light, but this page stays dark; the Design draws it light (R-050: dark and light appearance). One fix covers the Recent page, its edit mode and its cards. (user 2026-11-30)
- Image: screenshots/design/1285-13531-sheet.png (Figma left, app right)
- Finding id: 1285:13531 appearance:1285:13531
- Same problem on 5 screens (one eBug; list every screen in the Repro steps or Note): Recent 1285:13531 (appearance:1285:13531, image screenshots/design/1285-13531-sheet.png); Recent 1285:13549 (appearance:1285:13549, image screenshots/design/1285-13549-sheet.png); Recent 1285:13567 (appearance:1285:13567, image screenshots/design/1285-13567-sheet.png); Card/RecentTask 1789:3717 (appearance:1789:3717, image screenshots/design/1789-3717-sheet.png); Card/RecentTask 1789:3720 (appearance:1789:3720, image screenshots/design/1789-3720-sheet.png)

## 15. Recent — colour (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13531 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13531
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: #000000
- App: #FF2589FE (dE 89, dE_drawn 84)
- Verdict: Theme only: the text uses the dark-theme colour because the page stays dark (appearance item); not comparable with the light frame. / 「Cancel」 is blue (#2589FE) in both appearances; the Design draws it in the primary text colour (black on light, white on dark), like a plain text action. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1285-13531-sheet.png (Figma left, app right)
- Finding id: 1285:13531 colour:1285:13548

## 16. Recent — visual (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13531 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13531
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: In edit mode the app keeps the cloud-storage notice with 「Cancel」 beside it; the Design replaces that row with 「Select All」 and 「Cancel」 at the right and no notice. Same on all three edit-mode frames. / In edit mode the Design replaces the cloud-storage notice with 「Select All」 and 「Cancel」; the app keeps the notice and shows only 「Cancel」 beside it. (user 2026-11-30)
- Image: screenshots/design/1285-13531-sheet.png (Figma left, app right)
- Finding id: 1285:13531 visual:1

## 17. Recent — padding (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3124 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3124
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「2026/08/16 · 0:12」
- App: 「2026/11/30 · 0:05」 (left -6.6)
- Verdict: The date, name and tag column starts 8 dp after the thumbnail in the app (layout margin t8dp), Figma leaves 12 pt, so the text sits about 4 pt nearer the thumbnail. Same on every Recent task card. / The gap between the thumbnail and the date / name column is about 8 dp in the app, 12 pt in Figma, so the text sits 4 pt too close to the thumbnail. Same on every card and state. (user 2026-11-30)
- Image: screenshots/design/1036-3124-sheet.png (Figma left, app right)
- Finding id: 1036:3124 padding:I1036:3126;12395:9387
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3124 (padding:I1036:3126;12395:9387, image screenshots/design/1036-3124-sheet.png); Recent 1036:3142 (padding:I1036:3144;12395:9387, image screenshots/design/1036-3142-sheet.png)

## 18. Recent — border (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3124 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3124
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: Mask
- App: 
- Verdict: A selected card: Figma draws it with a blue outline; the app keeps the same dark grey 1 pt outline (#1B1D21) as an unselected card and only dims it, so selection shows mainly through the tick. / A selected card keeps the grey 1 pt outline (#1B1D21) and is only dimmed; Figma marks a selected card with a 2 pt blue outline (#2589FE), so selection is much harder to see. (user 2026-11-30)
- Image: screenshots/design/1036-3124-sheet.png (Figma left, app right)
- Finding id: 1036:3124 border:I1036:3126;12395:9553

## 19. Recent — visual (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3124 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3124
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: With one card selected the 「Delete」 icon and label turn white, as in the Design, and the ticked checkbox is blue. / The trash icon and 「Delete」 sit on the plain page background; Figma puts them on a bottom bar (dark grey #14161A with a grey top line #30353C), so the action area does not stand apart from the list. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1036-3124-sheet.png (Figma left, app right)
- Finding id: 1036:3124 visual:1

## 20. Recent — colour (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13549 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13549
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: #000000
- App: #FF2589FE (dE 89, dE_drawn 84)
- Verdict: Theme only: the text uses the dark-theme colour because the page stays dark (appearance item); not comparable with the light frame. / 「Cancel」 is blue (#2589FE) in both appearances; the Design draws it in the primary text colour (black on light, white on dark), like a plain text action. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1285-13549-sheet.png (Figma left, app right)
- Finding id: 1285:13549 colour:1285:13566

## 21. Recent — padding (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13549 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13549
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「2026/08/16 · 00:12」
- App: 「2026/11/30 · 0:05」 (left -6.6)
- Verdict: The date, task name and tag start about 4 dp closer to the thumbnail than drawn (gap about 8 dp, Design 12 pt). Same on every card on the Recent page, in and out of edit mode. / The date and task name start about 7 pt closer to the thumbnail than in the Design: the gap is 8 dp in the app, 12 pt in Figma. Same on every card. (user 2026-11-30)
- Image: screenshots/design/1285-13549-sheet.png (Figma left, app right)
- Finding id: 1285:13549 padding:I1285:13551;12395:9387
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent 1285:13549 (padding:I1285:13551;12395:9387, image screenshots/design/1285-13549-sheet.png); Recent 1285:13567 (padding:I1285:13569;12395:9387, image screenshots/design/1285-13567-sheet.png)

## 22. Recent — border (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13549 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13549
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: Mask
- App: 
- Verdict: A selected card keeps the plain grey outline (dark grey #1B1D21) of an unselected one; the Design marks a selected card with a blue outline and a tinted fill. See the visual item for the dimming. / A selected card keeps its thin dark-grey outline (#1B1D21); the Design marks a selected card with a blue outline. The selection reads only from the checkbox. (user 2026-11-30)
- Image: screenshots/design/1285-13549-sheet.png (Figma left, app right)
- Finding id: 1285:13549 border:I1285:13551;12395:9553
- Same problem on 3 screens (one eBug; list every screen in the Repro steps or Note): Recent 1285:13549 (border:I1285:13551;12395:9553, image screenshots/design/1285-13549-sheet.png); Recent 1285:13567 (border:I1285:13569;12395:9553, image screenshots/design/1285-13567-sheet.png); Recent 1285:13567 (border:I1285:13570;12395:9553, image screenshots/design/1285-13567-sheet.png)

## 23. Recent — visual (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13549 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13549
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: The selected card is dimmed by a dark overlay (its name turns grey); the Design highlights it with a light tint and a blue outline and leaves its texts at full strength. / Selected card: the Design tints it light blue with a blue outline; the app dims the card's content under a dark overlay and keeps the grey outline, so it looks disabled rather than selected. (user 2026-11-30)
- Image: screenshots/design/1285-13549-sheet.png (Figma left, app right)
- Finding id: 1285:13549 visual:1

## 24. Recent — missing (major)

- Screen: Recent (Video · 編輯模式), Figma 1036:3142 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3142
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「Deselect All」
- App: 
- Verdict: Edit mode shows no 「Select All」 / 「Deselect All」 button beside 「Cancel」 in any selection state (none, one or all cards selected), so the user must tick cards one by one. Same OS ticket already exists: DRA262609-0033 (QA Propose Won't Fix); recorded for the Design comparison, not to be refiled. / Edit mode has no 「Deselect All」 button: only 「Cancel」 is shown, so the user cannot select or clear every card at once. The cloud-storage notice stays in its place instead. (user 2026-11-30)
- Image: screenshots/design/1036-3142-sheet.png (Figma left, app right)
- Finding id: 1036:3142 missing:1036:3157
- Same problem on 2 screens (one eBug; list every screen in the Repro steps or Note): Recent 1036:3142 (missing:1036:3157, image screenshots/design/1036-3142-sheet.png); Recent 1285:13567 (missing:1285:13582, image screenshots/design/1285-13567-sheet.png)

## 25. Recent — padding (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3142 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3142
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「2026/08/13 · 0:12」
- App: 「2026/11/30 · 0:05」 (left -6.6)
- Verdict: The date, name and tag column starts 8 dp after the thumbnail in the app (layout margin t8dp), Figma leaves 12 pt, so the text sits about 4 pt nearer the thumbnail. Same on every Recent task card. / The gap between the thumbnail and the date / name column is about 8 dp in the app, 12 pt in Figma, so the text sits 4 pt too close to the thumbnail. Same on every card and state. (user 2026-11-30)
- Image: screenshots/design/1036-3142-sheet.png (Figma left, app right)
- Finding id: 1036:3142 padding:I1036:3145;12395:9387

## 26. Recent — border (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3142 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3142
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: Mask
- App: 
- Verdict: A selected card: Figma draws it with a blue outline; the app keeps the same dark grey 1 pt outline (#1B1D21) as an unselected card and only dims it, so selection shows mainly through the tick. / A selected card keeps the grey 1 pt outline (#1B1D21) and is only dimmed; Figma marks a selected card with a 2 pt blue outline (#2589FE), so selection is much harder to see. (user 2026-11-30)
- Image: screenshots/design/1036-3142-sheet.png (Figma left, app right)
- Finding id: 1036:3142 border:I1036:3144;12395:9553

## 27. Recent — border (minor)

- Screen: Recent (Video · 編輯模式), Figma 1036:3142 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1036-3142
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: Mask
- App: 
- Verdict: A selected card: Figma draws it with a blue outline; the app keeps the same dark grey 1 pt outline (#1B1D21) as an unselected card and only dims it, so selection shows mainly through the tick. / A selected card keeps the grey 1 pt outline (#1B1D21) and is only dimmed; Figma marks a selected card with a 2 pt blue outline (#2589FE), so selection is much harder to see. (user 2026-11-30)
- Image: screenshots/design/1036-3142-sheet.png (Figma left, app right)
- Finding id: 1036:3142 border:I1036:3145;12395:9553

## 28. Recent — colour (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13567 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13567
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: #000000
- App: #FF2589FE (dE 89, dE_drawn 84)
- Verdict: Theme only: the text uses the dark-theme colour because the page stays dark (appearance item); not comparable with the light frame. / 「Cancel」 is blue (#2589FE) in both appearances; the Design draws it in the primary text colour (black on light, white on dark), like a plain text action. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1285-13567-sheet.png (Figma left, app right)
- Finding id: 1285:13567 colour:1285:13584

## 29. Recent — padding (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13567 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13567
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 「2026/08/13 · 00:12」
- App: 「2026/11/30 · 0:05」 (left -6.6)
- Verdict: The date, task name and tag start about 4 dp closer to the thumbnail than drawn (gap about 8 dp, Design 12 pt). Same on every card on the Recent page, in and out of edit mode. / The date and task name start about 7 pt closer to the thumbnail than in the Design: the gap is 8 dp in the app, 12 pt in Figma. Same on every card. (user 2026-11-30)
- Image: screenshots/design/1285-13567-sheet.png (Figma left, app right)
- Finding id: 1285:13567 padding:I1285:13570;12395:9387

## 30. Recent — visual (minor)

- Screen: Recent (Video · 編輯模式), Figma 1285:13567 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13567
- Reached by: TC-004 — Precondition: The Image to Video task of TC-003 has finished; Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: Every selected card is dimmed by a dark overlay instead of the Design's light tint and blue outline; same finding as with one card selected (1285:13549). / All cards selected: same as one selected; the cards are dimmed under a dark overlay instead of the Design's light-blue tint and blue outline. (user 2026-11-30)
- Image: screenshots/design/1285-13567-sheet.png (Figma left, app right)
- Finding id: 1285:13567 visual:1

## 31. Recent — appearance (major)

- Screen: Recent (Video), Figma 1285:13513 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13513
- Reached by: TC-035 — Precondition: The Image to Video Recent page holds tagged cards (TC-003) and a template card (TC-029); Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
3. Tap 「Manage」
- Figma: 
- App: 
- Verdict: With the phone in the light theme, the Image to Video Recent page (and its edit mode and the result page) stays dark, while My Artwork turns light. The Design draws these screens light, so the page ignores the light theme. One finding for all Recent screens and card close-ups (already seen in R1 TC-043); file it once. Colours on these screens are not compared against the light frames because of it. / With the phone in light theme My Artwork turns light, but this page stays dark; the Design draws it light (R-050: dark and light appearance). One fix covers the Recent page, its edit mode and its cards. (user 2026-11-30)
- Image: screenshots/design/1285-13513-sheet.png (Figma left, app right)
- Finding id: 1285:13513 appearance:1285:13513

## 32. Recent — visual (cosmetic)

- Screen: Recent (Video), Figma 1285:13513 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1285-13513
- Reached by: TC-035 — Precondition: The Image to Video Recent page holds tagged cards (TC-003) and a template card (TC-029); Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
3. Tap 「Manage」
- Figma: 
- App: 
- Verdict: The top-left button is a close ✕; the Design draws a back chevron ‹ on the Recent page. / The top-left control is an ✕ (close); the Design draws a ‹ back chevron, and the page behaves as back to My Artwork (R-090). (user 2026-11-30)
- Image: screenshots/design/1285-13513-sheet.png (Figma left, app right)
- Finding id: 1285:13513 visual:1

## 33. Card/RecentTask — visual (minor)

- Screen: Card/RecentTask (1006 · Add model information (I2V/T2V)), Figma 1786:18192 — https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt?node-id=1786-18192
- Reached by: TC-042 — Precondition: 1. The app shows the dark appearance (phone in dark theme)
2. Tagged cards exist (TC-003 …)
3. A template card exists (TC-029); Action: 1. Open AI Magic › 「My Artwork」
2. Tap 「Image to Video」
- Figma: 
- App: 
- Verdict: The model tag matches the Design: dark grey fill #252C36, 20 pt high, 4 pt corners, 60 pt minimum width, 10 pt Regular light grey text #CCD5E1, 6 pt under the name; the card stays 120 pt tall. / The model tag matches Figma's grey fill (#252C36), 4 pt corners, 20 pt height and 10 pt light-grey text, but its text sits about 11 dp in from each side against Figma's 8 pt, so the tag is about 6 pt wider than its words need. (user 2026-11-30: user 2026-11-30: every Recent Task finding is a bug)
- Image: screenshots/design/1786-18192-sheet.png (Figma left, app right)
- Finding id: 1786:18192 visual:1

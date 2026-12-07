# Observations — R5 (Android, 16.9.0 / 2611301, re-signed debuggable)

- **O-1 (TC-255).** Add Media › Google Drive cannot sign in on the re-signed debuggable APK: 「Choose an account」 ›
  cltqauiap2@gmail.com returns to the previous tab, logcat `ApiException: 10` / `signInResult:failed code=10`
  (DEVELOPER_ERROR: the app's signing certificate is not registered with Google's OAuth client). A test-build artifact,
  not an app defect; the Drive import was last checked in R4 on the original build. Any row that needs Google Drive
  (or another Google Sign-In API) runs on the original-signed APK. Evidence: screenshots/TC-255-drive.png, logcat 18:33:01.
- **O-2 (TC-255).** Add Media's provider tab row now has a separate 「Premium」 tab (pickerGettyPro) after gettyimages |
  iStock; its clips open the 「Get Getty Images Premium Stock Media」 offer (Yearly NT$1,350.00, Monthly NT$160.00). R4 saw
  no Premium tab. Evidence: screenshots/TC-255-premium-tap.png.
- **O-3 (TC-011, TC-022).** Changed since R4 on 2611301: the Demo page description now reads the PM proposal 「Make
  blurry, noisy or dark videos look sharp and clear.」 (TC-011 passes), and the 8K source is greyed 「Unsupported File
  Format」 with the toast 「This video isn't supported. Try one up to 4K.」 (R4: converted, panel on 1080p).
- **O-4 (TC-076; KP-068).** Between 19:32:27 and 19:34:55 the balance fell 28453 → 28353 with no Video Enhance
  session, upload or charge in logcat: the 100-credit give_away bucket expiring 2027-01-01 (the Pro monthly credits)
  left `getMemberCreditRemain`; the other buckets are unchanged. Mine still shows Pro (「You're on the highest plan」,
  「1D 04:22:26」) at 19:38. Likely the Pro test subscription's renewal/lapse cycle (KP-068); read the ledger at the end of
  the run before calling it a charge. Evidence: logcat totalRemain lines, screenshots/R5-c-tier-check.png.
- **O-5 (TC-056).** The rate line now reads 「Charge 1 credit per second」 (singular) at 1 credit per second; R4 (2611251)
  read 「Charge 1 credits per second」. Other rates keep 「credits」.
- **O-6 (TC-261; KP-068).** The Pro test subscription lapsed during R5-c: at ~19:42 (TC-261, after a UiAutomator2
  restart) the panel CTA read 「Unlock Pro to Enhance」 and Mine showed 「Free」 / 「Claim offer」 at 19:43 (28353 credits).
  TC-260 at ~19:41 still priced as Pro. Logcat: `GoogleBillingWrapper: updateSubscribingStatus: false` from 19:38:06 on (likely the lapse; the open panel kept Pro prices until the app was re-read at ~19:42), so TC-263 – TC-260 ran on a panel opened while the app still held Pro. R5-c stopped there: TC-261 and TC-262 (Pro precondition) wait until Pro is bought
  again at the end of R5-i, which now has the Free account it needs (with TC-004). Evidence:
  screenshots/TC-261-s1.png, R5-c-lapse-tier.png.
- **O-7 (TC-095; KP-068, KP-072).** Pro test subscription re-bought 20:07:08 (SKU `annualsubscription_bf_2610`, order
  GPA.3383-6952-9819-11215, doVerifySubscribe OK 20:07:17). The balance went 28353 → 28503 (20:07:15, before the Pro
  monthly bucket) → 28603 (+100 「Monthly Credit Bonus (for Pro Subscribers)」, 2026-12-01 – 2027-01-01): 150 credits
  came back at the re-buy with no Video Enhance activity, beside O-4's −100 at the lapse. Read the ledger at the end of
  the run before calling either a charge or a refund. Expect the next lapse from ~23:30 (KP-068, ~3.5 h).
- **O-8 (TC-211; KF-019).** After the pm clear at 20:46:34 (R5-e, before TC-211) the Launcher's 「Video Enhance」 opened
  the Demo page again (「Make blurry, noisy or dark videos look sharp and clear.」, 「Don't show again」 unticked, 「Try It
  Now」), also from 「Create another one」: unlike R4 (KF-019: after every later pm clear it went straight to file access
  and Add Media), 「Don't show again」 ticked at TC-013 (R5-a) did not survive this reset. KF-019 needs updating.
- **O-9 (TC-118; KF-020).** R5-a's TC-351 task (notifications on, after the 18:41 pm clear) did not use up the
  once-per-install 「Turn on notifications」 prompt: TC-118 got it on the next task with notifications off, no reset.
  So the prompt is spent only when it is shown.
- **O-10 (TC-110; KF-002).** On 2611301 the create session call (the charge) logs after the local transcode
  (20:58:52.9 for a tap at 20:58:06, transcode 43 s), where R4 logged it at the tap. Short clips: 3 s after the tap.
- **O-11 (TC-119 / TC-211).** Recent task opened by itself after an Enhance now has ⌂ at the top left, 「Manage」 and the
  「…for 1 Year.」 hint, with 「Create another one」 (KF-014 said ‹ only on 2611251). R5-f's rows judge it.
- **O-12 (TC-170; KF-003, KF-010).** R5-e's TC-113 task (「Leave」 during the upload 21:25:05, charged 4 at 21:25; the
  upload went on to 21:27:10 and apply effect returned 200 at 21:27:11) showed a 「Retry」 card at 21:25 and an
  「Error」 card with 「View Details」 (no length) by 21:32:55. Its dialog says 「Credits have been refunded.」, but at
  21:35 the ledger had no refund row and the pill read 28913 (TC-173 Inconclusive, recheck ~00:30). First natural
  server-failure card seen on Android: TC-170 / TC-171 / TC-210 ran on it. TC-110's left 01:30 task still shows
  「1:30 / Retry」. Evidence: screenshots/TC-140.png, TC-171.png, TC-173-ledger.png.
- **O-13 (TC-141 / TC-266; O-11).** On 22:06 and 21:49 the Recent task that opened by itself after Enhance had ‹
  (btnBack), 「Manage」, the 1 Year notice and 「Create another one」 but **no ⌂** (no btnHome in the page source);
  O-11's ⌂ was not seen in R5-f. ‹ there goes to the Launcher (TC-141 step 1).
- **O-14 (R5-g1, TC-229; R4 O-24).** The 4K 120fps result's first View kept a spinner with no time (22:53:00,
  screenshots/TC-229-res.png, TC-229-noload1.png); one toast of unknown text was logged at 22:53:07 (`Toast show:
  caller = qqm.invoke:33`). Back and View again loaded it (00:03/00:03) and Save Result saved 3840 × 2160 120 fps.
  Every other combination loaded on the first View. Uploads of the 3.2 s source: 65 – 66 s on 17F-QAAPP-2.4G, all 18 (KF-013).
- **O-15 (R5-g1).** Demo page shows every time AI Video Enhance opens (after R5-e's pm clear, O-8); the combo-row
  driver taps 「Try It Now」 (「Don't show again」 left unticked). Pro test subscription lapsed at 23:38:23
  (`updateSubscribingStatus: false`), 3 min after TC-237's Enhance (23:34:11); the Pro tab still read 「Pro」 at 23:39.
- **O-16 (R5-g2).** Pro test subscription had lapsed (23:38:23, O-15): at 23:41 the app opened on the BLACK FRIDAY IAP page,
  Mine read 「Free」 and the panel CTA 「Unlock Pro to Enhance」. Re-bought from the panel's IAP (Continue › Play sheet
  「PowerDirector Yearly Subscription」, 「Test card, always approves」, 「Subscribe」 button 23:48:18, no password;
  `doVerifySubscribeResponse OK` 23:48:26); panel back with 「Enhance 4」, +100 Monthly Credit Bonus 23:48 (28660 → 28760).
  Pro until the segment end (`updateSubscribingStatus: true` 02:22). Next lapse expected from ~03:15. A `lbl Subscribe`
  first hit the sheet's legal paragraph and opened Chrome (back, then tapped the button by its bounds).
- **O-17 (R5-g2).** Refunds of R5-e's left tasks arrived on the hour-style schedule (KF-003): +180 「returned」 at
  2026/12/02 00:00:00 (TC-110's 01:30 task, charged ~21:0x) and +4 at 00:40:00 (TC-113's task, charged 21:25, Error card
  21:32, TC-173 now Pass). Read from logcat getCreditHistory: after local midnight Credit Details opens on 2026-11 with no
  2026-12 group (KP-070). mk.py's midnight wording now names the months from the date (it said 2026-10 / 2026-11).
- **O-18 (R5-g2).** Professional 4K results at 60 / 120 fps (TC-245, TC-251, TC-254) loaded nothing on the first View; an
  unknown toast (`Toast show: caller = qqm.invoke:33`) logs right after `VideoCrypto: Decryption completed` in exactly
  those three rows (as R5-g1's TC-229, O-14). Back and View again loaded each (00:03/00:03) and saved it at the stated
  size and fps. Uploads 65 – 70 s on 17F-QAAPP-2.4G, none failed; Professional tasks took 228 – 271 s (720p / 1080p) and
  446 – 568 s (4K) to Done.
- **O-19 (R5-h, TC-161; Q-10).** On 2611301 a 10:00 Timeline clip › Enhance › 「AI Video Enhance」 no longer opens the
  panel: the editor stays and a system toast 「Split clips longer than 8 minutes first」 shows (~1.5–2 s, caller pol.a:27,
  not in the page source; caught with adb screencaps every 0.3 s). R3 / R4 opened the panel capped at 08:00 with the ⓘ
  bubble. TC-161 now passes; Q-10 (Timeline > 8 min) is answered by the build as PM D4 proposed.
- **O-20 (R5-h, TC-319 / TC-165; KP-068).** Pro test subscription lapsed at 03:26:56 in the log (`updateSubscribingStatus:
  false`, 3 h 39 min after the 23:48 re-buy), during TC-319's wait, after its task was created and charged (03:16:50). The
  panel opened at 03:29 still showed 「Enhance ◆ 31」 and TC-165 needed no paid action, so no row was affected. R5-j
  starts by reading the tier and re-buying Pro from the app's upgrade button on the Play test sheet if it shows Free.
- **O-21 (R5-h).** Timeline uploads of the 4.4 MB 00:30 720p clip took 9 min 51 – 53 s each (4 of 4, 17F-QAAPP-2.4G),
  the same as R4 (KF-013); tasks reached Done 2–2.5 min after the upload ended. 「Add to Timeline」 named the new clip
  「VideoEnhance - Dec 02 - 40 - …mp4」.
- **O-22 (R5-j start; KP-068).** At 03:33 the app opened on the BLACK FRIDAY IAP page (Free after O-20's 03:26:56 lapse).
  Re-bought from its 「Continue」: Play sheet 「PowerDirector Yearly Subscription」, 「Test card, always approves」, 「You will
  not be charged」, 「Subscribe」 tapped by its bounds 03:33:47, no password; `doVerifySubscribeResponse OK` 03:33:57; Launcher
  back with the Pro tab, balance 27812 → 27912 (+100 Monthly Credit Bonus). Next lapse expected from ~07:10.
  Evidence: screenshots/R5-j-start.png.png, R5-j-playsheet.png, R5-j-after-subscribe.png.
- **O-23 (TC-356 / TC-362; KF-003, O-12).** A task left with 「Leave」 during its 3.2 s upload (charged 4, not restored)
  shows an 「Error」 / 「View Details」 card in Recent task within ~2 min (03:52 for the 03:50:34 Leave; again for TC-362's
  04:19:09 and TC-369's 04:51:32 Leave), not a 「Retry」 card as R5-e's left tasks first did. Its refund (KF-003, O-17's hour-style schedule) is
  for the run-end ledger read (three −4 charges: 03:50:38, 04:19:14, 04:51:36).
- **O-24 (TC-356 / TC-362 / TC-369; O-10, KF-013).** 「Leave」 does not stop the upload: in all three rows the left task's
  `Upload to S3` ran on to its end (03:50:39 → 03:51:43, 04:19:14 → 04:20:18, 04:51:36 → 04:52:41; 64 – 65 s each), and the
  「Keep Uploading」 task's create session (its charge) logged only after that, 1 s after the left upload finished
  (03:51:44.5, 04:20:20.5, 04:52:42.7), so its own upload started ~60 s late; only the kept task got `apply effect` (the
  left one ends as the O-23 Error card). The leave dialog says 「Leaving this page will cancel the process」. Recent task
  opened 95 – 119 s after the second tap. Every upload of the 0.47 MB clip took 64 – 65 s (KF-013's 1-minute line).
- **O-25 (R5-j).** Album `Movies/spec-agent-v2-ve-entry` made on the phone for R5-j (adb copies of nine spec-agent-v2-ve fixtures:
  ve-fps24-1080p, ve-0030-1080p30, ve-0130-1080p60, ve-fps120-1080p, ve-0030-720p30, ve-000320-720p30, ve-0800-1080p30,
  ve-1230-1080p30, ve-0130-1080p30), so Add Media and the project picker show only the entry rows' sources in a fixed
  order. Left in place (R4 had the same album).
- **O-26 (wrap-up, TC-255; O-1).** Google Drive rechecked 2026-12-02 05:07–05:16 on the ORIGINAL-signed 2611301 (MD5
  14D66DF3…, installed after an uninstall of the debuggable; Stage config kept, 「Get Started」, every permission, Google-button
  sign-in): Add Media › 「Google Drive」 › 「Choose an account」 › cltqauiap2@gmail.com signed in at once and listed the Drive
  folders; a 15:05 video downloaded (「Downloading…」 + 「Cancel」, 187 s) and opened the panel (「30fps · 1080p」, 「08:00」,
  「Enhance 960」). O-1's error 10 is the debuggable APK's signature only. Then the debuggable 2611301 went back on (uninstall,
  install, Stage before the first launch, 「Get Started」, permissions, Google-button sign-in): Pro, 27918 credits (27888 + a
  +30 loyalty bonus at the sign-in on the original build). One empty project opened by mistake (KP-078), left empty.
  Evidence: screenshots/TC-255-drive-orig-2.png, TC-255-drive-orig-panel.png, wrapup-after-reinstall-pro.png.
- **O-27 (wrap-up; O-4, O-7).** Credit history (logcat getCreditHistory from every pull) explains both O-4 and O-7: the −100 at
  19:32:51 is category 「refund」 「Monthly Credit Bonus (for Pro Subscribers)」 (the Pro bonus taken back at the lapse); the
  +150 before the 20:07 re-buy is two 「Generation failed」 returns of +75 at 20:00:00 / 20:00:01 for AI Mini Drama Seedance
  charges (−75 at 17:09:25 / 17:09:26) of the TR261130-0104 verify on the shared account, and +100 「Monthly Credit Bonus」
  at 20:07:16. Each Pro re-buy added +100 (16:02, 20:07, 23:48, 03:33). Nothing here is a Video Enhance charge or refund;
  TC-095 keeps Pass with a note.
- **O-28 (wrap-up, TC-274; O-5).** The Design's rate line is only the template 「Charge X credits per second」 (15 text copies
  in the Design source, e.g. 3294:30873, 3300:32259); no frame draws X = 1. 「Charge 1 credit per second」 is the template
  with singular agreement: TC-274 and the 1-credit price-grid rows pass; their literal wording changes at the next draft.
- **O-29 (wrap-up, O-23; KF-003).** Run-end ledger read 2026-12-02 08:20 (Credit Details, 2026-12 group shown; logcat
  getCreditHistory 08:20:27): all three refunds of R5-j's left tasks arrived as 「Generation failed, credits returned」 +4 at
  07:00:00 (for the 03:50:38 charge), 07:20:00 (04:19:14) and 08:20:00 (04:51:36): 3 h 09 m – 3 h 28 m after the charge, on
  the hour-style schedule (KF-003, O-17). Also −80 「Monthly Credit Bonus (for Pro Subscribers)」 (category 「refund」) at 07:03:56:
  the Pro test subscription lapsed again (~3 h 30 m after the 03:33 re-buy) and the unspent part of its bonus was taken back.
  Balance 27918 → 27850. Evidence: screenshots/wrapup-ledger.png.

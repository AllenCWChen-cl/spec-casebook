# TR261130-0104 verify — SM-A5360 part (2026-12-01)

- **Build:** PowerDirector Android 16.9.0 **2611301** (TR261130-0104), from the TR's OneDrive folder:
  `CL_Deluxe.16.9.0.2611301_DRA261109-01_R10.zip` (477,815,604 bytes); APK MD5 `14D66DF377B8DCB471DADE8EC7C22FB3`
  matches `Cyberlink.MD5`.
- **Install:** `adb install -r` of the release APK was refused (`INSTALL_FAILED_UPDATE_INCOMPATIBLE`: the phone had the
  re-signed debuggable 2611251). Neither run-android.md nor fixtures.md allows an uninstall for this, so the app was
  not uninstalled: the TR APK was re-signed debuggable with `scripts/android-viewdump.ts prepare --apk <TR apk>` (the
  repo's path for "a newer TR build": only `android:debuggable` added, dex checked unchanged) and installed over the
  app, data kept. Code under test = the TR build's dex. No timing from a debuggable build counts.
- **Phone:** Samsung SM-A5360 (R5CTB22S05Y), Android 15, Wi-Fi 17F-QAAPP-2.4G (left on). **Server:** Stage (yellow
  Launcher bar).
- **Account:** `cltqauiap2@gmail.com (Free)` at the start (Launcher ☰ shows 「Upgrade」, Mine shows 「Free」). Enhance
  needs Pro, so the Pro test subscription was bought at 16:02:45. The Google Play sheet showed 「Test card, always
  approves」 / "This is a test subscription … You will not be charged" (profile rule 2026-11-19). From then on the
  account line is **`Account: cltqauiap2@gmail.com (Premium)`**, with +100 Monthly Credit Bonus at 16:02.
- **Scope:** P0101, P0292, P0293, P0331, P0417. The P0079 recheck was dropped mid-run (user: already OK and Closed on
  the other QR). What was seen for it is under *Other observations* only.
- **Evidence:** `screenshots/2611301_*.png`, `P0292_P0293_log.txt`, `P0417_log.txt` (logcat excerpts, keys trimmed),
  raw logcat in `logs/verify-20261201-174256/`, filed descriptions in `bugs.md` (the API returns no body, so they come
  from the local draft files).

## Verdicts

| Bug | Verdict | One line |
| --- | --- | --- |
| DRA262611P0101 | **OK** | The 8K tile is greyed. Tapping it shows the toast 「This video isn't supported. Try one up to 4K.」 and no panel opens. 4K still opens the panel. New Project still offers convert-to-Full-HD. |
| DRA262610P0331 | **OK** | 「Can you change one of the characters to look older?」 with 3 characters returns 「Which character would you like to make look older?」 and all 3 chips, with no 「More ideas」. |
| DRA262611P0292 | **Fail** (Solution branch). Filed path not reachable | The source frame is now kept on most failed cards (Error mask, date only). But none of the 5 failed cards has 「View Details」: all show 「Retry」. The Leave-during-upload card still has the grey placeholder and a length (「0:15」). |
| DRA262611P0293 | **Hold** | This build made no card with 「View Details」, so the dialog could not be opened. ApplyFail and ClientError cards could not be produced without a server failure. |
| DRA262610P0417 | **Hold** | Scene 「Edit › Regenerate Image」 exists only on a failed scene, and no scene failed. The RD-named other way (video room refilm) could not start: 「Regenerate Clip ◆75」 does nothing. |

## DRA262611P0101 — OK

- RD note: Add Media offered the convert-to-Full-HD dialog to every shortcut, Video Enhance included, for videos over
  4K → in Video Enhance's Add Media, videos over 4K are greyed out and a tap shows 「This video isn't supported. Try one
  up to 4K.」; other shortcuts keep the dialog. PM (GARY_HSIEH, 11-17) asks for the same behaviour.
- Done: Video Enhance › Add Media › `spec-agent-v2-ve-real`. `ve-real-8k30.mp4` (7680 × 4320 HEVC, 31 s) is greyed with an
  「8K」 badge. A tap at 15:58:05 shows the toast (logcat `Adding toast message to root: This video isn't supported. Try
  one up to 4K.`), and the picker stays open with no panel. `ve-real-4k60.mp4` (6 s) opens the panel: 「60fps ·
  2160p」, Standard / Natural / 60fps, 「Charge 6 credits per second」. New Project › Add Media › the same 8K clip ›
  Next shows 「Converting for Better Performance」 (other shortcuts unchanged); it was dismissed without converting.
- Evidence: `2611301_P0101_addmedia_grid.png`, `2611301_P0101_8k_tap_toast.png`, `2611301_P0101_4k_panel.png`,
  `2611301_P0101_newproject_8k_dialog.png`.
- Side effects: the toast is legible (grey on dark, two lines, no clipping). The greyed 8K tile shows the overlay
  「Unsupported File Format」, while the file is an MP4 and the toast says the limit is the resolution (see *Other
  observations* 1). The 4K panel layout is fine. Not checked: RD's other impact items (Demo page text, opening from
  the Timeline with a clip over 8:00).

## DRA262610P0331 — OK

- RD note: any question with more answers than recommended ones collapsed behind 「More ideas」, so a change-character
  question with 3 candidates showed 1 chip → questions with 2–4 answers show every answer with no 「More ideas」;
  longer lists still collapse; the question wording comes from the AI engine and is not changed.
- Done: new drama (ramen-shop idea) › format question › outline and cast Leo / Maya / Sam (「Ready to create your
  characters?」) › typed 「Can you change one of the characters to look older?」 at 16:24:52. Iris answered 「Which
  character would you like to make look older?」 with 3 chips: 「Leo (head cook)」, 「Maya (recipe partner)」, 「Sam
  (prep & front-of-house)」, and no 「More ideas」. One step further: tapping Maya returned 「Updating Maya's appearance
  to look older.」 → 「Updated Maya's details across the outline.」. Other clarifying questions seen on the way: the
  format question showed all its options (7 languages, 2 caption choices) with no collapse.
- Evidence: `2611301_P0331_change_character_3chips.png`, `2611301_P0331_q1_format.png`.
- For the user: the filed Expect also asked for the spec wording 「Sure! Which character would you like to change?」.
  RD's Solution says the wording comes from the engine and is not changed. Per verify.md rule 4 the Solution sets the
  expectation, so this is OK on the chips; the wording difference is listed here for you.
- Side effects: none seen. The 3 rows are legible, evenly spaced, and nothing is clipped. Places checked: the
  change-character question and the format question.

## DRA262611P0292 — Fail on the Solution's "every failed status" branch (the filed server-failure path was not reachable)

- RD note: a failed task's card kept the grey placeholder and the source path was not kept on the task → keep the
  source path and, for every failed status, show the failed card per Figma: source frame with the 「Error」 mask, date
  only (no length), and 「View Details」 (same change as P0083).
- Done (Wi-Fi toggled only with `device-android.ts wifi`, restored on):
  1. Home during 「Video uploading…」 at 0% (14 s 1080p50, ◆30, 16:03). Reopened: no charge (28755). Card: source
     frame + 「Error」 + 「2026/12/01」 + **Retry**.
  2. Wi-Fi off during the transcode (1:30 1080p, ◆180, 16:06). The app moved to Recent with the toast 「Something went
     wrong on the server. Please try again later.」, no charge. Card: source frame + Error + date + **Retry**.
  3. Wi-Fi off at 22% upload (1:30, 16:09). Session created 16:09:12 (charged 180), S3 upload broke 16:09:15. Card:
     source frame + Error + date + **Retry** (filled blue).
  4. Cancel at 0% while the upload stalled (16:16; see *Other observations* 3), then Leave. No charge. Card: source
     frame + Error + date + **Retry**.
  5. Cancel at 21% upload › 「Leave」 (session 16:19:34, Leave 16:19:37, charged 30). Card: **grey placeholder**,
     「2026/12/01 · 0:15」 (length shown) and **Retry**. Unchanged at 17:01 and 17:42.
- Why Fail: RD's Solution says every failed status shows 「View Details」, and P0083's Solution says a task left during
  upload is marked failed with the same card. On this build all five failed cards show 「Retry」 and none shows 「View
  Details」. Card 5 still has the filed symptom: grey placeholder, no source frame, plus a length. The filed path itself
  (a task that fails on the server after upload, which gets 「View Details」) could not be produced: Android has no
  fault switch, and the only uploads either broke (Wi-Fi) or were cancelled.
- For the user: whether cards 1–5 count under P0292 or under P0083 (the other phone's verdict on P0083 is not known
  here) is your call. If they belong to P0083, P0292 becomes Hold (filed path not reached).
- Evidence: `2611301_P0292_recent_after_home.png`, `2611301_P0292_offline_result.png`,
  `2611301_P0293_offline_upload_result.png`, `2611301_P0079_recent_after_cancel.png`,
  `2611301_P0292_recent_1701.png`, `2611301_P0292_recent_final.png`, `P0292_P0293_log.txt`.
- Side effects: the 「Error」 mask is legible on light and dark frames (white icon and word). On card 3 the Retry button
  is filled blue while the others are outlined, with no visible reason (*Other observations* 4).

## DRA262611P0293 — Hold

- RD note: View Details on ApplyFail opened 「Need Help?」 and on ClientError opened nothing → both now open 「An Error
  Has Occurred / Credits have been refunded…」.
- Done: every failed card this build made (the five above, including the client-side upload failures 2 and 3) shows
  「Retry」, so there was no 「View Details」 to tap. Tapping Retry on card 3 (16:11, again at 17:01 after a restart)
  restarted 「Upload to S3」 in the background at about 35 KB/s. It never finished, the card stayed 「Error / Retry」,
  and no View Details card appeared. The 「Unfinished Task」 dialog's 「Continue」 only opens Recent. Recent holds no
  older server-failed task: the 11-30 reinstall cleared the list, which has only today's 5 failures and 2 completed
  11-30 tasks.
- Not reachable without a server-side failure (ApplyFail) or a ClientError card that offers View Details.
- Evidence: `2611301_P0293_offline_upload_result.png`, `2611301_P0293_retry_tap.png`,
  `2611301_P0293_unfinished_task_dialog.png`, `P0292_P0293_log.txt`.

## DRA262610P0417 — Hold

- RD note: a regenerate the user left (X → Leave anyway) ended `final_state=cancelled` and was still treated as a
  failure (debug toast + server-error toast) → a stopped regenerate shows no error toast; a real failure (offline)
  still shows the error. Impact: scene image regenerate and video room refilm, X → Leave anyway.
- Done: a new drama reached the storyboard (6 scenes, 16:28–16:41). On this build the scene viewer (tap a scene or
  View more) is read-only, with no Edit. 「Edit › Regenerate Image」 appears only on a failed scene (KF-028), and no
  scene failed.
  - Tried to make a scene fail: a chat revision (「In scene 5, have Sam carry a tall stack of clean bowls…」 → 「Script
    updated! Regenerate the storyboard to match? ◆4」 › Generate) with Wi-Fi off at the prompt step (16:45:25). The
    whole turn failed with the card 「You're offline. Check your connection and try again.」 / 「Try again」, and two app
    toasts (text not captured). This is the real-failure branch: an error is still shown, as before. Retried online,
    the turn only rewrote the beats (「The storyboard beats and preview narration have been updated.」), regenerated no
    image and charged nothing.
  - The RD-named other way: the video (Standard, Preview 30 s) came back with 「2 scenes couldn't be generated.」 ›
    「Fix scenes」 › 「Couldn't create video / Edit」 › 「Regenerate Clip ◆75」. Tapping it (17:40:58, and again at
    17:41:26 after editing the description) returns to the same 「Couldn't create video」 screen with no progress and
    no charge. The engine turn goes straight to `final` (`P0417_log.txt`). So no refilm runs, and there is no X /
    Leave anyway to press.
- Hold: neither path into the changed code (scene image regenerate, video refilm) could be started on this build.
- Evidence: `2611301_P0417_offline_regen_result.png`, `2611301_P0417_fix_scenes_card.png`,
  `2611301_P0417_refilm_in_progress.png`, `2611301_P0417_video_stuck_making.png`, `P0417_log.txt`.

## Other observations (not filed; dedupe before filing)

1. **8K tile overlay text (P0101 side effect).** In Video Enhance's Add Media the greyed 8K MP4 shows 「Unsupported File
   Format」 over its thumbnail. The real limit is the resolution, as the toast 「…Try one up to 4K.」 says.
   `2611301_P0101_addmedia_grid.png`.
2. **P0079 data (out of scope, kept for information).**
   - Home during the transcode: no charge, and the app never created a session.
   - Wi-Fi off during the transcode: no charge.
   - Wi-Fi off at 22% upload: −180 at 16:09 (session created right before upload).
   - Cancel › Leave at 21% upload: −30 at 16:19 (the dialog says 「…the credits will not be restored」).
   - Neither −180 nor −30 had been refunded at 17:42 (Credit Details: no 「Generation failed, credits returned」 row for
     them). Balances: 28655 (15:57) → 28755 (+100 Pro bonus) → 28575 → 28545.
   - `2611301_P0079_*.png`, `2611301_credit_details_final2.png`, `P0292_P0293_log.txt`.
3. **Retry on an upload-failed card stalls the uploader.** Retry restarts 「Upload to S3」 silently (about 35 KB/s, no
   finish in 5+ min). The card keeps 「Error / Retry」 with no progress. While it runs, a new Enhance hangs at 「0%」
   after its transcode (no 「Create session」) until the app is force-stopped (16:16–16:18). That task was cancelled
   with no charge.
4. **Recent cards.** Retry is filled blue on one failed card and outlined on the others. 「Unfinished Task — resume now,
   or complete it later in AI Creation Task?」 appears on every Video Enhance entry, and Continue only opens Recent.
5. **Selected Length rounds up.** On the panel a 6.05 s clip shows player 「00:06」 but 「Selected Length 00:07」, and a
   14.26 s clip shows 「00:14」 / 「00:15」. `2611301_P0101_4k_panel.png`.
6. **AI Mini Drama Storyboard Preview failed.** The TTS tool returned `generation_failed - Error 4000`, and the preview
   reads 「Storyboard preview unavailable. Some credits were refunded.」 with 「Retry ◆1」; +1 was refunded.
   `amd_storyboard_done.png`.
7. **AI Mini Drama video charged twice.**
   - Leaving during 「Preparing video generation」 and reopening from History started preparation again.
   - Credit Details then shows 4 × −75 (two at 16:59 and two at 17:09; 300 for one 30 s Preview, 28515 → 28215).
   - The chat card stayed 「Making your video…」 for 40+ min, even after an app restart, while the Launcher banner said
     「Good news! Your "Final Bowl" is ready.」.
   - The result has 2 failed scenes, and no refund row had appeared by 17:42.
   - `2611301_credit_details_final.png`, `amd_video_done2.png`, `banner_view_close.png`.
8. **「Regenerate Clip ◆75」 does nothing** (the P0417 entry above): no charge, no job, the clip stays 「Couldn't
   create video」, and Export Full Video stays disabled.
9. **Chat revision dropped the storyboard card.** After the scene-5 revision the chat no longer shows the 「Here's your
   storyboard」 card, and it went straight to video settings with no image regenerated.

## Housekeeping

- APK cache: kept 2611301 and 2611251; moved `~/.spec-agent-v2/android/apks/2611231` (1.2 GB) to the Trash.
- Logs pulled (`logs/verify-20261201-174256/`), logcat capture stopped, Wi-Fi on, browser pane tab closed.
- The app on the phone is now the re-signed debuggable 2611301 with the Pro test subscription. Nothing filed, no
  comments, no QR, no commit.

## QR

Filed QR261201-0045 (2026-12-01): P0101 OK, P0331 OK. P0292, P0293, P0417 left off (Hold). See qr-receipt.json.

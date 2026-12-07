## Segment C — Samsung SM-A5360 (R5CTB22S05Y), Android 15, 1080 × 2400, 450 dpi

- **Build:** 16.9.0.2612021 (`device-android.ts build`: versionCode 2612021, installed 2026-12-02 15:27, re-signed
  debuggable, so view data was read with `android-viewdump.ts`).
- **Server:** Stage (yellow Launcher bar, `[AID]Stage_Server`).
- **Account:** `cltqauiap2@gmail.com (Premium)`. At the segment start the ☰ menu showed 「Upgrade」 (Free: the 12-01 Pro
  test subscription had lapsed). Video Enhance needs a paid tier, so the Pro test subscription was bought again at
  15:33 on the Google Play test sheet (「Test card, always approves」, "This is a test subscription … You will not be
  charged", `C/screenshots/gplay_test_sheet.png`). After it the menu had no 「Upgrade」.
- **Wi-Fi:** 17F_QA_Wifi_5G, toggled only over USB (`device-android.ts wifi`, plus one on-device
  `cmd wifi set-wifi-enabled disabled` fired by a logcat watcher), on at the end.
- **Credits:** 27942 at the start. Spent: −30 (14 s upload failed), −4 × 4 (3 s Enhance tasks), −70 (ITV Kling 4.0
  5 s), so 27826 at 16:14 before refunds.

| Bug | Verdict | One line |
| --- | --- | --- |
| DRA262611P0113 | **FIXED** | The preview follows the left handle, right handle and playhead while dragging (no stall at 0). It shows the exact frame about 0.3 s after release (recorded). |
| DRA262611P0292 | **NOT FIXED** (one failed status) | Fixed for the filed path: the apply-failed card shows the source frame, 「Error」, the date only and 「View Details」. A task left during upload shows that card after about 2 minutes, with only a short grey-placeholder phase. One failed status still differs: an upload broken by Wi-Fi shows 「Error」 and the source frame, but 「Retry」 instead of View Details. |
| DRA262611P0293 | **FIXED** | 「View Details」 on a card whose apply-effect request failed on the client opens 「An Error Has Occurred / Credits have been refunded…」 with OK, not 「Need Help?」. |
| DRA262611P0411 | **FIXED** | 「Delete」 is t11sp Medium (500): 34 px = 11 sp at font scale 1.1. |
| DRA262611P0414 | **FIXED** | 「Cancel」 is t14dp Medium (500), #FFFFFFFF, and stays white in system light mode. |
| DRA262611P0415 | **FIXED** | Edit mode hides the notice and keeps the row height. It shows 「Select All｜Cancel」. Select All skips generating tasks, 「Deselect All」 clears the selection, and Delete removed only the one throwaway task. |
| DRA262611P0417 | **FIXED** | A bottom bar sits behind Delete: fill #16191D with a #363B43 top line (2 px = t1dp). |
| DRA262611P0421 | **FIXED** | A selected card has a 2 dp #2589FE outline over a #4D000000 (30 %) mask. My Artwork's recent list has no select mode, and its cards are unchanged. |
| DRA262611P0284 | **FIXED** | Thai clip toolbar 「เครื่องมือปรับปรุงวิดีโอ AI」 shows whole on two lines (25 px = t9dp, lineCount 2 / maxLines 2). The panel title (whole, two lines) and the fps chips are fine. |
| DRA262611P0377 | **FIXED** | In Arabic, Persian and Hebrew, the Recent task title and the cloud notice are left-aligned and the text still reads right to left. Video Enhance and Image to Video were checked. |

### DRA262611P0113 — FIXED
- Steps: Video Enhance › Add Media › `spec-agent-v2-ve-real` 15:01 360p countdown clip (the burned number = 15:00 − source
  time) › panel. Dragged with `fingerdrag` (40 steps, about 3 s each) while `adb screenrecord` ran: the left handle
  forward, then back; the playhead knob forward; then the right handle back. Frames were sampled at 4 fps and 10 fps.
- What happened: at every sampled frame the preview moved with the handle, and it never stayed at 00:00:
  - Left handle 00:43 → preview 14:34 (source 0:26); 01:28 → 13:41.
  - Playhead 03:04 → 12:12.
  - While moving, the preview trails the handle by about one sample (≈0.25 s of wall time, 10–20 s of source at that
    drag speed).
  - On release it lands exactly: left handle 05:52 → 9:08 (= 5:52); playhead 07:30 → 7:30; left handle back to 01:58
    → 13:02.
  - Right handle released at 04:46 (wall 12.05 s): the frame showed 10:03 for 3 samples at 10 fps, then 10:13
    (= 4:47). So the exact frame arrives within about 0.3 s, as RD's assessment says.
- Evidence: `16.9.0.2612021_DRA262611P0113_01_left_handle_drag_frames_4fps.png`,
  `…_02_left_handle_released_exact.png`, `…_03_playhead_and_right_handle_drag_frames_4fps.png`,
  `…_04_right_handle_release_10fps.png`. Recordings: `C/recordings/c_p0113_a.mp4`, `c_p0113_b.mp4` (local).
- Timing note: this is a re-signed debuggable build (dex unchanged), on a mid-range phone.
- RD note: every drag step asked for an exact frame, decoded in turn, so the preview stalled at source 0 → ExoPlayer
  scrubbing mode while the playhead, a trim handle or the selection is dragged; seeks replaced by a newer one are
  skipped; the exact frame is shown on stop.
- Side effects: none seen. Places checked: the 「Selected Length」 value and the bubble time follow the drags; the
  Enhance price updates (480 → 362 credits); the trim track thumbnails are unchanged.

### DRA262611P0292 — NOT FIXED on the Solution's "every failed status" branch (filed path fixed)
- Steps: four ways to fail a task were tried on this build:
  - Home during upload, 15:36: the upload continued. 2612021 no longer fails a task on Home (12-01 it did).
  - Wi-Fi off at upload, 15:38, 14 s 1080p50, ◆30: S3 `Broken pipe`.
  - Wi-Fi off during processing, 15:46: polling stopped after `CONNECT: 502`. The card stayed 「Processing… 4 minutes
    left」 until the next launch, then completed.
  - App force-stopped mid-processing, 15:42: the task completed on the server, with the 「Good news!」 banner.
  Then two more:
  - **Wi-Fi off the instant the S3 upload finished.** An on-device logcat watcher turned Wi-Fi off 87 ms after
    `upload response code->200`. `Apply Effect: start` then failed with `IOException: Required SETTINGS preface not
    received`. This is a task that failed after upload, the filed kind.
  - **Cancel › Leave during upload**, 16:13, ◆4, charged. The dialog says the credits will not be restored.
- What happened:
  - **Apply-failed card (filed path): fixed.** Source frame with the 「Error」 mask, 「2026/12/02」 with no length,
    and 「View Details」 (outlined).
  - **Upload-broken card (Wi-Fi off):** source frame, 「Error」, date only, but **「Retry」**, not View Details.
  - **Left-during-upload card (Cancel › Leave):**
    - At first (16:14) it showed the grey placeholder, 「2026/12/02 · 0:04」 and 「Retry」, the same as 12-01's card 5.
    - By 16:16 it had become the proper failed card: source frame, 「Error」, date only, 「View Details」.
    - Its View Details opens the refund dialog, although Leave's dialog said the credits will not be restored.
    - So the grey placeholder is now a phase of about 2 minutes while the upload stops, not the end state (P0083's
      Solution: marked failed after its upload stops).
- Why NOT FIXED: RD's Solution says that *every* failed status shows the source frame, the Error mask, the date only
  and View Details. The Wi-Fi-broken upload card (failed, 「Error」 mask on its frame, charged ◆30 at session create)
  still offers 「Retry」, not View Details. That still held at 16:16, 38 minutes later. Spec R-140 / R-142: a failed
  card has 「Error」 and 「View Details」, and there is no Retry.
- For the user: this card is also DRA262611P0083's area (P0083's Solution names "tapping Enhance with no network",
  and P0083 failed on QR261201-0023). If you count the network-broken upload under P0083 only, every other failed
  status passes here and P0292 is FIXED. The grey placeholder (P0292's filed symptom) is no longer the end state of
  any card.
- Evidence: `16.9.0.2612021_DRA262611P0292_01_upload_failed_card_retry.png`,
  `…_02_apply_failed_card_view_details.png`, `…_03_leave_during_upload_grey_placeholder_retry.png` (16:14),
  `…_04_leave_card_becomes_error_view_details.png` (16:16), `16.9.0.2612021_DRA262611P0292_log.txt`.
- RD note: a failed task's card kept the grey placeholder, and the source path was not kept → keep the source path;
  for every failed status show source frame + Error mask, date only, View Details.
- Side effects: on the fixed card the 「Error」 icon and word are legible over a dark source frame, and View Details is
  not clipped.

### DRA262611P0293 — FIXED
- Steps: the apply-failed card above (Apply Effect request failed on the client after the upload) › 「View Details」.
- What happened:
  - Offline, the first tap only shows the toast 「No connection available. Check your network connection and …」.
  - Online, it opens 「An Error Has Occurred」 / 「Credits have been refunded. The server may be busy. Please try again
    later or use a different video.」 / 「OK」. OK closes it and Recent stays.
  - 「Need Help?」 never appeared.
- Not seen: a card the server itself failed (`applyEffect status: Error`, or a 401). Android has no fault switch, so the
  enum this card got is not logged. It is the Apply Effect failure that RD's ApplyFail / ClientError branch names.
- Refund: the balance went from 27834 to 27830 for this task (−4) and was still 27830 → 27826 (the next task) at
  16:14. The refund the dialog promises had not arrived when last read (see the end of this file).
- The left-during-upload card's View Details (16:16) opens the same refund dialog.
- Evidence: `16.9.0.2612021_DRA262611P0293_01_view_details_offline_toast.png`,
  `…_02_view_details_refund_dialog.png`, `…_03_leave_card_view_details_dialog.png`,
  `16.9.0.2612021_DRA262611P0293_log.txt`.
- RD note: View Details on ApplyFail opened 「Need Help?」 and on ClientError opened nothing → both open the refund
  dialog.
- Side effects: the dialog text is whole and legible, and OK works.

### DRA262611P0411 / P0414 / P0415 / P0417 / P0421 — Recent task edit mode — all FIXED
- Steps:
  - Video Enhance's Recent task page (「Manage」), with one generating task, completed tasks and failed tasks.
  - Image to Video's Recent task page (「Select」), with one Kling 4.0 task generating (◆70, 16:09).
  - The view data was read in edit mode and with every card selected (`C/viewdump-edit-mode.json`,
    `C/viewdump-selected.json`).
- **P0411:** 「Delete」 `text_delete` is t11sp, roboto_medium (weight 500), 34 px at scaled density 3.094 = 11 sp.
  Colour #FFFFFF, or #4DFFFFFF while disabled.
- **P0414:** 「Cancel」 is t14dp (39 px = 13.9 dp), weight 500, #FFFFFFFF (textPrimaryHigh_dark_mode). With system
  light mode (`cmd uimode night no`, restored) it stays white on the dark page.
- **P0415:**
  - The notice is hidden and 「Select All｜Cancel」 shows, with a 1 dp divider. The first card stays at y 466 px in both
    modes, so the row height is kept.
  - Select All checks the 4 finished and failed tasks and skips the 「Processing…」 task. On Image to Video it selects
    nothing while the only task is generating, and Delete stays disabled.
  - 「Deselect All」 clears every checkbox.
  - Delete with only one throwaway task selected (my 15:40 3 s Enhance result) › 「Permanently Delete」 › Delete
    removed that one card. Normal mode comes back with the notice.
- **P0417:** `deleteBar` LayerDrawable: #FF363B43 base, with #FF16191D inset 2 px from the top. On screen: rows
  2031–2032 (55,59,66), then the fill (23,25,29).
- **P0421:**
  - The selected card shows `view_selected`: a 6 px (2.13 dp) #FF2589FE stroke, radius 8 dp.
  - `view_mask` is #4D000000 (30 %).
  - The outline is drawn 6 px wide on screen.
  - My Artwork › Recent › View More is a plain list with no Select or Manage, and a long-press opens the result. Its
    cards are unchanged, with no outline or mask.
- Evidence: `16.9.0.2612021_DRA262611P0411_01_delete_label_edit_mode.png`,
  `16.9.0.2612021_DRA262611P0414_01_cancel_white_medium.png`, `…P0414_02_light_mode_cancel_white.png`,
  `16.9.0.2612021_DRA262611P0415_01_normal_mode_notice.png` … `_05_after_delete_one.png`,
  `…P0415_06_itv_select_all_skips_generating.png`, `16.9.0.2612021_DRA262611P0417_01_bottom_bar.png`,
  `…P0417_02_bottom_bar_zoom.png`, `16.9.0.2612021_DRA262611P0421_01_selected_card_blue_outline.png`,
  `…P0421_02_outline_zoom.png`, `…P0421_03_myartwork_recent_no_select_mode.png`,
  `…P0421_04_itv_selected_card.png` (the Image to Video Kling 4.0 card, finished at about 16:16, selected the same
  way; kept, not deleted).
- RD notes:
  - P0411: 9sp Regular → 11sp Medium.
  - P0414: 16dp blue Regular → 14dp Medium #FFFFFF, dark-only page.
  - P0415: only Select↔Cancel swapped → notice hidden with its height kept, Select All / Deselect All, generating tasks
    skipped.
  - P0417: no bar → #16191D bar with a 1dp #363B43 top line.
  - P0421: 50 % mask with a grey outline → 2dp #2589FE outline over a 30 % mask.
- Side effects: none seen. Places checked:
  - the Select All / Cancel row does not overlap the title, and the divider is centred;
  - the Delete bar does not cover the last card's content (the list scrolls above it);
  - Delete is disabled with nothing selected;
  - the generating card has no checkbox and no mask;
  - the failed card's Error mask stays legible under the selection mask;
  - both rooms (Video Enhance, Image to Video) use the same edit mode.

### DRA262611P0284 (THA) — FIXED
- Steps: app language th-TH (`device-android.ts locale th-TH`, per-app on Android 15; system font scale 1.1).
  Project › New (3 s clip) › select clip › 「ปรับปรุงประสิทธิภาพ」 › the AI Video Enhance tool, then the tool's panel.
- What happened:
  - The clip toolbar label shows 「เครื่องมือปรับปรุง / วิดีโอ AI」, whole on two lines with 「AI」 visible. View data:
    25.0 px = t9dp, lineCount 2, maxLines 2.
  - The neighbours 「แก้ไขการสั่น」, 「AI สี」 and 「อัพสเกลเลอร์วิดีโอ AI」 are the same 25 px and fit, on 1, 1 and
    2 lines.
  - The panel title 「เครื่องมือปรับปรุงวิดีโอ AI」 is whole on two lines, clear of the preview.
  - The fps chips 「30fps / 60fps / 120fps」 sit on one line and stay clear of the Enhance button after scrolling.
- Evidence: `16.9.0.2612021_DRA262611P0284_01_th_clip_toolbar_label_two_lines.png`, `…_02_th_clip_toolbar_label_zoom.png`,
  `…_03_th_ve_panel_title_two_lines.png`, `…_04_th_fps_chips_one_line.png`, view data
  `C/viewdump-th-cliptoolbar.json`.
- RD note: on phones narrower than 400 dp the Thai label needed 3 lines at t10dp, maxLines 2 → Thai clip toolbar
  labels at t9dp.
- Side effects: the other Thai labels in that submenu are 1 dp smaller and fit. No clipping or overlap was seen.

### DRA262611P0377 (ARA / FAR / HEB) — FIXED
- Steps: `locale ar-EG`, `fa-IR`, `iw-IL` (per-app) › Video Enhance › Recent task page. In Hebrew, also Image to Video's
  Recent task page (empty state).
- What happened:
  - In all three languages the title (`recent_task_title`) starts at the left, beside the back chevron, and the cloud
    notice is flush left on both lines. The words still read right to left.
  - The Image to Video title in Hebrew is left too.
  - The page layout is not mirrored, which is expected (KP-151).
- Evidence: `16.9.0.2612021_DRA262611P0377_01_ar_recent_title_notice_left.png`, `…_02_fa_…`, `…_03_he_…`,
  `…_04_he_itv_recent_title_left.png`, view data `C/viewdump-ar-recent.json`.
- RD note: LTR-only app with start gravity, so RTL text drew at the right → title and notice forced left; English
  unchanged.
- Side effects: English is unchanged, checked after `locale reset`. See *Other observations* 3 for the card names.

### Other observations (not filed; dedupe before filing)
1. **A stalled Video Enhance upload blocks other AI features' network calls.**
   - Retry on the upload-broken card (15:50) restarted 「Upload to S3」, which did not finish in 17 minutes.
   - The whole time, Image to Video's Model list and inspirations stayed empty and Generate stayed disabled, across
     two re-entries and a per-app language change.
   - After force-stopping the app (16:07) the models loaded at once (Kling 4.0).
   - Same family as 12-01 observation 3. Evidence: `C/screenshots/itv_model.png`, `itv2.png`, `itv4.png`.
2. **The Wi-Fi-off-during-processing card freezes.**
   - Polling stopped after one `CONNECT: 502` and never resumed when Wi-Fi came back.
   - The card stayed 「Processing… 4 minutes left」 for about 20 minutes until the app was restarted, then showed the
     result.
3. **RTL card text.** In ar / fa / he, the task name and the 「… minutes left」 line inside cards are right-aligned,
   while the title and notice are now left-aligned. This was outside P0377's Solution (title and notice). Layout
   mirroring is never a fail (KP-151); this is the alignment of label text only.
4. **My Artwork › Recent notice reads 「1 year」** (lowercase). Video Enhance's own Recent page reads 「1 Year」. This is
   for segment A's P0405, which owns this string. Evidence: `C/screenshots/myartwork_recent.png`.
5. **「Selected Length」 rounds up** (3.2 s clip shows 「00:04」, the player 「00:03」), the same as 12-01 observation 5.
6. **Leave during upload charges and keeps the charge** (−4 at 16:13, dialog says so). This is P0079 / P0083 territory.
7. **The Home key no longer fails an upload** (it continued at 31 %). This differs from 12-01. P0083's Solution may
   explain it.

### Restored and left on the phone
- Restored and checked at 16:17:
  - Wi-Fi on (17F_QA_Wifi_5G);
  - app language back to the system locale (per-app locales `[]`, system en-US);
  - system dark mode on again (`cmd uimode night yes`, after the light-mode check for P0414);
  - font scale 1.1, as found;
  - logcat capture stopped, and logs pulled to `C/logs/C-20261202-161718/`.
- Left on the phone:
  - the Pro test subscription (Premium);
  - new Recent tasks from this segment: Video Enhance 3 s results, two failed cards with View Details, the
    Wi-Fi-broken 14 s card with Retry; Image to Video 「Custom 1」 (Kling 4.0);
  - a new project with the 3 s clip (made for the Thai toolbar check).
- Deleted: one throwaway Video Enhance result, my own from 15:40 (P0415).
- Refunds not yet seen: the dialogs say 「Credits have been refunded」 for the apply-failed task (−4, 16:10) and the
  left-during-upload task (−4, 16:13). The balance was still 27826 at 16:16. The Wi-Fi-broken 14 s task (−30, 15:36)
  shows Retry, with no refund. Read Credit Details later to confirm (KP-007 / P0079 area).

CHECKPOINT C done 2026-12-02 16:18

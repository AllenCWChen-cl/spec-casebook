## Segment B — Sony Xperia 10 III (HQ61563393), Android 12

- Build: 16.9.0.2612021 (versionCode 2612021, debuggable re-sign), checked with `device-android.ts build`.
- Server: Stage (Launcher toolbar `[AID]Stage_Server`, yellow bar).
- Account: acda.test7@gmail.com (Free) — ☰ menu shows the account with the 「PowerDirector Pro · Upgrade」 upsell card.
- Credits: 110 at start; one 200-credit test purchase (Google Play 「Test card, always approves」, test order) at 16:01.

### DRA262610P0333 — FIXED
- Steps: new chat 「Two rival street food vendors…」 › English, no captions › outline › cast from the library (Mei, Raj) ›
  「Please update Raj's look: give him a white chef apron and a red bandana.」 › 「Update characters • 1 character」 ›
  Generate (◆4); also on 「Family ties」 (storyboard already made) with a look change for Ben.
- What happened: during the turn the card reads 「Working on it...」; the result is headed 「Here's your updated cast.」
  with a new Story Outline & Characters card (Raj in apron and bandana), then 「Your characters' looks are updated!
  Ready to create the storyboard?」 with Create storyboard. The first-cast turn kept its own text (「The characters
  look great! Ready to create the storyboard?」). On 「Family ties」, where a storyboard already existed, the same turn
  showed 「Working on it...」 and 「Here's your updated cast.」 and then 「Characters updated! Regenerate the storyboard
  to match?」, the spec's own line for a cast changed after the storyboard (board-notes l.45, TC-103).
- Evidence: `16.9.0.2612021_DRA262610P0333_05_first_cast_keeps_own_question.png`, `_06_update_card_new_drama.png`,
  `_07_working_on_it_new_drama.png`, `_08_heres_your_updated_cast_new_drama.png`, `_09_looks_updated_ready_storyboard.png`,
  `_04_question_after_storyboard.png` (Family ties branch).
- RD note: the 「Update characters」 turn was not recognised, so engine texts and the first-cast heading showed → the
  turn now shows 「Working on it...」, 「Here's your updated cast.」 and the looks-updated question; other turns keep
  their texts. Confirmed on both branches.
- Side effects: none seen (places checked: progress card, result heading, Characters Result card with both slots and
  Replace icons, Create storyboard card ◆23 「You'll have 79 left」 legible on the blue card; ◆4 charged 106 → 102 as the
  card said; first-cast question unchanged).

### DRA262610P0417 (AI Mini Drama) — FIXED (scene regenerate); video room refilm not reachable
- Steps: drama 「Shared Fire」 › 「Please regenerate the image for Scene 3.」 › Create storyboard ◆3 › Generate, Wi-Fi
  off as the host TextToImage call started (15:56:13), on 25 s later → Scene 3 failed for real; Scene 3 › 「Couldn't
  create image」 Edit › Done › 「Regenerate Image ◆7」 › X › 「Stop and lose your credits?」 › 「Leave anyway」 (screen
  recorded); then the same Regenerate Image with Wi-Fi off 6 s in (real failure); then Lease Line › video room.
- What happened:
  - User stop: the log shows `cancel_turn -> 0`, `turn_complete: final_state=cancelled`, 「discarded reply after user
    cancel」 and **no** `MiniDramaFail` line; the chat came back with Scene 3 still on its retry thumbnail and no toast
    of any kind in the 18 s recorded after Leave anyway (no 「MiniDrama FAIL」 debug toast, no server-error toast).
    Credits 79 → 76 (the dialog says spent credits are not refunded).
  - Real failure (offline during Regenerate Image): `MiniDramaFail: [scene regenerate] … Failed to read connection`
    is still reported and the scene page shows 「Couldn't create image / Something went wrong. Give it another try.」
    with Edit; nothing charged (76 stayed). The offline storyboard step likewise left Scene 3 failed with the
    retry thumbnail, ◆3 not charged.
  - Video room refilm: the Lease Line video room has only Full Edit, Export Full Video, the clip strip and Save to
    gallery; tap and long-press on a clip offer no 「Regenerate Clip」 / refilm, as on 12-01. A refilm entry likely
    needs a failed clip (like Regenerate Image needs a failed scene); not made (a video generation with a clip failing
    for real), so the refilm branch is unchecked.
- Evidence: `16.9.0.2612021_DRA262610P0417_01_scene3_failed_offline.png`, `_02_scene3_couldnt_create_edit.png`,
  `_03_regenerating.png`, `_04_stop_dialog.png`, `_05_after_leave_anyway_no_toast.png`, `_06_leave_recording_1fps.png`
  (frames 1 s apart from Regenerate to 18 s after Leave anyway), `_07_offline_regenerate_error.png`,
  `_08_video_room_no_refilm.png`; log `16.9.0.2612021_DRA262610P0417_log.txt`; recordings in `B/recordings/`.
- RD note: leaving a regenerate (cancelled turn) was treated as a failure → debug toast and server-error toast →
  a user stop is no longer a failure; real failures (offline) still show the error. Both branches confirmed for scene
  image regenerate, the path the bug was filed on.
- Side effects: none seen (places checked: Stop dialog texts and buttons, chat after leave, failed scene card and
  its Edit / Regenerate Image page, offline error on the scene page, credit balance).

### DRA262610P0356 — NOT FIXED (chat Video Result card); video room path still blocked
- Steps: History › 「Lease Line」 (preview video) › 「Create the rest of the video (75 sec)」 ◆225 → full 90 s video
  (16:12) › 「In the video, change scene 2 only: Mia picks up the keys from the floor.」 › Create storyboard ◆3 ›
  「Create the rest of the video (15 sec)」 ◆45 Generate at 16:15:14 (「Generating the final video scene.」) › during
  the update: the chat Video Result card's download icon (`image_mini_drama_video_download`) at 16:15:38 (before the
  clip was dispatched, 16:16:17) and again at 16:20:53 (after); the video room's download at 16:20:20; after the
  update ended (turn_complete 16:21:14) the card's download once more. Files compared under
  `Movies/cyberlink/PowerDirector/Mini Drama/` with a marker made before the run.
- What happened:
  - Card download during the update (tap 1): a blocking spinner for ~90 s, then 「Saved to Gallery」, and
    `Lease_Line - 1796199430367.mp4` (36,156,822 B) was written at 16:17:10, four minutes before the update finished.
    Tap 2 (during the update, after dispatch) wrote `Lease_Line - 1796199742299.mp4`, again 36,156,822 B (16:22:22).
    Expected: 「Your video is still updating. Try again when it's done.」 and nothing saved.
  - Video room download during the update: 「Your video is still updating. Try again when it's done.」, no file (the
    earlier fix holds).
  - After the update: the card download saved `Lease_Line - 1796199858576.mp4`, 35,738,150 B (the updated video, a
    different size from the two saved during the update, which are the old video).
  - Same symptom as the 12-01 Fail on 2611271 (Samsung A55); now also on the Sony with 2612021.
- Evidence: `16.9.0.2612021_DRA262610P0356_01_update_running.png`, `_02_card_download_spinner_during_update.png`,
  `_03_saved_to_gallery_during_update.png` (frame from `B/recordings/p0356_card_download_during_update.mp4`),
  `_04_video_room_still_updating_toast.png`, `_05_download_after_update.png`; log
  `16.9.0.2612021_DRA262610P0356_log.txt`; listings `B/p0356_ls_01_before.txt`, `B/p0356_ls_05_final.txt`.
- RD note: the earlier fix blocked downloads only in the video room; the chat Video Result card had no check → card
  download during an update now shows the still-updating toast and saves nothing. The card branch the Solution names
  still saves the old video.

### DRA262611P0403 — NOT FIXED
- Steps: AI Magic › My Artwork (after one Text to Image made so a feature row exists) › viewdump
  (`android-viewdump.ts dump`, debuggable build).
- What happened: the feature row title 「Text to Image」 (`tv_category`, layout `my_artwork_category_item`) is
  52 px (t18dp) #FFFFFFFF with typeface weight **700 bold** (`textStyle 0x1`, DEFAULT_BOLD); the 「Recent」 row title
  (`my_artwork_recent_item`) is the same. Expected Medium (500), size and colour unchanged. Size and colour are
  unchanged; the weight is still Bold. Same page from ☰ › My Artwork.
- Evidence: `16.9.0.2612021_DRA262611P0403_01_my_artwork_row_title.png`; viewdump excerpt
  `16.9.0.2612021_DRA262611P0403_log.txt` (full dump `B/viewdump/p0403_my_artwork_rows.json`).
- RD note: row title layout set to bold while Design uses Semibold (Medium on Android) → titles now Medium. Not on
  2612021.

### DRA262611P0404 — NOT FIXED
- Steps: Launcher › AI Magic (AI Magic tab selected) › viewdump; tap 「My Artwork」 (selected) › viewdump.
- What happened: in both states both header tabs `tv_ai_magic_title` and `tv_my_artwork_title` (layout
  `fragment_ai_magic`) are 46 px (t16dp) with typeface weight **700 bold** (`textStyle 0x1`). Colours are as before
  (selected #FFFFFF, unselected #8893A6) and the blue underline moves with the selection. Expected Medium (500) in
  selected and unselected.
- Evidence: `16.9.0.2612021_DRA262611P0404_01_ai_magic_selected.png`, `_02_my_artwork_selected.png`; viewdump
  excerpt `16.9.0.2612021_DRA262611P0404_log.txt` (dumps `B/viewdump/p0404_ai_magic_selected.json`,
  `B/viewdump/p0403_my_artwork.json`).
- RD note: both header tabs bold in every state → Medium in selected and unselected. Not on 2612021.

### DRA262611P0353 — FIXED
- Steps: AI Magic › My Artwork › 「Text to Image」 row › T2I list › image › preview ‹ ; again › system Back;
  list ‹ ; list system Back; then the Recent thumbnail › preview ‹ and system Back. Also entered from ☰ › My Artwork
  (same page).
- What happened: from the preview, ‹ and system Back both return to the Text to Image list (prompt, Select, the
  image, cloud notice); from the list, ‹ and system Back return to My Artwork; a preview opened from the Recent
  thumbnail closes (‹ and Back) straight to My Artwork.
- Evidence: `16.9.0.2612021_DRA262611P0353_01_t2i_list_from_my_artwork.png`, `_02_preview.png`,
  `_03_preview_close_returns_to_list.png`, `_04_list_back_returns_to_my_artwork.png`,
  `_05_recent_preview_closes_to_my_artwork.png`.
- RD note: preview Back/close closed the whole screen and skipped the T2I list → it returns to the list, the list
  to My Artwork; a Recent-thumbnail preview still closes to My Artwork. All three branches confirmed.
- Side effects: none seen (places checked: list header ‹ / Home / Select, prompt and copy icon, cloud notice, preview
  actions Add to Timeline / Image to Video, My Artwork Recent and Text to Image rows after each return).

### Other observations
- **Regenerate Image price vs. caption (AI Mini Drama scene page):** the button reads 「Regenerate Image ◆7」 while
  the caption under it says 「Charge 3 credits per image」; the user-stopped regenerate charged 3 (79 → 76).
  `B/screenshots/p0417_c3.png`. Not filed; worth a look against the spec.
- **Storyboard update removes the preview Video Result card:** on 「Lease Line」 (preview video only), the script
  change › storyboard regenerate took the preview 「Here's your drama.」 card off the chat, so a preview-only drama has
  no chat download during the following generation; with a full video the card stayed. Not a fail; noted for the
  P0356 repro (it needs a drama with a full video).
- **Video room refilm (P0417 impact area):** no 「Regenerate Clip」 / refilm control on a video room whose clips all
  succeeded (tap and long-press on clips), as on 12-01; a clip that failed for real was not produced, so the refilm
  branch of P0417's fix is unchecked.
- **AI Magic Text to Image with 0 credits** opened the PowerDirector Pro paywall, not a credit top-up; the credit pill
  offered 「Claim daily credits」 (3), which was used.

### State left
- App on the Launcher, English, Stage; Wi-Fi on (「17F-QAAPP-2.4G」); Stay awake unchanged (7); no other setting
  changed. Credits **0** (110 at start + 200 test purchase + 3 daily credits; spent 4 + 4 cast updates, 23 storyboard, 3 user-stopped Regenerate Image, 3 + 225 + 3 + 45 on Lease Line, 3 Text to Image; the offline storyboard and offline Regenerate Image charged nothing).
- New on the phone: dramas 「Shared Fire」 (Scene 3 still failed) and the updated 「Lease Line」 (full video), three
  `Lease_Line - *.mp4` files in `Movies/cyberlink/PowerDirector/Mini Drama/` (two saved during the update, one
  after), one Text to Image item. Marker files removed.
- Logs: `B/logs/B-20261202-163303/`.

CHECKPOINT B done 16:33

# Batch Editing Phase 2 (Android) — what the phone needs before a run

What a run needs on the phone or the account. Split from phd/batch-editing on 2026-12-02 (REQ-001); the phone, account, photo and network setup below is the same as Batch Editing's.

## Phone, app and account
- Phone: Samsung Galaxy S23 (SM-S9110, adb serial RFCW2198L7B, Android 16, 1080 × 2340), on USB, Stay awake on, no
  PIN. A Pixel 8a is also on adb: always pass the serial.
- PhotoDirector for Android 20.19.0 (90201900), installed 2026-11-09 (user: test this build). The Launcher shows the
  Test Server labels.
- Tier without signing in (user, 2026-11-09; KP-105): Edit Room › Settings › About, tap the backdoor button under ‹
  until the debug dialog opens, then 「set to subscriber」 on = Premium, off = Free; OK, close and reopen the app.
  Change no other debug option (never reset UUID or member token mid-round), screenshot before / after with UUID and
  token masked. Rows run as Premium; segment R1-g switches to Free and back.
- AI Enhance charges no credits (R-004): read the balance before and after, never buy credits.

- Second phone (round R2, 2026-11-11): Samsung Galaxy A53 5G (SM-A5360, adb serial R5CTB22S05Y, 1080 × 2400),
  same build 20.19.0 (90201900); Stay awake on.

## Photos in the gallery
| Photo | Used by | Notes |
| --- | --- | --- |
| At least 25 photos of mixed orientation | Picker, room, Enhance, Save rows | The phone's own gallery (≈3,000 photos) |
| Section 3 stand-ins ① – ④ in album 「Spec Agent v2」 (`/sdcard/Pictures/Spec-Agent-v2/`): `spec_agent_v2_s3_1_escalator_2x3_1706x2559.jpg`, `spec_agent_v2_s3_2_101_4x5_1576x1970.jpg`, `spec_agent_v2_s3_3_teacup_1x1_800x800.jpg`, `spec_agent_v2_s3_4_seascape_16x9_2730x1535.jpg` | TC-048 – TC-061, TC-149 | Generated 2026-11-09 at the exact sizes of PM's Section 3 photos (user approved stand-ins); grid every 100 px, coloured corner discs and a centre dot to read box positions. Select them in the order ① ② ③ ④. On the SM-A5360 regenerated 2026-11-11 at the same names and sizes (PIL: plain colour, 100 px grid, red / green / blue / yellow corner discs at top-left / top-right / bottom-left / bottom-right, white centre dot), pushed with `adb push` and a media-scan broadcast |

## Network
- Offline rows (TC-106 – TC-108) turn Wi-Fi off with `device-android.ts wifi off` only while adb sees the phone over
  USB; turn it back on right after and confirm the app is online.

## Phase 2 (27 1M) rows
- Build: a 1/M build (Filter, Text, Sticker, Background in the bottom bar). On an 11/E build (20.19.x) the phase-2 rows
  are Blocked `--as test-data` ("needs the 1/M build").
- Free tier for the paid-content rows (TC-047, TC-068, TC-079, TC-080, TC-088, TC-089): 「set to subscriber」 off in
  the About debug dialog (above); switch back to Premium after the group.
- Photos of people: at least 12 photos with one clear person each, for Background Art (TC-082 – TC-093): the
  phone's gallery, or stand-ins pushed to album 「Spec Agent v2」 and media-scanned.
- Two photos with no subject (a plain wall, sky or texture, no person or object in front): for TC-086, selected as
  photos 3 and 7. Stand-ins `spec_agent_v2_p2_nosubject_1.jpg`, `spec_agent_v2_p2_nosubject_2.jpg` may be generated (plain
  gradient) and pushed to `/sdcard/Pictures/Spec-Agent-v2/`.
- A small logo image (PNG with transparency) in the gallery, for ⊕ › 「Add Photo」 (TC-059).
- 「Don't show again today」 (TC-025, TC-026) holds for the rest of the day: run them last; TC-026 starts with
  `pm clear` and the phone's sign-in.
- TC-027 (the tick cleared at 00:00) runs right after TC-026: it sets the phone's date to the next day (Settings › Date & time, automatic off) and back to automatic at the end (phone settings for fixtures).
- Small batches for the delete rows: 3 photos (TC-013) and 2 photos (TC-018), picked from the same people photos.

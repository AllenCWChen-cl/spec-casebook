# Design pass — AIGC Watermark, Android, Samsung SM-A5560

Run: design check only (REQ-064), after R9. PowerDirector 17.0.0 (2612161), TR261216-0056, re-signed debuggable by
`android-viewdump.ts prepare` (dex unchanged). Phone R5CXA1FBTFJ, 1080 × 2340, font scale 1.0 for the captures, media volume 0.

Scope: the one Design board of the feature, 「2608_AIGC Watermark」 (3815:9037): both phone screens included (user, 2026-12-22,
「include all boards」). Its artwork frames (3819:9334, 3819:9343, 3819:9344) are not app screens. The other boards of the
Settings page belong to other features and are not read.

### 2026-12-22 18:00 Captures
Stage, signed out, Free, English, app in dark mode, both screens with view data: 3815:9038 (Menu), 3816:10317 (ⓘ sheet), TC-003.

- **Free tier:** the phone's Play account still held R9's Pro test subscription (bought 17:01), so the fresh install read Pro
  and hid 「Remove Watermark」 and the Pro banner. The Play Store was switched off (`pm disable-user com.android.vending`), the
  app data cleared and the app opened again: Free. The store was switched on again right after the captures. The banner's
  wording (「Upgrade」, no trial line) may come from that; it is another feature's part.
- **Afterwards:** original build reinstalled (`restore`), font scale back to 1.15, Play Store on. The app's local data was cleared.

### 2026-12-22 18:07 Check, two review passes, settle
11 differences agreed by both passes (2 on the Menu row, 9 on the info sheet), 0 questions; the user's decisions on the Design
tab come next. `check` was run once more after the builder pass only to record the build number; the candidates were
compared and are the same, so `builder.json` was re-dated, not re-judged. All values were also measured by the passes
themselves, as the check paired some items with views behind the sheet.

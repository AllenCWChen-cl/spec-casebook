# Observations — R1 (2026-12-04-r1-full)

- **O-1 (TC-001, TC-004).** The Launcher's shortcut grid differs by whether the CMS answered. With the CMS loaded
  (Stage, 17F-QAAPP-2.4G and 17F_QA_Wifi_5G when it worked) page 1 reads Image to Video (HOT), Character Motion Swap,
  「Cinematic Reel Creator」 (no badge), AI Mini Drama (NEW)… and the whole Launcher is the usual one (Create Your Own
  Drama, What's Trending). After a relaunch while 17F_QA_Wifi_5G was timing out (GW `SocketTimeoutException`, 16:47)
  the Launcher came up in another layout (banner 「Kling 4.0: Realistic Motion」, Recent Projects) whose grid read
  Video Edit by Chat (NEW), Image to Video (HOT), Character Motion Swap (HOT), 「Reel Creator」 (NEW), AI Mini Drama (NEW),
  AI Storytelling, Text to Video (NEW), AI Video Enhance — so the app's own fallback list already has the new name and
  badge, while Stage's CMS tile still reads 「Cinematic Reel Creator」 (KP-012). Evidence:
  screenshots/TC-004-launcher-after-relaunch.png, TC-001-launcher-p1.png. In that state 「Reel Creator」 opened a
  Home that stayed on a spinner (credit 「--」) until the network came back.
- **O-2 (TC-005, TC-013, TC-014).** Template survey on Stage (2026-12-04, preview names / label / length): Trending
  Paper Play, Color Rush, Retro Poster, Pixel Play, Fashion Edit, Show Time (all 「Photos & Videos」 1:00); Year-End
  Recap Cover Story, Golden Year, Memory Quest, Year in Pages, Tape Memories (「Photos & Videos」 1:00); Cinematic
  One-Take Shot, Handheld Camera, Micro Cinema, Time Lapse, Fast Cut (「1 Photo」 0:08), Horror Movie (「1 Photo」 0:10);
  Transitions Selfie Shake (「4 Photos」 0:04), Outfit Recap (「4 Photos」 0:10), Snap & Sway (「6 Photos」 0:06), Travel
  Recap (「3 Photos」 0:10), Walking Shift (「6 Photos」 0:06), One Shot Flow (「4 Photos」 0:10); Daily Memory Map, Retro
  Mode, Photo Diary, Crayon Days, Comic, Flashback; Sport Motion Scan, Full Motion, Neon Drive (all 「Photos & Videos」
  1:00). No template carries a 「2-10 Photos」 range label: the photo-range templates read 「Photos & Videos」, so the rows
  written for a 「2-10 Photos」 template use Paper Play. Whether 「Photos & Videos」 is the intended label for the range
  type is for review (TC-013). Swiping past a row's last template stays on it.
- **O-3 (TC-018).** The preview's mute is kept per template, not for the session: Paper Play muted, then Color Rush
  (which opened muted) unmuted, then back on Paper Play it was still muted while Color Rush stayed unmuted
  (TC-019-step1.png / step2.png). The spec says nothing on it (Q-6).
- **O-4 (R1-b, Add Media, A55, 2612041).** The stock tabs change with the app language: in English 「gettyimages | iStock」
  and 「Premium」, in zh-Hant a 「Pro」 badge over gettyimages, then iStock and 「Pexels」 (TC-051 picks,
  screenshots/R1-b-tc051-grid.png). Both show on photo-only types too (TC-025, Q-10).
- **O-5 (R1-b, Add Media).** An unusable photo is refused after the tap with the dialog 「Please choose another media
  file」 (Resolution 8000*6000px ~ 300*300px, Aspect ratio 1:2.5 ~ 2.5:1, ✓/✗ each); while it is up, further grid taps
  do nothing, so a recipe that taps the first tiles stalls when such photos sort first (TC-034, TC-051). The TC-034
  fixtures are hidden again (/sdcard/.casebook-hidden, `phone-settings.ts gallery … restore Pictures/spec-agent-v2`).
- **O-6 (R1-b, preview page).** System Back (and ‹) from the preview page of a 1-photo template opens Add Media
  first, not the template preview (Micro Cinema survey, TC-045).
- **O-7 (R1-c, TC-059, A55, 2612041).** PDRA's Pro subscription had lapsed by 2026-12-07 09:40 (Mine 「Free」, last tab
  「Mine」; R1-b at 09:16 had read Pro). On Free, 「Generate」 with too few credits (41 < 54) opened the 「PowerDirector Pro」
  subscription paywall ($1190/Year, $240/Month), not the credit page; on Pro (after a test subscription, 09:43) it opened
  the credit page. Which page a Free user short of credits should get is not in the spec (for PM with TC-059). The run
  bought the Pro test subscription (monthly_sub_usd6.99_202209, $240/5 min, 「Test card, always approves」), which added
  「Monthly Credit Bonus」 +100, and later the 50 pack (pdrm_50_credit_paiduser).
- **O-8 (R1-c, generation).** Only the 「Photos & Videos」 templates (Paper Play; credit feature 「CreativeReel」 in the
  feature list) fail at 「Generate」 with 「An error has occurred」 (TC-052). Cinematic (AICinematicShorts, Kling O3 Pro
  1080p, 6 a second) and Transitions (AITransition, Seedance 2.5 720p, 9 a second) generate, although each Generate logs
  the same `checkFeatureCredit … JsonSyntaxException` first (KP-067's note on 2612041 holds only for the CreativeReel
  templates). Results: Micro Cinema 1080 × 1920 8.04 s, Snap & Sway 720 × 1280 6.04 s, both with audio.
- **O-9 (R1-d, editor entries, A55, 2612041).** PDRA's Pro test subscription had lapsed again by R1-d (the editor's
  global AI Magic sheet shows 「Pro Only · Upgrade Now」, Auto Mosaic a Pro badge, My Credits 「Join the Pro」); the
  Reel Creator entries and generations did not depend on it (TC-086, TC-088). Test subscriptions renew on the short
  test cycle only while the sheet keeps them; a row that needs Pro buys it again.
- **O-10 (R1-d, credits and a refused generation).** (a) TC-091's first Travel Recap generation (Travel Recap 03,
  Generate 11:17:28, the same three photos TC-088 had generated) ended at 11:20:51 with the card 「View Details」 and the
  dialog 「Try Different Content / Credits have been refunded. Your content may violate our terms of service…」; the log
  has only `applyEffect status: Error null`; the 90 credits came back (390). A retry with the same photos (Travel
  Recap 04) generated. This is the moderation UI and refund TC-066 asks for, seen on content that is not a violation
  (ISS-RCAT-11). (b) The balance dropped 300 → 275 between 11:32 and 11:34 with nothing done on the phone: the Credit Details
  ledger lists 「Image To Video -25」 at 11:34, a feature this run never used, so another device on the shared PDRA
  account spent it (screenshots/R1-d-credit-details.png). The ledger names Travel Recap charges 「AI Transition -90」
  and the refund 「Generation failed, credits returned +90」 (11:20).

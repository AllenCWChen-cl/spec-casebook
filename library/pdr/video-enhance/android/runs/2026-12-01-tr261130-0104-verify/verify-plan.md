# Verify plan — TR261130-0104 (16.9.0.2611301, R10), ETHAN_HSU's 31 bugs

Build 2611301 from the TR's OneDrive (`CL_Deluxe.16.9.0.2611301_DRA261109-01_R10.zip`, MD5 checked), `adb install -r`
on both phones. Server: Stage (empty `/sdcard/cyberlink/PDR/testserver.config`, yellow Launcher bar), as every bug was
filed on Stage. Account: each phone's Google account through the app's account button (no password); read from ☰ at
setup with its tier. Filed descriptions: `bugs.md`; RD's newest resolve notes: `rd-resolve.txt` (all 31 have one);
eBug comments: `comments.txt`. Per-bug evidence is named `16.9.0.2611301_<BugCode>_…`.

**RD's note drives each check (qa-report › RD's resolve note):** keep the root cause in mind and test whether that cause
is gone (every branch the Solution names), not only the filed repro; then walk the note's impact area for side effects.

## Two phones, three segments

| Phone | Segment | Bugs |
| --- | --- | --- |
| **A** Samsung SM-A5560 `R5CXA1FBTFJ` (Android 17; test videos in `Movies/spec-agent-v2-ve/`, wider format support) | **A1 Video Enhance, English** | P0077 P0079 P0083 P0086 P0093 P0099 P0101 P0117 P0277 P0292 P0293 P0338 P0355 (13) |
| **B** Sony Xperia 10 III `HQ61563393` (Android 12; AI Mini Drama fixture phone) | **B1 AI Mini Drama + Export, English** | P0329 P0331 P0339 P0340 P0346 P0351 P0417 P0225 (8) |
| B | **B2 Languages (after B1)** | P0280 DEU, P0281 RUS, P0282 PTB, P0283 NLD, P0287 NLD, P0286 NLD/ARA/TRK, P0284 THA, P0285 ARA, P0320 TRK, P0290 繁中/日本語 (10) |

A1 and B1 run at the same time; B2 follows B1 on phone B (system-language changes stay on one phone, restored at the end).

## What each bug needs, and RD's Solution to test

| Bug | Starts from | Check (RD Solution; root cause; side effects from the impact field) | Cost |
| --- | --- | --- | --- |
| **A1 — Video Enhance (phone A)** | | | |
| P0086 | Launcher › AI Video Enhance Demo page | description is Video Enhance's own text (PM: 「Make blurry, noisy or dark videos look sharp …」, comment 11-17), not AI Reframe's; side effect: AI Reframe's Demo page still has its own text | 0 |
| P0277 | panel, a 1-credit/s setting (Standard 30 fps 720p/1080p) | rate line 「Charge 1 credit per second」; a 2+ rate still 「credits」 | 0 |
| P0338 | panel › Mode bubble | 「up to 08:00」 (Standard) / 「up to 02:30」 (Professional), English only (RD: other languages when Doc updates) | 0 |
| P0093 | panel, 12:30 file, drag a handle past 8:00 (Standard) and 2:30 (Professional) | limit bubble drops below the thumbnail strip, arrow on the stopped handle, Preview time and ▶ stay visible, closes after 3 s; other bubbles (Mode, Selected Length ⓘ) unchanged | 0 |
| P0117 | panel with a fractional-length source (150.033 s ≈ 02:30.03; make with `make-videos.ts` or use one in `spec-agent-v2-ve`) › full-screen player | total reads 02:31 (rounded up); Editor's full-screen preview of the same clip unchanged | 0 |
| P0099 | Editor Timeline, clip > 8:00 (ve-1230-*) › AI Video Enhance | toast 「Split clips longer than 8 minutes first」, panel does not open; a clip ≤ 8:00 still opens it | 0 |
| P0101 | Add Media for Video Enhance, an 8K file (real 8K HEVC from `Movies/spec-agent-v2-ve-real/` or push one) | 8K greyed out; tap → 「This video isn't supported. Try one up to 4K.」; 4K still selectable; side effect: another shortcut (e.g. AI Reframe / Editor) still offers convert-to-Full-HD for 8K | 0 |
| P0077 | panel, Wi-Fi off (`device-android.ts wifi off`) › Enhance | no-network toast, nothing charged, no task; Wi-Fi back on | 0 |
| P0079 | short task, Enhance → Home during 「Video uploading」 → Wi-Fi off → return | no credits taken for a task that never uploaded (balance before/after, Credit Details); a failure after upload starts is refunded; Cancel during upload also not charged | 1 short task |
| P0083 | same left-during-upload task in Recent | card is failed: source frame + 「Error」 mask, date only (no 「3961:06:40」 length), View Details, no Retry | (same) |
| P0292 | failed card(s) in Recent | source frame with 「Error」 mask, date only, View Details (every failed status reachable) | (same) |
| P0293 | View Details on a failed card | refund dialog 「An Error Has Occurred / Credits have been refunded…」, not 「Need Help?」; ApplyFail / ClientError may not be reachable without fault switches → Hold that branch and say so | (same) |
| P0355 | Recent task › Manage (multiselect) › system Back | Back leaves multiselect only, stays on the page; second Back leaves; impact: same in another feature's Recent Tasks (shared activity) | 0 |
| **B1 — AI Mini Drama + Export (phone B)** | | | |
| P0331 | chat after the outline › ask to change a character | a question with 2–4 answers shows every chip, no 「More ideas」; impact: other clarifying questions (story, style, video settings) with 2–4 answers also show all chips | chat turns |
| P0329 | Choose Character › Generate looks › 「Your characters are ready」 sheet | X, Back, outside tap and swipe each discard the looks, restore the cast, no cast reply in chat; Confirm still applies; impact: Leave from the character room | look generations |
| P0339 | Choose Character › delete a character | body 「This character will be permanently deleted and can't be recovered.」; title and buttons unchanged | 0 |
| P0340 | Generate storyboard, then full video | stage messages 「Preparing your scenes…」, 「Creating your storyboard…」, 「Making your video…」; video card labelled; charge timing is server billing (not judged) | storyboard + video |
| P0417 | scene image regenerate (and video room refilm) › X › Leave anyway | no 「MiniDrama FAIL」 debug toast, no server-error toast; offline regenerate still shows its error | regenerates |
| P0346 | History › open a storyboard drama and a video drama (several times) | lands on the latest stage, not the outline | 0 |
| P0351 | back from History, Choose Character and Full Edit to the chat | chat at the newest message, down-arrow state right | 0 |
| P0225 | Editor project with an AI-generated clip (e.g. the B1 drama exported to the Editor, or an AI tool result), Remove AIGC Watermark Off › Export | AIGC Watermark dialog shows over the editor **before** the Produce sheet; Cancel returns to the editor, not Produce | 0 |
| **B2 — Languages (phone B, after B1)** | | | |
| P0280 / P0282 / P0283 / P0285 / P0284 | VE panel in de, pt-BR, nl, ar, th | title whole, wrapping to two lines if needed (no 「…」), top bar grows, Preview pushed down without overlap; th: fps chips 「30fps / 60fps / 120fps」 and Timeline clip toolbar label not cut | 0 |
| P0281 | VE panel in ru | fps chips 「30fps / 60fps / 120fps」 untranslated, one line, not under 「Улучшить」 | 0 |
| P0286 | VE Demo page in nl, ar, tr | 「Don't show again」 checkbox text has no stray apostrophe | 0 |
| P0287 | VE panel › Back with changes (Leave dialog) in nl | title 「Weet je zeker dat je deze pagina wilt verlaten?」 | 0 |
| P0320 | Cinematic Reel Creator photo tips in tr | heading 「Öneri」 (capital Ö); impact: AI Scene / AI Anime 「Öneri」 strings if reachable | 0 |
| P0290 | Cinematic Reel Creator template › photo tips chip and sheet in 繁中 and 日本語 | chip 「查看相片提示」 / 「画像のヒントを見る」, sheet sentence translated (RD list in `rd-resolve.txt`) | 0 |

Restore at the end of every segment: Wi-Fi on, notifications, gallery visibility, AIGC switch, system language English.

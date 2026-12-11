# ISS-RCAT-12 recheck (TC-030) on 17.0.0.2612101, 2026-12-11

TR261210-0057. Phone Samsung SM-A5360 (A53) R5CT32Q3WQN, Android 12. Build confirmed on the phone: About shows
Version 17.0.0, Build Number 2612101 (`screenshots/00-start.png`; `build` → versionCode 2612101, installed 14:43).
Stage: Launcher shows the yellow 「STAGE」 badge (`screenshots/01-launcher.png`); `/sdcard/cyberlink/PDR/testserver.config`
present (empty). Account already signed in (credit pill 73); nothing generated, charged, posted or submitted; no
reinstall, no pm clear. Steps followed exactly as the draft's Repro Steps (Launch → Cinematic Reel Creator →
Transitions row → Snap & Sway → Use → tap a photo → tap a second photo → ✕ on the first photo in the panel).

## Verdict: reproduces only with the automation's tap, not with a normal tap

| Try | How ✕ was tapped | Picks | Panel after ✕ | App's GestureDetector on ✕ | Evidence |
|---|---|---|---|---|---|
| S0 15:02 | Appium `tap` | tile 1 (colour bars), tile 2 (pink) | **stale**: colour bars shown, grid has pink as 「1」; 2 thumbnails stacked at (42,2032) | `LONG_PRESS` 1 ms after down | `recordings/S0-scout-tiles1-2.mp4`, `screenshots/S0-before.png`, `S0-after.png` |
| A1 15:03–15:06 (from launch) | Appium `tap` | tile 1, tile 2 | **stale** (same) | `LONG_PRESS` | `recordings/A1-repro.mp4`, `screenshots/A1-06-before-x.png`, `A1-07-after-x.png` (+ `.xml`) |
| A2 15:06–15:09 (from launch) | Appium `tap` | tile 3 (olive), tile 2 (pink) | **stale**: olive shown, grid has pink as 「1」; 2 stacked thumbnails | `LONG_PRESS` | `recordings/A2-repro.mp4`, `screenshots/A2-06-before-x.png`, `A2-07-after-x.png` (+ `.xml`) |
| A3 15:11–15:13 (from launch) | `adb shell input tap` | tile 1, tile 2 | **correct**: pink only; 1 thumbnail | `TAP` | `recordings/A3-repro-adb-tap.mp4`, `screenshots/A3-06-before-x.png`, `A3-07-after-x.png` (+ `.xml`) |
| A4 15:14 (same page) | `adb shell input tap` | pink, olive → ✕ pink | **correct**: olive only | `TAP` | `recordings/A4-A5-short-tap-and-hold.mp4`, `screenshots/A4-06-before-x.png`, `A4-07-after-x.png` |
| A5 15:14 (same page) | adb 900 ms press-and-hold on ✕ | olive, colour bars → hold ✕ on olive | nothing removed (2 clips, both shown) | `LONG_PRESS`, no click | same clip, `screenshots/A5-06-before-hold.png`, `A5-07-after-hold.png` |
| A6 15:14–15:16 (from launch) | `adb shell input tap` | tile 3 (olive), tile 2 (pink) — R3's repro | **correct**: pink only; 1 thumbnail | `TAP` | `recordings/A6-repro-adb-tap.mp4`, `screenshots/A6-06-before-x.png`, `A6-07-after-x.png` (+ `.xml`) |

Appium/UiAutomator2's tap reaches the panel's RecyclerView as a long-press (`handleMessage LONG_PRESS` logged 1 ms
after the down event) **and** a click; the item is removed while its long-press/drag state is live, which leaves a
ghost thumbnail. R3 on 2612081 shows the same `LONG_PRESS` on both of its ✕ taps (logs/R3-b, 21:24:38 and 21:25:55),
so the R3 finding was made with the same automation tap. A normal short tap (adb input, `TAP`) removes the photo and
the panel is right in 3/3 tries; a real press-and-hold on ✕ removes nothing. So the finding as drafted (a user's tap
on ✕) does not reproduce on 2612101; a manual finger check is the remaining confirmation before deciding not to file.

Preview page still right (A2, after 5 more picks): 「Your media 6/6」 pink, green, purple, olive, magenta, grey —
the removed colour photo not among them (`screenshots/A2-08-six-picked.png`, `A2-09-preview-page.png`,
`recordings/A2-preview-check.mp4`). Panel wording still 「N clips selected」 (DRA262612P0090).

## Different from 2612081

- Reel Creator Home shelves now Trending, Year-End Recap, Cinematic, Transitions, Daily, Sport; in Transitions,
  Snap & Sway is the **last** card (swipe the row to its end), Outfit Recap third, Walking Shift and One Shot Flow
  before it.
- Add Media title reads 「Select 6 photos」.
- Launcher shows Stage as a yellow 「STAGE」 badge.

## Logs

`logs/recheck-20261211-151102/` (S0, A1, A2) and `logs/recheck-final-20261211-151658/` (A3–A6), each with
`by-attempt/<try>.txt` cut to the try's window: no crash, ANR or failure line in any try; the one toast per launch
is at the launch, before the repro. Logs stay local (git-ignored).

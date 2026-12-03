# Verify plan — TR261202-0016 (16.9.0.2612021, R11), ETHAN_HSU's 26 bugs

TR: 45 eBugs for verify; scope is the 26 whose Creator is ETHAN_HSU (`bugcodes.txt`). The other 19 (ALLENCW_CHEN 10,
ANGOL_HUANG 5, SAM_CHANG 3, BALLY_HSU 1) are left alone. Filed descriptions: `bugs.md`; RD's newest resolve notes and
comments: `rd-notes.txt` / `rd-notes.json` (all 26 have a resolve note; 22 resolved in 2612011, P0417/P0292/P0293 in
2611271, P0284 in 2611271 + 2612011).

**RD's note drives each check:** test whether the named root cause is gone on every branch the Solution names, then walk
the impact field for side effects (`qa-report/references/verify.md`). UI bugs are judged against the Design values the
bug and RD's Solution name; font weights from view data (debuggable build), sizes and gaps from view bounds in dp.

## Setup (segment 0, before any bug)

1. Download the TR's build `16.9.0.2612021` from its OneDrive link (no ask; name + size in chat, MD5 checked) into
   `~/.spec-agent-v2/android/apks/`. Keep the two newest builds there.
2. Install over each phone **without uninstall**, matching what is installed now (all three are on 2611301):
   | Phone | Installed now | Install |
   | --- | --- | --- |
   | **A** Samsung SM-A5560 `R5CXA1FBTFJ`, Android 17, 384 dp wide | release-signed | `adb install -r` the TR APK |
   | **B** Sony Xperia 10 III `HQ61563393`, Android 12, 376 dp | re-signed debuggable | `android-viewdump.ts prepare --apk <TR apk>`, then `install -r` |
   | **C** Samsung SM-A5360 `R5CTB22S05Y`, Android 15, 384 dp | re-signed debuggable | same debuggable APK as B |
3. Each segment reads its phone's version (must be 2612021), server bar and account + tier from ☰ (write it in
   `result.md`; never copied from an earlier run). Signed out → the phone's Google account button, no password.

## Three phones, three segments (run at the same time)

| Phone | Segment | Bugs | Why this phone |
| --- | --- | --- | --- |
| **A** SM-A5560 | **A — Cinematic Reel Creator + Recent task page (layout)** | P0406 P0408 P0410 P0413 P0416 P0418 · P0405 P0407 P0419 P0423 (10) | CRC R4 and Recent Task R2 ran here 12-01: CRC tasks and ITV/TTV tasks with model tags are already in Recent. All checks are text, icon or bounds (no font weight). |
| **B** Sony | **B — AI Mini Drama, then My Artwork / Text to Image** | P0333 P0356 P0417(AMD) · P0403 P0404 P0353 (6) | AMD fixture phone (dramas in History). Long generation waits; P0403/P0404 are font-weight bugs (view data). |
| **C** SM-A5360 | **C1 — Video Enhance** then **C2 — Recent task edit mode** then **C3 — languages** | C1: P0113 P0292 P0293 · C2: P0411 P0414 P0415 P0417(RT) P0421 · C3: P0284 (th), P0377 (ar / fa / he) (10) | Debuggable (P0411/P0414 are font weight + colour); VE fixtures from the 12-01 verify; system language changes stay on one phone, restored at the end. |

Credits: spend what a bug needs (AGENTS.md › Credits). Biggest costs are on B (cast update, storyboard regenerate, a
scene video update) and C (two short VE tasks, one or two ITV tasks for edit mode).

## What each bug needs, and RD's Solution to test

| Bug | Starts from | Check (RD Solution; root cause; side effects) | Cost |
| --- | --- | --- | --- |
| **A — CRC + Recent task layout (SM-A5560)** | | | |
| P0406 | CRC template card | button 「Import a Photo」 (capital P); impact: Image to Image and Image to Video template Import buttons read the same; English only (RD left translations unchanged) | 0 |
| P0408 | CRC template pager | card width = 80 % of screen width (≈ 307 dp on 384 dp), taller preview, gap above Import as Design; side: neighbour cards still peek, nothing clipped | 0 |
| P0410 | CRC › tutorial sheet | video card 32 dp side margins; impact: another feature's tutorial sheet keeps 24 dp | 0 |
| P0413 | CRC preview page | Generate button 43 dp side margins (≈ 298 dp wide on 384 dp; Design 293 pt on 375) | 0 |
| P0416 | CRC Recent task list (processing, done, opened from History) | three lines: date / template name / length; other features' cards unchanged (ITV card keeps length on date line) | 1 CRC task if no processing card |
| P0418 | CRC Recent task list | storage note and first card at the Design spacing (16 pt higher than filed); other features' lists unchanged | 0 |
| P0405 | Recent task page of ITV, TTV, Motion Swap, CRC | notice 「…on the cloud for 1 Year. Please download …」 on all four; other rooms (e.g. T2I) keep their own string | 0 |
| P0407 | Recent task from My Artwork, AI Creation, Timeline toolbar, Timeline More | back chevron ‹ on each, returns to the page it came from; entries that go Home keep ✕ | 0 |
| P0419 | ITV / TTV card in Recent task, and My Artwork's recent list | text column starts 12 dp after the thumbnail | 0 |
| P0423 | ITV and TTV model tag (Recent task + My Artwork recent list) | text left-aligned, 8 dp padding, 60 dp minimum width; a long label (e.g. 「Kling 2.1 Master」) not clipped | 0 |
| **B — AI Mini Drama, then My Artwork / T2I (Sony)** | | | |
| P0333 | drama with a complete cast › 「Update characters」 turn | progress 「Working on it...」, card heading 「Here's your updated cast.」, question 「Your characters' looks are updated! Ready to create the storyboard?」; the first-cast turn keeps its own texts | 1 cast update |
| P0417 (AMD) | scene image regenerate, then video room refilm › X › 「Leave anyway」 | no 「MiniDrama FAIL」 toast, no server-error toast; a real failure (Wi-Fi off) still shows the error. 12-01 it was Hold: Regenerate Image only shows on a failed scene → make one fail for real (Wi-Fi off while the storyboard images generate), Wi-Fi on, then regenerate and leave; refilm: try 「Regenerate Clip」 again, note if it still does nothing | storyboard + 1 refilm |
| P0356 | drama with a finished video › update a scene video › during the update tap download on the chat Video Result card | 「still updating」 toast, nothing saved (gallery count before/after); download works again after the update; video-room download also blocked (the earlier fix) | 1 scene video update |
| P0403 | AI Magic › My Artwork | feature row titles Medium (500), size and colour unchanged | 0 |
| P0404 | AI Magic header tabs | 「AI Magic」 and 「My Artwork」 Medium in selected and unselected; colour + underline unchanged | 0 |
| P0353 | My Artwork › Text to Image list › open an image preview | close/Back from the preview returns to the T2I list; Back from the list returns to My Artwork; a preview opened directly from a Recent thumbnail still closes to My Artwork | 1 T2I if none |
| **C1 — Video Enhance (SM-A5360)** | | | |
| P0113 | VE panel, a long source (720p 16:40 like RD's, or `spec-agent-v2-ve` 12:30) | preview follows the trim handle / playhead while dragging (no long stall at 0), exact frame within ~0.3 s after release; record with `screenrecord` for timing | 0 |
| P0292 | failed VE card(s) in Recent | every failed status: source frame + 「Error」 mask, date only, View Details. 12-01 Fail: cards showed Retry, not View Details → check the cards made on 2612021 for every reachable failure (Home during upload, offline at upload, Wi-Fi off during processing, kill during processing) | 1–2 short tasks |
| P0293 | View Details on a failed card (ApplyFail / ClientError) | refund dialog 「An Error Has Occurred / Credits have been refunded…」, never 「Need Help?」. Try every way to get ApplyFail / ClientError (debug menu switches if any, Wi-Fi off after upload, killing the app mid-processing); Hold only after all fail | (same) |
| **C2 — Recent task edit mode (SM-A5360; ITV task(s) in Recent)** | | | |
| P0411 | Recent task › Select | 「Delete」 label 11 sp Medium | 1 ITV task if Recent is empty |
| P0414 | edit mode | 「Cancel」 14 dp Medium, #FFFFFF (light mode too) | 0 |
| P0415 | edit mode | notice hidden (row height kept), 「Select All｜Cancel」; Select All skips generating tasks; all selected → 「Deselect All」 clears; Delete removes only a throwaway task | 1 throwaway task |
| P0417 (RT) | edit mode | bottom bar #16191D with 1 dp #363B43 top line behind Delete | 0 |
| P0421 | edit mode, select a card | 2 dp #2589FE outline over a 30 % black mask; also My Artwork's recent list | 0 |
| **C3 — Languages (SM-A5360, last)** | | | |
| P0284 | Thai: Timeline clip toolbar label (the 12-01 Fail), plus the VE panel title and fps chips again | 「เครื่องมือปรับปรุงวิดีโอ AI」 whole in two lines (t9dp), no 「AI」 cut; other Thai toolbar labels still fit | 0 |
| P0377 | Arabic, Persian, Hebrew: Recent task page (ITV and the other rooms sharing it) | title and cloud notice left-aligned, text still reads right to left; card layout LTR (no RTL is not a fail, KP-151) | 0 |

Restore at the end of every segment: Wi-Fi on, system language English, appearance, any debug switch. Pull logs.

## Running it

One subagent per segment (A, B, C), each with a self-contained brief and its own sub-folder (`A/`, `B/`, `C/`) for
driver state and helpers; serials checked before every adb command. Evidence named
`16.9.0.2612021_<BugCode>_NN_<what>.png` under `screenshots/`, logs `16.9.0.2612021_<BugCode>_log.txt`. Each segment
writes its section into `result.md` (Verdict OK / Fail / Hold, RD note, side effects) beside a background
`run-watchdog.ts`. Then the QR draft, review page and filing as `qa-report` steps 1–5.

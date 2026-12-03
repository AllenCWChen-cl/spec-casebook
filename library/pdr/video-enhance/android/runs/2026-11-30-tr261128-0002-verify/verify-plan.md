# Verify plan — TR261128-0002 (16.9.0.2611271), ETHAN_HSU's 24 bugs

Phone: **Samsung SM-A5560 (R5CXA1FBTFJ, Android 17)**, chosen by the user for its wider format support. Build 2611271
from the TR's OneDrive (`CL_Deluxe.16.9.0.2611271_DRA261109-01_R9.zip`, MD5 checked), `adb install -r` over 2611251.
Server: Stage (empty `/sdcard/cyberlink/PDR/testserver.config`, yellow Launcher bar), as every bug was filed on Stage.
Account: the phone's Google account through the app's account button (no password); read from ☰ at setup with its tier.
Bug descriptions: `bugs.md`; RD's newest resolve notes: `rd-resolve.txt` (every bug has one); comments: `comments.txt`.
The run folder sits under video-enhance (most bugs); per-bug evidence is named `16.9.0.2611271_<BugCode>_…`.

## What each bug needs, and RD's Solution to test

| Bug | Feature | Starts from | Check (RD Solution + side effects from the impact field) | Cost |
| --- | --- | --- | --- | --- |
| P0325 | AI Mini Drama | new chat | first outline card header 「Story Outline & Characters Result」 | 1–2 chat turns |
| P0341 | AI Mini Drama | 「Ready to create the storyboard?」 | after Generate (storyboard, then video) the input bar has the mic only, no ■ stop | storyboard + video credits |
| P0356 | AI Mini Drama | drama with a finished full episode | during a scene update, download → 「Your video is still updating. Try again when it's done.」, nothing saved (list the save folder before/after) | scene update credits |
| P0073 | Video Enhance | panel | badge shows the source fps and chips selectable: gallery 1080p60 file, Pexels clip, Timeline clip (Solution: fps read from the file); side effect: panel opens without a stall | 0 |
| P0074 | Video Enhance | panel | 「00:00/12:30」 shown as soon as the panel opens (12:30 1080p60) | 0 |
| P0075 | Video Enhance | panel | Selected Length rounds up; a selection reading 「02:30」 switches to Professional; playhead time still rounds down | 0 |
| P0087 | Video Enhance | panel | handles stop ≥1 s apart from both sides; never 「00:00」 | 0 |
| P0230 | Video Enhance | panel | 12:30 30 fps, trim 02:00–04:00, playhead at end → Play plays from the selection start | 0 |
| P0081 | Video Enhance | panel › Recent icon | Recent shows ‹ and ⌂; ‹ and system Back → panel; ⌂ → Launcher | 0 |
| P0082 | Video Enhance | panel › Recent icon | notice 「…for 1 Year…」 and 「Manage」; side effect: no 「Create another one」 there | 0 |
| P0232 | Video Enhance | notifications off, first upload | one-time dark 「Turn on notifications」 dialog after the upload (Turn On / Later → Recent); not again on a second upload; credit pill shows the balance | 1–2 short tasks |
| P0098 | Video Enhance | finished task | `Movies/cyberlink/PowerDirector/Video Enhance/` gets no file at completion; Save Result writes exactly one | same task as P0232 |
| P0231 | Video Enhance | gallery videos hidden, full access | Add Media shows 「No videos yet」, not the partial-access prompt; restore the gallery | 0 |
| P0214 | AIGC Watermark | ☰ › ⓘ | sheet has title, body, 「Got it」, no X; Got it, tap outside and drag down each close it | 0 |
| P0216 | Text to Image | My Artwork result | save with switch Off, then On → two new files (timestamped names), Off labelled, On not; 「Saved to Gallery」 each time | 0–1 generation |
| P0218 | Text to Image | new generation, switch On | saved file carries a CyberLink-signed C2PA manifest (`c2patool`), also the Off save | 1 generation |
| P0217 | Text to Image | switch Off, share | the shared image carries the AI label like the Save copy (all four share paths go through Save's preparer); Instagram is not on this phone, so share to a target whose received file can be pulled and read; never post | 0 |
| P0215 | Text to Image | Off-saved result › Add to Timeline | timeline image has no AI label at 00:00 and 00:05 (the app's own result is used) | 0 |
| P0219 | My Artwork (video) | Image to Video › View › full-screen player | no AI badge over the first 2 s (in-app previews never show it); check one more video tool if a result exists | 0–1 generation |
| P0223 | Export | project: photo + AI Music Generator song | switch Off: Export shows the AIGC dialog, produced video has the AI label over 0–2 s | 1 song |
| P0226 | Editor › AI Style Transfer | portrait camera photo | AI Cartoon (Elf) and AI Sketch results upright; side effects: undo/redo, compare, reopen the project | 2 generations |
| P0289 | Cinematic Reel Creator | template › Import a photo | Add Media has 「?」 left of the camera, opening that template's photo tips | 0 |
| P0317 | Cinematic Reel Creator | photo tips sheet in ar, fa, he | each heading beside its coloured bar (left) | 0 |
| P0318 | Cinematic Reel Creator | Hurtigt Klip photo tips in Dansk | 「Bevægelsesfornemmelse」 whole on one line (font may shrink) | 0 |

## Journey (one segment per context, in this order)

1. **S0 Setup.** MD5, install, Stage config, launch, yellow bar, sign-in by the account button if needed, ☰ account and
   tier, credits, notifications allowed, `logcat start`. Test videos pushed to `Movies/spec-agent-v2-ve/`
   (ve-1230-1080p60, ve-1230-1080p30, ve-0130-1080p60, ve-000300-720p30, ve-000320-720p30). Paid tier needed for
   Enhance: buy the Pro test subscription only on a test-card sheet.
2. **S1 AI Mini Drama, first part.** New chat → P0325 (outline card) → characters → Generate storyboard → P0341
   (input bar during storyboard) → Generate the full episode → P0341 again during the video job. Leave the episode
   generating (the long wait runs while S2–S4 work).
3. **S2 Video Enhance panel** (no credits): P0074, P0073 (gallery file, Pexels, Timeline clip), P0075, P0087, P0230,
   P0081, P0082 on the same panel.
4. **S3 Video Enhance tasks:** notifications off → P0232 (first upload; second upload with no dialog) → P0098 on the
   finished task (folder before/after Save Result) → notifications back on → P0231 (hide gallery videos, Add Media,
   restore).
5. **S4 AIGC Watermark:** P0214 → switch Off: P0216 first save, P0217 share, P0215 Add to Timeline, P0219 View
   player, P0223 export → switch On: P0216 second save, P0218 new generation + c2patool → P0226 (switch-independent).
   Restore the switch to the value it had at the start.
6. **S5 AI Mini Drama, second part.** The episode from S1 is done → scene update → P0356 during the update.
7. **S6 Cinematic Reel Creator:** P0289 in English, then the language changes last: ar, fa, he (P0317), da (P0318);
   restore the system language and check the Launcher is English.

Settings changed and restored: notifications (S3), gallery visibility (S3), AIGC switch (S4), system language (S6).
Credits: about 2 short Enhance tasks, 1–2 Text to Image, 0–1 Image to Video, 1 song, 2 style transfers, an AI Mini
Drama storyboard + full episode + one scene update. Spent as the rows need (AGENTS.md › Credits).

# Observations — 2026-12-22-r9-full

## O-1 · knowledge · TC-117 · R9-c
AI Art 「Baby Face」 with 「Try with example」 failed once with 「Session timeout. Try again to proceed.」 about 24 s after Generate (09:15:32), −6 / +6 in Credit Details within the minute; the next try from the tool page finished in 26 s. Confirms KP-102 on 2612161.
Evidence: screenshots/TC-117-result.png screenshots/TC-117-ledger.png
Outcome: knowledge — I-392, confirms KP-102

## O-2 · tooling · TC-009 · R9-c
The way to wait for an image result: Text to Image and AI Art open the result page at once, with iv_download (greyed out), tv_description_content and btn_show_more already in the source, so a waitfor on those ids ends early. The last routes of TC-009, TC-010, TC-011 and TC-121 wait on such ids. Wait instead with 「waitfor iv_generate_progress --gone」 (Text to Image) or 「waitfor "Working our magic" --gone --fail "Session timeout"」 (AI Art). Three wrong end times in waits.jsonl (TC-009, TC-010, TC-117) were corrected by hand, each with a note in its line.
Outcome: table — waits for the next run's routes: waitfor iv_generate_progress --gone, not iv_download

## O-3 · tooling · TC-046 · R9-c
Replay flow R9-b-04 stops at every run on another day: its press on the AI Art group tile is checked against the date text (--on "Dec 21"), which changes with the day. A check against card_view would hold.
Outcome: none — a date in a replay check; the flow is stopped by hand and carried on with --from

## O-4 · finding · TC-096 · R9-d
Image to Video: the open task list stays on 「Processing… 1 minute left…」 after the task has finished, once the app's status poll times out. TC-096, Pixverse V6 「Custom 6」, Generate 09:37:23: the last poll went out at 09:38:08 (ImageToVideoRepository applyEffect: query) and ended in java.net.SocketTimeoutException (09:38:18 and 09:38:40, ImageToVideoServerAPI); no applyEffect line follows. The completion push 「Good news! Your Image to Video task has been completed」 reached the phone at 09:38:30, yet the card still read 「Processing…」 at 09:43 (about 4.5 min later), and pulling the list down did not refresh it (09:43:23; unlike KP-295). Leaving to the Custom page and opening the list again showed 「View」 at once. Seen once; Wi-Fi was not touched, and a ping at 09:43 answered. Not the same as KP-288, where every poll answered Applying.
Evidence: screenshots/TC-096-stuck.png screenshots/TC-096-pulled.png screenshots/TC-096-ready.png
Outcome: knowledge — I-391 (seen once, no eBug)

## O-5 · tooling · TC-093 · R9-d
Replay flows R9-c-03 and R9-c-04 go from the Generate press straight to 「id btn_action」 with no wait for the generation. With older finished tasks in the list, that press opens an older task's 「View」 and the flow would save the wrong model's result, so they were played only up to Generate (TC-093, TC-096) or not at all (TC-094, TC-097). Flow R9-c-02 stopped at its switch press because the app was still sliding in after 「activate」 (a wait after activate would hold), and R9-c-01 stopped at the My Artwork tile press because a Processing tile of the generation in progress stands first.
Outcome: none — flows with a Generate press are played only up to it (run plan, Judging)

## O-6 · finding · TC-017 · R9-d
Video Edit by Chat: a finished result can keep an empty thumbnail. Task 「Video Edit by Chat - 1」 (Gemini Omni Flash 1.1, Generate 09:49:07) finished at 09:51 while the app was on the AI Magic tab (「Good news!」 notice closed with Close). Its thumbnail stayed a grey placeholder in the task list, in the My Artwork group and in Recent from 09:52 to 10:11, although the result opened, played and saved normally; logcat has 「Glide: Load failed for []」 (empty path) each time My Artwork drew it. The app also wrote no automatic gallery copy of it (contradicts KP-079 for this task). Task 2 (Kling O3) finished at 10:02 with the task list opened right then: DownloadUriTask ran at 10:02:33, the copy was written and its thumbnail shows. So the automatic download seems tied to where the app is when the task finishes. Seen once.
Evidence: screenshots/TC-017-tile5.png screenshots/TC-114-list.png screenshots/TC-017-top.png
Outcome: none — seen once, the next task was right: held, recheck before any eBug

## O-7 · knowledge · TC-107 · R9-d
Character Motion Swap: a failed upload is charged at once and not refunded, and its 「Retry」 is free. TC-107 (Kling Motion Control, 60): the charge was taken at 10:17:37 before the upload, the reference video upload hung and ended in the toast 「Uploading Unsuccessful」 at 10:20:12 with the card on 「Retry」; Credit Details showed no refund at 10:20. 「Retry」 at 10:21:08 uploaded again (photo 0.3 s, video 2 min) and finished with no second charge. While it re-uploaded, the card kept showing the 「Retry」 button for 2 min with no sign of progress. Uploads were slow all morning on this Wi-Fi (KP-105): Wan task 2 min 15 s, AI Anime Video 67 s.
Evidence: screenshots/TC-107-task.png screenshots/TC-107-fail-ledger.png screenshots/TC-107-ledger.png
Outcome: knowledge — I-393

## O-8 · knowledge · TC-025 · R9-d
A 「VIP Benefits」 page exists on 17.0.0 (contradicts KP-160). After 「Save」 on a Reel Creator result, the ⌂ icon (iv_home) at 10:07:17 was followed by a page titled 「VIP Benefits」 with ‹: the Pro card (「You're on the highest plan…」), Credits 387, My Artwork, Demo Videos, the account row, 「Your VIP Features」 and 「More VIP Benefits」, no tab bar. It is Mine's content on its own page. The same ⌂ press opened Launcher Home a minute earlier; what opened the page this time was not found (a notice or push under the press is possible). Back led to the Launcher.
Evidence: screenshots/do-fail-20261222-100719.png
Outcome: knowledge — I-394, contradicts KP-160

## O-9 · finding · TC-032 · R9-e
AI Storytelling failed 2 of 2 again on 2612161 (DRA262612P0140, DRA262612P0225; confirms KP-175): HTTP 429 on the app's own 0.5 s polling 47 s and 55 s after Generate (10:41:05, 10:47:19), although no other generation was running and the second time the page was left at once with no other row run. So the run's own load is not the cause. The server finished both (「almost ready」 push 10:42:06 and 10:47:51), the cards stay 「View Details」, 2 x 25 credits charged, no refund by 10:49.
Evidence: screenshots/TC-032-b-list.png screenshots/TC-032-b-ledger.png
Outcome: ticket — DRA262612P0225 (fixed in 17.1.0.2612211, not rechecked), DRA262612P0140 (the charge, still Assigned)

## O-10 · knowledge · TC-017 · R9-e
Correction to O-6: the automatic gallery copy does not simply depend on the page the app is on. Talking Avatar 1 finished at 10:38:02 while the app was on the AI Storytelling page and its copy was written at 10:38 with its thumbnail; Video Edit by Chat - 1 finished while the app was on the AI Magic tab and got neither. Why that one task was skipped is not known.
Outcome: none — corrects O-6; cause not known, held with it

## O-11 · finding · TC-032 · R9-f
Follow-up of O-9: Credit Details re-read at the end of R9-e (11:03 and 11:06): no 「Generation failed, credits returned」 line for the two failed AI Storytelling tasks of 10:41 and 10:47, 2 x 25 credits still not refunded about 25 and 19 min after the failures. The newest lines are this segment's four Text to Video charges (-30, -28, -40, -40), one each.
Evidence: screenshots/R9-e-ledger-end.png
Outcome: ticket — DRA262612P0140

## O-12 · tooling · TC-012 · R9-f
Text to Video waits: waitfor "View" ends at once after Generate, because it matches the busy spinner's description 「progress_hud_spinnerImageView」 (the last routes of TC-012, TC-013 and TC-106 use it). Waits that work: waitfor "Create another one", then waitfor "Processing" --gone --fail Retry; or tools/wait-list.sh. The task list opened from My Artwork has no 「Create another one」. Replay flows R9-e-02 and R9-e-03 press the switch without reading it, so they fit only the state R8 had (On before TC-035): this order starts TC-035 with it already Off and the flow would have turned it On; both rows were run by hand.
Outcome: none — the working waits are in the run plan (Judging) and tools/wait-list.sh

## O-13 · environment · TC-060 · R9-f
Shared account: a 「Video Enhancer -1」 line (Credit Details, 11:12) landed between this segment's readings, so 519 read 508 at 11:13 after the one AI Music charge of 10 (11:09). Nothing on this phone explains it: the presses of 11:11-11:13 were the music player, My AI Music and the editor's Add Media (actions.jsonl), and the app's logcat has no enhance or charge line then. Probably another device on qaapp.pdra@gmail.com; which one was not found out. Fits KP-173.
Evidence: screenshots/r9f-ledger.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-14 · finding · TC-063 · R9-f
My AI Music: a song paused before leaving the page cannot be played after coming back. Play a song, pause it, ‹ to AI Music Generator, open the history icon again: the song is still selected at 00:00; tapping Play turns the button to pause but nothing plays, the time stays 00:00 (watched 8 s and 6 s) and no player starts (dumpsys audio: last event 「stopped」 when the page was left; logcat MediaPlayer release 11:19:37). Tapping again changes only the button. Playing another song first (02) and then this one works. 2 of 2 tries (11:18:21 and 11:19:42), 17.0.0 (2612161), Samsung A55, switch On. No row covers it.
Evidence: screenshots/TC-063-stuck.png screenshots/TC-063-stuck2.png recordings/r9f-music-stuck.mp4
Outcome: ebug — ISS-AWA-55

## O-15 · tooling · TC-059 · R9-g
tools/song-start.sh drew its 0–5 s spectrogram over the whole song (-t 5 stood after the input), so a spoken opening could not be seen in it in R6 – R8; fixed here (-t before -i, 0–6 kHz). Other traps of this segment: flow R9-f-01 holds no step that opens the phone's player for TC-059, and stops at the first Play of a new project on the full-screen hint (KP-075); lbl Project on Launcher Home hits 「New Project」 (use the tab's position, as the last route does); a play press in My AI Music right after the song files appear comes too early, the list still reads 「Generating..」.
Outcome: fixed — tools/song-start.sh: -t before -i

## O-16 · finding · TC-070 · R9-i
「Add to Timeline」 also adds the clip to other projects that are not open: a project whose editor was left through a notification (not ⌂) stays alive and takes the clip too. First seen: at 11:37:16 a Stage push (pdr://click_vip_room) over 「Export」 opened 「VIP Benefits」 from the editor of 「Project 12-22(7)」 (11.56 s, exported so at 11:38); at 11:39:24 「Add to Timeline」 on an AI Anime Video result, pressed from 「Project 12-22(2)」, put the clip in (2) and also at the end of (7), now 17.96 s (screenshots/p7.png, tc158-list.png). Reproduced on purpose, 1 of 1, with a completion push: open 「Project 12-22(6)」 (11 s) › pull down the notification shade › tap 「Good news! Your Image to Video task has been completed」 › Back › ⌂ › Project › open 「Project 12-22(5)」 › its clip › Effects › AI Anime Video › Continue › task list › View › 「Add to Timeline」: (5) got the clip, and (6) grew 11 → 18 s and (7) 17 → 24 s in the same minute, though neither was opened (screenshots/rep-list-after.png). Undo in the open project does not concern the others, so the user's saved projects are changed without notice. Likely the same cause as R8 O-6 (「Project 12-21(2)」 grown to 55 s, put down to stray keys then). No credits used. The three projects (5), (6), (7) keep the extra clips.
Evidence: screenshots/tc158-list.png screenshots/p7.png screenshots/rep-list-before.png screenshots/rep-list-after.png
Outcome: ebug — ISS-AWA-52

## O-17 · knowledge · TC-077 · R9-i
What opens 「VIP Benefits」 (O-8's open question; contradicts KP-160, confirms KP-264): the Stage marketing push 「New content is waiting for you! / Check out new VIP exclusive content just for you!」 with link pdr://click_vip_room (logcat FcmInstanceIDService 11:37:14). Its heads-up banner covers the top bar for a few seconds, so a press on 「Export」 or ⌂ there hits it (TC-077, 11:37:16). Back from 「VIP Benefits」 goes to the Launcher, not to the editor.
Evidence: screenshots/do-fail-20261222-113719.png
Outcome: knowledge — I-394, contradicts KP-160

## O-18 · knowledge · TC-083 · R9-i
Image to Video (Vidu Q2, 15): the upload hung for 67 s and ended in the toast 「Uploading Unsuccessful」 with 「Retry」, the 15 credits already taken (confirms O-7 for another tool); 「Retry」 was free, the upload then took under 20 s and the server answered Error at once (11:45:15), refunded in the same minute (「Generation failed, credits returned」 +15). The failed card reads 「View Details」, which opens 「Need Help? For further assistance, please contact customer service.」 (Not now / Send Feedback) with no reason given. The same photo, prompt and model worked at 11:46.
Evidence: screenshots/TC-083-list.png screenshots/TC-083-details.png screenshots/TC-083-fail-ledger.png
Outcome: knowledge — I-393

## O-19 · tooling · TC-086 · R9-i
New recipes for the editor rows: editor-preview-record, editor-export-off, editor-export-on, editor-open-project (.steps), and tools/editor-export-check.sh, corner-sheet.sh. The replay flow R9-g-01 carries R8's Pro purchase after TC-086: played here from a copy cut after TC-086 (tools/r9g-tc084-086.steps); its step 15 page ids belong to another window (0_resource_name_obfuscated) and always stop the flow.
Outcome: fixed — new editor recipes and tools/editor-export-check.sh

## O-20 · environment · TC-083 · R9-i
Shared account again (as O-13): Credit Details shows 「Character Motion Swap −30」 at 11:54 and 「AI Storytelling −25」 at 11:57, neither from this phone (actions.jsonl: 11:54–11:57 was settings, the editor and notifications; no generate press after 11:46), so the balance read 361 at 11:58 instead of 416. This segment's own lines: AI Anime Video −40 (11:25), Text to Speech −2 (11:27), Image To Video −15 (11:43) and +15 (11:45), Image To Video −15 (11:46). Another device is spending from qaapp.pdra@gmail.com while R9 runs: read the balance before every charged row.
Evidence: screenshots/R9-g-ledger.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-21 · tooling · - · R9-i
Segment start: the app came up in Traditional Chinese. R9-g ended with a plain 'launch' (11:59:09), which clears the per-app language, and this phone's system language is zh-Hant-TW; the checkpoint did not say so. Set back with 'launch --lang en'. On this phone relaunch with 'launch --lang en' only.
Outcome: none — relaunch with launch --lang en, in the run plan

## O-22 · finding · TC-160 · R9-i
Video Edit by Chat price hint read 「Charges 18 credits per second」 for Seedance 2.5 on the first open of the session (Launcher big shortcut, 12:03:52, 3 min after a launch); every later open read 14: AI Magic tab 12:04, big shortcut 12:04:30, and after two relaunches from each entry first (12:05 – 12:07, sampled for 25 s each). Seen once, not reproduced; logcat shows no price line, so whether the server value changed in that minute or the page showed a wrong value is not known. No credits were charged at 18.
Evidence: screenshots/TC-160-3.png screenshots/TC-160-4.png screenshots/TC-160-relaunch1.png
Outcome: none — seen once, not reproduced in later opens and two relaunches

## O-23 · tooling · TC-172 · R9-i
scrollto in the editor with a clip selected sweeps vertically across the preview and drags the clip out of the frame (12:17, Project 12-22(8); undone with one Undo, project as before). For the editor's horizontal clip toolbar use drag along y 2250, never scrollto.
Evidence: screenshots/TC-172-tb.png screenshots/TC-172-undone.png
Outcome: none — scrollto is not used on the editor's clip toolbar; drag along y 2250

## O-24 · environment · TC-169 · R9-i
Shared account again (as O-13, O-20): Credit Details shows 「Super Slow Motion −5」 at 12:16, not from this phone (its presses of 12:16 were TC-168/TC-169 on Video Edit by Chat), so the pill read 314 at 12:18 instead of 319 after TC-169's own −21.
Evidence: screenshots/R9-i-ledger-1218.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-25 · finding · TC-184 · R9-i
O-16 again by another way: importing a clip through Launcher › New Project › Add Media also adds it to a project that is not open. 「Project 12-22(8)」's editor was left at 12:18 through the 「Good news! Your Video Edit by Chat task has been completed」 banner (touched over the Video Edit by Chat page; Back then led to the Launcher, not the editor). At 12:31:50–12:31:56 New Project › 00:07 clip › Next made 「Project 12-22(9)」; (8), which held that clip once on the main track at 12:27 (TC-175-timeline), was found at 12:33 with U_20250224163404216.mp4 twice on the main track, last saved 12:31. No press of this run put it there (actions.jsonl). Seen once; not repeated on purpose. The app was relaunched afterwards to end the editors still alive.
Evidence: screenshots/TC-175-timeline.png screenshots/TC-181-timeline.png screenshots/TC-181-tl2.png
Outcome: ebug — ISS-AWA-52

## O-26 · finding · TC-186 · R9-i
Image to Video: after Template and back to Custom, the active 「Generate」 button can show no price while the app waits for the server's credit answer. Seen 3 times in a row at 12:39 – 12:41 (Editor › AI Magic entry, photo and prompt filled): about 2 s once, at least 13 s the last time (Vidu Q2, 12:41:10 – 12:41:23), then 「15」 came back by itself. Logcat has java.net.SocketTimeoutException from CreditSystemManager checkFeatureCredit / getCreditRemain at 12:41:22 – 12:41:32. With no timeouts in the log the price stayed on 8 of 8 returns from the same entry (12:47) and 8 of 8 from the primary entry (12:45 – 12:46), so it goes with a slow network, not the entry. Generate was not pressed in that state, so what it would charge without a shown price is not checked.
Evidence: screenshots/TC-186-end.png screenshots/TC-186-end.txt
Outcome: ebug — ISS-AWA-57

## O-27 · environment · TC-192 · R9-i
Shared account, much heavier now (as O-13, O-20, O-24): another device on qaapp.pdra@gmail.com spent on 2026-12-22 Image to Video −15 (12:23), AI Mini Drama −3 / −1 (12:45), a series of AI Mini Drama image and speech lines (12:51) and AI Mini Drama Video Generation −45 twice (12:56). The balance fell from 361 to 117 between 12:00 and 12:56, of which this segment's own lines are four Video Edit by Chat −21, Image To Video −15 and one AI Art −6 (three failed AI Art tries −6 each were returned +6). Read the balance right before each charged row and expect to buy credits before the next segments.
Evidence: screenshots/R9-i-ledger-1253.png screenshots/R9-i-ledger-1253b.png screenshots/R9-i-ledger-1253c.png screenshots/R9-i-ledger-1258.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-28 · knowledge · TC-190 · R9-j
AI Art 「Baby Face」 with 「Try with example」 failed 3 times in a row (12:50:00, 12:50:38, 12:51:14; about 20 s each) with 「Session timeout. Try again to proceed.」 and worked on the 4th try; every −6 came back as 「Generation failed, credits returned +6」 within about 20 s. Confirms KP-102 on 2612161.
Evidence: screenshots/TC-190-timeout.png screenshots/TC-190-gen.png
Outcome: knowledge — I-392, confirms KP-102

## O-29 · finding · TC-196 · R9-j
Credit pack bought but not delivered, and the app says nothing: My Credits › Buy More › 200 (Pro, TWD 540, Google Play test card), bought at 13:04:19 on 12-22. The app's server check timed out after 15 s (CreditSystemManager doVerifyPurchase … SocketTimeoutException, 13:04:20 – 13:04:35); the spinner went and the page closed to My Credits, still 102, with no message. Credit Details has no line for it. The relaunch at 13:05:27 checked the purchase again by itself and timed out again (13:05:43). The other credit calls (getMemberCreditRemain) answered in between.
Evidence: screenshots/R9-j-packsheet.png screenshots/R9-j-after-pack.png screenshots/R9-j-credits3.png
Outcome: ebug — ISS-AWA-54

## O-30 · environment · - · R9-j
Setup: Mine showed Free at the segment start (the Pro test subscription bought in R8 had lapsed; the yearly test plan renews every 30 min for a limited number of times). Bought again at 13:03 on the Google Play test-card sheet (Claim Holiday Deal › Yearly); Mine then showed Pro. Remove AIGC Watermark read Off after it.
Evidence: screenshots/R9-j-pro.png screenshots/R9-j-playsheet.png screenshots/R9-j-mine-pro.png screenshots/R9-j-switch.png
Outcome: none — Pro bought again on the test sheet, rows ran on Pro

## O-31 · finding · TC-204 · R9-k
Follow-up of O-29: the 200 credits of the 13:04:19 purchase were delivered at 13:16:46, 12 min late: the app's third purchase check (doVerifyPurchase 13:16:44) answered status=OK, balance 39 → 239, Credit Details 「Credit Pack (200 credits) +200」 dated 13:16. Nothing on screen told the buyer about the delay or the later delivery.
Evidence: screenshots/TC-199-ledger.png
Outcome: ebug — ISS-AWA-54

## O-32 · environment · TC-210 · R9-k
Another device kept spending from this account during R9-j: Image To Video -15 (13:07), Talking Avatar -10 (13:16), Character Motion Swap -24 (13:29), Text to Video -40 (13:33), Video Edit by Chat -25 (13:34); none of them pressed on this phone. Each charged row was judged by its own Credit Details line.
Evidence: screenshots/TC-210-ledger.png screenshots/TC-211-ledger.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-33 · tooling · TC-205 · R9-k
Reel Creator helpers: new recipes/reel-controls.steps and recipes/reel-cover-language.steps and tools/reel-cine-prices.sh play the controls rows (TC-198, TC-204, TC-210) in about 2.5 min instead of about 70 single presses; they replace the draft recipes/reel-templates-walk.steps, which was not used. tools/reel-pull-check.sh checks a saved reel and refuses a file an earlier row already pulled (a Save tapped while the result page was still loading wrote nothing, and TC-199's file was first pulled for TC-205). A script tap can land on a completion notice's View: wait for the notice before a tap series when a reel is about to finish.
Outcome: fixed — recipes/reel-controls, reel-cover-language, tools/reel-cine-prices.sh

## O-34 · environment · TC-241 · R9-k
AI Anime Video upload failed twice on 17F_QA_Wifi_5G (supports KP-105 / KP-100, now on the SM-A5560): TC-241's task sat on 「100% Uploading」 and ended on 「Retry」 with S3 「upload response code->400」 (14:09:51 – 14:12:00); 「Retry」 (14:15:53) uploaded with no sign of progress on the card and failed the same way at 14:20:35, then 「Need Help? … Send Feedback」. Ping showed 0% loss but 35 – 450 ms. After Wi-Fi off/on the phone joined CL-WiFi and the next Retry (14:21:20) uploaded in 2 s. The 40 credits were charged once at Generate (Credit Details 14:09), kept through the failures, no second charge by Retry (as O-7). The phone stayed on CL-WiFi after this.
Evidence: screenshots/TC-241-retry.png screenshots/TC-241-retryfail.png screenshots/TC-241-ledger1.png
Outcome: none — network: the phone stays on CL-WiFi (KP-105)

## O-35 · environment · TC-247 · R9-k
Credits in R9-k: one 200-credit pack bought at 14:28 on the Google Play test sheet (test card shown) arrived at once (20 → 220), unlike O-29 / O-31's 12 min. Another device kept spending from this account: Text to Video -28 (13:45), Video Enhancer -1 (14:19), AI Music -5 (14:25); none pressed on this phone, each charged row was judged by its own Credit Details line.
Evidence: screenshots/R9-k-packsheet.png screenshots/TC-247-ledger.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-36 · tooling · TC-258 · R9-k
Replay traps in R9-k: lbl Male matches 「Female」 (KP-134), so R8's route for TC-258 never proved the Male tab; use a tap on the tab itself (355,1571 on 1080 × 2340), which moves the indicator and shows its own row from Baby Face. replay/R9-k-06.steps (TC-257) starts with iv_replace, which exists only when a photo is already on the AI Art page; from an empty page press iv_add_src and set the album to Camera first. The Voice Changer's tab row scrolls with the selected tab, so R9-k-04.steps at fixed x misses 「Other」 (press it last, x 740 after Bright).
Evidence: screenshots/TC-258-male.png screenshots/TC-257-camera.png
Outcome: none — press the Male tab by position; noted in the run plan

## O-37 · finding · TC-253 · R9-l
Talking Avatar from an audio clip (TC-253, 6 s voice) took 13.5 min: apply answered 200 at 14:33:39, the server's session status stayed 「Waiting」 at 14:34:54, 14:39:22 and 14:45:59, done 14:46:59. The task card showed 「Processing… 3 minutes left…」 and an empty bar for the whole wait. The run before it (TC-247, 14:27) took 2.6 min. KP-140's limit is 5 min on average, so one slow run is no failure; server queue, not the phone. TC-241's AI Anime Video processed for 22 min in the same period (18.5 min last run).
Evidence: screenshots/TC-253-list.png screenshots/TC-253-list3.png screenshots/TC-253-listdone.png
Outcome: none — one slow run against an average limit, no failure

## O-38 · finding · TC-270 · R9-l
Text to Image opened from the editor (Photo toolbar › Tools): system Back on its history page went straight to the editor, closing Text to Image too (TC-270-end), once in 7 tries on this row; the other 6 (also after the credits and reference pages) returned to the Text to Image page. The same was seen once in R8 (R8 O-11, PIP Photo entry), so it is intermittent, not a one-off.
Evidence: screenshots/TC-270-history.png screenshots/TC-270-end.png
Outcome: ebug — ISS-AWA-56

## O-39 · finding · TC-276 · R9-l
O-38 again from the PIP Photo toolbar entry: system Back on Text to Image's history page went straight to the editor (TC-276-end), 1 of 11 tries on this row (1 of 7 on TC-270, 1 of 2 in R8 O-11). No single step triggers it: tools/t2i-history-back.sh tried a fresh page, typing, the settings sheet, a model change, the expanded prompt, the reference and credits pages, and a second full replay, all returning to the page. Both misses were a page's first history visit after the full control walk. History's system Back should return to Text to Image; an eBug candidate as intermittent.
Evidence: screenshots/TC-276-history.png screenshots/TC-276-end.png screenshots/TC-270-end.png
Outcome: ebug — ISS-AWA-56

## O-40 · environment · TC-282 · R9-l
Shared account again (as O-13, O-20): Credit Details shows 「Text to Image −2」 at 2026/12/22 15:10, not from this phone (actions.jsonl: the AI Cartoon panel of TC-282 from 15:07 to 15:11, last Text to Image press 15:04), so 195 read 193 at 15:12.
Evidence: screenshots/TC-283-details.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-41 · environment · TC-295 · R9-l
Shared account again (as O-40): 「AI Storytelling −25」 at 2026/12/22 15:29 in Credit Details, not from this phone (TC-295's preview and export at that time), so 193 read 166 at 15:31 with this run's own 「Text to Speech −2」.
Evidence: screenshots/TC-297-details.png
Outcome: none — shared account: other devices spend from it; each charged row was judged by its own Credit Details line

## O-42 · tooling · TC-300 · R9-l
Replay R9-l-05 (TC-300) stopped at step 30: 「lbl Adjust」 is followed at once by a slider tap while the Settings sheet is still opening, and Casual Voice's sliders ignore taps while the preview voice loads or plays (TC-300-replay-5 stayed at 1.0x / 1.0). R8 lost a pitch tap the same way. The next flow needs a 2 s wait after Adjust and between slider taps.
Evidence: screenshots/TC-300-replay-5.png screenshots/TC-300-stop.png
Outcome: none — the next flow needs a 2 s wait after Adjust

## O-43 · spec · TC-330 · R9-n
AI Style Transfer from PIP Photo › Portrait has 5 category tabs (Favorites, AI Anime, AI Cartoon, AI Sketch, Tempo Effects); from a main-track Photo › Portrait it has 8 (also Trending, Body Effect, Background). Both read on 17.0.0 (2612161) with the same photo. No spec in the brief states either set, and R8 passed TC-330 / TC-336 without naming it. TC-328 / TC-334 (「opens with the same options」) are left Pass on the tool's own styles and price; if the tabs count there too, they fail for the same reason.
Evidence: screenshots/TC-328-3.png screenshots/TC-336-t3b.png screenshots/TC-336-prim-a.png screenshots/TC-336-prim-b.png
Outcome: table — for the next draft: [PM] question for Knowledge Center: should AI Style Transfer opened from an overlay photo have the same category tabs as from a main-track photo (Trending, Body Effect, Background are missing)? TC-328/330/334/336 follow the answer

## O-44 · knowledge · TC-336 · R9-n
Opening the Tempo Effects tab on a freshly opened AI Style Transfer panel applies its first effect, 「Electro」, with no press on it (logcat DownloadUriTask starts 30 ms after the tab press) and plays the preview, leaving the playhead at about 00:05 of a 5 s overlay photo. PIP Photo 3 of 3, main-track Photo 1 of 1. It did not happen after a style had been applied and cleared with ∅ (0 of 3). No price, no charge; ✕ discards it.
Evidence: screenshots/TC-336-tempo.png screenshots/TC-336-t5c.png screenshots/TC-336-t6c.png screenshots/TC-336-q1.png screenshots/TC-336-t3c.png
Outcome: knowledge — I-395

## O-45 · finding · TC-331 · R9-n
After an AI Cartoon style is applied to an overlay photo and kept with ✓, the overlay bar's thumbnail on the timeline still shows the original photo while the preview and the export show the styled one (TC-331 Elf: still so at the next look after ✓ and with nothing selected). TC-337's Oil Painting bar looks unchanged too, but that style is close to the original. Not checked on a main-track photo or after reopening the project.
Evidence: screenshots/TC-328-before.png screenshots/TC-331-ok.png screenshots/TC-331-preview-start.png
Outcome: none — held: one project, not checked after reopening or on the main track; look again next run

## O-46 · tooling · TC-331 · R9-n
A style pressed again in the same project comes back from the app's cache without a generation (TC-331: Elf after TC-330 had made it; no new file in AICartoon/Cache). A generating row that follows the controls row must press the tile's regenerate arrows and check for a new cache file. waits.jsonl therefore holds two entries for TC-331, of which only the second (15 s) is a generation; TC-307's 62 s is a wait for a toast already gone (done in 6 s by logcat); TC-337's generation (about 11 s) has no entry.
Evidence: screenshots/TC-331-regen.png
Outcome: none — press the tile's regenerate arrows for a new generation

## O-47 · finding · TC-346 · R9-h
Seen again on R9 (draft ISS-AWA-51): after a song from the editor's AI Music Generator the app leaves the 「Generating...」 popup and opens My AI Music by itself; Back shows the form, a second Back an AI Music Generator page with only its title bar and an empty body, whose ‹ then closes it. 3 of 3 (Global › Audio, Global › AI Magic, Audio › Music).
Evidence: screenshots/TC-346-replay-1.png screenshots/TC-351-back1.png screenshots/TC-351-back2.png screenshots/TC-359-back2.png
Outcome: ebug — ISS-AWA-51

## O-48 · finding · TC-359 · R9-h
Seen again on R9 (draft ISS-AWA-45): in My AI Music, starting a new song puts the rows of songs played earlier into the playing look too (pause icon, waveform open), 2 rows on TC-351 and 3 on TC-359; the log shows one player started per press.
Evidence: screenshots/TC-351-playing.png screenshots/TC-359-playing.png
Outcome: ebug — ISS-AWA-45

## O-49 · finding · TC-368 · R9-h
TC-368 fails again: the Pro tab's My Artwork draws no Text to Image thumbnails while the AI Magic tab's draws them (draft ISS-AWA-42; R8 had both pages alike). The Dec 22 group was made earlier the same day; the state held for 7 min and across two opens.
Evidence: screenshots/TC-368-tti-after.png screenshots/TC-368-aimagic.png
Outcome: ebug — ISS-AWA-42

## O-50 · environment · TC-358 · R9-h
The account's Pro monthly bonus arrived in the middle of a row: +100 at 16:35 (Credit Details 「Monthly Credit Bonus (for Pro Subscribers)」, log eventId giveaway_monthly, expires in a month), and a push 「Your benefits end in 1 days」 came at the same time: the test Pro may lapse by 12-23, read the tier before the Pro rows of R9-h.
Evidence: screenshots/TC-358-ledger.png screenshots/TC-356-before.png
Outcome: none — tier read at the start of R9-h, Pro bought again

## O-51 · tooling · TC-342 · R9-h
Tools and recipes changed in R9-n: recipes/music-controls.steps finished (was a draft); tools/music-chips.sh drags 500 px (700 jumped over 「Sports & Action」) and can read a chip as NOT-selected just after its press (Dreamy, TC-350: it was selected); new tools/music-chips-all.sh, music-generate.sh, music-song-check.sh, tl-crops.sh. lbl Pro on the Launcher presses 「New Project」: use id layout_premium (it left one empty project at the segment start). A 「Good news!」 notice over My Artwork hides the page from scrollto: close it first. waits.jsonl is too long for TC-343 (44 s, about 20 s real: a 30 s waitfor for the popup, which UiAutomator cannot see, KP-133) and TC-370 (131 s, 57 s real by logcat).
Outcome: fixed — recipes/music-controls.steps finished, new music tools

## O-52 · finding · TC-368 · R9-h
Cause of O-49 (ISS-AWA-42): the Pro tab's My Artwork and the Recent page load Text to Image thumbnails from /sdcard/Android/data/<pkg>/files/TextToImage/Cache/1_<time>.png; those files are gone (the folder holds no .png at 16:59), so Glide logs FileNotFoundException ENOENT for each and the tiles stay black (Pro page) or grey placeholders (Recent). The AI Magic tab's My Artwork draws the same images. What removed the files was not seen.
Evidence: logs/R9-n-20261222-165754/logcat-live.txt screenshots/TC-368-tti-after.png screenshots/TC-365-recent.png
Outcome: ebug — ISS-AWA-42

## O-53 · environment · TC-008 · wrap-up
Setup of R9-h: the test Pro had lapsed again at the segment start (Mine: Free, last tab 「Mine」); bought again at 17:01 on the Google Play test-card sheet, monthly bonus +100 (202 → 302). TC-008's pm clear removed every project and local history of this run from the phone; after Google sign-in without a password the account read Pro, 327 credits (+30 loyalty bonus).
Evidence: screenshots/R9-h-mine.png screenshots/R9-h-playsheet.png screenshots/R9-h-end-pro.png
Outcome: none — state after the run, in the checkpoint

## O-54 · spec · TC-119 · wrap-up
Two PM decisions left the eBug batch under the 2026-12-22 rule (a clarification alone goes to Knowledge Center): (1) should AI Music Generator songs carry a CyberLink C2PA manifest? Jira PDRA-649 puts result audio in scope, the C2PA sheet lists the tool as unsigned and RD leaves it out of the feature (TC-119, TC-343, TC-351, TC-359; was ISS-AWA-17); (2) Q-22, Video Edit by Chat half: first layer or under Effects on the Video / PIP Video toolbars (TC-172, TC-178; was ISS-AWA-31; the Reel Creator half is DRA262612P0088).
Outcome: table — for the next draft: add (1) as a new [PM] question, mark the Video Edit by Chat half of Q-22 [PM]; not sent to Knowledge Center (needs the user)

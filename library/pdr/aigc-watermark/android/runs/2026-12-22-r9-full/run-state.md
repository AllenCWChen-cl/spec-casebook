# Run state — R9 Round 9: full run of Android v10 on 17.0.0 (2612161), TR261216-0056, Samsung SM-A5560, current run format

Table: library/pdr/aigc-watermark/android/cases.csv
Phases: library/pdr/aigc-watermark/android/drafts/20261201-130000/phases.json R9
Started: 2026-12-22T01:03:26.771Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-22T01:07:27.426Z · next TC-009 (R9-b)
{"Pass":7,"Not run":322,"Fail":4}

R9-a done (7 Pass). 17.0.0 (2612161), Stage (STAGE pill), Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro (test subscription bought 2026-12-22 09:06, renews every 30 min and can lapse within hours: read Mine at the next start). Credits 270 read 09:06. Remove AIGC Watermark set back Off. No task in use, nothing generating, nothing half-done; app on Launcher Home. Last log pull: R9-a-20261222-090716.

### 2026-12-22T01:19:31.942Z · next TC-020 (R9-c)
{"Pass":20,"Blocked":2,"Not run":307,"Fail":4}

R9-b done (13 Pass, 2 Blocked test-data: TC-052, TC-053, Instagram not installed). 17.0.0 (2612161), Stage (STAGE pill), Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro (Mine, read 09:18). Credits 252 read 09:18 (270 at the start; 4 Text to Image -12, AI Art -6 +6 -6). Remove AIGC Watermark set back Off, read back. No task in use, nothing generating, nothing half-done; app on Launcher Home. My Artwork now holds 4 Text to Image results and 1 AI Art result of Dec 22. Last log pull: R9-b-20261222-091907; capture running again. Waiting on an image result: see observation O-2 (do not wait on iv_download).

### 2026-12-22T01:45:29.622Z · next TC-017 (R9-d)
{"Pass":32,"Blocked":6,"Not run":291,"Fail":4}

R9-c done (12 Pass, 4 Blocked test-data: TC-092 no Flux model, TC-095 no Hailuo model, TC-044 and TC-045 Instagram not installed). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro and 80 credits (Mine, read about 09:46; 252 at the start, six Image to Video tasks -32 -40 -25 -40 -15 -20). Remove AIGC Watermark Off, read back. Nothing generating, nothing half-done; app on Launcher Home. My Artwork › Image to Video holds Custom 1 (Veo 3.1), 2 (Seedance 2.0), 3 (Kling O3), 4 (Wan 2.7), 5 (Vidu Q2), 6 (Pixverse V6) of Dec 22, all saved with the switch Off; Custom 1 also On. Add Media album is on Camera for photos. A stray New Project opened by a label press and was left empty. Last log pull: R9-c-20261222-094436; capture running again. O-4 is a finding (Image to Video card stays Processing after a poll timeout). Replay flows with a generation have no wait before 「id btn_action」 (O-5): play them only up to Generate. 80 credits will not cover R9-d: buy a pack first.

### 2026-12-22T02:50:16.198Z · next TC-012 (R9-e)
{"Pass":54,"Blocked":14,"Fail":5,"Not run":260}

R9-d done (22 Pass, 1 Fail defect: TC-042 colour shift in the Off save of the 512 x 512 Talking Avatar; 4 Blocked defect: TC-032, TC-033, TC-034, TC-110 AI Storytelling 429, DRA262612P0140 / P0225; 4 Blocked test-data: TC-029, TC-030, TC-031, TC-109 no Video Object Removal on Android). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro, 157 credits (My Credits, read 10:49; 80 at the start, +500 test pack at 09:46). Remove AIGC Watermark Off, read back at the end (screenshots/R9-d-end-switch.png). Nothing generating, nothing half-done; app on Launcher Home. Tasks of Dec 22 in My Artwork: Video Edit by Chat 1 (Gemini Omni Flash 1.1, saved Off + On) and 2 (Kling O3, Off); Reel Creator Micro Cinema 01 (Off + On) and Horror Movie 01 (Off); Character Motion Swap 1 (Wan, Off + On) and 2 (Kling, Off); AI Anime Video Vivid (Off + On); Talking Avatar 1 (Off + On). Two failed stories in AI Storytelling, 2 x 25 credits not refunded by 10:49: re-read Credit Details at the next segment end. Add Media album is on U_VIDEO. Uploads were slow (one Motion Swap upload failed, its Retry was free, O-7). A label press while a model sheet is still opening can pick the neighbour (Happy Horse for Kling O3): read the model back before Generate. My Artwork tiles sit at other heights than in the flows, their taps at 290,1870 stop: open the tile by hand, then --from the View step. Last log pull: R9-d-20261222-104956; capture running again.

### 2026-12-22T03:06:43.129Z · next TC-014 (R9-f)
{"Pass":63,"Blocked":18,"Fail":5,"Not run":247}

R9-e done (9 Pass; 4 Blocked test-data, n/a: Text to Video offers no Flux, Vidu, Hailuo or Pixverse model: TC-101, TC-103, TC-104, TC-105). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro, 19 credits (My Credits, read 11:03; 157 at the start, four Text to Video charges 30 + 28 + 40 + 40, one each in Credit Details): buy a test pack before the next generating rows. Remove AIGC Watermark Off, read back at the end (screenshots/R9-e-end-switch.png). Nothing generating, nothing half-done; app on Launcher Home. Text to Video tasks of Dec 22: Custom 1 (Kling O3, 9:16, saved Off), Custom 2 (Veo 3.1, 16:9, saved Off twice + On), Custom 3 (Seedance 2.0, saved Off), Custom 4 (Wan 2.7, saved Off); one new project from TC-035's Full Editor. AI Storytelling 2 x 25 credits still not refunded at 11:06 (O-11, follow-up of O-9). waitfor View matches the spinner: use Processing --gone (O-12). Last log pull: R9-e-20261222-110627; capture running again.

### 2026-12-22T03:23:35.487Z · next TC-070 (R9-g)
{"Pass":71,"Blocked":21,"Fail":8,"Not run":233}

R9-f done (8 Pass; 3 Fail defect: TC-054, TC-057 no music AIGC dialog (DRA262611P0229, KF-011), TC-119 songs without C2PA (KF-008); 3 Blocked: TC-055, TC-056 upstream TC-054, TC-120 n/a no lyrics path). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro, 473 credits (My Credits, read 11:22; 19 at the start, +500 test pack, −10 AI Music, −10 AI Music, −25 Image to Video, and −1 Video Enhancer at 11:12 that is not from this phone's presses, O-13). No AI Storytelling refund line seen among the entries since 11:03. Remove AIGC Watermark Off, read back at the end (screenshots/R9-f-end-switch.png). Export dialog 「Don't show again」 never ticked. Nothing generating, nothing half-done; app on Launcher Home. Project 「AI Music Generator 12-22」 (camera photo + song 01) and an empty new project made by a wrong press; Image to Video Custom 7 (Gemini Omni Flash 1.2, saved Off). New finding O-14 (My AI Music: a paused song will not play after reopening the page). Last log pull: R9-f-20261222-112307; capture running again.

### 2026-12-22T03:59:36.428Z · next TC-159 (R9-i)
{"Pass":92,"Blocked":23,"Fail":15,"Not run":203}

R9-g done (21 Pass; 7 Fail: TC-064, TC-067, TC-070, TC-073, TC-076 question Q-10, TC-157 question Q-13, TC-126 defect KF-010; 2 Blocked test-data: TC-079, TC-080 no Instagram). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Account qaapp.pdra@gmail.com, tier Pro, 361 credits (Mine, read 12:00 after a relaunch; 473 at the start; own lines −40 AI Anime Video, −2 Text to Speech, −15 +15 −15 Image to Video; Character Motion Swap −30 at 11:54 and AI Storytelling −25 at 11:57 are not from this phone's presses, O-20: read the balance before each charged row). Remove AIGC Watermark Off, read back (screenshots/R9-g-end-switch.png). Export dialog 「Don't show again」 never ticked. Nothing generating, nothing half-done; app relaunched (clears the editors left alive, O-16), on Launcher Home. Projects 「Project 12-22」 (Image to Video Custom 9) and 12-22(2) – (7); (5), (6), (7) hold extra AI Anime clips from O-16. Stage pushes cover the top bar for seconds (O-17): check the screen after a press on Export or ⌂. Full-screen hint comes on the first Play after a launch. Last log pull: R9-g-20261222-115833; capture running again.

### 2026-12-22T05:01:34.628Z · next TC-196 (R9-j)
{"Pass":124,"Blocked":23,"Fail":20,"Not run":166}

R9-i done (32 Pass; 5 Fail: TC-159 spec-addition; TC-172, TC-173, TC-178, TC-179 question Q-22). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. App language: relaunch only with 'launch --lang en' (a plain launch brings the phone's zh-Hant, O-21). Account qaapp.pdra@gmail.com, tier Pro, 102 credits (Mine, read 13:01). Another device is spending from this account (AI Mini Drama, −45 a video, O-27): read the balance and Credit Details around each charged row, and buy a test pack before R9-j (R9-j needs more than 102). Remove AIGC Watermark Off, read back 13:00 (screenshots/R9-i-end-switch.png). Nothing generating, nothing half-done; app relaunched (clears the editors left alive, O-16 / O-25), on Launcher Home. Projects 「Project 12-22(9)」 holds U_20250224163404216.mp4 alone on the main track; (8) holds it twice (O-25) plus an overlay clip. Last tasks: Video Edit by Chat - 6, Image to Video Custom 11, AI Art Baby Face (not saved). In the editor use drag along the toolbar, never scrollto (O-23); 'lbl Project' and 'lbl Leave' hit the wrong element: tap 757 2150 --on Project, id action2Button. O-22: 18 credits a second is Happy Horse's rate, a possible lead. Last log pull: R9-i-20261222-130048; capture running again.

### 2026-12-22T05:51:13.605Z · next TC-232 (R9-k)
{"Pass":144,"Blocked":23,"Fail":24,"Not run":142}

R9-j done (20 Pass; 4 Fail: TC-202, TC-203, TC-208, TC-209 question Q-22, known). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi on. Relaunch only with 'launch --lang en' (O-21). Account qaapp.pdra@gmail.com, tier Pro (test subscription bought again 13:03, renews every 30 min a limited number of times: read Mine at the start), 116 credits (Pro page 13:49). R9-k has charged rows (AI Anime Video 40, Talking Avatar 10 …): work out its need first; a 200 pack arrived 12 min late (O-29 / O-31), so buy early and relaunch if it does not show. Another device spends from this account (O-32): judge charges by Credit Details. Remove AIGC Watermark Off, read back 13:50 (screenshots/R9-j-end-switch.png). Nothing generating, nothing half-done; app relaunched, on Launcher Home. Project 「Project 12-22(9)」 holds U_20250224163404216.mp4 alone on the main track. Last tasks: Reel Creator Micro Cinema 04, Text to Video Custom 5. Last log pull: R9-j-20261222-135032; capture running again.

### 2026-12-22T06:49:39.242Z · next TC-268 (R9-l)
{"Pass":180,"Blocked":23,"Fail":24,"Not run":106}

R9-k done (36 Pass). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0. Wi-Fi on, but now on CL-WiFi, not 17F_QA_Wifi_5G (switched 14:21 after two failed AI Anime uploads, O-34). Relaunch only with 'launch --lang en' (O-21). Account qaapp.pdra@gmail.com, tier Pro, 201 credits (Pro page 14:49); a 200 pack bought 14:28 on the test sheet arrived at once (O-35). Another device spends from this account (O-32, O-35): judge charges by Credit Details. Remove AIGC Watermark Off, read back 14:48 (screenshots/R9-k-end-switch.png). Nothing generating, nothing half-done; app on Launcher Home. Project 「Project 12-22(9)」 holds U_20250224163404216.mp4 alone on the main track (its test overlay and audio clip were deleted again). Add Media album: Camera for photos. Last tasks: AI Anime Video 「Vivid」 0:10, Talking Avatar 3, AI Art Baby Face, Text to Image red kite. Talking Avatar's server queue was slow (13.5 min, O-37). Last log pull: R9-k-20261222-144848; capture running again.

### 2026-12-22T07:37:33.508Z · next TC-304 (R9-m)
{"Pass":200,"Blocked":23,"Fail":36,"Not run":74}

R9-l done (20 Pass, 12 Fail as question; 4 Fail defect carried: TC-272/273/278/279). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0, Wi-Fi CL-WiFi. Relaunch only with 'launch --lang en' (O-21). Account qaapp.pdra@gmail.com, tier Pro, 164 credits (AI Magic tab 15:36). Another device spends from this account (O-40, O-41): judge charges by Credit Details. Remove AIGC Watermark Off, read back 15:36 (screenshots/R9-l-end-switch.png). Export dialog 「Don't show again」 never ticked. Nothing generating, nothing half-done; app on Launcher Home. Project 「Project 12-22(9)」 holds U_20250224163404216.mp4 on the main track plus TC-301's voice (TimeLineAudio_1_1797924873279.mp3) on audio track 1 and its title on overlay track 1, both at 00:00: delete them before a row that needs the clip alone. New projects AI Cartoon 12-22, 12-22(1), AI Sketch 12-22, 12-22(1). Add Media album: Camera. New recipes: t2i-controls, style-cartoon-controls, style-sketch-controls (also fit the PIP Photo style rows of R9-m), launcher-style-tool, launcher-style-exit(-arrow), tts-aimagic-exit. Casual Voice Adjust sliders need a 2 s wait (O-42). Text to Image history Back closes the tool now and then (O-38, O-39). Last log pull: R9-l-20261222-153657; capture running again.

### 2026-12-22T08:19:47.109Z · next TC-340 (R9-n)
{"Pass":226,"Blocked":23,"Fail":46,"Not run":38}

R9-m done (26 Pass, 10 Fail as question: TC-307/313/319/325/331/337 preview label Q-10 + manifest Q-13, TC-314/315 selection DRA262611P0349, TC-330/336 new: PIP Photo's AI Style Transfer panel lacks the Trending, Body Effect and Background tabs, O-43). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0. Relaunch only with 'launch --lang en' (O-21). Account qaapp.pdra@gmail.com, tier Pro, 162 credits (Pro tab 16:16; the segment's only charge is TC-307's Text to Speech -2 at 15:41). Remove AIGC Watermark Off, read back 16:18 (screenshots/R9-m-end-switch.png). Export dialog 「Don't show again」 never ticked. Nothing generating, nothing half-done; app on Launcher Home. New projects 「Project 12-22(10)」 to (15) hold AI content (TTS, Voice Changer x3, Elf, Oil Painting); the last one, made for the tab comparison, holds only the camera photo 20261013_145707.jpg, nothing applied. Styles come back from a cache when pressed again: press the regenerate arrows (O-46). Last log pull: R9-m-20261222-161841; capture running again.

### 2026-12-22T08:59:18.049Z · next TC-008 (R9-h)
{"Pass":250,"Blocked":29,"Fail":51,"Not run":3}

R9-n done (24 Pass, 5 Fail, 6 Blocked; Fail: TC-343/351/359 defect = no music AIGC dialog DRA262611P0229 Won't Fix + songs without C2PA KF-008; TC-367 question DRA262611P0350; TC-368 defect, Pro tab My Artwork draws no Text to Image thumbnails, draft ISS-AWA-42, failed again after R8's Pass, cause in O-52; Blocked: TC-344/345/352/353/360/361, upstream the missing music dialog). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0. Relaunch only with 'launch --lang en' (O-21). Account qaapp.pdra@gmail.com, tier Pro (a push says the benefits end in 1 day: read the tier before R9-h's Pro rows, O-50), 202 credits (AI Magic pill 16:57; charges of the segment: AI Music 3 x 5, Image to Video 3 x 15, monthly bonus +100 at 16:35, all in Credit Details). Remove AIGC Watermark Off, read back 16:57 (screenshots/R9-n-end-switch.png). Music and export dialogs' 「Don't show again」 never ticked; YouTube / Facebook share notes' neither. Nothing generating, nothing half-done; app on Launcher Home. New projects: one empty project from a wrong press at the start, 「Project 12-22(17)」 (non-AI clip 00:06 alone) and two from Full Editor. Newest Image to Video tasks Custom 12 - 14, all saved Off. Last log pull: R9-n-20261222-165754; capture running again.

### 2026-12-22T09:08:09.475Z · all recorded
{"Pass":251,"Blocked":30,"Fail":52}

R9-h done (1 Pass, 1 Fail question, 1 Blocked defect). 17.0.0 (2612161), Stage, Samsung R5CXA1FBTFJ, volume 0. App data reset by TC-008 (17:05), signed in again as qaapp.pdra@gmail.com, tier Pro (test subscription bought 17:01), 327 credits (Pro tab 17:07). Remove AIGC Watermark Off, read back after a relaunch. No projects left on the phone; the export dialog's 「Don't show again」 is unticked again by the reset. Nothing generating, nothing half-done; app on Launcher Home. Last log pull R9-h-20261222-170753 --end, capture stopped. Phase R9 cases all recorded; next: phase wrap-up.

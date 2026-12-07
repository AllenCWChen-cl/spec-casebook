# AI Mini Drama — spec board notes (spec set 2026-10-16)

Working notes taken while reading the rendered tiles. Coordinates are PDF points (top-left origin) on the single
canvas page; tiles in `regions/pm-tiles/` and `regions/design-tiles/` are named `x<X>-y<Y>.png`.

## PM spec — board index (from pm-overview.png)

| Board | Region (x, y, w, h) |
|---|---|
| Top mockup group (chat states: Characters Result, preview video, Storyboard Preview, video settings) | 14400, 0, 2900, 3600 |
| Main flow | 400, 5700, 9500, 8800 |
| Error Handling | 10570, 5530, 6800, 8750 |
| 0930 updated (two strips) | 10500, 14700, 3400, 2600 |
| 1002 update | 14300, 14700, 6800, 3300 |
| Later updates (four boards) | 14200, 18000, 7000, 9500 |

## PM — Error Handling board

Rules (annotation text):
- Short & long tasks
  - **4XXX [moderation error]** — known immediately. Solution: refund credits and show "Edit"; the user must resend the prompt.
  - **5XXX [3rd-party server dead]** — TBD? Solution: refund credits and show "Edit", show more info (try later); the user must resend the prompt.
- Long tasks only
  - **6XXX [upload not success or not apply]** — Solution: 1) immediately show "Retry"; 2) after 3 hrs refund and show "Edit".

### Character generation (4xxx & 5xxx)
- Missing-character sheet: "1 characters isn't set yet / It needs a look before you can continue." (unset slot shows "!" with name, e.g. Chloe), balance pill, buttons **Generate with AI ◆6** and **Choose myself**, X close.
- Generating state: "Generating…" sheet, placeholder tile, disabled "generating…" button.
- Failure: **"Couldn't create image" / "We couldn't create this character. Your credits have been refunded. Try again."** with Error tile and **Got it** → Got it leads to Change Characters (Character Library picker).
- Partial failure: **"Couldn't create some images"** with the same body.
- Change Characters page: X, title "Change Characters", ✓, cast tabs (Sophie, The Manager, HR, Chloe), "Character Library" + filter icon, "Create my character" tile, library cards with "My character" tag.

### Storyboard (4xxx & 5xxx)
- 4xxx scene card: "Couldn't create image ⓘ / Your credits have been refunded. Try editing the description for a different result." + **Edit**.
- 5xxx scene card: "Couldn't create image / Your credits have been refunded. The service is busy — try again later." + **Edit**.
- ⓘ dialog (4xxx): "Couldn't generate this image / Your credits have been refunded. This description may not meet our terms of service, such as violence, NSFW content, or content involving minors. Edit it below and try again." + Got it; "terms of service" links to https://www.cyberlink.com/stat/policy/enu/tos.html…
- **10/13 update:** 4xxx dialog adds violation examples (violence, NSFW, minors). 5xxx card removes the ⓘ and opens no dialog.
- Chat: "Here's your storyboard" → Storyboard Result list (View more >); failed scenes show a ⟳ thumbnail.
- Scene detail (X, "Scene 1", ‹ ›): failed image shows the error card with Edit; title + full script below; Edit makes the description editable with **Regenerate Image ◆6** at the bottom.
- During regeneration: X → **"Stop and lose your credits? / This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded." Leave anyway / Keep Generating.**
- After success the scene shows the new image (… menu on the image).

## PM — Chat result states (`pm-top-mockups`)
- After the cast is set: "The characters look great! Ready to create the storyboard?" + card **Create storyboard ◆15 · Generate**.
- After a character change: "Characters updated! Regenerate the storyboard to match?" + Create storyboard card.
- After the storyboard: **"Choose your video settings"** — Model: **Seedance 2.0** ("Best for cinematic, beautiful, high-detail videos") / **Seedance 2.0 Mini**; Video length: **Preview • 30 sec** / **Full Video • 90 sec**; **Generate Video ◆120**.
- User bubble after Generate: "Generate / Model: Seedance 2.0 Mini / Generation length: The first 30s".
- Storyboard Preview card: "<title> 1:30 / See how your story flows before generating the full video" + **Create video**.
- After the preview video: "Here's your drama." then "Looking good! Ready for the full video?" + **Create the full episode (90 sec) ◆120 · Generate**.
- Composer always shows "More ideas +" chip, placeholder "Enter your idea to create drama", mic.
- Assistant prompt catalogue (annotation, `{}` = count):
  - Characters: "Ready to create your characters? ({})" (after adding characters); "The character descriptions have been updated. Ready to re-create the character images? ({})"; "The characters have been updated ({}). Ready to regenerate the storyboard to match?" + "and {} beats are affected"; "{} characters still need images. Ready to create them?"; "Every character has an image. Ready to create your storyboard?"; "The character images are finished. Ready to create your storyboard?"; "The characters have been updated, so {} storyboard images are out of date. Ready to re-create them?"; "The character images have been updated. Ready to create the remaining {} videos?"
  - Storyboard: "Ready to create your storyboard?" (no story yet); "The story is written. Ready to create images for these {} beats?"; "No beat has an image yet. Ready to create your storyboard images?"; "{} storyboard images are out of date. Ready to re-create them?"; "Every frame is done. Ready to create your video?" (PM note: storyboard.all_videos.q and ladder.beat_video.q share this exact English — PM to confirm intent).
  - "(after storyboard) Choose your video settings"; "(after preview video) Looking good! Ready for the full video?"

## Design — 1005 update: offline / outline failures (`ds-extra`)
- **Offline send** (idea sent while offline): user bubble stays; message "You're offline. Check your connection and try again." + **Try again**.
- **Outline generation fails — 4xxx**: "I couldn't write a story from this idea. It may not meet our terms of service. Try describing it a different way." (no Try again).
- **Outline generation fails — 5xxx**: "Something went wrong on my end. Let's try that again." + **Try again**.
- **Credit charge fails (offline) on an action card**: the card (e.g. Create storyboard ◆15 · Generate) reappears with inline "ⓘ You're offline. Check your connection and try again." below it.
- Format question text: "What format would you like for your video?"; answer bubble "1. Video language: English / 2. Captions: Yes".

### Error Handling board, continued (OCR `boards/pm-error-handling.md`)
- **Storyboard TTS fail**: Storyboard Preview card shows "ⓘ Couldn't create the storyboard preview. Your credits have been refunded. Try again." + **Retry ◆1**.
- **Storyboard STT fail**: "ⓘ Storyboard preview unavailable. Try again to generate the preview." + **Retry**.
- **Storyboard with failed scene images**: Storyboard Preview shows "ⓘ Storyboard preview unavailable. Complete the image generation above first to view the preview." with **no generate button** for the preview; failed scene thumbnails show only the ⟳ icon (10/6 update: thumbnails 9:16, "Regenerate" text removed). Error text stays inside the frame: 4xxx "Edit the description and try again." / 5xxx "The service is busy. Try again later." (10/6 update). A "Create video anyways" option appears in one variant.
- **Video (4xxx & 5xxx)**:
  - 4xxx clip card: "Couldn't create video ⓘ / Your credits have been refunded. Try editing the description for a different result."; ⓘ → dialog "Couldn't generate this video / Your credits have been refunded. The description may not meet our terms of service, such as violence, NSFW content, or content involving minors. Edit the description to try again." + Got it (terms of service link). 10/13 update: 4xxx dialog adds violation examples.
  - 5xxx clip card: "Couldn't create video / Your credits have been refunded. The service is busy - try again later." 10/13 update: 5xxx card has no ⓘ and opens no dialog.
  - Chat after clip failures: "{n} scenes couldn't be generated. Your credits have been refunded. Tap Edit to regenerate, or tell me what to change."; banner "Some videos couldn't be generated. Try again." / "Some videos need another try."; "Some videos aren't ready yet".
  - Scene-video editor: description text with sections **Cinematic Style / Scene / Motion / Camera** (plain editable text, section headings kept, one paragraph per section) and **Regenerate Video ◆30** (price depends on the model already used).
- **Video (6xxx)**: clip card "Couldn't create video ⓘ / Something went wrong. Give it another try." then "Your credits have been refunded. Edit the description and try again." + **Edit**.
- Result page actions: **Full Edit**, **Export Full Video**. 10/6 update: Full Edit preview area large, description stays inside the frame; ⓘ removed (not in v1).
- Older wording on board: "Are you ready to create video?" / "Yes, create video"; "Continue making next episode".

## PM — 0930 updated (`pm-0930-updates`)
Flows drawn to match the UX-states spec:
- **Offline (§5)**: sending an idea / Continue / Create with no network → AI message "You're offline. Check your connection and try again." + **Try again**; no credits charged, no request sent. Network lost mid-generation → resumes automatically after recovery.
- **4xxx outline (§5)**: after a 4xxx the user retypes the idea → reuses the language / ratio / captions already chosen; the format card is **not** shown again; generation starts directly.
- **Outline failure = AI chat message (no card).** 4xxx: no button, user retypes the idea and it generates with the chosen format. 5xxx: **Try again** resends the original idea + format. Leaving before the outline exists still shows "Leave this chat?".
- **§3.2 Leave during storyboard generation / app killed**: returning from History stops at "Are you ready to create storyboard?"-style offer ("Yes, create storyboard"); Generate re-prices and charges again (killed app: no refund pending RD). Leaving while "Thinking…" (pricing) shows no dialog.
- **Leave chat during video generation**: toast **"We'll keep making your video. Find it in History."** (no stop dialog). Back / New chat / History / system back during a short generation (storyboard/character) → **"Stop and lose your credits? / This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded." Leave anyway / Keep Generating.**
- **§6.2 Video done while user is elsewhere in the app**: task-completed toast "Good news! Your "{Drama title}" is ready. Tap here to view your results." with **Close / View** (View → History). Failure: no toast. 10/6 update: only once the whole video is done (every scene succeeded); 6xxx auto-retry is not "done".
- **§6.3 App in background**: push only on success — Title "Your drama is ready", Body ""{Drama title}" is done. Tap to watch it."; tap opens that chat scrolled to the video card. Partial/total failure: no push. 10/6: once per finished video.
- **Notification pre-prompt**: on the first "Yes, create video" → "Get notified when your video is ready? / Videos take a few minutes. We'll let you know as soon as yours is done." **Notify me** (then the system permission) / **Not now** (never shown again).
- **Download (10/6 update)**: no download dialog; the download button becomes a spinner, then toast **"Saved to your device."**
- **History (§2/§9)**: card name = the drama title Iris generated (user can Rename); card shows date-time, title, size ("455 MB"); hint "To keep the file lightweight, we kept only the generated story outline, images and videos."
- **Delete (10/5 update, Bug 0017)**: single "Delete this drama? / "{title}" and its videos will be permanently deleted." Cancel / Delete; multiple "Delete 3 dramas? / These chats and their videos will be permanently deleted." (no names).
- **Bug 0014**: names use the drama title (§2, §13.9).
- Format card: "What format would you like for your video?" 1. Video language: English / Spanish / French / German / Japanese / Korean / Chinese; 2. Captions: "Yes, include captions" / "No captions"; **Continue**. Status lines: "I'll create a story outline - give me a moment...", "Writing your story...", "I'll create a storyboard - give me a moment...", "Creating your scene...".
- Launcher banner: "AI Mini Drama with Seedance 2.0 >".

## PM — Main flow (`pm-main-flow`)
- **Entry**: Launcher shortcut "AI Mini Drama" in the small shortcuts (4th); feature intro "AI Mini Drama / Turn your idea into a video—same characters, same voices, every scene." with "Don't show again".
- **Landing**: "Hi, I'm your / AI Drama Assistant", "Describe your idea and watch it come to life as a short drama.", **Create Your Drama**, "Start from a template" + **More >** (template area; "More" hidden when fewer than 6 templates). Template preview → **Make my version**; template badge "Free for the first 3 times" (MX).
- **Composer**: "• Surprise me" + 2 UI inspirations from CMS (text inspiration from CMS); Surprise me picks 1 of 10 strings at random; pressing Surprise me repeatedly **appends** to the existing text instead of replacing it. **Text limit: 1000 characters.** Placeholder "Enter your idea to create drama".
- **Format**: "What format would you like for your video?" — 1. Video language (English, Spanish, French, German, Japanese, Korean, Chinese); 2. Captions ("Yes, include captions" / "No captions"); **Continue**. Answer bubble "1. Video language: English / 2. Captions: Yes".
- **Outline generating**: "I'll create a story outline - give me a moment..." / "I'll create your story outline and characters - give me a moment..." / "Writing your story..."; leaving before the outline exists → **"Leave this chat? / Your story outline isn't ready yet, so this chat won't be saved." Leave anyway / Stay** (Bug 0018, §3.2/§3.3). Only chats that reached the story outline are saved to recent tasks (Bug 0012, §2). Back without anything → back to home page, not saved to History.
- **Outline result**: "Story Outline & Characters Result": Story Outline text + "Possible Characters:" list; "Choose your characters to continue."
- **Characters**: tap a character → Change Characters / Character Library (filters e.g. "Female ×", "Young Adults ×"; "My characters only"; Gender, Ethnicity (Caucasian…), Age 1–100). Leaving the picker with changes → **"Discard character changes? / The characters you picked here won't be saved if you leave." Discard / Keep Editing.** Applying only some characters is allowed ("僅套用部分角色").
- **Missing characters sheet**: singular "1 characters isn't set yet / It needs a look before you can continue." + **Generate with AI ◆6** / **Choose myself**; plural "{n} characters aren't set yet / They need a look before you can continue." + **Generate with AI ◆6*n**; generating "Generating..."; done "Your character is all set!" / "{n} characters are all set!" + **Confirm**.
- **Make your character** (Create my character): "Create front, side, and back views of your character for consistent results."; description field "Describe the image you want to create, including the subject, style, mood, and details.." with **0/1000** counter and Clear; **Gender*** (Female / Male / Others), **Ethnicity*** (Asian / White / African / Hispanic …), **Age*** (0–100); "Upload 1 reference photo" (Add Media: Photos / iStock / GIPHY); **Generate ◆7**. Rules: text **or** photo is enough to generate; gender/ethnicity/age required; confirm or X both save the generated character. 10/13 update: X with any input → **"Discard this character? / What you've entered won't be saved." Discard / Keep editing**; leaving does not save.
- **Reference photo crop** (note beside the form, canvas x≈4550 y≈12320; low-confidence OCR, confirmed by a render on
  2026-10-22, REQ-031): 「可以 crop / pinch to 縮放」 and 「只送 crop 後的圖」 — the photo can be cropped and pinched to zoom,
  and only the cropped image is sent. Missed by the first reading; found through the spec agent v1 cross-check.
- **Reference photo checks**: multiple people → warning, not blocking: "More than one person detected / For the best result, use a photo with just one person." **Generate anyway / Use another photo**; celebrity → blocked: "This photo can't be used / It looks like a real public figure. Please try another photo."; no person → "No person detected / Results may not turn out well. Want to try anyway?".
- **Character card menu**: Delete → "Delete this character? / This character will be permanently deleted and can't be recovered." Cancel / Delete; **CL stock characters cannot be deleted**; Report → Send Feedback form (AI Issues, AI Feature Name*, What is the issue?*, What prompt did you use?, Submit).
- **Storyboard**: "The characters look great! Ready to create the storyboard?" → Create storyboard ◆15 Generate → "Thinking..." (pricing; storyboard price = {n} panel images + TTS used by the animatic) → leaving while generating shows Stop and lose your credits? (Leave anyway / Keep Generating) → "Here's your storyboard" + Storyboard Result (View more) + **Storyboard Preview** ("<title> 1:30 / See your story as pictures with a voice telling it. The real video comes next." / "See how your story flows before generating the full video" + Create video).
- **Video settings**: "Choose your video settings": Model Seedance 2.0 ("Best for cinematic, beautiful, high-detail videos") / Seedance 2.0 Mini ("Best for speed, value, and quick drafts"); Video length Preview • 30 sec / Full Video • 90 sec; **Generate Video ◆120** (2.0) / **◆60** (Mini) for the preview. Status "I'll create a video - give me a moment..."; result "Here's your drama." then "Looking good! Ready for the full video?" + Create the full episode (90 sec) ◆120; "Continue making next episode".
- **Leaving during video generation (10/13 update)**: toast "We'll keep making your video. Find it in History." (video keeps generating in background) + the first time only, a blue bubble hint under the History button "Find your video here in History." — tap anywhere or History to dismiss; never shown again.
- **Result**: **Full Edit** (independent video clips, 6 scenes = 6 clips) and **Export Full Video** (one flattened video); failed video clip default duration 15 s; Auto Edit autoplay rule (tap thumbnail to seek timeline); when captions are on, download includes captions.
- Open items on the board: ref. image fail?, preset by age/gender, animatic TTS/STT fail?, voiceover preset; "Not in the free trial".

## Design — MX Spec Link (`ds-mx-link`)
- **First three creations free**: the action card reads "Free for your first 3 creations - 3 left." (count decreases).
- **Enough credits**: confirmation before spending — "You'll have {n} left" + **Confirm** (e.g. "You'll have 160 left").
- **Not enough credits**: card shows "Not enough credits / {X} credits needed. You have {Y} credits left." (e.g. "15 credits needed. You have 0 credits left.", "360 credits needed. You have 160 credits left.") + **Buy Credits** → "Top up your credits" sheet (packs $9.99 / $17.99 / $31.99 / $69.99 / $119.99 / $199.99; "The expiration period for consumed credits is one year."; Privacy Policy / Terms of Use).
- **Free daily chat limit**: "Daily Free Chat Limit Reached / You have used up your AI Mini Drama free chats. To keep chatting, please upgrade to Premium." + **Upgrade to Premium**.
- **Paid daily chat limit**: "Today's AI Chats Are Used Up / They'll refresh tomorrow, and we'll be ready to chat again." + **Continue Tomorrow**.
- Server busy state also referenced (DRI261894P0022 image link).

## Design — Recent Task (`ds-recent-task`)
- History page: empty state "No dramas yet / Start a story with AI. Every drama you create will be saved here."; first visit shows the hint bubble "To keep the file lightweight, we kept only the generated story outline, images and videos."
- Card: thumbnail, "2026/08/19 10:51 AM", title, size "456 MB", ⋮ menu (**Rename**, **Delete**). Thumbnail = first storyboard frame once a storyboard exists.
- **Manage** → checkboxes, **Select All** ↔ **Deselect All**, **Cancel**.
- Reopening restores the stage reached: story outline (Story Outline & Characters Result + "Choose your characters"), storyboard (Here's your storyboard, Storyboard Result, Storyboard Preview, "Choose your video settings"), finished video ("Here's your drama.").
- (Older frame shows the format answer with "2. Aspect ratio: 9:16" — superseded by the format card without aspect ratio.)

## PM — 10/2 update board (`pm-update-3`): §13.10 partial character failure, §13.11 1000-char limit, chat storyboard image update
- **§13.10 (#228) Generating several characters, some fail**: (1) successful characters are applied to their slots; failed ones are refunded and their slot shows "!". (2) Dialog **"Couldn't create some images" / "{n} characters couldn't be created. Your credits have been refunded. Tap a character to try again."** (tapping lands on that character). (3) After closing: "{n} characters aren't set yet / They need a look before you can continue." with Generate with AI ◆6*n / Choose myself; the failed characters can be regenerated or picked from the library.
- **§13.11 (#229–#231) 1,000-character limit on every description input** (chat idea box, character description, scene description, video description…): at the limit the counter turns red "1000/1000" and no more input is accepted; pasted text beyond the limit is cut; message "You've reached the 1,000-character limit."; deleting below 1000 removes the red counter and the message.
- **Updating storyboard images through chat (J1–J5)**: after the storyboard, user asks Iris in the input (e.g. "I'll update the image for Scene 5.") → (1) Iris replies with an action card **Update storyboard images · ◆credits · Generate** to confirm the charge; 2 credits per image, preview updated too, priced like the storyboard (by action id). (2) Generate → card disappears; a new AI message at the bottom carries the same storyboard card (Storyboard Result + Storyboard Preview); the scenes being changed and the preview show skeletons, others display normally. (3) When done, skeletons are replaced by the new images and the earlier storyboard card above updates too (only the latest is kept). (4) Leaving while generating → Stop and lose your credits? (short task, no refund). (5) Partial failure: successful images update; failed ones are refunded, marked "!", red text + Edit: "1 image couldn't be updated. Your credits have been refunded. Tap Edit to try again, or tell me what to change."

## PM — 1002 update (`pm-1002-update`): 10/1 meeting feedback, UX-states spec §13
Layout: left→right = steps; down a column = other states of the same step; green labels = not yet defined in spec.
- **§13.1 Character bubble hint**: in Change Characters, after setting any character a hint bubble points to the **next unset character slot** (look right first; if all to the right are set, the first unset one on the left): "Tap to choose a look for {name}". It disappears when any slot is tapped or after 5 s; not shown once all are set.
- **§13.2 Scrolling + ↓**: chat does **not** auto-scroll to the bottom. When the user scrolls up or a new message arrives off-screen, a **↓** button appears (no unread count); tapping ↓ scrolls smoothly to the bottom and ↓ disappears. Returning from Character Library / Full Edit / History keeps the position the user left.
- **§13.3 Offline / credit failures on action cards**: the card reappears with red text "You're offline. Check your connection and try again."; insufficient credits → the purchase flow in the design spec. Exception: the format card — after Continue it becomes the user bubble (1. Video language / 2. Captions).
- **Charges are by action id**; storyboard = 2 credits per image, total depends on how many images the AI produced (can be re-tapped directly).
- **§13.6 Short tasks** (generations that stop when you leave): one dialog and one copy for all — "Stop and lose your credits? / This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded." Leave anyway / Keep Generating. The storyboard preview is produced together with the storyboard (no separate generating state). Outline → "Leave this chat?" (free; says it won't be saved).
- **§13.7 Error copy table (new copy)** — card small text always starts with "Your credits have been refunded." then the next step (refund must be visible, not only behind ⓘ):
  - 4xxx (blocked content): "Couldn't create {image/video}. The description may not meet our terms of service. Your credits have been refunded. Edit the description and try again."
  - 5xxx (service busy): "Couldn't create {image/video}. Our service is busy right now. Your credits have been refunded. Try again later."
  - 6xxx at the moment (video upload failed): "Your video didn't finish saving. Tap Retry - you won't be charged again." + Retry.
  - 6xxx after 3 h: "We couldn't finish this video. Your credits have been refunded. Edit the description and try again."
  - Storyboard preview failure: "Couldn't create the storyboard preview. Your credits have been refunded. Try again."
  - Chat, some videos failed: "{n} scenes couldn't be generated. Your credits have been refunded. Tap Edit to regenerate, or tell me what to change." (Edit button below; Edit stops at the first failed scene).
  - Character generation failure dialog: "We couldn't create this character. Your credits have been refunded. Try again." (partial failures: #228 flow).
  - NOTE: later 10/6 and 10/13 frames on the Error Handling board use different card copy (e.g. 4xxx "Couldn't create image ⓘ / Your credits have been refunded. Try editing the description for a different result."). Newest frame wins; record the conflict.
- **§13.8 Video regeneration**: keep the video preview UI; a message under the card gives the state. F1 regenerating: the old version stays playable (download/Export unavailable during regeneration); F2 done: replaced by the new version + "Your video has been updated." (message disappears after the video is played or the chat is left). Failure uses the §13.7 chat partial-failure copy and keeps the old version.
- **Scene image regeneration (D2)**: the image area shows a skeleton animation while regenerating.
- **E4**: Storyboard Preview failure — the preview card shows "Couldn't create the storyboard preview. Your credits have been refunded. Try again." with **Retry ◆1**, and a **Create video anyways** button sits below the card (2026-10-22: re-read from the frame; it is not about missing scenes). Where it leads is not drawn.

## PM — 10/5 bug-mapping board (`pm-update-4`)
Spec decisions for filed bugs (0018, 0012, 0014 "spec 已定"; 0017, 0016, 0015, 0013 added 10/5):
- **Bug 0018** Back during generation left with no confirmation → before the outline exists show "Leave this chat? / Your story outline isn't ready yet, so this chat won't be saved." Leave anyway / Stay. Leave anyway stops generation and does not save (spec copy wins over the bug's "Stop generating?").
- **Bug 0012** Leaving before the outline saved a blank task → only after the outline is there is it saved to History; leaving before the outline (Leave anyway, or app swiped away) saves nothing and no History entry appears. Leaving after the outline saves; reopening stops at the latest step.
- **Bug 0014** Same-day tasks all named "AI Drama MMDD" → name = drama title; follows title changes; a user Rename wins.
- **Bug 0017** Delete dialog → single "Delete this drama? / "{Drama title}" and its videos will be permanently deleted."; Manage multi-select keeps "Delete {n} dramas? / These chats and their videos will be permanently deleted." (no names).
- **Bug 0016** Rename with empty name → §9: Rename pre-fills the current name; when the name is empty or only spaces **OK is disabled (grey)**; saving trims leading/trailing spaces; after rename History, toast and push use the new name (§6.4).
- **Bug 0015** Merely opening a task moved it to the top and changed its size → §9: History sorts by **last modified time**, newest first. Counts as modified: new content (outline / characters / storyboard / video), regeneration, Rename, editing in Full Edit. **Not** modified: only opening, browsing, playing, scrolling, downloading — these do not change order, card time or file size.
- **Bug 0013** History hint bubble could not be closed by tapping outside and covered the first card → tapping anywhere outside the hint closes the bubble hint.

## Design — Video (`ds-video`)
- Video settings card: "Choose your video settings", Model Seedance 2.0 / Seedance 2.0 Mini (+ descriptions), Length Preview • 30 sec / Full Video • 90 sec (frames also show 120 sec, "Length: Full Video • 120 sec"), **Generate ◆360** in one frame. Status "I'll create a video - give me a moment...".
- Result: "Here's your drama." video card, **Full Edit / Export Full Video**; then "Ready for the next episode?" + **Create Next Episode**. Playback: tapping Preview pauses.
- **Scene video failure**: card "Couldn't create scene ⓘ / Something went wrong. Give it another try." + **Retry**; after a failed retry "Couldn't create scene / Retrying didn't work. Try a different description." + **Edit** → description editor with counter (e.g. "967/1000") + **Done** → **Regenerate scene ◆30**. The video's bottom-right download icon is hidden for failed scenes.
- **Chat with failed scenes**: "{n} scenes couldn't be generated. Your credits have been refunded. Tap Edit to regenerate, or tell me what to change." and banner "ⓘ 2 scenes couldn't be generated. / Fix these issues to export your drama." + **Fix scenes** (DRI261893-0065, 1006 update).
- **Video all fail (1012 update)**: "Something went wrong on my end." + "ⓘ Video couldn't be created. Try creating your video again." + **Try again**.
- **Captions**: "Adding captions…" state; failure "Captions couldn't be added. Try again" (+ Try again).
- **Regeneration**: "Your video will refresh when it's done."

## PM — 10/6 decisions board (`pm-update-5`, "10/6 定案", notification "10/8 定案")
- **v1 error copy**: all errors use the hard-coded **5xxx** copy for now — "Couldn't create {image/video} · Your credits have been refunded. The service is busy - try again later." + **Retry**. The 4xxx-specific copy (terms of service, "Edit the description…") and the ⓘ dialog are **deferred to a later version**. CONFLICT: the 10/13 frames on the Error Handling board add violation examples to the 4xxx dialog and remove ⓘ only from the 5xxx card → open question which applies to this build.
- **§5 (10/6) offline**: tapping a button / sending with no network → toast "You're offline. Check your connection and try again." (replaces the inline message); nothing is sent, nothing charged, the card stays.
- **§6.1 (10/6) History card while video is generating**: shows only "processing..", no progress bar (deliberately different from other AI tasks).
- **§8 (10/6) download**: usually fast; no progress dialog (removed); download button shows a spinner (Comment #235); toast "Saved to your device."
- **#7 Regenerating storyboard images** (chat request to Iris or Regenerate Image in the scene editor): TTS and the animatic (Storyboard Preview) are always regenerated with them, so the animatic is never stale (Comment #236). Animatic regeneration failure shows the Storyboard preview error.
- **§13.13 #1 #8 #237 Auto captions failure and retry (10/6)**: if any STT (auto captions) segment fails, the whole video gets **no** captions (never partial). Below the video card: "Captions couldn't be added. Try again" + Try again → "Adding captions…"; retry reruns only the failed segments and the captions appear only when all succeed; if the retry fails again it returns to the error with Try again. With "No captions" chosen, STT does not run and the video has no captions.
- **#238 (10/6) Storyboard Preview captions**: the animatic (storyboard preview video) always has captions regardless of the format card; Captions Yes/No only affects the final video.
- **9:16 preview error states**: errors stay inside the frame — icon, title, description, button (if any), centred top to bottom; ⓘ removed (v1); title/description wrap to the frame with 12 px side padding. Failed thumbnails keep only the ⟳ icon.
- **#4 Notification (10/8)**: the in-app toast / push is sent once, only when the whole video is done (every scene succeeded); 6xxx auto-retry in progress doesn't count (sent after a successful retry); partial or total failure: no notification.
- 6xxx copy: "Your video didn't finish saving. Tap Retry - you won't be charged again."

## PM — 10/14 update: changing characters in conversation (`pm-update-7`)
- When the user asks for a change in chat (story or characters), Iris replies and **re-issues the "Story Outline & Characters" card**.
- If a character's role/appearance changed: character images cannot be redrawn yet; images and switch icons stay as they are and generic copy is added (no character named):
  - Iris reply: "Got it! I've updated the story. I can't redraw characters yet - tap the switch icon on a character to change its look."
  - Blue text under Characters Result: "Character looks aren't updated automatically. Tap the switch icon to change a character's look."
  - After the card: "Switch any looks you'd like, then create the storyboard." + Create storyboard · Generate.
- Story-only change: no hint; the card is followed by the usual "The characters look great! Ready to create the storyboard?".
- Older cards: the previous Story Outline & Characters card stays but **without switch icons**; the previous Create storyboard action card is hidden (only the latest one shows).
- P2 (later): regenerate character images (TTI) directly from the conversation.

## PM — Error / Location update board (`pm-update-6`, 10/8 – 10/14)
- **10/14 update**: the 4xx scene-image card copy changes to the moderation version — "Couldn't create image ⓘ / Your credits have been refunded. Try editing the description for a different result." — consistent with the ⓘ dialog "Couldn't generate this image / Your credits have been refunded. This description may not meet our terms of service, such as violence, NSFW content, or content involving minors. Edit it below and try again." + Got it. (10/13: 4xx dialog adds violation examples; 5xx card has no ⓘ: "Couldn't create image / Your credits have been refunded. The service is busy - try again later.") ⇒ newest decision: 4xx card + ⓘ dialog **are** in scope (supersedes the 10/6 "5xxx copy only" note).
- **Location thumbnail (10/8 add, 10/12 update)**: in the Scene editor, directly under the main image, a reference row "[thumbnail] Location"; thumbnail 32×57 (9:16). It is reference info, not a tab: not tappable, not enlargeable, cannot be regenerated alone; the main image width is unchanged.
  - States: generating = skeleton; success = location image; failure = pink icon + "Location • Failed".
  - Generation order: the AI makes the location image first, then the main image with people. If the location fails, the main image always fails; if the location succeeds, the main image may still fail. While generating: location thumbnail appears first, main image keeps loading.
  - Repair always via Edit/Retry on the main image's error card: main image failed only → regenerate only the main image, reuse the location, charge 1 image; **location + main image failed** → the regenerate page shows the button directly and charges 2 images, with the note above the button "The location and scene image will both be regenerated (2 images)." + **Regenerate Image ◆12** (vs ◆6 for one).
  - 10/8 decision: the location is regenerated only on failure (1 or 2 images), charged for real.
- Scene editor: description with "967/1000"-style counter, **Regenerate Image ◆6**; failed main image shows the error card with **Edit**.
- Storyboard Preview with missing images: "Storyboard preview unavailable. Complete the image generation above first to view the preview."

## Design — Template Detail (`ds-template-detail`)
- **All categories page** (More >): header back · credit pill · History icon; categories with icons, each a horizontal row of covers + names: **Office Romance** (The New Guy's Secret, Forbidden Office Romance, The Heir of the Merging Company, Boss…), **Fantasy World** (The Villainess Rewrite, Vow of the…, The Hero Party's…, Battlefield King…), **Urban Romance** (The House We Both Wanted, The Idol's Secret Girlfriend…), **Family & Life** (Proposal Across Every Lifetime, Six Things You Didn't Know, The Dog Who Remembered Her…), **Animated Stories** (The Butler's Forbidden Love, Encounter After Closing…). (The design file itself labels "Six Things You Didnt Know" without the apostrophe.)
- **Template detail page**: full-height video of the template (W897 H1596), plays by default with volume on; tap → pause & volume off variant shown; **Make my version** button; same header (back, credits, History); separate layout for short devices; dark and light mode frames.

## Design — Home page / Custom detail / Chat room detail (`ds-home-custom-chat`)
- **Home page** (dark + light; short-device layout): header back · credit pill · History; "Hi, I'm your AI Drama Assistant", "Describe your idea and watch it come to life as a short drama.", **Create Your Drama**, "Start from a template" + More, template grid (2 rows × 3).
- **Custom detail** (composer): untyped state shows "Surprise me" + inspiration chips (e.g. "The celebrity turns admiration into forbidden love"); with keyboard; tallest text box state; **at the 1000-character maximum a toast "You've reached the maximum length"** (older frame; the 10/2 §13.11 rule shows an inline "You've reached the 1,000-character limit." with red "1000/1000" instead → conflict, newest = §13.11); when the keyboard closes the input collapses to **at most 3 lines**.
- **Chat room detail**: Storyboard Preview card ("<title> 1:30 / See your story as pictures with a voice telling it. The real video comes next."), "More ideas +" chip above the input, placeholder "Enter your idea to create drama".

## Design — Storyboard (`ds-storyboard`)
- Flow: "The characters look great!…" → **Yes, create storyboard** → "Here's your storyboard" → **Storyboard Result** (scene cards "Scene 1 - The Ban Is Announced…", **View more >**) + **Storyboard Preview** card + "Choose your video settings".
- **Scene detail**: X, "Scene N", ‹ ›, main image, **Location** row (1012 update: 9:16 thumbnail + Location image; location success/failure states), title + script; long text scrolls on long-press drag ("文字過長可長按滑動範圍"); Storyboard Preview player shows time "00:40/01:30".
- **Scene image errors**: 4xx card "Couldn't create image ⓘ" + ⓘ dialog "Couldn't generate this image / Your credits have been refunded. This description may not meet our terms of service. Edit it below and try again." + Got it; 5xx card "Couldn't create image / Your credits have been refunded. The service is busy - try again later."; **Edit** → description editor with counter ("967/1000") + **Done** → **Regenerate Image** (◆6 per image; **◆12** when location + scene both regenerate; note "Charge 6 credits per image").
- **Storyboard Preview errors**: images missing → "ⓘ Storyboard preview unavailable. Complete the image generation above first to view the preview."; TTS fail → "ⓘ Storyboard preview unavailable. Some credits were refunded. Try again to generate the preview." + **Retry** (older copy; PM §13.7 copy "Couldn't create the storyboard preview. Your credits have been refunded. Try again."); STT fail → "ⓘ Storyboard preview unavailable. Try again to generate the preview." + Retry.
- **Storyboard all fail (1012 update)**: "Something went wrong on my end." + "ⓘ Storyboard couldn't be created. Try creating your storyboard again." (+ Try again).
- Thumbnails 9:16 (1006 update).

## Design — Characters (`ds-characters`, 1005 / 1008 / 1014 updates)
- Change Characters ("Choose your characters"): picked slot renames the title ("Choose for {name}"); unselected slots default to the placeholder; hint "Tap to choose a look for {name}"; info line "Character looks aren't updated automatically. Tap the switch icon to change a character's look."; "Switch any looks you'd like, then create the storyboard."
- Unset characters: "Finish your characters ⓘ" sheet, "1 character isn't set yet" / "{n} characters aren't set yet", "Add a look to continue." / "Each one needs a look before you can continue."; per-character **Generate ◆6**, multiple **Generate all ◆18** (6 × n).
- Older leave dialog "Leave without finishing? / If you leave now, your picks won't … / Keep choosing" — superseded by the newer "Discard character changes?" frames (cases follow the newer copy).
- Credits: not enough → "Top up your credits" / "XX credits needed. You have XX credits left."; confirmation lines "You have 182 credits left" / "You have 5 credits left" + "The expiration period for consumed credits is one year." with Privacy Policy / Terms of Use (relates to Q-3).
- Create my character: "Tell us what {name} looks like - the more detail, the better.", example placeholder, (optional) photo upload with "Drag and pinch to adjust how the clip fits within the frame", **AI Suggestion** (Gender / Ethnicity), **Save to library**, "Create front, side, and back views of your character for consistent results.", Generate ◆6; tapping text or the expand icon opens the full editor; 1000-char limit "You've reached the 1,000-character limit." / "Exceed word limit".
- Library filter includes "My characters only"; stock vs uploaded image tag (thumbnail lower-left tag).
- Errors: 4xx "Couldn't create image ⓘ / Try editing the description for a different result."; 5xx "The service is currently busy. Try again later."; single failure "We couldn't create this character and your credits have been refunded. Try again later."
- Not yet in the draft (possible additions on review): Generate all ◆18 price, AI Suggestion, Save to library, "My characters only" filter.

## MX spec — `PDRM MX.pdf` (received 2026-10-19)
One canvas with three stacked versions. **Version A (top, boards `mx-a-*`) is current**: its Pro+ limit dialog is
"Today's AI Chats Are Used Up", which matches Design. Versions B and C (`mx-b-*`, `mx-c-*`, "First-time Free Use
Credit" with 300/1000 free credits, "Free trial active" input message, balance-based model choice, 8 credits per image)
are superseded and are not expected results. Source order: Design, then MX, then PM.

- **① Free chat times (daily), `mx-a-left`**: a chat = opening a template, sending a typed message, or tapping a task
  button; each uses one. Allowance is remote-configured (Firebase; counts TBD): Free 10, Pro 30, Pro+ 100.
  - Free: the 11th send shows the Premium dialog "Daily Free Chat Limit Reached / You have used up your AI Mini Drama
    free chats. To keep chatting, please upgrade to Premium." + Upgrade to Premium. Pro: the 31st send shows the same
    Premium dialog. Pro+ (and Android Premium): the 101st send shows "Today's AI Chats Are Used Up" (Design: "They'll
    refresh tomorrow…" + Continue Tomorrow). One mockup label still says "Server Busy Dialog" for Pro+.
  - X on the dialog returns to the chat and keeps the unsent text. Every further send at the limit shows the dialog again.
  - At the limit, opening a template first enters the (empty) chat, then shows the dialog.
  - After a successful subscription from the dialog, the user returns to the original chat and a Continue message appears.
  - Unused free chats are lost when the user subscribes; only the new tier's allowance applies.
  - The count is kept on the device: deleting and reinstalling the app restores the free chats.
- **② Charging flow & first-time credit discount (lifetime), `mx-a-mid`**:
  - Charge card: enough credits → button "Generate". Not enough → Paid user: "Buy Credit" opens the Credit Panel on the 2000-credit pack;
    Free user: "Upgrade Now" opens the subscription (IAP) page.
  - Leaving the chat and coming back after the balance became enough → the card shows the enough-credits copy.
  - After buying credits, the charge confirmation is repeated before anything is charged.
  - Credit discount: never for Paid users; not by default for Free users. A Free user who subscribes from any entry
    (chat limit or not enough credits) gets the discount on that session's AI Mini Drama action ids. If the session is
    interrupted (new session), no discount. Cancelling and resubscribing does not re-qualify (once per lifetime).
    After one complete drama with the discount, regenerating is charged normally.
  - Mockups: "Not enough credits to generate." / "{X} credits needed. You have {Y} credits left." / "Top up your credits"
    / "The expiration period for consumed credits is one year."; subscription page "Receive 35 credits during free
    trial", "Get 7-Day Free Trial", Credits Per Year Free – / Pro 600 / Pro+ 3000, Credits Discount 50% off.
- **③ Credit charging table (action id), `mx-a-right`**: only a heading and "Action ID & Charging Table Link"; the
  table itself is not in the PDF. Credit prices come from Design until the user supplies the credit-usage link.

# PM Spec 20261021 (spec set 2026-10-21-2) — what changed against the 10/19 PM

Compared board by board (`pm-diff-vs-2026-10-19.md`). Boards 0930, Error Handling, update 4, update 5, update 6
and the Main flow have only OCR differences: no rule changed. Real changes:

## PM — 10/16 video model, three choices (`pm-update-8`, new)
- Video settings: title "Model • Seedance"; segmented control **Best / Standard / Fast** (no NEW tag on Best).
  Subtitle follows the choice: Best "Seedance 2.5 • Sharper motion and richer detail"; Standard "Seedance 2.0 •
  Balanced quality for everyday stories"; Fast "Seedance 2.0 Mini • Quicker results, fewer credits".
- 10/16 定案 credits: 2.5 = 6, 2.0 = 4, 2.0 Mini = 2 credits per second. Preview 30 s → ◆180 / ◆120 / ◆60. Length
  options unchanged (Preview • 30 sec / Full Video • 90 sec); price updates live with model × length.
- Default model TBD (the mock shows Best).
- **Conflict:** the Design spec (unchanged since 10/19) still draws two models (Seedance 2.0 / 2.0 Mini). Design
  wins until it is updated (Q-15).

## PM — 10/16 character generation that takes long (`pm-update-9`, new)
- Create my character generating: the generating screen gets "This usually takes about 1 minute." under the
  attribute chips (no fake progress bar); the top-left X stays enabled; a **Cancel** sits under the Generating
  button.
- Cancel or X → "Stop and lose your credits? / This is still generating. If you leave now, it'll stop and the
  credits you've spent won't be refunded." Leave anyway (stop, no refund) / Keep Generating.
- 10/16 定案: after **5 minutes** a dialog "We couldn't create your character / This is taking longer than
  expected. Send us feedback and our support team will check your credits." **Close** (back to the form, input
  kept) / **Send Feedback** (blue).
- Send Feedback opens on the AI Issues tab, prefilled: AI Feature Name "AI Mini Drama • Character generation";
  issue "My character took too long to generate and didn't finish, but my credits were used. Please help me
  check. Time: {date & time}"; prompt = the character description; e-mail prefilled when signed in; Task ID sent
  hidden.
- Finish your characters (several at once): title "Creating {n} characters..." + "This usually takes about 1
  minute."; X stays enabled, Cancel under "Generating..."; both show Stop and lose your credits? — Leave anyway
  stops the unfinished characters, keeps finished ones, no refund. Timeout: "We couldn't create your characters"
  + Send Feedback (issue names {n} characters). Done: "Your characters are ready / Tap Confirm to continue."
  (replaces "0 characters still need a look").

## PM — 10/16 changing a character in chat (`pm-update-7`, replaces its 10/14 version)
- After the characters exist (also after the storyboard), asking in chat to change a character's role or look:
  Iris asks only when unclear ("Sure! Which character would you like to change?" + 2–4 option chips; a chip sends
  that message). Then a charge card "Ready to update your characters?" — **Update characters • {n} character(s) •
  ◆{credits} • Generate** (price = one character × count). Generate: card disappears, "Working on it..."; leaving
  → Stop and lose your credits? (no refund). Done: "Here's your updated cast." + a new Story Outline & Characters
  card; the old card above shows the new images too; then "Your characters' looks are updated! Ready to create the
  storyboard?" + Create storyboard. Failures follow §13.10 (failed characters refunded). Old cards keep no switch
  icon; old action cards hidden.
- **Conflict:** the Design spec (ds-characters, 1014) still draws the 10/14 behaviour (blue text "Character looks
  aren't updated automatically. Tap the switch icon to change a character's look."). Design wins until it is
  updated (Q-16).

## PM — 10/20 chat scrolling (`pm-1002-update` §13.2, replaces its 10/2 version)
- ① Entering a chat, or coming back to it from Character Library / Full Edit / History, always lands at the
  **bottom** (newest message). (Before: the position the user left.)
- ② After the user sends, the screen scrolls so that message sits at the top; the AI reply keeps generating below
  without the view following it; when content runs past the screen the ↓ button shows; tapping ↓ scrolls smoothly
  to the bottom.
- ③ New AI results (including regenerated storyboard or character cards) always come as a new message after the
  user's request; they are not written back into earlier messages (see Q-17 against §13.12 J3 / 10/16 board 7,
  which also refresh the older card's images).

## PM — 10/20 chat image update card (`pm-update-3`)
- Whether the user changes the script or only images, the action card always reads **Create storyboard • credits •
  Generate** (was "Update storyboard images"). 2 credits per image; preview updated too.

## PM — 10/20 Export Full Video toast (`pm-update-10`, new)
- Export Full Video saves the video to the phone's photo library; while exporting the button shows loading (no
  dialog, as §8 download); when done a guideline toast: iOS "Saved to Photos." / Android "Saved to Gallery.".

## PM — 10/21 character result X (`pm-update-11`, new, §13.23, DRI261896P0037)
- On the generated character result, only **Save to library** saves to Mine and applies to the slot.
- X (top right; also Android back or swipe down) → "Discard this character? / It won't be saved, and the credits
  you spent won't be refunded." **Keep** / **Discard** (red). Discard closes, not saved to Mine, the slot stays as
  it was (empty stays empty, an existing look stays). Keep closes the dialog and stays on the result.
- The page's own **Discard** button is an explicit choice: it closes directly with no dialog.
- Replaces the main-flow note "confirm or tap X 都會存" (X used to save the character too).

## Still in this PM, previously misread
- §13.1 character hint: shown **once per user** (first use of AI Mini Drama) — was in the 10/19 PM too.
- Main flow: "Full Video • {90} sec: 90 is a dynamic value (15 × n scenes)" — answers Q-13.
- Not in this PM (nor in the 10/16–10/19 PM): manual outline editor, storyboard text/image-version editor and
  thumbnail refresh, From Text / From Photo routes, aspect-ratio choice, timeline reorder, inspiration replace
  dialog, caption position limits, voice cancel rules, same-session chat rules. Q-6 – Q-11 are withdrawn.

## Design — character description over the limit (`ds-characters`, 1005_Update "Exceed word limit")
- Text over 1,000 is kept: counter red "1120/1000" and "You've reached the 1,000-character limit." in the field and in
  the expanded editor; Generate is greyed out. This frame (10/05) is newer than PM §13.11 (10/02), which cuts pasted
  text at 1,000; the character description follows this frame (Q-12, decided 2026-10-22).

## Design — Figma only, newer than the Design PDF (read 2026-10-22 through Figma MCP, REQ-029 / REQ-030)
The Design PDF of this set stops at the 1014 updates. Figma (file dZk5HLzZTdcZwWwvN9aZfZ, page UI_26.10GM) has three
1016 frames the PDF lacks; `figma-frames.json` lists every dated label and where it was read. Screenshots are in
`figma/` (committed, listed in `figma/shots.json`: `1016-chat-navigation.png`, `mx-4847.png`, `video-1016.png`).
- **1016_Chat navigation** (4858:34930): 「Chat 上方入口（任何階段都適用）」— the top exits in every stage: ① ← / system
  back → AI Mini Drama home · ② New chat → a new room · ③ Credit pill → My Credits · ④ History → Recent Task. Each
  shows 「Leave this chat?」 with Leave anyway / Stay (Stay closes the dialog). Body A (progress would be lost: outline
  not made yet, storyboard / images generating): "Your progress isn't saved yet, so leaving now will lose it." Body B
  (saved to History, video generating in the background): "Your progress is saved, so you can pick it up anytime in
  History." **Older than PM Spec 20261021, so PM governs where they differ (REQ-029):** outline → PM copy
  "Your story outline isn't ready yet, so this chat won't be saved."; storyboard / short jobs → 「Stop and lose your
  credits?」 (PM §13.6); saved chat → no dialog; video → toast only. Kept from the Design (PM does not contradict
  it): the credit pill is an exit too, and each exit's landing page. Build 189729 behaves as PM says (TC-025/026,
  TC-029, TC-061, TC-082 runs of 10/16–10/21).
- **1016_support free trial** (MX board, frame 4847:34277, note 4847:34907 「還有免費次數 → Free • {n} left（{n} 為剩餘次數）
  用完 → 只顯示原價（15）」): the Create storyboard card shows ◆15 struck through and 「Free • {n} left」 while free
  tries remain; once used up, only the price. Newer than the MX-board frame 「Free for your first 3 creations - 3
  left.」; PM says nothing different, so the 1016 frame wins (REQ-029).
- **1016_add seedance 2.5** (frame 2824:130034): 「Choose your video settings」 with 「Quality」 Best / Standard / Fast,
  「Seedance 2.5 · Sharper motion and richer detail」, 「Length」 Preview · 30 sec / Full Video · 90 sec. Older than
  PM 10/21; the spec agent v2 keeps the PM 10/16 labels (R-253, REQ-026, REQ-029).
- **Re-checked 2026-10-27** (Figma MCP, page UI_26.10GM): no dated label newer than the three 1016 frames. Changed since
  10/22 without a new label: the welcome block of the 1016_Chat navigation template (4895:36263 「Hi, I'm your」 /
  「AI Drama Assistant」 + three chips, as on the home page) and a 「PM Spec Link」 text beside the 1016 labels on the MX
  board (4895:36262). No rule change.

## PM — Figma only, newer than PM Spec 20261021 (read 2026-10-27 through Figma MCP, REQ-030)
PM file 44RyrcOcWi2MvhGci9bO5F, page 「🆕 Spec with jau proposal」 (2016:2), listed 2026-10-27: every dated label up to
10/21 is in the PM PDF of this set; two 10/22 boards are only in Figma. Screenshots `figma/pm-1022-export.png`,
`figma/pm-1022-leave.png` (committed, listed in `figma/shots.json`). (The older 「Spec」 page 307:2 could not be listed: the MCP response broke
off; the PDF of this set is page 2016:2.)
- **10/22 update — Export Full Video 匯出中狀態** (4418:2, flag 「10/22 update：Export Full Video 匯出中各元件狀態」;
  §8, Jane's question, comment #245 「改成中間 loading」). While exporting from the result page:
  ① ← (Android system back too) stays enabled: leaving keeps the export running in the background and the done toast
  shows on whatever page the user is on (「Saved to Photos.」 / 「Saved to Gallery.」). ② Full Edit disabled (40%
  opacity). ③ Export Full Video disabled (40%), label unchanged, no re-tap until done or failed. ④ Preview: a spinner
  (Laoding_01) in the middle, play button hidden, video paused; spinner gone and play button back when done or
  failed. ⑤ The preview's download icon disabled (40%). ⑥ Scene thumbnails stay tappable and only switch the preview.
  Done: everything restored + toast (10/20 board). Failed: toast 「Couldn't save your video. Try again.」, everything
  restored, can tap again. iOS only: first export asks for Photos access; denied → restored + toast 「Allow Photos
  access in Settings to save your video.」 (nothing stated for Android permissions). ⚠ RD to confirm background export
  after leaving; if not possible, ← shows 「Stop exporting?」 / 「Your video won't be saved.」 → Keep exporting / Stop.
  Changes R-249 (the loading moves from the button to the preview centre; button disabled, not a loading button).
- **10/22 update — Generate Video 後、影片送出前離開** (4422:2, flag 「10/22 update：Storyboard／Video 分兩段，有 Generate
  的都不提供暫停」; rules text 「§13.24（10/22 改版）Storyboard／Video 兩階段」, 4456:264):
  1. Every generation started by a Generate button (Create storyboard, Generate Video, updating the storyboard in
     chat, regenerating the video) has no pause / stop in chat; after Generate the input bar shows no ■ stop (the RD
     build has one, to be removed), only the mic.
  2. Stage ① Iris writes the prompt — not charged yet. Video: the video settings card turns in place into a skeleton
     card 「Advancing the mini drama production.」 (after 「I'll create a video — give me a moment...」); storyboard:
     skeleton card 「Preparing your scenes…」 (after 「I'll create a storyboard — give me a moment...」). Leaving by ←,
     credit pill, New chat, History or system back shows 「Leave while we're preparing?」 — video body 「Your video will
     start soon. If you leave now, we'll have to prepare it again when you come back.」, storyboard body 「Your
     storyboard will start soon. If you leave now, we'll have to prepare it again when you come back.」 — buttons
     「Leave anyway」 (red) / 「Stay」. After Leave anyway, a swiped-away app or backgrounding, returning to the chat
     restarts ① by itself: no second Generate tap, no extra charge.
  3. Stage ② sent to the third party — charged only now (mockup: pill 182 → 122 for Seedance 2.0 Mini · Preview 30
     sec). Card 「Making your video…」 / 「Creating your storyboard…」. Leaving shows no dialog, only the §6.1 toast
     (storyboard: 「We'll keep making your storyboard. Find it in History.」); the job finishes even if the app is swiped
     away, and the result is there on return.
  4. The storyboard's 「Stop and lose your credits?」 dialog is void. ⚠ RD to confirm: charging at ② start, automatic
     restart of an interrupted ①, storyboard ② finishing in the background (Open questions #20).
  Replaces for storyboard / chat storyboard update / video: R-051 (storyboard part), R-158, R-262 (storyboard and chat
  image update), R-307 (storyboard part); adds a stage-① dialog before R-071 / R-264 / R-308 (video leave = toast only
  in stage ②); moves the charge moment of R-279. Character generation (R-245, R-247, R-291) is not named and keeps its
  dialog.

## PM — the same 10/22 frames, iOS reading (read 2026-10-28 through Figma MCP as qa1, REQ-052)
The PM PDF of this set (10/21) stops at the 10/21 update. The PM Figma file (44RyrcOcWi2MvhGci9bO5F, page 「🆕 Spec
with jau proposal」) has two 10/22 frames below it; screenshots `figma/pm-1022-export.png` and
`figma/pm-1022-leave.png` (local only), inventory boards `pm-1022-export` / `pm-1022-leave`. The section
above read the same two frames on 2026-10-27 (Android); both readings agree. In iOS v9 (draft 20261029-085112):
R-051, R-071, R-158, R-249, R-262, R-264 changed, R-052 replaced, R-332 – R-340 added, Q-20 – Q-23.

### 10/22 Export Full Video while exporting (`pm-1022-export`, node 4418:2, §8, Jane, comment #245)
- While exporting: a loading spinner (Laoding_01) in the middle of the preview, the play button hidden and the video
  paused. ① Back < (and Android back) stays enabled: leaving lets the export finish in the background, and on
  completion the toast shows on whatever page the user is on (「Saved to Photos.」 / 「Saved to Gallery.」).
  ② Full Edit disabled (40 % opacity). ③ Export Full Video disabled (40 %), label unchanged. ⑤ The download icon at
  the preview's bottom right disabled (40 %). ⑥ Scene thumbnails stay tappable: they switch the preview only and do
  not affect the export.
- Done: buttons restored + toast (10/20 board). Failed: toast 「Couldn't save your video. Try again.」, ①–⑥ restored,
  Export can be pressed again. iOS first export asks for photo library access; denied → buttons restored and toast
  「Allow Photos access in Settings to save your video.」
- Open (RD to confirm): whether export can continue after leaving the page; if not, Back asks 「Stop exporting? / Your
  video won't be saved.」 Keep exporting / Stop.

### 10/22 Storyboard / Video in two phases, no pause in chat (`pm-1022-leave`, node 4422:2, §13.24 revised)
- Any generation started by a Generate button (Create storyboard, Generate Video, updating the storyboard in chat,
  regenerating a video) offers no pause / stop in chat; after Generate the input field shows no ■ stop, only the mic
  (the current build has it and must drop it).
- Phase ① Iris writes the prompt (not charged yet): the card turns into a skeleton in place — video: 「Advancing the
  mini drama production.」, storyboard: 「Preparing your scenes...」. Leaving the chat (←, credit pill, New chat,
  History, system back) asks 「Leave while we're preparing?」 — video body 「Your video will start soon. If you leave
  now, we'll have to prepare it again when you come back.」, storyboard body 「Your storyboard will start soon. If you
  leave now, we'll have to prepare it again when you come back.」 — buttons 「Stay」 / 「Leave anyway」 (red). Leave
  anyway, the app being swiped away or sent to the background → back in the chat phase ① restarts by itself, no
  second Generate, no second charge.
- Phase ② sent to the third party (charged now): the card reads 「Making your video...」 / 「Creating your
  storyboard...」; leaving shows no dialog, only the toast (§6.1; storyboard: 「We'll keep making your storyboard. Find
  it in History.」); swiping the app away still finishes the job and the result is there on return.
- The storyboard 「Stop and lose your credits?」 dialog is withdrawn. Open (RD to confirm, Open questions #20): charge
  moved to the start of phase ②, chat restarts phase ① after an interruption, storyboard phase ② finishes in the
  background.

### Proposed requirements (for the next draft; replace or modify the listed ones)
- R-051, R-262 (storyboard part), R-158: modify — a storyboard or chat storyboard update no longer asks 「Stop and lose
  your credits?」; phase ① asks 「Leave while we're preparing?」 (storyboard body), phase ② toasts and keeps going.
- R-071, R-264: modify — video phase ① asks 「Leave while we're preparing?」 (video body); only phase ② leaves with
  the 「We'll keep making your video.」 toast.
- New: after any Generate the input shows no stop button, only the mic.
- New: Leave anyway (or app killed / backgrounded) in phase ① → back in the chat phase ① restarts automatically and
  only one charge is taken (check the credit pill and ledger).
- New: phase ② storyboard leave toast 「We'll keep making your storyboard. Find it in History.」 and the storyboard is
  in History after the app is swiped away.
- R-249: modify/extend — while exporting: spinner, play hidden, video paused; Back enabled and the toast arrives on
  another page; Full Edit, Export and download disabled at 40 %; scene thumbnails switch the preview.
- New: export failure toast 「Couldn't save your video. Try again.」 with buttons restored; iOS photo access denied →
  toast 「Allow Photos access in Settings to save your video.」

## PM / Design — Figma changes found 2026-11-05 (change check; read through Figma MCP, PM as qa1, Design as qa-dm)

How it was read: the change check flagged 18 PM groups, 2 Design boards and 7 new boards. Full inventory re-reads went
through for ec, mf11, mf13, mf21, mf22, mf34, p4k (PM) and d3 (Design video, split from d3; d3b keeps the 10/28 read of
Recent Task, MX, 1005_Chat, 1016_Chat navigation) and d4 (new); the rest dropped mid-call (figma-pm / figma-design
transport) and are owed. Their words were read with small text-only calls instead, so the rules below are complete;
their controls, arrows and screenshots are not (see the update plan, "Left undone"). MX: unchanged since 10/29.

### 10/29 + 10/30 Regenerate Clip / Image one at a time (new board 4784:70878, §13.25; PDR-A 16.8.0 AI Agent bug)
- The LLM runs one clip at a time. While a clip regenerates, every other scene's 「Regenerate Clip」 shows at 40 %
  opacity but stays tappable (not disabled, so the user learns why). Tap → toast 「Another clip is regenerating. Try
  again when it's done.」; nothing is sent, nothing charged, the edited prompt is kept. When the running clip ends
  (success or failure) the buttons return to normal. Applies to every single-clip regeneration entry (Fix Scene → Edit,
  scene edit page).
- 10/30, storyboard images, same rule: while one image regenerates, other scenes' 「Regenerate Image」 (scene edit page)
  and the ↻ on storyboard card thumbnails show at 40 % but stay tappable; tap → toast 「Another image is regenerating.
  Try again when it's done.」, not sent, not charged, edited description kept. 「Edit」 on an error card is NOT disabled
  and opens the edit page as usual (the current build disables it and must change). Normal again once the running
  image ends.

### 11/3 「Fix these issues」 card copy (new board 4982:27069)
- Title (all cases): 「Fix {n} scenes to export your drama.」 (one: 「Fix 1 scene to export your drama.」); the title
  gives only the count, no scene numbers. Button stays 「Fix scenes」.
- Body by cause: A moderation only (4xxx): 「Their descriptions may not meet our terms of service, such as violence,
  NSFW content, or content involving minors.」 (one: 「Its description may not meet…」). B server busy only (5xxx):
  「Our servers were busy. Try generating them again.」 (one: 「…Try generating it again.」). C mixed: two lines with
  their own counts, 「{a} scenes may not meet our terms of service, such as violence, NSFW content, or content involving
  minors. Edit their descriptions.」 / 「{b} scenes failed because our servers were busy. Try them again.」 ({n} = {a} +
  {b}; scene / its description / it when a count is 1).
- 「terms of service」 is underlined and opens the terms page (as the 4xxx dialog). After 「Fix scenes」 the scene list
  marks each failure's cause (moderation → edit the description; server busy → Retry).
- RD to confirm: can v1 tell 4xxx from 5xxx? If not, the card uses the generic 「Some scenes couldn't be generated.
  Edit the description or try again.」
- The chat line above stays 「{n} scenes couldn't be generated. Your credits have been refunded. Tap Edit to
  regenerate, or tell me what to change.」. Design `video` board (redrawn, read 11/5) draws the same new title and the
  moderation body, so Design and PM agree.

### 11/3 Character Library filter with no result (new board 5014:26418, §13.27)
- With filters that match no character: 「Create my character」 stays the first tile (not filtered); below it the empty
  state 「No characters match this filter」 / 「Try a different filter, or create your own character.」 / button
  「Clear filters」.
- 「Clear filters」 clears every filter chip, the full list returns and the filter icon goes back to its unapplied
  state. Removing the chips one by one with × also works; as soon as there is a result the list shows as usual.
- Applies to every Character Library tab, Mine included.

### 11/4 Chat scrolling, four cases (new board 5128:8 + `pm-1002-update` §13.2 rewritten 11/4, comment #247)
- ① Entering a chat, or coming back to it from Character Library, Full Edit, History or the scene edit page → always
  at the bottom (newest message). Opening a drama from recent tasks (History) also lands at the bottom.
- ② Sending a message → that user message scrolls to the top of the screen (blank space below when the content is
  short); Iris's reply grows below it and the view does not follow; past the screen, ↓ shows at the bottom.
  Tapping Generate counts as sending: it sends the card's Answer text (DramaQuestionsAndAnswers entries that have an
  Answer, e.g. 「Create storyboard」, 「Create characters」, 「Update characters」) as a user message, pinned to the top
  the same way (`pm-1002-update` C2: the card disappears, 「Create storyboard」 is sent and pinned, then the AI reply +
  skeleton; credits update once charged). This answers the 10/22 user-bubble question (iOS Q-23 / Android Q-A8) for
  the action cards.
- ③ User has not touched the view: a result replaces its skeleton in place with no scroll; a following new message
  scrolls so its start comes into view, not straight to the bottom.
- ④ User dragged / scrolled → no auto-scroll at all; new content off screen shows ↓; tapping ↓, scrolling back to the
  bottom, or sending / tapping Generate again restores ① – ③.
- ⑤ New AI results (regenerated storyboard or character cards included) always come as a new message after the user's
  request, never written into the older message above. ↓ carries no unread count; its style follows the design spec.

### 11/4 Multiple failed scenes: fix the first one first (new board 5212:27212, §13.28)
- A scene counts as failed when its storyboard image or its location reference image failed.
- When it shows: entering the edit page of a failed scene, or moving to a failed scene with ◀ ▶, while an earlier
  failed scene exists. Dialog 「Fix Scene {n} first?」 / 「{count} scenes couldn't be created. Start with Scene {n},
  since later scenes may use its images.」 / 「Not now」 and 「Go to Scene {n}」 (blue).
- 「Go to Scene {n}」 switches to the earliest failed scene. 「Not now」 stays on the current scene, which can be edited
  and regenerated as usual; the dialog does not show again during this edit session, only the next time the edit page
  is entered.
- No dialog when: the current scene is the earliest failed one / only one scene failed / the earliest failed scene is
  regenerating. Once the earliest is fixed, the next failed scene becomes the earliest. Entering from the chat error's
  「Edit」 already lands on the first failed scene (§13.7), so no dialog.

### 11/4 Uncharged AI replies can be paused (`pm-1022-leave` 4422:2, §13.24 addition, comment #246)
- AI replies that cost nothing — Iris's normal replies, outline generation, storyboard pricing — may be paused with ■;
  stopping ends this reply and keeps what was already shown. Rule: charged cannot pause, uncharged can.
- Unchanged on the board: the Generate-started jobs (storyboard, video, storyboard update in chat, video regeneration)
  show no ■; the §13.24 two-stage list still does not name the chat character update (Android Q-A3 stays open; TC-351
  keeps 「Stop and lose your credits?」).

### 11/3 Download: full-screen loading (`pm-update-5` 3325:18429, §8)
- Tapping download shows a full-screen loading: the whole screen under a black 60 % mask with a spinner in the middle,
  no dialog (11/3 change; before, the download button itself turned into a spinner). Done → toast 「Saved to your
  device.」. With captions on, the video carries them.

### 10/30 Character generation time hint (`pm-update-9` 4012:21397)
- The generating screen's hint (chips below) is now 「This may take a moment. Keep this screen open.」 with no time
  given (10/30: the time is hard to estimate); it replaces 「This usually takes about 1 minute.」. Same subtitle on
  Finish your characters (「Creating {n} characters…」 + 「This may take a moment. Keep this screen open.」).

### Other changed boards (11/5): nothing new to test
- `pm-update-11` (4294:25661): an X → 「Discard this character?」 arrow drawn over the board (4325:27346) was missing
  from the read; now in arrows.json (R-248). Its mockup texts differ from the PDF OCR only as noted 11/04 (REQ-077).
- `pm-main-flow-11` (mf11), `-13`, `-21`, `-22`, `-34`, `pm-error-handling-c`: re-read; changes are arrows drawn over the
  boards that the 10/28 reads missed and layout; their notes say what board-notes already has (Surprise me, 1000-char
  limit, error handling).
- Design `main flow` (2778:127318): its texts (status lines 「Drafting the storyline...」, 「Building the cast...」,
  「Creating your scene...」, 「show skeleton loader」, Video model & Length frames) are the ones the PDF OCR already
  had; the change is layout only as far as the text read shows (full re-read owed).
- Design `video` (2820:113981): adds the 11/3 「Fix {n} scenes to export your drama.」 card (above).
- Design, two new frames named 「Template」 (5756:33097, 5756:33322, section UI_26.10GM, no date): the all-categories
  page drawn two ways — 3 covers per row (100 × 165, categories Office Romance, Fantasy World, Urban Romance, Family &
  Life) and 4 per row (92 wide; every heading still the placeholder 「Office Romance」). No note says which one ships;
  inventoried as d4 「Template categories 3 per row」 / 「… 4 per row」. Open question (R-006).

## PM — 11/5 board 「角色名人圖被擋」 and the 11/3 – 11/4 arrows (read 2026-11-05 through Figma MCP as qa1, REQ-095; rows REQ-096)

Read by the REQ-095 re-reads: q12 (`5014:26418`), q13 (`5212:27212`) and q14, a board PM added on 11/5
(`5318:2605` 「11/5 update — 角色生成後被判定是名人：不自動退點，引導 Send Feedback 找 CS（spec §13.26）」, board name
`pm-1105-celebrity-blocked`). PM-only: no Design frame yet. No board screenshots yet (board-lint: not checked).

### 11/5 Character blocked as a real public figure after generation (new board 5318:2605, §13.26)
- Two screens: A 「Create my character_celebrity blocked」 (the Character Library with the creating sheet, 「This may
  take a moment. Keep this screen open.」, 「Generating」, 「Cancel」, under the dialog) and B 「Send Feedback_AI Issues
  (celebrity, pre-filled)」. Arrow 5318:2806 「Send Feedback」 → B.
- Only for character generation: Make your character, Finish your characters and changing a character in chat.
- After generation the server judges the character a real public figure: no automatic refund; the user is guided to
  CS. The character is not shown and not saved to Mine (A: 「角色不顯示、不存進 Mine」).
- Dialog: title 「This image can't be used」, body 「It looks like a real public figure. Send us feedback and our
  support team will check your credits.」, buttons 「Close」 / 「Send Feedback」 (blue).
- Close: back to the Make your character form, input kept; the description can be changed and generated again; the
  character is not saved to Mine. The board does not say what Close does in Finish your characters or in chat
  (no form there): iOS Q-37 / Android Q-A23.
- Send Feedback: opens the AI Issues tab pre-filled — AI Feature Name 「AI Mini Drama · Character generation」;
  What is the issue? 「My character was blocked because it looked like a real public figure, but my credits were used.
  Please help me check. Time: {date & time}」; What Prompt did you use? = the character description the user entered
  (mockup 「{The character description I entered}」); e-mail pre-filled when signed in; the task ID sent hidden with
  the report.
- Not the same as the reference-photo check before generating (main flow, 「This photo can't be used」 / 「It looks
  like a real public figure. Please try another photo.」, R-046): this one judges the generated image, after the
  charge. The 10/16 timeout dialog (R-246, R-303) is the same Send Feedback pattern with its own issue text.

### Flow arrows of the 11/3 – 11/4 boards (read 11/5)
- 5014:27027 (`pm-1103-library-filter-empty`): 「Clear filters」 on the empty result → 「Character Library_filters
  cleared」, the full list (R-491).
- 5212:27475 (`pm-1104-multi-scene-fail`): 「Go to Scene 2」 in 「Fix Scene 2 first?」 on Scene 4 → 「Scene edit_Go to
  Scene 2」 (R-492).
- 5212:27476 (same board): 「Not now」 → 「Scene edit_Not now → stay on Scene 4」 (R-492).

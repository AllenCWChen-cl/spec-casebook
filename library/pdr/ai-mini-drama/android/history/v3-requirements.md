# AI Mini Drama — requirements (android)
Spec: AI Mini Drama - Design Spec.pdf, PDRM MX.pdf, AI Mini Drama - PM Spec 20261021.pdf (spec set specs/2026-10-21-2; board notes in specs/2026-10-21-2/extracted/board-notes.md, flow arrows in specs/2026-10-21-2/extracted/arrows.json)
Source tags: [PM:<board>] / [DS:<board>] / [MX:<board>] = board id in specs/2026-10-21-2/extracted/boards/ (boards up to R-103 were read from the identical 2026-10-16 copies); [Req: REQ-…] = library/pdr/ai-mini-drama/requests.md; [Build: TR…] = RD Note on that Testing Request. Newest dated frame wins when frames disagree; Design > MX > PM.
Android (2026-10-27, REQ-042): built from the iOS analysis of the same spec set (draft ios/20261022-145212); the Android differences the spec states are marked 「Android:」 and the Android rules are under "Added 2026-10-27 — Android".

## Entry and landing
- R-001 [PM:pm-main-flow] The Launcher shows an "AI Mini Drama" shortcut (small shortcuts, 4th) that opens AI Mini Drama.
- R-002 [PM:pm-0930-updates] The Launcher hero banner "AI Mini Drama with Seedance 2.0 >" opens AI Mini Drama.
- R-003 [DS:ds-home-custom-chat] The landing page shows "Hi, I'm your AI Drama Assistant", "Describe your idea and watch it come to life as a short drama.", a "Create Your Drama" button, "Start from a template" with "More", and a template grid; the header has back, credit pill and History.
- R-004 [PM:pm-main-flow] "More" is hidden when there are fewer than 6 templates.
- R-005 [PM:pm-top-mockups][DS:ds-mx-link] The credit pill shows the current credit balance.

## Templates
- R-006 [DS:ds-template-detail] "More" opens the all-categories page: categories with icon and name (Office Romance, Fantasy World, Urban Romance, Family & Life, Animated Stories), each a row of template covers with names.
- R-007 [DS:ds-template-detail] Tapping a template opens its detail page: the template video plays automatically with sound, and a "Make my version" button is shown.
- R-008 [DS:ds-template-detail] Tapping the playing template video pauses it (pause & volume off state).
- R-009 [PM:pm-main-flow] "Make my version" starts a chat for that template and asks the format question before generating the outline.
- R-010 [DS:ds-template-detail] Template names are spelled correctly (e.g. "Six Things You Didn't Know"). — Open question Q-1.

## Idea input (composer)
- R-011 [PM:pm-main-flow] "Create Your Drama" opens an empty chat with the input placeholder "Enter your idea to create drama" and a mic button.
- R-012 [PM:pm-main-flow][DS:ds-home-custom-chat] Before typing, the composer shows "Surprise me" and two inspiration chips from CMS.
- R-013 [PM:pm-main-flow] Tapping an inspiration chip puts its text into the input.
- R-014 [PM:pm-main-flow] "Surprise me" puts a random inspiration (from a pool of 10) into the input; tapping it again appends to the existing text instead of replacing it.
- R-015 [PM:pm-update-3] The idea input accepts at most 1,000 characters: at the limit the counter shows red "1000/1000", further typing is ignored, pasted text beyond the limit is cut, and "You've reached the 1,000-character limit." is shown; deleting below 1,000 removes the red counter and the message. (Older DS frame: toast "You've reached the maximum length" — Q-2.)
- R-016 [DS:ds-home-custom-chat] After the keyboard closes, a long input collapses to at most 3 lines.
- R-017 [PM:pm-top-mockups] Once the chat has content, a "More ideas +" chip shows above the input.

## Format card
- R-018 [PM:pm-0930-updates] After the first idea is sent the assistant asks "What format would you like for your video?" with 1. Video language (English, Spanish, French, German, Japanese, Korean, Chinese) and 2. Captions ("Yes, include captions" / "No captions"), single choice per group, and a Continue/Generate button; no aspect-ratio question.
- R-019 [PM:pm-1002-update] After the button the card is replaced by a user bubble "1. Video language: <x> / 2. Captions: <Yes|No>".

## Story outline
- R-020 [PM:pm-0930-updates] While the outline is generated the chat shows status text ("I'll create a story outline - give me a moment..." / "Writing your story...").
- R-021 [PM:pm-main-flow] The outline result is a "Story Outline & Characters Result" card: Story Outline text plus "Possible Characters:" with a description per character and a character slot row.
- R-022 [PM:pm-update-4] Back / New Chat / History before the outline exists shows "Leave this chat? / Your story outline isn't ready yet, so this chat won't be saved." with Leave anyway / Stay.
- R-023 [PM:pm-update-4] Stay keeps the user in the chat and the outline keeps generating.
- R-024 [PM:pm-update-4] Leave anyway stops generation; the chat is not saved and does not appear in History.
- R-025 [PM:pm-update-4] Leaving after the outline exists saves the chat to History without a dialog; reopening it returns to the latest step.
- R-026 [DS:ds-extra][PM:pm-0930-updates] Outline 5xxx failure shows the assistant message "Something went wrong on my end. Let's try that again." with Try again, which resends the original idea and format.
- R-027 [DS:ds-extra][PM:pm-0930-updates] Outline 4xxx failure shows "I couldn't write a story from this idea. It may not meet our terms of service. Try describing it a different way." with no button; the next idea reuses the chosen format without showing the format card again.
- R-028 [PM:pm-update-5][DS:ds-extra] Sending an idea or tapping an action button while offline shows "You're offline. Check your connection and try again." — nothing is sent and nothing is charged; the card stays (Try again for a sent idea).

## Characters (choose)
- R-029 [PM:pm-main-flow] Tapping a character slot opens "Change Characters" with the cast tabs, "Character Library" (Create my character tile, library cards with "My character" tags) and a filter.
- R-030 [PM:pm-1002-update] After a character is set, a hint "Tap to choose a look for {name}" points to the next unset slot (right first, then the leftmost); it disappears when any slot is tapped or after 5 s, and never shows once all are set.
- R-031 [PM:pm-main-flow] The filter offers My characters only, Gender, Ethnicity and Age; applied filters show as removable chips.
- R-032 [PM:pm-main-flow] Leaving the picker with unsaved picks asks "Discard character changes? / The characters you picked here won't be saved if you leave." Discard / Keep Editing.
- R-033 [PM:pm-main-flow] Confirming with unset characters shows "{n} characters aren't set yet / They need a look before you can continue." (singular "1 character isn't set yet / It needs a look…") with "Generate with AI ◆6×n" and "Choose myself".
- R-034 [PM:pm-main-flow] "Generate with AI" shows "Generating..." then "Your character is all set!" / "{n} characters are all set!" with Confirm.
- R-035 [PM:pm-update-3] When some characters fail, successful ones are applied, failed slots show "!" and are refunded, and "Couldn't create some images / {n} characters couldn't be created. Your credits have been refunded. Tap a character to try again." is shown.
- R-036 [PM:pm-error-handling] A single character failure shows "Couldn't create image / We couldn't create this character. Your credits have been refunded. Try again." with Got it, which returns to Change Characters.
- R-037 [PM:pm-top-mockups] With every character set, the assistant says "The characters look great! Ready to create the storyboard?" with a Create storyboard card (price + Generate).
- R-038 [PM:pm-update-7] When the user changes the story or a character in chat, Iris re-issues the "Story Outline & Characters" card; a character change adds "Got it! I've updated the story. I can't redraw characters yet - tap the switch icon on a character to change its look.", blue text "Character looks aren't updated automatically. Tap the switch icon to change a character's look." and "Switch any looks you'd like, then create the storyboard." — Changed 2026-10-22 (REQ-026): a clear request shows the priced Update characters card instead (see R-254).
- R-039 [PM:pm-update-7] Older outline cards stay but lose their switch icons; only the newest Create storyboard card is shown. — Changed 2026-10-22 (REQ-026): older cards keep their old images (PM 10/20 §13.2 ③).

## Make your character
- R-040 [PM:pm-main-flow] "Create my character" opens "Make your character": "Create front, side, and back views of your character for consistent results.", description field with counter 0/1000 and Clear, Gender* (Female/Male/Others), Ethnicity*, Age* (0–100), "Upload 1 reference photo", Generate ◆7.
- R-041 [PM:pm-main-flow] Either a description or a reference photo is enough to generate.
- R-042 [PM:pm-main-flow] Gender, Ethnicity and Age are required; Generate stays disabled until they are set.
- R-043 [PM:pm-update-3] The description accepts at most 1,000 characters with the same red counter and "You've reached the 1,000-character limit." behaviour as R-015. — Changed 2026-10-22 (REQ-028): over-limit text is kept and Generate disabled (see R-255).
- R-044 [PM:pm-main-flow] A reference photo with several people warns "More than one person detected / For the best result, use a photo with just one person." with Generate anyway / Use another photo (not blocking).
- R-045 [PM:pm-main-flow] A reference photo with no person warns "No person detected / Results may not turn out well. Want to try anyway?".
- R-046 [PM:pm-main-flow] A celebrity photo is blocked: "This photo can't be used / It looks like a real public figure. Please try another photo."
- R-047 [PM:pm-main-flow] 10/13: X with any input asks "Discard this character? / What you've entered won't be saved." Discard / Keep editing; X with nothing entered closes directly.
- R-048 [PM:pm-main-flow] A generated character is saved to the library ("My character") whether the user confirms or closes with X. — Replaced 2026-10-22 (REQ-032): PM 10/21 §13.23 (R-248, R-293), only Save to library saves; the annotation trace found the old text still here. NOT TESTABLE: replaced
- R-049 [PM:pm-main-flow] A user character card's menu offers Delete ("Delete this character? / This character will be permanently deleted and can't be recovered." Cancel / Delete) and Report; CyberLink stock characters have no Delete.

## Storyboard
- R-050 [PM:pm-main-flow] Create storyboard → "Thinking..." while priced, then generation; price = images (2 credits each) + TTS for the animatic.
- R-051 [PM:pm-1002-update] Leaving while the storyboard (or a character) is generating asks "Stop and lose your credits? / This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded." Leave anyway / Keep Generating. Leaving during "Thinking..." (pricing) shows no dialog. — Changed 2026-10-27: for the storyboard the 「Stop and lose your credits?」 dialog is void (PM 10/22 §13.24): stage ① asks 「Leave while we're preparing?」 (R-318), stage ② shows a toast (R-321); characters keep this dialog.
- R-052 [PM:pm-0930-updates] After leaving a storyboard generation (or the app being killed), reopening from History stops at the storyboard offer; Generate re-prices and charges again. — NOT TESTABLE: replaced 2026-10-27 by R-319 (PM 10/22 §13.24: an interrupted stage ① restarts by itself, charged once).
- R-053 [DS:ds-storyboard] A finished storyboard shows "Here's your storyboard", a Storyboard Result card (scene cards with 9:16 thumbnails, View more >) and a Storyboard Preview card.
- R-054 [DS:ds-storyboard] View more / a scene card opens the scene detail: X, "Scene N", ‹ › to move between scenes, main image, Location row, title and full script.
- R-055 [PM:pm-update-6] The Location row sits under the main image (thumbnail 32×57, label "Location"); it cannot be tapped, enlarged or regenerated alone.
- R-056 [PM:pm-update-6][DS:ds-storyboard] A 4xx scene-image failure shows "Couldn't create image ⓘ / Your credits have been refunded. Try editing the description for a different result." with Edit; ⓘ opens "Couldn't generate this image / Your credits have been refunded. This description may not meet our terms of service, such as violence, NSFW content, or content involving minors. Edit it below and try again." with Got it and a terms-of-service link.
- R-057 [PM:pm-update-6] A 5xx scene-image failure shows "Couldn't create image / Your credits have been refunded. The service is busy - try again later." with no ⓘ.
- R-058 [PM:pm-update-5] Failed scene thumbnails in the Storyboard Result show only the ⟳ icon (no "Regenerate" text).
- R-059 [DS:ds-storyboard] Edit opens the description editor (counter x/1000, Done) and Regenerate Image ◆6; when the location and the scene both failed it notes "The location and scene image will both be regenerated (2 images)." and charges ◆12.
- R-060 [PM:pm-1002-update] While a scene image regenerates the image area shows a skeleton; the scene keeps its old content until done.
- R-061 [PM:pm-update-3] Asking Iris in chat to change storyboard images first returns an "Update storyboard images" action card (price, Generate); 2 credits per image.
- R-062 [PM:pm-update-3] After Generate the card disappears, a new message with the storyboard card appears at the bottom, the changed scenes and the preview show skeletons, and on completion the earlier storyboard card above updates too. — Changed 2026-10-22 (REQ-026): the earlier storyboard card is not updated; results come as a new message (PM 10/20 §13.2 ③).
- R-063 [PM:pm-update-5] Regenerating storyboard images also regenerates the TTS and the Storyboard Preview.

## Storyboard Preview
- R-064 [DS:ds-storyboard] The Storyboard Preview card shows the drama title, duration and "See your story as pictures with a voice telling it. The real video comes next."; playing it shows a narrated slideshow.
- R-065 [PM:pm-update-5] The Storyboard Preview always has captions, whatever was chosen on the format card.
- R-066 [PM:pm-error-handling] With missing scene images the preview shows "Storyboard preview unavailable. Complete the image generation above first to view the preview." and no generate button.
- R-067 [PM:pm-1002-update] A preview (TTS) failure shows "Couldn't create the storyboard preview. Your credits have been refunded. Try again." with Retry.

## Video settings and generation
- R-068 [PM:pm-main-flow] After the storyboard the assistant shows "Choose your video settings": Model Seedance 2.0 ("Best for cinematic, beautiful, high-detail videos") / Seedance 2.0 Mini ("Best for speed, value, and quick drafts"); Video length Preview • 30 sec / Full Video • 90 sec; Generate Video with price. — Changed 2026-10-22 (REQ-026): three models Best / Standard / Fast (PM 10/16, see R-253).
- R-069 [PM:pm-main-flow] The price changes with model and length (e.g. Seedance 2.0 preview ◆120, Mini ◆60). — Changed 2026-10-22 (REQ-026): 6 / 4 / 2 credits per second for Seedance 2.5 / 2.0 / 2.0 Mini.
- R-070 [PM:pm-0930-updates] The first time the user generates a video, "Get notified when your video is ready? / Videos take a few minutes. We'll let you know as soon as yours is done." appears with Notify me (then the system permission) / Not now (never shown again).
- R-071 [PM:pm-main-flow] Leaving the chat while a video is generating shows the toast "We'll keep making your video. Find it in History." and the video keeps generating.
- R-072 [PM:pm-main-flow] The first time this happens a blue bubble "Find your video here in History." appears under the History button; tapping anywhere or History dismisses it and it never appears again.
- R-073 [PM:pm-update-5] While a video generates, its History card shows "processing.." without a progress bar.
- R-074 [PM:pm-0930-updates] When the video finishes while the user is elsewhere in the app, a toast "Good news! Your "{Drama title}" is ready. Tap here to view your results." appears with Close / View (View → History); none on failure; only once all scenes succeeded.
- R-075 [PM:pm-main-flow] The finished preview shows "Here's your drama." with the video card, then "Looking good! Ready for the full video?" with "Create the full episode (90 sec)" and price.
- R-076 [DS:ds-video] A finished full video offers "Ready for the next episode?" / Create Next Episode.
- R-077 [PM:pm-main-flow] The result page has Full Edit (separate clips, one per scene) and Export Full Video (one flattened video).
- R-078 [PM:pm-0930-updates] Download shows no dialog: the button turns into a spinner, then the toast "Saved to your device."
- R-079 [PM:pm-main-flow] With captions on, the downloaded video contains the captions.

## Video errors
- R-080 [DS:ds-video][PM:pm-1002-update] When some scenes fail, the chat says "{n} scenes couldn't be generated. Your credits have been refunded. Tap Edit to regenerate, or tell me what to change." and the video card shows "{n} scenes couldn't be generated. / Fix these issues to export your drama." with Fix scenes.
- R-081 [DS:ds-video] A failed scene video shows "Couldn't create scene / Something went wrong. Give it another try." with Retry; a failed retry shows "Retrying didn't work. Try a different description." with Edit → description editor → Regenerate scene ◆30.
- R-082 [PM:pm-main-flow][DS:ds-video] A failed scene clip defaults to 15 s and hides the download icon.
- R-083 [DS:ds-video] When the whole video fails: "Something went wrong on my end." and "Video couldn't be created. Try creating your video again." with Try again.
- R-084 [PM:pm-1002-update] 6xxx (upload failed): "Your video didn't finish saving. Tap Retry - you won't be charged again." with Retry; after 3 h "We couldn't finish this video. Your credits have been refunded. Edit the description and try again."
- R-085 [PM:pm-1002-update] During video regeneration the old version stays playable; download/Export are unavailable until done; when done it is replaced and "Your video has been updated." shows.

## Captions
- R-086 [PM:pm-update-5] With "No captions" the final video has no captions (STT not run).
- R-087 [PM:pm-update-5] If any caption segment fails, the whole video has no captions and the card shows "Captions couldn't be added. Try again"; Try again shows "Adding captions…" and reruns only failed segments.

## Chat behaviour
- R-088 [PM:pm-1002-update] The chat does not auto-scroll; a ↓ button (no unread count) appears when new content is below the view, and tapping it scrolls to the bottom and hides it.
- R-089 [PM:pm-1002-update] Returning from Character Library, Full Edit or History keeps the chat at the position the user left. — Changed 2026-10-22 (REQ-032): PM 10/20 §13.2 ① — the chat always opens at the bottom (newest message) after Character Library, Full Edit or History.
- R-090 [PM:pm-top-mockups] Generation prompts and status lines use the assistant wording in the spec (e.g. "Characters updated! Regenerate the storyboard to match?").

## History
- R-091 [DS:ds-recent-task] Empty History shows "No dramas yet / Start a story with AI. Every drama you create will be saved here."
- R-092 [PM:pm-update-4] The first visit shows the hint "To keep the file lightweight, we kept only the generated story outline, images and videos."; tapping anywhere outside it closes it.
- R-093 [PM:pm-0930-updates] A card shows thumbnail (first storyboard frame once one exists), date and time, drama title (the title Iris generated) and size, with a ⋮ menu (Rename, Delete).
- R-094 [PM:pm-update-4] History is sorted by last modified time, newest first; only new content, regeneration, Rename and Full Edit edits count as modifications — opening, browsing, playing, scrolling and downloading do not change order, time or size.
- R-095 [PM:pm-update-4] Rename pre-fills the current name; OK is disabled for an empty or whitespace-only name; saved names are trimmed; the new name is used in History, toasts and pushes.
- R-096 [PM:pm-update-4] Deleting one drama asks "Delete this drama? / "{title}" and its videos will be permanently deleted." Cancel / Delete.
- R-097 [PM:pm-update-4] Manage allows multi-select (Select All / Deselect All / Cancel); deleting several asks "Delete {n} dramas? / These chats and their videos will be permanently deleted."
- R-098 [DS:ds-recent-task] Reopening a drama restores its latest stage (outline, characters, storyboard, video).

## Credits and limits (MX)
- R-099 [DS:ds-mx-link] The first three creations are free: action cards show "Free for your first 3 creations - {n} left." — Changed 2026-10-22 (REQ-029): the Design 1016 frame shows 「Free • {n} left」 on the Create storyboard card (see R-259, R-260).
- R-100 [DS:ds-mx-link] With enough credits, spending shows a confirmation "You'll have {n} left" with Confirm before charging. (PM 10/6 frames show direct Generate — Q-3.)
- R-101 [DS:ds-mx-link] Without enough credits the card shows "Not enough credits / {X} credits needed. You have {Y} credits left." with Buy Credits → "Top up your credits".
- R-102 [DS:ds-mx-link] Free users who reach the daily chat limit see "Daily Free Chat Limit Reached / You have used up your AI Mini Drama free chats. To keep chatting, please upgrade to Premium." with Upgrade to Premium.
- R-103 [DS:ds-mx-link] Paid users at the limit see "Today's AI Chats Are Used Up / They'll refresh tomorrow, and we'll be ready to chat again." with Continue Tomorrow. — Changed 2026-10-22 (REQ-032): MX version A gives this dialog to Pro+ only; Pro gets the Free dialog (R-277). Android: MX version A gives it to 「Pro+ (and Android Premium)」, so the Android paid tier Pro gets this dialog.

## Open questions
- Q-1 Design labels the template "Six Things You Didnt Know" (no apostrophe); the cover art reads "DIDN'T". Which is intended? (R-010)
- Q-2 1,000-character limit feedback: older Design frame shows a toast "You've reached the maximum length"; PM §13.11 (10/2) specifies red counter + "You've reached the 1,000-character limit.". Cases follow §13.11. (R-015, R-043)
- Q-3 Credit confirmation: MX link shows "You'll have {n} left / Confirm" before spending; the PM chat frames show the action card's Generate charging directly. Cases follow MX (R-100).
- Q-4 Error copy: 10/6 decided v1 uses the 5xxx copy for every error and defers the 4xxx copy + ⓘ dialog; the 10/13–10/14 frames reinstate the 4xx moderation copy and ⓘ dialog. Cases follow the newest (R-056, R-057).
- Q-5 storyboard.all_videos.q and ladder.beat_video.q share the same English ("Every frame is done. Ready to create your video?") — intended?
- Q-6 Withdrawn 2026-10-21: the manual outline editor is not in the 10/16, 10/19 or 10/21 PM spec (it came from older PM versions).
- Q-7 Withdrawn 2026-10-21: the storyboard text/image-version editor and thumbnail refresh are not in the current PM spec.
- Q-8 Withdrawn 2026-10-21: separate From Text / From Photo routes are not in the current PM spec.
- Q-9 Withdrawn 2026-10-21: the aspect-ratio choice is not in the current PM spec.
- Q-10 Withdrawn 2026-10-21: timeline reorder is not in the current PM spec.
- Q-11 Withdrawn 2026-10-21: the inspiration replace dialog is not in the current PM spec.
- Q-12 Decided 2026-10-22 (user, REQ-028): the newer source wins. The Design "Exceed word limit" frame (1005_Update) is newer than PM §13.11 (10/2): the character description keeps text over 1,000, shows the red count and message, and disables Generate (TC-051, TC-354). The idea, scene and scene-video inputs keep §13.11 (no newer Design frame).
- Q-13 Answered by the PM main flow: Full Video length = 15 s × scenes (R-251, TC-345).
- Q-14 Closed 2026-10-22 (REQ-028): only the PM E4 frame exists — a failed Storyboard Preview offers 「Create video anyways」 (TC-355). The opposing rule came from an older PM this spec agent v2 never received.
- Q-15 Decided 2026-10-22 (user): test the PM 10/16 three video models (Best / Standard / Fast = Seedance 2.5 / 2.0 / 2.0 Mini, 6 / 4 / 2 credits per second); the app will follow the PM. Default model still TBD.
- Q-16 Decided 2026-10-22 (user): test the PM 10/16 charged character change in chat (Update characters card → "Here's your updated cast.").
- Q-17 Decided 2026-10-22 (user): the PM 10/20 §13.2 ③ rule applies — new results come as a new message and earlier cards are not updated.
- Q-18 PM main flow note 「day 1 只有 US & JP」 beside the template grid: are templates limited to the US and JP stores on day 1? Affects R-289 and the template rows (REQ-032).
- Q-19 「More ideas +」 above the composer: no Design frame, arrow or PM note says what a tap shows (more inspiration chips, a filled input, a new suggestion message?). TC-019 records what appears (R-338, REQ-039).

## Added 2026-10-19 — spec agent v1 coverage rules
Rules 1–10 are in the spec agent v2 skill (section "Coverage and verdict rules"). Rows for rules 4, 9 and 10 are not needed;
they change how runs are judged, ordered and deduplicated.
- R-104 [DS: flow arrow 2811-105834 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-105834] Filter panel open with Gender, Ethnicity and Age changed → Tap 「Clear」 → Every filter returns to its default: no Gender or Ethnicity selected, Age 1–100, My characters only off.
- R-105 [DS: flow arrow 2811-105838 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-105838] Choose Character open for one cast slot with filters applied → Tap a different cast slot → The heading changes to 「Choose for {name}」 for that slot and the filters reset to default.
- R-106 [DS: flow arrow 2811-90144 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90144] Finish your characters showing newly generated looks → Tap X on the sheet → The sheet closes back to Choose Character and the generated looks are not applied to the slots.
- R-107 [DS: flow arrow 2811-90585 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90585] Create my character with some description text → Tap the expand icon on the description → The full-screen description editor opens with the same text.
- R-108 [DS: flow arrow 2811-90145 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90145] Expanded description editor open with edited text → Tap the collapse icon → The editor closes back to Create my character and keeps the edited text.
- R-109 [DS: flow arrow 2811-90588 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90588] Expanded description editor open with edited text → Tap 「Done」 → The editor closes back to Create my character and keeps the edited text.
- R-110 [DS: flow arrow 2811-90468 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90468] Description longer than the visible area → Drag inside the description box → The text scrolls within its own area; the page does not move instead.
- R-111 [DS: flow arrow 2811-90584 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90584] Create my character open, empty → Tap 「AI Suggestion」 → A description is filled in and Gender, Ethnicity and Age are set, so Generate becomes available.
- R-112 [DS: flow arrow 2811-90586 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90586] Create my character open → Tap the Age field → A numeric keypad opens for Age (1–100) with a confirm control.
- R-113 [DS: flow arrow 2811-90587 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90587] Create my character open → Tap 「Reference (optional)」 → Select Media opens to pick a reference photo.
- R-114 [DS: flow arrow 2811-90589 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90589] Select Media open from Reference → Pick a photo → Crop opens with that photo and 「Drag and pinch to adjust how the clip fits within the frame」.
- R-115 [DS: flow arrow 2837-147745 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2837-147745] Crop open with a reference photo → Drag the photo, then pinch to zoom → The visible part of the photo moves and scales inside the frame for both gestures.
- R-116 [DS: flow arrow 2837-147912 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2837-147912] Crop open after adjusting the photo → Tap ✓ → Create my character shows the reference cropped as adjusted.
- R-117 [DS: flow arrow 2811-90147 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90147] Valid Create my character form → Tap Generate and wait → The loading state is replaced by the front/side/back views with 「Save to library」.
- R-118 [DS: flow arrow 2811-90591 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90591] Generated character shown → Tap 「Save to library」 → The character is saved to the library and applied to the cast slot being chosen.
- R-119 [DS: flow arrow 2811-90593 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90593] Generated character shown → Tap X instead of Save to library → The character is not applied to the cast slot.
- R-120 [DS: flow arrow 2811-90592 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90592] Character library shown → Tap the enlarge icon on a character → An enlarged preview of that character opens.
- R-121 [DS: flow arrow 2811-90216 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90216] Finish your characters with a balance below the Generate price → Tap Generate / Generate all → The credit panel opens instead of generating.
- R-122 [DS: flow arrow 3172-66578 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3172-66578] Create my character fails with a server error → Tap 「Got it」 → Create my character returns with the reference photo and description still filled in.
- R-123 [DS: flow arrow 2820-113560 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-113560] Storyboard Result shown → Tap a scene card (not View more) → Scene detail opens on that scene.
- R-124 [DS: flow arrow 2820-113559 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-113559] Scene detail with a long script → Drag inside the script → The script scrolls within its area.
- R-125 [DS: flow arrow 3142-70055 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3142-70055] Failed scene description editor open → Tap the collapse icon → Returns to the regeneration offer with the edited text.
- R-126 [DS: flow arrow 3142-70056 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3142-70056] Regeneration offer for a failed scene → Tap 「Regenerate Image」 → The scene shows a skeleton and regenerates; credits are charged once.
- R-127 [DS: flow arrow 2778-129154 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129154] Template drama with a finished storyboard → Generate the full video and wait → 「Here's your drama.」 shows the completed video with its Edit action.
- R-128 [DS: flow arrow 2820-115460 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-115460] Finished video in the chat → Tap Play on the video → The scene-video player opens and plays.
- R-129 [DS: flow arrow 4006-73627 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4006-73627] Scene video regenerating → Leave the scene editor and return to the chat → The existing video stays and the chat shows the scene-update status.
- R-130 [DS: flow arrow 4006-73628 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4006-73628] Scene video regenerating, user in the chat → Wait for regeneration to finish → The chat replaces the old video with the refreshed one.
- R-131 [DS: flow arrow 2820-116878 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-116878] Video with a failed scene clip → Tap Edit on the failed clip → The scene-video description editor opens.
- R-132 [DS: flow arrow 2820-118509 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-118509] Failed scene-video editor open with edited text → Tap the collapse icon → Returns to the regeneration offer with the edited text.
- R-133 [DS: flow arrow 2820-118510 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-118510] Failed scene-video editor open with edited text → Tap 「Done」 → Returns to the regeneration offer with the edited text.
- R-134 [DS: flow arrow 2820-116880 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-116880] Regeneration offer for a failed clip → Submit the regeneration → Clip generation starts for that scene.
- R-135 [DS:ds-video] Video result with failed scenes → Tap 「Fix scenes」 → The failed scene-video recovery view opens.
- R-136 [DS: flow arrow 4078-177645 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4078-177645] Caption retry in progress (「Adding captions…」) → Wait for it to succeed → The captioned video replaces it and 「Captions couldn't be added」 disappears.
- R-137 [DS: flow arrow 2831-134024 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2831-134024] A regeneration offer with a balance below its price → Tap the credit action → The top-up panel opens.
- R-138 [Rule 2: Stop notice] Stopping any running stage tells the user what stops and whether spent credits are lost, before or as it stops.
- R-139 [Rule 2: leave and return] Leaving AI Mini Drama and returning at any stage shows the same task in a recognizable, usable state; nothing saved is lost without notice.
- R-140 [Rule 2: wait thresholds (user, 2026-10-15)] A wait with no useful action other than leaving lasts at most 5 s without a waiting animation and at most 10 s with one.
- R-141 [Rule 3: regression list; Req: REQ-012, REQ-043] Android: every open or resolved-not-closed AI Mini Drama Android eBug (eCL pull 2026-10-27, tickets/) is rechecked each run; iOS tickets are not (REQ-043), and a ticket the spec contradicts is kept in the Notes of the row that checks the spec. Each is rechecked each run; its Expect Result is the expected behavior unless the Design spec differs.
- R-142 [MX ① Free chat times, PDRM MX.pdf version A] Each tier has a remote-configured daily chat allowance (Free 10, Pro 30, Pro+ 100); opening a template, sending a typed message and tapping a task button each use one chat; the send after the allowance shows that tier's limit dialog. Android: Free 10 and Pro 100 (MX names no 30-chat tier for Android; Q-A2).
- R-143 [MX ① Free chat times, PDRM MX.pdf version A] At the limit: closing the dialog keeps the chat and the unsent text; every further send shows the dialog again; opening a template enters the chat first, then shows the dialog.
- R-144 [MX ① Free chat times, PDRM MX.pdf version A] Subscribing from the limit dialog returns to the original chat with a Continue message; unused free chats are dropped and only the new tier's allowance applies.
- R-145 [MX ① Free chat times, PDRM MX.pdf version A] The chat count is kept on the device; deleting and reinstalling the app restores the free chats.
- R-146 [MX ② Charging flow, PDRM MX.pdf version A] When credits are short, a Paid user's card offers Buy Credit (Credit Panel opens on the 2000-credit pack) and a Free user's card offers Upgrade Now (subscription page); after buying, the charge is confirmed again; a card shown while short switches to the enough-credits copy when the user returns with enough credits.
- R-147 [MX ② First-time credit discount, PDRM MX.pdf version A] Only a Free user who subscribes during an AI Mini Drama session gets the credit discount, on that session's action ids, once per lifetime; a new session, a resubscription and any regenerate after one discounted drama are charged at full price; Paid users never get it.
- R-148 [Rule 6: complete template catalog (user, 2026-10-15 and 2026-10-19)] Every template in the frozen roster opens, shows its preview and Make my version, and completes its own journey to a playable final video.
- R-149 [Rule 7: text quality] Every product-authored text on every page and state is free of spelling, grammar and punctuation errors in ENU, CHT and JPN. Android: the app language is set through the phone's system language (Settings › System › Languages; Android 12 has no per-app language).
- R-150 [Rule 7: generated text] Generated storyboard text uses the requested language, has no empty fields, unintended repetition or garbled characters, and English output uses English quote marks.
- R-151 [Rule 8: colleague G01 custom media] The custom-character reference preview shows the selected photo, allowing for an explicit crop.
- R-152 [Rule 8: colleague O01 required fields] Each required character field omitted on its own blocks Generate; the feedback shown is recorded per field.
- R-153 [Rule 8: keyboard and layout] Entered text never overlaps adjacent controls, and editing can be finished and the task continued with the keyboard open or closed.
- R-154 [Rule 8: data-driven facets] Filter values match the attributes present in the character collection, including Southeast Asian and Mixed, and an empty result is shown clearly.
- R-155 [Rule 8: output reuse] A character created and saved in one drama can be found and applied in a later drama.

## Added 2026-10-21 — coverage passes and standing inputs
Skill sections "Coverage passes", "Standing inputs" and "Value check" (user approved 2026-10-21, REQ-018).

### Job states
- R-156 [PM:pm-update-6] When only the main scene image failed, Edit/Retry regenerates only the main image, reuses the Location image and charges one image.
- R-157 [PM:pm-update-3 J5] A chat image update that partly fails keeps the successful images; failed ones are refunded and marked 「!」 with 「1 image couldn't be updated. Your credits have been refunded. Tap Edit to try again, or tell me what to change.」 and Edit.
- R-158 [PM:pm-update-3 J4] Leaving while a chat image update is generating shows 「Stop and lose your credits?」 (short task, no refund). — Changed 2026-10-27: PM 10/22 §13.24 names the chat storyboard update among the two-stage jobs: stage ① asks 「Leave while we're preparing?」 (R-318), stage ② shows a toast (R-321).
- R-159 [DS:ds-storyboard 1012 update] When the whole storyboard fails: 「Something went wrong on my end.」 and 「ⓘ Storyboard couldn't be created. Try creating your storyboard again.」 with Try again.
- R-160 [PM:pm-1002-update §13.8] A failed video regeneration keeps the old version and uses the chat partial-failure copy.
- R-161 [PM:pm-1002-update §13.8] 「Your video has been updated.」 disappears after the video is played or the chat is left.
- R-162 [PM:pm-update-5 §13.13] If the caption retry fails again, the error and Try again return; the video still has no captions.
- R-163 [PM:pm-error-handling] A storyboard STT failure shows 「ⓘ Storyboard preview unavailable. Try again to generate the preview.」 with Retry.
- R-164 [PM:pm-update-5 §5 (10/6)] Tapping an action card button with no network shows the toast 「You're offline. Check your connection and try again.」; nothing is sent or charged and the card stays.
- R-165 [PM:pm-0930-updates §5] If the network drops while a generation runs, it resumes by itself after the network returns; the format card is not shown again. — Changed 2026-10-22 (REQ-032): PM 10/6 (pm-update-5) is newer than §5 of 09/30: the chat shows Try again instead of resuming by itself.
- R-166 [PM:pm-0930-updates §3.2] Leaving while the storyboard price is calculated (「Thinking…」) shows no dialog.
- R-167 [PM:pm-0930-updates] On the first 「Yes, create video」 the pre-prompt offers Notify me (then the system notification permission dialog: Android 13 and later) and Not now (never shown again).
- R-168 [PM:pm-update-5 #4 (10/8)] The in-app toast and the push come once, only when the whole video is done; a partial or total failure, or a 6xxx auto-retry in progress, sends none.
- R-169 [PM:pm-0930-updates §6.2] The task-completed toast offers Close (keeps the current page) and View (opens History).
- R-170 [PM:pm-0930-updates §6.3] In the background a finished video sends one push 「Your drama is ready」/「"{Drama title}" is done. Tap to watch it.」; tapping it opens that chat at the video card.
- R-171 [PM:pm-update-4 Bug 0016 §6.4] After a rename, the History card, the toast and the push use the new name.
- R-172 [PM:pm-1002-update §13.1] The 「Tap to choose a look for {name}」 hint disappears when any slot is tapped and is not shown once every character is set.

### Persistence
- R-173 [PM:pm-1002-update §13.2] Returning from Full Edit keeps the chat position the user left. — Changed 2026-10-22 (REQ-032): PM 10/20 §13.2 ① — the chat opens at the bottom (newest message).
- R-177 [PM:pm-update-4 Bug 0014] The History name is the drama title and follows title changes; a user Rename wins over later title changes.
- R-178 [DS:ds-recent-task] The History thumbnail is the first storyboard frame once a storyboard exists; before that, the default thumbnail.
- R-179 [DS:ds-video] After the full video, 「Ready for the next episode?」 offers 「Create Next Episode」, which starts the next episode of this drama.
- R-180 [Req: REQ-011] After the user stops a generation, the story can be continued from the last saved stage in the same chat.

### Fields
- R-174 [PM:pm-update-3 §13.11; DS:ds-storyboard, ds-video (967/1000)] The 1,000-character limit applies to every description input, including the scene image and scene video descriptions: red 「1000/1000」, extra input ignored, pasted text cut, 「You've reached the 1,000-character limit.」; deleting below 1,000 clears both.
- R-175 [PM:pm-error-handling; DS:ds-video] The scene-video description is plain editable text in sections 「Cinematic Style」, 「Scene」, 「Motion」, 「Camera」 (headings kept, one paragraph each) with the regenerate button priced by the model used.
- R-176 [PM:pm-main-flow] A character takes one reference photo; choosing another replaces it.

### MX
- R-181 [MX:mx-b-mid (version A)] A user's first AI Mini Drama use grants feature free-use credits once (1,000, TBD in MX), spendable only on its character, storyboard and video generation; own credits are charged after they run out.
- R-182 [MX:mx-b-mid (version A)] During first-time free use the generation model is fixed (images ChatGPT-2, video Seedance 2.0 1080p, TBD) and cannot be chosen.

### Requests
- R-183 [Req: REQ-001] Normal button sequences during a chat reply never crash or restart the app.
- R-184 [Req: REQ-003] Selecting a built-in character template leaves the other template thumbnails steady.
- R-185 [Req: REQ-007] The History info bubble points at the ⓘ button and stays fully on screen.
- R-186 [Req: REQ-008; DS:ds-template-detail] Each template category header shows its own icon as in Design.

### Build checks
- R-187 [Build: TR261006-0055 RD Note (189463); Req: REQ-021] Asking to regenerate a fully set cast shows a priced Create characters offer that completes. — NOT TESTABLE: iOS build note (REQ-021 is iOS only; the Android TR's RD note replaces it, standing input 3)
- R-188 [Build: TR261006-0055 RD Note (189463); Req: REQ-021] A caption failure no longer marks scene details or blocks scene-video playback. — NOT TESTABLE: iOS build note (REQ-021 is iOS only; the Android TR's RD note replaces it, standing input 3)
- R-189 [Build: TR261006-0055 RD Note (189463); Req: REQ-021] A failed download leaves its busy state and can be retried. — NOT TESTABLE: iOS build note (REQ-021 is iOS only; the Android TR's RD note replaces it, standing input 3)

### Flow arrows walked by existing rows
Every Design arrow in arrows.json is either cited by a row above (「flow arrow <node>」) or listed here with the row that walks it.
- R-190 [DS: flow arrow 2778-129128 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129128] Launcher AI Mini Drama banner → Mini Drama landing: The AI Mini Drama launcher banner opens the Mini Drama entry page. Walked by: TC-002.
- R-191 [DS: flow arrow 2778-129129 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129129] Launcher AI Mini Drama shortcut → Mini Drama landing: Activating the AI Mini Drama launcher shortcut opens the Mini Drama landing page. Walked by: TC-001.
- R-192 [DS: flow arrow 2778-129130 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129130] Create Your Drama → empty custom idea input with keyboard: Create Your Drama opens an empty custom-idea input with the keyboard displayed. Walked by: TC-011.
- R-193 [DS: flow arrow 2778-129131 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129131] Displayed inspiration → populated unsent idea: Selecting a displayed inspiration populates the empty drama idea input. Walked by: TC-013.
- R-194 [DS: flow arrow 2778-129132 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129132] Idea Send → Format options: Before video creation the chat asks for video format, including language and captions. Walked by: TC-020.
- R-195 [DS: flow arrow 2778-129133 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129133] Custom Format Generate → outline loading: Generate on the custom-story Format card starts outline drafting. Walked by: TC-022.
- R-196 [DS: flow arrow 2778-129134 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129134] Template Format Generate → outline loading: Generate on the template-story Format card starts outline drafting. Walked by: TC-009.
- R-197 [DS: flow arrow 2778-129135 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129135] Outline character slot → Choose Character: Activating a named chat cast slot opens Choose Character for that slot. Walked by: TC-033.
- R-198 [DS: flow arrow 2778-129136 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129136] Completed picker checkmark → Characters Result: Character results show each character name with its corresponding photo. Walked by: TC-044.
- R-199 [DS: flow arrow 2778-129137 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129137] Custom storyboard Generate → storyboard loading: Generate on the custom-story storyboard offer starts storyboard loading. Walked by: TC-060.
- R-200 [DS: flow arrow 2778-129138 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129138] Template storyboard Generate → storyboard loading: Generate on the template-story storyboard offer starts storyboard loading. Walked by: TC-236 (and every template journey row; Blocked by REQ-019).
- R-201 [DS: flow arrow 2778-129139 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129139] Custom preview-video Generate → video loading: Starting video creation displays an in-progress video state in the chat; no fixed Generating Video literal is required. Walked by: TC-081.
- R-202 [DS: flow arrow 2778-129140 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129140] Template preview-video Generate → video loading: Starting video creation displays an in-progress video state in the chat; no fixed Generating Video literal is required. Walked by: TC-236 (and every template journey row; Blocked by REQ-019).
- R-203 [DS: flow arrow 2778-129141 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129141] Custom full-video offer Generate → video loading: Starting video creation displays an in-progress video state in the chat; no fixed Generating Video literal is required. Walked by: TC-087.
- R-204 [DS: flow arrow 2778-129142 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129142] Custom outline drafting → cast-building loading: Successful custom outline drafting advances to cast-building loading. Walked by: TC-024.
- R-205 [DS: flow arrow 2778-129143 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129143] Custom cast-building loading → outline with unset character slots: Successful custom cast-building presents the outline with unset character slots awaiting selection. Walked by: TC-024.
- R-206 [DS: flow arrow 2778-129145 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129145] Template full-video offer Generate → video loading: Starting video creation displays an in-progress video state in the chat; no fixed Generating Video literal is required. Walked by: TC-236 (and every template journey row; Blocked by REQ-019).
- R-207 [DS: flow arrow 2778-129147 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129147] Template outline drafting → cast-building loading: Successful template outline drafting advances to cast-building loading. Walked by: TC-236 (and every template journey row; Blocked by REQ-019).
- R-208 [DS: flow arrow 2778-129148 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129148] Template cast-building loading → completed Characters Result: Character results show each character name with its corresponding photo. Walked by: TC-236 (and every template journey row; Blocked by REQ-019).
- R-209 [DS: flow arrow 2778-129149 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129149] Custom full-video loading → completed video and next-episode offer: The completed custom drama offers Create Next Episode. Walked by: TC-087.
- R-210 [DS: flow arrow 2778-129150 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129150] Unassigned picker → assigned cast portraits: Selecting a library character applies that look to the currently selected cast slot. Walked by: TC-033.
- R-211 [DS: flow arrow 2778-129151 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129151] Custom storyboard loading → preview and model/length offer: Before video generation, the completed storyboard exposes the Storyboard Preview surface, separately from its generated scene cards. Walked by: TC-075.
- R-212 [DS: flow arrow 2778-129152 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129152] Template storyboard loading → preview and model/length offer: Before video generation, the completed storyboard exposes the Storyboard Preview surface, separately from its generated scene cards. Walked by: TC-075.
- R-213 [DS: flow arrow 2778-129153 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129153] Custom preview-video loading → completed preview/full-video offer: Successful custom preview-video generation presents its playable preview and full-video offer. Walked by: TC-086.
- R-214 [DS: flow arrow 2778-129155 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2778-129155] Template preview-video loading → completed preview/full-video offer: Successful template preview-video generation presents its playable preview and full-video offer. Walked by: TC-086.
- R-215 [DS: flow arrow 2811-90143 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90143] Named chat cast slot → picker targeting that character: Activating a named chat cast slot opens Choose Character for that slot. Walked by: TC-033.
- R-216 [DS: flow arrow 2811-90146 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90146] Missing-character loading → completed portraits and Confirm: Successful missing-character generation replaces loading with the generated portraits and Confirm. Walked by: TC-041.
- R-217 [DS: flow arrow 2811-90151 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90151] Library look thumbnail → selected look and cast portrait: Selecting a library character applies that look to the currently selected cast slot. Walked by: TC-033.
- R-218 [DS: flow arrow 2811-90152 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90152] Picker checkmark with unset slots → Finish your characters: The incomplete-character prompt identifies the characters that remain unset and reports their count accurately. Walked by: TC-039.
- R-219 [DS: flow arrow 2811-90153 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90153] Picker X → leave warning → chat, routed above screens: Closing the unfinished character picker presents a warning that leaving will lose the current picks, with Leave and Keep choosing actions. Leave exits the unfinished character picker without saving its unsaved picks. Walked by: TC-037.
- R-220 [DS: flow arrow 2811-90153-KEEP-CHOOSING https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90153] Picker warning Keep choosing preserves unsaved picks: Keep choosing dismisses the unfinished-picker warning and retains the current unsaved picks. Walked by: TC-038.
- R-221 [DS: flow arrow 2811-90214 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90214] Generate all missing → missing-character loading: Generate all on Finish your characters starts loading for the unset characters. Walked by: TC-041.
- R-222 [DS: flow arrow 2811-90215 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90215] Completed missing-character Confirm → Characters Result: Confirm after missing-character generation returns to chat with the completed cast. Walked by: TC-041.
- R-223 [DS: flow arrow 2811-90583 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90583] Create my character → custom-character form: Create my character opens the custom-character form for the currently selected cast slot. Walked by: TC-047.
- R-224 [DS: flow arrow 2811-90590 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-90590] Custom Generate with reference → character loading: Generate on the valid custom-character form starts character loading for the submitted description and reference. Walked by: TC-132.
- R-225 [DS: flow arrow 2811-97718 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-97718] Filter checkmark → filtered picker: The Filter checkmark returns to the character picker with the selected criteria applied. Walked by: TC-036.
- R-226 [DS: flow arrow 2811-97719 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-97719] Default Filter → chosen gender/ethnicity/age criteria: Selecting gender, ethnicity and age criteria updates the Filter panel selections before applying them. Walked by: TC-036.
- R-227 [DS: flow arrow 2811-105836 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2811-105836] Picker Filter icon → Filter panel: The Choose Character filter icon opens the Filter panel. Walked by: TC-036.
- R-228 [DS: flow arrow 2820-113561 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-113561] Scene 1 right arrow → Scene 2 detail: The scene-detail right arrow opens the next scene. Walked by: TC-065.
- R-229 [DS: flow arrow 2820-113562 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-113562] Storyboard Preview play → preview player: The Storyboard Preview play control opens the preview player. Walked by: TC-075.
- R-230 [DS: flow arrow 2820-113563 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-113563] Second storyboard scene card → illustration details: Activating a storyboard scene card opens scene details. Walked by: TC-138.
- R-231 [DS: flow arrow 2820-115457 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-115457] Full-video settings Generate → video loading: Starting video creation displays an in-progress video state in the chat; no fixed Generating Video literal is required. Walked by: TC-087.
- R-232 [DS: flow arrow 2820-115458 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-115458] Full-video loading → completed video and next-episode offer: The completed custom drama offers Create Next Episode. Walked by: TC-087.
- R-233 [DS: flow arrow 2820-123493 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-123493] Recent Task state → Rename/Delete menu: A Recent Task action menu exposes Rename and Delete. Walked by: TC-111.
- R-234 [DS: flow arrow 2820-123494 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-123494] Outline-stage Recent Task → restored outline chat: Reopening a saved task shows the latest outline state rather than the complete session chat history. Walked by: TC-029.
- R-235 [DS: flow arrow 2820-123495 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-123495] Storyboard-stage Recent Task → restored storyboard chat: Reopening a saved storyboard-stage task restores its latest saved storyboard information. Walked by: TC-113.
- R-236 [DS: flow arrow 2820-125869 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2820-125869] Insufficient storyboard Buy Credits → top-up: When credits are insufficient for a generation or regeneration offer, its credit action opens the top-up panel. Walked by: TC-116.
- R-237 [DS: flow arrow 2824-132729 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2824-132729] Keyboard-visible long idea → collapsed idea after keyboard dismissal: Dismissing the keyboard collapses a long idea input to at most three displayed lines. Walked by: TC-018.
- R-238 [DS: flow arrow 2837-147745-PINCH https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=2837-147745] Crop pinch changes reference framing: Pinching the reference photo in Crop adjusts how it fits the frame. Walked by: TC-130.
- R-239 [DS: flow arrow 3142-70052 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3142-70052] Failed storyboard image card → failed scene details: Opening a failed storyboard scene exposes its failed image and Edit route in scene details. Walked by: TC-140.
- R-240 [DS: flow arrow 3142-70054 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3142-70054] Failed storyboard editor Done → regeneration offer: Done from the failed-scene description editor opens the regeneration offer with the edited text. Walked by: TC-070.
- R-241 [DS: flow arrow 3167-119744 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3167-119744] Missing-character failure Got it → picker with partial results: Got it dismisses the character-image failure message and returns to the character picker. Walked by: TC-043.
- R-242 [DS: flow arrow 3172-101673 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3172-101673] Failed scene Retry → same scene loading: Retry on a failed scene video starts generation for that scene. Walked by: TC-092.
- R-243 [DS: flow arrow 3172-101674 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=3172-101674] Scene retry loading → repeated-failure Edit state: A repeatedly failed scene-video request exposes Edit with the retry-failure explanation. Walked by: TC-092.
- R-244 [DS: flow arrow 4078-177644 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4078-177644] Captions could not be added: Try again → Adding captions state; video and next-episode offer remain visible: Try again below a caption-failed video changes the status to Adding captions while retaining the video and next-episode offer. Walked by: TC-098.

### Job states
Every cell names the rows that check it, or n/a when the spec defines nothing for that state.

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Outline | TC-023 | TC-024 | TC-030, TC-031, TC-032 | TC-030 | n/a (spec silent) | n/a | TC-153 | TC-025–TC-029, TC-159, TC-160, TC-301 | TC-169 | n/a |
| Characters (Generate all / with AI) | TC-041 | TC-041, TC-044 | TC-043, TC-338 | TC-042 | n/a (spec silent) | TC-042 | TC-154, TC-337 | TC-161, TC-162 | TC-170 | n/a |
| Create my character | TC-048, TC-049, TC-332 | TC-132, TC-133 , TC-366 | TC-137, TC-335 | TC-137 | n/a (spec silent) | n/a | TC-154, TC-333, TC-334 | TC-055, TC-056 | TC-170, TC-332 | n/a |
| Chat revision | TC-045, TC-348 | TC-045, TC-349 | TC-353 | n/a (spec silent) | n/a | TC-353 | TC-155, TC-351 | TC-163 | TC-171 | n/a |
| Storyboard | TC-060 | TC-064 | TC-295, TC-300 | TC-295 | n/a (spec silent) | TC-077 | TC-156, TC-061, TC-062 | TC-063, TC-164, TC-165, TC-302 | TC-172 | n/a |
| Scene image and Location | TC-071 | TC-064, TC-065 | TC-067, TC-068, TC-069 | TC-070, TC-141 | n/a (spec silent) | TC-292 | TC-378 | n/a | n/a | n/a |
| Chat image update | TC-072, TC-073 | TC-073, TC-074 | TC-293 | TC-293 | n/a (spec silent) | TC-293 | TC-294 | TC-294 | n/a | n/a |
| Storyboard Preview | TC-075 | TC-075, TC-076 | TC-077, TC-078, TC-299 , TC-355 | TC-078, TC-299 | n/a (spec silent) | n/a | n/a | n/a | n/a | n/a |
| Scene video (clip) | TC-081 | TC-086 | TC-091, TC-092, TC-095 , TC-362, TC-363 | TC-092, TC-149 | TC-092 | TC-091, TC-093 | TC-157 | TC-082, TC-144, TC-166 | TC-173 | n/a |
| Video regeneration | TC-096 | TC-096, TC-145, TC-297 | TC-296 | n/a (spec silent) | n/a | n/a | n/a | TC-144 | n/a | TC-297 |
| Full video | TC-081, TC-084 | TC-086, TC-087 | TC-094 | TC-094 | n/a (spec silent) | TC-091 | TC-157 | TC-082, TC-167 | TC-173 | TC-085, TC-303, TC-304, TC-305, TC-306, TC-307, TC-308 |
| Captions | TC-098 | TC-099 | TC-098 | TC-098, TC-151 , TC-365 | TC-298 | n/a (never partial: TC-098) | n/a | n/a | n/a | n/a |
| Download / export | TC-089 | TC-089, TC-090, TC-343 | n/a (spec silent; iOS build note R-189 only) | n/a (spec silent; iOS build note R-189 only) | n/a | n/a | n/a | TC-168 | TC-174 | n/a |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 crash sequences | R-183 |
| REQ-002 waits, leave and return, Stop notice | R-138, R-139, R-140 |
| REQ-003 character templates (select, thumbnails) | R-141 (TC-176 regression), R-184 |
| REQ-004 page text ENU/CHT/JPN | R-149 |
| REQ-005 generated storyboard text | R-150 |
| REQ-006 English quote marks | R-150 |
| REQ-007 History info popup | R-185 |
| REQ-008 template category icons | R-186 |
| REQ-009 template name scan | R-010, R-148 |
| REQ-010 every template to a finished video | R-148 (journeys Blocked by REQ-019) |
| REQ-011 colleague directions | R-151, R-152, R-153, R-154, R-155, R-180 |
| REQ-012 regression rows | R-141 (Android tickets, eCL pull 2026-10-27) |
| REQ-043 Android review answers (2026-10-27) | R-141 (Android tickets only; spec-contradicted tickets in Notes), R-142 (paid-tier rows Blocked until a paid account) |
| REQ-046 Android redo after the repo update (2026-10-27) | R-315 – R-325 (PM 10/22 boards in Figma) |
| REQ-039 Every tappable element is pressed, inputs dismissed (2026-10-28) | control-trace.json (every Android control group pressed or n/a; inputs dismissed); R-326 – R-337 (Figma inventory flow arrows); R-338 – R-351 (controls) |
| REQ-040 Grouped control totals, robust tap matching (2026-10-28) | control-trace.json (one entry per group); R-326 – R-337 |
| REQ-049 Update the Android table for the 10/28 upstream rules (2026-10-28) | this draft: R-326 – R-351, control-trace.json, round A3 |
| REQ-050 The Design's iPhone frames count for Android (2026-10-28; answers Q-A4) | control-trace.json: all 146 control groups pressed by Android rows or n/a (inventory.json rebuilt by scripts/inventory.ts; no ios_only_screens) |
| REQ-051 System Back on every Android screen (2026-10-28) | R-352 – R-356; ### System back (one line per screen: 62 with rows, 10 n/a); Q-A5, Q-A6 |
| REQ-022 Android problem report (16.8.0) as regression leads | R-309: #1, #4, #27, #38, #39, S3 → TC-065, TC-070, TC-138; #2 → TC-067; #3, S2 → TC-091, TC-150; #5, #24, #25, #26, #42 → TC-047, TC-126; #6, S1 → TC-020, TC-021, TC-022; #7 → TC-025; #8, #20, #28, #31, #40, #43, #49, #51, S6 → TC-080, TC-117, TC-215, TC-217; #14, #22, #33 → TC-011, TC-395, TC-398, TC-399; #15, #23, #37, S7 → TC-030, TC-032, TC-300; #16, #18, #32 → TC-089, TC-090, TC-343; #17, #19, #21, #48 → TC-097, TC-143, TC-375; #29 → TC-085, TC-303, TC-307; #30 → TC-045, TC-046; #34 → TC-010; #36, #44, S5 → TC-091, TC-092, TC-093, TC-149; #41 → TC-011; #45 → TC-078; #46, #47 → TC-106, TC-318; #50 → TC-114 |
| REQ-021 RD build notes, TR261006-0055 (iOS only) | n/a on Android: R-187, R-188, R-189 not testable; their checks stay folded into TC-065, TC-100 |
| REQ-024 PM-only features are cases | analysis rule (skill pass 7) |
| REQ-025 PM Spec 20261021 | R-245, R-246, R-247, R-248, R-249, R-250, R-251, R-252, R-253, R-254 |
| REQ-026 decisions Q-15 – Q-17 (2026-10-22) | R-253, R-254; rows TC-045, TC-046, TC-073, TC-079, TC-080 |
| REQ-028 decisions Q-12, Q-14 (2026-10-22) | R-255, R-256; row TC-051 |
| REQ-029 Figma 1016 frames; PM 10/21 governs older Design frames (2026-10-22) | R-259, R-260, R-261, R-262, R-263, R-264; row TC-114 |
| REQ-031 Spec agent v1 cases derived from the spec are added (manager, 2026-10-22) | R-265, R-266; rows TC-364, TC-365, TC-366, TC-367, TC-368, TC-369 |
| REQ-032 The analysis finds spec rules itself (2026-10-22) | R-267 – R-305 (annotation trace, passes 9 and 10) |

## Added 2026-10-21 — PM Spec 20261021 (16:04)
PM-only rows carry 「PM-only: no Design frame yet (Design 2026-10-19)」 in Notes and change when the Design spec draws them (REQ-024).
- R-245 [PM:pm-update-9 (10/16); Req: REQ-025] While a character generates: 「This usually takes about 1 minute.」 under the attribute chips, X stays enabled and 「Cancel」 sits under the Generating button; Cancel or X asks 「Stop and lose your credits?」 (Leave anyway stops with no refund; Keep Generating continues).
- R-246 [PM:pm-update-9 (10/16 定案); Req: REQ-025] After 5 minutes a character generation shows 「We couldn't create your character」/「This is taking longer than expected. Send us feedback and our support team will check your credits.」 with Close (back to the form, input kept) and Send Feedback (AI Issues tab, prefilled feature, issue text with the time, prompt and e-mail).
- R-247 [PM:pm-update-9 (10/16); Req: REQ-025] Finish your characters while generating shows 「Creating {n} characters...」 and the time hint, X and Cancel ask 「Stop and lose your credits?」 (Leave anyway stops the unfinished characters and keeps finished ones, no refund), and after 5 minutes 「We couldn't create your characters」 with Send Feedback naming {n} characters.
- R-248 [PM:pm-update-11 §13.23 (10/21); Req: REQ-025] On the character result only Save to library saves to Mine; X, Android back or swipe down asks 「Discard this character?」 (Discard closes, not saved, the slot keeps what it had; Keep stays); the page's Discard button closes with no dialog.
- R-249 [PM:pm-update-10 (10/20); Req: REQ-025] Export Full Video saves to the photo library; the button shows loading with no dialog; when done the toast reads 「Saved to Gallery.」 on Android (PM 10/20: iOS 「Saved to Photos.」 / Android 「Saved to Gallery.」). — Changed 2026-10-27: PM 10/22 export board moves the loading into the preview and disables the controls (R-324).
- R-250 [PM:pm-1002-update §13.2 (10/20); Req: REQ-025] After the user sends, the message is scrolled to the top and the reply generates below without the view following it; ↓ appears when the reply runs past the screen and scrolls smoothly to the bottom.
- R-251 [PM:pm-main-flow; Req: REQ-025] The Full Video length on the video settings card is 15 s × the number of scenes (90 s for 6 scenes).
- R-252 [PM:pm-1002-update §13.1; Req: REQ-025] The 「Tap to choose a look for {name}」 hint shows once per user, on the first use of AI Mini Drama.
- R-253 [PM:pm-update-8 (10/16); Req: REQ-026; Req: REQ-025] The video model control shows Best / Standard / Fast; the subtitle follows the choice: 「Seedance 2.5 • Sharper motion and richer detail」, 「Seedance 2.0 • Balanced quality for everyday stories」, 「Seedance 2.0 Mini • Quicker results, fewer credits」.
- R-254 [PM:pm-update-7 (10/16); Req: REQ-026; Req: REQ-025] Changing a character in chat: Iris asks which character only when unclear (2–4 option chips); a priced 「Update characters」 card charges one character × count; Generate shows 「Working on it...」, then 「Here's your updated cast.」 with a new Story Outline & Characters card and 「Your characters' looks are updated! Ready to create the storyboard?」 + Create storyboard; leaving asks 「Stop and lose your credits?」; failed characters are refunded (§13.10); after a storyboard the same flow ends with the storyboard offer.

## Added 2026-10-22 — answers to Q-12 and Q-14
- R-255 [DS:ds-characters 1005_Update "Exceed word limit"; Req: REQ-028] The character description keeps text over 1,000 characters with a red count (e.g. 「1120/1000」) and 「You've reached the 1,000-character limit.」 in the field and the expanded editor; Generate is disabled until the text is back under the limit.
- R-256 [PM:pm-1002-update E4, pm-error-handling; Req: REQ-028] When the Storyboard Preview fails, its card shows 「Couldn't create the storyboard preview. Your credits have been refunded. Try again.」 with Retry ◆1, and a 「Create video anyways」 button sits below the card.

## Added 2026-10-22 — Figma 1016 frames and the spec agent v1 comparison
Three Design frames dated 1016 are in Figma but not in the Design PDF of this set (`specs/2026-10-21-2/extracted/figma-frames.json`,
board-notes 「Design — Figma only」). They are older than PM Spec 20261021, so the PM governs where they differ (REQ-029).
- R-257 [PM:pm-error-handling Video (4xxx), 10/13 update; Req: REQ-030] A scene video that fails with 4xxx shows 「Couldn't create video ⓘ」 with the refund text; ⓘ opens 「Couldn't generate this video」/「Your credits have been refunded. The description may not meet our terms of service, such as violence, NSFW content, or content involving minors. Edit the description to try again.」 with Got it.
- R-258 [PM:pm-error-handling Video (5xxx), 10/13 update; Req: REQ-030] A scene video that fails with 5xxx shows 「Couldn't create video」 with the refund text and no ⓘ, and opens no dialog.
- R-259 [DS:figma 1016_support free trial 4847:34277; Req: REQ-029] While free storyboard tries remain, the Create storyboard card shows the price struck through (◆15) and 「Free • {n} left」, {n} = tries left. Replaces R-099's older MX-board wording.
- R-260 [DS:figma 1016_support free trial 4847:34277; Req: REQ-029] Once the free tries are used up, the card shows only the price (◆15): no strikethrough, no 「Free」.
- R-261 [PM:pm-main-flow §3.2/§3.3, Bug 0018; DS:figma 1016_Chat navigation 4858:34930 (exits, landing pages); Req: REQ-029] While the outline is generating, every top exit (Back, History, New chat, credit pill) shows 「Leave this chat?」/「Your story outline isn't ready yet, so this chat won't be saved.」 with Leave anyway / Stay; Stay keeps the chat; Leave anyway saves nothing and opens the exit's page (home, Recent Task, a new room, My Credits).
- R-262 [PM:pm-1002-update §13.6, pm-update-4; DS:figma 1016_Chat navigation 4858:34930 (exits, landing pages); Req: REQ-029] During a short job (storyboard, chat image update, character update), every top exit shows 「Stop and lose your credits?」/「This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded.」 with Leave anyway / Keep Generating; Leave anyway stops the job and opens the exit's page. — Changed 2026-10-27: for the storyboard and the chat storyboard update, PM 10/22 §13.24 replaces this dialog with 「Leave while we're preparing?」 in stage ① (R-318) and a toast in stage ② (R-321); the character update keeps it (Q-A3).
- R-263 [PM:pm-main-flow Bug 0012; DS:figma 1016_Chat navigation 4858:34930 (exits, landing pages); Req: REQ-029] A chat already saved to History with nothing generating leaves through any top exit with no dialog and opens the exit's page.
- R-264 [PM:pm-update-4 (10/13 video leave); DS:figma 1016_Chat navigation 4858:34930 (exits, landing pages); Req: REQ-029] During video generation every top exit leaves with no dialog, shows 「We'll keep making your video. Find it in History.」 and opens the exit's page; the video keeps generating.

### Exit × stage
Every top exit in every stage (coverage pass 8, REQ-030), with Android's system back (Design 1016 ①, PM 0930). PM 10/22
§13.24 splits the storyboard and the video into stage ① (preparing, a dialog) and stage ② (sent, a toast). Cells name
the rows, or n/a with the reason.

| Stage | Back | System back | History | New chat | Credit pill |
|---|---|---|---|---|---|
| Empty chat | TC-381 | TC-394 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Outline generating | TC-025, TC-027, TC-028, TC-519 | TC-395, TC-396 | TC-026, TC-027, TC-521 | TC-357, TC-522 | TC-357, TC-358 |
| Outline saved, nothing generating | TC-029 | TC-397 | TC-360 | TC-360 | TC-360 |
| Character generating (Make your character) | n/a (sheet: X and Cancel, TC-333, TC-334) | n/a (sheet; Q-A1) | n/a (sheet covers the chat) | n/a (sheet covers the chat) | n/a (sheet covers the chat) |
| Storyboard stage ① (preparing) | TC-061, TC-062, TC-063 | TC-398, TC-399 | TC-359 | TC-359 | TC-359 |
| Storyboard stage ② (creating) | TC-513 | n/a (same toast rule as TC-513, R-321) | n/a (same toast rule as TC-513, R-321) | n/a (same toast rule as TC-513, R-321) | n/a (same toast rule as TC-513, R-321) |
| Chat storyboard update, stage ① | TC-294 | n/a (same dialog as TC-398) | n/a (same dialog as TC-359) | n/a (same dialog as TC-359) | n/a (same dialog as TC-359) |
| Character update generating | TC-351 | n/a (same short-job dialog as TC-431; Q-A3) | n/a (same short-job dialog; Q-A3) | n/a (same short-job dialog; Q-A3) | n/a (same short-job dialog; Q-A3) |
| Video stage ① (preparing) | TC-515 | TC-516 | TC-516 | TC-516 | TC-516 |
| Video stage ② (making) | TC-082, TC-083 | TC-400 | TC-361 | TC-361 | TC-361 |

### Error classes
Each job's failure by class (coverage pass 2, REQ-030): card copy, ⓘ, dialog and refund.

| Job | 4xxx | 5xxx | 6xxx |
|---|---|---|---|
| Outline | TC-031 | TC-030 | n/a (spec silent) |
| Characters (Generate with AI) | TC-042 | TC-043 | n/a (spec silent) |
| Create my character | n/a (spec silent) | TC-137 | n/a (spec silent) |
| Storyboard image | TC-067 | TC-068 | n/a (spec silent) |
| Storyboard Preview | n/a (TTS / STT failures instead: TC-078, TC-299) | n/a (TTS / STT failures instead: TC-078, TC-299) | n/a (spec silent) |
| Scene video | TC-362 | TC-363 | TC-095 |
| Whole video | n/a (spec silent) | TC-094 | TC-095 |

## Added 2026-10-22 (2) — spec agent v1 cases derived from the spec (REQ-031)
The spec agent v1 cross-check (`spec-agent-v1-gaps.json` in this draft) found six cases from the spec files that the table
did not have; the earlier comparison had left them out as low value. Per the manager (REQ-031) they are rows now.
TC-364 and TC-365 check R-086 / R-087 through the app log, TC-367 and TC-368 give R-142 a row per tier.
- R-265 [PM:pm-main-flow (Make your character, note beside the reference photo: 「只送 crop 後的圖」); Req: REQ-031] Only the cropped reference image is sent for character generation: what the Crop step cut away is not part of the image the character is generated from.
- R-266 [MX ① Free chat times, PDRM MX.pdf version A (Firebase); Req: REQ-031] Each tier's daily chat allowance comes from Firebase Remote Config: when the configured allowance changes, the limit dialog appears on the send after the new allowance.

## Added 2026-10-22 (3) — annotation trace and passes 9 and 10 (REQ-032)
The spec agent v2's own analysis must find every rule in the spec files (REQ-032). Every annotation block of the current
boards is traced (`annotation-trace.json`, 475 blocks); the blocks no requirement fully stated gave R-267 – R-305.
R-048, R-089, R-103, R-165 and R-173 still held replaced rules and are changed above.
- R-267 [DS:ds-characters; Req: REQ-032] In Choose Character a cast slot with no look yet shows the default placeholder image.
- R-268 [DS:ds-characters; Req: REQ-032] 「AI Suggestion」 fills the description and settings for the cast character being created (the {name} in 「Tell us what {name} looks like」), not a generic character.
- R-269 [DS:ds-characters; Req: REQ-032] After 「Save to library」 the character is applied to the slot at once, and its library thumbnail carries a 「Mine」 tag at the lower left (the PM mockups show 「My character」; Design wins).
- R-270 [DS:ds-characters; Req: REQ-032] Tapping the description text itself, not only the expand icon, opens the full-screen description editor.
- R-271 [DS:ds-characters; Req: REQ-032] After 「Got it」 on a character failure, Choose Character opens with the failed character's slot selected; characters that succeeded are applied.
- R-272 [DS:ds-characters; Req: REQ-032] Dragging an Age slider handle in the Filter panel shows its current value above the handle.
- R-273 [DS:ds-home-custom-chat; Req: REQ-032] With the keyboard open, the input box of a new chat and of a chat with content grows with the text up to its maximum height; longer text scrolls inside the box.
- R-274 [DS:ds-main-flow; Req: REQ-032] Scrolling up to earlier messages shows the ↓ button at the bottom right of the chat.
- R-275 [DS:ds-video 「點擊 Preview 暫停」; Req: REQ-032] In the scene-video player, tapping the playing video pauses it and shows the play button over the frame.
- R-276 [DS:ds-video; Req: REQ-032] When the drama has failed scenes, the chat's 「Here's your drama.」 video card hides its download icon.
- R-277 [MX:mx-a-left ① version A; Req: REQ-032] A Pro user's 31st send of the day shows the 「Daily Free Chat Limit Reached」 dialog (the Pro mockup titles it 「Free Chat Limit Reached」), whose 「Upgrade to Premium」 opens the subscription page; 「Today's AI Chats Are Used Up」 is for Pro+ only (R-103). — NOT TESTABLE: Android has no Pro (30-chat) tier; its Free dialog is R-102 and its paid dialog R-103 (Q-A2)
- R-278 [PM:pm-1002-update; Req: REQ-032] When some scenes fail, the chat's failure message is red text with an 「Edit」 button that opens Full Edit on the first failed scene.
- R-279 [PM:pm-1002-update; Req: REQ-032] Tapping 「Generate」 on an action card removes the card without adding a user bubble; the reply appears with a skeleton and the credit pill updates once the credits are charged. — Changed 2026-10-27: PM 10/22 §13.24: the credits are charged only when stage ② starts (R-320).
- R-280 [PM:pm-1002-update (frame marked 新增); Req: REQ-032] While a scene image regenerates in scene detail, X asks 「Stop and lose your credits?」/「This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded.」 with Leave anyway / Keep Generating.
- R-281 [PM:pm-1002-update; Req: REQ-032] While the video regenerates, tapping its download icon shows the toast 「Your video is still updating. Try again when it's done.」
- R-282 [PM:pm-1002-update; Req: REQ-032] The Storyboard Preview arrives together with the storyboard; it has no generating state of its own.
- R-283 [PM:pm-1002-update; Req: REQ-032] While a video regenerates, the preview stays and the line under its card reads 「Updating 1 scene... Your video will refresh when it's done.」 (the number of scenes being updated).
- R-284 [PM:pm-error-handling; Req: REQ-032] 5xxx scene-image and scene-video failure cards show the refund text and an 「Edit」 button.
- R-285 [PM:pm-error-handling, pm-1002-update; Req: REQ-032] 3 hours after a 6xxx upload failure the card reads 「We couldn't finish this video. Your credits have been refunded. Edit the description and try again.」 with 「Edit」, and Credit Details shows the credits returned.
- R-286 [PM:pm-update-5, pm-error-handling; Req: REQ-032] A failure shown in a 9:16 preview (a scene image in scene detail, a scene video in Full Edit) stays inside the frame: icon, title, description and button stacked and centred, text wrapped to the frame width with 12 px side margins.
- R-287 [PM:pm-main-flow; Req: REQ-032] The two inspiration chips are the first two strings of the 10-string pool; 「Surprise me」 picks only from the other strings.
- R-288 [PM:pm-main-flow; Req: REQ-032] Back before an outline starts (empty input, an idea typed but not sent, or the format card shown) returns to the AI Mini Drama landing page and saves nothing to History.
- R-289 [PM:pm-main-flow 「img: poster 劇照」; Req: REQ-032] Each landing-page template thumbnail is the template's poster still.
- R-290 [PM:pm-main-flow; Req: REQ-032] On the video result page, tapping a scene thumbnail moves the player to that scene.
- R-291 [PM:pm-main-flow; Req: REQ-032] While Make your character is generating, tapping the dark area outside the sheet asks 「Stop and lose your credits?」, as X does.
- R-292 [PM:pm-main-flow; Req: REQ-032] The reference-photo checks (no person, several people, public figure) run when Generate is tapped, not when the photo is added.
- R-293 [PM:pm-update-11 §13.23 (10/21); Req: REQ-032] 「Discard this character?」 reads 「It won't be saved, and the credits you spent won't be refunded.」 with 「Keep」 and a red 「Discard」.
- R-294 [PM:pm-update-3; Req: REQ-032] After 「Couldn't create some images」 is closed, 「{n} characters aren't set yet」 lists the failed characters marked 「!」; tapping one opens Character Library on it to regenerate or pick a look, and the story cannot continue until every character is set.
- R-295 [PM:pm-update-3; Req: REQ-032] While a chat storyboard-image update runs, only the changed scenes and the Storyboard Preview show skeletons; the other scenes show normally.
- R-296 [PM:pm-update-4; Req: REQ-032] Swiping the app away while the outline is still generating saves nothing: no History entry for that chat.
- R-297 [PM:pm-update-5 (10/6); Req: REQ-032] Sending a chat message with no network shows the toast 「You're offline. Check your connection and try again.」 instead of an AI message; the message does not go out and nothing is charged.
- R-298 [PM:pm-update-5 #4 (10/8); Req: REQ-032] When a 6xxx auto-retry succeeds and every scene is done, the done toast and push come once at that point.
- R-299 [PM:pm-update-6 (10/14); Req: REQ-032] In scene detail the Location thumbnail shows a skeleton while generating, the location image on success (before the main image finishes) and a pink icon with 「Location • Failed」 on failure; the main image keeps its width.
- R-300 [PM:pm-update-6 (10/14); Req: REQ-032] When the location and the main image both fail, the main image shows its error card and the Location thumbnail its failure icon; Edit regenerates both and charges 2 images.
- R-301 [PM:pm-update-7 (10/16); Req: REQ-032] When Iris asks which character to change, the user can type the answer instead of tapping a chip; the new Story Outline & Characters card updates the outline text as well as the images.
- R-302 [PM:pm-update-8 (10/16); Req: REQ-032] The video model control is titled 「Model • Seedance」 and Best carries no 「NEW」 tag.
- R-303 [PM:pm-update-9 (10/16); Req: REQ-032] Send Feedback fills the e-mail only for a signed-in user, and the task ID is sent with the report without showing on the form.
- R-304 [PM:pm-update-9 (10/16); Req: REQ-032] 「Send Feedback」 is the blue primary button beside 「Close」 in the timeout dialog.
- R-305 [PM:pm-update-9 (10/16); Req: REQ-032] When Finish your characters completes it shows 「Your characters are ready」/「Tap Confirm to continue.」 instead of 「0 characters still need a look」.

### Hidden clauses
Coverage pass 9: a clause the screen does not show, how a tester observes it, and the rows that do.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-320 | charged only when stage ② starts | the credit pill and Credit Details before and after 「Creating your storyboard…」 / 「Making your video…」; logcat CreditSystemManager | TC-377, TC-405 |
| R-319 | an interrupted stage ① costs nothing extra | Credit Details: one charge per job after the restart | TC-063, TC-399, TC-515 |
| R-018 | after the first idea is sent (visible) | screen | TC-020 |
| R-028 | nothing is sent and nothing is charged while offline | log (no request); Credit Details (no charge) | TC-032, TC-387 |
| R-040 | 「Upload 1 reference photo」 (a visible control) | screen | TC-047 |
| R-050 | the price is images (2 credits each) plus TTS | Credit Details rows: Text to Image, Text to Speech | TC-060 |
| R-063 | regenerating images also regenerates the TTS | log: a new TextToSpeech call | TC-074 |
| R-067 | a TTS failure and its refund | screen; Credit Details refund row | TC-078 |
| R-084 | after 3 h the credits are refunded | the card 3 hours later; Credit Details refund row | TC-095, TC-379 |
| R-086 | STT is not run with 「No captions」 | log: no speech-to-text call | TC-364 |
| R-087 | the retry reruns only the failed segments | log: STT calls before and after the retry | TC-365 |
| R-142 | the allowance is remote-configured | RD changes Firebase Remote Config | TC-369, TC-393 |
| R-145 | the chat count is kept on the device | reinstall | TC-224 |
| R-163 | an STT failure (copy) | screen | TC-299 |
| R-164 | nothing is sent or charged while offline | log (no request); Credit Details (no charge) | TC-300 |
| R-265 | only the cropped image is sent | the reference image a log pull brings back | TC-366 |
| R-266 | the allowance comes from Firebase Remote Config | RD changes Remote Config | TC-369, TC-393 |
| R-285 | the 6xxx upload failure is refunded after 3 h | the card 3 hours later; Credit Details refund row | TC-379 |
| R-303 | the task ID is sent with the report | the form shows no task ID (not submitted); the sent report needs RD | TC-336 |

### Variants
Coverage pass 10: one line per variant the spec names.

| Requirement | Variant | Rows |
|---|---|---|
| R-102 | Free | TC-117 |
| R-102 | Pro (R-103 dialog instead) | TC-118 |
| R-103 | Pro | TC-118 |
| R-103 | Pro+ (the iOS name; Android Premium per MX) | TC-118 |
| R-103 | Pro (30, iOS only) | n/a (no such tier on Android; Q-A2) |
| R-103 | Free (R-102 dialog) | TC-117 |
| R-142 | Free | TC-215, TC-218 |
| R-142 | Pro | TC-217, TC-368 |
| R-142 | Pro (30, iOS only) | n/a (no such tier on Android; Q-A2) |
| R-266 | Free | TC-369 |
| R-266 | Pro | TC-393 |
| R-266 | Pro (30, iOS only) | n/a (no such tier on Android; Q-A2) |
| R-068 | Best | TC-079 |
| R-068 | Standard | TC-347 |
| R-068 | Fast | TC-347 |
| R-149 | ENU | TC-275 |
| R-149 | CHT | TC-276 |
| R-149 | JPN | TC-277 |
| R-253 | Best | TC-079 |
| R-253 | Standard | TC-347 |
| R-253 | Fast | TC-347 |

## Added 2026-10-27 — Android (REQ-042, REQ-022)
The Android differences the spec states, found by reading every board note for 「Android」, 「system back」 and the
platform toasts, plus the user's Android problem report (REQ-022) as regression leads.
- R-306 [DS:figma 1016_Chat navigation 4858:34930; PM:pm-0930-updates] Android's system back is the same exit as the chat's ← in every stage: before an outline exists it returns to the landing page saving nothing (R-288), while the outline generates it asks 「Leave this chat?」 (R-022), and once saved it leaves with no dialog (R-025).
- R-307 [PM:pm-0930-updates] System back during a short generation (storyboard, character, chat update) asks 「Stop and lose your credits?」/「This is still generating. If you leave now, it'll stop and the credits you've spent won't be refunded.」 with Leave anyway / Keep Generating, as Back does (R-051). — Changed 2026-10-27: for the storyboard part, PM 10/22 §13.24 applies (R-318, R-321); characters keep this dialog.
- R-308 [PM:pm-0930-updates, pm-main-flow (10/13)] System back during video generation shows the toast 「We'll keep making your video. Find it in History.」 with no stop dialog, and the video keeps generating (R-071).
- R-309 [Req: REQ-022] The Android problem report (PowerDirector 16.8.0, Redmi Note 8 Pro, Android 11) is rechecked as regression leads through the rows listed under "Request ledger coverage"; each lead is judged against the spec, not the report.
- R-311 [PM:pm-main-flow (video settings status); DS:ds-video] While the video generates the chat shows 「I'll create a video - give me a moment...」 and an in-progress state until 「Here's your drama.」 with the video card replaces it. Missed by the iOS analysis (coverage pass 2, the video job's start/loading cell; pass sharpened 2026-10-27). Changed 2026-10-27: PM 10/22 §13.24 adds the stage cards (R-316, R-320).
- R-312 [Build: TR261021-0082 RD Note (16.8.0.2610212)] AI Mini Drama after the 2610171 tag: character setup, stop/retry, outline and chat, History and clip previews; create, reopen, continue and delete dramas. Walked by: TC-033, TC-334, TC-063, TC-023, TC-104, TC-404, TC-143.
- R-313 [Build: TR261021-0082 RD Note (16.8.0.2610212)] The French and Japanese AI Mini Drama UI are fully translated (Japanese: TC-277).
- R-314 [Build: TR261021-0082 RD Note (16.8.0.2610212)] Seedance 2.5 is supported (Best). Walked by: TC-079.

### Open questions (Android)
- Q-A1 Android back on the Make your character sheet while it generates: the spec names Android back only for the
  generated result (PM 10/21 §13.23: like X). Does it act like X / Cancel there (「Stop and lose your credits?」)?
- Q-A2 Android tiers: MX version A gives the 100-chat dialog to 「Pro+ (and Android Premium)」 and names no 30-chat tier
  for Android. Is there a Pro (30) tier on Android? (Rows follow the tiers the app's debug tier switch offers.)

## Added 2026-10-27 (2) — PM 10/22 boards found in Figma (REQ-046)
Reading the spec, step 8 (Figma frames newer than the PDF) found two PM boards dated 10/22 that the PM PDF of this set
(20261021) lacks: 「10/22 update：Storyboard／Video 分兩段，有 Generate 的都不提供暫停」 (§13.24, node 4422:2) and 「10/22
update：Export Full Video 匯出中各元件狀態」 (node 4418:2). Newer than PM 10/21, so they govern (pass 7); RD still has to
confirm the charge moment, the automatic restart of stage ① and background completion (PM Open questions #20).
- R-315 [PM:figma 10/22 §13.24 4422:2; Req: REQ-046] After a Generate (Create storyboard, Generate Video, a storyboard update in chat, a video regeneration) the chat has no pause or stop: the input bar shows no ■ stop, only the mic.
- R-316 [PM:figma 10/22 §13.24 4422:2] Video stage ①: after 「I'll create a video - give me a moment...」 the video settings card turns in place into the skeleton card 「Advancing the mini drama production.」; nothing is charged yet.
- R-317 [PM:figma 10/22 §13.24 4422:2] Storyboard stage ①: after 「I'll create a storyboard - give me a moment...」 the skeleton card 「Preparing your scenes…」 shows; nothing is charged yet.
- R-318 [PM:figma 10/22 §13.24 4422:2] In stage ① every exit (←, the credit pill, New chat, History, system back) asks 「Leave while we're preparing?」 with the video body 「Your video will start soon. If you leave now, we'll have to prepare it again when you come back.」 or the storyboard body 「Your storyboard will start soon. If you leave now, we'll have to prepare it again when you come back.」 and 「Leave anyway」 (red) / 「Stay」.
- R-319 [PM:figma 10/22 §13.24 4422:2] After Leave anyway, a swiped-away app or backgrounding in stage ①, returning to the chat restarts stage ① by itself: no second Generate tap and no extra charge.
- R-320 [PM:figma 10/22 §13.24 4422:2] Stage ② starts when the job is sent out and is charged only then; its card reads 「Making your video…」 / 「Creating your storyboard…」.
- R-321 [PM:figma 10/22 §13.24 4422:2] Leaving in stage ② shows no dialog, only the toast (storyboard: 「We'll keep making your storyboard. Find it in History.」; video: R-071); the job finishes even if the app is swiped away, and the result is there on return.
- R-322 [PM:figma 10/22 §13.24 4422:2] The storyboard's 「Stop and lose your credits?」 dialog is void (storyboard and storyboard update in chat); character generation keeps its dialog. Walked by: TC-061, TC-398.
- R-323 [PM:figma 10/22 export 4418:2] During Export Full Video, ← and Android system back stay enabled: leaving keeps the export running in the background and 「Saved to Gallery.」 shows on whatever page the user is on.
- R-324 [PM:figma 10/22 export 4418:2] While exporting: a spinner in the middle of the preview, play button hidden and the video paused; Full Edit, Export Full Video (label unchanged) and the preview's download icon disabled at 40% opacity; scene thumbnails stay tappable and only switch the preview; everything is restored when the export ends.
- R-325 [PM:figma 10/22 export 4418:2] A failed export shows the toast 「Couldn't save your video. Try again.」, restores everything and lets the user tap Export Full Video again.

### Open questions (2026-10-27)
- Q-A3 PM 10/22 §13.24 lists the two-stage jobs (storyboard, video, storyboard update in chat, video regeneration) and
  keeps the dialog for character generation; is the character update in chat (Update characters • Generate) a
  two-stage job too? TC-351 keeps 「Stop and lose your credits?」 until PM says.

## Added 2026-10-28 — Figma inventory (REQ-038 / REQ-039)
The Figma inventory (`extracted/inventory.json`) found 12 flow arrows the 10/19 import did not hold: three on the Storyboard
board's Error frames and nine on the Figma-only 「1016_Chat navigation」 board (4858:34930). On 1016 the four 「Leave anyway」
arrows start at the same button; the exit that opened the dialog decides the landing page. Dialog copy and when it shows follow
PM 10/21 (REQ-029, R-261 – R-264); Android's system back is the same exit as ← (R-306). Mirrors the iOS draft 20261028-121259
(iOS R-306 – R-331 = Android R-326 – R-351).

### Flow arrows with new rows
- R-326 [DS: flow arrow 4299-168964 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4299-168964] Scene image regenerating (生成, skeletons) → regenerated scene detail: when the regeneration finishes, the skeletons in the scene detail are replaced by the new Location and scene images side by side; the 「Couldn't create image」 card and 「Edit」 are gone and the title and full script stay.
- R-327 [DS: flow arrow 4877-33081 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33081] Leave dialog opened by History, 「Leave anyway」 → Recent Task: the chat closes and Recent Task (the History list) opens.
- R-328 [DS: flow arrow 4877-33083 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33083] Leave dialog opened by New chat, 「Leave anyway」 → new empty chat: the chat closes and a new empty chat opens (「Hi, I'm your AI Drama Assistant」, 「Surprise me」, idea suggestions, empty composer).
- R-329 [DS: flow arrow 4877-33087 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33087] Leave dialog opened by Back, 「Leave anyway」 → AI Mini Drama home page: the chat closes and the AI Mini Drama home page opens (「Hi, I'm your AI Drama Assistant」, 「Create Your Drama」, 「Start from a template」).

### Flow arrows walked by existing rows
- R-330 [DS: flow arrow 4299-132149 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4299-132149] Failed scene detail, ⓘ on the 「Couldn't create image」 card → 4xx dialog: ⓘ opens 「Couldn't generate this image」 with the refund and terms-of-service text and 「Got it」 (5xx cards have no ⓘ, R-057). Walked by: TC-067.
- R-331 [DS: flow arrow 4299-168955 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4299-168955] Failed scene detail, 「Edit」 on the error card → description editor: the full description becomes editable with the keyboard up, a x/1000 counter, a trash icon and 「Done」. Walked by: TC-070.
- R-332 [DS: flow arrow 4877-33073 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33073] Chat, Back → leave dialog: while the outline generates, Back opens 「Leave this chat?」 with 「Leave anyway」 / 「Stay」 (PM 10/21 stage rules, R-261 – R-264). Android's system back opens the same dialog (R-306; TC-395). Walked by: TC-025.
- R-333 [DS: flow arrow 4877-33075 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33075] Chat, credit pill → leave dialog: while the outline generates, the credit pill opens the same 「Leave this chat?」 dialog as Back. Walked by: TC-357.
- R-334 [DS: flow arrow 4877-33077 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33077] Chat, New chat → leave dialog: while the outline generates, New chat opens the same 「Leave this chat?」 dialog as Back. Walked by: TC-357.
- R-335 [DS: flow arrow 4877-33079 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33079] Chat, History → leave dialog: while the outline generates, History opens the same 「Leave this chat?」 dialog as Back. Walked by: TC-026.
- R-336 [DS: flow arrow 4877-33085 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33085] Leave dialog opened by the credit pill, 「Leave anyway」 → My Credits: the chat closes and My Credits opens. The same 「Leave anyway」 opened by system back lands on the AI Mini Drama home page (R-306, TC-396). Walked by: TC-358.
- R-337 [DS: flow arrow 4877-33089 https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4877-33089] Leave dialog, 「Stay」 → chat: the dialog closes and the chat stays at the same stage; the outline still arrives. Walked by: TC-027, TC-357.

### Controls (REQ-039)
Controls the Design draws that no existing rule described; each is pressed by the row named in `control-trace.json`. Since
REQ-050 the Design's iPhone frames count for Android too (`scripts/inventory.ts`), so the trace lists every control group of
the shared screens: the same 146 groups as iOS, each pressed by the Android row that does the iOS press, or n/a.

- R-338 [DS: control K-20ac46 main flow · Storyboard & Preview / Chat (any stage)] 「More ideas +」: the chip above the composer offers more story ideas when tapped (the Design draws the chip on every chat stage but no result frame; Q-19).
- R-339 [DS: control K-55f3b5 / K-940021 / K-cf0dd5 Template Detail · AI Mini Drama] Template video ▶ and volume icon: ▶ over the paused template video resumes playback (Default_playing & volume on); the volume icon at the video's bottom right switches the sound off and on and shows the current state (ic_volume / ic_volume_off).
- R-340 [DS: control K-71866f MX · AI Mini Drama_characters] 「Continue Tomorrow」: closes the 「Today's AI Chats Are Used Up」 dialog and returns to the chat without sending the message (the dialog's only action; MX ① version A: closing the limit dialog returns to the chat).
- R-341 [DS: control K-938d8f / K-b32fbc / K-d1e307 1016_Chat navigation · Credit page_free] My Credits (the credit-pill exit's landing page, R-336): 「Buy More」 opens the credit purchase page; 「Claim」 claims the complimentary daily credits (「Claim once every 24 hours」) and adds them to the balance; 「Subscribe Now」 on the 「Join the Pro+」 card opens the subscription page (Android names the paid tier as MX version A does, R-103). Pages opened from My Credits are left with ← or Android system back.
- R-342 [DS: control K-ab333a / C-8157ce Choose Character · credit; MX · storyboard / AI Mini Drama_template] 「Top up your credits」: tapping a credit pack (50 … 2000) selects it for 「Buy Credit」, one pack at a time; 「Terms of Use」 and 「Privacy Policy」 under the button open those pages.
- R-343 [DS: control K-6b314e / K-d301d1 / K-68cdee / K-cbd30c Choose Character · Character Library (Age keypad)] The Age keypad has an input bar (placeholder 「1-100」) and a ✓ that closes the keypad and fills Age with the typed number; tapping a filled Age field (e.g. 「24」) reopens the keypad to change it. Android: when the app shows the system number keyboard instead of the Design's keypad bar, its Done key confirms (recorded on TC-127).
- R-344 [DS: control K-3276bb / C-8cec01 Choose Character · Character Library (filtered)] With filters applied the filter icon shows a check mark (ic_filter_check) and still opens the Filter panel; each applied-filter chip (「Female ×」, 「Asian ×」, 「Age: 0-28 ×」) removes that filter when its × is tapped (R-031).
- R-345 [DS: control K-32eae1 / K-ea3e9d / K-5554e3 / K-910afd Choose Character · Character Library (enlarged preview)] The enlarged character preview has ⓧ at its top right, which closes it back to the library, and ⋯, which opens 「Download」 (saves the character image to the phone's Gallery), 「Report」 (opens the report flow) and, for the user's own character, 「Delete」 (R-049). Android system back leaves the report flow back to the preview.
- R-346 [DS: control K-f2a9d2 Choose Character · AI Mini Drama_template; 1005_Chat · Chat_charge failed] The ⟳ switch icon on a character in the Characters Result card opens the character picker (Design title 「Choose Character」 / 「Choose for {name}」) on that character (R-038: 「tap the switch icon on a character to change its look」).
- R-347 [DS: control C-88ef55 / K-327b3e / K-37e272 / K-aa0c0b / C-14cbaa Choose Character · Add Media] Select Media (reference photo): 「Photo」 is the media type; 「Recents ▾」 opens the album list; the source tabs (getty images | iStock, GIPHY, …) switch to that stock source; the enlarge icon on a photo opens a full-size preview; the sliders icon beside 「Photo」 opens the picker's options; the camera icon opens the camera. The Design draws these controls with no result frame or arrow. On Android the same controls of PowerDirector's media picker are pressed; system back closes a preview opened from it.
- R-348 [DS: control K-1ff415 / K-af4631 Storyboard · preview] The full-screen Storyboard Preview player has X, ⏸ (pauses the slideshow; ▶ resumes it), a scrubber and the time 「00:40/01:30」; dragging the scrubber jumps to that point. On Android, system back closes the player like X.
- R-349 [DS: control K-a28dca Storyboard · AI Mini Drama_storyboard] The main scene image in the scene detail has no tap action in the Design (no arrow, no enlarged frame); like the Location thumbnail (R-055), a tap leaves the scene detail as it is.
- R-350 [DS: control K-1ed4be Recent Task · Recent Task; 1016_Chat navigation · ④ History → Recent Task] 「New Chat」 at the bottom right of Recent Task (History) opens a new empty chat.
- R-351 [DS: control K-30a28e main flow · composer (every chat stage)] The mic in the composer (R-011) starts voice input, a dictation into the input; stopping it without speaking adds no text; on first use Android asks for microphone access.

Not in scope (control trace n/a): the Launcher's other controls on 「Launcher_2026_08」 (menu, 「Try Pro+ 7 days for free」, notifications, 「New Project」, 「Video Edit by Chat」, 「Video Enhance」, 「Image to Video」, 「Character Motion Swap」, 「Cinematic Reel Creator」, 「Text to Video」, 「Auto Edit」, 「Auto Captions」, 「Photo Enhance」 and the 「What's Trending」 covers) open other PowerDirector features; the Design draws the Launcher only as AI Mini Drama's entry, which R-001, R-002, R-190 and R-191 test.

### Open questions (2026-10-28)
- Q-A4 The Design draws Android frames only for the AI Mini Drama home page and Template Detail (Google Pixel 2), so the
  inventory gave Android 21 control groups against 146 for iOS. Should the iOS phone frames count for Android too? —
  Answered 2026-10-28 (REQ-050): yes. `scripts/inventory.ts` counts an iPhone frame for Android unless
  `inventory-overrides.json` keeps the screen to iOS (`ios_only_screens`: none needed, no screen of this set is
  Apple-only); `control-trace.json` now traces all 146 groups with Android rows.

## Added 2026-10-28 (2) — Android system Back on every screen (REQ-051)
Coverage pass 8, 「Android system Back」: system Back is an exit of every page, sheet, dialog, popup, picker, editor and
full-screen viewer the feature opens, not only of the chat. The spec states it for the chat (R-306 – R-308, R-318, R-321;
Exit × stage), the generated character (R-248) and the export (R-323); everywhere else system Back does what the screen's
own way out does (R-352 – R-355), and where the spec gives none the row records what it does (R-356).

- R-352 [Req: REQ-051; DS:figma 1016_Chat navigation 4858:34930; PM:figma 10/22 export 4418:2] On Android, system Back on an AI Mini Drama page or full-screen viewer does what the page's own back control (← / ‹ / X) does: the landing page returns to the Launcher; the All-categories page and Template detail return to the page they were opened from (the template video stops); the scene detail, the Storyboard Preview player, the video result page, the Fix scenes view and Full Edit close back to the chat or result page; History, My Credits and the pages opened from them go back one page; the feedback, purchase and subscription pages close without sending, buying or subscribing. The chat itself follows R-306 – R-308, R-318 and R-321 (Exit × stage).
- R-353 [Req: REQ-051; PM:pm-update-11 §13.23 (Android back on the character result)] On Android, system Back on a sheet, picker or editor does what its X / Cancel / ‹ / collapse does: where X asks first (Choose Character with an unsaved pick, Make your character with input or generating, Finish your characters generating, the generated character, a scene image regenerating) it opens the same dialog; otherwise it closes the sheet (Choose Character, the Filter panel, Finish your characters, the empty Make your character, Select Media, Crop, the enlarged character preview, the credit panel) without applying anything, and a full-screen description editor closes like its collapse icon, keeping the text. A layer opened inside a sheet (album list, photo preview, picker options, camera, report flow, menu) closes alone.
- R-354 [Req: REQ-051] On Android, while the keyboard or the Age keypad is open, the first system Back closes only the keyboard or keypad: the text stays and the screen stays open (chat composer, character description, full-screen editors, scene and scene-video descriptions, Rename).
- R-355 [Req: REQ-051] On Android, system Back on a dialog, menu or popup closes it like its non-destructive answer, never the destructive one: 「Leave this chat?」 and 「Leave while we're preparing?」 → Stay; 「Stop and lose your credits?」 → Keep Generating; 「Leave without finishing?」 → Keep choosing; 「Discard this character?」 → Keep editing / Keep; delete dialogs → Cancel; failure and ⓘ dialogs → Got it; the timeout dialog → Close; the chat limit dialogs → X / Continue Tomorrow; Manage mode → Cancel; the ⋮ / ⋯ menus close without choosing. The spec states no Back rule for dialogs (Q-A5).
- R-356 [Req: REQ-051] Where the spec draws no close control and no Back rule (the History ⓘ bubble, the Finish your characters ⓘ tip, a typed but unconfirmed Age, the notification pre-prompt, the export sheet and done page the Android build shows), the row records what system Back does; it must not lose saved work or start a charge, a purchase or a permission request (Q-A6).

### System back
One line per screen (`inventory.json` screens and panels, plus the pages the PM spec names). Rows = the rows that press
system Back there; n/a with the reason.

| Screen | Own way out (spec) | System back must | Rows |
|---|---|---|---|
| Launcher (PowerDirector Home) | — | — | n/a (PowerDirector's Launcher, only the entry to the feature (R-001); not an AI Mini Drama screen) |
| AI Mini Drama landing page | header ← (R-003) | like ←: back to the Launcher | TC-001 |
| All-categories page (More) | header back | like back: the landing page | TC-006 |
| Template detail | header back | like back; the template video stops | TC-007 |
| Chat, every stage (empty, format card, outline generating / failed / saved, storyboard and video stages ① / ②) | ←, History, New chat, credit pill (Design 1016) | as ← in that stage (R-306 – R-308, R-318, R-321); Exit × stage, System back column | TC-394, TC-395, TC-396, TC-452, TC-511, TC-397, TC-398, TC-399, TC-516, TC-400 |
| Chat composer, keyboard open | tap outside | closes only the keyboard; the text and the chat stay (R-354) | TC-018 |
| 「Leave this chat?」 | Stay / Leave anyway | like Stay | TC-395 |
| 「Leave while we're preparing?」 (storyboard and video bodies) | Stay / Leave anyway | like Stay | TC-398, TC-516 |
| 「Stop and lose your credits?」 (Make your character, Finish your characters, scene image regenerating) | Keep Generating / Leave anyway | like Keep Generating | TC-431, TC-403, TC-378 |
| Choose Character (cast picker, Character Library), an unsaved pick | X → 「Leave without finishing?」 (TC-037) | the same dialog | TC-526 |
| Choose Character, nothing changed | X | like X: back to the chat | TC-526 |
| 「Leave without finishing?」 | Keep choosing / Leave | like Keep choosing | TC-526 |
| Filter panel | X / ✓ | like X: choices not applied with ✓ are dropped | TC-526 |
| Character slot hint 「Tap to choose a look for {name}」 | tap a slot, or 5 s (R-030) | — | n/a (a coach mark shown once per user, on first use (R-252); TC-034 / TC-035 spend that one showing; system Back acts on Choose Character beneath) |
| Finish your characters (「{n} characters aren't set yet」) | X | like X: back to Choose Character | TC-039 |
| Finish your characters ⓘ tip | none drawn | record (R-356, Q-A6); expected to close only the tip | TC-039 |
| Finish your characters, generating | X / Cancel → 「Stop and lose your credits?」 | the same dialog | TC-403 |
| Finish your characters, done (「Your characters are ready」) | X (R-106) / Confirm | like X: the looks are not applied | TC-527 |
| Timeout dialog 「We couldn't create your character」 | Close / Send Feedback | like Close | TC-335 |
| Timeout dialog 「We couldn't create your characters」 | Close / Send Feedback | like Close | n/a (the same timeout dialog as TC-335 in its plural copy; both show only after a 5-minute generation, which no Android switch forces) |
| Send Feedback form (timeout dialogs) | its back | leave without sending | TC-336 |
| Make your character, empty | X closes directly (R-047) | like X | TC-056 |
| Make your character with input | X → 「Discard this character?」 (Keep editing / Discard) | the same dialog | TC-402 |
| 「Discard this character?」 (input entered) | Keep editing / Discard | like Keep editing | TC-402 |
| Make your character, keyboard open on the description | Done, tap outside | closes only the keyboard | TC-287 |
| Full-screen description editor | collapse / Done | keyboard first, then like collapse (text kept) | TC-528 |
| Age keypad | ✓ | closes only the keypad; whether the typed value stays is recorded (Q-A6) | TC-127 |
| Make your character, generating | X / Cancel / outside tap → 「Stop and lose your credits?」 | the same dialog | TC-431 |
| Generated character | X / swipe down → 「Discard this character?」 (R-248 names Android back) | the same dialog | TC-401 |
| 「Discard this character?」 (generated) | Keep / Discard | like Keep | TC-401 |
| Select Media (reference picker) | ‹ | like ‹: no reference added | TC-128 |
| Select Media layers: album list, photo preview, picker options, camera | their own close | closes only that layer | TC-525 |
| Media-permission notice (Android) | OK, top-left arrow | back to Create my character | TC-412 |
| Android system permission dialogs (photos, microphone, notifications) | Allow / Don't allow | — | n/a (Android's own dialog, not drawn by the spec; its Back is the system's) |
| Crop | X / ✓ | like X: the photo is not applied | TC-529 |
| Enlarged character preview | ⓧ | like ⓧ | TC-135 |
| Preview ⋯ menu | none drawn | closes only the menu | TC-135 |
| Report flow (from the preview) | its back | back to the preview without sending | TC-135 |
| Library character ⋮ menu | none drawn | closes only the menu | TC-059 |
| 「Delete this character?」 | Cancel / Delete | like Cancel | TC-058 |
| Character failure dialogs 「Couldn't create some images」 / 「Couldn't create image」 | Got it / close | like that button | TC-384 |
| 「Top up your credits」 panel | X | like X: nothing bought | TC-225 |
| Terms of Use / Privacy Policy pages | back | back to the panel | TC-225 |
| My Credits, and the credit purchase and subscription pages opened from it | ← | back one page; nothing bought | TC-520 |
| Subscription page from the limit dialog or the charge card | its close | back to the chat without subscribing | TC-215, TC-226 |
| 「Daily Free Chat Limit Reached」 | X / Upgrade to Premium | like X | TC-220 |
| 「Today's AI Chats Are Used Up」 | Continue Tomorrow | like Continue Tomorrow | TC-118 |
| Scene detail | X (R-054) | like X | TC-065 |
| ⓘ dialog 「Couldn't generate this image」 | Got it | like Got it | TC-067 |
| Scene description editor (Edit on a failed scene) | collapse / Done | keyboard first, then like collapse (text kept) | TC-530 |
| Scene detail while an image regenerates | X → 「Stop and lose your credits?」 (R-280) | the same dialog | TC-378 |
| Storyboard Preview player | X | like X | TC-075 |
| Video settings card | none (a card inside the chat) | — | n/a (part of the chat, not a screen of its own; system Back there is the chat's: Exit × stage) |
| Notification pre-prompt | Notify me / Not now | record; must not open the permission dialog (Q-A6) | TC-304 |
| Task-completed toast (Close / View) | Close | — | n/a (a toast over another page, not modal; system Back acts on the page beneath it) |
| Video result page / scene-video player | ‹ (R-077, R-128) | like ‹: back to the chat | TC-506 |
| Video result page while exporting | ← stays enabled (PM 10/22) | leaves; the export goes on | TC-517 |
| Export sheet / done page the Android build shows | none drawn (R-324) | the sheet closes without exporting, the done page goes back; record (Q-A6) | TC-533 |
| Fix scenes view | its back | back to where it was opened | TC-150 |
| Scene-video description editor | collapse / Done | keyboard first, then like collapse (text kept) | TC-531 |
| ⓘ dialog 「Couldn't generate this video」 | Got it | like Got it | TC-362 |
| Full Edit (PowerDirector editor) | ← | leaves Full Edit | TC-088 |
| Full Edit's own export (Produce) | PowerDirector editor | — | n/a (PowerDirector's editor export, outside AI Mini Drama; TC-423 only checks the drama's captions are not Pro-gated) |
| History (Recent Task) | ‹ | like ‹ | TC-327 |
| History ⓘ bubble | none drawn | record (Q-A6); expected to close only the bubble | TC-327 |
| History first-visit hint | outside tap (R-092) | — | n/a (shown once per install; TC-105 spends that one showing on the outside tap) |
| 「Find your video here in History.」 bubble | tap anywhere (R-072) | — | n/a (shown once per install; TC-083 spends that one showing) |
| History ⋮ menu | none drawn | closes only the menu | TC-532 |
| 「Delete this drama?」 | Cancel / Delete | like Cancel | TC-532 |
| Rename dialog | Cancel / OK | keyboard first, then like Cancel (old name kept) | TC-532 |
| Manage mode and 「Delete {n} dramas?」 | Cancel | like Cancel | TC-112 |
| Mine › Credits › Details (opened by the refund rows) | — | — | n/a (PowerDirector's Mine pages, outside AI Mini Drama) |

### Open questions (2026-10-28, system Back)
- Q-A5 The spec states no system Back rule for dialogs, menus and keyboards. The rows expect it to act like the dialog's
  non-destructive answer (Stay, Keep Generating, Keep choosing, Keep editing, Keep, Cancel, Got it, Close, X, Continue
  Tomorrow) and never like the destructive one, and to close the keyboard or keypad before the screen (R-354, R-355).
  Confirm (PM).
- Q-A6 Screens with no drawn close control and no Back rule: the History ⓘ bubble (TC-327), the Finish your characters ⓘ
  tip (TC-039), a typed but unconfirmed Age (TC-127: kept or dropped?), the notification pre-prompt (TC-304: does Back count
  as 「Not now」, never shown again?) and the export sheet / done page the Android build shows although PM 10/22 draws none
  (TC-533). The rows record what system Back does (R-356). What should it do (PM)?


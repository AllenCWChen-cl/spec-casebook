# Audio tools

## KP-086 AI Music Generator on Android up to 17.0.0
- kind: fact · platform: android · use: analysis, run · tags: ai-music, credits, price
- source: AIGC Watermark Android run 2026-11-17-r1-full O-19; AIGC Watermark Android run 2026-11-23-r2-changed TC-063, TC-014; AIGC Watermark Android run 2026-12-01-r5-full (inbox I-045, I-052); AIGC Watermark Android run 2026-12-18-r6-full R6-n (inbox I-365); AIGC Watermark Android run 2026-12-22-r9-full TC-054, TC-063, TC-120; AI Music Generator Android run 2026-12-22-r1-full O-2, O-7 (replaced from 17.1.0) · verified: 17.0.0 build 2612161 (2026-12-22)

Up to 17.0.0 only: 17.1.0 has a new form (KP-311). Android has AIMusicGeneratorV2 (log: Google Lyria 3 Pro): multi-select Genre / Mood / Theme chips with a selected
strip (✕), song length 00:00:11–00:04:50 (00:00:10–00:05:00 on 2612161, price unchanged), 1–6 songs (default 2, 「Generate for ◆ 10」, 5 credits a song); no
description box and no lyrics path, unlike the PM board (「Generate for ◆ 6」). My AI Music has Favorite / Generated
tabs and 「Copy & Generate」. The same page opens from Global › Audio, Global › AI Magic and Audio › Music (from there
‹ / Back first return to the Music library). Opening it from AI Magic creates an editor project 「AI Music Generator <MM-DD>」 behind it.
On 2612161: Genre 36, Mood 26, Theme 24 chips (「Copy & Generate」 replaces the picks); 1 song ◆5, 6 songs ◆30; a 10 s
setting gives 10.9–11.9 s songs, ready within ~20 s. The credit pill opens My Credits; in Audio › Music it is a tab
(Creator Music / Meta / AI Music Generator) and its ‹ returns to that library.

## KP-087 Generated songs are written to Music by themselves
- kind: fact · platform: android · use: run · tags: ai-music, files, save
- source: AIGC Watermark Android run 2026-11-17-r1-full O-19; AIGC Watermark Android run 2026-11-23-r2-changed TC-059, TC-119; AIGC Watermark Android run 2026-12-01-r5-full (inbox I-045); AIGC Watermark Android run 2026-12-18-r6-full O-7, TC-059; AIGC Watermark Android run 2026-12-22-r9-full TC-059, TC-119, TC-343; AI Music Generator Android run 2026-12-22-r1-full O-11, O-25, O-26, TC-126 – TC-128, TC-132, TC-133 / AI Music Generator Android A53 2026-12-24-r2-full O-22, TC-131, TC-133, TC-135, TC-155 · verified: 17.1.0 build 2612211 (2026-12-24)

My AI Music rows offer play, favourite and + (add to timeline), no Download: every finished song is written to
/sdcard/Music/cyberlink/PowerDirector/AI Music Generator/ (same bytes as the app's copy). Older songs from other runs
share the folder; match by time.
On 2612161 each row adds ⋮ (`btn_more`) whose sheet holds only 「Report」 (still no Download); a song whose name exists
is written with a 「 (1)」 suffix.
On 17.1.0 (2612211) the songs are `.mp3` (KP-096) and ⋮ holds 「Share」 / 「Rename」 / 「Delete」, no 「Report」 (drafted ISS-AMG-13).
Renaming a song leaves the file's old name (also in Share and on the timeline, DRA262612P0267). Deleting a song in the app deletes its
file from this folder too: only a copy saved with 「Share」 stays, so pull songs before a delete row.

## KP-088 AI Voice Changer on a Free account
- kind: fact · platform: android · use: analysis, run · tags: voice-changer, tier, credits
- source: AIGC Watermark Android run 2026-11-17-r1-full O-24 · verified: 16.9.0 build 2611161 (2026-11-17)

On Free only the 「Effect」 tab applies: Radio 1 / Radio 2 free, Telephone / Chipmunk Pro. Every Professional /
Mellow / Bright AI voice is Pro (a tap plays a 10 s preview with 「Unlock the 10-second limit now」). An Effect voice
charges nothing.

## KP-096 Songs generated up to 17.0.0 are 96 kHz AAC that some players reject
- kind: quirk · platform: android · use: run, ebug · tags: ai-music, files, player
- source: AIGC Watermark Android run 2026-11-23-r2-changed O-15, TC-119; AIGC Watermark Android run 2026-12-01-r5-full (inbox I-045, SM-A5560); AIGC Watermark Android run 2026-12-18-r6-full O-7, TC-059; AIGC Watermark Android run 2026-12-18-r7-full O-6, TC-059 (inbox I-370); AIGC Watermark Android run 2026-12-22-r9-full TC-059; AI Music Generator Android run 2026-12-22-r1-full O-11 · verified: 17.0.0 build 2612161 (2026-12-22)

From 17.1.0 (2612211) songs are MP3, 44.1 kHz stereo, and this no longer applies. Up to 17.0.0 AI Music Generator songs are AAC at 96 kHz (`.m4a`, encoder Lavf). Samsung's sound player plays them; the phone's
third-party 「File Manager」 (com.alphainventor.filemanager) fails with 「Codec not supported : audio/mp4a-latm」. Play
them in Samsung's player; whether other common players fail is unchecked. Open one by VIEW on its MediaStore URI: Samsung's player is com.samsung.android.app.soundpicker (SoundPlayerActivity).
On the SM-A5560 (2612161) the soundpicker player is absent: VIEW on the MediaStore URI opens Voice Recorder's quick
player (com.sec.android.app.voicenote/.activity.QuickPlayerActivity), which plays the 96 kHz songs. Since Spotify and
YouTube Music are installed there (2026-12-19) a plain VIEW opens the system chooser instead; name the component
(`am start -a android.intent.action.VIEW -n com.sec.android.app.voicenote/.activity.QuickPlayerActivity -d <uri>`).

## KP-097 Adding a song depends on the entry and the remaining project length
- kind: fact · platform: android · use: run · tags: ai-music, editor, audio
- source: AIGC Watermark Android run 2026-11-23-r2-changed O-19, TC-060; AI Music Generator Android run 2026-12-22-r1-full O-35, TC-135, TC-203 / AI Music Generator Android A53 2026-12-24-r2-full O-25, TC-135, TC-203 (I-414) · verified: 17.1.0 build 2612211 (2026-12-24)

Add Music › AI Music Generator › My AI Music › + opens 「Select Range」 (default 00:00–00:10, 「Import Full Song」
unticked); ✓ puts that range on the audio track. Tick 「Import Full Song」 for the whole song.
On 2612211 inside a project, + shows 「Processing audio...please wait.」. In R1 a song longer than the remaining video opened
「Select Range」 starting at 00:00 and limited to the remaining video. In R2 a 01:26 song fit at 00:03 of 01:30 and went straight onto the audio track.
Both inserted at the playhead. From the AI Magic tab, + creates a new 16:9 project 「Project <MM-DD>」 with the whole song at 00:00.

## KP-104 A Pro AI Voice Changer voice makes the project fail to produce
- kind: quirk · platform: android · use: run, ebug · tags: voice-changer, produce, export
- source: AIGC Watermark Android run 2026-11-23-r3-full O-9 (drafted ISS-AWA-18) · verified: 16.9.0 build 2611193 (2026-11-23)
- status: superseded by KP-106

Any Professional AI voice (Jill, Kathleen, Lila, Margaret…) applied from a clip's 「Audio Tools」 shows 「Applied」, but
「Produce」 fails: 「PowerDirector Mobile cannot produce the video. …/VoiceChanger/Cache/<clip>_<n>.m4a is missing.」 The
cache m4a exists after Apply and is gone after the panel's ✓. Effect voices (「Radio 1」) produce normally.

## KP-106 Pro AI Voice Changer voices produce on a stable network
- kind: quirk · platform: android · use: run, ebug · tags: voice-changer, produce, export, network
- source: AIGC Watermark Android recheck 2026-11-24-recheck-awa18 notes.md (inbox I-002, ISS-AWA-18 withdrawn); AIGC Watermark Android run 2026-11-23-r3-full O-9, O-10 · verified: 16.9.0 build 2611193 (2026-11-24)

On a stable Wi-Fi (0% loss) Jill, Kathleen and Margaret applied from a clip's 「Audio Tools」 produced normally, the AI
voice in the output. Apply writes VoiceChanger/Cache/2_<n>.m4a and 3_<n>.m4a; the panel's ✓ removes 2_ and keeps 3_.
The earlier 「…m4a is missing」 Produce failure (KP-104) happened during a Wi-Fi loss (KP-105), with the voice's S3
upload timing out while the UI said 「Applied」: recheck such a failure on a stable network before filing.

## KP-130 Text to Speech entries add a title first
- kind: fact · platform: android · use: analysis, run · tags: text-to-speech, entry-point, editor, credits
- source: AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-016, I-019); AIGC Watermark Android run 2026-12-01-r5-full O-27 (inbox I-050, I-051) · verified: 16.9.0 build 2611301 (2026-12-02)

Global › Audio › Text to Speech, Global › Text › Text to Speech and Editor › AI Magic › Text to Speech first add a
「Tap to Edit」 title at the playhead and open its text editor; ✓ opens 「Select Voice」 (Preset ◆2 per 1,000
characters; Casual Voice is Pro, 「Generate Voice」 with no price). Leaving Select Voice keeps the title. With a title
selected, Text toolbar › Text to Speech opens Select Voice at once with its text. The label reads 「Text to  Speech」. With a title selected, Text toolbar › Text to Speech adds no title: the title gains a TTS mark and is cut to the
voice's length, and the voice goes on audio track 1 at the title's start.

## KP-131 A second voice on the same title
- kind: fact · platform: android · use: analysis, run · tags: text-to-speech, dialog, audio
- source: AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-019) · verified: 16.9.0 build 2611251 (2026-11-26)

When the title already has a voice, Generate asks 「Generate Another Voice? / 2 credits will be used for this
generation.」 with a 「Replace the current voice instead of adding a new one」 tick (button Generate, or Replace when
ticked). Replace moved the voice from audio track 1 to track 2.

## KP-132 AI Voice Changer on a Pro account
- kind: fact · platform: android · use: analysis, run · tags: voice-changer, tier, credits, entry-point
- source: AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-018); AIGC Watermark Android run 2026-12-01-r5-full O-16, O-27 (inbox I-051); AIGC Watermark Android run 2026-12-18-r6-full R6-m TC-316, TC-322 (inbox I-364); AIGC Watermark Android run 2026-12-22-r9-full TC-312, TC-314 · verified: 17.0.0 build 2612161 (2026-12-22)

One panel from Global › Audio, Video / PIP Video › Audio Tools and Audio clip › Audio Tools: tabs Effect / Professional
/ Mellow / Bright / Deep / Other, a Filter sheet (Type, Gender, Age, Reset, Save filter) and trash. No price shown;
Professional voices applied with no charge. The voice replaces the clip's own audio (no new track). From Global › Audio
with nothing selected it takes the main clip under the playhead and leaves it selected. Free: KP-088.
On 2612161 the panel reopens on the tab last used (Professional after a Professional voice), from all three entries;
the session's first open was on Effect. Its trash (`btn_remove_audio`) removes an applied voice (「Voice Changer Off」)
and is greyed with none applied.
A voice applied (「Applied」) but not confirmed with ✓ is discarded when the editor is left with ⌂ while the panel is
open: the reopened project's clip reads 「Voice Changer Off」 (AIGC Watermark Android run 2026-12-18-r7-full O-21, TC-313, inbox I-374).

## KP-133 AI Music Generator's 「Generating...」 popup is invisible to UiAutomator up to 17.0.0
- kind: quirk · platform: android · use: run · tags: ai-music, tools, page-source
- source: AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-023); AIGC Watermark Android run 2026-12-22-r9-full O-51, TC-342; AI Music Generator Android run 2026-12-22-r1-full O-11 (in the page source from 17.1.0) · verified: 17.0.0 build 2612161 (2026-12-22)

From 17.1.0 (2612211) the dialog is in the page source (`btn_go_to_my_ai_music`, `btn_generating_cancel`) and opens 1–2 s after
the press. Up to 17.0.0 the popup is not in the page source (`waitfor` cannot see it; tap 「Go to My AI Music」 by position, about 540,1524 on
the Sony) and can take ~10 s to appear after 「Generate for ◆ N」: never tap Generate twice. The page's credit pill
updates only at the next open.

## KP-214 AI Music Generator on iOS 16.8.6
- kind: fact · platform: ios · use: analysis · tags: ai-music, credits, entry-point
- source: AIGC Watermark iOS run 2026-12-09-r2-full O-14, O-32, TC-054 – TC-058, TC-309 – TC-324 (inbox I-087, I-088, I-089, I-155, I-156, I-158); AIGC Watermark iOS run 2026-12-17-r3-full O-10, O-21, TC-117, TC-118, TC-307 – TC-324 (inbox I-334); AIGC Watermark iOS run 2026-12-21-r5-full TC-014, TC-310 · verified: 16.9.0 build 190163 (2026-12-23)

One Lyria 3 form (description, Vocal with Vocal Gender / Language, Genre / Mood / Theme, up to 10 images, length
default 01:30, min 00:30, songs 1–5 at ◆ 5 each; the length does not change the price and a song can run longer). No
AIGC dialog at 「Generate Song」. The editor opens it from Global › Audio, Global › AI Magic and Audio › Music's tab;
it resets on every opening and takes nothing from the project; its ‹ from the Music tab returns to Music, or to the
editor after a visit to My AI Music. Songs are MP3 in the container (`Library/Application Support/AIMusic/Audio/`), never
in Photos or Files by themselves; My AI Music has no Download (⋮ = Share / Rename / Delete). A failed song shows 「An
Error Has Occurred / The server may be busy, or your photo may not meet our terms…」 even with no photo; +5 refunded.

## KP-216 Text to Speech entries on iOS
- kind: fact · platform: ios · use: analysis · tags: text-to-speech, editor, entry-point
- source: AIGC Watermark iOS run 2026-12-09-r2-full O-28, O-30, TC-271 – TC-281 (inbox I-094, I-141, I-149); AIGC Watermark iOS run 2026-12-21-r5-full O-8, O-19, O-25, TC-064, TC-270 – TC-281 (inbox I-402, I-406) · verified: 16.9.0 build 190163 (2026-12-23)

Global › AI Magic, Text and Audio › Text to Speech first add a 「Tap to Edit」 text (its step has only ✓) and then
open Select Voice; the text is on the timeline as soon as ✓ is pressed, so Select
Voice's ‹ leaves it there, typed or empty (two Undo remove it). The Text clip toolbar's 「Text to Speech」
opens Select Voice with the selected title as the script and leaves nothing on cancel. 2 credits for every 1,000
characters or less.
Generate adds the voice on a new music track from the text's start and makes the text object as long as the voice.
Select Voice sometimes opens with 「Generate voice for ◆ 1」 / 「1 credit = 1,000 characters」 and still charges 2 (2 of 5
openings looked at on 190163; draft ISS-AWA-58, not filed): trust the ledger, not the button.

## KP-296 Talking Avatar's Voice Changer sheet can open empty after a launch
- kind: quirk · platform: android · use: run, ebug · tags: talking-avatar, voice-changer, loading
- source: AIGC Watermark Android run 2026-12-18-r7-full O-16, TC-252 (inbox I-375; eBug draft ISS-AWA-46, ebugs/2026-12-19-r7); AIGC Watermark Android run 2026-12-21-r8-full O-9, TC-252 (not reproduced; inbox I-387) · verified: 17.0.0 build 2612161 (2026-12-19)

From an audio clip (Step 2), Talking Avatar's Voice Changer sheet opened with no tabs, voices or spinner after a launch
until the editor's Audio Tools › AI Voice Changer had loaded its list, or for 15–45 s after a relaunch; logcat shows
only GetVoiceTask 「Voice pagination finished with count: accumulated=183」. R6 on the same build saw it filled at once, and so did R8 (2026-12-22, ~3 h after a launch, AI Voice Changer used
earlier that session): the empty sheet is intermittent.
Drafted as a defect (ISS-AWA-46); a run waits or opens AI Voice Changer first only when the row is not about it.

## KP-311 AI Music Generator on Android from 17.1.0
- kind: fact · platform: android · use: analysis, run · tags: ai-music, credits, price, entry-point, add-media
- source: AI Music Generator Android run 2026-12-22-r1-full O-2, O-7, O-11, TC-001, TC-007, TC-014, TC-029 – TC-031, TC-035, TC-041, TC-046, TC-047, TC-053, TC-056, TC-187, TC-201 – TC-216; replaces KP-086 for 17.1.0 / AI Music Generator Android A53 2026-12-24-r2-full TC-007, TC-029, TC-031, TC-035, TC-053, TC-056, TC-192, TC-206 · verified: 17.1.0 build 2612211 (2026-12-24)

One Lyria 3 form: description (5000 characters; tags are written into it), Vocal (off by default; Female / Male, 19 languages), Genre /
Mood / Theme, up to 10 reference images, length 00:30–03:00 (default 01:30), 1–6 songs (default 2) at 5 credits each whatever the
length (「Generate Song ◆ 10」). It needs a description or tag: images alone leave Generate disabled. Add Media is photos only; its
panel with 「Next」 shows only while a photo is picked, and an eleventh gives 「Only 10 photos can be uploaded at a time」.
「Cancel」 and system Back only hide the 「Generating...」 dialog: the song is made and charged. One −5 ledger line per song, taken at
the press (`genaudio_1_music_google_lyria3pro_none`); ready in 43–81 s; no completion banner or push (KP-114).
Entries: AI Magic tab, editor Audio and AI Magic, the Music library's tab, Search Music's 「Try it」. ‹ returns there, except from the
AI Magic tab, where it lands in an empty editor (ISS-AMG-02); no project is left behind. No entry shows the demo page (ISS-AMG-01).

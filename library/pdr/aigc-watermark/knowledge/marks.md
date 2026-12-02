# Marks, badges and dialogs

## KF-004 The 「AI」 badge on previews is an overlay view
- kind: fact · platform: android · use: analysis, run · tags: badge, preview, player
- source: AIGC Watermark Android run 2026-11-17-r1-full O-11, O-15; corrected by AIGC Watermark Android run 2026-11-23-r2-changed O-4, O-8; corrected by AIGC Watermark Android run 2026-12-01-r5-full O-5, O-14 (inbox I-044) · verified: 16.9.0 build 2611301 (2026-12-02)

The 「AI」 badge on a result's still preview and full-screen player is a view of its own (`aigc_badge_overlay`), not
part of the file. On 2611193, switch Off, the full-screen player drew it over the
first 2 s and the video result pages' still preview drew it (Image to Video, Character Motion Swap, Cinematic Reel).
On 2611301 neither draws it for Image to Video or Text to Video (DRA262611P0219 no longer reproduces; the saved file
still has the label 0–2 s); Motion Swap and Cinematic Reel not rechecked. Text to Image, AI Art and every On page: none.

## KF-005 When the export 「AIGC Watermark」 dialog appears
- kind: fact · platform: android · use: analysis, run · tags: export, dialog, produce
- source: AIGC Watermark Android run 2026-11-17-r1-full O-23, O-24; AIGC Watermark Android run 2026-11-23-r2-changed O-12, O-19; corrected by AIGC Watermark Android run 2026-11-23-r3-full O-8, TC-065, TC-071, TC-084; AIGC Watermark Android run 2026-11-26-e1-entries (inbox I-018); corrected by AIGC Watermark Android run 2026-12-01-r5-full O-15, O-17, TC-061, TC-068 (inbox I-045) · verified: 16.9.0 build 2611301 (2026-12-02)

With the switch Off the dialog appears at the editor's 「Export」, over the dimmed editor, before the Produce sheet
(2611193; on 2611161 it came only after 「Produce」 on the sheet). Its 「Export」 opens the Produce sheet, 「Cancel」
returns to the editor. Seen for Text to Speech, AI Anime Video and Professional AI Voice Changer projects (the dialog,
the AI label and one CyberLink manifest; 2611251, 2611301), and on 2611301 for a non-AI photo + AI Music Generator song
project (label 0–2 s; DRA262611P0223 no longer reproduces, up to 2611251 it got none). A Voice Changer 「Effect」 voice
(2611251) or a non-AI project gets none. 「Don't show again」: KF-013. AI Storytelling's own 「Export」 shows the same dialog (「Your exported file will
include an AIGC watermark. To remove the watermark, go to Menu > Settings.」, 「Don't show again」, Cancel, Export).

## KF-006 Automatic gallery copies follow the switch when they are written
- kind: fact · platform: android · use: analysis, run · tags: save, gallery, switch
- source: AIGC Watermark Android run 2026-11-17-r1-full O-13; corrected by AIGC Watermark Android run 2026-11-23-r2-changed O-5; AIGC Watermark Android run 2026-11-23-r3-full O-1, O-4; AIGC Watermark Android run 2026-11-26-r4-changed O-2, O-5; refined by AIGC Watermark Android run 2026-12-01-r5-full O-17 (inbox I-046) · verified: 16.9.0 build 2611301 (2026-12-02)

A tool that saves its result by itself (KP-079) labels that copy by the switch state when it writes it: Off gives the
label (Video Edit by Chat, Talking Avatar, AI Anime Video at task finish, but on 2611301 an editor-started task wrote it only when its result was opened, ~5 min later; Text to
Image's 「Add to Timeline」 copy), On none (AI Anime Video). The editor clip from 「Add to Timeline」 or Image to Video's
「Full Editor」 is a separate, unlabelled file: the export adds the label. Set the switch before the task finishes.

## KF-011 AI Music Generator gets no AIGC dialog and no spoken AI clip
- kind: decision · platform: both · use: analysis, run, ebug · tags: ai-music, dialog, audio
- source: eCL DRA262611P0229 / P0222, ended QA Propose Won't Fix (comments read 2026-12-02); AIGC Watermark Android run 2026-12-01-r5-full O-15 (inbox I-045, I-053) · verified: 16.9.0 build 2611301 (2026-12-02)

The 「AIGC Watermark」 dialog at the music 「Generate for ◆ N」 and the spoken AI clip in songs will not be made:
「這個的討論結果是不做，需要請PM更新一下spec.」 Do not expect or file them while the spec still states them (PM to update
it). So whether music shares the export 「Don't show again」 (Q-8) cannot be observed.

## KF-012 The tools in the AIGC watermark scope
- kind: rule · authority: spec · platform: both · use: analysis, run, ebug · tags: scope, tools
- source: RD's note on DRA262611P0223 (eCL, read 2026-12-02)

Fifteen tools: Video Edit by Chat, Image to Video, Cinematic Reel Creator, Character Motion Swap, AI Storytelling, Text
to Video, AI Art, Text to Image, AI Anime Video, AI Anime, AI Cartoon, AI Sketch, Voice Changer, AI Text to Speech,
Talking Avatar. Video Object Removal and Music Generator are outside it (music: KF-011), although on 2611301 an editor
export holding an AI Music song gets the dialog and label (KF-005).

## KF-013 The export dialog's 「Don't show again」
- kind: fact · platform: android · use: analysis, run · tags: export, dialog, reset
- source: AIGC Watermark Android run 2026-12-01-r5-full TC-129, O-34 (inbox I-053) · verified: 16.9.0 build 2611301 (2026-12-02)

Once ticked, it silences the export 「AIGC Watermark」 dialog for every later editor Export (the Produce sheet opens
directly) until `pm clear` resets it. Rows that need the dialog run before the tick or after a reset.

## KF-014 The switch reads On after a reset on a Play account holding Pro
- kind: fact · platform: android · use: analysis, run, ebug · tags: switch, reset, tier, sign-in
- source: AIGC Watermark Android run 2026-12-01-r5-full O-34, TC-008 (inbox I-053); same in R1 and R3 · verified: 16.9.0 build 2611301 (2026-12-02)

After `pm clear`, with the Play Pro subscription recognised before sign-in, 「Remove AIGC Watermark」 reads On both
signed out and after signing in (Q-1, DRA262611P0227 still reproduces). Set the switch explicitly after every reset.

## KF-015 Feed Image to Video a non-AI photo when judging the label
- kind: howto · platform: android · use: run · tags: fixtures, image-to-video, label
- source: AIGC Watermark Android run 2026-12-01-r5-full O-6 · verified: 16.9.0 build 2611301 (2026-12-02)

A photo saved Off carries the burned-in AI label, and the model animates it into the whole video (a faint icon
top-left throughout besides the app's label at 0–2 s). Use a non-AI photo or an On save for rows that time the label.
Seedance 2.0 refused a photo of a doll held in a hand (「Try Different Content」, refunded) that four other models took.

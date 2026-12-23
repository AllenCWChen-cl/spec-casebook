# Last routes of segment R9-i: 16 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-160
No list: it used `drag` at coordinates, which cannot be checked when played back. 16 presses, 1 at coordinates.
```
back
back
back
id tv_home
drag 540 700 540 2000 300   # at coordinates: look after it
tap 88 200 --on iv_menu
scrollto [AID]remove_aigc_watermark
shot TC-160-1
back
lbl "Video Edit by Chat"
shot TC-160-2
lbl "Try It Now"
shot TC-160-3
back
id tv_ai_magic
lbl "AI Magic"
scrollto "Video Edit by Chat"
tap 707 680 --on "Video Edit by Chat"
?tapif "Try It Now"
shot TC-160-4
```

## TC-162
No list: it used `drag` at coordinates, which cannot be checked when played back. 35 presses, 2 at coordinates.
```
id btn_model_picker
shot TC-162-1
lbl "Seedance 2.0"
id btn_model_picker
lbl "Gemini Omni Flash 1.1"
id btn_model_picker
lbl "Happy Horse"
id btn_model_picker
lbl "Kling O3"
id btn_model_picker
lbl "PixVerse V6"
id btn_model_picker
lbl "Seedance 2.5"
id iv_play_video
wait 2
shot TC-162-2
id btn_video_sound
wait 1
shot TC-162-3
id btn_video_sound
wait 1
shot TC-162-4
id iv_replace_video
wait 3
expect "Add Media"
back
wait 2
expect 00:07
setval etv_input "Make it snow outside"
wait 1
hidekb
# read: texts TC-162-typed
id tv_clear
wait 1
expect 0/2000
id btn_add_reference_photo
wait 3
expect "Add Media"
back
wait 2
scrollto "Try with inspirations"
tap 259 1757 --on "Add up to 3 reference photos(Optional)"
wait 2
shot TC-162-5
back
scrollto "Try with inspirations"
shot TC-162-6
drag 540 1500 540 800 600   # at coordinates: look after it
shot TC-162-7
fingerdrag 540 1100 540 400 12   # at coordinates: look after it
shot TC-162-8
tap 259 1550 --on "Remove Passersby"
shot TC-162-9
id tv_more_inspirations
wait 3
# read: texts TC-162-more
id iv_close
wait 2
id iv_history
wait 3
# read: texts TC-162-history
back
wait 2
id layout_credit
wait 3
# read: texts TC-162-credits
back
wait 2
# read: texts TC-162-end
```

## TC-163
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
```
id tv_clear
wait 1
setval etv_input "Make the background a sunny beach"
hidekb
wait 1
fingerdrag 540 600 540 1500 10   # at coordinates: look after it
id btn_model_picker
lbl "PixVerse V6"
shot TC-163-1
lbl "Generate Video"
shot TC-163-2
shot TC-163-3
back
shot TC-163-4
id tv_close
id tv_ai_magic
lbl "My Artwork"
scrollto "Video Edit by Chat"
shot TC-163-5
drag 540 1700 540 900 800   # at coordinates: look after it
shot TC-163-6
tap 200 1890 --on layout_normal
lbl View
shot TC-163-7
lbl Save
shot TC-163-8
```

## TC-166
No list: it used `drag` at coordinates, which cannot be checked when played back. 6 presses, 1 at coordinates.
```
lbl "New Project"
shot TC-166-1
tap 540 1100 --on 00:07
shot TC-166-2
lbl Next
shot TC-166-3
drag 1000 2250 100 2250 800   # at coordinates: look after it
tap 572 2200 --on "AI Magic"
shot TC-166-4
tap 740 1960 --on "Video Edit by Chat"
shot TC-166-5
shot TC-166-6
```

## TC-168
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 34 presses, 1 at coordinates.
```
id btn_model_picker
shot TC-168-1
lbl "Seedance 2.0"
id btn_model_picker
lbl "Gemini Omni Flash 1.1"
id btn_model_picker
lbl "Happy Horse"
id btn_model_picker
lbl "Kling O3"
id btn_model_picker
lbl "PixVerse V6"
id btn_model_picker
lbl "Seedance 2.5"
id iv_play_video
wait 2
shot TC-168-2
id btn_video_sound
wait 1
shot TC-168-3
id btn_video_sound
wait 1
shot TC-168-4
id iv_replace_video
wait 3
expect "Add Media"
back
wait 2
expect 00:07
setval etv_input "Make it snow outside"
hidekb
wait 1
# read: texts TC-168-typed
id tv_clear
wait 1
expect 0/2000
id btn_add_reference_photo
wait 3
expect "Add Media"
wait 2
back
wait 3
expect "Add up to 3 reference photos"
fingerdrag 540 1100 540 400 12   # at coordinates: look after it
wait 1
lbl "Remove Passersby"
wait 2
hidekb
lbl "Remove Passersby"
shot TC-168-5
hidekb
tap 259 1550 --on "Remove Passersby"
wait 3
# read: texts TC-168-more
expect 178/2000
id tv_more_inspirations
wait 3
# read: texts TC-168-more
id iv_close
wait 2
id iv_history
wait 3
# read: texts TC-168-history
back
wait 2
id layout_credit
wait 3
# read: texts TC-168-credits
back
wait 2
# read: texts TC-168-end
```

## TC-169
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id tv_clear
wait 1
setval etv_input "Make the background a sunny beach"
hidekb
wait 1
fingerdrag 150 500 150 1500 10   # at coordinates: look after it
id btn_model_picker
lbl "PixVerse V6"
shot TC-169-1
lbl "Generate Video"
shot TC-169-2
shot TC-169-3
back
shot TC-169-4
?tapif Close
lbl [AID]TimeLine_Home
?tapif Close
id tv_ai_magic
lbl "My Artwork"
scrollto "Video Edit by Chat"
drag 540 1700 540 900 800   # at coordinates: look after it
shot TC-169-5
tap 150 1890 --on layout_normal
lbl View
lbl Save
shot TC-169-6
```

## TC-170
No list: it used `drag` at coordinates, which cannot be checked when played back. 8 presses, 1 at coordinates.
```
back
back
lbl Project
lbl "Project 12-21(8)"
drag 1000 2250 100 2250 800   # at coordinates: look after it
tap 572 2200 --on "AI Magic"
tap 740 1960 --on "Video Edit by Chat"
shot TC-170-1
id iv_back
shot TC-170-2
```

## TC-174
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 35 presses, 1 at coordinates.
```
tap 429 2200 --on "Video Edit by Chat"
lbl "Import a Video"
wait 3
expect "Add Media"
lbl 00:07
wait 3
expect "Selected Length"
lbl Next
wait 4
expect 00:07
id btn_model_picker
shot TC-174-1
lbl "Seedance 2.0"
id btn_model_picker
lbl "Gemini Omni Flash 1.1"
id btn_model_picker
lbl "Happy Horse"
id btn_model_picker
lbl "Kling O3"
id btn_model_picker
lbl "PixVerse V6"
id btn_model_picker
lbl "Seedance 2.5"
id iv_play_video
wait 2
shot TC-174-2
id btn_video_sound
wait 1
shot TC-174-3
id btn_video_sound
wait 1
shot TC-174-4
id iv_replace_video
wait 3
expect "Add Media"
back
wait 2
expect 00:07
setval etv_input "Make it snow outside"
hidekb
wait 1
# read: texts TC-174-typed
id tv_clear
wait 1
expect 0/2000
id btn_add_reference_photo
wait 3
expect "Add Media"
wait 2
back
wait 3
expect "Add up to 3 reference photos"
fingerdrag 150 1000 150 300 12   # at coordinates: look after it
wait 1
hidekb
tap 259 1550 --on "Remove Passersby"
wait 2
expect 178/2000
id tv_more_inspirations
wait 3
# read: texts TC-174-more
id iv_close
wait 2
id iv_history
wait 3
# read: texts TC-174-history
back
wait 2
id layout_credit
wait 3
# read: texts TC-174-credits
back
wait 2
# read: texts TC-174-end
```

## TC-175
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id tv_clear
wait 1
setval etv_input "Make the background a sunny beach"
hidekb
wait 1
fingerdrag 150 500 150 1500 10   # at coordinates: look after it
id btn_model_picker
lbl "PixVerse V6"
shot TC-175-1
lbl "Generate Video"
shot TC-175-2
shot TC-175-3
back
shot TC-175-4
id tv_close
lbl [AID]TimeLine_Home
?tapif Close
id tv_ai_magic
lbl "My Artwork"
scrollto "Video Edit by Chat"
drag 540 1700 540 900 800   # at coordinates: look after it
shot TC-175-5
tap 150 1890 --on layout_normal
lbl View
lbl Save
shot TC-175-6
```

## TC-180
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 35 presses, 1 at coordinates.
```
tap 429 2200 --on "Video Edit by Chat"
lbl "Import a Video"
wait 3
expect "Add Media"
lbl 00:07
wait 3
expect "Selected Length"
lbl Next
wait 4
expect 00:07
id btn_model_picker
shot TC-180-1
lbl "Seedance 2.0"
id btn_model_picker
lbl "Gemini Omni Flash 1.1"
id btn_model_picker
lbl "Happy Horse"
id btn_model_picker
lbl "Kling O3"
id btn_model_picker
lbl "PixVerse V6"
id btn_model_picker
lbl "Seedance 2.5"
id iv_play_video
wait 2
shot TC-180-2
id btn_video_sound
wait 1
shot TC-180-3
id btn_video_sound
wait 1
shot TC-180-4
id iv_replace_video
wait 3
expect "Add Media"
back
wait 2
expect 00:07
setval etv_input "Make it snow outside"
hidekb
wait 1
# read: texts TC-180-typed
id tv_clear
wait 1
expect 0/2000
id btn_add_reference_photo
wait 3
expect "Add Media"
wait 2
back
wait 3
expect "Add up to 3 reference photos"
fingerdrag 150 1000 150 300 12   # at coordinates: look after it
wait 1
hidekb
tap 259 1550 --on "Remove Passersby"
wait 2
expect 178/2000
id tv_more_inspirations
wait 3
# read: texts TC-180-more
id iv_close
wait 2
id iv_history
wait 3
# read: texts TC-180-history
back
wait 2
id layout_credit
wait 3
# read: texts TC-180-credits
back
wait 2
# read: texts TC-180-end
```

## TC-181
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 2 at coordinates.
```
id tv_clear
wait 1
setval etv_input "Make the background a sunny beach"
hidekb
wait 1
fingerdrag 150 500 150 1500 10   # at coordinates: look after it
id btn_model_picker
lbl "PixVerse V6"
shot TC-181-1
lbl "Generate Video"
shot TC-181-2
shot TC-181-3
back
shot TC-181-4
id tv_close
shot TC-181-5
tap 634 170 --on btn_delete
lbl [AID]TimeLine_Home
?tapif Close
id tv_ai_magic
lbl "My Artwork"
scrollto "Video Edit by Chat"
drag 540 1700 540 900 800   # at coordinates: look after it
shot TC-181-6
tap 150 1890 --on layout_normal
lbl View
lbl Save
shot TC-181-7
```

## TC-184
No list: it used `drag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
```
back
back
back
lbl "AI Magic"
drag 540 700 540 2000 300   # at coordinates: look after it
tap 186 780 --on "Image to Video"
?tapif "Try It Now"
shot TC-184-1
back
id tv_home
tap 757 2150 --on Project
lbl "Project 12-21(8)"
shot TC-184-2
drag 1000 2250 100 2250 800   # at coordinates: look after it
tap 572 2200 --on "AI Magic"
shot TC-184-3
tap 147 1730 --on "Image to Video"
shot TC-184-4
```

## TC-186
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 66 presses, 2 at coordinates.
```
id modelRow
scrollto "Kling O3"
lbl "Kling O3"
shot TC-186-1
id modelRow
scrollto "Pixverse V6"
lbl "Pixverse V6"
shot TC-186-2
id modelRow
scrollto HappyWan
lbl HappyWan
shot TC-186-3
id modelRow
scrollto "HappyWan Prime"
lbl "HappyWan Prime"
shot TC-186-4
id modelRow
scrollto "Wan 3.0"
lbl "Wan 3.0"
shot TC-186-5
id modelRow
scrollto "Gemini Omni Flash 1.2"
lbl "Gemini Omni Flash 1.2"
shot TC-186-6
id modelRow
scrollto "Happy Horse 1.1"
lbl "Happy Horse 1.1"
shot TC-186-7
id modelRow
scrollto "Seedance 2.5"
lbl "Seedance 2.5"
shot TC-186-8
id modelRow
scrollto "Seedance 2.0"
lbl "Seedance 2.0"
shot TC-186-9
id modelRow
scrollto "Veo 3.1"
lbl "Veo 3.1"
shot TC-186-10
id modelRow
scrollto "Vidu Q2"
lbl "Vidu Q2"
shot TC-186-11
id modelRow
scrollto "Wan 2.7"
lbl "Wan 2.7"
shot TC-186-12
id modelRow
scrollto "Kling 4.0"
lbl "Kling 4.0"
shot TC-186-13
fingerdrag 150 1500 150 600 12   # at coordinates: look after it
shot TC-186-14
tap 528 1348 --on Pro
shot TC-186-15
tap 198 1348 --on Standard
tap 528 1583 --on 10s
tap 857 1583 --on 15s
tap 198 1583 --on 5s
tap 528 1818 --on Off
tap 198 1818 --on On
id ivQualityInfo
# read: texts TC-186-quality-info
back
id ivSoundInfo
# read: texts TC-186-sound-info
back
fingerdrag 150 600 150 1600 10   # at coordinates: look after it
setval etPrompt "The bottle spins"
hidekb
lbl Clear
lbl "My Prompt"
# read: texts TC-186-myprompt
back
tap 174 1033 --on importTile
shot TC-186-16
back
tap 174 1640 --on ivInspiration
shot TC-186-17
id ivHistory
# read: texts TC-186-history
back
id btnCredit
# read: texts TC-186-credits
back
lbl Template
# read: texts TC-186-template
lbl Custom
# read: texts TC-186-end
```

## TC-187
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 1 at coordinates.
```
setval etPrompt "The pink bottle slowly rotates on the desk"
hidekb
id tvModelName
scrollto "Vidu Q2"
lbl "Vidu Q2"
shot TC-187-1
fingerdrag 150 1500 150 600 12   # at coordinates: look after it
id tvGenerateLabel
shot TC-187-2
shot TC-187-3
back
shot TC-187-4
back
?tapif Close
shot TC-187-5
lbl [AID]TimeLine_Home
?tapif Close
id tv_ai_magic
lbl "My Artwork"
scrollto "Image to Video"
shot TC-187-6
tap 150 1140 --on layout_normal
lbl View
lbl Save
shot TC-187-7
```

## TC-192
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 67 presses, 2 at coordinates.
```
id toI2v_button
id modelRow
scrollto "Kling O3"
lbl "Kling O3"
shot TC-192-1
id modelRow
scrollto "Pixverse V6"
lbl "Pixverse V6"
shot TC-192-2
id modelRow
scrollto HappyWan
lbl HappyWan
shot TC-192-3
id modelRow
scrollto "HappyWan Prime"
lbl "HappyWan Prime"
shot TC-192-4
id modelRow
scrollto "Wan 3.0"
lbl "Wan 3.0"
shot TC-192-5
id modelRow
scrollto "Gemini Omni Flash 1.2"
lbl "Gemini Omni Flash 1.2"
shot TC-192-6
id modelRow
scrollto "Happy Horse 1.1"
lbl "Happy Horse 1.1"
shot TC-192-7
id modelRow
scrollto "Seedance 2.5"
lbl "Seedance 2.5"
shot TC-192-8
id modelRow
scrollto "Seedance 2.0"
lbl "Seedance 2.0"
shot TC-192-9
id modelRow
scrollto "Veo 3.1"
lbl "Veo 3.1"
shot TC-192-10
id modelRow
scrollto "Vidu Q2"
lbl "Vidu Q2"
shot TC-192-11
id modelRow
scrollto "Wan 2.7"
lbl "Wan 2.7"
shot TC-192-12
id modelRow
scrollto "Kling 4.0"
lbl "Kling 4.0"
shot TC-192-13
fingerdrag 150 1500 150 600 12   # at coordinates: look after it
tap 528 1348 --on Pro
shot TC-192-14
tap 198 1348 --on Standard
tap 528 1583 --on 10s
tap 857 1583 --on 15s
tap 198 1583 --on 5s
tap 528 1818 --on Off
tap 198 1818 --on On
id ivQualityInfo
# read: texts TC-192-quality-info
back
id ivSoundInfo
# read: texts TC-192-sound-info
back
fingerdrag 150 600 150 1600 10   # at coordinates: look after it
setval etPrompt "The baby waves"
hidekb
lbl Clear
lbl "My Prompt"
# read: texts TC-192-myprompt
back
id importTile
back
tap 174 1640 --on ivInspiration
shot TC-192-15
id ivHistory
# read: texts TC-192-history
back
id btnCredit
# read: texts TC-192-credits
back
lbl Template
# read: texts TC-192-template
lbl Custom
# read: texts TC-192-end
```

## TC-193
No list: it used a log pull. 20 presses.
```
setval etPrompt "The baby smiles and waves at the camera"
hidekb
id tvModelName
scrollto "Vidu Q2"
lbl "Vidu Q2"
shot TC-193-1
id tvGenerateLabel
shot TC-193-2
shot TC-193-3
back
back
?tapif Close
shot TC-193-4
tap 211 189 --on iv_home
?tapif Close
id tv_ai_magic
lbl "My Artwork"
scrollto "Image to Video"
shot TC-193-5
tap 150 1150 --on layout_normal
lbl View
lbl Save
shot TC-193-6
back
back
back
id tv_home
?tapif Close
shot TC-193-7
# by hand: a log pull (pull-logs R8-i)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
shot TC-193-8
```

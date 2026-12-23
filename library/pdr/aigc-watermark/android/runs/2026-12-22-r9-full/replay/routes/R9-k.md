# Last routes of segment R9-k: 13 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-232
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 20 presses, 1 at coordinates.
```
id layout_premium
shot TC-232-1
lbl "AI Magic"
scrollto "AI Anime Video"
shot TC-232-2
tap 286 700 --on "AI Anime Video"
shot TC-232-3
lbl "Try It Now"
shot TC-232-4
back
back
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
shot TC-232-5
back
id layout_project
lbl "Project 12-21(8)"
shot TC-232-6
tap 700 1586 --on [AID]TimeLineVideo_U_20250224163404216.mp4
fingerdrag 950 2270 200 2270   # at coordinates: look after it
shot TC-232-7
tap 771 2230 --on Effects
shot TC-232-8
tap 443 1980 --on "AI Anime Video"
shot TC-232-9
lbl Continue
shot TC-232-10
lbl "Try It Now"
shot TC-232-11
```

## TC-234
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 39 presses, 5 at coordinates.
```
lbl "20 Sec"
lbl "30 Sec"
lbl "10 Sec"
shot TC-234-1
id btn_display_credit
shot TC-234-2
back
id iv_history
shot TC-234-3
back
id btnCancel
shot TC-234-4
lbl Vivid
lbl Subtle
lbl Exquisite
lbl Aesthetic
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Doll
lbl Cyber
lbl Classic
lbl Comic
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Drawing
lbl Romantic
lbl Vibrant
lbl Cartoon
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Elegant
lbl Manga
lbl Delicate
lbl Mystery
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Elf
fingerdrag 950 1620 250 1620   # at coordinates: look after it
shot TC-234-5
lbl "Terms of Use"
shot TC-234-6
back
lbl "Privacy Policy"
shot TC-234-7
back
id iv_history
back
tap 771 2230 --on Effects
tap 443 1980 --on "AI Anime Video"
id iv_close
shot TC-234-8
```

## TC-238
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 1 at coordinates.
```
id home_button
id layout_project
lbl "Project 12-21(8)"
lbl Overlay
tap 641 1980 --on Video
shot TC-238-1
tap 160 760 --on 00:21
shot TC-238-2
fingerdrag 950 2270 200 2270   # at coordinates: look after it
shot TC-238-3
tap 771 2230 --on Effects
shot TC-238-4
tap 443 1980 --on "AI Anime Video"
shot TC-238-5
lbl Continue
shot TC-238-6
lbl "Try It Now"
shot TC-238-7
```

## TC-240
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 39 presses, 5 at coordinates.
```
lbl "20 Sec"
lbl "30 Sec"
lbl "10 Sec"
id btn_display_credit
shot TC-240-1
back
id iv_history
shot TC-240-2
back
id btnCancel
lbl Vivid
lbl Subtle
lbl Exquisite
lbl Aesthetic
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Doll
lbl Cyber
lbl Classic
lbl Comic
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Drawing
lbl Romantic
lbl Vibrant
lbl Cartoon
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Elegant
lbl Manga
lbl Delicate
lbl Mystery
fingerdrag 950 1620 250 1620   # at coordinates: look after it
lbl Elf
fingerdrag 950 1620 250 1620   # at coordinates: look after it
shot TC-240-3
lbl "Terms of Use"
shot TC-240-4
back
lbl "Privacy Policy"
shot TC-240-5
back
id iv_history
back
tap 771 2230 --on Effects
tap 443 1980 --on "AI Anime Video"
id iv_close
shot TC-240-6
```

## TC-244
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 7 presses, 1 at coordinates.
```
id home_button
id layout_project
lbl "Project 12-21(8)"
shot TC-244-1
fingerdrag 950 2270 200 2270   # at coordinates: look after it
lbl "AI Magic"
shot TC-244-2
tap 345 1975 --on "Talking Avatar"
shot TC-244-3
lbl Continue
shot TC-244-4
```

## TC-246
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 51 presses, 3 at coordinates.
```
setval etv_input "Hello, this is a short test script for the talking avatar entry check."
id tv_clear
hidekb
id tv_select_voice
shot TC-246-1
tap 540 1380 --on "English (US)"
shot TC-246-2
id tab_my_voices_text
shot TC-246-3
id tab_casual_voice_text
shot TC-246-4
id tab_professional_voice_text
id iv_info
shot TC-246-5
id drop_down_button
shot TC-246-6
id text_view
shot TC-246-7
lbl "English (US)"
id iv_tts_filter
shot TC-246-8
id apply_btn
lbl Steffan
shot TC-246-9
tap 540 1370 --on Sara
lbl Confirm
shot TC-246-10
id second_mode_btn_text
shot TC-246-11
tap 540 1590 --on action_bar_root
shot TC-246-12
tap 78 788 --on action_bar_root
shot TC-246-13
id second_mode_btn_text
tap 540 1805 --on action_bar_root
shot TC-246-14
back
id second_mode_btn_text
tap 540 2020 --on action_bar_root
shot TC-246-15
back
id second_mode_btn_text
tap 78 1374 --on action_bar_root
shot TC-246-16
id tv_credit
shot TC-246-17
back
id iv_history
shot TC-246-18
back
id iv_back
id iv_info
shot TC-246-19
id iv_close
id iv_add
shot TC-246-20
id iv_close
tap 665 1820 --on card_view
tap 929 1820 --on card_view
shot TC-246-21
fingerdrag 950 1820 250 1820   # at coordinates: look after it
tap 300 1820 --on iv_play
tap 563 1820 --on card_view
tap 827 1820 --on card_view
fingerdrag 950 1820 250 1820   # at coordinates: look after it
tap 197 1820 --on iv_play
tap 461 1820 --on card_view
tap 725 1820 --on card_view
tap 977 1820 --on card_view
shot TC-246-22
fingerdrag 950 1820 250 1820   # at coordinates: look after it
id iv_history
back
```

## TC-250
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 12 presses, 2 at coordinates.
```
id home_button
id layout_project
lbl "Project 12-21(8)"
tap 310 2230 --on Audio
tap 247 1500 --on Music
shot TC-250-1
lbl "My Audio Sources"
lbl "Voice Recorder"
id library_unit_add
shot TC-250-2
fingerdrag 950 2270 250 2270   # at coordinates: look after it
fingerdrag 950 2270 250 2270   # at coordinates: look after it
shot TC-250-3
tap 592 2230 --on "Talking Avatar"
shot TC-250-4
id tv_try_it_now
shot TC-250-5
```

## TC-256
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 1 at coordinates.
```
id home_button
id layout_premium
shot TC-256-1
launch --lang en
?tapif Close
shot TC-256-2
lbl Continue
shot TC-256-3
tap 540 2114 --on 訂閱
shot TC-256-4
?tapif Close
id layout_premium
shot TC-256-5
lbl "AI Magic"
scrollto "AI Art"
shot TC-256-6
tap 800 1150 --on "AI Art"
shot TC-256-7
lbl "Try It Now"
shot TC-256-8
back
back
id layout_project
lbl "Project 12-21(8)"
shot TC-256-9
fingerdrag 950 2270 200 2270   # at coordinates: look after it
lbl "AI Magic"
shot TC-256-10
tap 545 1740 --on "AI Art"
shot TC-256-11
```

## TC-258
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 35 presses, 5 at coordinates.
```
lbl "Baby Face"
lbl "Baseball Card"
lbl Figure
lbl "Sakura Whisper"
fingerdrag 950 1780 150 1780   # at coordinates: look after it
lbl "Gentle Spring"
lbl "Grad Star"
lbl "Street Grad"
lbl "Chalk Doodle"
fingerdrag 950 1780 150 1780   # at coordinates: look after it
lbl "Stadium Vogue"
lbl "Blossom Rest"
lbl "Spring Gaze"
lbl "Grad Snaps"
fingerdrag 950 1780 150 1780   # at coordinates: look after it
lbl "Big Diploma"
lbl "Class Gallery"
lbl "Grad Thanks"
lbl "Night Sakura"
fingerdrag 950 1780 150 1780   # at coordinates: look after it
lbl "Sakura Steed"
lbl "Sakura Sky"
lbl "Baseball Manga"
lbl "Red Allure"
fingerdrag 950 1780 150 1780   # at coordinates: look after it
shot TC-258-1
lbl Male
shot TC-258-2
lbl Female
id iv_credit
back
id iv_history
shot TC-258-3
back
id tv_add
shot TC-258-4
lbl Continue
shot TC-258-5
back
id tv_try
shot TC-258-6
```

## TC-259
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 7 at coordinates.
```
fingerdrag 150 1780 950 1780   # at coordinates: look after it
fingerdrag 150 1780 950 1780   # at coordinates: look after it
fingerdrag 150 1780 950 1780   # at coordinates: look after it
fingerdrag 150 1780 950 1780   # at coordinates: look after it
fingerdrag 150 1780 950 1780   # at coordinates: look after it
fingerdrag 150 1780 950 1780   # at coordinates: look after it
shot TC-259-1
fingerdrag 150 1780 950 1780   # at coordinates: look after it
lbl "Baby Face"
shot TC-259-2
id tv_generate
waitfor "Generate more|Session timeout|Try again|error|Error" --timeout 180
shot TC-259-3
shot TC-259-4
back
back
?tapif Leave
shot TC-259-5
lbl [AID]TimeLine_Home
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "AI Art"
shot TC-259-6
tap 290 1480 --on "Dec 22"
shot TC-259-7
tap 290 750 --on card_view
shot TC-259-8
id download_button
shot TC-259-9
```

## TC-262
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 31 presses, 1 at coordinates.
```
id iv_home
lbl "AI Magic"
?tapif "AI Magic"
scrollto "Text to Image"
tap 800 1700 --on "Text to Image"
shot TC-262-1
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
tap 424 554 --on "GPT-Image-2.6 Sunburst"
shot TC-262-2
id tv_model_name
tap 388 761 --on "GPT-Image-2.6 Flare​"
shot TC-262-3
id tv_model_name
tap 345 968 --on "Kling Image 4.0"
shot TC-262-4
id tv_model_name
tap 330 1175 --on "Seedream 5.5"
shot TC-262-5
id tv_model_name
tap 424 1382 --on "GPT-Image-2.5 Sunburst​"
shot TC-262-6
id tv_model_name
tap 388 1589 --on "GPT-Image-2.5 Flare​"
shot TC-262-7
id tv_model_name
tap 323 1796 --on GPT-Image-2
shot TC-262-8
id tv_model_name
tap 456 2003 --on "Nano Banana 2 (Gemini 3.1)"
shot TC-262-9
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
tap 424 554 --on "GPT-Image-2.6 Sunburst"
back
id layout_project
lbl "Project 12-21(8)"
shot TC-262-10
fingerdrag 950 2270 200 2270   # at coordinates: look after it
lbl "AI Magic"
shot TC-262-11
tap 740 1700 --on "Text to Image"
waitfor "Generate image" --timeout 60
shot TC-262-12
```

## TC-264
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 41 presses, 1 at coordinates.
```
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
tap 424 554 --on "GPT-Image-2.6 Sunburst"
shot TC-264-1
id tv_model_name
tap 388 761 --on "GPT-Image-2.6 Flare​"
shot TC-264-2
id tv_model_name
tap 345 968 --on "Kling Image 4.0"
shot TC-264-3
id tv_model_name
tap 330 1175 --on "Seedream 5.5"
shot TC-264-4
id tv_model_name
tap 424 1382 --on "GPT-Image-2.5 Sunburst​"
shot TC-264-5
id tv_model_name
tap 388 1589 --on "GPT-Image-2.5 Flare​"
shot TC-264-6
id tv_model_name
tap 323 1796 --on GPT-Image-2
shot TC-264-7
id tv_model_name
tap 456 2003 --on "Nano Banana 2 (Gemini 3.1)"
shot TC-264-8
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
tap 424 554 --on "GPT-Image-2.6 Sunburst"
tap 540 1885 --on "Aspect Ratio"
shot TC-264-9
tap 208 1776 --on 9:16
tap 523 1776 --on 16:9
fingerdrag 950 1776 200 1776   # at coordinates: look after it
shot TC-264-10
tap 625 1776 --on 4:3
tap 940 1776 --on 3:4
shot TC-264-11
tap 540 2027 --on 2K
tap 975 1510 --on Apply
shot TC-264-12
tap 540 1885 --on "Aspect Ratio"
tap 839 1776 --on 1:1
tap 208 2027 --on 1K
tap 975 1510 --on Apply
shot TC-264-13
setval et_prompt "A lighthouse on a rocky coast at sunset, photo"
hidekb
id tv_clear
id btn_add_reference_photo
shot TC-264-14
back
id iv_credit
back
id iv_history
shot TC-264-15
back
```

## TC-265
No list: it waited up to 150 s for a result (a generation). 17 presses.
```
setval et_prompt "A red kite flying over a green hill under a blue sky, photo"
hidekb
shot TC-265-1
id tv_generate
waitfor "Image to Video|Description|error|Error|failed" --timeout 150
shot TC-265-2
shot TC-265-3
back
back
?tapif Leave
shot TC-265-4
lbl [AID]TimeLine_Home
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "Text to Image"
shot TC-265-5
tap 290 1590 --on "Dec 22"
shot TC-265-6
tap 290 650 --on card_view
shot TC-265-7
id iv_download
shot TC-265-8
# by hand: a log pull (pull-logs R8-k)
id iv_home
back
back
back
?tapif Home
shot TC-265-9
# by hand: a restart of the automation server
# by hand: a log capture (logcat status)
# by hand: a build check
```

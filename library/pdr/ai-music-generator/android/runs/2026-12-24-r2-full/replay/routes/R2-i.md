# Last routes of segment R2-i: 7 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-169
No list: it used `drag` at coordinates, which cannot be checked when played back. 11 presses, 6 at coordinates.
```
shot TC-169-1
drag 2230 700 2230 200   # at coordinates: look after it
drag 2230 700 2230 200   # at coordinates: look after it
shot TC-169-2
back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-169-3
drag 2230 700 2230 200   # at coordinates: look after it
drag 2230 700 2230 200   # at coordinates: look after it
shot TC-169-4
drag 2230 200 2230 700   # at coordinates: look after it
drag 2230 200 2230 700   # at coordinates: look after it
```

## TC-172
No list: it used `drag` at coordinates, which cannot be checked when played back. 18 presses, 4 at coordinates.
```
id layout_reference_image_empty
shot TC-172-1
drag 2230 700 2230 400   # at coordinates: look after it
id layout_reference_image_empty
shot TC-172-2
tap 230 690 --on source_image_view
tap 495 690 --on album_area
tap 760 690 --on album_area
tap 1025 690 --on album_area
tap 1290 690 --on album_area
tap 1555 690 --on album_area
tap 1820 690 --on album_area
tap 2085 690 --on album_area
shot TC-172-3
fingerdrag 2220 740 2220 540 10   # at coordinates: look after it
shot TC-172-4
# read: els source_image_view
tap 200 740 --on album_area
tap 465 740 --on album_area
# read: els mediaPickerStoryboardTip
id mediaPickerStoryboardOK
shot TC-172-5
fingerdrag 1900 900 500 900 10   # at coordinates: look after it
shot TC-172-6
fingerdrag 1900 610 500 610 10   # at coordinates: look after it
shot TC-172-7
# read: els iv_reference_image_close
tap 2132 519 --on iv_reference_image_close
shot TC-172-8
# read: els tv_reference_image_title
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
```

## TC-173
No list: it used `drag` at coordinates, which cannot be checked when played back. 26 presses, 6 at coordinates.
```
id switch_vocal
shot TC-173-1
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
id switch_vocal
drag 2230 700 2230 100   # at coordinates: look after it
drag 2230 700 2230 100   # at coordinates: look after it
shot TC-173-2
id iv_vocal_gender_info
shot TC-173-3
tap 1200 180 --on "Vocal Gender"
id iv_language_info
shot TC-173-4
tap 1200 180 --on "Vocal Gender"
id layout_vocal_gender_dropdown
shot TC-173-5
tap 1800 467 --on "Estimated song length"
# read: els tv_vocal_gender_value
id layout_language_dropdown
shot TC-173-6
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
shot TC-173-7
tap 1750 1022 --on "Charge 5 credits per song"
# read: els tv_language_value
shot TC-173-8
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
```

## TC-175
No list: it used `drag` at coordinates, which cannot be checked when played back. 6 presses, 2 at coordinates.
```
drag 2230 200 2230 750   # at coordinates: look after it
drag 2230 200 2230 750   # at coordinates: look after it
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
id btn_generate
shot TC-175-1
id btn_go_to_my_ai_music
shot TC-175-2
shot TC-175-3
shot TC-175-4
# read: els tv_credit
# read: els tv_my_music_header_date
shot TC-175-5
```

## TC-176
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 57 presses, 27 at coordinates.
```
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
id layout_genre_pill
lbl Acoustic
id layout_mood_pill
# read: els tv_tag_chip
id layout_mood_pill
id layout_reference_image_empty
tap 198 830 --on source_image_view
tap 540 830 --on album_area
lbl Next
id switch_vocal
shot TC-176-1
hidekb
id layout_genre_pill
# read: els tv_tag_chip
tap 423 1020 --on Ambient
id layout_mood_pill
# read: els tv_tag_chip
tap 379 1020 --on Dark
id layout_mood_pill
fingerdrag 540 1700 540 700 10   # at coordinates: look after it
fingerdrag 540 1700 540 700 10   # at coordinates: look after it
id layout_vocal_gender_dropdown
shot TC-176-2
tap 640 1238 --on Settings
id layout_language_dropdown
shot TC-176-3
tap 600 1398 --on "Vocal Gender"
fingerdrag 452 1639 197 1639 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 278 1819 454 1819 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 219 1639 195 1639 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 219 1639 195 1639 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 219 1639 195 1639 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 219 1639 195 1639 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 219 1639 195 1639 10   # at coordinates: look after it
# read: els tv_length_value
fingerdrag 219 1639 195 1639 10   # at coordinates: look after it
shot TC-176-4
tap 197 1639 --on 19.0
# read: els tv_length_value
tap 193 1639 --on 19.0
# read: els tv_length_value
tap 201 1639 --on 19.0
# read: els tv_length_value
tap 189 1639 --on 19.0
# read: els tv_length_value
shot TC-176-5
shot TC-176-6
drag 2230 750 2230 150   # at coordinates: look after it
drag 2230 750 2230 150   # at coordinates: look after it
drag 2230 750 2230 150   # at coordinates: look after it
shot TC-176-7
drag 2230 200 2230 500   # at coordinates: look after it
shot TC-176-8
shot TC-176-9
fingerdrag 1050 600 1050 1700 8   # at coordinates: look after it
shot TC-176-10
fingerdrag 540 1700 540 700 10   # at coordinates: look after it
fingerdrag 540 1700 540 700 10   # at coordinates: look after it
# read: els slider_length
fingerdrag 219 1639 185 1639 10   # at coordinates: look after it
# read: els tv_length_value
# read: els slider_length
fingerdrag 208 1639 175 1639 10   # at coordinates: look after it
# read: els tv_length_value
# read: els slider_length
fingerdrag 202 1639 168 1639 10   # at coordinates: look after it
# read: els tv_length_value
# read: els slider_length
fingerdrag 191 1639 180 1639 10   # at coordinates: look after it
# read: els tv_length_value
# read: els slider_length
fingerdrag 202 1639 172 1639 10   # at coordinates: look after it
# read: els tv_length_value
shot TC-176-11
drag 2230 200 2230 800   # at coordinates: look after it
drag 2230 200 2230 800   # at coordinates: look after it
shot TC-176-12
drag 2230 750 2230 150   # at coordinates: look after it
drag 2230 750 2230 150   # at coordinates: look after it
drag 2230 750 2230 150   # at coordinates: look after it
shot TC-176-13
shot TC-176-14
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
```

## TC-177
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 7 presses, 2 at coordinates.
```
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
# read: els slider_song
fingerdrag 296 1639 60 1639 8   # at coordinates: look after it
shot TC-177-1
fingerdrag 278 1725 60 1725 8   # at coordinates: look after it
# read: els tv_generate_credit
id btn_generate
shot TC-177-2
shot TC-177-3
shot TC-177-4
id btn_go_to_my_ai_music
# read: els tv_my_music_header_date
shot TC-177-5
id iv_my_music_back
# read: els tv_credit
```

## TC-181
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 6 presses, 2 at coordinates.
```
id tv_my_music_manage
shot TC-181-1
tap 2118 426 --on "1. A short instrumental acoustic guitar piece, warm and relaxing."
# read: els manage_count
shot TC-181-2
id tv_my_music_select_all
fingerdrag 1300 860 1300 400 6   # at coordinates: look after it
fingerdrag 1300 860 1300 400 6   # at coordinates: look after it
shot TC-181-3
id tv_my_music_cancel
shot TC-181-4
```

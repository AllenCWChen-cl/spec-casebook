# Last routes of segment R2-b: 7 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-031
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 4 at coordinates.
```
id layout_add_reference_image
shot TC-031-1
# read: els mediaPickerStoryboardTip
tap 198 1750 --on album_area
tap 198 780 --on album_area
tap 540 780 --on album_area
tap 198 1100 --on album_area
tap 198 1440 --on album_area
tap 540 1440 --on album_area
tap 880 1440 --on album_area
wait 1
shot TC-031-2
# read: els mediaPickerStoryboardTip
tap 540 1750 --on album_area
shot TC-031-3
shot TC-031-4
lbl Next
shot TC-031-5
# read: els tv_reference_image_title
fingerdrag 900 1340 100 1340 12   # at coordinates: look after it
wait 1
shot TC-031-6
fingerdrag 900 1340 100 1340 12   # at coordinates: look after it
wait 1
shot TC-031-7
fingerdrag 200 1340 1000 1340 8   # at coordinates: look after it
fingerdrag 200 1340 1000 1340 8   # at coordinates: look after it
wait 1
```

## TC-032
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 3 presses, 1 at coordinates.
```
tap 449 1250 --on iv_reference_image_close
shot TC-032-1
# read: els reference
fingerdrag 900 1340 350 1340 12   # at coordinates: look after it
shot TC-032-2
# read: els reference_image_close
tap 571 1250 --on iv_reference_image_close
shot TC-032-3
# read: els tv_reference_image_title
```

## TC-041
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 9 at coordinates.
```
id layout_language_dropdown
shot TC-041-1
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-2
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-3
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-4
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-5
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
shot TC-041-6
tap 600 1000 --on "Describe your idea"
shot TC-041-7
# read: els tv_language_value
id layout_language_dropdown
shot TC-041-8
tap 200 1360 --on Settings
shot TC-041-9
# read: els tv_language_value
```

## TC-047
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 9 presses, 7 at coordinates.
```
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
# read: els et_prompt
# read: els slider_song
shot TC-047-1
fingerdrag 279 1725 40 1725 12   # at coordinates: look after it
shot TC-047-2
fingerdrag 105 1725 279 1725 10   # at coordinates: look after it
shot TC-047-3
fingerdrag 279 1725 453 1725 10   # at coordinates: look after it
shot TC-047-4
fingerdrag 453 1725 627 1725 10   # at coordinates: look after it
shot TC-047-5
fingerdrag 627 1725 801 1725 10   # at coordinates: look after it
shot TC-047-6
fingerdrag 801 1725 975 1725 10   # at coordinates: look after it
shot TC-047-7
fingerdrag 975 1725 1070 1725 6   # at coordinates: look after it
shot TC-047-8
```

## TC-043
No list: it needs app-language. 5 presses, 1 at coordinates.
```
launch --lang ja-JP
shot TC-043-1
# by hand: a language change (locale status)
id layout_ai_magic
fingerdrag 540 1900 540 500 12   # at coordinates: look after it
shot TC-043-2
tap 290 1570 --on "AI 音楽生成"
shot TC-043-3
id switch_vocal
shot TC-043-4
# read: els tv_language
# read: els tv_vocal_gender
shot TC-043-5
```

## TC-044
No list: it needs app-language. 5 presses, 1 at coordinates.
```
launch --lang ru-RU
shot TC-044-1
id layout_ai_magic
wait 6
fingerdrag 540 1900 540 500 12   # at coordinates: look after it
wait 3
shot TC-044-2
tap 290 1570 --on "ИИ-Генератор музыки"
shot TC-044-3
id switch_vocal
shot TC-044-4
# read: els tv_language_value
# read: els tv_generate
```

## TC-045
No list: it needs app-language. 9 presses, 1 at coordinates.
```
launch --lang ar-SA
shot TC-045-1
id layout_ai_magic
wait 6
fingerdrag 540 1900 540 500 12   # at coordinates: look after it
wait 3
shot TC-045-2
tap 290 1570 --on "مولد موسيقى AI"
id switch_vocal
shot TC-045-3
# read: els tv_language_value
# read: els tv_generate_credit
launch --lang en
# by hand: a language change (locale status)
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-045-4
```

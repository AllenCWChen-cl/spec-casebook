# Last routes of segment R2-e: 16 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-088
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 30 presses, 13 at coordinates.
```
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
shot TC-088-1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-2
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-3
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-4
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-5
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-6
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-7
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-088-8
tap 600 938 --on Theme
shot TC-088-9
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-088-10
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-088-11
```

## TC-089
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 5 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-089-1
tap 600 938 --on Theme
shot TC-089-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-089-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-089-4
```

## TC-090
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 5 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-090-1
tap 600 1050 --on "Import Reference Image(0/10)"
shot TC-090-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-090-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-090-4
```

## TC-091
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 5 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-091-1
tap 600 1050 --on "Import Reference Image(0/10)"
shot TC-091-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-091-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-091-4
```

## TC-094
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-094-1
tap 600 945 --on Theme
shot TC-094-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-094-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-094-4
```

## TC-095
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-095-1
tap 600 945 --on Theme
shot TC-095-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-095-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-095-4
```

## TC-096
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-096-1
tap 600 1058 --on "Import Reference Image(0/10)"
shot TC-096-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-096-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-096-4
```

## TC-097
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-097-1
tap 600 1058 --on "Import Reference Image(0/10)"
shot TC-097-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-097-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-097-4
```

## TC-098
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-098-1
tap 600 1171 --on "Add images to shape your music’s style and mood."
shot TC-098-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-098-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-098-4
```

## TC-099
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-099-1
tap 600 1171 --on "Add images to shape your music’s style and mood."
shot TC-099-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-099-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-099-4
```

## TC-100
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-100-1
tap 600 1284 --on "Describe your idea"
shot TC-100-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-100-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-100-4
```

## TC-101
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-101-1
tap 600 1284 --on "Describe your idea"
shot TC-101-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-101-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-101-4
```

## TC-102
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-102-1
tap 600 1397 --on Settings
shot TC-102-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-102-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-102-4
```

## TC-103
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-103-1
tap 600 1397 --on Settings
shot TC-103-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-103-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-103-4
```

## TC-104
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 21 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-104-1
tap 600 1510 --on "Vocal Gender"
shot TC-104-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-104-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-104-4
```

## TC-105
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 7 at coordinates.
```
id iv_my_music_back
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
setval et_prompt A pop song about a summer trip with friends
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-105-1
tap 600 1510 --on "Vocal Gender"
shot TC-105-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-105-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-105-4
```

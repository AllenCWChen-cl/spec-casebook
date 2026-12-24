# Last routes of segment R2-d: 18 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-068
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 6 at coordinates.
```
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
shot TC-068-1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
id layout_vocal_gender_dropdown
shot TC-068-2
back
shot TC-068-3
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
id layout_language_dropdown
shot TC-068-4
fingerdrag 700 1500 700 1100   # at coordinates: look after it
shot TC-068-5
fingerdrag 700 1100 700 1500   # at coordinates: look after it
tap 560 885 --on Genre
shot TC-068-6
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 60
shot TC-068-7
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-068-8
```

## TC-069
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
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
shot TC-069-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-069-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-069-3
```

## TC-070
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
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
shot TC-070-1
tap 600 998 --on "Describe your idea"
shot TC-070-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-070-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-070-4
```

## TC-071
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 2 at coordinates.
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
shot TC-071-1
tap 600 998 --on "Describe your idea"
shot TC-071-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-071-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-071-4
```

## TC-072
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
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
shot TC-072-1
tap 600 1111 --on "Import Reference Image(0/10)"
shot TC-072-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-072-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-072-4
```

## TC-073
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 2 at coordinates.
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
shot TC-073-1
tap 600 1111 --on "Import Reference Image(0/10)"
shot TC-073-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-073-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-073-4
```

## TC-074
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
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
shot TC-074-1
tap 600 1224 --on "Add images to shape your music’s style and mood."
shot TC-074-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-074-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-074-4
```

## TC-075
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 2 at coordinates.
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
shot TC-075-1
tap 600 1224 --on "Add images to shape your music’s style and mood."
shot TC-075-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-075-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-075-4
```

## TC-076
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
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
shot TC-076-1
tap 600 1337 --on Settings
shot TC-076-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-076-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-076-4
```

## TC-077
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 2 at coordinates.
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
shot TC-077-1
tap 600 1337 --on Settings
shot TC-077-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-077-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-077-4
```

## TC-078
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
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
shot TC-078-1
tap 600 1450 --on "Vocal Gender"
shot TC-078-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-078-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-078-4
```

## TC-079
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 2 at coordinates.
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
shot TC-079-1
tap 600 1450 --on "Vocal Gender"
shot TC-079-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-079-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-079-4
```

## TC-080
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 3 at coordinates.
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
shot TC-080-1
tap 600 1202 --on "Add images to shape your music’s style and mood."
shot TC-080-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-080-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-080-4
```

## TC-081
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 3 at coordinates.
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
shot TC-081-1
tap 600 1202 --on "Add images to shape your music’s style and mood."
shot TC-081-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-081-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-081-4
```

## TC-082
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 3 at coordinates.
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
shot TC-082-1
tap 600 1315 --on "Describe your idea"
shot TC-082-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-082-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-082-4
```

## TC-083
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 3 at coordinates.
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
shot TC-083-1
tap 600 1315 --on "Describe your idea"
shot TC-083-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-083-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-083-4
```

## TC-086
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 3 at coordinates.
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
shot TC-086-1
tap 600 1541 --on "Vocal Gender"
shot TC-086-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-086-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-086-4
```

## TC-087
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 35 presses, 7 at coordinates.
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
shot TC-087-1
tap 600 1541 --on "Vocal Gender"
shot TC-087-2
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-087-3
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-087-4
id iv_my_music_back
shot TC-087-5
id iv_back
?tapif [AID]TimeLine_Home
?tapif Later
lbl Mine
id credit_point_textview
id btn_detail
shot TC-087-6
fingerdrag 540 1900 540 700   # at coordinates: look after it
shot TC-087-7
fingerdrag 540 1900 540 700   # at coordinates: look after it
shot TC-087-8
fingerdrag 540 1900 540 700   # at coordinates: look after it
shot TC-087-9
fingerdrag 540 1900 540 700   # at coordinates: look after it
shot TC-087-10
back
back
lbl Home
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
# by hand: a Wi-Fi change (wifi status)
# by hand: a log pull (pull-logs R1-d)
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
shot TC-087-11
```

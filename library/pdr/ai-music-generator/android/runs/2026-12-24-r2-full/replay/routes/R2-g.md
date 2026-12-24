# Last routes of segment R2-g: 6 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-121
No list: it used `drag` at coordinates, which cannot be checked when played back. 14 presses, 13 at coordinates.
```
id iv_history
shot TC-121-1
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-2
drag 540 2100 540 600   # at coordinates: look after it
shot TC-121-3
shot TC-121-4
```

## TC-123
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
```
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
id iv_history
tap 87 684 --on layout_my_music_song_leading
shot TC-123-1
fingerdrag 900 845 400 845   # at coordinates: look after it
shot TC-123-2
tap 87 684 --on 25135.0
shot TC-123-3
tap 87 684 --on 25636.0
shot TC-123-4
tap 87 1007 --on layout_my_music_song_leading
shot TC-123-5
tap 87 684 --on layout_my_music_song_leading
fingerdrag 900 845 400 845   # at coordinates: look after it
shot TC-123-6
tap 87 684 --on 23674.0
shot TC-123-7
tap 87 684 --on 24576.0
shot TC-123-8
tap 87 1007 --on layout_my_music_song_leading
shot TC-123-9
```

## TC-127
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 9 presses, 1 at coordinates.
```
id iv_history
tap 1012 1564 --on iv_my_music_song_more
tap 230 1829 --on action_bar_root
shot TC-127-1
fingerdrag 950 2060 150 2060   # at coordinates: look after it
shot TC-127-2
lbl "File Manager +"
shot TC-127-3
lbl Downloads
lbl Save
shot TC-127-4
lbl "2. A cheerful ukulele"
shot TC-127-5
lbl Stop
```

## TC-156
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 31 presses, 11 at coordinates.
```
id iv_my_music_back
setval et_prompt "A cheerful ukulele tune about a picnic"
hidekb
fingerdrag 113 1735 290 1735   # at coordinates: look after it
shot TC-156-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-156-2
?tapif "Go to My AI Music"
shot TC-156-3
shot TC-156-4
id iv_my_music_back
setval et_prompt "A smooth evening song about city lights in the rain"
hidekb
id layout_genre_pill
shot TC-156-5
fingerdrag 540 1380 540 1080   # at coordinates: look after it
fingerdrag 540 1380 540 1080   # at coordinates: look after it
lbl Jazz
id layout_genre_pill
shot TC-156-6
id switch_vocal
id layout_vocal_gender_dropdown
tap 641 1388 --on Settings
id layout_language_dropdown
shot TC-156-7
tap 600 1001 --on "Describe your idea"
fingerdrag 113 1791 284 1791   # at coordinates: look after it
fingerdrag 540 1500 540 1100   # at coordinates: look after it
shot TC-156-8
fingerdrag 200 1639 267 1639   # at coordinates: look after it
fingerdrag 200 1639 272 1639   # at coordinates: look after it
fingerdrag 200 1639 262 1639   # at coordinates: look after it
fingerdrag 284 1819 455 1819   # at coordinates: look after it
shot TC-156-9
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-156-10
?tapif "Go to My AI Music"
shot TC-156-11
shot TC-156-12
tap 365 544 --on "Copy & Generate"
shot TC-156-13
id layout_genre_pill
shot TC-156-14
fingerdrag 540 1380 540 1080   # at coordinates: look after it
fingerdrag 540 1380 540 1080   # at coordinates: look after it
shot TC-156-15
```

## TC-159
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 2 at coordinates.
```
id iv_history
tap 365 544 --on "Copy & Generate"
fingerdrag 540 1500 540 1100   # at coordinates: look after it
fingerdrag 455 1819 60 1819   # at coordinates: look after it
shot TC-159-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-159-2
?tapif "Go to My AI Music"
shot TC-159-3
shot TC-159-4
id iv_my_music_back
id iv_history
shot TC-159-5
```

## TC-133
No list: it used a log pull. 10 presses.
```
shot TC-133-1
tap 1012 684 --on iv_my_music_song_more
tap 230 2097 --on action_bar_root
shot TC-133-2
tap 731 1343 --on action_bar_root
shot TC-133-3
id iv_my_music_back
id iv_history
shot TC-133-4
id iv_my_music_home
lbl Mine
shot TC-133-5
# by hand: a log pull (pull-logs R1-g)
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
# by hand: a log capture (logcat status)
shot TC-133-6
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
shot TC-133-7
```

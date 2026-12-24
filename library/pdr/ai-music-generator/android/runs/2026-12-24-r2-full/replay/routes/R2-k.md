# Last routes of segment R2-k: 2 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-066
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 2 at coordinates.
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
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
fingerdrag 230 1735 30 1735   # at coordinates: look after it
fingerdrag 380 1554 30 1554   # at coordinates: look after it
shot TC-066-1
# read: els tv_
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-066-2
shot TC-066-3
shot TC-066-4
# read: els tv_my_music
id iv_my_music_back
shot TC-066-5
shot TC-066-6
tap 540 1880 --on "Describe your idea"
shot TC-066-7
shot TC-066-8
```

## TC-067
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 2 at coordinates.
```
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
shot TC-067-1
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
fingerdrag 230 1735 30 1735   # at coordinates: look after it
fingerdrag 380 1554 30 1554   # at coordinates: look after it
# read: els tv_
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
# read: els tv_my_music_header_date
shot TC-067-2
# read: els tv_my_music_song
id iv_my_music_back
shot TC-067-3
shot TC-067-4
```

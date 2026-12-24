# Last routes of segment R2-c: 6 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-049
No list: it used a screen recording. 4 presses.
```
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
shot TC-049-1
# by hand: a screen recording (record start)
id btn_generate
shot TC-049-2
shot TC-049-3
lbl "Go to My AI Music"
shot TC-049-4
# by hand: a screen recording (record stop TC-049-dialog)
```

## TC-051
No list: it waited up to 400 s for a result (a generation). 4 presses.
```
waitfor "Copy & Generate" --timeout 400
shot TC-051-1
shot TC-051-2
shot TC-051-3
id iv_my_music_back
shot TC-051-4
id layout_credit
shot TC-051-5
back
shot TC-051-6
id btn_detail
shot TC-051-7
```

## TC-055
No list: a `tap` hit a spot with no element recorded under it. 11 presses, 2 at coordinates.
```
back
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
shot TC-055-1
id btn_generate
waitfor btn_generating_cancel --timeout 20
shot TC-055-2
tap 239 2332   # at coordinates: look after it
shot TC-055-3
fingerdrag 540 1400 540 200 4   # at coordinates: look after it
shot TC-055-4
launch --lang en
shot TC-055-5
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
shot TC-055-6
shot TC-055-7
```

## TC-057
No list: it used `burst` at coordinates, which cannot be checked when played back. 7 presses, 1 at coordinates.
```
back
back
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
tap 105 1725 --on 1.0
shot TC-057-1
burst 540 2039 2   # at coordinates: look after it
shot TC-057-2
id btn_go_to_my_ai_music
shot TC-057-3
shot TC-057-4
```

## TC-063
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 2 at coordinates.
```
back
setval et_prompt "A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumen"
hidekb
fingerdrag 975 1725 30 1725 8   # at coordinates: look after it
fingerdrag 105 1725 30 1725 4   # at coordinates: look after it
tap 455 1545 --on 150.0
shot TC-063-1
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 60
shot TC-063-2
id btn_go_to_my_ai_music
shot TC-063-3
shot TC-063-4
shot TC-063-5
```

## TC-216
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 32 presses, 3 at coordinates.
```
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
fingerdrag 279 1725 30 1725 5   # at coordinates: look after it
id layout_reference_image_empty
wait 4
tap 880 830 --on album_area
tap 198 830 --on source_image_view
tap 540 830 --on album_area
lbl Next
wait 4
shot TC-216-1
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120
shot TC-216-2
id btn_go_to_my_ai_music
shot TC-216-3
back
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120
shot TC-216-4
id btn_go_to_my_ai_music
shot TC-216-5
back
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120
shot TC-216-6
id btn_go_to_my_ai_music
shot TC-216-7
back
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120
shot TC-216-8
id btn_go_to_my_ai_music
shot TC-216-9
back
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120
shot TC-216-10
id btn_go_to_my_ai_music
shot TC-216-11
back
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120
shot TC-216-12
id btn_go_to_my_ai_music
shot TC-216-13
back
id layout_credit
?tapif Details
shot TC-216-14
fingerdrag 540 1900 540 700 10   # at coordinates: look after it
shot TC-216-15
fingerdrag 540 900 540 2000 10   # at coordinates: look after it
shot TC-216-16
back
?tapif Details
shot TC-216-17
```

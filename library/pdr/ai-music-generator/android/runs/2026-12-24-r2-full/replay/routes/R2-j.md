# Last routes of segment R2-j: 2 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-203
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 25 presses, 7 at coordinates.
```
fingerdrag 900 2050 700 2050 15   # at coordinates: look after it
# read: els playingTime
shot TC-203-1
fingerdrag 900 2050 850 2050 10   # at coordinates: look after it
# read: els playingTime
shot TC-203-2
lbl Audio
lbl "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
id iv_history
waitfor Generated --timeout 30
tap 910 684 --on iv_my_music_song_add
shot TC-203-3
shot TC-203-4
tap 1000 1583 --on ok_btn
shot TC-203-5
# by hand: a screen recording (record start)
tap 540 1455 --on [AID]TimeLine_Play
shot TC-203-6
# by hand: a screen recording (record stop TC-203-play)
tap 540 1455 --on "Double tap on preview to watch your video at full screen."
# read: els playingTime
lbl [AID]TimeLine_Play
shot TC-203-7
# read: els playingTime
# read: els TimeLine_P
# read: els playingTime
lbl [AID]TimeLine_Play
shot TC-203-8
# read: els playingTime
# read: els TimeLine_P
# read: els TimeLine_Play
lbl [AID]TimeLine_Play
# read: els playingTime
lbl [AID]TimeLine_Play
shot TC-203-9
# read: els playingTime
# read: els TimeLine_P
lbl [AID]TimeLine_Play
# read: els playingTime
fingerdrag 100 2050 1050 2050 6   # at coordinates: look after it
fingerdrag 100 2050 1050 2050 6   # at coordinates: look after it
fingerdrag 100 2050 1050 2050 6   # at coordinates: look after it
fingerdrag 100 2050 1050 2050 6   # at coordinates: look after it
fingerdrag 100 2050 1050 2050 6   # at coordinates: look after it
# read: els playingTime
# read: els master_mute
id master_mute_text
shot TC-203-10
# read: els playingTime
lbl [AID]TimeLine_Play
shot TC-203-11
# read: els playingTime
# read: els TimeLine_P
lbl [AID]TimeLine_Play
# read: els playing
id btn_undo
shot TC-203-12
id btn_undo
shot TC-203-13
id btn_undo
shot TC-203-14
```

## TC-136
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 3 at coordinates.
```
fingerdrag 1000 2230 200 2230 10   # at coordinates: look after it
shot TC-136-1
# read: els tool_entry_label
# read: els playingTime
fingerdrag 1000 2230 200 2230 10   # at coordinates: look after it
shot TC-136-2
# read: els tool_entry_label
lbl Replace
shot TC-136-3
fingerdrag 900 438 300 438 10   # at coordinates: look after it
shot TC-136-4
back
id btn_home
id layout_project
shot TC-136-5
lbl Mine
shot TC-136-6
# by hand: a log pull (pull-logs R1-j)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
```

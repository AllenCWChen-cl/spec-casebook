# Last routes of segment R9-g: 14 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-065
No list: it waited up to 120 s for a result (a generation). 3 presses.
```
id btn_save_menu
shot TC-065-1
lbl [AID]ConfirmDialog_OK
shot TC-065-2
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-068
No list: it waited up to 120 s for a result (a generation). 3 presses.
```
id btn_save_menu
shot TC-068-1
lbl [AID]ConfirmDialog_OK
shot TC-068-2
lbl Produce
waitfor "Saved to Gallery|Error|failed|missing" --timeout 120
```

## TC-066
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 10 presses, 2 at coordinates.
```
id home_button
id layout_project
scrollto "Project 12-21(3)"
lbl "Project 12-21(3)"
lbl [AID]TimeLine_Play
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-066-preview)
id btn_save_menu
shot TC-066-1
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-069
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 10 presses, 2 at coordinates.
```
id home_button
id layout_project
scrollto "Project 12-21(4)"
lbl "Project 12-21(4)"
lbl [AID]TimeLine_Play
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-069-preview)
id btn_save_menu
shot TC-069-1
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-071
No list: it waited up to 120 s for a result (a generation). 3 presses.
```
id btn_save_menu
shot TC-071-1
lbl [AID]ConfirmDialog_OK
shot TC-071-2
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
shot TC-071-3
```

## TC-072
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 6 at coordinates.
```
id home_button
id layout_project
scrollto "Project 12-21(2)"
lbl "Project 12-21(2)"
lbl [AID]TimeLine_Play
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-072-preview)
id btn_save_menu
shot TC-072-1
lbl [AID]Produce_Back
shot TC-072-2
fingerdrag 200 1950 1050 1950 8   # at coordinates: look after it
fingerdrag 200 1950 1050 1950 8   # at coordinates: look after it
fingerdrag 200 1950 1050 1950 8   # at coordinates: look after it
pinch 540 1590 400 100   # at coordinates: look after it
shot TC-072-3
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-072-preview)
id btn_save_menu
shot TC-072-4
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-081
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 4 at coordinates.
```
id back_button
lbl [AID]TimeLineVideo_U_20250224163404216.mp4
shot TC-081-1
fingerdrag 897 1590 805 1590 15   # at coordinates: look after it
shot TC-081-2
fingerdrag 900 1810 600 1810 20   # at coordinates: look after it
shot TC-081-3
lbl Split
shot TC-081-4
id btn_delete
fingerdrag 300 1810 1000 1810 10   # at coordinates: look after it
fingerdrag 300 1810 1000 1810 10   # at coordinates: look after it
shot TC-081-5
id btn_save_menu
shot TC-081-6
lbl [AID]ConfirmDialog_OK
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-074
No list: it waited up to 120 s for a result (a generation). 3 presses.
```
id btn_save_menu
shot TC-074-1
lbl [AID]ConfirmDialog_OK
shot TC-074-2
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-075
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 10 presses, 2 at coordinates.
```
id home_button
id layout_project
scrollto "Project 12-21(5)"
lbl "Project 12-21(5)"
lbl [AID]TimeLine_Play
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-075-preview)
id btn_save_menu
shot TC-075-1
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-077
No list: it waited up to 120 s for a result (a generation). 3 presses.
```
id btn_save_menu
shot TC-077-1
lbl [AID]ConfirmDialog_OK
shot TC-077-2
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-078
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 10 presses, 2 at coordinates.
```
id home_button
id layout_project
scrollto "Project 12-21(6)"
lbl "Project 12-21(6)"
lbl [AID]TimeLine_Play
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-078-preview)
id btn_save_menu
shot TC-078-1
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-082
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 1 at coordinates.
```
id home_button
id layout_home
lbl "New Project"
tap 500 1060 --on 00:07
lbl Next
lbl Text
shot TC-082-1
lbl "Add Text"
shot TC-082-2
tap 540 300 --on "Swipe anywhere on the preview to move the selected object, or pinch to resize and rotate it."
id btn_ok
tap 540 1950 --on "Add Music"
shot TC-082-3
tap 80 156 --on action_back
shot TC-082-4
fingerdrag 950 2200 150 2200 12   # at coordinates: look after it
lbl Sticker
shot TC-082-5
tap 984 2085 --on library_unit_layout
tap 1000 1490 --on searchCheck
shot TC-082-6
shot TC-082-7
id btn_save_menu
shot TC-082-8
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

## TC-083
No list: it waited up to 120 s for a result (a generation). 26 presses.
```
id home_button
id layout_home
lbl "Image to Video"
lbl "Try It Now"
id importTile
wait 3
?tapif Continue
expect Camera
tap 199 1095 --on source_image_view
wait 3
expect Replace
setval etPrompt "The camera slowly circles the pink bottle on the desk as soft light moves across it"
hidekb
id tvModelName
wait 2
scrollto "Vidu Q2"
lbl "Vidu Q2"
wait 2
expect "Vidu Q2"
shot TC-083-1
id tvGenerateLabel
shot TC-083-2
lbl View
shot TC-083-3
lbl "Full Editor"
shot TC-083-4
id btn_save_menu
shot TC-083-5
lbl [AID]ConfirmDialog_OK
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
id home_button
shot TC-083-6
lbl Close
id layout_home
id iv_menu
shot TC-083-7
id iv_menu
scrollto [AID]remove_aigc_watermark
lbl [AID]remove_aigc_watermark
shot TC-083-8
id button_aigc_watermark_info_got_it
id remove_aigc_watermark_switch
shot TC-083-9
```

## TC-158
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 1 at coordinates.
```
back
id layout_project
tap 540 700 --on "Project 12-21"
lbl [AID]TimeLine_Play
shot TC-158-1
fingerdrag 300 1950 1000 1950 10   # at coordinates: look after it
# by hand: a screen recording (record start)
lbl [AID]TimeLine_Play
# by hand: a screen recording (record stop TC-158-preview)
id btn_save_menu
shot TC-158-2
lbl Produce
waitfor "Saved to Gallery|Error|failed" --timeout 120
```

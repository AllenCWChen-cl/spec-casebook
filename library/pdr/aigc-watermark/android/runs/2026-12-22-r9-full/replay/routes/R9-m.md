# Last routes of segment R9-m: 7 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-304
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 2 at coordinates.
```
lbl "New Project"
shot TC-304-1
tap 538 1097 --on 00:07
shot TC-304-2
lbl Next
?tapif "Got it"
shot TC-304-3
tap 507 2250 --on Text
lbl "Add Text"
lbl Keyboard
setval editText "Hello, this is a test of the AI voice."
id btn_ok
shot TC-304-4
fingerdrag 950 2250 150 2250   # at coordinates: look after it
fingerdrag 950 2250 300 2250   # at coordinates: look after it
shot TC-304-5
tap 547 2210 --on "Text to  Speech"
shot TC-304-6
```

## TC-306
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 30 presses, 1 at coordinates.
```
id iv_info
shot TC-306-1
tap 540 1500 --on Sophie
id tab_my_voices
shot TC-306-2
id tab_casual_voice
shot TC-306-3
id tts_adjust_button
shot TC-306-4
id play
tap 800 1740 --on 9.0
tap 300 1909 --on 9.0
shot TC-306-5
fingerdrag 540 1909 900 1909   # at coordinates: look after it
id btn_reset_area
shot TC-306-6
id apply_btn
id tab_professional_voice
id drop_down_menu
shot TC-306-7
lbl "English (US)"
id iv_tts_filter
shot TC-306-8
lbl Female
id apply_btn
shot TC-306-9
id iv_tts_filter
id reset_btn
id apply_btn
lbl Aaron
shot TC-306-10
lbl Peter
lbl Alex
lbl Ryan
lbl Daniel
lbl Sam
tap 300 1935 --on Sophie
lbl Sophie
id btn_checkbox
shot TC-306-11
id btn_checkbox
shot TC-306-12
```

## TC-328
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 6 presses, 3 at coordinates.
```
fingerdrag 950 2250 150 2250   # at coordinates: look after it
fingerdrag 950 2250 150 2250   # at coordinates: look after it
fingerdrag 950 2250 150 2250   # at coordinates: look after it
shot TC-328-1
lbl Portrait
shot TC-328-2
tap 740 1960 --on "AI Style Transfer"
shot TC-328-3
lbl "AI Cartoon"
shot TC-328-4
```

## TC-330
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 2 at coordinates.
```
lbl "AI Anime"
lbl Custom
shot TC-330-1
hidekb
back
shot TC-330-2
lbl Favorites
shot TC-330-3
lbl "AI Cartoon"
fingerdrag 900 1032 200 1032   # at coordinates: look after it
fingerdrag 900 1550 300 1550   # at coordinates: look after it
lbl "AI Sketch"
shot TC-330-4
id btn_info
shot TC-330-5
id iv_close
lbl "Tempo Effects"
shot TC-330-6
tap 989 1263 --on btn_compare
shot TC-330-7
tap 989 1114 --on fragment_container_font
shot TC-330-8
id btn_cancel
shot TC-330-9
id btn_undo
shot TC-330-10
lbl Portrait
tap 740 1960 --on "AI Style Transfer"
lbl "AI Cartoon"
shot TC-330-11
tap 989 1259 --on btn_compare
shot TC-330-12
tap 989 1110 --on btn_report
shot TC-330-13
id top_bar_btn_back
shot TC-330-14
id btn_none
```

## TC-334
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 4 presses, 1 at coordinates.
```
lbl Portrait
shot TC-334-1
tap 740 1960 --on "AI Style Transfer"
shot TC-334-2
shot TC-334-3
fingerdrag 900 1550 300 1550   # at coordinates: look after it
lbl "AI Sketch"
shot TC-334-4
```

## TC-336
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 3 at coordinates.
```
id btn_info
shot TC-336-1
id iv_close
id btn_info
id tv_continue
lbl "Tempo Effects"
fingerdrag 300 1550 900 1550   # at coordinates: look after it
shot TC-336-2
shot TC-336-3
lbl "AI Cartoon"
lbl "AI Anime"
fingerdrag 300 1550 900 1550   # at coordinates: look after it
lbl Favorites
shot TC-336-4
fingerdrag 900 1550 300 1550   # at coordinates: look after it
lbl "AI Sketch"
shot TC-336-5
tap 989 1259 --on btn_compare
shot TC-336-6
tap 989 1110 --on btn_report
shot TC-336-7
id top_bar_btn_back
id btn_none
shot TC-336-8
```

## TC-339
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 5 presses, 1 at coordinates.
```
lbl Portrait
tap 740 1960 --on "AI Style Transfer"
fingerdrag 900 1550 300 1550   # at coordinates: look after it
lbl "AI Sketch"
shot TC-339-1
back
shot TC-339-2
```

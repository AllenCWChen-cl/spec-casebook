# Last routes of segment R9-e: 3 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-012
No list: it waited up to 420 s for a result (a generation). 20 presses.
```
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
shot TC-012-1
back
lbl "AI Magic"
scrollto "Text To Video"
shot TC-012-2
tap 291 1143 --on "Text To Video"
waitfor "Try It Now|Generate" --timeout 40
?tapif "Try It Now"
shot TC-012-3
id btn_try_it_now
waitfor Generate --timeout 40
lbl "Kling 4.0"
scrollto "Kling O3"
shot TC-012-4
scrollto "Kling 4.0"
shot TC-012-5
scrollto "Kling O3"
lbl "Kling O3"
setval etv_input "A red kite flying over a green hill on a sunny day, gentle wind"
hidekb
shot TC-012-6
lbl Generate
waitfor View --timeout 420
lbl View
shot TC-012-7
lbl Save
shot TC-012-8
```

## TC-013
No list: it waited up to 480 s for a result (a generation). 13 presses.
```
back
lbl "Create another one"
?tapif "Try It Now"
waitfor Generate --timeout 40
lbl "Kling O3"
scrollto "Veo 3.1"
lbl "Veo 3.1"
setval etv_input "A lighthouse on a rocky coast at sunset, waves rolling in, seagulls flying"
hidekb
lbl 9:16
shot TC-013-1
lbl 16:9
shot TC-013-2
tap 1000 1137 --on iv_settings_confirm
shot TC-013-3
lbl Generate
waitfor View --timeout 480
lbl View
lbl Save
shot TC-013-4
```

## TC-106
No list: it used a log pull. 13 presses.
```
back
lbl "Create another one"
?tapif "Try It Now"
waitfor Generate --timeout 40
lbl "Seedance 2.0"
scrollto "Wan 2.7"
lbl "Wan 2.7"
setval etv_input "A hot air balloon rising over a valley of autumn trees, calm sky"
hidekb
shot TC-106-1
lbl Generate
lbl View
lbl Save
shot TC-106-2
back
back
back
shot TC-106-3
# by hand: a log pull (pull-logs R8-e)
# by hand: a restart of the automation server
# by hand: a log capture (logcat status)
# by hand: a build check
shot TC-106-4
```

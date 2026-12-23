# Last routes of segment R9-a: 2 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-004
No list: it used a log pull. 2 presses.
```
id remove_aigc_watermark_info
shot TC-004-1
id button_aigc_watermark_info_got_it
shot TC-004-2
# by hand: a log pull (pull-logs R8-a)
# by hand: a log capture (logcat status)
# by hand: a log capture (logcat stop)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a log capture (logcat start)
# by hand: a build check
shot TC-004-3
```

## TC-007
No list: it used an app stop. 3 presses.
```
# by hand: an app stop
launch --lang en
waitfor Home --timeout 40
?tapif btn_close
id iv_menu
scrollto "Remove AIGC Watermark"
shot TC-007-1
```

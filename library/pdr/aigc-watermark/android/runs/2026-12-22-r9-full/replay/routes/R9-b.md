# Last routes of segment R9-b: 6 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-009
No list: it waited up to 120 s for a result (a generation). 17 presses.
```
lbl [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-009-1
# read: els Switch
id remove_aigc_watermark_switch
# read: els Switch
shot TC-009-2
back
id layout_premium
shot TC-009-3
lbl "AI Magic"
shot TC-009-4
scrollto "Text to Image"
shot TC-009-5
tap 787 1688 --on "Text to Image"
id section_setting
lbl 1K
lbl 9:16
shot TC-009-6
lbl Apply
id et_prompt
type "A red tulip in a glass vase on a wooden table, photoreal"
hidekb
shot TC-009-7
id btn_generate
waitfor iv_download|download|Save|Error|error --timeout 120
shot TC-009-8
id iv_download
shot TC-009-9
```

## TC-010
No list: it waited up to 120 s for a result (a generation). 16 presses.
```
id iv_close
hidekb
id section_setting
lbl 1K
lbl 16:9
shot TC-010-1
lbl Apply
setval et_prompt "A snowy mountain village with wooden houses at dawn, photoreal"
hidekb
id btn_generate
waitfor tv_description_content --timeout 120
shot TC-010-2
shot TC-010-3
id iv_close
hidekb
id iv_close
lbl "My Artwork"
shot TC-010-4
tap 300 1040 --on layout_normal
shot TC-010-5
tap 290 535 --on card_view
shot TC-010-6
id iv_download
shot TC-010-7
```

## TC-011
No list: it waited up to 120 s for a result (a generation). 13 presses.
```
tap 80 170 --on [AID]TimeLine_Home
lbl "AI Magic"
lbl "AI Magic"
scrollto "Text to Image"
tap 787 1700 --on "Text to Image"
id section_setting
lbl 1K
lbl 1:1
shot TC-011-1
lbl Apply
setval et_prompt "A blue ceramic teapot on a white marble counter, photoreal"
hidekb
id btn_generate
waitfor tv_description_content --timeout 120
shot TC-011-2
id iv_download
shot TC-011-3
```

## TC-048
No list: it used a log pull. 10 presses.
```
id iv_home
lbl Home
id iv_menu
id remove_aigc_watermark_switch
# read: els Switch
shot TC-048-1
lbl "My Artwork"
tap 290 1000 --on "Dec 21"
tap 290 870 --on card_view
shot TC-048-2
id download_button
shot TC-048-3
id iv_home
# by hand: a log pull (pull-logs R8-b)
# by hand: a restart of the automation server
# by hand: a log capture (logcat status)
# by hand: a build check
shot TC-048-4
tap 973 2116 --on Pro
```

## TC-117
No list: it waited up to 240 s for a result (a generation). 1 presses.
```
id btn_generate
shot TC-117-1
waitfor "Session timeout|Try again|error|Error" --timeout 240 --gone "Working our magic"
shot TC-117-2
```

## TC-121
No list: it waited up to 120 s for a result (a generation). 13 presses.
```
back
back
lbl "AI Magic"
scrollto "Text to Image"
tap 787 1700 --on "Text to Image"
id section_setting
lbl 1K
lbl 9:16
shot TC-121-1
lbl Apply
setval et_prompt "A yellow sunflower in a blue ceramic pot on a windowsill, photoreal"
hidekb
id btn_generate
waitfor tv_description_content --timeout 120
shot TC-121-2
id iv_download
shot TC-121-3
```

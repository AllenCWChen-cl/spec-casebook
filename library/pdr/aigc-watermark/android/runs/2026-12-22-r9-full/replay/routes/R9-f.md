# Last routes of segment R9-f: 4 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-014
No list: it needs app-language. 22 presses.
```
id tv_premium
shot TC-014-1
id credit_point_textview
shot TC-014-2
id btn_detail
shot TC-014-3
# read: ledger TC-014
back
id btn_buy_more_credit
shot TC-014-4
tap 214 1300 --on "$2350"
shot TC-014-5
id btn_purchase_credits
shot TC-014-6
tap 540 2114 --on 一鍵購買
shot TC-014-7
lbl 暫時不要
shot TC-014-8
back
lbl Home
id iv_menu
shot TC-014-9
back
lbl "AI Magic"
scrollto "AI Music Generator"
tap 219 1700 --on "AI Music Generator"
lbl "Try It Now"
shot TC-014-10
lbl Cinematic
lbl Acoustic
lbl Elegant
shot TC-014-11
shot TC-014-12
shot TC-014-13
tap 87 668 --on play
shot TC-014-14
shot TC-014-15
tap 87 668 --on play
```

## TC-061
No list: it waited up to 120 s for a result (a generation). 4 presses.
```
lbl Export
shot TC-061-1
id ok_text
shot TC-061-2
lbl Produce
waitfor "Saved to Gallery|Not now|IAP_Back|error" --timeout 120
shot TC-061-3
lbl "Not now"
shot TC-061-4
```

## TC-062
No list: it waited up to 120 s for a result (a generation). 8 presses.
```
id home_button
id iv_menu
id remove_aigc_watermark_switch
shot TC-062-1
back
tap 757 2160 --on Project
shot TC-062-2
lbl "AI Music Generator 12-21"
shot TC-062-3
lbl Export
shot TC-062-4
lbl Produce
waitfor "Not now|Done|IAP_Back" --timeout 120
shot TC-062-5
?tapif "Not now"
```

## TC-063
No list: it used a screen recording. 12 presses.
```
id home_button
lbl "AI Magic"
scrollto "AI Music Generator"
tap 219 1700 --on "AI Music Generator"
?tapif "Try It Now"
lbl Comedy
lbl Christmas
lbl Euphoric
shot TC-063-1
# by hand: a screen recording (record start)
id btn_generate
shot TC-063-2
shot TC-063-3
# by hand: a screen recording (record stop TC-063-generate)
tap 540 1462 --on "Dec 21"
tap 87 668 --on play
shot TC-063-4
shot TC-063-5
tap 87 668 --on play
```

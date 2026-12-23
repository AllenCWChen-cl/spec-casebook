# Last routes of segment R9-c: 2 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-020
No list: it waited up to 600 s for a result (a generation). 41 presses, 1 at coordinates.
```
id credit_point_textview
waitfor "Buy More" --timeout 15
id btn_buy_more_credit
waitfor iap_credit_200_layout --timeout 15
id iap_credit_200_layout
id btn_purchase_credits
waitfor "一鍵購買|1-tap buy" --timeout 25
shot TC-020-1
tap 540 2114 --on 一鍵購買
waitfor "付款成功|暫時不要|Not now" --timeout 40
lbl 暫時不要
?tapif Later
back
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
tap 979 1225 --on [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-020-2
back
back
lbl "Image to Video"
lbl "Try It Now"
waitfor "Kling 4.0" --timeout 45
shot TC-020-3
id importTile
?tapif Continue
shot TC-020-4
tap 122 501 --on All
lbl Camera
shot TC-020-5
tap 199 1095 --on source_image_view
wait 3
expect Replace
setval etPrompt "The camera slowly circles the pink bottle on the desk as soft light moves across it"
hidekb
id tvModelName
wait 2
scrollto "Veo 3.1"
shot TC-020-6
lbl "Veo 3.1"
wait 2
expect "Veo 3.1"
shot TC-020-7
id tvGenerateLabel
waitfor "View|An Error Has Occurred|refunded|Try Different Content" --timeout 600
id btnHome
shot TC-020-8
lbl Close
lbl "AI Magic"
lbl "My Artwork"
shot TC-020-9
tap 291 1480 --on card_view
shot TC-020-10
id btn_action
shot TC-020-11
id preview_button
back
id add_to_timeline_button
?tapif "Don't show again"
shot TC-020-12
lbl [AID]TimeLine_Play
shot TC-020-13
id btn_close
fingerdrag 500 1710 1000 1710   # at coordinates: look after it
lbl [AID]TimeLine_Play
```

## TC-091
No list: it used a log pull. 10 presses.
```
back
back
id tvModelName
wait 2
scrollto "Seedance 2.0"
lbl "Seedance 2.0"
wait 2
expect "Seedance 2.0"
shot TC-091-1
id tvGenerateLabel
?tapif Close
id btn_action
id save_button
waitfor "Save Successful" --timeout 60
shot TC-091-2
back
back
shot TC-091-3
# by hand: a log pull (pull-logs R8-c)
# by hand: a restart of the automation server
# by hand: a log capture (logcat status)
# by hand: a build check
```

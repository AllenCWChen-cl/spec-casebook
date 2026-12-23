# Last routes of segment R9-d: 10 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-017
No list: it waited up to 500 s for a result (a generation). 44 presses.
```
shot TC-017-1
back
lbl Close
tap 973 2116 --on Pro
shot TC-017-2
id credit_point_textview
waitfor "Buy More" --timeout 15
id btn_buy_more_credit
waitfor iap_credit_200_layout --timeout 15
shot TC-017-3
id iap_credit_500_layout
id btn_purchase_credits
waitfor "一鍵購買|1-tap buy" --timeout 25
shot TC-017-4
tap 540 2114 --on 一鍵購買
waitfor "付款成功|暫時不要|Not now" --timeout 40
lbl 暫時不要
?tapif Later
shot TC-017-5
back
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
shot TC-017-6
back
back
scrollto "Video Edit by Chat"
lbl "Video Edit by Chat"
?tapif "Try It Now"
lbl "Seedance 2.5"
lbl "Gemini Omni Flash 1.1"
lbl "Import a Video"
lbl All
scrollto U_VIDEO
lbl U_VIDEO
# read: els duration_text
shot TC-017-7
tap 520 1080 --on 00:07
lbl Next
# read: els EditText
tap 540 1400 --on "Example: make the background sunny, turn characters into cute rabbits, remove passersby, or change brown hair to blonde…"
type "Make the background a sunny beach"
hidekb
shot TC-017-8
lbl "Generate Video"
waitfor "View|Retry|Failed|error|Try Different|Report" --timeout 500
back
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "Video Edit by Chat"
shot TC-017-9
tap 290 1870 --on card_view
lbl View
shot TC-017-10
id preview_button
shot TC-017-11
shot TC-017-12
back
lbl "Full Editor"
shot TC-017-13
lbl [AID]TimeLine_Play
shot TC-017-14
shot TC-017-15
shot TC-017-16
tap 540 1700 --on "Double tap on preview to watch your video at full screen."
lbl [AID]TimeLine_Play
shot TC-017-17
shot TC-017-18
shot TC-017-19
```

## TC-114
No list: it waited up to 590 s for a result (a generation). 29 presses.
```
id home_button
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
tap 979 1225 --on [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-114-1
back
back
scrollto "Video Edit by Chat"
lbl "Video Edit by Chat"
?tapif "Try It Now"
lbl "Seedance 2.5"
lbl "Kling O3"
lbl "Import a Video"
# read: els duration_text
tap 180 1080 --on 00:16
lbl Next
tap 540 1400 --on "Example: make the background sunny, turn characters into cute rabbits, remove passersby, or change brown hair to blonde…"
type "Make the background a sunny beach"
hidekb
shot TC-114-2
lbl "Generate Video"
waitfor "View|Retry|Failed|error|Try Different|Report|View Details" --timeout 590
back
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "Video Edit by Chat"
tap 290 1870 --on layout_normal
tap 916 731 --on View
shot TC-114-3
id save_button
waitfor "Saved to Gallery" --timeout 30
```

## TC-023
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 28 presses, 2 at coordinates.
```
id home_button
lbl Home
lbl "Reel Creator"
?tapif Close
id iv_close
shot TC-023-1
fingerdrag 540 1700 540 900   # at coordinates: look after it
shot TC-023-2
tap 210 1500 --on image_template_card
shot TC-023-3
lbl Use
shot TC-023-4
tap 199 1095 --on source_image_view
shot TC-023-5
lbl Generate
lbl Close
back
back
back
back
back
lbl "AI Magic"
lbl "My Artwork"
scrollto "Reel Creator"
shot TC-023-6
fingerdrag 540 1500 540 1000   # at coordinates: look after it
# read: els tv_category
shot TC-023-7
tap 290 1440 --on card_view
# read: els | View |
tap 916 669 --on View
shot TC-023-8
id iv_play
shot TC-023-9
shot TC-023-10
shot TC-023-11
back
lbl "Full Edit"
shot TC-023-12
lbl [AID]TimeLine_Play
?tapif "Don't show again"
tap 540 1700 --on "Double tap on preview to watch your video at full screen."
lbl [AID]TimeLine_Play
shot TC-023-13
shot TC-023-14
shot TC-023-15
```

## TC-026
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 26 presses, 5 at coordinates.
```
back
back
lbl Home
lbl "Character Motion Swap"
lbl "Try It Now"
id tv_try_photo
id tv_try_video
shot TC-026-1
lbl "Generate Video"
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
back
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "Character Motion Swap"
# read: els tv_category
shot TC-026-2
tap 290 1480 --on card_view
# read: els | View |
tap 916 731 --on View
shot TC-026-3
id preview_button
shot TC-026-4
shot TC-026-5
back
lbl "Full Editor"
shot TC-026-6
lbl [AID]TimeLine_Play
tap 540 1700 --on [AID]TimeLine_Track_Content
lbl [AID]TimeLine_Play
shot TC-026-7
shot TC-026-8
shot TC-026-9
```

## TC-111
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 23 presses, 2 at coordinates.
```
id iv_home
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
tap 979 1225 --on [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-111-1
back
back
lbl "Reel Creator"
?tapif Close
fingerdrag 540 1700 540 900   # at coordinates: look after it
fingerdrag 1000 1500 100 1500 15   # at coordinates: look after it
shot TC-111-2
tap 857 1500 --on image_template_card
lbl Use
tap 199 1095 --on source_image_view
shot TC-111-3
lbl Generate
lbl Close
# read: els | View |
tap 916 669 --on View
lbl Save
shot TC-111-4
id iv_home
tap 973 2116 --on Pro
id credit_point_textview
lbl Details
shot TC-111-5
# read: ledger TC-111
```

## TC-038
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 27 presses, 5 at coordinates.
```
id btnHome
?tapif Close
lbl "AI Magic"
scrollto "AI Anime Video"
shot TC-038-1
tap 190 750 --on "AI Anime Video"
lbl "Try It Now"
shot TC-038-2
lbl "Generate for"
id tv_continue
# read: els duration_text
tap 520 1080 --on 00:07
lbl Next
id continue_button
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
back
?tapif Close
lbl "My Artwork"
scrollto "AI Anime Video"
# read: els tv_category
shot TC-038-3
tap 290 1000 --on card_view
# read: els | View |
tap 916 731 --on View
shot TC-038-4
id preview_button
shot TC-038-5
shot TC-038-6
back
lbl "Full Editor"
shot TC-038-7
lbl [AID]TimeLine_Play
tap 540 1700 --on [AID]TimeLine_Track_Content
lbl [AID]TimeLine_Play
shot TC-038-8
shot TC-038-9
shot TC-038-10
```

## TC-107
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 28 presses, 5 at coordinates.
```
id home_button
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
tap 979 1225 --on [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-107-1
back
back
lbl "Character Motion Swap"
?tapif "Try It Now"
lbl "Wan 2.2 Animate"
lbl "Kling Motion Control"
id tv_try_photo
id tv_try_video
shot TC-107-2
lbl "Generate Video"
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
fingerdrag 540 700 540 1500   # at coordinates: look after it
# read: els | View |
tap 916 731 --on View
shot TC-107-3
id save_button
waitfor "Saved to Gallery" --timeout 30
id home_button
tap 973 2116   # at coordinates: look after it
shot TC-107-4
lbl Close
tap 973 2116 --on Pro
id credit_point_textview
lbl Details
shot TC-107-5
```

## TC-041
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 37 presses, 3 at coordinates.
```
id home_button
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
tap 979 1225 --on [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-041-1
back
back
lbl "New Project"
shot TC-041-2
tap 520 1080 --on 00:07
lbl Next
?tapif "Got it"
shot TC-041-3
fingerdrag 1000 2200 100 2200   # at coordinates: look after it
lbl "AI Magic"
lbl "Talking Avatar"
shot TC-041-4
lbl Continue
# read: els EditText
tap 540 680 --on "Enter your text script here"
type "Hello everyone. Today I will show you how to edit a short video on your phone in just a few steps."
# read: els btn_next
shot TC-041-5
tap 540 700 --on "Hello everyone. Today I will show you how to edit a short video on your phone in just a few steps."
id btn_next
waitfor "Generate for" --timeout 60
shot TC-041-6
lbl "Generate for"
fingerdrag 540 700 540 1500   # at coordinates: look after it
back
lbl [AID]TimeLine_Home
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "Talking Avatar"
# read: els tv_category
shot TC-041-7
fingerdrag 540 1800 540 1100   # at coordinates: look after it
# read: els tv_category
shot TC-041-8
tap 290 1380 --on card_view
# read: els | View |
tap 916 731 --on View
shot TC-041-9
id preview_button
shot TC-041-10
shot TC-041-11
back
lbl "Add to Timeline"
shot TC-041-12
lbl [AID]TimeLine_Play
tap 540 1700 --on [AID]TimeLine_Track_Content
lbl [AID]TimeLine_Play
shot TC-041-13
shot TC-041-14
shot TC-041-15
```

## TC-042
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 1 at coordinates.
```
lbl [AID]TimeLine_Home
?tapif Close
lbl "AI Magic"
lbl "My Artwork"
scrollto "Talking Avatar"
fingerdrag 540 1800 540 1100   # at coordinates: look after it
# read: els tv_category
tap 290 1380 --on card_view
tap 916 731 --on View
# read: els save_button
id save_button
waitfor "Saved to Gallery" --timeout 30
shot TC-042-1
```

## TC-043
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 1 at coordinates.
```
id home_button
?tapif Close
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
tap 979 1225 --on [AID]remove_aigc_watermark
scrollto "Remove AIGC Watermark"
shot TC-043-1
back
back
lbl "AI Magic"
lbl "My Artwork"
scrollto "Talking Avatar"
fingerdrag 540 1800 540 1100   # at coordinates: look after it
# read: els tv_category
tap 290 1380 --on card_view
tap 916 731 --on View
shot TC-043-2
id save_button
waitfor "Saved to Gallery" --timeout 30
```

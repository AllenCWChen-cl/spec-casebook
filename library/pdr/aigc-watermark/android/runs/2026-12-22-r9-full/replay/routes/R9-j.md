# Last routes of segment R9-j: 9 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-196
No list: it used `drag` at coordinates, which cannot be checked when played back. 96 presses, 6 at coordinates.
```
lbl Pro
shot TC-196-1
back
shot TC-196-2
lbl [AID]TimeLine_Home
id tv_premium
shot TC-196-3
id tv_ai_magic
scrollto "Reel Creator"
shot TC-196-4
tap 290 1250 --on "Reel Creator"
shot TC-196-5
drag 540 1700 540 900   # at coordinates: look after it
tap 214 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
shot TC-196-6
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
shot TC-196-7
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 585 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 933 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 585 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 1000 1072 100 1072 800   # at coordinates: look after it
tap 237 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 608 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 945 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 1000 1072 100 1072 800   # at coordinates: look after it
shot TC-196-8
id iv_back
lbl Project
lbl "Project 12-21(8)"
?tapif Close
shot TC-196-9
drag 950 2255 150 2255 600   # at coordinates: look after it
tap 572 2220 --on "AI Magic"
shot TC-196-10
tap 543 1960 --on "Reel Creator"
?tapif Skip
shot TC-196-11
drag 540 1700 540 900   # at coordinates: look after it
tap 214 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 585 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 933 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 1000 1072 100 1072 800   # at coordinates: look after it
tap 237 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 608 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 945 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
```

## TC-197
No list: it used `drag` at coordinates, which cannot be checked when played back. 5 presses, 2 at coordinates.
```
drag 100 1072 1000 1072 800   # at coordinates: look after it
drag 100 1072 1000 1072 800   # at coordinates: look after it
tap 214 1072 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
shot TC-197-1
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
shot TC-197-2
```

## TC-198
No list: it used `drag` at coordinates, which cannot be checked when played back. 73 presses, 7 at coordinates.
```
id reelCreatorPreviewMediaThumbnail
shot TC-198-1
id reelCreatorPreviewCover
shot TC-198-2
shot TC-198-3
id iv_back
shot TC-198-4
id top_toolbar_back
shot TC-198-5
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on album_area
shot TC-198-6
shot TC-198-7
shot TC-198-8
shot TC-198-9
tap 199 1095 --on album_area
id top_toolbar_back
shot TC-198-10
id tv_use
shot TC-198-11
id top_toolbar_back
id iv_back
shot TC-198-12
tap 214 1037 --on image_template_card
waitfor Use --timeout 10
id tv_use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id reelCreatorPreviewCover
shot TC-198-13
shot TC-198-14
back
back
back
back
shot TC-198-15
lbl [AID]TimeLine_Home
id tv_ai_magic
tap 290 1250 --on "Reel Creator"
waitfor Cinematic --timeout 10
drag 540 1700 540 900   # at coordinates: look after it
tap 214 1056 --on image_template_card
waitfor Use --timeout 10
id tv_use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id reelCreatorPreviewCover
shot TC-198-16
back
back
back
id iv_back
lbl Project
lbl "Project 12-21(8)"
drag 950 2255 150 2255 600   # at coordinates: look after it
tap 572 2220 --on "AI Magic"
tap 543 1960 --on "Reel Creator"
waitfor Cinematic --timeout 10
id iv_tutorial
shot TC-198-17
id iv_close
id iv_history
shot TC-198-18
back
id layout_credit
shot TC-198-19
back
tap 214 660 --on image_template_card
waitfor Use --timeout 10
shot TC-198-20
id iv_volume
shot TC-198-21
id iv_volume
shot TC-198-22
tap 740 1960 --on "Turn your photos into a warm paper collage with cutouts and stam… More"
shot TC-198-23
tap 540 1180 --on "Paper Play"
tap 714 2025 --on "Turn your photos into a warm paper collage with cutouts and stam… More"
shot TC-198-24
id iv_back
tap 214 1440 --on image_template_card
waitfor Use --timeout 10
id iv_back
drag 540 1900 540 700   # at coordinates: look after it
tap 214 1020 --on image_template_card
waitfor Use --timeout 10
id iv_back
tap 214 1800 --on image_template_card
waitfor Use --timeout 10
id iv_back
drag 540 1900 540 900   # at coordinates: look after it
tap 214 1830 --on image_template_card
waitfor Use --timeout 10
shot TC-198-25
id iv_back
drag 540 700 540 2000   # at coordinates: look after it
drag 540 700 540 2000   # at coordinates: look after it
drag 540 1700 540 900   # at coordinates: look after it
tap 214 1074 --on image_template_card
waitfor Use --timeout 10
id tv_use
waitfor "Add Media" --timeout 10
id album_text
shot TC-198-26
back
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id reelCreatorPreviewMediaThumbnail
id reelCreatorPreviewMediaDelete
shot TC-198-27
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
shot TC-198-28
id iv_back
id top_toolbar_back
id iv_back
```

## TC-200
No list: it used `drag` at coordinates, which cannot be checked when played back. 8 presses, 1 at coordinates.
```
back
back
lbl Project
lbl "Project 12-21(8)"
drag 950 2255 150 2255 600   # at coordinates: look after it
tap 572 2220 --on "AI Magic"
tap 543 1960 --on "Reel Creator"
waitfor Cinematic --timeout 10
shot TC-200-1
id iv_back
shot TC-200-2
```

## TC-204
No list: it used `drag` at coordinates, which cannot be checked when played back. 71 presses, 7 at coordinates.
```
id album_text
shot TC-204-1
back
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
shot TC-204-2
id reelCreatorPreviewMediaThumbnail
id reelCreatorPreviewMediaDelete
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
id top_toolbar_back
id iv_volume
shot TC-204-3
id iv_volume
shot TC-204-4
id iv_back
id iv_tutorial
shot TC-204-5
id iv_close
id iv_history
shot TC-204-6
back
id layout_credit
shot TC-204-7
back
drag 540 700 540 2000   # at coordinates: look after it
tap 214 660 --on image_template_card
waitfor Use --timeout 10
tap 714 2025 --on "Turn your photos into a warm paper collage with cutouts and stam… More"
id iv_back
tap 214 1440 --on image_template_card
waitfor Use --timeout 10
id iv_back
drag 540 1700 540 900   # at coordinates: look after it
tap 214 1067 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 585 1067 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 933 1067 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 1000 1067 100 1067 800   # at coordinates: look after it
tap 237 1067 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 608 1067 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 945 1067 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 100 1067 1000 1067 800   # at coordinates: look after it
drag 540 1900 540 700   # at coordinates: look after it
tap 214 1060 --on image_template_card
waitfor Use --timeout 10
id iv_back
tap 214 1830 --on image_template_card
waitfor Use --timeout 10
id iv_back
drag 540 700 540 1900   # at coordinates: look after it
drag 540 1600 540 1000   # at coordinates: look after it
tap 214 1460 --on image_template_card
waitfor Use --timeout 10
id iv_back
```

## TC-210
No list: it used `drag` at coordinates, which cannot be checked when played back. 71 presses, 7 at coordinates.
```
id album_text
shot TC-210-1
back
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
shot TC-210-2
id reelCreatorPreviewMediaThumbnail
id reelCreatorPreviewMediaDelete
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
id top_toolbar_back
id iv_volume
shot TC-210-3
id iv_volume
shot TC-210-4
id iv_back
id iv_tutorial
shot TC-210-5
id iv_close
id iv_history
shot TC-210-6
back
id layout_credit
shot TC-210-7
back
drag 540 700 540 2000   # at coordinates: look after it
tap 214 660 --on image_template_card
waitfor Use --timeout 10
tap 714 2025 --on "Turn your photos into a warm paper collage with cutouts and stam… More"
id iv_back
tap 214 1440 --on image_template_card
waitfor Use --timeout 10
id iv_back
drag 540 1700 540 900   # at coordinates: look after it
tap 214 1052 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 585 1052 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 933 1052 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 1000 1052 100 1052 800   # at coordinates: look after it
tap 237 1052 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 608 1052 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
tap 945 1052 --on image_template_card
waitfor Use --timeout 10
lbl Use
waitfor "Add Media" --timeout 10
tap 199 1095 --on source_image_view
waitfor Generate --timeout 10
id iv_back
waitfor "Add Media" --timeout 8
id top_toolbar_back
waitfor Use --timeout 8
id iv_back
waitfor Cinematic --timeout 8
drag 100 1052 1000 1052 800   # at coordinates: look after it
drag 540 1900 540 700   # at coordinates: look after it
tap 214 1060 --on image_template_card
waitfor Use --timeout 10
id iv_back
tap 214 1830 --on image_template_card
waitfor Use --timeout 10
id iv_back
drag 540 700 540 1900   # at coordinates: look after it
drag 540 1600 540 1000   # at coordinates: look after it
tap 214 1467 --on image_template_card
waitfor Use --timeout 10
id iv_back
```

## TC-226
No list: it used `drag` at coordinates, which cannot be checked when played back. 138 presses, 2 at coordinates.
```
tap 633 169 --on btn_delete
lbl [AID]TimeLine_Home
id tv_premium
shot TC-226-1
lbl Home
lbl "Text To Video"
shot TC-226-2
lbl "Try It Now"
shot TC-226-3
setval etv_input "A paper lantern floating over a calm lake at night"
hidekb
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Kling 4.0"
tap 307 601 --on "Kling 4.0"
shot TC-226-4
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto HappyWan
tap 328 838 --on HappyWan
shot TC-226-5
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "HappyWan Prime"
tap 388 1075 --on "HappyWan Prime"
shot TC-226-6
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Wan 3.0"
tap 302 1312 --on "Wan 3.0"
shot TC-226-7
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Seedance 2.5"
tap 352 1549 --on "Seedance 2.5"
shot TC-226-8
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Seedance 2.0"
tap 352 1569 --on "Seedance 2.0"
shot TC-226-9
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Gemini Omni Flash"
tap 401 1569 --on "Gemini Omni Flash"
shot TC-226-10
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Happy Horse 1.1"
tap 382 1569 --on "Happy Horse 1.1"
shot TC-226-11
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Wan 2.7"
tap 302 1588 --on "Wan 2.7"
shot TC-226-12
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Veo 3.1"
tap 297 1755 --on "Veo 3.1"
shot TC-226-13
id tv_model_name
waitfor Seedance|Kling|Veo|HappyWan --timeout 8
scrollto "Kling O3"
tap 304 1992 --on "Kling O3"
shot TC-226-14
id settings_summary
shot TC-226-15
back
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
tap 505 1336 --on 16:9
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 804 1336 --on 1:1
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 505 1336 --on 16:9
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 804 1336 --on 1:1
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 206 1336 --on 9:16
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 505 1563 --on 10s
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 804 1563 --on 15s
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 206 1563 --on 5s
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 206 1790 --on 720p
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 804 1790 --on 4K
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 505 1790 --on 1080p
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 505 2017 --on Off
id iv_settings_confirm
id settings_summary
waitfor Settings --timeout 6
tap 206 2017 --on On
id iv_settings_confirm
lbl Clear
back
lbl Project
shot TC-226-16
drag 950 2255 150 2255 600   # at coordinates: look after it
tap 572 2220 --on "Add Media"
shot TC-226-17
shot TC-226-18
back
lbl [AID]TimeLine_Home
tap 757 2156 --on Project
lbl "Project 12-21(8)"
shot TC-226-19
drag 950 2255 150 2255 600   # at coordinates: look after it
tap 572 2220 --on "AI Magic"
shot TC-226-20
tap 345 1740 --on "Text to Video"
shot TC-226-21
```

## TC-230
No list: it used `drag` at coordinates, which cannot be checked when played back. 8 presses, 1 at coordinates.
```
back
back
tap 757 2156 --on Project
lbl "Project 12-21(8)"
drag 950 2255 150 2255 600   # at coordinates: look after it
tap 572 2220 --on "AI Magic"
tap 345 1740 --on "Text to Video"
shot TC-230-1
id iv_home
shot TC-230-2
```

## TC-231
No list: it used a log pull. 7 presses.
```
tap 572 2220 --on "AI Magic"
tap 345 1740 --on "Text to Video"
shot TC-231-1
back
shot TC-231-2
tap 572 2220 --on "AI Magic"
tap 345 1740 --on "Text to Video"
back
lbl [AID]TimeLine_Home
# by hand: a log pull (pull-logs R8-j)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
shot TC-231-3
```

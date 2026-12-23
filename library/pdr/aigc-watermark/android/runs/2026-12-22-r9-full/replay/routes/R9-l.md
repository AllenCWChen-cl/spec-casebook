# Last routes of segment R9-l: 9 rows with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-268
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 2 at coordinates.
```
shot TC-268-1
tap 972 2090 --on layout_premium|tv_premium|iv_premium
shot TC-268-2
lbl Home
id iv_menu
lbl Settings
scrollto "Remove AIGC Watermark"
shot TC-268-3
back
tap 757 2100 --on layout_project|Project
lbl "Project 12-21(8)"
?tapif Close
shot TC-268-4
tap 958 1597 --on [AID]TimeLine_Import_VP_Pinned
shot TC-268-5
lbl Photo
shot TC-268-6
id album_text
lbl Camera
shot TC-268-7
tap 520 1120 --on source_image_view
shot TC-268-8
lbl Next
shot TC-268-9
?tapif "Add transition here"
tap 600 1610 --on "Trending &#128293;"
shot TC-268-10
tap 68 1548 --on btn_cancel
shot TC-268-11
tap 360 1600 --on [AID]TimeLinePhoto_20250227_113730.jpg
shot TC-268-12
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
shot TC-268-13
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
shot TC-268-14
shot TC-268-15
tap 520 2215 --on Tools
shot TC-268-16
tap 735 2000 --on Replace
shot TC-268-17
```

## TC-270
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 41 presses, 1 at coordinates.
```
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
tap 424 554 --on "GPT-Image-2.6 Sunburst"
shot TC-270-1
id tv_model_name
tap 388 761 --on "GPT-Image-2.6 Flare​"
shot TC-270-2
id tv_model_name
tap 345 968 --on "Kling Image 4.0"
shot TC-270-3
id tv_model_name
tap 330 1175 --on "Seedream 5.5"
shot TC-270-4
id tv_model_name
tap 424 1382 --on "GPT-Image-2.5 Sunburst​"
shot TC-270-5
id tv_model_name
tap 388 1589 --on "GPT-Image-2.5 Flare​"
shot TC-270-6
id tv_model_name
tap 323 1796 --on GPT-Image-2
shot TC-270-7
id tv_model_name
tap 456 2003 --on "Nano Banana 2 (Gemini 3.1)"
shot TC-270-8
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
lbl "GPT-Image-2.6 Sunburst"
id section_setting
shot TC-270-9
lbl 9:16
lbl 16:9
fingerdrag 950 1776 100 1776   # at coordinates: look after it
lbl 4:3
lbl 3:4
lbl 2K
shot TC-270-10
lbl Apply
shot TC-270-11
id section_setting
lbl 1K
lbl 1:1
lbl Apply
setval et_prompt "A small wooden cabin by a calm lake at dawn, photo"
hidekb
shot TC-270-12
lbl Clear
lbl "Add up to 16"
shot TC-270-13
back
id layout_credit
shot TC-270-14
back
id iv_history
shot TC-270-15
back
```

## TC-271
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
tap 360 1600 --on [AID]TimeLinePhoto_20250227_113730.jpg
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
shot TC-271-1
tap 520 2215 --on Tools|label
tap 735 2000 --on Replace
setval et_prompt "A small wooden cabin by a calm lake at dawn, photo"
hidekb
shot TC-271-2
id tv_generate
waitfor iv_generate_progress --gone --timeout 240 --every 3
shot TC-271-3
back
id iv_close
shot TC-271-4
id btn_home
lbl "AI Magic"
lbl "My Artwork"
scrollto "Text to Image"
shot TC-271-5
tap 290 1690 --on layout_normal
shot TC-271-6
tap 290 640 --on card_view
shot TC-271-7
id iv_download
shot TC-271-8
```

## TC-274
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_home
shot TC-274-1
tap 1001 157 --on iv_home
tap 757 2100 --on layout_project|Project
lbl "Project 12-21(8)"
tap 360 1600 --on Intro
shot TC-274-2
back
shot TC-274-3
tap 640 1600 --on [AID]TimeLinePhoto_20250227_113730.jpg
shot TC-274-4
id btn_delete
lbl Overlay
tap 444 1990 --on Photo
id album_text
lbl Camera
shot TC-274-5
tap 870 1120 --on source_image_view
shot TC-274-6
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
shot TC-274-7
shot TC-274-8
tap 723 2215 --on Tools
shot TC-274-9
tap 641 1980 --on "Text to Image"
shot TC-274-10
```

## TC-276
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 53 presses, 5 at coordinates.
```
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
tap 424 554 --on "GPT-Image-2.6 Sunburst"
shot TC-276-1
id tv_model_name
tap 388 761 --on "GPT-Image-2.6 Flare​"
shot TC-276-2
id tv_model_name
tap 345 968 --on "Kling Image 4.0"
shot TC-276-3
id tv_model_name
tap 330 1175 --on "Seedream 5.5"
shot TC-276-4
id tv_model_name
tap 424 1382 --on "GPT-Image-2.5 Sunburst​"
shot TC-276-5
id tv_model_name
tap 388 1589 --on "GPT-Image-2.5 Flare​"
shot TC-276-6
id tv_model_name
tap 323 1796 --on GPT-Image-2
shot TC-276-7
id tv_model_name
tap 456 2003 --on "Nano Banana 2 (Gemini 3.1)"
shot TC-276-8
id tv_model_name
scrollto "GPT-Image-2.6 Sunburst" 540 500 900
lbl "GPT-Image-2.6 Sunburst"
id section_setting
shot TC-276-9
lbl 9:16
lbl 16:9
fingerdrag 950 1776 100 1776   # at coordinates: look after it
lbl 4:3
lbl 3:4
lbl 2K
shot TC-276-10
lbl Apply
shot TC-276-11
id section_setting
lbl 1K
lbl 1:1
lbl Apply
setval et_prompt "A yellow rubber duck on a bathroom shelf, photo"
hidekb
shot TC-276-12
lbl Clear
lbl "Add up to 16"
shot TC-276-13
back
id layout_credit
shot TC-276-14
back
id iv_history
shot TC-276-15
back
shot TC-276-16
tap 520 1715 --on [AID]TimeLine_PreTrack_Empty_View
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
tap 723 2215 --on "Aspect Ratio"
back
shot TC-276-17
tap 650 1708 --on item_view_thumbnail_view
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
shot TC-276-18
tap 723 2215 --on Tools
tap 641 1980 --on "Text to Image|label"
id iv_history
back
```

## TC-277
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
tap 650 1708 --on item_view_thumbnail_view
shot TC-277-1
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
tap 723 2215 --on Tools|label|icon
tap 641 1980 --on "Text to Image|label"
setval et_prompt "A yellow rubber duck on a bathroom shelf, photo"
hidekb
shot TC-277-2
id tv_generate
waitfor iv_generate_progress --gone --timeout 240 --every 3
shot TC-277-3
id iv_close
id iv_close
shot TC-277-4
id btn_home
lbl "AI Magic"
lbl "My Artwork"
scrollto "Text to Image"
shot TC-277-5
tap 210 1590 --on layout_normal
tap 290 640 --on card_view
shot TC-277-6
id iv_download
shot TC-277-7
```

## TC-282
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 39 presses, 15 at coordinates.
```
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-1
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-2
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-3
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-4
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-5
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-6
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-7
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-8
tap 147 1750 --on Elf
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-9
tap 409 1750 --on Police
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-10
tap 670 1750 --on Princess
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-11
tap 932 1750 --on Prince
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-12
tap 147 2045 --on Cowboy
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-13
tap 409 2045 --on School
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-14
tap 670 2045 --on Maid
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-15
tap 932 2045 --on Athlete
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-16
fingerdrag 540 2150 540 1750   # at coordinates: look after it
tap 147 2180 --on btn_session_back
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-282-17
id btn_report
shot TC-282-18
id top_bar_btn_back
hold 995 1259 3 --on btn_compare
id btn_none
shot TC-282-19
fingerdrag 540 1750 540 2200   # at coordinates: look after it
tap 233 1830 --on Elf
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-282-20
tap 378 1549 --on "AI Anime|library_category_tab_text"
shot TC-282-21
shot TC-282-22
tap 874 1549 --on "AI Cartoon"
fingerdrag 800 1549 300 1549   # at coordinates: look after it
tap 455 1549 --on "AI Sketch"
shot TC-282-23
tap 800 1549 --on "AI Cartoon"
tap 907 1549 --on "Body Effect"
shot TC-282-24
fingerdrag 300 1549 900 1549   # at coordinates: look after it
fingerdrag 300 1549 900 1549   # at coordinates: look after it
tap 308 1549 --on Favorites
shot TC-282-25
lbl Trending
shot TC-282-26
fingerdrag 900 1549 250 1549   # at coordinates: look after it
fingerdrag 900 1549 250 1549   # at coordinates: look after it
tap 905 1549 --on "Tempo Effects"
shot TC-282-27
fingerdrag 300 1549 900 1549   # at coordinates: look after it
fingerdrag 900 1549 250 1549   # at coordinates: look after it
fingerdrag 900 1549 250 1549   # at coordinates: look after it
fingerdrag 900 1549 250 1549   # at coordinates: look after it
fingerdrag 900 1549 250 1549   # at coordinates: look after it
lbl Background
shot TC-282-28
fingerdrag 300 1549 900 1549   # at coordinates: look after it
fingerdrag 300 1549 900 1549   # at coordinates: look after it
fingerdrag 300 1549 900 1549   # at coordinates: look after it
id btn_cancel
shot TC-282-29
```

## TC-288
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 28 presses, 1 at coordinates.
```
id btn_info
shot TC-288-1
id tv_continue
tap 147 1750 --on "Oil Painting"
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-2
tap 409 1750 --on Intricate
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-3
tap 670 1750 --on Minimalist
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-4
tap 932 1750 --on Lovely
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-5
tap 147 2045 --on Marker
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-6
tap 409 2045 --on Colorful
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-7
tap 670 2045 --on Pop
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-8
tap 932 2045 --on Crayon
waitfor "Working our magic" --gone --timeout 90 --every 2
shot TC-288-9
fingerdrag 540 2150 540 1650   # at coordinates: look after it
tap 147 2180 --on btn_session_back
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-10
tap 409 2180 --on Sweet
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-11
tap 670 2180 --on "Regeneration needed"
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-12
lbl OK
tap 409 2180 --on Sweet
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-13
tap 670 2180 --on "Regeneration needed"
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-14
lbl OK
tap 670 2180 --on Graffiti
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-15
id btn_report
shot TC-288-16
id top_bar_btn_back
hold 995 1259 3 --on btn_compare
id btn_none
shot TC-288-17
tap 233 1650 --on "Oil Painting"
waitfor "Working our magic" --gone --timeout 60 --every 2
shot TC-288-18
tap 361 1549 --on "AI Cartoon"
shot TC-288-19
lbl "AI Sketch"
tap 907 1549 --on "Body Effect"
shot TC-288-20
id btn_cancel
shot TC-288-21
```

## TC-298
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 5 presses, 1 at coordinates.
```
shot TC-298-1
fingerdrag 1000 2230 150 2230   # at coordinates: look after it
tap 572 2200 --on "AI Magic|label|icon"
shot TC-298-2
tap 938 1740 --on "Text to  Speech"
shot TC-298-3
setval editText "Hello, this is a test of the AI voice."
id btn_ok
shot TC-298-4
```

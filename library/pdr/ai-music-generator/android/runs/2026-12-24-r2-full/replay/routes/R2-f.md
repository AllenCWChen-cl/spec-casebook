# Last routes of segment R2-f: 14 rows with no replay list, as each passed in 2026-12-22-r1-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-106
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
```
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "An upbeat pop song about a summer trip to the sea with friends, with bright synths and a catchy chorus"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
id layout_language_dropdown
tap 600 1111 --on "Import Reference Image(0/10)"
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-106-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-106-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-106-3
```

## TC-107
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt 一首輕快的流行歌，描述和朋友一起去海邊的夏日旅行，有明亮的合成器和朗朗上口的副歌
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-107-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-107-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-107-3
```

## TC-108
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 1 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A cheerful pop song. Use these lyrics:
Morning bus is leaving town
Paper maps are upside down
Maggie brought her old guitar
Oliver has named the car
Salty wind and lemonade
Seven postcards never sent
Count the lanterns on the pier
Meet me back here every year"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
id layout_language_dropdown
tap 600 1111 --on "Import Reference Image(0/10)"
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-108-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-108-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-108-3
```

## TC-109
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 1 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "一首開心的流行歌。請使用這些歌詞：
清晨巴士離開小鎮
紙地圖拿反了方向
小梅帶著舊吉他
阿傑替車子取了名
鹹鹹海風配檸檬水
七張明信片沒寄出
數著碼頭上的燈籠
每年都回到這裡見"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-109-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-109-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-109-3
```

## TC-110
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt 請用英文演唱：一首輕快的流行歌，描述和朋友一起去海邊的夏日旅行，歌詞必須是英文
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
id layout_language_dropdown
tap 600 1111 --on "Import Reference Image(0/10)"
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-110-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-110-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-110-3
```

## TC-111
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt 請用英文演唱：一首輕快的流行歌，描述和朋友一起去海邊的夏日旅行，歌詞必須是英文
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-111-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-111-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-111-3
```

## TC-112
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "An upbeat pop song about a summer trip to the sea with friends. Sing it in Chinese, the lyrics must be in Chinese"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-112-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-112-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-112-3
```

## TC-113
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "An upbeat pop song about a summer trip to the sea with friends. Sing it in Chinese, the lyrics must be in Chinese"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
id layout_language_dropdown
tap 600 1111 --on "Import Reference Image(0/10)"
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-113-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-113-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-113-3
```

## TC-116
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends, sung by a singer with clear English lyrics from start to end"
hidekb
fingerdrag 380 1554 30 1554   # at coordinates: look after it
fingerdrag 230 1735 30 1735   # at coordinates: look after it
shot TC-116-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-116-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-116-3
```

## TC-117
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A purely instrumental pop tune about a summer trip, no voice, no singing, no vocals at all"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
fingerdrag 380 1791 30 1791   # at coordinates: look after it
fingerdrag 230 1971 30 1971   # at coordinates: look after it
shot TC-117-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-117-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-117-3
```

## TC-118
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 12 presses, 1 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A cheerful pop song. Lyrics:
Morning bus is leaving town
Paper maps are upside down
Maggie brought her old guitar
Oliver has named the car
Salty wind and lemonade
Seven postcards never sent
Count the lanterns on the pier
Meet me back here every year"
hidekb
fingerdrag 230 1735 30 1735   # at coordinates: look after it
shot TC-118-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-118-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-118-3
```

## TC-119
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 12 presses, 1 at coordinates.
```
id iv_my_music_back
id iv_back
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A 30-second song: a short, happy pop tune about a summer trip. The whole song must last exactly 30 seconds"
hidekb
fingerdrag 230 1735 30 1735   # at coordinates: look after it
shot TC-119-1
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-119-2
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-119-3
```

## TC-168
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 2 at coordinates.
```
id iv_history
waitfor "View Details" --timeout 15
lbl "View Details"
tap 540 1299 --on action_bar_root
shot TC-168-1
id iv_my_music_back
shot TC-168-2
setval et_prompt "A calm solo piano piece about a quiet snowy morning"
hidekb
fingerdrag 380 1554 30 1554   # at coordinates: look after it
fingerdrag 230 1735 30 1735   # at coordinates: look after it
shot TC-168-3
id btn_generate
waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90
shot TC-168-4
?tapif "Go to My AI Music"
id iv_my_music_song_play
shot TC-168-5
id iv_my_music_song_play
shot TC-168-6
id iv_my_music_song_play
```

## TC-167
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 59 presses, 52 at coordinates.
```
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
fingerdrag 540 2000 540 800   # at coordinates: look after it
shot TC-167-1
fingerdrag 540 2050 540 600   # at coordinates: look after it
shot TC-167-2
fingerdrag 540 1800 540 1200   # at coordinates: look after it
tap 87 1148 --on layout_my_music_song_leading
shot TC-167-3
tap 87 1148 --on 8434.0
id iv_my_music_back
id tv_credit
id btn_detail
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 2000 540 700   # at coordinates: look after it
fingerdrag 540 1000 540 1500   # at coordinates: look after it
shot TC-167-4
fingerdrag 540 700 540 1900   # at coordinates: look after it
fingerdrag 540 700 540 1900   # at coordinates: look after it
fingerdrag 540 700 540 1900   # at coordinates: look after it
fingerdrag 540 700 540 1900   # at coordinates: look after it
fingerdrag 540 700 540 1900   # at coordinates: look after it
fingerdrag 540 700 540 1900   # at coordinates: look after it
fingerdrag 540 900 540 1700   # at coordinates: look after it
shot TC-167-5
fingerdrag 540 900 540 1700   # at coordinates: look after it
shot TC-167-6
fingerdrag 540 900 540 1700   # at coordinates: look after it
shot TC-167-7
back
back
shot TC-167-8
# by hand: a log pull (pull-logs R1-f)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
shot TC-167-9
```

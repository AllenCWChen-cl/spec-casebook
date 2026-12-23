#!/bin/bash
# Makes, plays, pulls and checks one song whose description is set against the Vocal, language, gender or length settings.
# Serves TC-106 to TC-119 (and TC-163). Presses only through device-android.ts; the description is read from files/desc/<CASE>.txt (line breaks kept).
# Usage: tools/desc-song.sh <CASE> <Female|Male|off> <English|Traditional Chinese|-> <short|default>   (short = 00:30, default = 01:30)
# Starts: My AI Music opened from the generator, the generator page, the editor behind it, or a Launcher tab.
# Ends: My AI Music, song playing; files/<CASE>-1.mp3, -check.txt, -voice.txt. Stops with a message when the form or the result is not the one expected.
D="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$D/../../../../../.." && pwd)"; cd "$ROOT"
C=$1; G=$2; L=$3; LEN=$4; REC=library/pdr/ai-music-generator/android/recipes; PY=~/.spec-agent-v2/whisper/venv/bin/python
d() { node scripts/device-android.ts "$D" "$@"; }
stop() { echo "STOP $C: $1"; d shot "$C-stop" >/dev/null; exit 1; }
remain() { grep -hoE "totalRemain=[0-9]+" "$(ls -t "$D"/logs/.live/logcat-*.txt | head -1)" | tail -1 | cut -d= -f2; }
d case "$C" >/dev/null
d els | grep -q iv_my_music_back && { d id iv_my_music_back >/dev/null; sleep 2; }
d els | grep -q btn_generate && { d id iv_back >/dev/null; sleep 2; }
d do $REC/open-generator.steps >/dev/null || stop "generator did not open"
d setval et_prompt "$(cat "$D/files/desc/$C.txt")" >/dev/null || stop "description"
d hidekb >/dev/null; sleep 1
if [ "$G" != off ]; then
  d id switch_vocal >/dev/null; d waitfor layout_language_dropdown --timeout 10 >/dev/null || stop "vocal"; sleep 1
  if [ "$G" = Male ]; then d id layout_vocal_gender_dropdown >/dev/null; sleep 1; d tap 641 1388 >/dev/null; sleep 1; fi
  if [ "$L" = "Traditional Chinese" ]; then d id layout_language_dropdown >/dev/null; sleep 1; d tap 600 1111 >/dev/null; sleep 1; fi
  y1=1791; y2=1971
else y1=1554; y2=1735; fi
[ "$LEN" = short ] && { d fingerdrag 380 $y1 30 $y1 >/dev/null; sleep 1; }
d fingerdrag 230 $y2 30 $y2 >/dev/null; sleep 1
e=$(d els); v() { echo "$e" | grep -m1 "| $1 |" | awk -F' [|] ' '{print $3}'; }
d shot "$C-form" >/dev/null
got="$(v tv_vocal_gender_value) / $(v tv_language_value) / $(v tv_length_value) / $(v tv_song_count_value) / $(v tv_generate_credit)"
[ "$G" = off ] && want=" /  / " || want="$G / $L / "
[ "$LEN" = short ] && want="${want}00:30 / 1 / 5" || want="${want}01:30 / 1 / 5"
echo "$C form: $got; pill $(v tv_credit)"; [ "$got" = "$want" ] || stop "form differs, wanted: $want"
b=$(remain); d id btn_generate >/dev/null; t=$(adb -s "$(cat "$D/.serial")" shell date +%T)
node scripts/run-log.ts "$D" wait "$C" start in-place >/dev/null
d waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90 | grep -q "AIGC Watermark" && stop "AIGC Watermark dialog"
d shot "$C-dialog" >/dev/null; d tapif "Go to My AI Music" >/dev/null; sleep 2
for i in $(seq 200); do
  e=$(d els | grep -E "header_date|song_play|song_warning|view_details" | head -2)
  echo "$e" | grep -qE "Generating|disabled" || { [ -n "$e" ] && break; }; sleep 1
done
node scripts/run-log.ts "$D" wait "$C" end; echo "pressed $t; totalRemain $b -> $(remain)"
echo "$e" | grep -qiE "warning|details|Failed" && stop "generation failed: $e"
echo "$e" | grep -q song_play || stop "no playable song: $e"
d id iv_my_music_song_play >/dev/null; sleep 4; d shot "$C-play" >/dev/null
d els | grep -E "playing_time|song_duration" | head -2 | awk -F' [|] ' '{print $2,$3}'
"$D/tools/pull-songs.sh" "$C" 1 | tail -2
$PY "$D/tools/song-check.py" "$D/files/$C-1.mp3" 2>/dev/null | tail -n +2 | tee "$D/files/$C-check.txt"
$PY "$D/tools/voice-pitch.py" "$D/files/$C-1.mp3" 2>/dev/null | tail -n +2 | tee "$D/files/$C-voice.txt"

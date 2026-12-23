#!/bin/bash
# Makes and plays one 30-second vocal song for a Vocal gender and language row, and pulls its file.
# Serves TC-068 to TC-105. Presses only through device-android.ts.
# Usage: tools/vocal-song.sh <CASE> <Female|Male> <language as shown> <y of the language in its menu> [scroll] [suffix]
#   scroll = how many times the menu is first dragged up from y 1500 to 1100 (1 from German, 3 from Italian, 5 = its end, from Dutch); suffix = b for a repeat.
# Starts: My AI Music opened from the generator, the generator page, the editor behind it, or a Launcher tab.
# Ends: My AI Music with the song playing. Stops with a message when a value on screen is not the one asked for.
D="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$D/../../../../../.." && pwd)"; cd "$ROOT"
C=$1; G=$2; L=$3; Y=$4; S=$5; N="$C$6"; REC=library/pdr/ai-music-generator/android/recipes
d() { node scripts/device-android.ts "$D" "$@"; }
stop() { echo "STOP $N: $1"; d shot "$N-stop" >/dev/null; exit 1; }
remain() { grep -hoE "totalRemain=[0-9]+" "$(ls -t "$D"/logs/.live/* | head -1)" | tail -1 | cut -d= -f2; }
d case "$C" >/dev/null
d els | grep -q iv_my_music_back && { d id iv_my_music_back >/dev/null; sleep 2; }
d els | grep -q btn_generate && { d id iv_back >/dev/null; sleep 2; }
d do $REC/open-generator.steps >/dev/null || stop "generator did not open"
d do $REC/vocal-form.steps "A pop song about a summer trip with friends" >/dev/null || stop "form"
if [ "$G" = Male ]; then d id layout_vocal_gender_dropdown >/dev/null; sleep 1; d tap 641 1388 >/dev/null; sleep 1; fi
if [ "$L" != English ]; then
  d id layout_language_dropdown >/dev/null; sleep 1
  for i in $(seq "${S:-0}"); do d fingerdrag 700 1500 700 1100 >/dev/null; sleep 1; done
  d shot "$N-menu" >/dev/null; d tap 600 "$Y" >/dev/null; sleep 1
fi
e=$(d els); v() { echo "$e" | grep -m1 "| $1 |" | awk -F' [|] ' '{print $3}'; }
got="$(v et_prompt) / $(v tv_vocal_gender_value) / $(v tv_language_value) / $(v tv_length_value) / $(v tv_song_count_value) / $(v tv_generate_credit)"
d shot "$N-form" >/dev/null; echo "$N form: $got; pill $(v tv_credit)"
[ "$got" = "A pop song about a summer trip with friends / $G / $L / 00:30 / 1 / 5" ] || stop "form differs"
while [ -f "$D/files/.checking" ]; do sleep 1; done  # tools/vocal-rows.sh is still recording the row before
b=$(remain); d id btn_generate >/dev/null; t=$(adb -s "$(cat "$D/.serial")" shell date +%T)
node scripts/run-log.ts "$D" wait "$C" start in-place >/dev/null
d waitfor "btn_go_to_my_ai_music|AIGC Watermark" --timeout 90 | grep -q "AIGC Watermark" && stop "AIGC Watermark dialog"
d shot "$N-dialog" >/dev/null; d tapif "Go to My AI Music" >/dev/null; sleep 2
for i in $(seq 150); do
  e=$(d els | grep -E "header_date|song_play|song_warning|view_details" | head -2)
  echo "$e" | grep -qE "Generating|disabled" || { [ -n "$e" ] && break; }; sleep 1
done
node scripts/run-log.ts "$D" wait "$C" end
echo "$e" | grep -qiE "warning|details|Failed" && stop "generation failed: $e"
echo "$e" | grep -q song_play || stop "no playable song: $e"
d id iv_my_music_song_play >/dev/null; sleep 4; d shot "$N-play" >/dev/null
d els | grep -E "playing_time|song_duration" | head -2 | awk -F' [|] ' '{print $2,$3}'
echo "pressed $t; totalRemain $b -> $(remain)"; "$D/tools/pull-songs.sh" "$N" 1 | tail -2

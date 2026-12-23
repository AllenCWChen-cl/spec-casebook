#!/bin/bash
# Pulls the newest generated song files off the phone into files/ named by case, and prints length, codec and loudness.
# Serves every row of the run whose song is judged from its file (TC-052, TC-053 to TC-065, TC-216).
# Usage: tools/pull-songs.sh <CASE> <number of newest songs>
D="$(cd "$(dirname "$0")/.." && pwd)"; SER=$(cat "$D/.serial"); mkdir -p "$D/files"
F="/sdcard/Music/cyberlink/PowerDirector/AI Music Generator"
adb -s "$SER" shell "ls -t '$F'" | tr -d '\r' | head -"$2" | sort | while IFS= read -r n; do
  i=$((i+1)); out="$D/files/$1-$i.${n##*.}"
  adb -s "$SER" pull "$F/$n" "$out" </dev/null >/dev/null
  echo "$1-$i <- $n"
  ffprobe -v error -show_entries format=duration,format_name:stream=codec_name,sample_rate,channels -of default=nw=1 "$out" </dev/null | tr '\n' ' '
  ffmpeg -hide_banner -i "$out" -af volumedetect -f null - </dev/null 2>&1 | grep mean_volume | sed 's/.*mean/mean/'
done

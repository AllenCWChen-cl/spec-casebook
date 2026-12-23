#!/bin/bash
# Times one song from the Generate press until it can be played. Serves TC-216.
# Usage: tools/gen-timing.sh <CASE> <try number>   (generator page open, form filled, 1 song). Ends: My AI Music, song ready.
# press = phone clock just before the press; created = the task's folder name (ms, made when the dialog opens, after the image
# upload spinner); ready = time the song file was written on the phone (its row turns playable then); seen = play icon enabled.
D="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$D/../../../../../.." && pwd)"; SER=$(cat "$D/.serial"); cd "$ROOT"
d() { node scripts/device-android.ts "$D" "$@"; }
now() { adb -s "$SER" shell date +%s%3N | tr -d '\r'; }
F=/sdcard/Android/data/com.cyberlink.powerdirector.DRA140225_01/files/AIMusicGenerator/Results
d els | grep -q "btn_generate" || { echo "not on the generator page"; exit 1; }
old=$(adb -s "$SER" shell ls "$F" | tr -d '\r' | tail -1); p=$(now); d id btn_generate >/dev/null
node scripts/run-log.ts "$D" wait "$1" start in-place >/dev/null
d waitfor btn_go_to_my_ai_music --timeout 120 >/dev/null || { echo "no dialog"; exit 1; }
d shot "$1-$2-dialog" >/dev/null; d id btn_go_to_my_ai_music >/dev/null
for i in $(seq 1 200); do
  e=$(d els | grep -E "header_date|song_play|song_warning" | head -2)
  echo "$e" | grep -q warning && { echo "failed"; break; }
  echo "$e" | grep -qE "Generating|disabled" || { [ -n "$e" ] && break; }; sleep 1
done; s=$(now); node scripts/run-log.ts "$D" wait "$1" end >/dev/null; d shot "$1-$2-done" >/dev/null
c=$(adb -s "$SER" shell ls "$F" | tr -d '\r' | tail -1); [ "$c" = "$old" ] && { echo "no new song file"; exit 1; }
r=$(adb -s "$SER" shell "stat -c %Y $F/$c/*" | tr -d '\r' | head -1)
awk -v n="$2" -v p="$p" -v c="$c" -v r="$r" -v s="$s" 'BEGIN{printf "try %s: press to dialog (upload included) %.1f s, press to file %.0f s, press to playable seen %.1f s\n", n, (c-p)/1000, r-p/1000, (s-p)/1000}'

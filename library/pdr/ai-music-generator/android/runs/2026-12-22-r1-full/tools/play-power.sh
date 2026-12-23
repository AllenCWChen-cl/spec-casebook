#!/bin/bash
# Plays the open editor project and prints the phone's own output level (AudioFlinger 「Signal power history」, dBFS per second) while it plays,
# as the agent cannot hear. Serves TC-203, TC-135. Usage: tools/play-power.sh <CASE> <seconds> <screenshot suffix>
# Editor open and stopped; media volume is set to 1 for the play and back to 0 after it. Presses only through device-android.ts.
set -u
HERE="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$HERE" && git rev-parse --show-toplevel)"; SER="$(cat "$HERE/.serial")"
dev(){ (cd "$ROOT" && node scripts/device-android.ts "$HERE" "$@"); }
dev els playingTime | grep -q playingTime || { echo "not in the editor"; exit 1; }
adb -s "$SER" shell cmd media_session volume --stream 3 --set 1 >/dev/null
echo "start $(adb -s "$SER" shell date +%T)"; dev els playingTime | cut -d'|' -f3
dev lbl "[AID]TimeLine_Play" | tail -1
sleep "$2"
dev shot "$1-$3"
adb -s "$SER" shell dumpsys media.audio_flinger > "$HERE/logs/$1-$3-audioflinger.txt"
echo "end $(adb -s "$SER" shell date +%T)"
adb -s "$SER" shell dumpsys audio | grep -i "state:started" | cut -c1-160
dev els playingTime | cut -d'|' -f3
dev els TimeLine_P | cut -c1-90
adb -s "$SER" shell cmd media_session volume --stream 3 --set 0 >/dev/null
grep -A14 "Signal power history (resolution: 1000" "$HERE/logs/$1-$3-audioflinger.txt" | tail -8

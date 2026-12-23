#!/bin/bash
# editor-export-check.sh: export the project open in the editor (recipes/editor-export-off|on.steps), pull the newest
# produced file off the phone and put its top-left corners side by side (tools/video-frames.sh, tools/corners.sh).
# AIGC Watermark R9-g export rows TC-066/068/069/071/072/074/075/077/078/081/082/083/158.
# Usage: tools/editor-export-check.sh <case ID> <off|on> <file name in files/, no .mp4> [more frame times]
set -e
here="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$here/../../../../../.." && pwd)"
serial="$(cat "$here/.serial")"; id="$1"; mode="$2"; name="$3"; shift 3
dir=/sdcard/Movies/cyberlink/PowerDirector
newest() { adb -s "$serial" shell "ls -t $dir/*.mp4 | head -1" | tr -d '\r'; }
before="$(newest)"
cd "$root"
node scripts/device-android.ts "$here" case "$id"
node scripts/device-android.ts "$here" do "$here/../../recipes/editor-export-$mode.steps" "$id" | grep -E 'found after|✓|✗'
f="$(newest)"
[ "$f" != "$before" ] || { echo "STOP: no new file (newest is still $f)"; exit 1; }
echo "file: $f"
"$here/tools/video-frames.sh" "$f" "$name" | grep -E '^bytes|^stream|^format'
"$here/tools/corners.sh" "$name" 0.0 1.9 2.1 3.5 "$@"

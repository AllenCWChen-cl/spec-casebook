#!/bin/bash
# gallery-view.sh: open one saved Image to Video file in Google Photos (VIEW intent on its MediaStore id) and take 14
# rapid screencaps of its looping playback, then print the file's md5 on the phone (AIGC Watermark TC-087, TC-088).
# Presses nothing. Usage: tools/gallery-view.sh <case ID> "<file name in Movies/cyberlink/PowerDirector/Image to Video>"
RUN="$(cd "$(dirname "$0")/.." && pwd)"; SERIAL="$(cat "$RUN/.serial")"
D="/sdcard/Movies/cyberlink/PowerDirector/Image to Video"
ID=$(adb -s "$SERIAL" shell "content query --uri content://media/external/video/media --projection _id --where \"_display_name='$2'\"" | sed -n 's/.*_id=\([0-9]*\).*/\1/p' | head -1)
[ -n "$ID" ] || { echo "not in MediaStore: $2"; exit 1; }
echo "MediaStore $ID"
adb -s "$SERIAL" shell am start -a android.intent.action.VIEW -d "content://media/external/video/media/$ID" -t video/mp4 -p com.google.android.apps.photos | tail -1
for i in $(seq 1 14); do adb -s "$SERIAL" exec-out screencap -p > "$RUN/screenshots/$1-g$i.png"; done
adb -s "$SERIAL" shell "md5sum '$D/$2'" | cut -c1-32

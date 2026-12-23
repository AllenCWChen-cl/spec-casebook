#!/bin/bash
# ttv-pull-check.sh: pull the newest Text to Video save off the phone and check it: tools/video-frames.sh and
# tools/ttv-extra-frames.sh (label on the frames), tools/crops-strip.py, md5 and tools/c2pa-summary.py. Presses nothing.
# AIGC Watermark R9-e: TC-013, TC-036, TC-037, TC-099, TC-100, TC-106.
# Usage: tools/ttv-pull-check.sh <name>   → files/<name>.mp4, files/crops/<name>-strip.jpg
here="$(cd "$(dirname "$0")/.." && pwd)"; serial="$(cat "$here/.serial")"; name="$1"
dir="/sdcard/Movies/cyberlink/PowerDirector/Text to Video"
new="$(adb -s "$serial" shell "ls -t '$dir' | head -1" | tr -d '\r')"
adb -s "$serial" shell "ls -l '$dir/$new'"
bash "$here/tools/video-frames.sh" "$dir/$new" "$name" 2>&1 | sed "s#$here/files/frames/##"
bash "$here/tools/ttv-extra-frames.sh" "$name" 2>&1 | sed "s#$here/files/frames/##"
python3 -I "$here/tools/crops-strip.py" "$name" >/dev/null
echo "md5 $(md5 -q "$here/files/$name.mp4")"
python3 -I "$here/tools/c2pa-summary.py" "$here/files/$name.mp4" | sed "s#$here/##"

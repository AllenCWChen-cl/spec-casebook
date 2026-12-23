#!/bin/bash
# reel-pull-check.sh: pull the newest Reel Creator save (Movies/cyberlink/PowerDirector/Video Enhance, KP-099) off the
# phone and check it: tools/video-frames.sh (frames 0.0 / 1.9 / 2.1 / 3.5 s, AI label box), tools/crops-strip.py,
# tools/c2pa-summary.py. Presses nothing. AIGC Watermark R9-j TC-199 / TC-205 / TC-211.
# Usage: tools/reel-pull-check.sh <name>   → files/<name>.mp4, files/crops/<name>-strip.jpg
here="$(cd "$(dirname "$0")/.." && pwd)"
serial="$(cat "$here/.serial")"
dir="/sdcard/Movies/cyberlink/PowerDirector/Video Enhance"
f="$(adb -s "$serial" shell "ls -t '$dir'" | head -1 | tr -d '\r')"
echo "file $f"
# a save that did not happen leaves an earlier row's file as the newest one (R9-j TC-205): refuse it
seen="$here/files/.reel-pulled"
if grep -qF "$f" "$seen" 2>/dev/null; then echo "already pulled for another row: $(grep -F "$f" "$seen")"; exit 1; fi
echo "$1 | $f" >> "$seen"
bash "$here/tools/video-frames.sh" "$dir/$f" "$1"
python3 -I "$here/tools/crops-strip.py" "$1"
md5 -q "$here/files/$1.mp4"
python3 -I "$here/tools/c2pa-summary.py" "$here/files/$1.mp4"

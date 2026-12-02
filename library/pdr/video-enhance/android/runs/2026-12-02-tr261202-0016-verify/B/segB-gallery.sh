#!/bin/bash
# Segment B (HQ61563393): count Mini Drama files and MediaStore videos; list files newer than marker
adb -s HQ61563393 shell 'cd "/sdcard/Movies/cyberlink/PowerDirector/Mini Drama/" && echo "MiniDrama files: $(ls | wc -l)"; echo "newest:"; ls -t | head -3; echo "MediaStore videos: $(content query --uri content://media/external/video/media --projection _id | wc -l)"; touch /sdcard/Download/.segB_marker_check; find /sdcard -type f -newer /sdcard/Download/.segB_marker -name "*.mp4" 2>/dev/null'

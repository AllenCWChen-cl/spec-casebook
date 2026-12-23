#!/bin/bash
# music-song-check.sh: in My AI Music › Generated, play the newest song from its start with the media volume at 1 (then 0,
# read back), pull the newest song file and look at how it opens and at its C2PA (tools/song-start.sh).
# AIGC Watermark R9-n TC-343 / TC-351 / TC-359. Starts on My AI Music with the new song first and nothing playing.
# Usage: tools/music-song-check.sh <case ID>  → screenshots/<ID>-list|-playing.png, files/music/<ID>-song.m4a
here="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$here/../../../../../.." && pwd)"
s="$(cat "$here/.serial")"; id="$1"
d() { (cd "$root" && node scripts/device-android.ts "$here" "$@" </dev/null); }
vol() { adb -s "$s" shell cmd media_session volume --stream 3 "$@" </dev/null | grep -iE "volume is|will set" | tail -1; }
d els library_unit_caption | grep -q . || { echo "not on My AI Music"; exit 1; }
vol --set 1; d shot "$id-list" >/dev/null
d tap 87 668 | tail -1; date +%T; sleep 1; d shot "$id-playing" >/dev/null
adb -s "$s" shell dumpsys audio </dev/null | grep -E "player piid.*event:" | tail -3
vol --set 0; vol --get
dir="/sdcard/Music/cyberlink/PowerDirector/AI Music Generator"
f="$(adb -s "$s" shell "ls -t '$dir'" </dev/null | head -1 | tr -d '\r')"
adb -s "$s" shell "ls -l '$dir/$f'" </dev/null
mkdir -p "$here/files/music"; adb -s "$s" pull "$dir/$f" "$here/files/music/$id-song.m4a" </dev/null | tail -1
ffprobe -v error -show_entries format=duration:stream=codec_name,sample_rate -of csv=p=0 "$here/files/music/$id-song.m4a"; md5 -q "$here/files/music/$id-song.m4a"
bash "$here/tools/song-start.sh" "$here/files/music/$id-song.m4a"

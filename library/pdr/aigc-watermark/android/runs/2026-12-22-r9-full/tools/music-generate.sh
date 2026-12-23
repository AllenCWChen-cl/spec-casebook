#!/bin/bash
# music-generate.sh: AI Music Generator page ready (picks, 00:00:10, 1 song): press Generate under a screen recording, wait
# for My AI Music to come up by itself with the song, tile the recording, then tools/music-song-check.sh. Charges 5 credits.
# AIGC Watermark R9-n TC-351 / TC-359. Usage: tools/music-generate.sh <case ID>
here="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$here/../../../../../.." && pwd)"; id="$1"
d() { (cd "$root" && node scripts/device-android.ts "$here" "$@" </dev/null); }
rl() { (cd "$root" && node scripts/run-log.ts "$here" "$@" </dev/null); }
d case "$id"; d els "tv_generate |" | grep -q " 5 " || { echo "not ready at 5 credits"; exit 1; }
d els "tv_credit |" | head -1; d record start | tail -1; d shot "$id-before" >/dev/null
date +%T; d id btn_generate | tail -1; rl wait "$id" start in-place | tail -1; d shot "$id-after1" >/dev/null
d waitfor "My AI Music" --timeout 90; rl wait "$id" end | tail -1
d record stop "$id-generate" | tail -1
ffmpeg -v error -y -i "$here/recordings/$id-generate.mp4" -vf "fps=1,scale=300:-1,tile=8x4" -frames:v 1 -update 1 "$here/screenshots/$id-rec-tile.png"
bash "$here/tools/music-song-check.sh" "$id"
ffmpeg -v error -y -i "$here/files/music/$id-song-spec5s.png" "$here/screenshots/$id-spec.png"

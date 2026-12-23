#!/bin/bash
# song-pull.sh — R5-m TC-310, TC-316, TC-322: copies the newest AI Music song whose file name starts with <text> from the app
# container (devicectl; the Files copy cannot be pulled, KP-281) to files/music-r5m/<case ID>-song.mp3, reads its C2PA
# (tools/vc2pa.sh) and how it starts (tools/song-start.sh).
# Usage: tools/song-pull.sh <case ID> "<start of the file name>" "<date in the file name, e.g. Dec 23>"
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; udid="$(cat "$dir/.udid")"; out="$dir/files/music-r5m"; mkdir -p "$out"
A=(--device "$udid" --domain-type appDataContainer --domain-identifier com.cyberlink.ios.powerdirector)
f="$(xcrun devicectl device info files "${A[@]}" 2>/dev/null | grep -F "AIMusic/Audio/$2" | grep -F -- "-$3" | sed -E 's/\.mp3 .*/.mp3/' | tail -1)"
[ -n "$f" ] || { echo "no song named like that"; exit 3; }
echo "$f"; xcrun devicectl device copy from "${A[@]}" --source "$f" --destination "$out/$1-song.mp3" > /dev/null
ls -l "$out/$1-song.mp3" | awk '{print $5" B"}'; "$dir/tools/vc2pa.sh" "$out/$1-song.mp3" "$1"; "$dir/tools/song-start.sh" "$out/$1-song.mp3"

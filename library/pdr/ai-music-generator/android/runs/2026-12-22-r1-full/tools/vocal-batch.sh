#!/bin/bash
# Runs tools/vocal-song.sh for several rows one after another and checks each song with tools/song-check.py while the next one generates.
# Serves TC-068 to TC-087. Usage: tools/vocal-batch.sh "<CASE> <Gender> <Language, _ for a space> <y> [scroll] [suffix]" ...
# A row that stops is named and the next one goes on. The checks are written to files/<CASE>-check.txt.
T="$(cd "$(dirname "$0")" && pwd)"; F="$T/../files"
for a in "$@"; do
  set -- $a; "$T/vocal-song.sh" "$1" "$2" "${3//_/ }" "$4" "$5" "$6"; wait
  [ -f "$F/$1$6-1.mp3" ] && ~/.spec-agent-v2/whisper/venv/bin/python "$T/song-check.py" "$F/$1$6-1.mp3" >"$F/$1$6-check.txt" 2>/dev/null &
done; wait

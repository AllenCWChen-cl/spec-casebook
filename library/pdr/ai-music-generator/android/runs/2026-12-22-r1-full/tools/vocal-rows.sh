#!/bin/bash
# Like tools/vocal-batch.sh, but each row is checked (song-check.py, voice-pitch.py) and recorded (vocal-record.py) while the next row's form is
# filled, and the next Generate press waits for that record, so the by-case log slices keep to their row. Serves TC-088 to TC-105.
# Usage: tools/vocal-rows.sh "<CASE> <Gender> <Language, _ for a space> <y> [scroll]" ...
# Writes files/<CASE>-check.txt, files/<CASE>-voice.txt and files/vocal-songs.log. A row whose language is not clear is printed 「BY HAND」 and not recorded.
T="$(cd "$(dirname "$0")" && pwd)"; F="$T/../files"; PY=~/.spec-agent-v2/whisper/venv/bin/python
rm -f "$F/.checking"
for a in "$@"; do
  set -- $a; "$T/vocal-song.sh" "$1" "$2" "${3//_/ }" "$4" "$5" 2>&1 | tee -a "$F/vocal-songs.log"; wait
  if [ -f "$F/$1-1.mp3" ]; then
    touch "$F/.checking"
    { $PY "$T/song-check.py" "$F/$1-1.mp3" >"$F/$1-check.txt" 2>/dev/null; $PY "$T/voice-pitch.py" "$F/$1-1.mp3" >"$F/$1-voice.txt" 2>/dev/null
      python3 "$T/vocal-record.py" "$1"; python3 "$T/vocal-readings.py" "$1"; rm -f "$F/.checking"; } &
  fi
done; wait

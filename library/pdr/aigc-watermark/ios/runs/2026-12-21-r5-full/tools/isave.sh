#!/bin/bash
# isave.sh — R5-k image rows (TC-240, TC-245, TC-250, TC-255): in the image viewer presses its download icon, waits for
# the toast, screenshots it (<case>-saved), then pulls every camera-roll file newer than the last one (tools/afc.cjs)
# into files/<case>-<tag>-<name> and prints its label box and C2PA summary (tools/icheck.sh).
# Usage: tools/isave.sh <case ID> <tag> <download button accessibility id>
# Drives the phone only through scripts/device.ts; stops when the button is not on screen.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
udid="$(cat "$dir/.udid")"; id="$1"; tag="$2"; btn="$3"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
last="$(node "$dir/tools/afc.cjs" "$udid" newest 1 | tail -1 | sed -E 's/.*IMG_([0-9]+).*/\1/')"; echo "roll before: IMG_$last"
d id "$btn" | tail -1; echo "save at $(date +%T)"
d waitfor "Saved to Photos" --timeout 30 | tail -1 || true
d shot "$id-saved" | tail -1; sleep 2
node "$dir/tools/afc.cjs" "$udid" newest 4 | while read -r p dt rest; do
  n="$(basename "$p")"; num="$(echo "$n" | sed -E 's/IMG_([0-9]+).*/\1/')"
  [ "$num" -gt "$last" ] || continue
  echo "== $p $dt $rest"
  node "$dir/tools/afc.cjs" "$udid" pull "$p" "$dir/files/$id-$tag-$n" > /dev/null
  "$dir/tools/icheck.sh" "$dir/files/$id-$tag-$n" "$id"
done

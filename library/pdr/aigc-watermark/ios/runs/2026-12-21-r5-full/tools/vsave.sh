#!/bin/bash
# vsave.sh — R5-d video C2PA rows (TC-105 – TC-114): once a task shows its result page or 「View」, saves it with the
# given Save control, then pulls every camera-roll file newer than <last IMG number> over AFC (tools/afc.cjs) into
# files/<case>-<tag>-<name> and prints each file's C2PA summary (tools/vc2pa.sh). Auto-written copies (KP-200) are
# pulled too, so the case's result can tell them from the Save.
# Usage: tools/vsave.sh <case ID> <tag> <last IMG number before the generation> <save: id:<id> | lbl:<label> | none> [toast regex]
# Drives the phone only through scripts/device.ts.
set -e
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
udid="$(cat "$dir/.udid")"; id="$1"; tag="$2"; last="$3"; save="$4"; toast="${5:-Save Successful|Saved}"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
case "$save" in
  id:*) d id "${save#id:}" | tail -1; echo "save at $(date +%T)"; d waitfor "$toast" --timeout 90 | tail -1;;
  lbl:*) d lbl "${save#lbl:}" | tail -1; echo "save at $(date +%T)"; d waitfor "$toast" --timeout 90 | tail -1;;
esac
sleep 3
node "$dir/tools/afc.cjs" "$udid" newest 4 | while read -r p dt rest; do
  n="$(basename "$p")"; num="$(echo "$n" | sed -E 's/IMG_([0-9]+).*/\1/')"
  [ "$num" -gt "$last" ] || continue
  echo "== $p $dt $rest"
  node "$dir/tools/afc.cjs" "$udid" pull "$p" "$dir/files/$id-$tag-$n" > /dev/null
  "$dir/tools/vc2pa.sh" "$dir/files/$id-$tag-$n" "$id-$tag-${n%.*}"
done

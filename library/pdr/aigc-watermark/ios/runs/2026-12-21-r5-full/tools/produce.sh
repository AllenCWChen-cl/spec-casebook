#!/bin/bash
# produce.sh — R5-g editor exports (TC-064, TC-067, TC-070, TC-073, TC-076, TC-334): on the open Produce sheet presses
# 「Produce」, waits for the share screen, screenshots it, then pulls every camera-roll file newer than the last one
# (tools/afc.cjs) into files/<case>-<tag>-<name> and prints its C2PA summary (tools/vc2pa.sh).
# Usage: tools/produce.sh <case ID> <file tag>   (stops when the Produce sheet is not open)
# Drives the phone only through scripts/device.ts.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
udid="$(cat "$dir/.udid")"; id="$1"; tag="$2"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
d els | grep -q "produceVideoSettingsVC.UIButton.produce" || { echo "Produce sheet not open"; exit 3; }
last="$(node "$dir/tools/afc.cjs" "$udid" newest 1 | tail -1 | sed -E 's/.*IMG_([0-9]+).*/\1/')"; echo "roll before: IMG_$last"
d id produceVideoSettingsVC.UIButton.produce | tail -1; echo "produce at $(date +%T)"
d waitfor "Upload to My Cloud|Share Video" --timeout 180 | tail -1
d shot "$id-produced" --settle | tail -1
"$dir/tools/vsave.sh" "$id" "$tag" "$last" none

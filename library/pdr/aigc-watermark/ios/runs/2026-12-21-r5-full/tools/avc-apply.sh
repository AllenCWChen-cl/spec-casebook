#!/bin/bash
# avc-apply.sh — R5-l TC-285, TC-290, TC-295: on the open AI Voice Changer panel picks Professional › the tile at <x>
# (45 Jill, 135 Kathleen, 225 Lila), presses Apply, waits in place for 「Voice Changer On」, presses ✓ and
# prints the tracks (shots -01-pick, -02-applied, -03-timeline). Playing and Export: tools/play-export.steps.
# Usage: tools/avc-apply.sh <case ID> <x>   Stops when the voice is not applied. Drives the phone only through device.ts.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; c="$1"
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
W() { (cd "$root" && node scripts/run-log.ts "$dir" wait "$c" "$@" | tail -1); }
D lbl Professional | tail -1; sleep 1; D tap "$2" 727 | tail -1; sleep 1; D shot "$c-01-pick" > /dev/null
D id aIVoiceChangerContent.UIButton.bottomApply | tail -1; echo "apply at $(date +%T)"; W start in-place
D waitfor "Voice Changer On|failed|Failed|error" --timeout 100 | tail -1; W end
D shot "$c-02-applied" > /dev/null; D els StaticText | grep -q "Voice Changer On" || { echo "not applied"; exit 2; }
D id portraitAIVoiceChangerVC.ExtendedTouchAreaButton.applyButton | tail -1; sleep 2
D shot "$c-03-timeline" --settle > /dev/null; D els StaticText | grep -vE "cellTitle|mask"

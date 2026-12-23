#!/bin/bash
# song-gen.sh — R5-m TC-310, TC-316, TC-322: on the AI Music Generator form, filled and checked on screen, presses
# 「Generate Song」, screenshots the popup, goes to My AI Music and waits in place until nothing is generating.
# Usage: tools/song-gen.sh <case ID>    Screenshots m-<nnn>-gen, -list, -done. Drives the phone only through scripts/device.ts.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; n="${1#TC-}"
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
W() { (cd "$root" && node scripts/run-log.ts "$dir" wait "$1" "$2" $3 | tail -1); }
D id aIMusicGenerateVC.UIButton.generate; echo "generate at $(date +%T)"; W "$1" start in-place
D waitfor "Go to My AI Music" --timeout 30 | tail -1; D shot "m-$n-gen" > /dev/null; D texts | head -8
D id aIMusicProgress.UIButton.next | tail -1; sleep 2; D shot "m-$n-list" > /dev/null
D waitfor "Generating|enerating..." --timeout 10 | tail -1 || true
D waitfor "Generating" --gone --timeout 300 --every 5 | tail -1; echo "ready at $(date +%T)"; W "$1" end
sleep 2; D shot "m-$n-done" > /dev/null; D els StaticText | sed -n 1,12p | cut -c1-140

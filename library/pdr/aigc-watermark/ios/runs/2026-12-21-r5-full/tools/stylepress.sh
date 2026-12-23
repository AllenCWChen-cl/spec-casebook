#!/bin/bash
# stylepress.sh — R5-k TC-259, TC-264: on the editor's AI Style Transfer panel presses style cells by position and
# waits in place for each. Prints seconds and any alert; shot <case>-style-<name> after each. An alert is left on
# screen and the script stops there (look, then answer it by hand).
# Usage: tools/stylepress.sh <case> <name>:<x>:<y> [...]
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
c="$1"; shift
for a in "$@"; do
  IFS=: read -r n x y <<< "$a"; t=$(date +%s); D tap "$x" "$y" > /dev/null; sleep 3; seen=0; st=timeout
  while [ $(( $(date +%s) - t )) -lt 90 ]; do
    s="$(D source)"
    if echo "$s" | grep -qi 'AlertDialog\|alertController'; then st=ALERT; break; fi
    if echo "$s" | grep -q 'Working our magic'; then seen=1; elif [ $seen = 1 ] || [ $(( $(date +%s) - t )) -gt 8 ]; then st=done; break; fi
    sleep 1
  done
  D shot "$c-style-$n" > /dev/null; echo "$n $st $(( $(date +%s) - t )) s progress-seen=$seen"
  [ $st = done ] || exit 1
done

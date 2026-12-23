#!/bin/bash
# ttiwait.sh — R5-k Text to Image rows (TC-245, TC-250, TC-255): waits in place on the result page until its
# generationLoading image is gone (the download icon is there while it still draws, O-1), at most <seconds> (default
# 150), prints the time and whether the share button is enabled (true = image ready; false or 「Error」 = look).
# Usage: tools/ttiwait.sh [seconds]     Reads the screen only through scripts/device.ts.
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
end=$(( $(date +%s) + ${1:-150} ))
while [ "$(date +%s)" -lt "$end" ]; do
  x="$(cd "$root" && node scripts/device.ts "$dir" source)"
  if echo "$x" | grep -q "genImageBrowserVC" && ! echo "$x" | grep -q "generationLoading"; then
    echo "drawn at $(date +%T)"; echo "$x" | grep -oE '<[^>]*ttiShare"[^>]*>' | grep -oE 'enabled="[a-z]+"'; echo "$x" | grep -oE 'label="Error"' | head -1; exit 0
  fi
  sleep 3
done
echo "still drawing at $(date +%T)"; exit 1

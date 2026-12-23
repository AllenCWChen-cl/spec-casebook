#!/bin/bash
# banner-wait.sh — R5-m TC-331, TC-333: with an Image to Video form ready (started from the editor's AI Magic), presses
# Generate, goes back to the editor and watches the top of the preview by screenshots only (no page read: the banner is
# not in the accessibility tree, KP-303), until the completion banner covers it; prints the times and stops.
# Then press View (355,213) or Close (56,213) with `drag x y x y 30`.
# Usage: tools/banner-wait.sh <case ID>   → screenshots m-nnn-banner.png. Drives the phone only through scripts/device.ts.
set -e
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; n="${1#TC-}"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
d id imageToVideoEditpageVC.CreditIconButton.generateBtn; echo "generate at $(date +%T)"
(cd "$root" && node scripts/run-log.ts "$dir" wait "$1" start in-place | tail -1)
d waitfor "Processing...|minutes left|elebrity|violate|failed" --timeout 60 | tail -1
d id GenVideoTaskList.UIButton.backButton; sleep 1; d id ImageToVideoEditPage.UIButton.backButton; echo "editor at $(date +%T)"; sleep 3
d shot "m-$n-before" > /dev/null
for i in $(seq 1 150); do
  d shot "m-$n-banner" > /dev/null
  s=$(python3 -c "
from PIL import Image,ImageChops,ImageStat
import sys
a,b=[Image.open('$dir/screenshots/m-$n-%s.png'%x).convert('L').resize((105,228)).crop((0,33,105,55)) for x in ('before','banner')]
print(int(ImageStat.Stat(ImageChops.difference(a,b)).mean[0]))")
  if [ "$s" -gt 12 ]; then echo "banner at $(date +%T) (difference $s)"; (cd "$root" && node scripts/run-log.ts "$dir" wait "$1" end | tail -1); exit 0; fi
  sleep 1
done
echo "no banner by $(date +%T)"; exit 2

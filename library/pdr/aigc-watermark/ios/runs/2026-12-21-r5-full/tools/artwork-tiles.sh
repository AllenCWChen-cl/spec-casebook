#!/bin/bash
# artwork-tiles.sh — R5-m TC-326, TC-329: on My Artwork, opens each tile's task list once, notes its title and first
# rows, takes a screenshot (m-nnn-tile-<n>) and returns with ‹. Scrolls down from the top. Presses nothing in the lists.
# Usage: tools/artwork-tiles.sh <case ID>. Drives the phone only through scripts/device.ts.
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; n="${1#TC-}"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
for i in 1 2 3; do d drag 210 300 210 780 200 > /dev/null; done; sleep 1; seen=" "
for pass in 1 2 3 4 5; do
  for t in $(d els "TTIDailyCell." | grep "^Cell" | awk -F'|' '{split($NF,b,","); if (b[2]>120 && b[2]+20<790) gsub(" ","",$2); print $2}' | sed 's/.*TTIDailyCell\.//'); do
    case "$seen" in *" $t "*) continue;; esac; seen="$seen$t "
    d id "launchpadProjectArtwrokView.TTIDailyCell.$t" > /dev/null; sleep 4; d shot "m-$n-tile-$t" > /dev/null
    p="$(d els)"; echo "$t → $(echo "$p" | grep StaticText | cut -d'|' -f3 | head -7 | tr '\n' ';' | cut -c1-230)"
    b="$(echo "$p" | grep -oE "[A-Za-z]+\.UIButton\.backButton" | head -1)"; d id "$b" > /dev/null; sleep 2
    d els "myArtworkTab" | grep -q myArtworkTab || { echo "not back on My Artwork after $t"; exit 2; }
  done
  d drag 210 700 210 380 400 > /dev/null; sleep 1
done
echo "tiles:$seen"

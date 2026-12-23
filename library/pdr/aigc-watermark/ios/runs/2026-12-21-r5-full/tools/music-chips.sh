#!/bin/bash
# music-chips.sh — R5-m TC-309, TC-315, TC-321: on the AI Music Generator form with every chip list closed and an empty
# description, opens Genre, Mood and Theme in turn, presses every chip once (the list scrolls: it is dragged up until no
# new chip comes), closes the list, and checks each chip's word is in the description. A chip already chosen is taken out
# again by a press and the rows reflow as chips lose their +, so chips are pressed by id, never by position.
# WDA cuts the description value at 500 characters, so later words are listed as missing although they are there: judge by
# the count (all 74 chips, House and Sexy taken out of Tech House and Sexy Drill = 734). Prints pressed / missing per list, the count, the price and the balance; screenshots m-<nnn>-all-<list>.
# Usage: tools/music-chips.sh <case ID>    Drives the phone only through scripts/device.ts; never presses Generate.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
n="${1#TC-}"; V=aIMusicGenerateVC; C=AIMusicLyria3TagChipCell
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
D els "$C" | grep -q Cell && { echo "a chip list is open: close it first"; exit 3; }
for cat in genre mood theme; do
  D id $V.UIButton.tagCategory.$cat > /dev/null; sleep 1; done_="|"; k=0
  while :; do
    new=0; list="$(D els $C)"
    while IFS= read -r l <&3; do
      id="$(echo "$l" | cut -d'|' -f2 | sed 's/^ *//;s/ *$//')"
      [ -n "$id" ] && [[ "$done_" != *"|$id|"* ]] || continue
      D id "$id" > /dev/null; done_="$done_$id|"; k=$((k+1)); new=1
    done 3<<< "$list"
    [ $k = 0 ] || [ $new = 1 ] || break
    D shot "m-$n-all-$cat" > /dev/null; D drag 210 560 210 480 300 > /dev/null; sleep 1
  done
  D shot "m-$n-all-$cat-end" > /dev/null
  src="$(D els UITextView.prompt)"; miss=""; IFS='|' read -ra ids <<< "$done_"
  for id in "${ids[@]}"; do [ -n "$id" ] || continue; w="${id##*ChipCell.}"; [[ "$src" == *"$w"* ]] || miss="$miss [$w]"; done
  D id $V.UIButton.tagCategory.$cat > /dev/null
  echo "$cat: $k chips pressed, missing from the description:${miss:- none}"
done
D els | grep -E 'promptCount|remainCredits|UIButton.generate ' | cut -c1-120
echo "$src"

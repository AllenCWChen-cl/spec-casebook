#!/bin/bash
# music-theme2.sh — R5-m TC-309, TC-315: the twelve Theme chips under the fold, which the first version of tools/music-chips.sh
# missed there (the form scrolled instead of the list). On the AI Music Generator form just opened: Theme › drag the list ›
# press each › close. Prints the description. Usage: tools/music-theme2.sh <case ID>   Never presses Generate.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; V=aIMusicGenerateVC
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
D id $V.UIButton.tagCategory.theme > /dev/null; sleep 1
D drag 210 560 210 480 300 > /dev/null; sleep 1
for t in Broadcasting Cinematic Corporate Drama "Fashion & Beauty" "Horror & Thriller" Meditation Nature Photography Technology Tutorials "Workout & Wellness"; do
  D id "$V.AIMusicLyria3TagChipCell.$t" > /dev/null || { D drag 210 560 210 440 400 > /dev/null; sleep 1; D id "$V.AIMusicLyria3TagChipCell.$t" > /dev/null; }
done
D shot "m-${1#TC-}-theme2" > /dev/null; D els | grep -E "UITextView.prompt|promptCount|remainCredits" | cut -d'|' -f2-4; D id $V.UIButton.tagCategory.theme > /dev/null

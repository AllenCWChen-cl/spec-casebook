#!/bin/bash
# music-rest.sh — R5-m TC-309, TC-315, TC-321: the AI Music Generator controls music-controls.sh and music-chips.sh leave:
# both sliders, the description box (keyboard), Import Reference Image (Add Media › ‹), My AI Music (‹), the credit pill
# (My Credits › ‹) and the trash. Starts with Vocal On, the lists closed, some description typed, the form scrolled to
# its end (sliders at y 669 / 738). Prints values, price and balance after each; screenshots m-<nnn>-<name>.
# Usage: tools/music-rest.sh <case ID> <length x> <songs x>   Drives the phone only through scripts/device.ts; never presses Generate.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
n="${1#TC-}"; V=aIMusicGenerateVC
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
P() { sleep 1; D shot "m-$n-$1" > /dev/null; echo "$1 | $(D els | grep -E 'promptCount|remainCredits|UIButton.generate |generateBtnDisable|Slider|StaticText.*[|] 0[0-9]:[0-9][0-9]' | cut -d'|' -f2-4 | sed 's/aIMusicGenerateVC.//' | tr '\n' ';')"; }
form() { D waitfor "$V.UIButton.history" --timeout 25 | tail -1; }
D els Slider | grep -q "29,659" || { echo "form not scrolled to its end"; exit 3; }
D drag 173 669 "$2" 669 500; P length; D drag 125 738 "$3" 738 500; P songs
D drag 210 340 210 600 400; sleep 1; D id $V.UITextView.prompt | tail -1; P kb
D drag 210 400 210 600 400; P kbclosed
D id $V.UILabel.referenceEmptyHelp | tail -1; D waitfor "materialFullScreenVC.UIButton.backButton" --timeout 20 | tail -1; P ref; D id materialFullScreenVC.UIButton.backButton | tail -1; form
D id $V.UIButton.history | tail -1; D waitfor "aIMusicHistoryVC.UIButton.backButton" --timeout 20 | tail -1; sleep 2; P history; D lbl Favorites | tail -1; P fav; D lbl Generated | tail -1; P gen; D id aIMusicHistoryVC.UIButton.backButton | tail -1; form
D id $V.CreditEntryView.creditEntry | tail -1; D waitfor "creditsHomePage.UIButton.backButton" --timeout 30 | tail -1; sleep 3; P credits; D id creditsHomePage.UIButton.backButton | tail -1; form; P back
D id $V.UIButton.promptClear | tail -1; P trash

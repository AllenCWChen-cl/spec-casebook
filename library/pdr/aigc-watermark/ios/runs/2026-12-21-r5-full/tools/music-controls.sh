#!/bin/bash
# music-controls.sh — R5-m TC-309, TC-315, TC-321: on the AI Music Generator page (just opened, nothing typed, Vocal Off) presses
# each control once: Genre / Mood / Theme (open, the first visible chip, close), Vocal On, both ⓘ, the gender and language
# menus (picks the given values). Prints count / price / balance after each press and
# takes screenshots m-<nnn>-<name>. Never presses Generate. Reference image, My AI Music, My Credits and the trash are left
# to hand, since they open other pages, and so are the two sliders and the description box.
# Usage: tools/music-controls.sh <case ID> <gender> <language>   (chips left to tools/music-chips.sh), or with one chip per list:
#        tools/music-controls.sh <case ID> <genre chip x y> <mood chip x y> <theme chip x y> <gender> <language>
# Drives the phone only through scripts/device.ts; stops when the page is not open.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
c="$1"; n="${c#TC-}"; V=aIMusicGenerateVC
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
P() { sleep 1; D shot "m-$n-$1" > /dev/null; echo "$1 | $(D els | grep -E 'promptCount|remainCredits|UIButton.generate |generateBtnDisable|UISwitch.vocal|Slider|genderValue|languageValue|Dropdown' | awk -F' [|] ' '{print $2"="$3"/"$4}' | sed 's/aIMusicGenerateVC.//' | tr '\n' ';')"; }
D els | grep -q "$V.UIButton.tagCategory.genre" || { echo "AI Music Generator form not open"; exit 3; }
if [ $# -gt 3 ]; then
D id $V.UIButton.tagCategory.genre | tail -1; P genre; D tap $2 $3 --on ChipCell | tail -1
D id $V.UIButton.tagCategory.mood | tail -1; P mood; D tap $4 $5 --on ChipCell | tail -1
D id $V.UIButton.tagCategory.theme | tail -1; P theme; D tap $6 $7 --on ChipCell | tail -1; P chips
D id $V.UIButton.tagCategory.theme | tail -1; shift 6
fi
D id $V.UISwitch.vocal | tail -1; P vocal
D id $V.UIButton.genderInfo | tail -1; P ginfo; D id $V.AIMusicLyria3HintBubbleView.bubble | tail -1 || true
D id $V.UIControl.genderDropdown | tail -1; P gdrop; D lbl "$2" | tail -1; P gender
D id $V.UIButton.languageInfo | tail -1; P linfo; D id $V.AIMusicLyria3HintBubbleView.bubble | tail -1 || true
D id $V.UIControl.languageDropdown | tail -1; P ldrop; D lbl "$3" | tail -1; P language

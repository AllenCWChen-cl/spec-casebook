#!/bin/bash
# avc-controls.sh — R5-l TC-284, TC-289, TC-294: on the editor's AI Voice Changer panel, with nothing applied, presses the
# first four tiles of every category tab (Effect, Professional, Mellow, Bright, Deep, Other), the filter (Female › Save
# filter, reopen › Reset › Save filter, reopen › ✕), the remove icon and the preview's Voice Changer switch.
# Prints the tiles of each tab; screenshots <case>-c-<name>. Never presses Apply, ✓ or the panel's ✕.
# Usage: tools/avc-controls.sh <case ID>    Drives the phone only through scripts/device.ts.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; c="$1"
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
P() { sleep 1; D shot "$c-c-$1" > /dev/null; echo "$1 | $(D els StaticText | grep -E 'ContentCell.UILabel.name|OnOffButton|Filter' | cut -d'|' -f3 | tr '\n' ';')"; }
D els | grep -q "portraitAIVoiceChangerVC.UILabel.title" || { echo "AI Voice Changer not open"; exit 3; }
for t in Effect Professional Mellow Bright Deep Other; do
  D lbl "$t" | tail -1; sleep 1
  for x in 45 135 225 315; do D tap $x 727 | tail -1; sleep 1; done
  P "$t"
done
F=aIVoiceChangerContent.UIButton.filter; V=portraitAIVoiceChangerFilterVC
D id $F | tail -1; P filter
D lbl Female | tail -1; D id $V.UIButton.saveFilter | tail -1; P filter-female
D id $F | tail -1; sleep 1; D id $V.UIButton.reset | tail -1; D id $V.UIButton.saveFilter | tail -1; P filter-reset
D id $F | tail -1; sleep 1; D id $V.ExtendedTouchAreaButton.closeButton | tail -1; P filter-closed
D id aIVoiceChangerContent.UIButton.delete | tail -1; P remove
D id rendererViewController.AIAudioOnOffButton.aiAudioOnOffBtn | tail -1; P switch

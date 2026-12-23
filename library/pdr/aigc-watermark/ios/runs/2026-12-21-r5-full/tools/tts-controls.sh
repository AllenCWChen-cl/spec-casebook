#!/bin/bash
# tts-controls.sh — R5-l TC-274, TC-279: on Text to Speech's 「Select Voice」 page (English (US), nothing generated)
# presses the first seven voices, ⓘ, Apply to entire track, the filter (Female, Reset), every language tab (and the
# first voice of each), My Voices (policy ⓘ, Clone Your Voice › Cancel), then goes back to English (US) › Sophie.
# After each press it prints the price and the balance shown; screenshots <case>-c-<name>.
# Usage: tools/tts-controls.sh <case ID>    Drives the phone only through scripts/device.ts; never presses Generate.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"; c="$1"
D() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
P() { sleep 1; D shot "$c-c-$1" > /dev/null; echo "$1 | $(D els StaticText | grep -E 'subfix|remainCredits|minCredits' | cut -d'|' -f3 | tr '\n' ';')"; }
D els | grep -q "tTSSelectVoiceVC.UILabel.title" || { echo "Select Voice not open"; exit 3; }
for y in 292 362 434 505 577 650 220; do D tap 200 $y | tail -1; P "voice$y"; done
D id tTSSelectVoiceVC.UIButton.info | tail -1; P info
D id tTSSelectVoiceVC.UIButton.info | tail -1; P info-off
D id tTSSelectVoiceVC.UILabel.applyAll | tail -1; P applyall
D id tTSSelectVoiceVC.UILabel.applyAll | tail -1; P applyall-off
F=aIStorytellingVoiceoverPageVC.UIButton.filter
D id $F | tail -1; P filter
D lbl Female | tail -1; D id aiStorytellingVoiceoverFilter.button.apply | tail -1; P filter-female
D id $F | tail -1; sleep 1; D id aiStorytellingVoiceoverFilter.button.reset | tail -1; D id aiStorytellingVoiceoverFilter.button.apply | tail -1; P filter-reset
for l in "English (UK)" Chinese Japanese French German Korean Spanish Italian Portuguese; do
  D lbl "$l" | tail -1; sleep 1; D tap 200 220 | tail -1; P "lang-${l// /}"
done
for i in 1 2 3 4; do D drag 60 146 380 146 > /dev/null; sleep 0.5; done
D tap 60 146 --on myVoices | tail -1; P myvoices
D id storyVideoStyle.button.info | tail -1; P policy
D id voiceCloneHintView.UIButton.gotIt | tail -1; sleep 1
D id aIStorytellingVoiceoverPageVC.button.clone | tail -1; P clone
D lbl Cancel | tail -1; sleep 1
D lbl "English (US)" | tail -1; sleep 1; D tap 200 220 | tail -1; P back

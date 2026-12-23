#!/bin/bash
# ttv-gen.sh — R5-e Text to Video C2PA rows (TC-097 – TC-104): from the AI Magic tab opens Text to Video (Try it now if
# shown), picks <model> in the model sheet (scrollto), types the tulip prompt, prints the form's model / settings /
# Generate label and balance, presses Generate, waits in place (run-log wait start/end; Processing... and
# Downloading.. waited out), opens the newest task's View (355,258) and saves it with tools/vsave.sh (pulls every new
# camera-roll file and prints its C2PA summary), then goes back to the AI Magic tab and prints the balance.
# Usage: tools/ttv-gen.sh <case ID> <file tag> <model name as the sheet shows it>
# Fixed in R5-e after TC-100's first try generated the default model: pipefail, the sheet's scroll band, a model check before Generate.
# Drives the phone only through scripts/device.ts. Stops (exit 2) when the newest task ends in an error.
set -eo pipefail
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
udid="$(cat "$dir/.udid")"; id="$1"; tag="$2"; model="$3"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
p="${id#TC-}"
d case "$id" | tail -1
d id launcher.collectionViewCell.pdrm_launcher_AI_create_Text_to_Video | tail -1; sleep 3
d tapif "Try it now" | tail -1; sleep 2
d id ttvModelDropdown.UIView.headerView | tail -1; sleep 2
d scrollto "$model" 210 240 860 | tail -1
d lbl "$model" | tail -1; sleep 2
d setval ttvPromptInputView.UITextView.textView "One red tulip sways gently in soft morning light by the window" | tail -1
d tap 300 140 | tail -1; sleep 1
d els | grep -E "headerTitleLabel|remainCredits|generateBtn|characterCount" || true
d els | grep -q "headerTitleLabel | $model |" || { echo "MODEL NOT SET to $model: stopping before Generate"; exit 3; }
d shot "e-$p-filled" | tail -1
last="$(node "$dir/tools/afc.cjs" "$udid" newest 1 | tail -1 | sed -E 's/.*IMG_([0-9]+).*/\1/')"; echo "roll before: IMG_$last"
d id textToVideoEditpageVC.UIButton.generateBtn | tail -1; echo "generate at $(date +%T)"
(cd "$root" && node scripts/run-log.ts "$dir" wait "$id" start in-place | tail -1)
d waitfor "GenVideoTaskList.UILabel.titleLabel" --timeout 30 | tail -1
d shot "e-$p-gen" | tail -1
d waitfor "Processing..." --gone --timeout 900 --every 10 | tail -1
d waitfor "Downloading.." --gone --timeout 180 --every 3 | tail -1
echo "ready at $(date +%T)"; (cd "$root" && node scripts/run-log.ts "$dir" wait "$id" end | tail -1)
d shot "e-$p-done" | tail -1
d els StaticText | sed -n 4,8p
if d els | grep -qE "View Details \| [0-9]+,2[0-9][0-9],"; then echo "TASK FAILED (View Details): stopping before View"; exit 2; fi
d tap 355 258 | tail -1
d waitfor genVideoProduceAndShare.UIButton.save --timeout 30 | tail -1
"$dir/tools/vsave.sh" "$id" "$tag" "$last" id:genVideoProduceAndShare.UIButton.save
d shot "e-$p-saved" | tail -1
d id ProduceAndShare.UIButton.backButton | tail -1; sleep 2; d id GenVideoTaskList.UIButton.backButton | tail -1; sleep 2
d els | grep -E "remainCredits" || true

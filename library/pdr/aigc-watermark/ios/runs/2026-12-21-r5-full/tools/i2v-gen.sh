#!/bin/bash
# i2v-gen.sh — Image to Video C2PA rows (R5-c: TC-088 – TC-095): from the Custom form with model, photo and prompt
# already set, presses Generate, waits in place for the newest task (polls until no 「Processing...」 / 「minutes left」),
# opens the newest row's View (357,257), saves, pulls the new camera-roll file over AFC and prints its C2PA summary.
# Usage: tools/i2v-gen.sh <case ID> <file tag>   (run from anywhere; drives the phone only through scripts/device.ts)
# Stops with exit 2 when the newest task ends in Error (「View Details」).
# Before / after files and times are printed so the case's result can quote them.
set -e
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
udid="$(cat "$dir/.udid")"; id="$1"; tag="$2"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
before="$(node "$dir/tools/afc.cjs" "$udid" newest 1 | tail -1)"; echo "roll before: $before"
d els | grep -E "remainCredits|headerTitleLabel|subfix" || true
d id imageToVideoEditpageVC.CreditIconButton.generateBtn; echo "generate at $(date +%T)"
(cd "$root" && node scripts/run-log.ts "$dir" wait "$id" start in-place | tail -1)
d waitfor "Processing...|minutes left|Celebrity|violate|failed" --timeout 90 | tail -1
d shot "c-${id#TC-}-proc" > /dev/null
for i in $(seq 1 60); do
  n=$(d els | grep -cE "Processing\.\.\.|minutes left|Downloading" || true)
  [ "$n" = "0" ] && break; sleep 10
done
echo "done at $(date +%T)"; (cd "$root" && node scripts/run-log.ts "$dir" wait "$id" end | tail -1)
d els | grep -E "StaticText" | sed -n 4,8p
mid="$(node "$dir/tools/afc.cjs" "$udid" newest 1 | tail -1)"; echo "roll before Save: $mid"
d shot "c-${id#TC-}-list" > /dev/null
if d els | grep -qE "View Details \| [0-9]+,2[0-9][0-9],"; then echo "TASK FAILED (Error / View Details): stopping before View"; exit 2; fi
d tap 357 257; sleep 4
d els | grep -E "UILabel.prompt|UIButton.save" || true
d id genVideoProduceAndShare.UIButton.save
d waitfor "Save Successful" --timeout 60 | tail -1; sleep 2
d shot "c-${id#TC-}-saved" > /dev/null
new="$(node "$dir/tools/afc.cjs" "$udid" newest 1 | tail -1)"; echo "roll after Save: $new"
p="${new%% *}"; f="$(basename "$p")"
node "$dir/tools/afc.cjs" "$udid" pull "$p" "$dir/files/$id-$tag-$f" | tail -1
"$dir/tools/vc2pa.sh" "$dir/files/$id-$tag-$f" "$id"
d id ProduceAndShare.UIButton.backButton; sleep 2; d id GenVideoTaskList.UIButton.backButton; sleep 2
d els | grep -E "remainCredits|headerTitleLabel" || true

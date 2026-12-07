#!/bin/bash
# Segment B: tap storyboard Generate, then Wi-Fi off once the first text-to-image call starts, on again after $1 s.
B=/Users/ethanhsu/Desktop/pdr-spec-agent-v2/library/pdr/video-enhance/android/runs/2026-12-02-tr261202-0016-verify/B
D=$B/segB-dev.sh
LOG=$(ls -t $B/logs/.live/logcat-*.txt | head -1)
N0=$(wc -l < "$LOG" | tr -d " ")
$D id button_mini_drama_credit_confirm; echo "tapped $(date +%T)"
for i in $(seq 1 240); do
  if tail -n +$N0 "$LOG" | grep -q 'text-to-image\|TextToImage'; then break; fi
  sleep 0.5
done
echo "t2i seen $(date +%T)"; sleep ${2:-3}
$D wifi off; echo "wifi off $(date +%T)"
sleep ${1:-20}
$D wifi on; echo "wifi on $(date +%T)"

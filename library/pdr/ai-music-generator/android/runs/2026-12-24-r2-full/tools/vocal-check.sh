#!/bin/bash
# TC-068 through TC-119, one A53 QA generation only, after music-form.ts and manual form review.
# From repo root: bash <run dir>/tools/vocal-check.sh TC-068 [-b] [--resume-list] [--force hi,en]
# Stops on any discrepancy. Recover the current job manually before any new action.
set -euo pipefail
run=$(dirname "$0")/..
serial=$(cat "$run/.serial")
[[ "$serial" == R5CTB22S05Y && "$1" =~ ^TC-(06[89]|0[7-9][0-9]|1[01][0-9])$ ]] || exit 2
id=$1
shift
name="$id"
form="$id-form"
if [[ ${1:-} == -b ]]; then name="$id-b"; form="$id-2-form"; shift; fi
[[ -f "$run/screenshots/$form.png" && ! -f "$run/screenshots/$name-task.png" ]]
device() { node scripts/device-android.ts "$run" "$@"; }
media() { adb -s "$serial" shell cmd media_session volume --stream 3 --set "$1" --get | tail -1; }
waitmark() { node scripts/run-log.ts "$run" wait "$id" "$@"; }
prompt="A pop song about a summer trip with friends"
title="$prompt"
recipe="$run/../../recipes/vocal-task.steps"
if [[ "$id" > TC-105 ]]; then
  prompt=$(cat "$run/../2026-12-22-r1-full/files/desc/$id.txt")
  [[ -n "$prompt" ]]
  prompt=${prompt//$'\n'/ }
  title=${prompt:0:16}
  recipe="$run/../../recipes/description-task.steps"
fi
if [[ ${1:-} == --resume-list ]]; then
  shift
  [[ -f "$run/logs/song-lists/$name.json" && ! -f "$run/files/$name-1.mp3" ]]
  tail -1 "$run/waits.jsonl" | grep -q '"case":"'"$id"'","what":"start"'
  device expect iv_my_music_back
  device do "$recipe" "$name" --from 5
else
  device case "$id"
  if [[ "$id" > TC-105 ]]; then
    actual=$(device els et_prompt | awk -F ' \\| ' '$2=="et_prompt" {print $3}')
    [[ "$actual" == "$prompt" ]] || { echo 'Check description before Generate'; exit 1; }
  else
    device expect "$prompt"
  fi
  node scripts/pull-songs.ts "$run" "$name" before
  device id btn_generate
  waitmark start in-place
  device do "$recipe" "$name"
fi
for attempt in {1..16}; do
  current=$(device els)
  header=$(echo "$current" | awk -F ' \\| ' '$2=="tv_my_music_header_date"{if(!seen++) print $3}')
  if [[ "$header" == *Failed* || "$header" == *Retry* ]]; then
    waitmark end
    device shot "$name-failed"
    echo "Top task $header, inspect View Details and ledger before any retry."
    exit 1
  fi
  [[ -n "$header" ]]
  first=$(echo "$current" | awk -F ' \\| ' '$2=="iv_my_music_song_play" && !play {print $0;play=1} $2=="tv_my_music_song_title" && !title {print $3;title=1} $2=="tv_my_music_song_duration" && !dur {print $3;dur=1}')
  [[ "$first" == *"1. $title"* && "$first" == *"iv_my_music_song_play"* ]] || { echo 'Inspect top song'; exit 1; }
  [[ "$first" == *disabled* ]] || break
  device wait 1
done
echo "$first"
[[ "$first" != *disabled* ]]
waitmark end
node scripts/pull-songs.ts "$run" "$name" pull 1
node scripts/song-check.ts "$run/files/$name-1.mp3" "$@" > "$run/files/$name-metrics.json" &
check=$!
trap 'media 0' EXIT
media 1
device do "$run/../../recipes/vocal-play.steps" "$name"
media 0
trap - EXIT
wait "$check"
cat "$run/files/$name-metrics.json"
grep -oE 'totalRemain=[0-9]+' "$run"/logs/.live/logcat-*.txt | tail -2

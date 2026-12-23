#!/bin/bash
# vwait.sh — R5-d (TC-105 – TC-114): waits in place on a tool's task list until no row shows 「Processing...」,
# 「minutes left」 or 「Downloading」 (polls device.ts els every 10 s, at most <max polls>, default 90), then prints the
# time and the first task rows. Usage: tools/vwait.sh [max polls]
dir="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$dir/../../../../../.." && pwd)"
d() { (cd "$root" && node scripts/device.ts "$dir" "$@"); }
for i in $(seq 1 "${1:-90}"); do
  n=$(d els | grep -cE "Processing\.\.\.|minutes left|Downloading|seconds left")
  [ "$n" = "0" ] && break; sleep 10
done
echo "done at $(date +%T)"; d els | grep StaticText | sed -n 4,9p

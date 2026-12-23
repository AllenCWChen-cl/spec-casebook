#!/bin/zsh
# compare-held.sh: hold the AI Style Transfer panel's compare button for 4 s through device-android.ts and take a
# screencap while it is held (AIGC Watermark TC-282, TC-288). SM-A5560. Usage: tools/compare-held.sh <TAG>
# → screenshots/<TAG>-compare-held.png
RUN=$(cd "$(dirname "$0")/.." && pwd); ROOT=$(cd "$RUN/../../../../../.." && pwd); cd "$ROOT"
SERIAL=$(cat "$RUN/.serial")
node scripts/device-android.ts "$RUN" hold 995 1259 4 --on btn_compare > /dev/null 2>&1 & 
sleep 2.8; adb -s $SERIAL exec-out screencap -p > "$RUN/screenshots/$1-compare-held.png"; wait
echo "$1-compare-held.png"

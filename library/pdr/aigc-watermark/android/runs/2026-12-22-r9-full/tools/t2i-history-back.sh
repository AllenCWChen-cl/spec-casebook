#!/bin/zsh
# t2i-history-back.sh: which step on the Text to Image page makes system Back on its history page close Text to Image
# too (AIGC Watermark TC-270 / TC-276, O-38). Starts in the editor with the overlay photo at 650,1708. Opens the page
# from PIP Photo toolbar > Tools, runs one stretch, then history > Back, and prints the page shown.
# Usage: tools/t2i-history-back.sh "<name>" "<cmd ;; cmd ...>"
RUN=$(cd "$(dirname "$0")/.." && pwd); ROOT=$(cd "$RUN/../../../../../.." && pwd); cd "$ROOT"
d(){ node scripts/device-android.ts "$RUN" "$@"; }
if ! d texts | grep -q 'Generate image'; then
  d do 'tap 650 1708 --on item_view_thumbnail_view ;; wait 1 ;; fingerdrag 1000 2230 150 2230 ;; wait 1 ;; fingerdrag 1000 2230 150 2230 ;; wait 1 ;; tap 723 2215 --on Tools|label|icon ;; wait 1 ;; tap 641 1980 --on Text|label|icon ;; waitfor "Generate image" ;; wait 1' 2>&1 | tail -1
fi
d do "$2" 2>&1 | tail -1
d do 'id iv_history ;; wait 3 ;; back ;; wait 2' 2>&1 | tail -1
echo "$1 -> $(d texts | grep -m1 -E 'Generate image|Overlay|Manage')"

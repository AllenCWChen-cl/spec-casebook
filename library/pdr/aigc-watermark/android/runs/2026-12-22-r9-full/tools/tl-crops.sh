#!/bin/bash
# tl-crops.sh: the top-left 30% x 20% of the frames tools/itv-pull-check.sh grabbed, side by side, for looking at the AI
# label. AIGC Watermark R9-n TC-366 / TC-370 / TC-373. Usage: tools/tl-crops.sh <case ID> <tag>  → screenshots/<ID>-crops.png
s="$(cd "$(dirname "$0")/.." && pwd)/screenshots"; f="$s/$1-itv-$2-off-f"
ffmpeg -v error -y -i "${f}0.0.png" -i "${f}1.9.png" -i "${f}2.1.png" -filter_complex "[0]crop=iw*.5:ih*.4:0:0[a];[1]crop=iw*.5:ih*.4:0:0[b];[2]crop=iw*.5:ih*.4:0:0[c];[a][b][c]hstack=3" -frames:v 1 -update 1 "$s/$1-crops.png"

#!/bin/bash
# corner-sheet.sh: the top-left 300 x 300 px of a saved video at 3 frames a second over its whole length, one sheet, for
# 「no AI label in any frame」 (AIGC Watermark TC-066/069/072/075/078). Presses nothing.
# Usage: tools/corner-sheet.sh <name of files/<name>.mp4>  → screenshots/<name>-sheet.png
set -e
here="$(cd "$(dirname "$0")/.." && pwd)"
ffmpeg -v error -y -i "$here/files/$1.mp4" -vf "fps=3,crop=300:300:0:0,scale=100:-1,tile=18x3" -frames:v 1 "$here/screenshots/$1-sheet.png"

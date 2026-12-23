#!/bin/bash
# music-chips-all.sh: AI Music Generator page at its defaults: Acoustic on and off, then every Genre, Mood and Theme chip
# once (tools/music-chips.sh); names any chip a sweep missed against the counts 36 / 26 / 24. Then play
# recipes/music-controls.steps. AIGC Watermark R9-n TC-350 / TC-358. Usage: tools/music-chips-all.sh <case ID>
here="$(cd "$(dirname "$0")/.." && pwd)"; root="$(cd "$here/../../../../../.." && pwd)"
d() { (cd "$root" && node scripts/device-android.ts "$here" "$@" </dev/null); }
d case "$1"
d do "tap 165 411 --on Acoustic ;; shot $1-select ;; tap 165 411 --on Acoustic ;; shot $1-deselect" | tail -1
bash "$here/tools/music-chips.sh" 357 575 | tr '\n' ';'; echo
bash "$here/tools/music-chips.sh" 688 906 | tr '\n' ';'; echo
d drag 540 1000 540 400 600 | tail -1
bash "$here/tools/music-chips.sh" 958 1176 | tr '\n' ';'; echo
d els "tv_credit |" | head -1

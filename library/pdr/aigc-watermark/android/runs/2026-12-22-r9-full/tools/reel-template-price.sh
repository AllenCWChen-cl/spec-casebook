#!/bin/bash
# reel-template-price.sh: from the Reel Creator Home, open the template card at X Y, read its name, input type and
# length, tap 「Use」, pick the camera photo at the Add Media tile PX PY (default 199 1095, the pink bottle on the
# A55's Camera album), read the 「Generate ◆ N」 price, then go back to the Home (media page ‹ → Add Media ‹ → preview ‹).
# Nothing is generated. AIGC Watermark R6-j control rows TC-198 / TC-204 / TC-210 (one press per Cinematic template).
# Copied from R7 for R8-j, from R8 for R9-j.
# Usage: tools/reel-template-price.sh <X> <Y> [PX PY]   (drives the phone only through scripts/device-android.ts)
here="$(cd "$(dirname "$0")/.." && pwd)"
root="$(cd "$here/../../../../../.." && pwd)"
d() { (cd "$root" && node scripts/device-android.ts "$here" "$@"); }
x="$1"; y="$2"; px="${3:-199}"; py="${4:-1095}"
d tapif Close >/dev/null 2>&1  # R9-j: the 「Good news!」 notice of a reel started earlier
d tap "$x" "$y" --on image_template_card >/dev/null || { echo "no template card at $x $y"; exit 1; }
d waitfor "Use" --timeout 10 >/dev/null || { echo "no template preview"; exit 1; }
info=$(d texts | grep -v '^[0-9.]*$' | tr '\n' ' ')
d lbl Use >/dev/null
d waitfor "Add Media" --timeout 10 >/dev/null || { echo "no Add Media after Use ($info)"; exit 1; }
d tap "$px" "$py" >/dev/null
d waitfor "Generate" --timeout 10 >/dev/null || { echo "no Generate after the pick ($info)"; exit 1; }
price=$(d els | grep reelCreatorPreviewGeneratePrice | awk -F'|' '{gsub(/ /,"",$3); print $3}')
pill=$(d els | grep ' tv_credit ' | awk -F'|' '{gsub(/ /,"",$3); print $3}')
d id iv_back >/dev/null; d waitfor "Add Media" --timeout 8 >/dev/null
d id top_toolbar_back >/dev/null; d waitfor "Use" --timeout 8 >/dev/null
d id iv_back >/dev/null; d waitfor "Cinematic" --timeout 8 >/dev/null || { echo "$info| price $price | pill $pill; then not back on the Home"; exit 1; }
echo "$info| price $price | pill $pill"

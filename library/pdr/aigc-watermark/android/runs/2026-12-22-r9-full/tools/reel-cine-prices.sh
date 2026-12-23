#!/bin/bash
# reel-cine-prices.sh: on the Reel Creator Home, open each of the six Cinematic templates once, pick the camera photo
# in Add Media and print its price (tools/reel-template-price.sh); ends on the Home with the Cinematic row at its
# start. Finds the row's height itself (the Cinematic title must be on screen). Nothing is generated.
# AIGC Watermark R9-j TC-196 / TC-198 / TC-204 / TC-210. Usage: tools/reel-cine-prices.sh
# Drives the phone only through scripts/device-android.ts.
here="$(cd "$(dirname "$0")/.." && pwd)"
root="$(cd "$here/../../../../../.." && pwd)"
d() { (cd "$root" && node scripts/device-android.ts "$here" "$@"); }
rowy() {
  d els | awk -F'|' '/text_theme_name/ && /Cinematic/ {split($5,a,","); t=a[2]+0; f=1; next}
    /image_template_card/ {split($5,b,","); y[++n]=b[2]+0; h[n]=b[4]+0}
    END {if(!f) exit 1; m=99999; for(i=1;i<=n;i++) if(y[i]>t && y[i]<m) {m=y[i]; k=h[i]} if(m==99999) exit 1; print int(m+k/2)}'
}
y=$(rowy) || { echo "the Cinematic row is not on screen"; exit 1; }
for x in 214 585 933; do bash "$here/tools/reel-template-price.sh" $x "$y" || exit 1; done
d drag 1000 "$y" 100 "$y" 800 >/dev/null; sleep 1
for x in 237 608 945; do bash "$here/tools/reel-template-price.sh" $x "$y" || exit 1; done
d drag 100 "$y" 1000 "$y" 800 >/dev/null; d drag 100 "$y" 1000 "$y" 800 >/dev/null
echo "done, row y $y"

#!/bin/zsh
# Walks one open-able tag box of the generator page and compares it with the CMS list. Serves TC-017, TC-018, TC-019.
# Usage: tools/tag-box.sh <CASE> <Genre|Mood|Theme>   (generator page open, that box closed)
# Opens the box, scrolls it to its end and back up, checks the chips row did not move, closes it; screenshots <CASE>-open/-end/-top/-closed.
RUN=$(cd "$(dirname "$0")/.." && pwd); ROOT=$(cd "$RUN" && git rev-parse --show-toplevel)
D() { (cd "$ROOT" && node scripts/device-android.ts "$RUN" "$@"); }
C=$1; N=$2; P=layout_${(L)N}_pill; F=$(mktemp)
chips() { D els tv_tag_chip | awk -F' [|] ' '{print $3}'; }
pill() { D els $P | awk -F' [|] ' '{print $5}'; }
D case $C; Y0=$(pill); D id $P; sleep 1.5; D shot $C-open >/dev/null; chips >> $F; D els scroll_tag_chips
prev=""
for i in 1 2 3 4 5 6 7 8; do
  D fingerdrag 540 1370 540 1080 10 >/dev/null; sleep 1; now=$(chips); echo "$now" >> $F
  [ "$now" = "$prev" ] && break; prev=$now
done
D shot $C-end >/dev/null; echo "pill before $Y0, at the end $(pill)"
for i in 1 2 3 4 5 6 7 8; do D fingerdrag 540 1080 540 1370 10 >/dev/null; sleep 0.8; now=$(chips); [ "$now" = "$prev" ] && break; prev=$now; done
D shot $C-top >/dev/null; echo "first after scrolling up: $(chips | head -1)"
D id $P; sleep 1; D shot $C-closed >/dev/null; echo "box after closing: [$(D els scroll_tag_chips)]"
python3 - "$F" "$N" "$ROOT/library/pdr/ai-music-generator/specs/2026-12-22/extracted/cms-tags.md" <<'P'
import sys
seen=list(dict.fromkeys(l.strip() for l in open(sys.argv[1]) if l.strip()))
t=open(sys.argv[3]).read().split('## '+sys.argv[2])[1].split('\n\n')[1]
cms=[x.strip() for x in t.split('·')]
print(len(seen),'on the phone,',len(cms),'in the CMS; missing',[x for x in cms if x not in seen],'extra',[x for x in seen if x not in cms],'same order',seen==cms)
P

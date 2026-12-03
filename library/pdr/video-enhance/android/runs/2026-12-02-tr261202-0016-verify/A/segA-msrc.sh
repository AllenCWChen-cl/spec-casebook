#!/bin/bash
# Segment A: page source with every window (enableMultiWindows), phone R5CXA1FBTFJ only. Usage: segA-msrc.sh OUT.xml
R=/Users/ethanhsu/Desktop/pdr-spec-agent-v2/library/pdr/video-enhance/android/runs/2026-12-02-tr261202-0016-verify/A
S=$(cat $R/.session); B=http://127.0.0.1:4724/session/$S
[ "$(cat $R/.serial)" = "R5CXA1FBTFJ" ] || { echo wrong serial; exit 1; }
curl -s -X POST -H 'Content-Type: application/json' -d '{"settings":{"enableMultiWindows":true}}' $B/appium/settings >/dev/null
curl -s $B/source | python3 -c 'import json,sys; print(json.load(sys.stdin)["value"])' > "$1"
curl -s -X POST -H 'Content-Type: application/json' -d '{"settings":{"enableMultiWindows":false}}' $B/appium/settings >/dev/null
python3 - "$1" <<'PY'
import re,sys
t=open(sys.argv[1]).read()
for m in re.finditer(r'<([\w.]+) [^>]*?text="([^"]*)"[^>]*?resource-id="([^"]*)"[^>]*?content-desc="([^"]*)"|<([\w.]+) [^>]*', t): pass
for m in re.finditer(r'<(\S+) ([^>]*)>', t):
    a=dict(re.findall(r'([\w-]+)="([^"]*)"', m.group(2)))
    if 'bounds' not in a: continue
    rid=a.get('resource-id','').split('/')[-1]; tx=a.get('text',''); cd=a.get('content-desc','')
    if rid or tx or cd: print(m.group(1).split('.')[-1],'|',rid,'|',tx[:60],'|',cd[:40],'|',a['bounds'])
PY

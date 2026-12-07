#!/usr/bin/env bash
# Usage: mem.sh <label>  — appends one row to mem.tsv in this folder (MB).
# Columns: time label pid NativePSS NativeAlloc JavaHeapPSS DalvikAlloc Graphics GLmtrack TotalPSS Bitmaps(count/MB) Activities leakLinesCum
D="$(cd "$(dirname "$0")" && pwd)"
S=RFCW2198L7B
P=com.cyberlink.photodirector
M=$(adb -s $S shell dumpsys meminfo $P)
pid=$(echo "$M" | grep -o 'pid [0-9]*' | head -1 | cut -d' ' -f2)
mb(){ awk -v k="$1" -v c="$2" '$0 ~ k {print int($c/1024); exit}'; }
npss=$(echo "$M" | grep -m1 '^ *Native Heap' | awk '{print int($3/1024)}')
nalloc=$(echo "$M" | grep -m1 '^ *Native Heap' | awk '{print int($8/1024)}')
dalloc=$(echo "$M" | grep -m1 '^ *Dalvik Heap' | awk '{print int($8/1024)}')
java=$(echo "$M" | grep -m1 'Java Heap:' | awk '{print int($3/1024)}')
gfx=$(echo "$M" | grep -m1 'Graphics:' | awk '{print int($2/1024)}')
gl=$(echo "$M" | grep -m1 'GL mtrack' | awk '{print int($3/1024)}')
tot=$(echo "$M" | grep -m1 'TOTAL PSS:' | awk '{print int($3/1024)}')
bmp=$(echo "$M" | grep -m1 'Bitmap (malloced):' | awk '{print $3"/"int($4/1024)}')
acts=$(echo "$M" | grep -m1 'Activities:' | awk '{print $NF}')
live=$(ls -t "$D"/logs/.live/logcat-*.txt 2>/dev/null | head -1)
leak=0; [ -n "$live" ] && leak=$(cat "$D"/logs/.live/logcat-*.txt 2>/dev/null | grep -c "Memory Leak Detected")
row="$(date +%H:%M:%S)	$1	pid=$pid	NativePSS=$npss	NativeAlloc=$nalloc	JavaPSS=$java	DalvikAlloc=$dalloc	Graphics=$gfx	GL=$gl	TotalPSS=$tot	Bitmap=$bmp	Acts=$acts	leakCum=$leak"
echo "$row" >> "$D/mem.tsv"
echo "$row"

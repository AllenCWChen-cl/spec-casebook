#!/usr/bin/env python3
# yuv-compare.py: compare saves of one video on their raw (untagged, untouched) Y, U, V values, so a missing colour tag
# cannot shift the comparison: per frame number and file the mean Y U V below the AI label's band (top 13% left out) and
# of three 32-sample patches; then the mean absolute Y difference to the first file. Standard library + ffmpeg only.
# AIGC Watermark R9-e TC-036 (「The rest of the video is unchanged」).
# Usage: python3 -I tools/yuv-compare.py <frame,frame,...> <first.mp4> <other.mp4> [...]
import os, subprocess, sys
def frame(f, n):
    o = subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',')
    w, h = int(o[0]), int(o[1])
    b = subprocess.run(['ffmpeg','-v','error','-noautorotate','-i',f,'-vf',f'select=eq(n\\,{n})','-frames:v','1','-pix_fmt','yuv420p','-f','rawvideo','-'],capture_output=True).stdout
    s = w*h; c = s//4
    return [(b[:s], w, h), (b[s:s+c], w//2, h//2), (b[s+c:s+2*c], w//2, h//2)]
def patch(p, fy, fx):
    d, w, h = p; y0, x0 = int(h*fy), int(w*fx)
    return sum(sum(d[(y0+i)*w+x0:(y0+i)*w+x0+32]) for i in range(32))/1024
for n in sys.argv[1].split(','):
    base = None
    for f in sys.argv[2:]:
        fr = frame(f, n); m = []
        for d, w, h in fr:
            t = int(h*.13)*w; m.append(sum(d[t:])/len(d[t:]))
        y, w, h = fr[0]; y = y[int(h*.13)*w:]
        diff = '' if base is None else f"  |dY| to first {sum(abs(a-b) for a, b in zip(base, y))/len(y):.2f}"
        base = base or y
        print(f"frame {n} {os.path.basename(f)}: mean {' '.join(f'{v:.1f}' for v in m)}; patches " + ' | '.join(' '.join(f'{patch(p, *q):.0f}' for p in fr) for q in ((.2,.7),(.35,.5),(.75,.8))) + diff)

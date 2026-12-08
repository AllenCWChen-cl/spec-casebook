"""boxes.json from the sheets' own red app boxes (design.ts sheet draws them at (220,40,40) on the app half):
the union of the red rectangle edges on the right half, as fractions of the frame, padded 1 %. Manual boxes win."""
import glob, json, os, sys
import numpy as np
from PIL import Image
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANUAL = {"17.0.0_rc11_unsupported_label.jpg": [[0.678, 0.405, 0.829, 0.545]],   # the refused orange tile (the sheet's projected box is off)
          # a red picture element (a cap, a badge) also matched; only the sheet's own box is kept
          "17.0.0_rc27_my_credits_weight.jpg": [[0.529, 0.11, 0.635, 0.162]]}
out = {}
for f in sorted(glob.glob(os.path.join(B, "*_images", "*", "*.jpg"))):
    n = os.path.basename(f)
    if n in MANUAL: out[n] = MANUAL[n]; continue
    a = np.asarray(Image.open(f).convert("RGB")).astype(int); H, W, _ = a.shape; x0 = (W + 20) // 2
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (abs(r - 220) < 30) & (g < 75) & (b < 75); m[:, :x0] = False
    # keep only straight edges: runs of 30+ px in a row or a column
    keep = np.zeros_like(m)
    for y in range(H):
        row = m[y]; run = 0
        for x in range(W):
            run = run + 1 if row[x] else 0
            if run == 30: keep[y, x - 29:x + 1] = True
            elif run > 30: keep[y, x] = True
    for x in range(x0, W):
        col = m[:, x]; run = 0
        for y in range(H):
            run = run + 1 if col[y] else 0
            if run == 30: keep[y - 29:y + 1, x] = True
            elif run > 30: keep[y, x] = True
    from scipy import ndimage
    lab, k = ndimage.label(ndimage.binary_dilation(keep, iterations=3))
    boxes = []
    for sl in ndimage.find_objects(lab):
        y0, y1, x0b, x1b = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        if max(y1 - y0, x1b - x0b) < 30: continue
        boxes.append([round(float(v), 3) for v in (max(0, x0b / W - .005), max(0, y0 / H - .005), min(1, x1b / W + .005), min(1, y1 / H + .005))])
    if not boxes: print("NO BOX", n); continue
    out[n] = boxes
json.dump(out, open(os.path.join(B, "boxes.json"), "w"), indent=1)
for k, v in out.items(): print(k, v)

#!/usr/bin/env python3
"""Draws three pictures with one clear mood, a night city with neon signs (no such photo was in the fixtures).
Serves TC-058, TC-157, TC-216. Usage: python3 <run dir>/tools/neon-photos.py <out folder>   (needs Pillow; then adb push)"""
import sys, random, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
out = sys.argv[1]; os.makedirs(out, exist_ok=True); W, H, G = 1080, 1440, 1000
N = [(255, 40, 160), (0, 230, 255), (170, 70, 255), (255, 120, 30), (60, 255, 170)]
WORDS = [['BAR', 'HOTEL', 'JAZZ', 'OPEN'], ['CLUB', 'NOODLES', '24H', 'CINEMA'], ['ARCADE', 'TAXI', 'LOUNGE', 'KARAOKE']]
def font(s):
    for p in ('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 'C:/Windows/Fonts/arialbd.ttf'):
        if os.path.exists(p): return ImageFont.truetype(p, s)
    return ImageFont.load_default(s)
for n in range(3):
    r = random.Random(20 + n); im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(G): d.line((0, y, W, y), fill=(8 + y * 50 // G, 5 + y * 10 // G, 35 + y * 70 // G))
    for layer, c in ((0, (22, 14, 52)), (1, (12, 8, 30))):
        x = -30
        while x < W:
            w = r.randint(110, 210); top = r.randint(150, 480) + layer * 220
            d.rectangle((x, top, x + w, G), fill=c)
            for wy in range(top + 20, G - 20, 30):
                for wx in range(x + 12, x + w - 16, 26):
                    if r.random() < .33: d.rectangle((wx, wy, wx + 11, wy + 16), fill=r.choice([(255, 214, 120), (255, 170, 90), (120, 190, 255)]))
            x += w + r.randint(0, 14)
    glow = Image.new('RGB', (W, H)); g = ImageDraw.Draw(glow)
    for i, t in enumerate(WORDS[n]):
        f = font(r.randint(80, 125)); c = N[(i + n) % 5]; x, y = 60 + (i % 2) * 480 + r.randint(0, 60), 440 + i * 130
        b = g.textbbox((x, y), t, font=f); g.rounded_rectangle((b[0] - 22, b[1] - 20, b[2] + 22, b[3] + 20), 22, outline=c, width=8); g.text((x, y), t, font=f, fill=c)
    im = ImageChops.add(ImageChops.add(im, glow), glow.filter(ImageFilter.GaussianBlur(28)))
    im = ImageChops.add(im, glow.filter(ImageFilter.GaussianBlur(9)))
    ref = im.crop((0, G - (H - G), W, G)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(7))
    im.paste(Image.blend(ref, Image.new('RGB', ref.size, (6, 4, 20)), .35), (0, G))
    im.save(f'{out}/neon-city-{n + 1}.jpg', quality=92)

# Segment A: measure tag background and text glyph extents in a screenshot row band. usage: png x0 y0 x1 y1
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB'); x0,y0,x1,y1=map(int,sys.argv[2:6])
def lum(p): return 0.299*p[0]+0.587*p[1]+0.114*p[2]
yc=(y0+y1)//2
# background extents along the centre row (tag bg differs from card bg)
row=[im.getpixel((x,yc)) for x in range(x0-20,x1+20)]
print('card bg', im.getpixel((x0-10,yc)), 'tag bg', im.getpixel((x0+3,y0+3)))
bg=im.getpixel((x0+3,y0+3))
# glyph columns: any pixel in band much brighter than tag bg
cols=[x for x in range(x0,x1) if any(lum(im.getpixel((x,y)))>lum(bg)+60 for y in range(y0+4,y1-4))]
# tag bg extents: scan from x0-15 rightwards where pixel close to bg
def close(p,q): return sum(abs(a-b) for a,b in zip(p,q))<12
xs=[x for x in range(x0-15,x1+15) if close(im.getpixel((x,y0+5)),bg)]
L,Rr=min(xs),max(xs); g0,g1=min(cols),max(cols)
k=160/450
print(f'tag {L}-{Rr} w={(Rr-L+1)*k:.1f}dp; glyphs {g0}-{g1}; left pad {(g0-L)*k:.1f}dp right pad {(Rr-g1)*k:.1f}dp')

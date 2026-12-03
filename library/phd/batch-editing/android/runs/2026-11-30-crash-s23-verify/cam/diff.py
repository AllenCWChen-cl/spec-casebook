import sys
from PIL import Image, ImageChops, ImageStat
fs=sys.argv[1:]; prev=None; out=[]
for f in fs:
    im=Image.open(f).convert('L').crop((0,340,1080,1500)).resize((270,290))
    if prev is not None: out.append(round(sum(ImageStat.Stat(ImageChops.difference(im,prev)).mean),2))
    prev=im
print(' '.join(map(str,out)))

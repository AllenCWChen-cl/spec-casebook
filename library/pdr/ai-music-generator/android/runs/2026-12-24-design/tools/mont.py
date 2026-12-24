# Puts captures side by side for a look: mont.py <out name> <screenshot name>... (names without .png)
import sys
from PIL import Image
R='library/pdr/ai-music-generator/android/runs/2026-12-24-design/screenshots/'
ims=[]
for n in sys.argv[2:]:
    try: i=Image.open(R+n+'.png').convert('RGB')
    except FileNotFoundError: print('missing',n); continue
    ims.append(i.resize((360,808) if i.height>i.width else (808,360)))
w=sum(i.width+10 for i in ims); o=Image.new('RGB',(w,max(i.height for i in ims))); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+10
o.save(R+'look/'+sys.argv[1]+'.jpg')

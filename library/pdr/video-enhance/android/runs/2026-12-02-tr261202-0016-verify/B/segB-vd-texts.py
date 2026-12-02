# Segment B: print every text view in a viewdump with id, text, size, weight, colour
import json,sys
d=json.load(open(sys.argv[1]))
flt=sys.argv[2] if len(sys.argv)>2 else ''
def walk(n):
  if isinstance(n,dict):
    if 'text' in n and isinstance(n.get('text'),(dict,str)):
      t=n['text']
      s=json.dumps({k:n.get(k) for k in ('id','idName','resourceName','screen')}, ensure_ascii=False)
      tt=json.dumps(t,ensure_ascii=False)
      if flt in s+tt: print(s, tt[:400])
    for v in n.values():
      if isinstance(v,(dict,list)): walk(v)
  elif isinstance(n,list):
    for c in n: walk(c)
walk(d)

# strip.py <group>: the builder's visual items without verdicts or notes, for the independent reviewer
import json,sys
D='library/pdr/ai-music-generator/android/runs/2026-12-24-design/design/passes/'
b=json.load(open(D+f'builder-{sys.argv[1]}.json',encoding='utf-8'))['screens']
o={s:{i:{'kind':v.get('kind'),'figma':v.get('figma')} for i,v in x.items() if i.startswith('visual')} for s,x in b.items()}
json.dump(o,open(D+f'visual-{sys.argv[1]}.json','w',encoding='utf-8'),indent=1); print(sum(map(len,o.values())),'visual items')

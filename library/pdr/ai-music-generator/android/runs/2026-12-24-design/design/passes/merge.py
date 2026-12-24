# merge.py: joins the three groups of each pass into builder.json / reviewer.json. Only problem names are made one; verdicts, severities and notes stay.
import json
D='library/pdr/ai-music-generator/android/runs/2026-12-24-design/design/'
N={}
def n(to,*a):
    for x in a: N[x]=to
n('add-icon-drawing','add-icon-corners'); n('bottom-panel-inset','bottom-panel-not-to-edge'); n('char-counter-colour','count-colour')
n('checkbox-style','manage-checkbox-style'); n('manage-copy-generate-shown','copy-generate-in-manage')
n('credit-outline-no-gradient','credit-border-no-gradient','credit-pill-outline','credit-border-solid','credit-pill-border-gradient')
n('dropdown-square-corners','dropdown-menu-corners','dropdown-menu-square-corners')
n('favorite-empty-illustration','empty-favorite-illustration'); n('favorite-quotes-missing','empty-favorite-quotes'); n('empty-state-too-low','empty-favorite-too-low')
n('favorite-grouping','favorite-date-groups'); n('task-status-weight','generating-label-weight','weight-status')
n('generating-play-too-dim','generating-play-overdimmed','generating-play-too-dark')
n('tag-row-one-tag','genre-tags-cut-landscape'); n('add-image-icon-colour','import-image-icon-colour')
n('landscape-dropdown-covers-field','language-list-covers-dropdown'); n('language-order','language-list-order')
n('manage-actions-weight','manage-select-cancel-weight','manage-text-weight','select-actions-weight')
n('manage-play-not-dimmed','play-not-dimmed-in-manage'); n('manage-sort-missing','manage-sort-icon-missing')
n('manage-trash-too-dim','manage-trash-overdimmed'); n('report-missing','menu-report-missing')
n('scrim-too-dark','sheet-dimming-too-dark','sort-scrim-dark','sheet-scrim-too-dark','scrim-darker','dialog-background-dim','dialog-scrim-too-dark')
n('tab-text-colour','music-tab-colour'); n('tab-icons-small','music-tab-icon-small'); n('notice-card-see-through','notice-card-no-blur','search-card-see-through')
n('tag-plus-colour','tag-plus-icon-colour'); n('thin-icon-stroke','chevron-line-thin','check-mark-line-thin','remove-cross-line-thin')
n('vocal-off-knob-grey','vocal-toggle-knob','vocal-toggle-knob-grey','vocal-switch-thumb'); n('waveform-playhead','waveform-playhead-place')
EMPTY={'2914:59524','2914:24883','2995:59619'}
B=set()
cmp={s['id']:{c['id'] for c in s['candidates'] if c['kind'] not in('extra','sample','unspecced')} for s in json.load(open(D+'compare.json',encoding='utf-8'))['screens']}
for w in('builder','reviewer'):
    o={}
    for g in 'ABC': o.update(json.load(open(D+f'passes/{w}-{g}.json',encoding='utf-8'))['screens'])
    for s,x in o.items():
        for v in x.values():
            p=v.get('problem')
            if p in('manage-button-hidden','manage-hidden','manage-hidden-when-empty'): v['problem']='manage-hidden-when-empty' if s in EMPTY else 'manage-hidden-while-generating'
            elif p in N: v['problem']=N[p]
    if w=='builder': B={(s,i) for s,x in o.items() for i in x}
    else:  # a place only the reviewer looked at and found fine is no question for the user (it stays in reviewer-<group>.json)
        for s,x in o.items():
            for i in [i for i,v in x.items() if (s,i) not in B and v['verdict'] in('ok','n/a')]: del x[i]
    print(w,len(o),'screens; missing screens',set(cmp)-set(o),'; unjudged',sum(len(cmp[s]-set(o.get(s,{}))) for s in cmp))
    json.dump({'screens':o},open(D+w+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)

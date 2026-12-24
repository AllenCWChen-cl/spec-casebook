# Builds the evidence images (clean Design crop beside the app capture, red box, enlarged part) and the drafts file.
# Run from the repo root. Boxes are in the 487.5-wide space of the comparison sheets: [x0,y0,x1,y1].
import json, os, shutil
from zh import ZH, block
from PIL import Image, ImageDraw, ImageFont
ROOT='library/pdr/ai-music-generator/'
RUN=ROOT+'android/runs/2026-12-24-design/'
OUT=ROOT+'android/ebugs/2026-12-24-design/'
CR=ROOT+'specs/2026-12-22/extracted/figma-source/design/out/crops/'
STEM='20261224_eBug_drafts_AI-Music-Generator-Design_17.1.0'
URL='https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id='
BD={'2897-14681':'Main flow','2907-19955':'AI Music Generator','2914-23123':'Recent Task (My AI Music)','2914-61700':'Other new entry','2971-6602':'Error','2985-54875':'Landscape AI Music Generator','2986-55851':'Landscape Recent Task'}
import glob
WHERE={os.path.basename(p)[:-4]:os.path.basename(os.path.dirname(p)) for p in glob.glob(CR+'*/*.png')}
F=lambda n:ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',n)
S=487.5
def evidence(name,scr,fb,ab,fz,az,app=None):
    k=scr.replace(':','-'); W=610; G=20; H=44
    fi=Image.open(CR+WHERE[k]+'/'+k+'.png').convert('RGB'); ai=Image.open(RUN+'screenshots/design/'+(app or k)+'.png').convert('RGB')
    def panel(im,box,zoom):
        r=im.width/S; px=lambda b:[v*r for v in b]
        full=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS); m=W/S; d=ImageDraw.Draw(full)
        d.rectangle([v*m for v in box],outline=(255,0,0),width=4)
        if not zoom: return full,None
        z=im.crop([round(v) for v in px(zoom)]); z=z.resize((W,round(z.height*W/z.width)),Image.LANCZOS); q=W/(zoom[2]-zoom[0]); d=ImageDraw.Draw(z)
        d.rectangle([(box[0]-zoom[0])*q,(box[1]-zoom[1])*q,(box[2]-zoom[0])*q,(box[3]-zoom[1])*q],outline=(255,0,0),width=4)
        return full,z
    a,b=panel(fi,fb,fz),panel(ai,ab,az); zh=max(a[1].height,b[1].height)+H if a[1] else 0
    c=Image.new('RGB',(2*W+3*G,H+zh+max(a[0].height,b[0].height)+G),(255,255,255)); d=ImageDraw.Draw(c)
    for i,(p,t) in enumerate(((a,'Design (Figma)'),(b,'App 17.1.0 (2612232)'))):
        x=G+i*(W+G); d.text((x,10),t,fill=(0,0,0),font=F(24)); y=H
        if p[1]: c.paste(p[1],(x,y)); y+=max(a[1].height,b[1].height); d.text((x,y+10),'Full screen',fill=(0,0,0),font=F(20)); y+=H
        c.paste(p[0],(x,y))
    c.save(name,quality=90)

GEN=['Launch the APP','Tap 「AI Magic」','Tap the card 「AI Music Generator」']
HIS=GEN+['Tap the history icon']
P='Type 「Blend musical elements from different cultures to create a unique fusion.」 in the text box'
RUNNING=GEN+[P,'Tap 「Generate Song」','Tap 「Go to My AI Music」']
MAN=HIS+['Tap 「Manage」']
FAIL=GEN+['Type 「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」 in the text box','Tap 「Generate Song」','Close the error dialog','Tap the history icon','Wait until the task shows 「- Failed」']
MUS=['Launch the APP','Open a project','Tap 「Audio」','Tap 「Music」']
f=json.load(open(RUN+'design/findings.json',encoding='utf-8'))['screens']; bl=json.load(open(RUN+'design/builder.json',encoding='utf-8'))['screens']; cs={s['id']:s for s in json.load(open(RUN+'design/compare.json',encoding='utf-8'))['screens']}
def items(prob): return [(s,i) for s,x in f.items() for i,v in x.items() if v.get('ebug') and bl[s].get(i,{}).get('problem')==prob]
# problem, slug, title, symptom, feature, steps, result, zh, expect, zh, note, [evidence], [link screens + what], why
E=[
('manage-hidden-while-generating','manage_generating','「Manage」 is missing while the only task is generating','「Manage」 is missing while the only task is still generating','AI Music Generator',
 ['Launch the APP','Sign in with an account that has no song in 「My AI Music」']+GEN[1:]+[P,'Tap 「Generate Song」','Tap 「Go to My AI Music」','Check the top right of the page while the songs are generating'],
 'There is no 「Manage」 on the page until a task has finished.','任務完成前，頁面上沒有「Manage」。',
 '「Manage」 is shown in blue beside the storage notice while the task is generating.','生成中也應在說明文字旁顯示藍色的「Manage」。',
 'DRA262612P0269 (NeedCodeReview) is the empty page, where 「Manage」 should be dimmed; here a task is listed and the portrait Design draws it active. The cause may be the same (the app seems to count finished tasks only), so check this again on the build that carries that fix. With a finished task also listed the app does show 「Manage」 (Design 2914:25001). The landscape frame 2995:59254 draws it dimmed while generating (Q-13, assumption: portrait counts); both frames show it, none removes it.',
 [('2900:16692',(388,122,474,150),(395,138,484,182),(0,60,487.5,290),(0,78,487.5,308))],[('2900:16692','「Manage」 beside the notice while generating')],
 'Look at this one first: may share its cause with DRA262612P0269, already in code review.','Spec string: 「Manage」'),
('landscape-dropdown-covers-field','land_language','In landscape the language menu covers its own field and 「Generate Song」','[Landscape] language menu covers its own box and 「Generate Song」','AI Music Generator',
 GEN+['Turn on 「Vocal」','Turn the phone to landscape','Swipe up to 「Settings」','Tap the box of 「Language」','Check where the menu opens'],
 'The menu opens over its own box and covers part of 「Generate Song」.','語言選單蓋住自己的欄位與部分「Generate Song」。',
 'The menu opens above the box, which stays visible with a blue border.','選單應往上展開，欄位保持可見並顯示藍色外框。',
 'The landscape frame is 816 pt high and the phone shows only part of it, so there is less room above the box; even so the open box and its state cannot be seen. In portrait the menu opens above the box, as drawn. The other order of the languages is not part of this entry.',
 [('3007:20054',(322,143,434,312),(360,63,468,204),None,None,'3007-20054.p2')],[('3007:20054','the open Language menu above its box')],
 'One screen, landscape only; portrait is right.',None),
('failed-icon-red','failed_icon','The warning icon of a failed song is red instead of grey-blue','warning icon of a failed song is red, not the Design\'s grey-blue','AI Music Generator',
 FAIL+['Check the icon left of each song'],
 'The warning triangle is red (#F44056).','失敗歌曲的警示圖示是紅色（#F44056）。',
 'The warning triangle is grey-blue (#8893A6).','警示圖示應為灰藍色（#8893A6）。',
 'Seen in portrait and landscape. No log attached: only the look differs, and the app\'s log of this run holds no line on the failed task. The format check asks for one because the steps bring about a failed song.',
 [('2971:8176',(20,306,58,342),(18,307,56,341),(0,240,487.5,440),(0,240,487.5,440))],[('2971:8176','a failed task, the warning icons')],'Same on both failed-task frames.',None),
('manage-actions-weight','manage_weight','「Select All」, 「Deselect All」 and 「Cancel」 are thinner than the Design','「Select All」 and 「Cancel」 in 「Manage」 are Regular, not Semibold','AI Music Generator',
 MAN+['Check 「Select All」 and 「Cancel」'],
 '「Select All」 and 「Cancel」 are drawn in Regular weight.','「Select All」與「Cancel」為 Regular 字重，偏細。',
 'Both are drawn in the Design\'s Semibold (Medium on Android).','應為設計稿的 Semibold（Android 對應 Medium）。',
 'Same on 「Favorite」 and 「Generated」 and in landscape. The weight is read from the app\'s own view data and held to the Android equivalent (KP-066: Semibold 600 is Medium 500 in Roboto).',
 [('2914:58943',(282,130,472,157),(330,137,474,166),(200,60,487.5,175),(200,78,487.5,193))],[('2914:58943','the two actions of the selecting state')],'Seven selecting screens, one shared bar.',None),
('manage-divider-missing','manage_divider','The divider between 「Select All」 and 「Cancel」 is missing','divider between 「Select All」 and 「Cancel」 in 「Manage」 is missing','AI Music Generator',
 MAN+['Check the space between 「Select All」 and 「Cancel」'],
 'There is no divider, and the two actions sit about 13 pt apart.','兩個按鈕間沒有分隔線，間距僅約 13 pt。',
 'A thin vertical divider separates them, with about 25 pt between the two.','兩者間應有直向細分隔線，間距約 25 pt。',
 'Same bar as the weight entry; its own card because one is a text style and the other a missing element. Merge the two if RD fixes the bar in one go.',
 [('2914:58943',(370,130,406,157),(400,137,422,166),(280,100,487.5,175),(280,113,487.5,188))],[('2914:58943','the divider between the two actions')],'Seven selecting screens, one shared bar.',None),
('checkbox-style','manage_checkbox','The ticked checkbox has another blue and a white border','ticked checkbox in 「Manage」 is dark blue with a white border','AI Music Generator',
 MAN+['Tap a song','Check its checkbox'],
 'The ticked box is dark blue (#1A66C0) with a white border.','勾選後為深藍色（#1A66C0）並帶白框。',
 'The ticked box is bright blue (#2589FE) with no border.','勾選後應為亮藍色（#2589FE）且無外框。',
 'Same on 「Favorite」, 「Generated」 and in landscape.',
 [('2914:58943',(433,308,469,342),(436,314,472,348),(300,290,487.5,365),(300,296,487.5,371))],[('2914:58943','a ticked song')],'Five screens.',None),
('manage-trash-too-dim','manage_trash','The disabled trash icon is almost invisible','disabled trash icon in 「Manage」 is almost invisible','AI Music Generator',
 MAN+['Check the trash icon with no song selected'],
 'The trash icon is far darker (#2B2E31) than the share icon beside it.','垃圾桶圖示過暗（#2B2E31），比分享圖示暗很多。',
 'The trash and share icons are dimmed to the same grey (#575B61).','垃圾桶與分享圖示應為相同灰色（#575B61）。',
 'On 「Generated」 and 「Favorite」. The share icon of the same bar is right, so this is no matter of screen brightness.',
 [('2914:28004',(16,956,56,994),(12,1015,52,1053),(0,930,487.5,1020),(0,989,487.5,1079))],[('2914:28004','the bottom bar with nothing selected')],'Two screens; share, in the same bar, is right.',None),
('task-status-weight','status_weight','「- Generating...」 and 「- Failed」 are as heavy as the date','「- Generating...」 and 「- Failed」 are as bold as the date','AI Music Generator',
 RUNNING+['Check the line with the date and the status'],
 'The status has the same Medium weight as the date.','狀態文字與日期同為 Medium 字重。',
 'Only the date is Semibold; 「- Generating...」 and 「- Failed」 are Regular.','僅日期為 Semibold，狀態文字應為 Regular。',
 'The app draws date and status as one text. Same for 「- Failed」 and in landscape.',
 [('2914:25001',(18,246,230,277),(16,254,192,283),(0,235,300,295),(0,239,300,299)),('2971:8176',(18,246,164,277),(16,254,140,283),(0,235,300,295),(0,239,300,299))],[('2914:25001','date and 「- Generating...」'),('2971:8176','date and 「- Failed」')],'Generating and failed tasks, portrait and landscape.',None),
('view-details-weight','view_details','「View Details」 is heavier than the Design','「View Details」 of a failed song is Medium, not Regular','AI Music Generator',
 FAIL+['Check 「View Details」'],
 '「View Details」 is drawn in Medium weight.','「View Details」為 Medium 字重，偏粗。',
 '「View Details」 is drawn in Regular weight.','應為 Regular 字重。',
 'On every failed song, portrait and landscape. No log attached: only the look differs, and the app\'s log of this run holds no line on the failed task. The format check asks for one because the steps bring about a failed song.',
 [('2971:8176',(346,303,474,347),(362,303,476,344),(240,280,487.5,370),(240,280,487.5,370))],[('2971:8176','「View Details」 of a failed song')],'Small; text style only.',None),
('generating-play-too-dim','generating_play','The play button of a generating song almost vanishes','play button of a generating song is almost invisible','AI Music Generator',
 RUNNING+['Check the play button of the generating songs'],
 'The play icon is almost invisible (#242425), darker than the other icons of the row.','生成中歌曲的播放圖示幾乎看不見（#242425）。',
 'The play icon is dimmed to the same grey as the other icons (#555657).','播放圖示應與同列其他圖示同為灰色（#555657）。',
 'The heart, add and ⋮ icons of the same row are dimmed right.',
 [('2914:25001',(18,303,62,347),(14,301,58,345),(0,290,487.5,440),(0,290,487.5,440))],[('2914:25001','a generating task')],'The other icons of the same row are right.',None),
('waveform-colour','waveform','The waveform is a stronger purple than the Design','waveform is a stronger purple than the Design','AI Music Generator',
 HIS+['Tap the play button of a song','Check the waveform'],
 'The waveform is purple #8B89FF.','波形為較深的紫色（#8B89FF）。',
 'The waveform is light lavender #B1B0FE.','波形應為淺紫色（#B1B0FE）。',
 'Where the playhead stands is a question for Design, not part of this entry.',
 [('2914:25649',(80,360,486,436),(74,366,486,434),(0,280,487.5,440),(0,288,487.5,448))],[('2914:25649','a song being played')],'Colour only.',None),
('empty-state-too-low','favorite_empty_low','The empty 「Favorite」 content sits too low','empty 「Favorite」 picture and text sit below the middle','AI Music Generator',
 HIS+['Tap 「Favorite」 with no favorite song','Check where the picture and the text stand'],
 'The picture and text are centred at about 60 % of the screen height.','圖片與文字的中心約在畫面高度 60% 處，偏低。',
 'They are centred on the screen, at about 50 % of its height.','應置中於整個畫面，約在高度 50% 處。',
 'The app seems to centre them in the area below the tabs. The wrong picture and the missing quotation marks on this page are DRA262612P0270 and not part of this entry.',
 [('2914:59524',(16,415,470,640),(16,548,470,755),None,None)],[('2914:59524','the empty Favorite page')],'Same page as DRA262612P0270, another point.',None),
('scrim-too-dark','scrim','The page behind dialogs and sheets is dimmed too much','page behind dialogs and sheets is dimmed almost to black','AI Music Generator',
 HIS+['Tap ⋮ of a song','Check the page behind the sheet'],
 'The page behind is almost black: white text drops to #1E1E1E.','背後頁面幾乎全黑，白字降到 #1E1E1E。',
 'The page behind stays readable: white text is dimmed to #494949 (70 % black).','背後頁面應仍可辨識，白字為 #494949（70% 黑）。',
 'Same behind the ⋮ sheets of 「Generated」 and 「Favorite」, 「Sort By」 and the 「Generating...」 dialog of the generator page (about 88 % black). There the strip at the top of the screen is dimmed less, which leaves an edge.',
 [('2914:27666',(4,70,484,732),(4,84,484,826),None,None),('2899:15649',(4,60,484,1050),(4,80,484,1030),None,None)],[('2914:27666','the ⋮ sheet over the page'),('2899:15649','the 「Generating...」 dialog over the page')],'Four overlays, one dim value.',None),
('credit-outline-no-gradient','credit_outline','The outline of the credit balance has no gradient','credit balance outline is flat green without the gradient','AI Music Generator',
 GEN+['Check the outline of the credit balance at the top right'],
 'The outline is one flat green (#1EF5B5).','點數外框為單一綠色（#1EF5B5）。',
 'The outline runs from green (#1EF5B5) to light blue (#6DC2FF).','外框應為綠色（#1EF5B5）到淺藍（#6DC2FF）漸層。',
 'The balance on the app\'s own AI Magic page has the gradient. On all 14 generator screens, portrait and landscape.',
 [('2907:21011',(326,64,424,113),(332,84,430,129),(240,50,487.5,130),(240,67,487.5,147))],[('2907:21011','the credit balance')],'14 screens; the AI Magic page already has the gradient.',None),
('vocal-off-knob-grey','vocal_knob','The knob of the switched-off 「Vocal」 looks disabled','knob of the switched-off 「Vocal」 is grey and looks disabled','AI Music Generator',
 GEN+['Check the 「Vocal」 switch while it is off'],
 'The knob is grey (#9D9EA1), so the switch looks disabled.','關閉時圓鈕為灰色（#9D9EA1），看起來像停用。',
 'The knob is white (#FFFFFF).','圓鈕應為白色（#FFFFFF）。',
 'Eight screens with 「Vocal」 off, portrait and landscape. The switch works.',
 [('2907:21011',(92,354,148,390),(80,350,138,382),(0,330,300,410),(0,326,300,406))],[('2907:21011','「Vocal」 switched off')],'Eight screens; a white knob when on.',None),
('dropdown-square-corners','menu_corners','The menu has square corners sticking out of its rounded outline','menu fill sticks out of its rounded corners','AI Music Generator',
 GEN+['Turn on 「Vocal」','Tap the box of 「Vocal Gender」','Check the corners of the menu'],
 'The menu fill has square corners that stick out past the rounded outline.','選單底色為方角，凸出圓角外框。',
 'The fill follows the rounded corners of the outline.','底色應依圓角外框裁切。',
 'Same on the 「Language」 menu. In landscape one of the two review passes did not see it, so only the portrait menus are claimed.',
 [('2907:22385',(254,565,300,600),(260,549,306,584),(244,560,350,620),(252,544,358,604))],[('2907:22385','the open 「Vocal Gender」 menu')],'Both menus.',None),
('personal-library-title','personal_library','The heading 「Personal Library」 is larger and bolder than the Design','heading 「Personal Library」 is larger and bolder than Design','Music (AI Music Generator)',
 MUS+['Check the heading 「Personal Library」'],
 '「Personal Library」 is Bold, about 18 sp.','「Personal Library」為 Bold、約 18 sp，偏大偏粗。',
 'It is 16 pt Semibold (Medium on Android), like 「By Theme」 and 「By Mood」.','應為 16 pt Semibold（Android 對應 Medium），與其他標題一致。',
 'The shared Music page, drawn on this feature\'s 「Other new entry」 board. The heading may be older than this feature: drop it if the board was not meant to restyle the page. DRA252508-0146 (15.2.1, Chromebook, QA Propose Won\'t Fix, reason not recorded) said the fonts and sizes of the Music tabs are inconsistent.',
 [('2914:61760',(18,788,222,822),(18,875,212,909),(0,765,487.5,850),(0,850,487.5,935))],[('2914:61760','the heading 「Personal Library」')],'Shared Music page: drop it if the board was not meant to restyle the page.',None),
('tab-text-colour','music_tabs','Unselected tabs of the Music page are neutral grey instead of blue-grey','unselected tabs are neutral grey, not blue-grey','Music (AI Music Generator)',
 MUS+['Check the tabs that are not selected'],
 'The unselected tabs are neutral grey (white at 70 %, seen as #B7B7B7).','未選取的分頁為中性灰（#B7B7B7）。',
 'The unselected tabs are blue-grey (#8893A6).','未選取的分頁應為藍灰色（#8893A6）。',
 'The shared Music page, drawn on this feature\'s 「Other new entry」 board; 「Meta」 differs the same way. It may be older than this feature. The purple 「Pro」 badge on the same tabs is a question for Design, not part of this entry. DRA252508-0146 (15.2.1, Chromebook, QA Propose Won\'t Fix, reason not recorded) said the fonts and sizes of the Music tabs are inconsistent.',
 [('2914:61760',(208,204,486,234),(178,210,460,242),(0,195,487.5,245),(0,201,487.5,251))],[('2914:61760','the unselected tabs')],'Shared Music page: drop it if the board was not meant to restyle the page.',None),
]
assert len(ZH)==len(E)
img=OUT+STEM+'_images'; shutil.rmtree(img,ignore_errors=True)
body=[];why={};rmap=[];done=set()
for n,(prob,slug,title,sym,feat,steps,res,rz,exp,ez,note,ev,links,w,spec) in enumerate(E,1):
    iss='ISS-AMG-40' if n==1 else f'ISS-AMG-{21+n}'; key=f'amg{21+n}'; it=items(prob); assert it,prob; done|=set(it)
    d=f'{img}/{n:02d}_{iss}'; os.makedirs(d); fs=[]
    for j,x in enumerate(ev,1):
        fn=f'17.1.0_{key}_{slug}{"_"+str(j) if len(ev)>1 else ""}.jpg'; evidence(d+'/'+fn,*x); fs.append('{'+fn+'}')
    scr=sorted({s for s,_ in it}); cases=sorted({c for s in scr for c in [cs[s].get('case')] if c})
    why[iss]=w
    lk='\n'.join(f"Spec Link: Design, {BD[WHERE[s.replace(':','-')]]} board ({t}) -\n{URL}{s.replace(':','-')}" for s,t in links)
    nl='\n'
    body.append(f"""## {n}. {iss} — {title}  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** design check {', '.join(s+' '+i for s,i in it)} ({', '.join(cases)})  ·  **Reproduce:** {len(scr)}/{len(scr)}  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** {note} Reproduce counts the screens it was seen on.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UI] {feat}: {sym}
```

**Description:**

```
Repro Steps:
{nl.join(f'{i}. {s}' for i,s in enumerate(steps,1))}

Result:
{res}
摘要：{rz}
{' '.join(fs)}

Expect Result:
{exp}
摘要：{ez}{nl+spec if spec else ''}

Note:
Device: Google Pixel 10 / Android 17
{lk}
<Claude Reviewed>
```

**Images:** `{STEM}_images/{n:02d}_{iss}/`

{block(n,steps,rz,ez)}

---
""")
    rmap+= [f'| {s} {i} | bug | defect | {n}. {iss} |' for s,i in it]
N=len(E)
rest=[]
TK={'manage-hidden-when-empty':'DRA262612P0269','favorite-empty-illustration':'DRA262612P0270','favorite-quotes-missing':'DRA262612P0270','manage-copy-generate-shown':'DRA262612P0271','manage-play-not-dimmed':'DRA262612P0271','manage-sort-missing':'DRA262612P0272','report-missing':'DRA262612P0266','tag-row-one-tag':'DRA262612P0273'}
SM={'add-icon-drawing':'「Add」 icon: rounder corners, thinner plus','add-image-icon-colour':'「Add images」 icon white, Design #CCD5E1','bottom-panel-inset':'bottom panel stops above the gesture area','info-icon-colour':'ⓘ icons white, Design #CCD5E1','notice-card-see-through':'tags show through the 「Can\'t find the right music?」 card','tab-icons-small':'「Meta」 info and AI Music Generator note icons smaller','tag-plus-colour':'plus of a tag white, Design grey','thin-icon-stroke':'arrows, tick and X drawn with thinner lines'}
cnt={}
for s,x in f.items():
    for i,v in x.items():
        if v['verdict']!='bug' or (s,i) in done: continue
        p=bl[s].get(i,{}).get('problem'); cnt.setdefault(p,set()).add(s)
        rmap.append(f"| {s} {i} | bug | {'known ticket' if p in TK else 'user decision'} | not raised ({TK.get(p,'subtle look')}) |")
assert set(cnt)<=set(TK)|set(SM),set(cnt)-set(TK)-set(SM)
q=sum(v['verdict']=='question' for x in f.values() for v in x.values())
head=f"""# AI Music Generator (Android) — eBug drafts, design check against the Lyria 3 Design, PDR-A 17.1.0 build 2612232

**Source:** pdr-spec-agent-v2 design check `library/pdr/ai-music-generator/android/runs/2026-12-24-design/` (figma skill, conformance branch, REQ-007), 2026-12-24 on Google Pixel 10 / adb 58221FDCR003BJ, Android 17, build 17.1.0 (2612232) re-signed debuggable, Stage server, QA test account (Free), app language English. 40 of 42 Design screens compared by two independent review passes.

**Status:** drafts, nothing filed. The user chose in chat (2026-12-24) to draft the clearer differences and leave out 8 subtle ones. That choice was put as 19; one of them (play buttons not dimmed in 「Manage」) turned out to be in the text of DRA262612P0271 already, so {N} are drafted.

**To confirm before filing:** the TR. The findings are from build 2612232; the last batch's TR261221-0046 is for 2612211, and no TR for 2612232 is recorded here. Creator as well.

Rules: spec-agent-v2 `ebugs.md`, the eBug overlay, `[UI]`, owner RD. Severity S2 on all: the Design states each value (rule of 2026-12-23), although most are small to look at.

Each image shows the Design left and the app right, the place boxed in red; the enlarged part is on top. The Chinese under each entry is a reading copy and is never filed.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

"""
tail="\n## Not raised\n\n| Finding | Screens | Why |\n|---|---|---|\n"
for p in sorted(cnt,key=lambda p:(p not in TK,p)): tail+=f"| {SM.get(p,p.replace('-',' '))} | {len(cnt[p])} | {'same-OS ticket, see dedupe.txt' if p in TK else 'left out by the user (2026-12-24): subtle look'} |\n"
tail+=f"| ⏳ {q} items still marked as questions on the Design tab | — | no decision yet; the batch is not closed until they are answered |\n"
tail+=f"""
## Reconciliation against the report

{len(done)+sum(1 for r in rmap if 'not raised' in r)} settled bug items: {len(done)} make {N} entries, the rest are not raised ({len(TK)} problems on existing tickets, {len(SM)} subtle ones). {q} question items stay open. The item counts are larger than the entries because one problem shows on several screens.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
"""+'\n'.join(rmap)+f"""

### Owner split

| Owner | Entries |
|---|---|
| RD | {', '.join(map(str,range(1,N+1)))} |

### Filing order

{', '.join(f'**{i}**' for i in range(1,N+1))}. Nothing is filed until the review page's decisions come back.
"""
open(OUT+STEM+'.md','w',encoding='utf-8',newline='\n').write(head+'\n'.join(body)+tail)
json.dump({'run':False,'tr':'','build':'2612232','trNote':'No TR for build 2612232 is recorded. TR261221-0046, the TR of the last batch, is for 2612211: name the TR before filing.','lede':f'{N} cards from the design check on 17.1.0.2612232 (Pixel 10). All are S2 because the Design states the value, although most are small to look at. Look first at ISS-AMG-40 (may share its cause with DRA262612P0269) and at ISS-AMG-38 and 39 (the shared Music page): the ones most open to a drop. The format check still marks ISS-AMG-24 and 30: it wants a log because their steps make a song fail, but they are about a colour and a font weight and the log holds nothing on it.','why':why,'related':{'ISS-AMG-40':'DRA262612P0269 (NeedCodeReview): 「Manage」 missing on the empty page; this one is while a task is generating.','ISS-AMG-33':'DRA262612P0270 (Assigned): wrong picture and missing quotation marks on the same page.','ISS-AMG-38':'DRA252508-0146 (15.2.1, Chromebook, QA Propose Won\'t Fix, reason not recorded): Music tab fonts and sizes inconsistent.','ISS-AMG-39':'DRA252508-0146 (15.2.1, Chromebook, QA Propose Won\'t Fix, reason not recorded): Music tab fonts and sizes inconsistent.'}},open(OUT+'review.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(N,'entries',len(done),'items; left',{p:len(v) for p,v in cnt.items()},'questions',q)

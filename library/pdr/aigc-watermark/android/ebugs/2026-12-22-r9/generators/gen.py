#!/usr/bin/env python3
"""Writes the R9 draft file, images folders, boxes.json and log excerpts from the R9 run and the R8 batch.
Usage (repo root): python3 library/pdr/aigc-watermark/android/ebugs/2026-12-22-r9/generators/gen.py
"""
import glob, json, os, re, shutil
from PIL import Image
A='library/pdr/aigc-watermark/android/'
R=A+'runs/2026-12-22-r9-full/'; O=A+'ebugs/2026-12-21-r8/'; B=A+'ebugs/2026-12-22-r9/'
N='20261222_eBug_drafts_AIGC-Watermark-R9_17.0.0'; IMG=B+N+'_images/'
OLD=open(glob.glob(O+'*R8_17.0.0.md')[0]).read(); OI=glob.glob(O+'*_images')[0]+'/'
PM='https://www.figma.com/design/IgV9rMxI8bmutyVmQX1kUm/Remove-AIGC-Watermark?node-id='
SHEET='https://docs.google.com/spreadsheets/d/1OvToKsZ6tTkROzuznVnVfUfU3oRCY8SQHrMk0xGuIes/edit?gid=366131507#gid=366131507'
if os.path.isdir(IMG): shutil.rmtree(IMG)
boxes={}; cards=[]
def log(src,pat,maxlen=230):
    out=[]
    for f in sorted(glob.glob(R+'logs/'+src+'/logcat-live.txt')):
        for l in open(f,errors='replace'):
            if re.search(pat,l) and 'oken: ' not in l and 'orderId' not in l and 'eyJ' not in l: 
                l=l.rstrip()[:maxlen]
                if not out or out[-1][24:]!=l[24:]: out.append(l)
    return out
def card(iss,title,sev,step,rep,note,short,steps,res,zres,files,exp,zexp,rel,spec,url,basis=None):
    n=len(cards)+1; d=IMG+f'{n:02d}_{iss}/'; os.makedirs(d)
    names=[]
    for name,src,box in files:
        fn='17.0.0_'+name; names.append('{'+fn+'}')
        if isinstance(src,list): open(d+fn,'w').write('\n'.join(src)+'\n')
        elif src.endswith('.png'):
            im=Image.open(R+'screenshots/'+src).convert('RGB'); im.save(d+fn,quality=88); boxes[fn]=box
        else:
            shutil.copy(OI+src,d+fn)
            if fn.endswith('.jpg'): boxes[fn]=box
    b='\n'.join(f'{i+1}. {s}' for i,s in enumerate(['Launch the APP']+steps))
    nt=f'Device: Samsung SM-A5560 / Android 17\nRelated: {rel}\nSpec Link: {spec} -\n{url}\n'+(f'Basis: {basis}\n' if basis else '')+'<Claude Reviewed>'
    cards.append((iss,f'''## {n}. {iss} — {title}  ·  Class: Functional  ·  Severity: {sev}  ·  Owner: RD

**Report step:** {step}  ·  **Reproduce:** {rep}  ·  **Verified on:** 17.0.0.2612161

> **QA note — not pasted into eBug.** {note}

**Short Description:**

```
PDR-A 17.0.0 - [AIAgent] {short}
```

**Description:**

```
Repro Steps:
{b}

Result:
{res}
摘要：{zres}
{' '.join(names)}

Expect Result:
{exp}
摘要：{zexp}

Note:
{nt}
```

**Images:** `{N}_images/{n:02d}_{iss}/`
'''))
def old(iss,step,rep,note,sub,files):
    """A card kept from the R8 batch: its body text, with this run's step, count, note and frames."""
    s=re.search(r'## \d+\. '+iss+r' .*?(?=\n---\n|\n## Not raised)',OLD,re.S).group(0)
    g=lambda p:re.search(p,s,re.S).group(1)
    st=[x.split('. ',1)[1] for x in g(r'Repro Steps:\n(.*?)\n\nResult').split('\n')][1:]
    r=g(r'\nResult:\n(.*?)\n\nExpect').split('\n'); e=g(r'Expect Result:\n(.*?)\n\nNote').split('\n')
    nt=g(r'\nNote:\n(.*?)<Claude').strip().split('\n')
    rel=[x for x in nt if x.startswith('Related: ')][0][9:]; i=[k for k,x in enumerate(nt) if x.startswith('Spec Link: ')][0]
    for a,b in sub.items():
        assert a in rel or any(a in x for x in r+st), a
        rel=rel.replace(a,b); r=[x.replace(a,b) for x in r]; st=[x.replace(a,b) for x in st]
    card(iss,re.search(iss+r' — (.*?)  ·',s).group(1),g(r'Severity: (S\d)'),step,rep,note,
         g(r'\[AIAgent\] (.*?)\n```'),st,r[0],r[1][3:],files,e[0],e[1][3:],rel,nt[i][11:-2],nt[i+1])

card('ISS-AWA-52','A clip added to one project is also added to other saved projects that are not open','S2',
 'O-16 (TC-070, TC-077), O-25 (TC-184)','3/3 for a project left through a notification (one push, one reproduced on purpose, one through New Project)',
 'New on R9. A project whose editor was left through a notification (a push or the 「Good news!」 completion notice) instead of the home icon stays alive and takes every later import too. First seen at 11:39 (「Project 12-22(7)」, 11.56 s, became 17.96 s when 「Add to Timeline」 was pressed from 「Project 12-22(2)」), then reproduced on purpose at 11:57: with 「Project 12-22(5)」 open, the clip also went into (6), 11 to 18 s, and (7), 18 to 24 s. A second path, seen once and not repeated (O-25, 12:31): a clip imported through New Project also landed in 「Project 12-22(8)」, whose editor had been left through a completion banner. No press of the run opened those projects (actions.jsonl). Undo in the open project does not concern the others, so saved work changes unnoticed: hence S2. R8 O-6 (a project grown to 55 s, put down to stray keys) is probably the same. No spec describes editors kept alive; the spec only says timeline content goes to the open project (R-060). No log: nothing fails.',
 'Timeline: Clip added to one project also goes into other saved projects',
 ['Open project A, which has one video clip','Swipe down the notification shade','Tap a 「Good news! Your Image to Video task has been completed」 notification','Tap the system Back button','Tap ‹ on the page that is left','Tap 「Project」 on the bottom bar','Open project B, which has one video clip','Tap the video clip on the timeline','Tap 「Effects」','Tap 「AI Anime Video」','Tap 「Continue」','Tap the history icon','Tap 「View」 on a finished task','Tap 「Add to Timeline」','Tap the home icon','Tap 「Project」 on the bottom bar','Check the length of project A'],
 'Project A, which was not open, also gets the clip and is saved longer (11 s to 18 s).','未開啟的專案 A 也被加入該片段並存檔，長度由 11 秒變 18 秒。',
 [('awa52_projects_before.jpg','tc158-list.png',[[.04,.515,.97,.66],[.04,.67,.97,.815]]),('awa52_projects_after.jpg','rep-list-after.png',[[.04,.36,.97,.51],[.04,.515,.97,.66]])],
 'The clip is added only to the open project B; project A stays as it was saved.','片段只加入目前開啟的專案 B，專案 A 應維持原狀。',
 'Project 12-22(6) and (7) in the images are the projects that were not open. Importing a clip through New Project had the same effect once.',
 'Remove AIGC Watermark PM spec, pm-rules (My Artwork Page) board (timeline content goes to the project; no spec describes other projects)',PM+'0-1')

card('ISS-AWA-53','Talking Avatar: the video saved with the switch Off is darker and redder than the result','S3','TC-042','2/2 (R9, and the R8 files of the same build measured again)',
 'New on R9 (TC-042 Fail defect; R8 passed the row without measuring colour, its files show the same values). At 3.5 s, after the label is gone, the orange background is RGB 217,64,13 in the Off save against 231,75,8 in the On save; frame mean 145,55,30 against 153,61,28. The On save has the same pixel values as the provider file in the app cache (Y 102.0 U 83.8 V 197.4); the Off save reads Y 93.0 U 90.8 V 196.1, which is what decoding the BT.709 source as BT.601 and encoding it again as BT.709 gives (computed 92.6 / 90.9 / 195.5). Only this 512 x 512 result is affected: the Off and On saves of the four other tools of that segment differ by at most one level. In the image the Off save is on the left, the On save on the right. No log: the save succeeds.',
 'Talking Avatar: Video saved with the AIGC watermark has darker, redder colors than the result',
 ['Tap the menu icon','Turn off 「Remove AIGC Watermark」','Tap the system Back button','Tap 「AI Magic」 on the bottom bar','Tap 「My Artwork」','Tap the Talking Avatar tile','Tap 「View」 on a finished task','Tap 「Save」','Repeat the save with 「Remove AIGC Watermark」 turned on','Compare a frame at 3.5 seconds of the two saved files'],
 'The whole picture of the file saved with the watermark is darker and redder, for its full length.','含浮水印存檔的整段畫面比原結果更暗、偏紅。',
 [('awa53_colour_off_left_on_right.jpg','TC-042-colour-off-left-on-right.png',[[.005,.01,.485,.99]]),('awa53_values.txt',['# Same frame (3.5 s) of one Talking Avatar result, 512 x 512, PowerDirector 17.0.0 (2612161), Samsung SM-A5560, 2026-12-22','                      background RGB   frame mean RGB   Y / U / V','switch Off (labelled)  217, 64, 13      145, 55, 30      93.0 / 90.8 / 196.1','switch On              231, 75, 8       153, 61, 28      102.0 / 83.8 / 197.4','provider file (cache)  same as On                        102.0 / 83.8 / 197.4','BT.709 read as BT.601, encoded as BT.709 again (computed)  92.6 / 90.9 / 195.5'],None)],
 'Only the AI label is added in the first 2 seconds; the colors stay as in the result.','只在前 2 秒加上 AI 標示，顏色應與原結果相同。',
 'the saved files of Image to Video, Reel Creator, Character Motion Swap and Video Edit by Chat keep their colors.',
 'Remove AIGC Watermark PM spec, pm-rules (Global Rule: 左上角前兩秒壓上 AIGC Watermark) board',PM+'0-1')

pl=log('R9-j-*',r'^2026-12-22 13:(04:(2|3)|05:4|16:4).*doVerifyPurchase(,| \[)')
card('ISS-AWA-54','A bought credit pack is not delivered for 12 minutes and the app says nothing','S3','O-29, O-31 (seen at TC-196)','1/2 (the 13:04 purchase; the one at 14:28 arrived at once)',
 'New on R9. 200 credits (Google Play test card) bought at 13:04:19. The app’s own check of the purchase timed out after 15 s; the spinner went and the page closed to My Credits with the old balance, 102, and no message. The check after the relaunch at 13:05:27 timed out too. The third, at 13:16:44, answered OK and the pack appeared in Credit Details dated 13:16. The timeout itself is a slow server or network (Stage, Wi-Fi 17F_QA_Wifi_5G) and the retry works, so nothing is lost: the defect is the silence, which invites a second purchase. No spec found describes the failed check; the reviewer may move the card to a credits table. Seen once.',
 'Credits: Bought credit pack is missing for 12 minutes and no message is shown',
 ['Tap 「Pro」 on the bottom bar','Tap the credit balance','Tap 「Buy More」','Tap the 200-credit pack','Tap 「Get 200 Credits for $540」','Confirm the purchase in Google Play while the network to the credit server is slow','Wait until My Credits is shown','Check the balance'],
 'My Credits still shows the old balance (102) and nothing tells the user that the credits are pending.','付款後 My Credits 仍顯示舊餘額 102，且沒有任何入帳中提示。',
 [('awa54_my_credits_after_purchase.jpg','R9-j-credits3.png',[[.05,.14,.62,.215]]),('awa54_credit_details_1316.jpg','TC-199-ledger.png',[[.03,.585,.97,.675]]),('awa54_log.txt',['# logcat, PowerDirector 17.0.0 (2612161), Samsung SM-A5560, 2026-12-22; purchase 13:04:19 (order and token lines left out)']+pl,None)],
 'The credits are added, or a message says the purchase is being processed and will be added later.','應立即入帳，或提示購買處理中、稍後會入帳。',
 'the credits arrived at 13:16 with the third check. No credits were lost.',
 'AI Mini Drama Design spec, 1016_Chat navigation, Credit page (My Credits, Buy More; no spec describes a delayed purchase)','https://www.figma.com/design/dZk5HLzZTdcZwWwvN9aZfZ/AI-Mini-Drama?node-id=4858-35398',
 'In-product — My Credits: a normal purchase shows the new balance at once')

card('ISS-AWA-55','My AI Music: a song paused before leaving the page does not play after coming back','S3','O-14 (seen on TC-063)','2/2',
 'New on R9 (11:18:21 and 11:19:42). After pause, ‹ and the history icon, the song is still selected at 00:00; Play turns to the pause icon but the time stays at 00:00 (watched 8 s and 6 s), and no player starts: the log shows the player released when the page was left and none created on the later taps. Playing another song first and then this one works. AI Music Generator is outside the watermark tool list (KF-012), so the reviewer may move it to a music table.',
 'My AI Music: Song paused before leaving the page does not play when the page is reopened',
 ['Tap 「AI Magic」 on the bottom bar','Tap 「AI Music Generator」','Tap the history icon','Tap play on the first song','Tap pause on the same song','Tap ‹','Tap the history icon','Tap play on the same song','Wait 8 seconds'],
 'The button changes to pause, but there is no sound and the time stays at 00:00.','按鈕變成暫停，但沒有聲音，時間停在 00:00。',
 [('awa55_stuck_at_0.jpg','TC-063-stuck.png',[[0,.245,1,.402]]),('awa55_stuck_second_try.jpg','TC-063-stuck2.png',[[0,.245,1,.402]]),
  ('awa55_log.txt',['# logcat, PowerDirector 17.0.0 (2612161), Samsung SM-A5560, 2026-12-22; paused 11:19:35, page left 11:19:37, Play tapped again 11:19:43 (no start line follows)']+[l for l in log('R9-f-*',r'^2026-12-22 11:19:(3[5-9]|4\d|5\d).*(MediaPlayer-JNI|MediaPlayerNative): (start|pause|stop|release)\s*$')],None)],
 'The song plays from the start or from where it was paused.','歌曲應能從頭或從暫停處播放。',
 'playing another song first and then this one works.',
 'Remove AIGC Watermark PM spec, pm-music (Music Generator Case) board (My AI Music, where the songs are played)',PM+'97-1818')

card('ISS-AWA-56','Text to Image from the editor: system Back on its history page sometimes closes Text to Image too','S3','O-38 (TC-270), O-39 (TC-276)','3/20 (R9 1/7 and 1/11, R8 1/2)',
 'Held on R8 as 1 of 2 (R8 O-11), seen again twice on R9, from both the Photo and the PIP Photo toolbar. Intermittent: both R9 misses were the first history visit after the whole page had been walked, and no single step brings it back (tools/t2i-history-back.sh tried a fresh page, typing, the settings sheet, a model change, the expanded prompt, the reference and credits pages). Settings and the prompt typed so far are lost with the page. No log: no error line. RD may ask for a more certain repro.',
 'Text to Image (Editor): Back on the history page sometimes closes Text to Image as well',
 ['Open a project with a photo on the main track','Tap the photo on the timeline','Tap 「Tools」','Tap 「Text to Image」','Type a prompt','Change the model','Open and close the settings sheet','Tap the history icon','Tap the system Back button'],
 'The editor is shown: both the history page and the Text to Image page are closed (3 of 20 tries).','偶發：直接回到編輯器，歷史頁與文字轉圖片頁一起被關閉（20 次中 3 次）。',
 [('awa56_history_page.jpg','TC-276-history.png',[]),('awa56_after_back_editor.jpg','TC-276-end.png',[[.02,.07,.98,.95]]),('awa56_after_back_photo_entry.jpg','TC-270-end.png',[[.02,.07,.98,.95]])],
 'Back closes only the history page and returns to Text to Image, as in the other 17 tries.','返回鍵應只關閉歷史頁並回到文字轉圖片頁。',
 'the same from the Photo and the PIP Photo toolbar.',
 'PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Photo Toolbar and PIP Photo Toolbar, Tools column (Text to Image)',SHEET,
 'In-product — Text to Image: the same Back returned to the page in 17 of 20 tries')

card('ISS-AWA-57','Image to Video: Generate is active without its price while the credit server does not answer','S4','O-26 (seen on TC-186)','3/3 while the credit requests timed out; 0/16 with a normal network',
 'New on R9. After Template and back to Custom, with a photo and a prompt filled, the active 「Generate」 shows no credit icon or number: about 2 s once, at least 13 s the last time (12:41:10 to 12:41:23), then the price comes back by itself. It goes with the network, not the entry: 8 of 8 returns were right from the editor and 8 of 8 from the AI Magic tab later. Generate was not pressed in that state, so what it would charge is not known. DRA262610P0281 (Kling 4.0 price missing in Text to Video, a CMS action id) and DRA262612P0226 (HappyWan) are other causes. Low severity; the reviewer may drop it.',
 'Image to Video: Active Generate button shows no credit price while the credit server is slow',
 ['Open a project with a video clip','Tap 「AI Magic」 on the toolbar','Tap 「Image to Video」','Add a photo','Type a prompt','Tap 「Template」 while the network to the credit server is slow','Tap 「Custom」','Check the 「Generate」 button'],
 'Generate is active but shows no price, for up to 13 seconds or more.','Generate 可按但沒有顯示點數，可持續 13 秒以上。',
 [('awa57_generate_no_price.jpg','TC-186-end.png',[[.1,.845,.9,.92]]),('awa57_log.txt',['# logcat, PowerDirector 17.0.0 (2612161), Samsung SM-A5560, 2026-12-22; Custom tapped 12:41:10']+log('R9-i-*',r'^2026-12-22 12:41:(2|3[0-5]).*CreditSystemManager.*SocketTimeout'),None)],
 'The button shows its price, or stays disabled until the price is known.','按鈕應顯示點數，或在取得點數前維持不可按。',
 'the price returns by itself when the server answers.',
 'PowerDirector toolbar sheet, tab 「2026/11 Auto Reframe」, Global Toolbar, AI Magic (Image to Video)',SHEET,
 'In-product — Image to Video: the button shows the price of the chosen model in every other state')

gl=log('R9-n-*',r'16:(45|50).*Glide\s*: java.io.FileNotFoundException: .*TextToImage',260); u=[]
for l in gl:
    k=re.search(r'(16:\d\d).*?(1_\d+\.png)',l).groups()
    if k not in [x[0] for x in u]: u.append((k,l))
card('ISS-AWA-42','Pro tab › My Artwork draws no Text to Image thumbnails while AI Magic › My Artwork draws them'.replace(' › ',', '),'S3','TC-368, O-49, O-52','2/2 opens on R9; also R6 and R7 (R8: another form, a whole earlier day blank on both pages)',
 'Redrafted from R6 – R8 (same build, never reviewed) with R9’s cause. On the Pro tab’s My Artwork the Text to Image row is black, only 「+4」 and 「Dec 22」 on its last tile, for 7 min and over two opens (16:50 to 16:57), while the AI Magic tab’s My Artwork draws the same images right after. Cause (O-52): the Pro page and Recent load the tiles from files/TextToImage/Cache/1_<time>.png, those files were gone, and the image loader logs ENOENT for each. What removed them was not seen, so the steps give the state rather than the trigger. The images had been made the same day. DRA262611P0351 is the page’s side margin, another point.',
 'My Artwork (Pro tab): Text to Image thumbnails are blank while AI Magic shows them',
 ['Sign in with a Pro account that has several Text to Image results','Tap 「AI Magic」 on the bottom bar','Tap 「My Artwork」','Scroll to the 「Text to Image」 row','Tap 「Pro」 on the bottom bar','Tap 「My Artwork」','Scroll to the 「Text to Image」 row','Wait 30 seconds'],
 'The Text to Image row is black on the Pro tab page; the AI Magic page shows the images.','Pro 分頁的 Text to Image 縮圖全黑，AI Magic 分頁則正常。',
 [('awa42_pro_my_artwork_r9.jpg','TC-368-tti-after.png',[[0,.40,1,.565]]),('awa42_ai_magic_my_artwork_r9.jpg','TC-368-aimagic.png',[]),('awa42_log.txt',['# logcat, PowerDirector 17.0.0 (2612161), Samsung SM-A5560, 2026-12-22; Pro tab, My Artwork opened 16:50']+[x[1] for x in u],None)],
 'Both My Artwork pages show each Text to Image result’s thumbnail.','兩個 My Artwork 頁面都應顯示 Text to Image 的縮圖。',
 'the page looks for local cache files that no longer exist (log). The other rows of the page draw their thumbnails.',
 'Remove AIGC Watermark PM spec, pm-rules (My Artwork Page) board (Image 類: thumbnail, View, Full Editor)',PM+'0-1')

old('ISS-AWA-50','TC-198, TC-204, TC-210 (Pass on their own checks)','7/7 (R8 4/4, R9 3/3)',
 'Drafted on R8 (R8 O-8, never reviewed), seen again on R9 from all three editor entries (Global AI Magic, Photo toolbar, PIP Photo toolbar); the frames are R9’s. On the Micro Cinema media page a tap on the template cover replaces the page with Cover Story’s (Photos & Videos, 0/40, Language row, Generate disabled) and the picked photo is gone. Reel Creator’s own behaviour, outside this table: the reviewer may move it to a Reel Creator table. Nothing is charged. No log: nothing failed.',{},
 [('awa50_media_page_picked.jpg','TC-204-media.png',[[.03,.09,.30,.29]]),('awa50_after_cover_tap.jpg','TC-204-cover.png',[[.02,.09,.99,.44]])])
old('ISS-AWA-51','O-47 (TC-346, TC-351, TC-359)','6/6 (R8 3/3, R9 3/3, each from the three editor entries)',
 'Drafted on R8 (R8 O-13 – O-15, never reviewed), the same on R9; the frames are R9’s (TC-351, TC-359). The automatic jump to My AI Music stacks a second generator page whose body is empty. AI Music Generator is outside the watermark tool list (KF-012): the reviewer may move it to a music table. No log: no error line.',{},
 [('awa51_empty_generator.jpg','TC-351-back2.png',[[.01,.10,.99,.93]]),('awa51_empty_generator_music_tab.jpg','TC-359-back2.png',[[.01,.10,.99,.93]])])
old('ISS-AWA-32','TC-126','5/5 (R5 – R9)',
 'Drafted since R6 (never reviewed), seen again on R9 (TC-126, KF-010): the voice 「Jill」 applied 11:29:55 wrote an m4a of 87,833 B with no claim, while the Text to Speech file of the same session carries a CyberLink manifest (TC-127). The C2PA sheet lists Apt1 VoiceChangerV2 as 有簽章 (CyberLink). The panel frame is R7’s, the c2patool text R9’s. Whether the editor export should carry a manifest is DRA262611P0322, another point. No log: no step failed and there is no c2pa line at all.',{},
 [('awa32_jill_applied.jpg','03_ISS-AWA-32/17.0.0_awa32_jill_applied.jpg',[]),('awa32_c2pa.txt',['# c2patool 0.29.0, PowerDirector 17.0.0 (2612161), Samsung SM-A5560 (R9, 2026-12-22)','$ c2patool U_20250224163404216_voice_changer_preset_ENU_adult_female21_VoCh_1797910210182.m4a','Error: No claim found'],None)])
old('ISS-AWA-45','O-48 (TC-351, TC-359)','6/6 (R6 twice, R7, R8, R9 twice)',
 'Drafted since R6 (never reviewed), seen again on R9: two rows on TC-351 and three on TC-359 show the pause icon and an open waveform while the log shows one player started per press. The frame is R9’s. AI Music Generator is outside the watermark tool list (KF-012): drop it if out of scope. No log: nothing failed.',{},
 [('awa45_my_ai_music_r9.jpg','TC-359-playing.png',[[0,.25,1,.82]])])
old('ISS-AWA-44','R6 O-4 (seen on TC-114)','2/2 on R6 (the same task opened twice from the task list); not tried again since',
 'Kept from R6 (same build, never reviewed). R7, R8 and R9 opened the Kling O3 result from My Artwork, where Save shows (KP-285), not from the task list, so none of them confirms or clears it: recheck before filing if a newer sighting is wanted. The frames are R6’s. No log: nothing failed.',{},
 [('awa44_task_list_view.jpg','09_ISS-AWA-44/17.0.0_awa44_task_list_view.jpg',[]),('awa44_my_artwork_view.jpg','09_ISS-AWA-44/17.0.0_awa44_my_artwork_view.jpg',[])])

tail=open(B+'generators/tail.md').read()
head=open(B+'generators/head.md').read()
order='\n'.join(f'| {i+1} | {c[0]} |' for i,c in enumerate(cards))
body=head+'\n---\n\n'+'\n---\n\n'.join(c[1] for c in cards)+'\n---\n\n'+tail.replace('@ALL@',', '.join(str(i+1) for i in range(len(cards)))).replace('@ORDER@',order)
open(B+N+'.md','w').write(body); json.dump(boxes,open(B+'boxes.json','w'),indent=1,ensure_ascii=False)
print(len(cards),'cards',len(boxes),'frames')
for f in glob.glob(IMG+'*/*log.txt'): print(f.split('/')[-1],sum(1 for _ in open(f)))

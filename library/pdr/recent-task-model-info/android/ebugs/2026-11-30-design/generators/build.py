# Builds the design-check batch's drafts .md and image folders from the run's design/ebug-findings.md (33 items,
# user 2026-11-30: 「mark everything as bug and file everything」), merged one problem = one eBug.
import json, os, shutil, subprocess
here = os.path.dirname(os.path.abspath(__file__))
batch = os.path.abspath(os.path.join(here, '..'))
feat = os.path.abspath(os.path.join(batch, '..', '..'))
shots = os.path.join(feat, 'runs', '2026-11-30-design', 'screenshots', 'design')
name = '20261130_eBug_drafts_Recent-Task-Model-Info-Design_16.9.0'
imgdir = os.path.join(batch, name + '_images')
V = '16.9.0'
AM = 'https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id='
CR = 'https://www.figma.com/design/w2cTi3WTU9vGDE3laY1H1t/Cinematic-Reel-Creator--CineStory-?node-id='
DEVICE = 'Samsung SM-A5360 (Galaxy A53 5G) / Android 15'

OPEN = ['Launch the APP', 'Tap AI Magic on the bottom bar', 'Tap My Artwork', 'Tap Image to Video']
EDIT = OPEN + ['Tap Select']
SEL1 = EDIT + ['Tap the checkbox of the first card']

E = [
 dict(iss='ISS-RTM-31', title='My Artwork feature row titles are drawn Bold; the Design uses Semibold (Roboto Medium on Android)',
      cls='UI', sev='S3', owner='RD', steps='TC-001', items='1',
      note='Design-check items 1036:2960 weight:1036:2984 and 1285:13428 weight:1285:13452 (dark and light My Artwork frames; a weight does not depend on the theme). The app draws 「Image to Video」 (every My Artwork row title) at 700; Figma SF Pro Semibold (590) maps to Roboto Medium (500) in the PDRM guideline (KP-066). Kept apart from ISS-RTM-32 (the header tab): another element, another style.',
      short='My Artwork: Feature row titles are Bold; Design uses Semibold (Medium on Android)',
      repro=OPEN[:3] + ['Check the row titles'],
      result='Row titles such as 「Image to Video」 are drawn Bold (700).',
      r_zh='My Artwork 的功能列標題（如「Image to Video」）為粗體（700）。',
      expect='Row titles use the Design weight: SF Pro Semibold, Roboto Medium (500) on Android.',
      e_zh='列標題應為設計稿字重：SF Pro Semibold，Android 對應 Roboto Medium（500）。',
      links=[('AI Magic Design Figma, My Artwork (Video) frame, dark', AM + '1036-2960'), ('AI Magic Design Figma, My Artwork (Video) frame, light', AM + '1285-13428')],
      imgs=[('1036-2960', 'myartwork_row_title_bold', [[0.524, 0.340, 0.690, 0.370]])]),
 dict(iss='ISS-RTM-32', title='My Artwork selected header tab 「My Artwork」 is drawn Bold; the Design uses Semibold (Roboto Medium on Android)',
      cls='UI', sev='S3', owner='RD', steps='TC-001', items='2',
      note='Items 1036:2960 weight:I1036:2998… and 1285:13428 weight:I1285:13466… (dark and light). The selected tab is 700 in the app; Figma Semibold → Roboto Medium 500 (KP-066). The 「AI Magic」 tab is Bold too (reviewer note).',
      short='My Artwork: Selected tab 「My Artwork」 is Bold; Design uses Semibold (Medium on Android)',
      repro=OPEN[:3] + ['Check the header tabs'],
      result='The selected header tab 「My Artwork」 is drawn Bold (700); 「AI Magic」 too.',
      r_zh='頂部分頁「My Artwork」（選取中）為粗體（700），「AI Magic」亦同。',
      expect='The header tabs use the Design weight: SF Pro Semibold, Roboto Medium (500) on Android.',
      e_zh='頂部分頁應為設計稿字重：SF Pro Semibold，Android 對應 Roboto Medium（500）。',
      links=[('AI Magic Design Figma, My Artwork (Video) frame, dark', AM + '1036-2960'), ('AI Magic Design Figma, My Artwork (Video) frame, light', AM + '1285-13428')],
      imgs=[('1036-2960', 'myartwork_tab_bold', [[0.630, 0.073, 0.750, 0.099]])]),
 dict(iss='ISS-RTM-33', title='The cloud-storage notice reads 「1 year」; the Design writes 「1 Year」 (also on the Cinematic Reel Creator task list)',
      cls='UI', sev='S3', owner='RD', steps='TC-001, TC-035', items='3',
      note='Items 1036:3088 copy:1036:3101 and 1285:13513 copy:1285:13526. Filed at the user\'s request (2026-11-30). Only the capital differs. RD by the team text rule (the Design states the text, the app differs), but both review passes read the Design\'s mid-sentence capital as a likely typo: if you think the Design should change instead, flip the owner to PM. The Cinematic Reel Creator task list shows the same notice with the same 「1 year」, while its Design frames 107:2653, 110:15624 and 240:6516 write 「1 Year」; one eBug for both (same shared string). No Cinematic Reel ticket for it (its 2026-11-30 design check did not list it). Related, closed: DRA262611P0082 (AI Video Enhance\'s Recent task read 「1 year」, fixed to 「1 Year」 on 2611251, KF-014), so the fix was per tool and Image to Video / Cinematic Reel still have the old string on the same build: a new card naming it (closed, fixed elsewhere). DRA262607-0056 (Cinematic Reel, 16.5.5, closed) was about showing the notice on an empty list, not the wording.',
      related='DRA262611P0082',
      short='Recent task: Cloud-storage notice reads 「1 year」; Design writes 「1 Year」',
      repro=OPEN + ['Check the notice under the title'],
      result='The notice reads 「…for 1 year.」; Cinematic Reel Creator\'s task list shows the same.',
      r_zh='雲端保存提示顯示「…for 1 year.」，Cinematic Reel Creator 任務列表亦同。',
      expect='The notice matches the Design text: 「…for 1 Year.」, on both task lists.',
      e_zh='提示文字應與設計稿一致：「…for 1 Year.」（兩處任務列表皆同）。',
      spec='Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.',
      rec=['Notice: Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.'],
      links=[('AI Magic Design Figma, Recent (Video) frames 1036:3088 (dark) and 1285:13513 (light)', AM + '1036-3088'), ('Cinematic Reel Creator Design Figma, task list frames 107:2653, 110:15624 and 240:6516', CR + '107-2653')],
      imgs=[('1036-3088', 'notice_1_year', [[0.745, 0.132, 0.808, 0.157]])]),
 dict(iss='ISS-RTM-34', title='The Recent page\'s top-left button is a close ✕; the Design draws a back chevron ‹',
      cls='UI', sev='S3', owner='RD', steps='TC-001, TC-035', items='4, 32',
      note='Items 1036:3088 visual:1 (dark) and 1285:13513 visual:1 (light), same in edit mode. The ✕ takes the user back to My Artwork, which is what the Design\'s ‹ says (R-090); only the icon differs.',
      short='Recent task: Top-left button is a close ✕; Design draws a back chevron ‹',
      repro=OPEN + ['Check the button at the top left'],
      result='The top-left button is a close ✕, in and out of edit mode.',
      r_zh='最近任務頁左上角為關閉 ✕（編輯模式內外皆同）。',
      expect='The top-left button is the back chevron ‹ the Design draws.',
      e_zh='左上角應為設計稿的返回箭頭 ‹。',
      links=[('AI Magic Design Figma, Recent (Video) frames 1036:3088 (dark) and 1285:13513 (light) -', AM + '1036-3088')],
      imgs=[('1036-3088', 'close_x_not_back', [[0.530, 0.067, 0.566, 0.096]])]),
 dict(iss='ISS-RTM-35', title='Edit mode hides 「View」 on every card; the Design keeps it',
      cls='UI', sev='S2', owner='RD', steps='TC-004', items='5, 11',
      note='Item 5 repeats on 12 card slots: 1036:3106, 1285:13531, 1036:3124, 1285:13549, 1036:3142, 1285:13567 (none, one and all selected; dark and light). Item 11 (the 「View」 fill sampled as the card background) is a consequence of the missing button, folded in. One review pass adds that these edit-mode boards were drawn before the model tag and that the card state table in Design Guideline · Cards decides whether a selected card shows a button; the Design boards draw it (dimmed on selected cards), so that is the Expect.',
      short='Recent task: Edit mode hides 「View」 on every card; Design keeps it',
      repro=EDIT + ['Check the cards'],
      result='In edit mode no card shows its 「View」 button.',
      r_zh='編輯模式中所有卡片的「View」按鈕都消失。',
      expect='Each card keeps its 「View」 button in edit mode, dimmed on a selected card, as the Design draws.',
      e_zh='編輯模式中每張卡片應保留「View」按鈕（已選取的卡片為淡化），如設計稿。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -', AM + '1036-3106'), ('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -', AM + '1285-13531')],
      imgs=[('1036-3106', 'editmode_no_view', [[0.883, 0.283, 0.968, 0.325], [0.883, 0.438, 0.968, 0.480]]),
            ('1036-3142', 'editmode_all_selected_no_view', [[0.883, 0.283, 0.968, 0.325], [0.883, 0.438, 0.968, 0.480]])]),
 dict(iss='ISS-RTM-36', title='Edit mode 「Delete」 label is 10 dp Regular; the Design sets 11 pt Semibold',
      cls='UI', sev='S3', owner='RD', steps='TC-004', items='7, 8',
      note='Items 7 (size: 10 dp against 11 pt, about 9 % smaller; the sp figure 9.05 has the 1.1 font scale taken out) and 8 (weight: 400 against Semibold → Roboto Medium 500, KP-066) are the same label\'s text style: one fix, one eBug. Six frames: 1036:3106, 1285:13531, 1036:3124, 1285:13549, 1036:3142, 1285:13567. Related, not a duplicate: DRA262611P0028 (AI Mini Drama\'s Recent Task 「Delete」 Regular with a smaller icon, open, marked fixed in 2611271): another tool\'s page; if the Recent task bar is shared, its fix may cover this one on 2611271 (not checked).',
      related='DRA262611P0028',
      short='Recent task: Edit mode 「Delete」 label is 10 dp Regular; Design uses 11 pt Semibold',
      repro=EDIT + ['Check the 「Delete」 label at the bottom'],
      result='「Delete」 under the trash icon is 10 dp and Regular (400).',
      r_zh='垃圾桶下方「Delete」字級 10 dp、字重 Regular（400）。',
      expect='「Delete」 is 11 pt Semibold as in the Design (Roboto Medium 500 on Android).',
      e_zh='「Delete」應為設計稿的 11 pt Semibold（Android 對應 Roboto Medium 500）。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -', AM + '1036-3106'), ('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -', AM + '1285-13531')],
      imgs=[('1036-3106', 'editmode_delete_label', [[0.728, 0.903, 0.776, 0.923]])]),
 dict(iss='ISS-RTM-37', title='Edit mode 「Cancel」 is blue and Regular; the Design draws it in the primary text colour, Semibold',
      cls='UI', sev='S3', owner='RD', steps='TC-004', items='9, 10, 15, 20, 28',
      note='Items 9 (weight 400 against Semibold → Medium 500) and 10 (colour #2589FE against #FFFFFF on 1036:3106, 1036:3124, 1036:3142) are one label\'s style. Items 15, 20, 28 compare the dark capture with the light frames (#000000); the light-theme part is ISS-RTM-01 (DRA262611P0352), but the problem itself does not depend on the theme: the app draws 「Cancel」 in the accent blue in both themes, the Design in the primary text colour (white on dark, black on light), keeping blue for 「Select」. Folded in here.',
      short='Recent task: Edit mode 「Cancel」 is blue Regular; Design uses primary text colour, Semibold',
      repro=EDIT + ['Check 「Cancel」 at the top right'],
      result='「Cancel」 is blue (#2589FE) and Regular (400).',
      r_zh='編輯模式「Cancel」為藍色（#2589FE）、字重 Regular（400）。',
      expect='「Cancel」 is Semibold in the primary text colour (#FFFFFF dark, #000000 light), as in the Design.',
      e_zh='「Cancel」應為 Semibold、主要文字色（深色 #FFFFFF、淺色 #000000），如設計稿。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -', AM + '1036-3106'), ('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -', AM + '1285-13531')],
      imgs=[('1036-3106', 'editmode_cancel_blue', [[0.912, 0.130, 0.982, 0.153]])]),
 dict(iss='ISS-RTM-38', title='Edit mode keeps the cloud-storage notice; the Design replaces that row with the edit actions',
      cls='UI', sev='S3', owner='RD', steps='TC-004', items='12, 16',
      note='Items 1036:3106 visual:1 (dark) and 1285:13531 visual:1 (light), same on every edit-mode frame. The Design\'s row holds 「Select All」 and 「Cancel」 at the right and no notice. The missing 「Select All」 itself is DRA262609-0033 (same OS, QA Propose Won\'t Fix) and is not refiled; this entry is only the notice that stays. If you read the notice as part of that ticket\'s layout, drop this one.',
      short='Recent task: Edit mode keeps the cloud-storage notice; Design replaces it with edit actions',
      repro=EDIT + ['Check the row under the title'],
      result='In edit mode the cloud-storage notice stays, with 「Cancel」 beside it.',
      r_zh='編輯模式中雲端保存提示仍顯示，「Cancel」在其旁。',
      expect='In edit mode the notice is hidden and the row holds only the edit actions, as in the Design.',
      e_zh='編輯模式應隱藏提示文字，該列只顯示編輯操作，如設計稿。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -', AM + '1036-3106'), ('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13531, 1285:13549, 1285:13567 (light) -', AM + '1285-13531')],
      imgs=[('1036-3106', 'editmode_notice_stays', [[0.528, 0.132, 0.862, 0.170]])]),
 dict(iss='ISS-RTM-39', title='Edit mode has no bottom bar behind 「Delete」',
      cls='UI', sev='S3', owner='RD', steps='TC-004', items='13, 19',
      note='Items 1036:3106 visual:r1, 1036:3142 visual:r1 and 1036:3124 visual:1 (its second review note). The Design draws a dark grey bar (#14161A) with a grey top line (#30353C) behind the trash icon and 「Delete」; the app shows the page background.',
      short='Recent task: Edit mode has no bottom bar behind 「Delete」',
      repro=EDIT + ['Check the area around 「Delete」 at the bottom'],
      result='The trash icon and 「Delete」 sit on the page background with no bar.',
      r_zh='垃圾桶與「Delete」直接放在頁面背景上，沒有底部列。',
      expect='「Delete」 sits on the Design\'s bottom bar: #14161A fill with a #30353C top line.',
      e_zh='「Delete」應位於設計稿的底部列：#14161A 底色、#30353C 上框線。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3106, 1036:3124, 1036:3142 (dark) -', AM + '1036-3106')],
      imgs=[('1036-3106', 'editmode_no_bottom_bar', [[0.507, 0.862, 0.999, 0.944]])]),
 dict(iss='ISS-RTM-40', title='The gap between a card\'s thumbnail and its text is 8 dp; the Design leaves 12 pt',
      cls='UI', sev='S3', owner='RD', steps='TC-004', items='17, 21, 25, 29',
      note='Items padding:…12395:9387 on 1036:3124, 1036:3142, 1285:13549, 1285:13567 (layout margin 8 dp; measured -6.6 against Figma). A gap does not depend on the theme. Same on every card, in and out of edit mode.',
      short='Recent task: Gap between card thumbnail and text is 8 dp; Design uses 12 pt',
      repro=OPEN + ['Check the gap between a card\'s thumbnail and its date'],
      result='The date, name and tag start about 8 dp after the thumbnail.',
      r_zh='日期、名稱與標籤距縮圖約 8 dp。',
      expect='The text column starts 12 pt after the thumbnail, as in the Design.',
      e_zh='文字欄應距縮圖 12 pt，如設計稿。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3124, 1036:3142 (dark) -', AM + '1036-3124'), ('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13549, 1285:13567 (light) -', AM + '1285-13549')],
      imgs=[('1036-3124', 'card_text_gap', [[0.655, 0.362, 0.700, 0.412]])]),
 dict(iss='ISS-RTM-41', title='A selected card is dimmed and keeps its grey outline; the Design marks it with a blue outline',
      cls='UI', sev='S3', owner='RD', steps='TC-004', items='18, 22, 23, 26, 27, 30',
      note='Border items 1036:3124, 1036:3142 (×2), 1285:13549, 1285:13567 (×2): the selected card keeps the 1 pt #1B1D21 outline; Figma draws 2 pt #2589FE. Visual items 1285:13549 and 1285:13567: the app dims the selected card under a dark overlay (name turns grey), the Design leaves its texts at full strength. One problem, the selected-card state. The Design\'s light-blue tint on the light frames is theme-dependent (light theme ignored: DRA262611P0352) and is left out of the Expect.',
      short='Recent task: Selected card is dimmed with a grey outline; Design draws a blue outline',
      repro=SEL1 + ['Check the selected card'],
      result='The selected card keeps its thin grey outline and is dimmed; only the tick shows it is selected.',
      r_zh='選取的卡片仍為灰色細框且整張變暗，只有勾選框顯示已選取。',
      expect='A selected card has the Design\'s 2 pt blue (#2589FE) outline and its texts stay at full strength.',
      e_zh='選取的卡片應有設計稿的 2 pt 藍色（#2589FE）外框，文字不變暗。',
      links=[('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1036:3124, 1036:3142 (dark) -', AM + '1036-3124'), ('AI Magic Design Figma, Recent (Video · 編輯模式) frames 1285:13549, 1285:13567 (light) -', AM + '1285-13549')],
      imgs=[('1036-3124', 'selected_card_grey_outline', [[0.528, 0.195, 0.979, 0.335]]),
            ('1036-3142', 'all_selected_grey_outline', [[0.528, 0.195, 0.979, 0.335], [0.528, 0.350, 0.979, 0.490]])]),
 dict(iss='ISS-RTM-42', title='The model tag\'s text has about 11 dp side padding; the Design uses 8 pt',
      cls='UI', sev='S3', owner='RD', steps='TC-042', items='33',
      note='Item 1786:18192 visual:1 (Card/RecentTask, 1006 · Add model information). Fill #252C36, 4 pt corners, 20 pt height and 10 pt light-grey text match; the text sits about 11 dp from each side against Figma\'s 8 pt, so the tag is about 6 pt wider than its words need. The first review pass found it matching; the second measured the padding.',
      short='Recent task: Model tag text has about 11 dp side padding; Design uses 8 pt',
      repro=OPEN + ['Check the model tag on a card'],
      result='The text in the model tag (e.g. 「Kling 4.0」) sits about 11 dp from each side.',
      r_zh='模型標籤（如「Kling 4.0」）文字左右內距約 11 dp。',
      expect='The tag\'s side padding is 8 pt as in the Design (60 pt minimum width).',
      e_zh='標籤左右內距應為設計稿的 8 pt（最小寬度 60 pt）。',
      links=[('AI Magic Design Figma, Card/RecentTask frame 1786:18192 (1006 · Add model information (I2V/T2V)) -', AM + '1786-18192')],
      imgs=[('1786-18192', 'model_tag_padding', [[0.676, 0.415, 0.754, 0.441]])]),
]

if os.path.isdir(imgdir):
    shutil.rmtree(imgdir)
boxes = {}
out = [open(os.path.join(here, 'head.md'), encoding='utf-8').read().rstrip(), '']
for n, e in enumerate(E, 1):
    num = e['iss'].split('-')[-1]
    folder = f"{n:02d}_{e['iss']}"
    os.makedirs(os.path.join(imgdir, folder))
    refs = []
    for sheet, slug, bx in e['imgs']:
        fn = f'{V}_rtm{num}_{slug}.jpg'
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '85', os.path.join(shots, sheet + '-sheet.png'),
                        '--out', os.path.join(imgdir, folder, fn)], check=True, capture_output=True)
        boxes[fn] = bx
        refs.append('{' + fn + '}')
    link_lines = []
    for label, url in e['links']:
        label = label.rstrip(' -')
        link_lines += [f'Spec Link: {label} -', url]
    body = ['Repro Steps:'] + [f'{i}. {s}' for i, s in enumerate(e['repro'], 1)] + ['',
            'Result:', e['result'], '摘要：' + e['r_zh'], ' '.join(refs), '',
            'Expect Result:', e['expect'], '摘要：' + e['e_zh']]
    if e.get('spec'):
        body.append(f"Spec string: 「{e['spec']}」")
    if e.get('rec'):
        body += ['', '[AI Recommendation]'] + e['rec']
    body += ['', 'Note:', f'Device: {DEVICE}'] + link_lines + ([f"Related: {e['related']}"] if e.get('related') else []) + ['<Claude Reviewed>']
    out += ['---', '', f"## {n}. {e['iss']} — {e['title']}  ·  Class: {e['cls']}  ·  Severity: {e['sev']}  ·  Owner: {e['owner']}", '',
            f"**Report step:** {e['steps']} (design-check items {e['items']})  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251", '',
            f"> **QA note — not pasted into eBug.** {e['note']}", '',
            '**Short Description:**', '', '```', f"PDR-A 16.9.0 - [AIAgent][UI] {e['short']}", '```', '',
            '**Description:**', '', '```'] + body + ['```', '', f"**Images:** `{name}_images/{folder}/`", '']
out.append(open(os.path.join(here, 'tail.md'), encoding='utf-8').read().rstrip() + '\n')
open(os.path.join(batch, name + '.md'), 'w', encoding='utf-8').write('\n'.join(out))
json.dump(boxes, open(os.path.join(batch, 'boxes.json'), 'w'), indent=1, ensure_ascii=False)
print(len(E), 'entries')

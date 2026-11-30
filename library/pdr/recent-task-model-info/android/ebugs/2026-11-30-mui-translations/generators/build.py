# Builds the batch: drafts .md (one PC-Doc translation entry per language, mui.md §4 "Better translations are filed"),
# the entries' images (run PNG -> JPEG in the draft's _images/NN_ISS-…/ folders) and boxes.json (fractions, tight
# around each wrong string, from Vision OCR line boxes of the run frames, checked by eye).
# Usage: python3 generators/build.py   (from anywhere)
import os, re, json, subprocess
here = os.path.dirname(os.path.abspath(__file__))
batch = os.path.abspath(os.path.join(here, '..'))
feat = os.path.abspath(os.path.join(batch, '..', '..'))
run = os.path.join(feat, 'runs', '2026-11-30-mui')
shots = os.path.join(run, 'screenshots')
NAME = '20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0'
out = os.path.join(batch, NAME + '.md')
imgdir = os.path.join(batch, NAME + '_images')
W, H = 1080, 2400
PAD = 6

URL_V = 'https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214'
URL_M = 'https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210'
SL_V = 'Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board'
SL_M = 'Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame'

def lang_steps(name, code, magic, myart):
    return ['Launch the APP',
            f"Set PowerDirector's app language to {name} ({code}) in Android's per-app language settings",
            f'Tap 「{magic}」 on the bottom bar', f'Tap 「{myart}」']

# frames: (run screenshot, staged name suffix, [pixel boxes x0,y0,x1,y1])
E = [
 dict(tag='JPN', name='Japanese', code='ja-JP', tc=['TC-047', 'TC-050'], tds=['TD-17'],
      title='JPN: the My Artwork tab 「マイ 作品集」 has a stray space',
      short='Recent task: My Artwork tab 「マイ 作品集」 has a stray space',
      steps=lang_steps('Japanese', 'ja-JP', 'AI マジック', 'マイ 作品集') + ['Check the tab title'],
      result='The My Artwork tab reads 「マイ 作品集」 with a space inside the name.',
      rzh='日文介面中，「我的作品」分頁標題「マイ 作品集」中間多了一個空格。',
      expect='The tab reads 「マイ作品集」 with no space.',
      ezh='分頁標題應為「マイ作品集」，不含空格。',
      rec=['My Artwork tab: 「マイ 作品集」 → 「マイ作品集」'],
      spec=(SL_V, 'My Artwork tab 「My Artwork」'), url=URL_V,
      frames=[('TC-050-myartwork', 'jpn_myartwork_tab', [(341, 184, 563, 233)])],
      qa='TD-17 (APK read TC-047), seen on the My Artwork tab in the MUI-CHT-KOR walk (TC-050-myartwork).'),
 dict(tag='ESP', name='Spanish (Spain)', code='es-ES', tc=['TC-047', 'TC-051'], tds=['TD-17', 'TD-21'],
      title='ESP: 「Mi dibujo artístico」 and 「video」 in the tool names need Spain Spanish wording',
      short='Recent task: 「Mi dibujo artístico」 and 「video」 in tool names need Spain Spanish wording',
      steps=lang_steps('Spanish (Spain)', 'es-ES', 'Magia con IA', 'Mi dibujo artístico') +
            ['Check the tab title and the 「Imagen a video」 row', 'Scroll down My Artwork', 'Tap 「Texto a video」', 'Check the page title'],
      result='My Artwork reads 「Mi dibujo artístico」; tool names say 「video」 but the result page says 「vídeo」.',
      rzh='西班牙文中「我的作品」譯成「我的藝術畫」，工具名稱用 video，結果頁卻用 vídeo。',
      expect='My Artwork reads 「Mis creaciones」 and the tool names use Spain Spanish 「vídeo」.',
      ezh='「我的作品」應譯為「Mis creaciones」，工具名稱應與結果頁一致使用「vídeo」。',
      rec=['My Artwork tab: 「Mi dibujo artístico」 → 「Mis creaciones」',
           'Image to Video (My Artwork row, Recent page title): 「Imagen a video」 → 「Imagen a vídeo」',
           'Text to Video (My Artwork row, Recent page title): 「Texto a video」 → 「Texto a vídeo」'],
      spec=(SL_V, 'My Artwork tab, card rows 「Image to Video」 and 「Text to Video」'), url=URL_V,
      frames=[('TC-051-myartwork', 'esp_myartwork', [(358, 186, 745, 236), (41, 1268, 397, 1326)]),
              ('TC-051-t2v-recent', 'esp_t2v_title', [(163, 176, 477, 225)])],
      qa='TD-17 (APK read) seen on the My Artwork tab (TC-051-myartwork); TD-21 seen in the MUI-CHT-KOR walk: 「Imagen a video」 / 「Texto a video」 on My Artwork and the Recent titles, 「Compartir vídeo」 on the result page (TC-051-i2v-result). ESM keeps 「video」 (Latin American), so only ESP is filed.'),
 dict(tag='KOR', name='Korean', code='ko-KR', tc=['TC-047', 'TC-052'], tds=['TD-4'],
      title='KOR: Text to Video 「텍스트-영상 변환」 is named unlike its sibling tools',
      short='Recent task: Text to Video name 「텍스트-영상 변환」 differs from its sibling tools',
      steps=lang_steps('Korean', 'ko-KR', 'AI 매직', '내 아트워크') + ['Check the card rows'],
      result='Text to Video reads 「텍스트-영상 변환」 while Image to Video reads 「이미지를 비디오로」.',
      rzh='韓文介面中，「文字轉影片」譯為「텍스트-영상 변환」，與「이미지를 비디오로」用詞與句型不一致。',
      expect='Text to Video reads 「텍스트를 비디오로」, in the pattern of 「이미지를 비디오로」.',
      ezh='「文字轉影片」應譯為「텍스트를 비디오로」，與其他工具名稱一致。',
      rec=['Text to Video (My Artwork row, Recent page title): 「텍스트-영상 변환」 → 「텍스트를 비디오로」'],
      spec=(SL_V, 'card rows 「Text to Video」 and 「Image to Video」'), url=URL_V,
      frames=[('TC-052-myartwork', 'kor_t2v_name', [(45, 1716, 389, 1769)])],
      qa='TD-4 (APK read), seen on the My Artwork rows and the Text to Video Recent title (TC-052). 「비디오」 vs 「영상」 for one word on sibling tools.'),
 dict(tag='DEU', name='German', code='de-DE', tc=['TC-047', 'TC-053'], tds=['TD-7', 'TD-16'],
      title='DEU: the cloud notices read 「für die Dauer 1 Jahres」 and View reads 「Ansicht」',
      short='Recent task: Cloud notices read 「für die Dauer 1 Jahres」 and View reads 「Ansicht」',
      steps=lang_steps('German', 'de-DE', 'KI-Magic', 'Mein Artwork') +
            ['Tap 「Bild zu Video」', 'Check the notice and the 「Ansicht」 buttons', 'Tap the close button at the top left',
             'Tap 「Text zu Bild」', 'Check the notice at the bottom of the page'],
      result='The notices say 「für die Dauer 1 Jahres」 and 「Laden Sie die herunter」; View reads the noun 「Ansicht」.',
      rzh='德文的雲端保存提示文法錯誤，「檢視」按鈕譯為名詞「Ansicht」。',
      expect='The notices read 「1 Jahr lang」 in full sentences and the button reads the verb 「Anzeigen」.',
      ezh='提示應改為文法正確的句子（「1 Jahr lang」），按鈕應為動詞「Anzeigen」。',
      rec=['Recent page notice (Image to Video, Text to Video, Cinematic Reel Creator): 「Aufgaben werden für die Dauer 1 Jahres in der Cloud gespeichert. Laden Sie die herunter, die im lokalen Speicher gespeichert werden sollen.」 → 「Aufgaben werden 1 Jahr lang in der Cloud gespeichert. Laden Sie alle Aufgaben herunter, die Sie im lokalen Speicher behalten möchten.」',
           'Text to Image page notice: 「Ihre Kreationen bleiben für die Dauer 1 Jahres in der Cloud. Laden Sie rechtzeitig herunter, was Ihnen gefällt.」 → 「Ihre Kreationen bleiben 1 Jahr lang in der Cloud. Laden Sie rechtzeitig herunter, was Ihnen gefällt.」',
           'Recent card button: 「Ansicht」 → 「Anzeigen」'],
      spec=(SL_V, 'Recent page notice 「Tasks are stored on the cloud for 1 Year. …」 and 「View」'), url=URL_V,
      frames=[('TC-053-i2v-recent', 'deu_i2v_notice_view', [(45, 325, 762, 449), (829, 753, 971, 791), (828, 1127, 968, 1163)]),
              ('TC-053-tti', 'deu_tti_notice', [(55, 2084, 1023, 2174)])],
      qa='TD-7 (APK read) seen on the three video Recent pages; the Text to Image page\'s own notice has the same 「für die Dauer 1 Jahres」 (TC-053-tti), one fix for both. TD-16: the Recent page\'s View is 「Ansicht」 (resource `ai_video_anime_view_button`). TD-6 DEU 「Reel Creator」 is not in this entry (may be an intended brand form; Translation doubts).'),
 dict(tag='ITA', name='Italian', code='it-IT', tc=['TC-047', 'TC-055'], tds=['TD-17', 'TD-23', 'TD-24'],
      title='ITA: 「Grafiche」 and the tool names need better Italian wording',
      short='Recent task: My Artwork 「Grafiche」 and tool names need better Italian wording',
      steps=lang_steps('Italian', 'it-IT', 'Magic AI', 'Grafiche') + ['Scroll down My Artwork', 'Check the tab title and the card rows'],
      result='My Artwork reads 「Grafiche」; tool names mix 「a」 / 「in」, capitals and gender (「Reel Cinematografiche」).',
      rzh='義大利文「我的作品」譯成「圖形」，工具名稱的介系詞、大小寫與詞性不一致。',
      expect='My Artwork reads 「Le mie creazioni」 and the tool names follow one pattern (list below).',
      ezh='「我的作品」應譯為「Le mie creazioni」，工具名稱應統一句型與大小寫（見建議）。',
      rec=['My Artwork tab: 「Grafiche」 → 「Le mie creazioni」',
           'Text to Image: 「Testo a immagine」 → 「Testo in immagine」',
           'Text to Video: 「Testo in Video」 → 「Testo in video」',
           'Image to Video: 「Immagine in Video」 → 「Immagine in video」',
           'Cinematic Reel Creator: 「Creatore di Reel Cinematografiche」 → 「Creatore di reel cinematografici」'],
      spec=(SL_V, 'My Artwork tab and the four card rows'), url=URL_V,
      frames=[('TC-055-myartwork-2', 'ita_myartwork', [(289, 184, 463, 229), (45, 397, 842, 452), (44, 831, 481, 900), (45, 1283, 459, 1335), (45, 1722, 379, 1771)])],
      qa='TD-17 (APK read) 「Grafiche」 seen on the My Artwork tab; TD-23 and TD-24 seen on the My Artwork rows and Recent titles in the MUI-DEU-PTB walk (TC-055). TD-22 ITA 「Magic AI」 stays a doubt (may be an intended brand form).'),
 dict(tag='RUS', name='Russian', code='ru-RU', tc=['TC-047', 'TC-056'], tds=['TD-5'],
      title='RUS: Text to Image reads 「Текст для изображения」',
      short='Recent task: Text to Image reads 「Текст для изображения」, not 「Текст в изображение」',
      steps=lang_steps('Russian', 'ru-RU', 'Волшебный ИИ', 'Мое творчество') + ['Scroll down My Artwork', 'Check the 「Текст для изображения」 row'],
      result='Text to Image reads 「Текст для изображения」 (text for an image), unlike 「Текст в видео」.',
      rzh='俄文「文字轉圖片」譯成「給圖片的文字」，與「Текст в видео」句型不一致。',
      expect='Text to Image reads 「Текст в изображение」, as 「Текст в видео」 does.',
      ezh='「文字轉圖片」應譯為「Текст в изображение」。',
      rec=['Text to Image (My Artwork row and every other place the name shows): 「Текст для изображения」 → 「Текст в изображение」'],
      spec=(SL_V, 'card row 「Text to Image」'), url=URL_V,
      frames=[('TC-056-myartwork-2', 'rus_tti_name', [(45, 1723, 626, 1779)])],
      qa='TD-5 (APK read: all four resources of the name), seen on the My Artwork row (TC-056-myartwork-2).'),
 dict(tag='NLD', name='Dutch', code='nl-NL', tc=['TC-047', 'TC-058'], tds=['TD-17', 'TD-25'],
      title='NLD: My Artwork and result page labels use English title case',
      short='Recent task: My Artwork and result page labels use English title case',
      steps=lang_steps('Dutch', 'nl-NL', 'AI Magie', 'Mijn Ontwerp') +
            ['Check the tab title, 「Meer Weergeven」 and the card rows', 'Tap 「Afbeelding naar video」',
             'Tap 「Weergeven」 on a finished task', 'Check the 「Volledige Bewerker」 button'],
      result='Labels use English title case: 「Mijn Ontwerp」, 「Meer Weergeven」, 「Tekst naar Afbeelding」, 「Volledige Bewerker」.',
      rzh='荷蘭文多個標籤沿用英文的每字大寫，荷蘭文只有首字大寫。',
      expect='Dutch sentence case, and 「Mijn creaties」 for My Artwork.',
      ezh='應只首字大寫；「我的作品」建議譯為「Mijn creaties」。',
      rec=['My Artwork tab: 「Mijn Ontwerp」 → 「Mijn creaties」',
           'See More: 「Meer Weergeven」 → 「Meer weergeven」',
           'Text to Image (My Artwork row, Recent page title): 「Tekst naar Afbeelding」 → 「Tekst naar afbeelding」',
           'Result page Full Editor: 「Volledige Bewerker」 → 「Volledige bewerker」'],
      spec=(SL_V, 'My Artwork tab, 「View more」, card row 「Text to Image」; 「View」 opens the result page, which this spec does not draw'), url=URL_V,
      frames=[('TC-058-myartwork', 'nld_myartwork', [(271, 187, 560, 237), (700, 393, 1000, 432), (44, 1702, 557, 1768)]),
              ('TC-058-i2v-result', 'nld_result_full_editor', [(76, 1680, 487, 1733)])],
      qa='TD-17 NLD: the APK pre-read flagged lower-case 「mijn ontwerp」; the walk shows 「Mijn Ontwerp」 (capitalised, a design word, not "my creations"), so the entry files the string the app shows. TD-25 seen on My Artwork and the result page (TC-058).'),
 dict(tag='THA', name='Thai', code='th-TH', tc=['TC-060'], tds=['TD-26', 'TD-27'],
      title='THA: the Pixverse V6 description is misspelt and the Image to Video name differs from its siblings',
      short='Recent task: Pixverse V6 description is misspelt and Image to Video name differs',
      steps=lang_steps('Thai', 'th-TH', 'เมจิก AI', 'งานศิลปะของฉัน') +
            ['Check the 「รูปภาพเป็นวิดีโอ」 row', 'Tap 「เมจิก AI」 at the top of the page', 'Tap the Image to Video card, the first in the list',
             'Tap the Try It Now button on the intro page', 'Tap the 「โมเดล」 row', 'Check the Pixverse V6 description'],
      result='Pixverse V6 reads 「ดุได…ตระกูลตา」 (misspelt); Image to Video is 「รูปภาพเป็นวิดีโอ」 unlike its siblings.',
      rzh='泰文介面中，Pixverse V6 說明有錯字（ดุได、ตระกูลตา），「圖片轉影片」名稱與其他工具句型不一致。',
      expect='The description is spelt correctly (「ตระการตา」) and Image to Video reads 「สร้างวิดีโอจากรูปภาพ」.',
      ezh='說明應修正錯字（ตระการตา），「圖片轉影片」應譯為「สร้างวิดีโอจากรูปภาพ」。',
      rec=['Model picker, Pixverse V6 description: 「การเคลื่อนไหวที่ดุไดสวยงามตระกูลตา เน้นความสอดคล้องของเนื้อหาและคุณภาพที่ต่อเนื่อง」 → 「การเคลื่อนไหวที่ไดนามิก ภาพสวยงามตระการตา เน้นความสอดคล้องของเนื้อหาและคุณภาพที่ต่อเนื่อง」',
           'Image to Video (My Artwork row, Recent page title): 「รูปภาพเป็นวิดีโอ」 → 「สร้างวิดีโอจากรูปภาพ」 (as 「สร้างภาพจากข้อความ」, 「สร้างวิดีโอจากข้อความ」)'],
      spec=(SL_V, 'card row 「Image to Video」; the model tag names the model as the Image to Video picker shows it, and this spec does not draw the picker'), url=URL_V,
      frames=[('TC-060-models', 'tha_pixverse_desc', [(222, 1100, 902, 1196)]),
              ('TC-060-myartwork', 'tha_i2v_name', [(44, 1271, 407, 1331)])],
      qa='TD-26 is another feature\'s string (Image to Video model picker, walk step 18) seen in the MUI-NLD-ESM walk (TC-060-models); TD-27 seen on the My Artwork rows and Recent title. TD-9 THA (error title) not shown, stays a doubt.'),
 dict(tag='HIN', name='Hindi', code='hi-IN', tc=['TC-047', 'TC-062'], tds=['TD-8'],
      title='HIN: the cloud notice uses 「चाहता हैं」 with आप',
      short='Recent task: Cloud notice reads 「चाहता हैं」, not 「चाहते हैं」',
      steps=lang_steps('Hindi', 'hi-IN', 'AI मैजिक', 'मेरा आर्टवर्क') + ['Tap 「इमेज टू वीडियो」', 'Check the notice under the title'],
      result='The notice says 「जो भी आप … रखना चाहता हैं」; with आप the verb is 「चाहते हैं」.',
      rzh='印地文介面中，雲端保存提示的動詞與主詞 आप 不一致（चाहता हैं 應為 चाहते हैं）。',
      expect='The notice reads 「जो भी आप स्थानीय स्टोरेज में रखना चाहते हैं, उन्हें डाउनलोड करें।」',
      ezh='提示應改為「चाहते हैं」。',
      rec=['Recent page notice (Image to Video, Text to Video, Cinematic Reel Creator): 「…जो भी आप स्थानीय स्टोरेज में रखना चाहता हैं, उन्हें डाउनलोड करें।」 → 「…जो भी आप स्थानीय स्टोरेज में रखना चाहते हैं, उन्हें डाउनलोड करें।」'],
      spec=(SL_V, 'Recent page notice 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」'), url=URL_V,
      frames=[('TC-062-i2v-recent', 'hin_notice', [(45, 310, 845, 412)])],
      qa='TD-8 (APK read), seen on the three video Recent pages in the MUI-NLD-ESM walk (TC-062). TD-11 (HIN Deselect All cut in the resource) not reachable, stays a doubt.'),
 dict(tag='ESM', name='Spanish (Mexico)', code='es-MX', tc=['TC-063'], tds=['TD-28'],
      title='ESM: the result page button reads 「Regenera」, not 「Regenerar」',
      short='Image to Video: Result page button reads 「Regenera」, not 「Regenerar」',
      steps=lang_steps('Spanish (Mexico)', 'es-MX', 'Magia con IA', 'Mis obras') +
            ['Tap 「Imagen a video」', 'Tap 「Ver」 on a finished task', 'Check the button in the 「Descripción」 box'],
      result='The Description box button reads 「Regenera」 (imperative) beside infinitives such as 「Guardar」.',
      rzh='西班牙文（墨西哥）介面中，結果頁「重新生成」按鈕為命令式「Regenera」，其他按鈕皆為原形動詞。',
      expect='The button reads 「Regenerar」, an infinitive like the other buttons.',
      ezh='按鈕應為「Regenerar」。',
      rec=['Image / Text to Video result page, Description button: 「Regenera」 → 「Regenerar」'],
      spec=(SL_V, 'the Recent card\'s 「View」, which opens the result page; this spec does not draw the Image to Video result page'), url=URL_V,
      frames=[('TC-063-i2v-result', 'esm_regenerate', [(796, 1858, 950, 1899)])],
      qa='TD-28, another feature\'s string (Image / Text to Video result page) seen in the MUI-NLD-ESM walk (TC-063-i2v-result and -t2v-result). TD-10 and TD-20 ESM stay doubts.'),
 dict(tag='ARA', name='Arabic', code='ar-SA', tc=['TC-064'], tds=['TD-29'],
      title='ARA: Image to Video 「صورة إلى فيديو」 is named unlike its sibling tools',
      short='Recent task: Image to Video name 「صورة إلى فيديو」 differs from its sibling tools',
      steps=lang_steps('Arabic', 'ar-SA', 'سحر AI', 'أعمالي الفنية') + ['Check the card rows'],
      result='Image to Video reads 「صورة إلى فيديو」; the text tools read 「تحويل النص إلى …」.',
      rzh='阿拉伯文介面中，「圖片轉影片」少了「تحويل」，與其他兩個工具名稱句型不一致。',
      expect='Image to Video reads 「تحويل الصورة إلى فيديو」, like the other tools.',
      ezh='「圖片轉影片」應譯為「تحويل الصورة إلى فيديو」。',
      rec=['Image to Video (My Artwork row, Recent page title): 「صورة إلى فيديو」 → 「تحويل الصورة إلى فيديو」'],
      spec=(SL_V, 'card rows 「Image to Video」, 「Text to Video」, 「Text to Image」'), url=URL_V,
      frames=[('TC-064-myartwork', 'ara_i2v_name', [(44, 1772, 348, 1830)])],
      qa='TD-29 seen on the My Artwork rows and Recent title in the MUI-ARA-HEB walk (TC-064). TD-20 ARA stays a doubt.'),
 dict(tag='VIT', name='Vietnamese', code='vi-VN', tc=['TC-047', 'TC-065'], tds=['TD-17', 'TD-30', 'TD-31'],
      title='VIT: My Artwork, the tool names, Home and Full Editor need better Vietnamese wording',
      short='Recent task: My Artwork, tool names, Home and Full Editor need better Vietnamese wording',
      steps=lang_steps('Vietnamese', 'vi-VN', 'AI Kỳ Diệu', 'Tác Phẩm Tôi') +
            ['Check the tab title, the card rows and the bottom bar', 'Scroll down My Artwork', 'Tap the Text to Video row',
             'Check the page title', 'Tap the close button at the top left', 'Tap 「Ảnh Thành Video」',
             'Tap 「Xem」 on a finished task', 'Check the 「Chế Độ Đầy Đủ」 button'],
      result='My Artwork reads 「Tác Phẩm Tôi」, tool names use an arrow, Home is 「Nhà」, Full Editor 「Chế Độ Đầy Đủ」.',
      rzh='越南文「我的作品」缺 của，工具名稱用箭頭，「首頁」譯成「房子」，「完整編輯器」譯成「完整模式」。',
      expect='Natural Vietnamese for each string, e.g. 「Tác Phẩm Của Tôi」 and 「Trang chủ」 (list below).',
      ezh='各字串應為自然的越南文（見建議）。',
      rec=['My Artwork tab: 「Tác Phẩm Tôi」 → 「Tác Phẩm Của Tôi」',
           'Image to Video (My Artwork row, Recent page title): 「Ảnh Thành Video」 → 「Ảnh thành video」',
           'Text to Image (My Artwork row): 「Văn Bản → Ảnh」 → 「Văn bản thành ảnh」',
           'Text to Video (My Artwork row, Recent page title): 「Văn Bản → Video」 → 「Văn bản thành video」',
           'Bottom bar Home: 「Nhà」 → 「Trang chủ」',
           'Result page Full Editor: 「Chế Độ Đầy Đủ」 → 「Trình chỉnh sửa đầy đủ」'],
      spec=(SL_V, 'My Artwork tab, card rows, bottom bar 「Home」; 「View」 opens the result page, which this spec does not draw'), url=URL_V,
      frames=[('TC-065-myartwork', 'vit_myartwork', [(317, 180, 595, 226), (44, 815, 446, 878), (41, 1707, 404, 1768), (73, 2204, 135, 2235)]),
              ('TC-065-t2v-recent', 'vit_t2v_title', [(140, 166, 570, 226)]),
              ('TC-065-i2v-result', 'vit_result_full_editor', [(121, 1675, 445, 1734)])],
      qa='TD-17 VIT (APK read) seen on the My Artwork tab; TD-30 and TD-31 seen in the MUI-ARA-HEB walk (TC-065: My Artwork, the Text to Video Recent title, the bottom bar and the result page; Home and Full Editor are other features\' strings). TD-12 VIT (Retry) not shown, stays a doubt.'),
 dict(tag='PLK', name='Polish', code='pl-PL', tc=['TC-047', 'TC-066'], tds=['TD-16', 'TD-32'],
      title='PLK: labels use English title case and View reads 「Widok」',
      short='Recent task: Labels use English title case and View reads 「Widok」',
      steps=lang_steps('Polish', 'pl-PL', 'Magia AI', 'Moje Prace') +
            ['Scroll down My Artwork', 'Check the tab title and the card rows', 'Tap 「Obraz na Wideo」', 'Check the page title and the 「Widok」 buttons',
             'Tap 「Widok」 on a finished task', 'Check the share row and the 「Pełny Edytor」 button'],
      result='Labels use English title case (「Moje Prace」, 「Tekst Na Obraz」…) and View reads the noun 「Widok」.',
      rzh='波蘭文多個標籤沿用英文的每字大寫，「檢視」按鈕譯為名詞「Widok」。',
      expect='Polish sentence case (「Moje prace」) and the verb 「Wyświetl」 on the View button.',
      ezh='應只首字大寫，「檢視」按鈕應為動詞「Wyświetl」。',
      rec=['My Artwork tab: 「Moje Prace」 → 「Moje prace」',
           'Text to Image (My Artwork row): 「Tekst Na Obraz」 → 「Tekst na obraz」',
           'Text to Video (My Artwork row, Recent page title): 「Tekst na Wideo」 → 「Tekst na wideo」',
           'Image to Video (My Artwork row, Recent page title): 「Obraz na Wideo」 → 「Obraz na wideo」',
           'Recent card button: 「Widok」 → 「Wyświetl」',
           'Result page share title: 「Udostępnij Wideo」 → 「Udostępnij wideo」',
           'Result page Full Editor: 「Pełny Edytor」 → 「Pełny edytor」'],
      spec=(SL_V, 'My Artwork tab, card rows, Recent page 「View」; 「View」 opens the result page, which this spec does not draw'), url=URL_V,
      frames=[('TC-066-myartwork-2', 'plk_myartwork', [(243, 188, 518, 236), (45, 840, 410, 885), (45, 1283, 400, 1328), (45, 1722, 403, 1771)]),
              ('TC-066-i2v-recent', 'plk_i2v_title_view', [(140, 166, 535, 226), (853, 756, 964, 790), (849, 1122, 971, 1165)]),
              ('TC-066-i2v-result', 'plk_result', [(41, 1283, 399, 1328), (146, 1680, 421, 1734)])],
      qa='TD-16 PLK (APK read) seen on the Recent cards; TD-32 seen on My Artwork, the Recent titles and the result page in the MUI-ARA-HEB walk (TC-066). TD-3 PLK 「Filmowe rolki」 is in the Cinematic Reel batch, not here.'),
 dict(tag='TRK', name='Turkish', code='tr-TR', tc=['TC-047', 'TC-067'], tds=['TD-2', 'TD-16'],
      title='TRK: Text to Video has two names and View reads 「Görünüm」',
      short='Recent task: Text to Video has two names and View reads 「Görünüm」',
      steps=lang_steps('Turkish', 'tr-TR', 'AI Büyüsü', 'Sanat eserlerim') +
            ['Check the 「Metinden Video Oluştur」 row', 'Tap 「Metinden Video Oluştur」', 'Check the page title and the 「Görünüm」 button'],
      result='Text to Video is 「Metinden Video Oluştur」 on My Artwork, 「Metinden Videoya」 on its page; View is 「Görünüm」.',
      rzh='土耳其文介面中，「文字轉影片」在我的作品與最近任務頁名稱不同；「檢視」按鈕譯為名詞「Görünüm」。',
      expect='One name, 「Metinden Videoya」, and the verb 「Görüntüle」 on the View button.',
      ezh='名稱應統一為「Metinden Videoya」，「檢視」按鈕應為動詞「Görüntüle」。',
      rec=['Text to Video (My Artwork row): 「Metinden Video Oluştur」 → 「Metinden Videoya」 (as the Recent page title and 「Resimden Videoya」)',
           'Recent card button: 「Görünüm」 → 「Görüntüle」'],
      spec=(SL_V, 'card row 「Text to Video」 and the Recent page title, Recent page 「View」'), url=URL_V,
      frames=[('TC-067-myartwork', 'trk_t2v_name', [(44, 1260, 596, 1327)]),
              ('TC-067-t2v-recent', 'trk_t2v_view', [(797, 714, 964, 749)])],
      qa='TD-2 (APK read) seen in the MUI-ARA-HEB walk: My Artwork row 「Metinden Video Oluştur」, the Recent title one tap later 「Metinden Videoya」 (TC-067). TD-16 TRK seen on the Recent cards. Not DRA262611P0320 (Cinematic Reel photo tips 「öneri」, another string).'),
 dict(tag='HEB', name='Hebrew', code='he-IL', tc=['TC-069'], tds=['TD-33'],
      title='HEB: Image to Video 「מתמונה לסרטון」 is named unlike its sibling tools',
      short='Recent task: Image to Video name 「מתמונה לסרטון」 differs from its sibling tools',
      steps=lang_steps('Hebrew', 'he-IL', 'קסם AI', 'היצירות שלי') + ['Scroll down My Artwork', 'Check the card rows'],
      result='Image to Video reads 「מתמונה לסרטון」 (from image); the text tools read 「טקסט ל…」 without 「מ」.',
      rzh='希伯來文介面中，「圖片轉影片」多了「מ」（從），與其他兩個工具名稱句型不一致。',
      expect='Image to Video reads 「תמונה לסרטון」, in the pattern of 「טקסט לסרטון」.',
      ezh='「圖片轉影片」應譯為「תמונה לסרטון」。',
      rec=['Image to Video (My Artwork row, Recent page title): 「מתמונה לסרטון」 → 「תמונה לסרטון」'],
      spec=(SL_V, 'card rows 「Image to Video」, 「Text to Video」, 「Text to Image」'), url=URL_V,
      frames=[('TC-069-myartwork-2', 'heb_i2v_name', [(48, 1712, 470, 1778)])],
      qa='TD-33 seen on the My Artwork rows and Recent title in the MUI-ARA-HEB walk (TC-069).'),
 dict(tag='SVE', name='Swedish', code='sv-SE', tc=['TC-070'], tds=['TD-34', 'TD-35'],
      title='SVE: Cinematic Reel Creator has two names and a model description starts lower case',
      short='Recent task: Cinematic Reel Creator has two names and a model description starts in lower case'.replace('starts in lower case','is lower case'),
      steps=['Launch the APP', "Set PowerDirector's app language to Swedish (sv-SE) in Android's per-app language settings",
             'Tap 「Ai-magi」 on the bottom bar', 'Check the 「Cinematic Reel-skapare」 card', 'Tap 「Min konst」', 'Check the 「Filmiska reels」 row',
             'Tap 「Ai-magi」 at the top of the page', 'Tap 「Bild till video」', 'Tap 「Prova nu」', 'Tap the 「Modell」 row', 'Check the Wan 3.0 description'],
      result='The tool is 「Cinematic Reel-skapare」 on AI Magic, 「Filmiska reels」 on My Artwork; 「filmiska videor」 starts small.',
      rzh='瑞典文的 Cinematic Reel Creator 在兩處名稱不同，Wan 3.0 說明開頭小寫。',
      expect='One Swedish name, 「Filmisk reel-skapare」, and 「Filmiska videor」 with a capital.',
      ezh='名稱應統一為「Filmisk reel-skapare」，模型說明應大寫開頭。',
      rec=['Cinematic Reel Creator, AI Magic card: 「Cinematic Reel-skapare」 → 「Filmisk reel-skapare」',
           'Cinematic Reel Creator, My Artwork row and Recent page title: 「Filmiska reels」 → 「Filmisk reel-skapare」',
           'Model picker, Wan 3.0 description: 「filmiska videor med stark karaktärskonsekvens och livstrogna ansikten」 → 「Filmiska videor med stark karaktärskonsekvens och livstrogna ansikten」'],
      spec=(SL_V, 'AI Magic tab and card row 「Cinematic Reel Creator」; the model tag names the model as the Image to Video picker shows it, and this spec does not draw the picker'), url=URL_V,
      frames=[('do-fail-20261130-110746', 'sve_aimagic_card', [(58, 1510, 449, 1556)]),
              ('TC-070-myartwork', 'sve_crc_name', [(45, 1269, 372, 1314)]),
              ('TC-070-models', 'sve_wan_desc', [(219, 1349, 999, 1429)])],
      qa='TD-34 SVE: the AI Magic card 「Cinematic Reel-skapare」 is on the walk\'s AI Magic screen (do-fail-20261130-110746, a recipe retry frame of the MUI-SVE-UKR walk, before TC-070), My Artwork and the Recent title read 「Filmiska reels」 (TC-070). TD-35 is another feature\'s string (model picker, step 18). TD-6 SVE is the same name\'s missing "creator"; it is covered by this entry\'s one-name proposal.'),
 dict(tag='DAN', name='Danish', code='da-DK', tc=['TC-071'], tds=['TD-36', 'TD-37'],
      title='DAN: 「Billede til Video」 is capitalised and Regenerate reads 「Gendan」',
      short='Recent task: 「Billede til Video」 is capitalised and Regenerate reads 「Gendan」',
      steps=lang_steps('Danish', 'da-DK', 'AI Magi', 'Mit kunstværk') +
            ['Check the 「Billede til Video」 row', 'Tap 「Billede til Video」', 'Tap 「Vis」 on a finished task', 'Check the button in the 「Beskrivelse」 box'],
      result='Image to Video reads 「Billede til Video」 (capital V) and Regenerate reads 「Gendan」 (restore).',
      rzh='丹麥文介面中，「Billede til Video」的 Video 大寫，「重新生成」譯為「Gendan」（還原）。',
      expect='「Billede til video」, as 「Tekst til billede」, and 「Generér igen」 on the button.',
      ezh='應為「Billede til video」，按鈕應譯為「Generér igen」。',
      rec=['Image to Video (My Artwork row, Recent page title): 「Billede til Video」 → 「Billede til video」',
           'Image / Text to Video result page, Description button: 「Gendan」 → 「Generér igen」'],
      spec=(SL_V, 'card row 「Image to Video」; 「View」 opens the result page, which this spec does not draw'), url=URL_V,
      frames=[('TC-071-myartwork', 'dan_i2v_name', [(45, 830, 410, 876)]),
              ('TC-071-i2v-result', 'dan_regenerate', [(811, 1855, 936, 1896)])],
      qa='TD-36 and TD-37 seen in the MUI-SVE-UKR walk (TC-071). TD-37 is another feature\'s string (result page). TD-34 DAN is not in this entry: the AI Magic card 「Cinematic Reel-skaber」 was not captured in Danish.'),
 dict(tag='UKR', name='Ukrainian', code='uk-UA', tc=['TC-073'], tds=['TD-38'],
      title='UKR: the result page share row reads 「Фейсбук」, not 「Facebook」',
      short='Image to Video: Result page share row reads 「Фейсбук」, not 「Facebook」',
      steps=lang_steps('Ukrainian', 'uk-UA', 'AI Магія', 'Моя робота') +
            ['Tap 「Зображення у відео」', 'Tap 「Перегляд」 on a finished task', 'Check the share row'],
      result='The share row reads 「Фейсбук」 in Cyrillic beside 「YouTube」 in Latin letters.',
      rzh='烏克蘭文介面中，結果頁分享列的 Facebook 被音譯為「Фейсбук」，YouTube 則保留原文。',
      expect='The brand reads 「Facebook」, as 「YouTube」 does.',
      ezh='品牌名稱應保留原文「Facebook」。',
      rec=['Image / Text to Video result page, share row: 「Фейсбук」 → 「Facebook」'],
      spec=(SL_V, 'the Recent card\'s 「View」 opens the result page; the board\'s result page draws the share brands in Latin letters (「Youtube」, 「TikTok」, 「Instagram」)'), url=URL_V,
      frames=[('TC-073-i2v-result', 'ukr_facebook', [(212, 1520, 348, 1562)])],
      qa='TD-38, another feature\'s string (result page), seen in the MUI-SVE-UKR walk (TC-073-i2v-result and -t2v-result). TD-34 UKR is not in this entry: the AI Magic card 「Творець кінематографічних роликів」 was not captured in Ukrainian.'),
]

head = open(os.path.join(here, 'head.md'), encoding='utf-8').read().rstrip() + '\n\n'
parts, boxes = [], {}
for i, e in enumerate(E):
    n, iss = i + 1, f'ISS-RTM-{13 + i}'
    folder = os.path.join(imgdir, f'{n:02d}_{iss}')
    os.makedirs(folder, exist_ok=True)
    names = []
    for src, suf, bx in e['frames']:
        fn = f'16.9.0_rtm{13 + i}_{suf}.jpg'
        dst = os.path.join(folder, fn)
        if not os.path.exists(dst):
            subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '85', os.path.join(shots, src + '.png'), '--out', dst],
                           check=True, capture_output=True)
        names.append(fn)
        boxes[fn] = [[round(max(0, x0 - PAD) / W, 4), round(max(0, y0 - PAD) / H, 4), round(min(W, x1 + PAD) / W, 4), round(min(H, y1 + PAD) / H, 4)]
                     for x0, y0, x1, y1 in bx]
    steps = '\n'.join(f'{k + 1}. {s}' for k, s in enumerate(e['steps']))
    cites = ' '.join('{' + f + '}' for f in names)
    sl, what = e['spec']
    parts.append(f"""## {n}. {iss} — {e['title']}  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** {', '.join(e['tc'])}  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** {', '.join(e['tds'])}. {e['qa']} Frames from `runs/2026-11-30-mui/screenshots/` ({', '.join(s for s, _, _ in e['frames'])}), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][{e['tag']}] {e['short']}
```

**Description:**

```
Repro Steps:
{steps}

Result:
{e['result']}
摘要：{e['rzh']}
{cites}

Expect Result:
{e['expect']}
摘要：{e['ezh']}

[AI Recommendation]
{chr(10).join(e['rec'])}

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — {e['tag']}
Spec Link: {sl} ({what}) -
{e['url']}
<Claude Reviewed>
```

**Images:** `{NAME}_images/{n:02d}_{iss}/`

---
""")

# Translation doubts left for the user: the not-filed ones, as the run wrote them, plus the dropped strings
tds = {l.split('|')[1].strip(): l.rstrip('\n') for l in open(os.path.join(run, 'mui-doubts.md'), encoding='utf-8') if l.startswith('| TD-')}
keep = ['TD-1', 'TD-3', 'TD-6', 'TD-9', 'TD-10', 'TD-11', 'TD-12', 'TD-13', 'TD-14', 'TD-15', 'TD-18', 'TD-19', 'TD-20', 'TD-22']
rows = [tds[k] for k in keep]
rows.insert(keep.index('TD-22') + 1,
            '| TD-34 | DAN, NOR, UKR | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | '
            'DAN Cinematic Reel-skaber / Filmiske reels; NOR Cinematic Reel-skaper / Filmatiske reels; UKR Творець кінематографічних роликів / Кінематографічні рилси | '
            'Not filed: the AI Magic card was not captured in these languages (only SVE\'s, filed in ISS-RTM-28); a walk that photographs the AI Magic page would show it. '
            'The My Artwork half alone is TD-6. | DAN Filmisk reel-skaber, NOR Filmatisk reel-skaper, UKR Творець кінематографічних рилсів, in both places |')
why = {
 'TD-1': 'not filed: no screenshot of this run shows the second form (the Image to Video intro page / launcher shortcut) in CHT, CHS, JPN or KOR; the walk noted CHT 圖片轉影片 on the intro page but did not capture it',
 'TD-19': 'not filed: the AI Magic card 「AI電影感運鏡」 was not captured in CHT (My Artwork and the Recent title show 「AI 電影感運鏡」)',
 'TD-3': 'handled in the Cinematic Reel batch', 'TD-6': 'may be an intended brand / short form', 'TD-20': 'may be an intended brand / short form',
 'TD-22': 'may be an intended brand / short form'}
for k in ['TD-9', 'TD-10', 'TD-11', 'TD-12', 'TD-13', 'TD-14', 'TD-15', 'TD-18']:
    why[k] = 'not shown on any walk of this run (pre-read only)'
s = ['## Translation doubts', '',
     f'{len(rows)} doubts left for your call (File or Fine as is). The other doubts are drafted above, one PC-Doc entry per language '
     '(mui.md §4 *Better translations are filed*, user 2026-11-30). Why each stays here: ' +
     '; '.join(f'{k} {why[k]}' for k in keep[:1] + ['TD-19', 'TD-3', 'TD-6', 'TD-20', 'TD-22']) +
     '; TD-9 – TD-15 and TD-18 not shown on any walk (pre-reads; the Note of a filed one would name the screen that shows it); '
     'TD-34 DAN, NOR, UKR: see its row.', '',
     '| ID | Language | Screen | English | App shows | Why it seems off | Better wording |',
     '|---|---|---|---|---|---|---|'] + rows + ['']
where = {}
for i, e in enumerate(E):
    for t in e['tds']:
        where.setdefault(t, []).append(f"{i + 1}. ISS-RTM-{13 + i} ({e['tag']})")
r = ['## Reconciliation against the run', '', 'Every translation doubt of `runs/2026-11-30-mui/mui-doubts.md` (TD-1 – TD-38).', '',
     '| Doubt | Where it went |', '|---|---|']
for k in sorted(tds, key=lambda t: int(t[3:])):
    w = list(where.get(k, []))
    if k == 'TD-34': w.append('DAN, NOR, UKR: Translation doubts (AI Magic card not captured)')
    if k in why: w.append('Translation doubts — ' + why[k])
    if k == 'TD-16': w.append('(DEU, PLK, TRK all filed)')
    if k == 'TD-17': w.append('(ESP, ITA, VIT, NLD, JPN all filed)')
    r.append(f"| {k} | {'; '.join(w) or '—'} |")
r += ['', '### Owner split', '', '| Owner | Entries |', '|---|---|', f'| PC-Doc | 1 – {len(E)} (ISS-RTM-13 – ISS-RTM-{12 + len(E)}) |', '',
      '### Filing order', '', 'On TR261125-0064 (16.9.0.2611251), after your decisions, in the order above (product.json language order).', '']
open(out, 'w', encoding='utf-8').write(head + ''.join(parts) + '\n'.join(s) + '\n' + '\n'.join(r))
json.dump(boxes, open(os.path.join(batch, 'boxes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(out, len(E), 'entries,', len(boxes), 'frames')

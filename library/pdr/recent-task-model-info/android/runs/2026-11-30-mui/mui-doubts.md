# Translation doubts — Recent Task Model Info Android, MUI run 2026-11-30 (build 16.9.0.2611251, from the APK)

For the eBug review: each doubt is filed or judged fine as is by the user (references/mui.md §4). No translation
sheet (REQ-002). Read by TC-047 from `mui/mui-strings.json` (the table's quoted strings) and `mui-short/mui-strings.json`
(the shorter Recent page labels, resources found by English text; which of the duplicates the Recent page really uses is
confirmed on the phone walks). TD-1 – TD-9 are the feature's own strings; TD-10 onward are short labels or My Artwork
strings, kept here as pre-reads: each stays a doubt only if the phone walk shows that text on the feature's screens.

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-1 | CHT, CHS, JPN, KOR | Image to Video name: card / page title (`menu_image_to_video`) vs launcher shortcut (`shortcut_demo_image_to_video`) | Image to Video | CHT 圖片生成影片 / 圖片轉影片; CHS 图像生成视频 / 图片转视频; JPN 画像から動画生成 / 写真を動画に; KOR 이미지를 비디오로 / 이미지-비디오 변환 | One feature name, two translations in each of these languages (TC-047 line 5). FRA differs only in case (Image en vidéo / Image en Vidéo). | The menu wording in both: 圖片生成影片, 图像生成视频, 画像から動画生成, 이미지를 비디오로 (FRA: Image en vidéo) |
| TD-2 | TRK | Text to Video name: page title (`text_to_video_title`) vs card and shortcut | Text to Video | Metinden Video Oluştur / Metinden Videoya | The page title says "Create video from text", the card and shortcut "Text to video": two names for one feature. | Metinden Videoya in both |
| TD-3 | PLK | Cinematic Reel Creator name: menu card (`menu_cine_story`) vs page title (`main_title_page_4`) | Cinematic Reel Creator | Filmowe rolki / Kreator filmowych rolek | Two names for one feature; the card drops "Creator". | Kreator filmowych rolek in both |
| TD-4 | KOR | Text to Video vs Image to Video names | Text to Video / Image to Video | 텍스트-영상 변환 / 이미지를 비디오로 | "Video" is 영상 in one name and 비디오 in the other, and the two names use different patterns, so the sibling tools on My Artwork read inconsistently. | 텍스트를 비디오로 (matching 텍스트를 이미지로, 이미지를 비디오로) |
| TD-5 | RUS | Text to Image name (all four resources) | Text to Image | Текст для изображения | Means "text for an image", not "text to image"; the sibling names say Текст в видео / Изображение в видео. | Текст в изображение |
| TD-6 | DEU, SVE, DAN, NOR, UKR | Cinematic Reel Creator name | Cinematic Reel Creator | DEU Reel Creator; SVE Filmiska reels; DAN Filmiske reels; NOR Filmatiske reels; UKR Кінематографічні рилси | DEU keeps the English words and drops "Cinematic"; the Nordic and Ukrainian names say "cinematic reels" (the output), not the tool that creates them. May be an intended short brand form. | DEU Cinematic-Reel-Ersteller (or keep the English brand in full); SVE Filmisk reelskapare; DAN Filmisk reelskaber; NOR Filmatisk reelskaper; UKR Створення кінематографічних рилсів |
| TD-7 | DEU | Cloud notice (I2V and Text to Image Recent pages) | Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage. | Aufgaben werden für die Dauer 1 Jahres in der Cloud gespeichert. Laden Sie die herunter, die im lokalen Speicher gespeichert werden sollen. | 「für die Dauer 1 Jahres」 is ungrammatical (needs 「eines Jahres」) and stiff; 「Laden Sie die herunter」 has no noun. | Aufgaben werden 1 Jahr lang in der Cloud gespeichert. Laden Sie alle Aufgaben herunter, die Sie im lokalen Speicher behalten möchten. |
| TD-8 | HIN | Cloud notice | …Please download any you want to keep in local storage. | जो भी आप स्थानीय स्टोरेज में रखना चाहता हैं, उन्हें डाउनलोड करें। | Grammar: with आप the verb is चाहते हैं, not चाहता हैं. | जो भी आप स्थानीय स्टोरेज में रखना चाहते हैं, उन्हें डाउनलोड करें। |
| TD-9 | THA, ESM | Error title (`error_dialog_title_error_occurred`, Image to Video) | An Error Has Occurred | THA เกิดข้อผิดพลาดหนึ่งขึ้น; ESM Ocurrió un error. | THA renders "an" literally (หนึ่ง, "one error"), unnatural; ESM ends a title with a full stop, which no other language does. | THA เกิดข้อผิดพลาด; ESM Ocurrió un error |
| TD-10 | ESM | Cloud notice (I2V / Text to Image) vs My Artwork notice (`ai_video_anime_recent_task_message`) | Tasks are stored on the cloud for 1 Year… | Descargue aquellas que desee… (usted, same text as ESP) / Descarga las que quieras… (tú) | Two forms of address for the same notice in Mexican Spanish; the usted text is the Spain string copied. | Las tareas se almacenan en la nube durante 1 año. Descarga las que quieras conservar en el almacenamiento local. |
| TD-11 | HIN | Deselect All (`tti_history_deselect_all`, `project_item_deselect_all`) — short label, confirm on phone | Deselect All | सभी का चयन रद्द क | The resource text itself is cut off mid-word (करें lost its ending): a broken string, not a layout truncation. If the walk shows it, it is a Translation fail (PC-Doc), not only a doubt. | सभी का चयन रद्द करें |
| TD-12 | VIT | Retry (`Retry`, `more_retry`) — short label | Retry | Thử | Means "Try"; "again" (lại) is missing. | Thử lại |
| TD-13 | RUS | Manage (`btn_manage`, `manage`) — short label | Manage | Управляйте | Plural imperative ("you all manage!"), unusual on a button. | Управлять |
| TD-14 | ESP, RUS | Deselect All (`tti_history_deselect_all`) — short label | Deselect All | ESP Quitar todo; RUS Отменить все | Read as "remove all" / "cancel all", easy to mistake for deleting next to Delete. ESP's other resource says Anular selección de todo. | ESP Deseleccionar todo; RUS Снять выделение со всех |
| TD-15 | PTB | Retry — short label | Retry | Repetir | "Repeat"; Brazilian apps say Tentar novamente. | Tentar novamente |
| TD-16 | DEU, PLK, TRK | View (`ai_video_anime_view_button`) — short label, only if the Recent page uses this resource | View | Ansicht; Widok; Görünüm | A noun ("a view") on an action button. | Anzeigen; Wyświetl; Görüntüle |
| TD-17 | ESP, ITA, VIT, NLD, JPN | My Artwork title (`ai_video_anime_recent_task`) — confirm on phone | My Artwork | ESP Mi dibujo artístico; ITA Grafiche; VIT Tác Phẩm Tôi; NLD mijn ontwerp; JPN マイ 作品集 | ESP "my artistic drawing"; ITA "graphics" (no "my"); VIT ungrammatical (missing của); NLD lower-case title; JPN stray space. | ESP Mis creaciones; ITA Le mie creazioni; VIT Tác Phẩm Của Tôi; NLD Mijn creaties; JPN マイ作品集 |
| TD-18 | SVE | I2V Recent empty state (`image_to_video_recent_empty_desc`) — confirm on phone | No videos yet. Choose a template to create! | Inga videor ännu. välj en mall för att skapa en! | Lower-case 「välj」 after a full stop. | Inga videor ännu. Välj en mall för att skapa en! |

Seen on the phone, MUI-CHT-KOR (TC-048 – TC-052, SM-A5360, 2611251): TD-1 CHT confirmed (AI Magic card and Recent
titles 圖片生成影片, the Image to Video intro page 圖片轉影片); TD-4 KOR confirmed (My Artwork rows 텍스트-영상 변환 /
이미지를 비디오로); TD-17 ESP 「Mi dibujo artístico」 and JPN 「マイ 作品集」 confirmed on the My Artwork tab. The Recent
pages show no Select All / Deselect All (KF-004), so TD-11 / TD-14 are not shown on these screens. New:

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-19 | CHT | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | AI電影感運鏡 (AI Magic card) / AI 電影感運鏡 (`menu_cine_story`, `main_title_page_4`) | One name written two ways (space after AI or not) on neighbouring screens; CHS and JPN keep the space everywhere. Low impact. | AI 電影感運鏡 on the card too |
| TD-20 | ESP | My Artwork row, Recent page title (`menu_cine_story`, `main_title_page_4`) | Cinematic Reel Creator | Creador de Reels | Drops "Cinematic", so the name says only "Reel creator" (as TD-6 for DEU). May be an intended short form. | Creador de reels cinematográficos |
| TD-21 | ESP | Recent page titles vs result page | Image to Video / Text to Video / Share Video | Imagen a video, Texto a video / Compartir vídeo | Spain Spanish writes vídeo; the feature names use the Latin-American video while the result page next to them says vídeo. | Imagen a vídeo, Texto a vídeo (or vídeo → video throughout ESM only) |

Seen on the phone, MUI-DEU-PTB (TC-053 – TC-057, SM-A5360, 2611251): TD-6 DEU confirmed (My Artwork row and Recent
title 「Reel Creator」); TD-7 confirmed on the three video Recent pages, and the Text to Image page's own notice has the
same 「für die Dauer 1 Jahres」 (「Ihre Kreationen bleiben für die Dauer 1 Jahres in der Cloud. Laden Sie rechtzeitig
herunter, was Ihnen gefällt.」): one fix for both; TD-16 DEU confirmed (the Recent page's View is 「Ansicht」, so it uses
`ai_video_anime_view_button`); TD-17 ITA 「Grafiche」 confirmed on the My Artwork tab; TD-5 RUS 「Текст для изображения」
confirmed (My Artwork row). TD-1 FRA: only 「Image en vidéo」 shows on the walk. TD-13 / TD-14 / TD-15 not shown (no
Manage, Deselect All or Retry on these screens: Select is 「Выберите」 in RUS, failed cards not reached). TD-20 also
applies to FRA 「Créateur de Reels」, RUS 「Создатель рилсов」 and PTB 「Criador de Reels」 (ITA keeps
「Cinematografiche」). New:

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-22 | FRA, ITA | My Artwork tab bar and bottom tab (AI Magic) | AI Magic | FRA Magique IA; ITA Magic AI | FRA uses the adjective (「magical AI」) where the noun is meant; ITA keeps English words in English order, unlike every other Italian label on the screen (PTB says Magia IA). May be an intended brand form. | FRA Magie IA; ITA Magia IA |
| TD-23 | ITA | My Artwork rows, Recent titles | Text to Image / Text to Video / Image to Video | Testo a immagine / Testo in Video / Immagine in Video | One family of tool names with two prepositions (a / in) and two capitalisations (immagine / Video). | Testo in immagine, Testo in video, Immagine in video |
| TD-24 | ITA | My Artwork row, Recent page title | Cinematic Reel Creator | Creatore di Reel Cinematografiche | 「Reel」 is used as a masculine noun in Italian; the feminine plural adjective does not agree with it. | Creatore di reel cinematografici |

Seen on the phone, MUI-NLD-ESM (TC-058 – TC-063, SM-A5360, 2611251): TD-8 HIN confirmed on the three video Recent
pages (「रखना चाहता हैं」). TD-11 HIN not shown: neither the video Recent pages (KF-004) nor the Text to Image page's own
selection mode (「चुनें」 → 「1 छवि चयनित」, 「रद्द करें」) has Select All / Deselect All, so the cut resource is not
reachable on this walk and stays a doubt. TD-17 NLD: the My Artwork tab reads 「Mijn Ontwerp」 (capitalised); the
lower-case resource was not seen. TD-10 ESM: the Recent pages show the tú notice; the usted copy is not on these
screens. TD-20 also applies to ESM 「Creador de reels」. TD-9 not shown (no error). IND and MAY: no doubt. New:

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-25 | NLD | My Artwork, Recent titles, result page | See More / Text to Image / Image to Video / Text to Video / Full Editor | Meer Weergeven / Tekst naar Afbeelding / Afbeelding naar video / Tekst naar video / Volledige Bewerker | English title case carried into Dutch, and unevenly: one tool name capitalises its second noun, the other two do not. Dutch writes only the first word capitalised. | Meer weergeven / Tekst naar afbeelding / Afbeelding naar video / Tekst naar video / Volledige bewerker |
| TD-26 | THA | Image to Video model picker, Pixverse V6 description (other feature's string, seen on step 18) | Dynamic motion with rich visuals… | การเคลื่อนไหวที่ดุไดสวยงามตระกูลตา … | Two misspellings: 「ดุได」 (not a word; ดุดัน?) and 「ตระกูลตา」 (should be ตระการตา, "dazzling"); the sentence reads garbled. | การเคลื่อนไหวที่ไดนามิก ภาพสวยงามตระการตา เน้นความสอดคล้องของเนื้อหาและคุณภาพที่ต่อเนื่อง |
| TD-27 | THA | My Artwork rows, Recent titles | Image to Video / Text to Image / Text to Video | รูปภาพเป็นวิดีโอ / สร้างภาพจากข้อความ / สร้างวิดีโอจากข้อความ | One family of tool names in two patterns ("image as video" vs "create … from text"). Low impact. | สร้างวิดีโอจากรูปภาพ (to match the other two) |
| TD-28 | ESM | Image / Text to Video result page, Description button | Regenerate | Regenera | Imperative tú form on a button, next to infinitive buttons (Guardar, Compartir video, Editor completo). | Regenerar |

Seen on the phone, MUI-ARA-HEB (TC-064 – TC-069, SM-A5360, 2611251): TD-2 TRK confirmed (My Artwork row 「Metinden Video
Oluştur」, the Recent page title one tap later 「Metinden Videoya」). TD-3 PLK: the My Artwork row and the
Recent page title all read 「Filmowe rolki」; the tool's own page title 「Kreator filmowych rolek」 is not on this walk.
TD-16 PLK 「Widok」 and TRK 「Görünüm」 confirmed on the Recent cards. TD-17 VIT confirmed (tab 「Tác Phẩm Tôi」). TD-12 VIT
(Retry) not shown: no failed card. TD-20 also applies to ARA 「منشئ الريلز」 ("reels creator", no "cinematic"). FAR: no
doubt. New:

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-29 | ARA | My Artwork rows, Recent titles | Text to Image / Text to Video / Image to Video | تحويل النص إلى صورة / تحويل النص إلى فيديو / صورة إلى فيديو | One family of tool names in two patterns: the text tools say "converting text to …", Image to Video drops 「تحويل」. Low impact. | تحويل الصورة إلى فيديو (to match the other two), or drop 「تحويل」 from all three |
| TD-30 | VIT | My Artwork rows, Recent titles | Image to Video / Text to Image / Text to Video | Ảnh Thành Video / Văn Bản → Ảnh / Văn Bản → Video | One family in two patterns: an arrow symbol in the two text tools, the word 「Thành」 in Image to Video; an arrow in a product name reads as a placeholder. | Ảnh thành video / Văn bản thành ảnh / Văn bản thành video |
| TD-31 | VIT | Bottom tab bar, result page (other features' strings, seen on the walk) | Home / Full Editor | Nhà / Chế Độ Đầy Đủ | 「Nhà」 is "house", not an app's home screen (Trang chủ); 「Chế Độ Đầy Đủ」 is "full mode", not the full editor. | Trang chủ / Trình chỉnh sửa đầy đủ |
| TD-32 | PLK | My Artwork, Recent titles, result page | Text to Image / Text to Video / Image to Video / My Artwork / Share Video / Full Editor | Tekst Na Obraz / Tekst na Wideo / Obraz na Wideo / Moje Prace / Udostępnij Wideo / Pełny Edytor | English title case carried into Polish, and unevenly (「Na」 capitalised in one tool name only). Polish capitalises only the first word. | Tekst na obraz / Tekst na wideo / Obraz na wideo / Moje prace / Udostępnij wideo / Pełny edytor |
| TD-33 | HEB | My Artwork rows, Recent titles | Image to Video / Text to Video / Text to Image | מתמונה לסרטון / טקסט לסרטון / טקסט לתמונה | Image to Video says "from image to video" (מ־), the two text tools have no "from". Low impact. | תמונה לסרטון (or מטקסט… in all three) |

Seen on the phone, MUI-SVE-UKR (TC-070 – TC-073, SM-A5360, 2611251): TD-6 confirmed in SVE 「Filmiska reels」, DAN
「Filmiske reels」, NOR 「Filmatiske reels」 and UKR 「Кінематографічні рилси」 (My Artwork row and Recent page title).
TD-18 SVE not shown (no empty state on this account). New:

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-34 | SVE, DAN, NOR, UKR | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | SVE Cinematic Reel-skapare / Filmiska reels; DAN Cinematic Reel-skaber / Filmiske reels; NOR Cinematic Reel-skaper / Filmatiske reels; UKR Творець кінематографічних роликів / Кінематографічні рилси | Two names for one tool one tap apart: the AI Magic card keeps "Cinematic Reel" in English (Nordic) or says "creator of cinematic clips" (UKR), My Artwork and the Recent page say "cinematic reels" without "creator" (TD-6). | One name in both places, e.g. SVE Filmisk reel-skapare, DAN Filmisk reel-skaber, NOR Filmatisk reel-skaper, UKR Творець кінематографічних рилсів |
| TD-35 | SVE | Image to Video model picker, Wan 3.0 description (other feature's string, step 18) | Cinematic videos with strong character consistency… | filmiska videor med stark karaktärskonsekvens och livstrogna ansikten | Starts lower case; every other description in the list starts with a capital. | Filmiska videor med … |
| TD-36 | DAN | My Artwork row and Recent page title vs AI Magic card (Image to Video) | Image to Video | Billede til Video / Billede til video | English title case on one copy only; Danish writes video lower case, as the AI Magic card and 「Tekst til video」 do. | Billede til video |
| TD-37 | DAN | Image / Text to Video result page, Description button (other feature's string) | Regenerate | Gendan | 「Gendan」 means "restore", not "generate again"; SVE says Generera igen, NOR Generer på nytt. | Generér igen |
| TD-38 | UKR | Image / Text to Video result page, share row (other feature's string) | Facebook | Фейсбук | A brand name transliterated, next to 「YouTube」 left in Latin letters. | Facebook |

# Recent Task Model Info (Android) — eBug drafts, MUI run (table v3), PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 run `library/pdr/recent-task-model-info/android/runs/2026-11-30-mui/` — MUI phase of draft `drafts/20261126-111212` (approved v3, TC-047 – TC-073), 2026-11-30 09:38 → 11:17 (UTC+8): TC-047 from the APK of 16.9.0 (2611251), TC-048 – TC-073 walked on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, build 16.9.0 (2611251), TR261125-0064, Stage server, account cltqauiap2 (Free), one language per walk set as PowerDirector's per-app language. Tally: 24 Pass, 3 Fail (`question`: TC-064 ARA, TC-068 FAR, TC-069 HEB). Credits 29068 → 28942 (the walk's five tasks, made once).

**Status:** nothing filed, uploaded or commented.

Rules: spec-agent-v2 `ebugs.md` step 1, `references/mui.md` §4 and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and an image on every entry, no video). None is failure-related (no failed generation, error, charge or refund; the sliced logs hold no failure line of this feature and no crash), so no log excerpt is attached. There is no translation sheet (`mui.json` sheet null, REQ-002): translations were judged by the run and the doubtful ones are listed below for your call, not drafted.

**What is drafted:** 3 entries — 1 PM (UX: the right-to-left layout, the three Fail (question) rows), 2 RD (MUI truncation, PLK and UKR, on the Image / Text to Video result page). 38 translation doubts wait for your call.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD, PM or PC-Doc.

---

## 1. ISS-RTM-10 — PM decision: the Recent task pages keep the left-to-right layout in Arabic, Persian and Hebrew  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-064, TC-068, TC-069  ·  **Reproduce:** 3/3  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** Each MUI row's Expected 8 says the thumbnail, tag and button mirror in a right-to-left language; R-081 (REQ-002) says only that ARA, FAR and HEB "run from the right". On 2611251 text runs right to left inside every label and titles and the notice align right, but nothing is mirrored: close X left, thumbnail left, 「View」 right, tab bars and the model picker in English order (O-10). Nothing is cut. The same on AIGC Watermark (O-8, doubt TD-14) and Video Enhance (TD-W9); neither was filed. History on Android: in 16.5.5 the team filed "X is mirrored" bugs ([HEB] Menu DRA262607-0121, [HEB/ARA/FAR] Cinematic Reel Creator DRA262607-0113 …, Closed) and RD set the labels left ("New request"); DRA262610P0316 (AI Mini Drama, 16.8.0) was resolved with "full RTL mirroring is not changed", label left-aligned "following the same pattern as earlier Arabic layout fixes". So the app's practice is no mirroring, but no PM ruling says so and these pages right-align their titles, unlike those fixes. The Proposal follows that practice; if PM confirms it, the three rows' Expected 8 changes at the next draft and they pass. You may prefer to cite those tickets instead of filing.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UX] Recent task: Layout is not mirrored in Arabic, Persian and Hebrew — PM to decide
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Arabic (ar-SA) in Android's per-app language settings
3. Tap 「سحر AI」 on the bottom bar
4. Tap 「أعمالي الفنية」
5. Tap 「صورة إلى فيديو」
6. Check the layout of the page and its task cards

Result:
The layout is not mirrored: thumbnail left, 「عرض」 (View) right, close X left. Same in Persian and Hebrew.
摘要：阿拉伯文、波斯文、希伯來文介面中，文字由右至左，但最近任務頁版面未左右鏡像（縮圖在左、按鈕在右）。
{16.9.0_rtm10_ara_recent_not_mirrored.jpg} {16.9.0_rtm10_far_recent_not_mirrored.jpg} {16.9.0_rtm10_heb_recent_not_mirrored.jpg}

Expect Result:
Proposal: Keep the left-to-right layout in RTL languages, as the rest of the app does (PM to confirm).
摘要：建議：右至左語言下維持與 App 其他頁面一致的左至右版面，僅文字由右至左；請 PM 確認。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
Spec Link: Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame (Recent task card: thumbnail, task name, model tag, View); no board draws a right-to-left layout -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210
Related: DRA262607-0113, DRA262607-0121, DRA262610P0316
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0_images/01_ISS-RTM-10/`

---

## 2. ISS-RTM-11 — PLK: 「Wygeneruj ponownie」 is cut at the bottom of its button on the result page  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-066  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** O-11. The result page (opened by 「View」 on a Recent task card) is Image to Video's and Text to Video's, not this feature's (row item 15), so TC-066 passed; the truncation is filed against the result page. The Description box's Regenerate button is drawn for one line; Polish wraps to two and the second line loses its descenders at the button's bottom edge, on both the Image to Video and Text to Video result pages. Other long languages: SVE 「Generera igen」 and NOR 「Generer på nytt」 fit with almost no side padding (O-12), UKR breaks mid-word (entry 3). No Android ticket on this string (pool searched: 「Wygeneruj」, 「Regenerate」, 「PLK」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][PLK] Image to Video: 「Wygeneruj ponownie」 button label is truncated on the result page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Polish (pl-PL) in Android's per-app language settings
3. Tap 「Magia AI」 on the bottom bar
4. Tap 「Moje Prace」
5. Tap 「Obraz na Wideo」
6. Tap 「Widok」 on a finished task
7. Check the button in the 「Opis」 box

Result:
「Wygeneruj ponownie」 wraps to two lines and 「ponownie」 is cut off at the button's bottom edge.
摘要：波蘭文介面中，結果頁「Wygeneruj ponownie」按鈕文字換成兩行，第二行底部被截斷。
{16.9.0_rtm11_plk_regenerate_cut.jpg} {16.9.0_rtm11_plk_t2v_regenerate_cut.jpg}

Expect Result:
The whole label 「Wygeneruj ponownie」 shows inside its button, as the English 「Regenerate」 does.
摘要：按鈕文字應完整顯示於按鈕內，不被截斷。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — PLK
Spec Link: Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame (the Recent task card's View, which opens the result page; no board of this spec draws the result page) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0_images/02_ISS-RTM-11/`

---

## 3. ISS-RTM-12 — UKR: 「Перегенерувати」 breaks mid-word in its button on the result page  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-073  ·  **Reproduce:** 2/2  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** O-13, found in the last walk segment (not in the orchestrator's list, drafted by the same rule as entry 2: one truncation bug per language). The same Regenerate button as entry 2: the one-word Ukrainian label is wider than the button and wraps inside the word, 「Перегенеруват」 / 「и」, on the Image to Video and Text to Video result pages. Glyphs whole; a mid-word break is RD (team text rule). TC-073 passed (result page is another feature's). No Android ticket on this string (pool searched: 「Перегенерувати」, 「Regenerate」, 「UKR」).

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UKR] Image to Video: 「Перегенерувати」 button label breaks mid-word on the result page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Ukrainian (uk-UA) in Android's per-app language settings
3. Tap 「AI Магія」 on the bottom bar
4. Tap 「Моя робота」
5. Tap 「Зображення у відео」
6. Tap 「Перегляд」 on a finished task
7. Check the button in the 「Опис」 box

Result:
The label breaks mid-word: 「Перегенеруват」 on one line, 「и」 on the next.
摘要：烏克蘭文介面中，結果頁「Перегенерувати」按鈕文字在單字中間斷行。
{16.9.0_rtm12_ukr_regenerate_midword.jpg} {16.9.0_rtm12_ukr_t2v_regenerate_midword.jpg}

Expect Result:
The whole word 「Перегенерувати」 shows unbroken inside its button, as the English 「Regenerate」 does.
摘要：按鈕文字應完整顯示、不在單字中間斷行。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — UKR
Spec Link: Recent Task Model Info Design Figma, 1006 · Add model information (I2V/T2V) frame (the Recent task card's View, which opens the result page; no board of this spec draws the result page) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3210
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0_images/03_ISS-RTM-12/`

---

## Not raised (observations, for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| O-12 SVE 「Fullständig redigerare」, NOR 「Generer på nytt」 (result page) | Whole on one line, filling their buttons with almost no side padding | Nothing cut; tight only. |
| O-6 RUS model tag 「Gemini Omni Flas…」 | Cut with 「…」 23 px clear of 「Просмотреть」 | Allowed by R-014; settles Q-4 (determined). |
| O-7 Model row loads late after a language launch | Up to ~44 s empty after 「Try It Now」 (RUS, PTB, SVE) | Other feature (Image to Video), seen only right after a relaunch; not this table's subject. |
| O-8 THA line break inside 「ผลงาน」 (Text to Image notice) | Break at a compound's morpheme boundary, every glyph shown | Not a truncation. |
| O-1 Home 「Text To Video」 spinner hang, O-2 My Artwork date 「Nov 30」 untranslated | Seen in CHT … UKR | Other features (Home, My Artwork's date format); noted in `observations.md`. |
| Steps 5–6 (Select All / Deselect All), item 22 (processing, failed, flagged cards) | Not on the video Recent pages (KF-004); no such card on the account | Not walkable; TD-11 / TD-12 / TD-14 stay unconfirmed doubts. |

## Translation doubts

38 doubts from the run (`runs/2026-11-30-mui/mui-doubts.md`, where each segment notes which it saw on the phone). TD-1 – TD-18 are the APK read (TC-047); TD-12 – TD-15 and TD-18 were not shown on any walk (no failed card, no Select All, no empty state) and TD-11 (HIN Deselect All cut in the resource) could not be reached. TD-26, TD-28, TD-35, TD-37 and TD-38 are other features' strings seen on the walk (model picker, result page). None is drafted: pick File or Fine as is for each on the review page. Filed ones become translation entries grouped by language set (`[MUI]` only when every language has it), BugBelong PC-Doc; Fine as is goes into the feature's knowledge as a `decision` entry.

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
| TD-19 | CHT | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | AI電影感運鏡 (AI Magic card) / AI 電影感運鏡 (`menu_cine_story`, `main_title_page_4`) | One name written two ways (space after AI or not) on neighbouring screens; CHS and JPN keep the space everywhere. Low impact. | AI 電影感運鏡 on the card too |
| TD-20 | ESP | My Artwork row, Recent page title (`menu_cine_story`, `main_title_page_4`) | Cinematic Reel Creator | Creador de Reels | Drops "Cinematic", so the name says only "Reel creator" (as TD-6 for DEU). May be an intended short form. | Creador de reels cinematográficos |
| TD-21 | ESP | Recent page titles vs result page | Image to Video / Text to Video / Share Video | Imagen a video, Texto a video / Compartir vídeo | Spain Spanish writes vídeo; the feature names use the Latin-American video while the result page next to them says vídeo. | Imagen a vídeo, Texto a vídeo (or vídeo → video throughout ESM only) |
| TD-22 | FRA, ITA | My Artwork tab bar and bottom tab (AI Magic) | AI Magic | FRA Magique IA; ITA Magic AI | FRA uses the adjective (「magical AI」) where the noun is meant; ITA keeps English words in English order, unlike every other Italian label on the screen (PTB says Magia IA). May be an intended brand form. | FRA Magie IA; ITA Magia IA |
| TD-23 | ITA | My Artwork rows, Recent titles | Text to Image / Text to Video / Image to Video | Testo a immagine / Testo in Video / Immagine in Video | One family of tool names with two prepositions (a / in) and two capitalisations (immagine / Video). | Testo in immagine, Testo in video, Immagine in video |
| TD-24 | ITA | My Artwork row, Recent page title | Cinematic Reel Creator | Creatore di Reel Cinematografiche | 「Reel」 is used as a masculine noun in Italian; the feminine plural adjective does not agree with it. | Creatore di reel cinematografici |
| TD-25 | NLD | My Artwork, Recent titles, result page | See More / Text to Image / Image to Video / Text to Video / Full Editor | Meer Weergeven / Tekst naar Afbeelding / Afbeelding naar video / Tekst naar video / Volledige Bewerker | English title case carried into Dutch, and unevenly: one tool name capitalises its second noun, the other two do not. Dutch writes only the first word capitalised. | Meer weergeven / Tekst naar afbeelding / Afbeelding naar video / Tekst naar video / Volledige bewerker |
| TD-26 | THA | Image to Video model picker, Pixverse V6 description (other feature's string, seen on step 18) | Dynamic motion with rich visuals… | การเคลื่อนไหวที่ดุไดสวยงามตระกูลตา … | Two misspellings: 「ดุได」 (not a word; ดุดัน?) and 「ตระกูลตา」 (should be ตระการตา, "dazzling"); the sentence reads garbled. | การเคลื่อนไหวที่ไดนามิก ภาพสวยงามตระการตา เน้นความสอดคล้องของเนื้อหาและคุณภาพที่ต่อเนื่อง |
| TD-27 | THA | My Artwork rows, Recent titles | Image to Video / Text to Image / Text to Video | รูปภาพเป็นวิดีโอ / สร้างภาพจากข้อความ / สร้างวิดีโอจากข้อความ | One family of tool names in two patterns ("image as video" vs "create … from text"). Low impact. | สร้างวิดีโอจากรูปภาพ (to match the other two) |
| TD-28 | ESM | Image / Text to Video result page, Description button | Regenerate | Regenera | Imperative tú form on a button, next to infinitive buttons (Guardar, Compartir video, Editor completo). | Regenerar |
| TD-29 | ARA | My Artwork rows, Recent titles | Text to Image / Text to Video / Image to Video | تحويل النص إلى صورة / تحويل النص إلى فيديو / صورة إلى فيديو | One family of tool names in two patterns: the text tools say "converting text to …", Image to Video drops 「تحويل」. Low impact. | تحويل الصورة إلى فيديو (to match the other two), or drop 「تحويل」 from all three |
| TD-30 | VIT | My Artwork rows, Recent titles | Image to Video / Text to Image / Text to Video | Ảnh Thành Video / Văn Bản → Ảnh / Văn Bản → Video | One family in two patterns: an arrow symbol in the two text tools, the word 「Thành」 in Image to Video; an arrow in a product name reads as a placeholder. | Ảnh thành video / Văn bản thành ảnh / Văn bản thành video |
| TD-31 | VIT | Bottom tab bar, result page (other features' strings, seen on the walk) | Home / Full Editor | Nhà / Chế Độ Đầy Đủ | 「Nhà」 is "house", not an app's home screen (Trang chủ); 「Chế Độ Đầy Đủ」 is "full mode", not the full editor. | Trang chủ / Trình chỉnh sửa đầy đủ |
| TD-32 | PLK | My Artwork, Recent titles, result page | Text to Image / Text to Video / Image to Video / My Artwork / Share Video / Full Editor | Tekst Na Obraz / Tekst na Wideo / Obraz na Wideo / Moje Prace / Udostępnij Wideo / Pełny Edytor | English title case carried into Polish, and unevenly (「Na」 capitalised in one tool name only). Polish capitalises only the first word. | Tekst na obraz / Tekst na wideo / Obraz na wideo / Moje prace / Udostępnij wideo / Pełny edytor |
| TD-33 | HEB | My Artwork rows, Recent titles | Image to Video / Text to Video / Text to Image | מתמונה לסרטון / טקסט לסרטון / טקסט לתמונה | Image to Video says "from image to video" (מ־), the two text tools have no "from". Low impact. | תמונה לסרטון (or מטקסט… in all three) |
| TD-34 | SVE, DAN, NOR, UKR | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | SVE Cinematic Reel-skapare / Filmiska reels; DAN Cinematic Reel-skaber / Filmiske reels; NOR Cinematic Reel-skaper / Filmatiske reels; UKR Творець кінематографічних роликів / Кінематографічні рилси | Two names for one tool one tap apart: the AI Magic card keeps "Cinematic Reel" in English (Nordic) or says "creator of cinematic clips" (UKR), My Artwork and the Recent page say "cinematic reels" without "creator" (TD-6). | One name in both places, e.g. SVE Filmisk reel-skapare, DAN Filmisk reel-skaber, NOR Filmatisk reel-skaper, UKR Творець кінематографічних рилсів |
| TD-35 | SVE | Image to Video model picker, Wan 3.0 description (other feature's string, step 18) | Cinematic videos with strong character consistency… | filmiska videor med stark karaktärskonsekvens och livstrogna ansikten | Starts lower case; every other description in the list starts with a capital. | Filmiska videor med … |
| TD-36 | DAN | My Artwork row and Recent page title vs AI Magic card (Image to Video) | Image to Video | Billede til Video / Billede til video | English title case on one copy only; Danish writes video lower case, as the AI Magic card and 「Tekst til video」 do. | Billede til video |
| TD-37 | DAN | Image / Text to Video result page, Description button (other feature's string) | Regenerate | Gendan | 「Gendan」 means "restore", not "generate again"; SVE says Generera igen, NOR Generer på nytt. | Generér igen |
| TD-38 | UKR | Image / Text to Video result page, share row (other feature's string) | Facebook | Фейсбук | A brand name transliterated, next to 「YouTube」 left in Latin letters. | Facebook |

## Reconciliation against the run

Every row of the MUI phase and every translation doubt.

### Row-by-row map

| Row | Result | Where it went |
|---|---|---|
| TC-047 | Pass | doubts TD-1, TD-3, TD-4, TD-10, TD-11, TD-18 |
| TC-048 | Pass | doubts TD-1, TD-19 |
| TC-049 | Pass | — |
| TC-050 | Pass | doubts TD-17 |
| TC-051 | Pass | doubts TD-17, TD-20, TD-21 |
| TC-052 | Pass | doubts TD-4 |
| TC-053 | Pass | doubts TD-6, TD-7, TD-16 |
| TC-054 | Pass | doubts TD-1, TD-20, TD-22 |
| TC-055 | Pass | doubts TD-17, TD-22, TD-23, TD-24 |
| TC-056 | Pass | doubts TD-5, TD-20; O-6 (settles Q-4) |
| TC-057 | Pass | doubts TD-15, TD-20 |
| TC-058 | Pass | doubts TD-17, TD-25 |
| TC-059 | Pass | — |
| TC-060 | Pass | doubts TD-9, TD-26, TD-27 |
| TC-061 | Pass | — |
| TC-062 | Pass | doubts TD-8, TD-11 |
| TC-063 | Pass | doubts TD-9, TD-10, TD-20, TD-28 |
| TC-064 | Fail | 1. ISS-RTM-10 (RTL layout, PM); doubts TD-20, TD-29 |
| TC-065 | Pass | doubts TD-12, TD-17, TD-30, TD-31 |
| TC-066 | Pass | 2. ISS-RTM-11 (PLK result page, O-11); doubts TD-3, TD-16, TD-32 |
| TC-067 | Pass | doubts TD-2, TD-16 |
| TC-068 | Fail | 1. ISS-RTM-10 (RTL layout, PM) |
| TC-069 | Fail | 1. ISS-RTM-10 (RTL layout, PM); doubts TD-33 |
| TC-070 | Pass | doubts TD-6, TD-18, TD-34, TD-35 |
| TC-071 | Pass | doubts TD-6, TD-34, TD-36, TD-37 |
| TC-072 | Pass | doubts TD-6, TD-34 |
| TC-073 | Pass | 3. ISS-RTM-12 (UKR result page, O-13); doubts TD-6, TD-34, TD-38 |
| TD-1 | doubt | Translation doubts (your call) |
| TD-2 | doubt | Translation doubts (your call) |
| TD-3 | doubt | Translation doubts (your call) |
| TD-4 | doubt | Translation doubts (your call) |
| TD-5 | doubt | Translation doubts (your call) |
| TD-6 | doubt | Translation doubts (your call) |
| TD-7 | doubt | Translation doubts (your call) |
| TD-8 | doubt | Translation doubts (your call) |
| TD-9 | doubt | Translation doubts (your call) |
| TD-10 | doubt | Translation doubts (your call) |
| TD-11 | doubt | Translation doubts (your call) |
| TD-12 | doubt | Translation doubts (your call) |
| TD-13 | doubt | Translation doubts (your call) |
| TD-14 | doubt | Translation doubts (your call) |
| TD-15 | doubt | Translation doubts (your call) |
| TD-16 | doubt | Translation doubts (your call) |
| TD-17 | doubt | Translation doubts (your call) |
| TD-18 | doubt | Translation doubts (your call) |
| TD-19 | doubt | Translation doubts (your call) |
| TD-20 | doubt | Translation doubts (your call) |
| TD-21 | doubt | Translation doubts (your call) |
| TD-22 | doubt | Translation doubts (your call) |
| TD-23 | doubt | Translation doubts (your call) |
| TD-24 | doubt | Translation doubts (your call) |
| TD-25 | doubt | Translation doubts (your call) |
| TD-26 | doubt | Translation doubts (your call) |
| TD-27 | doubt | Translation doubts (your call) |
| TD-28 | doubt | Translation doubts (your call) |
| TD-29 | doubt | Translation doubts (your call) |
| TD-30 | doubt | Translation doubts (your call) |
| TD-31 | doubt | Translation doubts (your call) |
| TD-32 | doubt | Translation doubts (your call) |
| TD-33 | doubt | Translation doubts (your call) |
| TD-34 | doubt | Translation doubts (your call) |
| TD-35 | doubt | Translation doubts (your call) |
| TD-36 | doubt | Translation doubts (your call) |
| TD-37 | doubt | Translation doubts (your call) |
| TD-38 | doubt | Translation doubts (your call) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 2. ISS-RTM-11, 3. ISS-RTM-12 |
| PM | 1. ISS-RTM-10 |
| PC-Doc | — (doubts marked File would go here) |

### Open questions

| Q | Outcome |
|---|---|
| Q-4 (tag width) | Determined by this run: RUS 「Gemini Omni Flas…」 cut with 「…」 and held 23 px short of 「Просмотреть」 (TC-056, O-6); `question-status.json`. |
| Q-1, Q-2, Q-3, Q-5, Q-9, Q-10 | Not touched by the MUI rows (settled by R1). |

### Filing order

On TR261125-0064 (16.9.0.2611251), after your decisions: 1 (PM), then 2 and 3 (RD).

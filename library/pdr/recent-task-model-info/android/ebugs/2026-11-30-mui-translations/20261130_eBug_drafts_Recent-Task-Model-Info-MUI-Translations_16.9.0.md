# Recent Task Model Info (Android) — eBug drafts, MUI translations, PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 run `library/pdr/recent-task-model-info/android/runs/2026-11-30-mui/` — MUI phase of draft `drafts/20261126-111212` (approved v3, TC-047 – TC-073), 2026-11-30 (UTC+8): TC-047 from the APK of 16.9.0 (2611251), TC-048 – TC-073 walked on Samsung SM-A5360 (Galaxy A53 5G) / Android 15, build 16.9.0 (2611251), TR261125-0064, Stage server, account cltqauiap2 (Free), one language per walk set as PowerDirector's per-app language. This batch files the run's translation doubts (`runs/2026-11-30-mui/mui-doubts.md`) that a walk screenshot shows and whose better wording is plain; the layout and truncation findings were filed from batch `ebugs/2026-11-30-mui/`.

**Status:** nothing filed, uploaded or commented.

Rules: spec-agent-v2 `ebugs.md` step 1, `references/mui.md` §4 (*Better translations are filed*, user 2026-11-30: one bug per language, `[AIAgent][<LANG>]`, `MUI: translation — <LANG>`, BugBelong PC-Doc) and the spec agent v2 overlay (one action per Repro step, a Spec Link with its URL on its own line and an image on every entry, no video). No translation sheet (`mui.json` sheet null, REQ-002): the Spec Link is the Design board that draws the English string, and the better wording is the run's. None is failure-related, so no log excerpt is attached. Each string filed is boxed red on its frame.

**What is drafted:** 18 entries, all PC-Doc, Class UI, S3: JPN, ESP, KOR, DEU, ITA, RUS, NLD, THA, HIN, ESM, ARA, VIT, PLK, TRK, HEB, SVE, DAN, UKR (product.json order). CHT, CHS and NOR have no entry: every string listed for them is a form no screenshot of this run shows (TD-1, TD-19, TD-34), left in the Translation doubts table.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD, PM or PC-Doc.

---

## 1. ISS-RTM-13 — JPN: the My Artwork tab 「マイ 作品集」 has a stray space  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-050  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-17. TD-17 (APK read TC-047), seen on the My Artwork tab in the MUI-CHT-KOR walk (TC-050-myartwork). Frames from `runs/2026-11-30-mui/screenshots/` (TC-050-myartwork), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][JPN] Recent task: My Artwork tab 「マイ 作品集」 has a stray space
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Japanese (ja-JP) in Android's per-app language settings
3. Tap 「AI マジック」 on the bottom bar
4. Tap 「マイ 作品集」
5. Check the tab title

Result:
The My Artwork tab reads 「マイ 作品集」 with a space inside the name.
摘要：日文介面中，「我的作品」分頁標題「マイ 作品集」中間多了一個空格。
{16.9.0_rtm13_jpn_myartwork_tab.jpg}

Expect Result:
The tab reads 「マイ作品集」 with no space.
摘要：分頁標題應為「マイ作品集」，不含空格。

[AI Recommendation]
My Artwork tab: 「マイ 作品集」 → 「マイ作品集」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — JPN
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (My Artwork tab 「My Artwork」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/01_ISS-RTM-13/`

---
## 2. ISS-RTM-14 — ESP: 「Mi dibujo artístico」 and 「video」 in the tool names need Spain Spanish wording  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-051  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-17, TD-21. TD-17 (APK read) seen on the My Artwork tab (TC-051-myartwork); TD-21 seen in the MUI-CHT-KOR walk: 「Imagen a video」 / 「Texto a video」 on My Artwork and the Recent titles, 「Compartir vídeo」 on the result page (TC-051-i2v-result). ESM keeps 「video」 (Latin American), so only ESP is filed. Frames from `runs/2026-11-30-mui/screenshots/` (TC-051-myartwork, TC-051-t2v-recent), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][ESP] Recent task: 「Mi dibujo artístico」 and 「video」 in tool names need Spain Spanish wording
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Spanish (Spain) (es-ES) in Android's per-app language settings
3. Tap 「Magia con IA」 on the bottom bar
4. Tap 「Mi dibujo artístico」
5. Check the tab title and the 「Imagen a video」 row
6. Scroll down My Artwork
7. Tap 「Texto a video」
8. Check the page title

Result:
My Artwork reads 「Mi dibujo artístico」; tool names say 「video」 but the result page says 「vídeo」.
摘要：西班牙文中「我的作品」譯成「我的藝術畫」，工具名稱用 video，結果頁卻用 vídeo。
{16.9.0_rtm14_esp_myartwork.jpg} {16.9.0_rtm14_esp_t2v_title.jpg}

Expect Result:
My Artwork reads 「Mis creaciones」 and the tool names use Spain Spanish 「vídeo」.
摘要：「我的作品」應譯為「Mis creaciones」，工具名稱應與結果頁一致使用「vídeo」。

[AI Recommendation]
My Artwork tab: 「Mi dibujo artístico」 → 「Mis creaciones」
Image to Video (My Artwork row, Recent page title): 「Imagen a video」 → 「Imagen a vídeo」
Text to Video (My Artwork row, Recent page title): 「Texto a video」 → 「Texto a vídeo」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ESP
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (My Artwork tab, card rows 「Image to Video」 and 「Text to Video」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/02_ISS-RTM-14/`

---
## 3. ISS-RTM-15 — KOR: Text to Video 「텍스트-영상 변환」 is named unlike its sibling tools  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-052  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-4. TD-4 (APK read), seen on the My Artwork rows and the Text to Video Recent title (TC-052). 「비디오」 vs 「영상」 for one word on sibling tools. Frames from `runs/2026-11-30-mui/screenshots/` (TC-052-myartwork), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][KOR] Recent task: Text to Video name 「텍스트-영상 변환」 differs from its sibling tools
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Korean (ko-KR) in Android's per-app language settings
3. Tap 「AI 매직」 on the bottom bar
4. Tap 「내 아트워크」
5. Check the card rows

Result:
Text to Video reads 「텍스트-영상 변환」 while Image to Video reads 「이미지를 비디오로」.
摘要：韓文介面中，「文字轉影片」譯為「텍스트-영상 변환」，與「이미지를 비디오로」用詞與句型不一致。
{16.9.0_rtm15_kor_t2v_name.jpg}

Expect Result:
Text to Video reads 「텍스트를 비디오로」, in the pattern of 「이미지를 비디오로」.
摘要：「文字轉影片」應譯為「텍스트를 비디오로」，與其他工具名稱一致。

[AI Recommendation]
Text to Video (My Artwork row, Recent page title): 「텍스트-영상 변환」 → 「텍스트를 비디오로」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — KOR
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card rows 「Text to Video」 and 「Image to Video」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/03_ISS-RTM-15/`

---
## 4. ISS-RTM-16 — DEU: the cloud notices read 「für die Dauer 1 Jahres」 and View reads 「Ansicht」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-053  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-7, TD-16. TD-7 (APK read) seen on the three video Recent pages; the Text to Image page's own notice has the same 「für die Dauer 1 Jahres」 (TC-053-tti), one fix for both. TD-16: the Recent page's View is 「Ansicht」 (resource `ai_video_anime_view_button`). TD-6 DEU 「Reel Creator」 is not in this entry (may be an intended brand form; Translation doubts). Frames from `runs/2026-11-30-mui/screenshots/` (TC-053-i2v-recent, TC-053-tti), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][DEU] Recent task: Cloud notices read 「für die Dauer 1 Jahres」 and View reads 「Ansicht」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to German (de-DE) in Android's per-app language settings
3. Tap 「KI-Magic」 on the bottom bar
4. Tap 「Mein Artwork」
5. Tap 「Bild zu Video」
6. Check the notice and the 「Ansicht」 buttons
7. Tap the close button at the top left
8. Tap 「Text zu Bild」
9. Check the notice at the bottom of the page

Result:
The notices say 「für die Dauer 1 Jahres」 and 「Laden Sie die herunter」; View reads the noun 「Ansicht」.
摘要：德文的雲端保存提示文法錯誤，「檢視」按鈕譯為名詞「Ansicht」。
{16.9.0_rtm16_deu_i2v_notice_view.jpg} {16.9.0_rtm16_deu_tti_notice.jpg}

Expect Result:
The notices read 「1 Jahr lang」 in full sentences and the button reads the verb 「Anzeigen」.
摘要：提示應改為文法正確的句子（「1 Jahr lang」），按鈕應為動詞「Anzeigen」。

[AI Recommendation]
Recent page notice (Image to Video, Text to Video, Cinematic Reel Creator): 「Aufgaben werden für die Dauer 1 Jahres in der Cloud gespeichert. Laden Sie die herunter, die im lokalen Speicher gespeichert werden sollen.」 → 「Aufgaben werden 1 Jahr lang in der Cloud gespeichert. Laden Sie alle Aufgaben herunter, die Sie im lokalen Speicher behalten möchten.」
Text to Image page notice: 「Ihre Kreationen bleiben für die Dauer 1 Jahres in der Cloud. Laden Sie rechtzeitig herunter, was Ihnen gefällt.」 → 「Ihre Kreationen bleiben 1 Jahr lang in der Cloud. Laden Sie rechtzeitig herunter, was Ihnen gefällt.」
Recent card button: 「Ansicht」 → 「Anzeigen」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — DEU
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (Recent page notice 「Tasks are stored on the cloud for 1 Year. …」 and 「View」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/04_ISS-RTM-16/`

---
## 5. ISS-RTM-17 — ITA: 「Grafiche」 and the tool names need better Italian wording  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-055  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-17, TD-23, TD-24. TD-17 (APK read) 「Grafiche」 seen on the My Artwork tab; TD-23 and TD-24 seen on the My Artwork rows and Recent titles in the MUI-DEU-PTB walk (TC-055). TD-22 ITA 「Magic AI」 stays a doubt (may be an intended brand form). Frames from `runs/2026-11-30-mui/screenshots/` (TC-055-myartwork-2), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][ITA] Recent task: My Artwork 「Grafiche」 and tool names need better Italian wording
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Italian (it-IT) in Android's per-app language settings
3. Tap 「Magic AI」 on the bottom bar
4. Tap 「Grafiche」
5. Scroll down My Artwork
6. Check the tab title and the card rows

Result:
My Artwork reads 「Grafiche」; tool names mix 「a」 / 「in」, capitals and gender (「Reel Cinematografiche」).
摘要：義大利文「我的作品」譯成「圖形」，工具名稱的介系詞、大小寫與詞性不一致。
{16.9.0_rtm17_ita_myartwork.jpg}

Expect Result:
My Artwork reads 「Le mie creazioni」 and the tool names follow one pattern (list below).
摘要：「我的作品」應譯為「Le mie creazioni」，工具名稱應統一句型與大小寫（見建議）。

[AI Recommendation]
My Artwork tab: 「Grafiche」 → 「Le mie creazioni」
Text to Image: 「Testo a immagine」 → 「Testo in immagine」
Text to Video: 「Testo in Video」 → 「Testo in video」
Image to Video: 「Immagine in Video」 → 「Immagine in video」
Cinematic Reel Creator: 「Creatore di Reel Cinematografiche」 → 「Creatore di reel cinematografici」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ITA
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (My Artwork tab and the four card rows) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/05_ISS-RTM-17/`

---
## 6. ISS-RTM-18 — RUS: Text to Image reads 「Текст для изображения」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-056  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-5. TD-5 (APK read: all four resources of the name), seen on the My Artwork row (TC-056-myartwork-2). Frames from `runs/2026-11-30-mui/screenshots/` (TC-056-myartwork-2), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][RUS] Recent task: Text to Image reads 「Текст для изображения」, not 「Текст в изображение」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Russian (ru-RU) in Android's per-app language settings
3. Tap 「Волшебный ИИ」 on the bottom bar
4. Tap 「Мое творчество」
5. Scroll down My Artwork
6. Check the 「Текст для изображения」 row

Result:
Text to Image reads 「Текст для изображения」 (text for an image), unlike 「Текст в видео」.
摘要：俄文「文字轉圖片」譯成「給圖片的文字」，與「Текст в видео」句型不一致。
{16.9.0_rtm18_rus_tti_name.jpg}

Expect Result:
Text to Image reads 「Текст в изображение」, as 「Текст в видео」 does.
摘要：「文字轉圖片」應譯為「Текст в изображение」。

[AI Recommendation]
Text to Image (My Artwork row and every other place the name shows): 「Текст для изображения」 → 「Текст в изображение」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — RUS
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card row 「Text to Image」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/06_ISS-RTM-18/`

---
## 7. ISS-RTM-19 — NLD: My Artwork and result page labels use English title case  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-058  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-17, TD-25. TD-17 NLD: the APK pre-read flagged lower-case 「mijn ontwerp」; the walk shows 「Mijn Ontwerp」 (capitalised, a design word, not "my creations"), so the entry files the string the app shows. TD-25 seen on My Artwork and the result page (TC-058). Frames from `runs/2026-11-30-mui/screenshots/` (TC-058-myartwork, TC-058-i2v-result), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][NLD] Recent task: My Artwork and result page labels use English title case
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Dutch (nl-NL) in Android's per-app language settings
3. Tap 「AI Magie」 on the bottom bar
4. Tap 「Mijn Ontwerp」
5. Check the tab title, 「Meer Weergeven」 and the card rows
6. Tap 「Afbeelding naar video」
7. Tap 「Weergeven」 on a finished task
8. Check the 「Volledige Bewerker」 button

Result:
Labels use English title case: 「Mijn Ontwerp」, 「Meer Weergeven」, 「Tekst naar Afbeelding」, 「Volledige Bewerker」.
摘要：荷蘭文多個標籤沿用英文的每字大寫，荷蘭文只有首字大寫。
{16.9.0_rtm19_nld_myartwork.jpg} {16.9.0_rtm19_nld_result_full_editor.jpg}

Expect Result:
Dutch sentence case, and 「Mijn creaties」 for My Artwork.
摘要：應只首字大寫；「我的作品」建議譯為「Mijn creaties」。

[AI Recommendation]
My Artwork tab: 「Mijn Ontwerp」 → 「Mijn creaties」
See More: 「Meer Weergeven」 → 「Meer weergeven」
Text to Image (My Artwork row, Recent page title): 「Tekst naar Afbeelding」 → 「Tekst naar afbeelding」
Result page Full Editor: 「Volledige Bewerker」 → 「Volledige bewerker」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — NLD
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (My Artwork tab, 「View more」, card row 「Text to Image」; 「View」 opens the result page, which this spec does not draw) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/07_ISS-RTM-19/`

---
## 8. ISS-RTM-20 — THA: the Pixverse V6 description is misspelt and the Image to Video name differs from its siblings  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-060  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-26, TD-27. TD-26 is another feature's string (Image to Video model picker, walk step 18) seen in the MUI-NLD-ESM walk (TC-060-models); TD-27 seen on the My Artwork rows and Recent title. TD-9 THA (error title) not shown, stays a doubt. Frames from `runs/2026-11-30-mui/screenshots/` (TC-060-models, TC-060-myartwork), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][THA] Recent task: Pixverse V6 description is misspelt and Image to Video name differs
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Thai (th-TH) in Android's per-app language settings
3. Tap 「เมจิก AI」 on the bottom bar
4. Tap 「งานศิลปะของฉัน」
5. Check the 「รูปภาพเป็นวิดีโอ」 row
6. Tap 「เมจิก AI」 at the top of the page
7. Tap the Image to Video card, the first in the list
8. Tap the Try It Now button on the intro page
9. Tap the 「โมเดล」 row
10. Check the Pixverse V6 description

Result:
Pixverse V6 reads 「ดุได…ตระกูลตา」 (misspelt); Image to Video is 「รูปภาพเป็นวิดีโอ」 unlike its siblings.
摘要：泰文介面中，Pixverse V6 說明有錯字（ดุได、ตระกูลตา），「圖片轉影片」名稱與其他工具句型不一致。
{16.9.0_rtm20_tha_pixverse_desc.jpg} {16.9.0_rtm20_tha_i2v_name.jpg}

Expect Result:
The description is spelt correctly (「ตระการตา」) and Image to Video reads 「สร้างวิดีโอจากรูปภาพ」.
摘要：說明應修正錯字（ตระการตา），「圖片轉影片」應譯為「สร้างวิดีโอจากรูปภาพ」。

[AI Recommendation]
Model picker, Pixverse V6 description: 「การเคลื่อนไหวที่ดุไดสวยงามตระกูลตา เน้นความสอดคล้องของเนื้อหาและคุณภาพที่ต่อเนื่อง」 → 「การเคลื่อนไหวที่ไดนามิก ภาพสวยงามตระการตา เน้นความสอดคล้องของเนื้อหาและคุณภาพที่ต่อเนื่อง」
Image to Video (My Artwork row, Recent page title): 「รูปภาพเป็นวิดีโอ」 → 「สร้างวิดีโอจากรูปภาพ」 (as 「สร้างภาพจากข้อความ」, 「สร้างวิดีโอจากข้อความ」)

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — THA
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card row 「Image to Video」; the model tag names the model as the Image to Video picker shows it, and this spec does not draw the picker) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/08_ISS-RTM-20/`

---
## 9. ISS-RTM-21 — HIN: the cloud notice uses 「चाहता हैं」 with आप  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-062  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-8. TD-8 (APK read), seen on the three video Recent pages in the MUI-NLD-ESM walk (TC-062). TD-11 (HIN Deselect All cut in the resource) not reachable, stays a doubt. Frames from `runs/2026-11-30-mui/screenshots/` (TC-062-i2v-recent), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][HIN] Recent task: Cloud notice reads 「चाहता हैं」, not 「चाहते हैं」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Hindi (hi-IN) in Android's per-app language settings
3. Tap 「AI मैजिक」 on the bottom bar
4. Tap 「मेरा आर्टवर्क」
5. Tap 「इमेज टू वीडियो」
6. Check the notice under the title

Result:
The notice says 「जो भी आप … रखना चाहता हैं」; with आप the verb is 「चाहते हैं」.
摘要：印地文介面中，雲端保存提示的動詞與主詞 आप 不一致（चाहता हैं 應為 चाहते हैं）。
{16.9.0_rtm21_hin_notice.jpg}

Expect Result:
The notice reads 「जो भी आप स्थानीय स्टोरेज में रखना चाहते हैं, उन्हें डाउनलोड करें।」
摘要：提示應改為「चाहते हैं」。

[AI Recommendation]
Recent page notice (Image to Video, Text to Video, Cinematic Reel Creator): 「…जो भी आप स्थानीय स्टोरेज में रखना चाहता हैं, उन्हें डाउनलोड करें।」 → 「…जो भी आप स्थानीय स्टोरेज में रखना चाहते हैं, उन्हें डाउनलोड करें।」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — HIN
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (Recent page notice 「Tasks are stored on the cloud for 1 Year. Please download any you want to keep in local storage.」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/09_ISS-RTM-21/`

---
## 10. ISS-RTM-22 — ESM: the result page button reads 「Regenera」, not 「Regenerar」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-063  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-28. TD-28, another feature's string (Image / Text to Video result page) seen in the MUI-NLD-ESM walk (TC-063-i2v-result and -t2v-result). TD-10 and TD-20 ESM stay doubts. Frames from `runs/2026-11-30-mui/screenshots/` (TC-063-i2v-result), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][ESM] Image to Video: Result page button reads 「Regenera」, not 「Regenerar」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Spanish (Mexico) (es-MX) in Android's per-app language settings
3. Tap 「Magia con IA」 on the bottom bar
4. Tap 「Mis obras」
5. Tap 「Imagen a video」
6. Tap 「Ver」 on a finished task
7. Check the button in the 「Descripción」 box

Result:
The Description box button reads 「Regenera」 (imperative) beside infinitives such as 「Guardar」.
摘要：西班牙文（墨西哥）介面中，結果頁「重新生成」按鈕為命令式「Regenera」，其他按鈕皆為原形動詞。
{16.9.0_rtm22_esm_regenerate.jpg}

Expect Result:
The button reads 「Regenerar」, an infinitive like the other buttons.
摘要：按鈕應為「Regenerar」。

[AI Recommendation]
Image / Text to Video result page, Description button: 「Regenera」 → 「Regenerar」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ESM
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (the Recent card's 「View」, which opens the result page; this spec does not draw the Image to Video result page) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/10_ISS-RTM-22/`

---
## 11. ISS-RTM-23 — ARA: Image to Video 「صورة إلى فيديو」 is named unlike its sibling tools  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-064  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-29. TD-29 seen on the My Artwork rows and Recent title in the MUI-ARA-HEB walk (TC-064). TD-20 ARA stays a doubt. Frames from `runs/2026-11-30-mui/screenshots/` (TC-064-myartwork), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][ARA] Recent task: Image to Video name 「صورة إلى فيديو」 differs from its sibling tools
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Arabic (ar-SA) in Android's per-app language settings
3. Tap 「سحر AI」 on the bottom bar
4. Tap 「أعمالي الفنية」
5. Check the card rows

Result:
Image to Video reads 「صورة إلى فيديو」; the text tools read 「تحويل النص إلى …」.
摘要：阿拉伯文介面中，「圖片轉影片」少了「تحويل」，與其他兩個工具名稱句型不一致。
{16.9.0_rtm23_ara_i2v_name.jpg}

Expect Result:
Image to Video reads 「تحويل الصورة إلى فيديو」, like the other tools.
摘要：「圖片轉影片」應譯為「تحويل الصورة إلى فيديو」。

[AI Recommendation]
Image to Video (My Artwork row, Recent page title): 「صورة إلى فيديو」 → 「تحويل الصورة إلى فيديو」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ARA
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card rows 「Image to Video」, 「Text to Video」, 「Text to Image」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/11_ISS-RTM-23/`

---
## 12. ISS-RTM-24 — VIT: My Artwork, the tool names, Home and Full Editor need better Vietnamese wording  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-065  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-17, TD-30, TD-31. TD-17 VIT (APK read) seen on the My Artwork tab; TD-30 and TD-31 seen in the MUI-ARA-HEB walk (TC-065: My Artwork, the Text to Video Recent title, the bottom bar and the result page; Home and Full Editor are other features' strings). TD-12 VIT (Retry) not shown, stays a doubt. Frames from `runs/2026-11-30-mui/screenshots/` (TC-065-myartwork, TC-065-t2v-recent, TC-065-i2v-result), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][VIT] Recent task: My Artwork, tool names, Home and Full Editor need better Vietnamese wording
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Vietnamese (vi-VN) in Android's per-app language settings
3. Tap 「AI Kỳ Diệu」 on the bottom bar
4. Tap 「Tác Phẩm Tôi」
5. Check the tab title, the card rows and the bottom bar
6. Scroll down My Artwork
7. Tap the Text to Video row
8. Check the page title
9. Tap the close button at the top left
10. Tap 「Ảnh Thành Video」
11. Tap 「Xem」 on a finished task
12. Check the 「Chế Độ Đầy Đủ」 button

Result:
My Artwork reads 「Tác Phẩm Tôi」, tool names use an arrow, Home is 「Nhà」, Full Editor 「Chế Độ Đầy Đủ」.
摘要：越南文「我的作品」缺 của，工具名稱用箭頭，「首頁」譯成「房子」，「完整編輯器」譯成「完整模式」。
{16.9.0_rtm24_vit_myartwork.jpg} {16.9.0_rtm24_vit_t2v_title.jpg} {16.9.0_rtm24_vit_result_full_editor.jpg}

Expect Result:
Natural Vietnamese for each string, e.g. 「Tác Phẩm Của Tôi」 and 「Trang chủ」 (list below).
摘要：各字串應為自然的越南文（見建議）。

[AI Recommendation]
My Artwork tab: 「Tác Phẩm Tôi」 → 「Tác Phẩm Của Tôi」
Image to Video (My Artwork row, Recent page title): 「Ảnh Thành Video」 → 「Ảnh thành video」
Text to Image (My Artwork row): 「Văn Bản → Ảnh」 → 「Văn bản thành ảnh」
Text to Video (My Artwork row, Recent page title): 「Văn Bản → Video」 → 「Văn bản thành video」
Bottom bar Home: 「Nhà」 → 「Trang chủ」
Result page Full Editor: 「Chế Độ Đầy Đủ」 → 「Trình chỉnh sửa đầy đủ」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — VIT
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (My Artwork tab, card rows, bottom bar 「Home」; 「View」 opens the result page, which this spec does not draw) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/12_ISS-RTM-24/`

---
## 13. ISS-RTM-25 — PLK: labels use English title case and View reads 「Widok」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-066  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-16, TD-32. TD-16 PLK (APK read) seen on the Recent cards; TD-32 seen on My Artwork, the Recent titles and the result page in the MUI-ARA-HEB walk (TC-066). TD-3 PLK 「Filmowe rolki」 is in the Cinematic Reel batch, not here. Frames from `runs/2026-11-30-mui/screenshots/` (TC-066-myartwork-2, TC-066-i2v-recent, TC-066-i2v-result), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][PLK] Recent task: Labels use English title case and View reads 「Widok」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Polish (pl-PL) in Android's per-app language settings
3. Tap 「Magia AI」 on the bottom bar
4. Tap 「Moje Prace」
5. Scroll down My Artwork
6. Check the tab title and the card rows
7. Tap 「Obraz na Wideo」
8. Check the page title and the 「Widok」 buttons
9. Tap 「Widok」 on a finished task
10. Check the share row and the 「Pełny Edytor」 button

Result:
Labels use English title case (「Moje Prace」, 「Tekst Na Obraz」…) and View reads the noun 「Widok」.
摘要：波蘭文多個標籤沿用英文的每字大寫，「檢視」按鈕譯為名詞「Widok」。
{16.9.0_rtm25_plk_myartwork.jpg} {16.9.0_rtm25_plk_i2v_title_view.jpg} {16.9.0_rtm25_plk_result.jpg}

Expect Result:
Polish sentence case (「Moje prace」) and the verb 「Wyświetl」 on the View button.
摘要：應只首字大寫，「檢視」按鈕應為動詞「Wyświetl」。

[AI Recommendation]
My Artwork tab: 「Moje Prace」 → 「Moje prace」
Text to Image (My Artwork row): 「Tekst Na Obraz」 → 「Tekst na obraz」
Text to Video (My Artwork row, Recent page title): 「Tekst na Wideo」 → 「Tekst na wideo」
Image to Video (My Artwork row, Recent page title): 「Obraz na Wideo」 → 「Obraz na wideo」
Recent card button: 「Widok」 → 「Wyświetl」
Result page share title: 「Udostępnij Wideo」 → 「Udostępnij wideo」
Result page Full Editor: 「Pełny Edytor」 → 「Pełny edytor」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — PLK
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (My Artwork tab, card rows, Recent page 「View」; 「View」 opens the result page, which this spec does not draw) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/13_ISS-RTM-25/`

---
## 14. ISS-RTM-26 — TRK: Text to Video has two names and View reads 「Görünüm」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-047, TC-067  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-2, TD-16. TD-2 (APK read) seen in the MUI-ARA-HEB walk: My Artwork row 「Metinden Video Oluştur」, the Recent title one tap later 「Metinden Videoya」 (TC-067). TD-16 TRK seen on the Recent cards. Not DRA262611P0320 (Cinematic Reel photo tips 「öneri」, another string). Frames from `runs/2026-11-30-mui/screenshots/` (TC-067-myartwork, TC-067-t2v-recent), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][TRK] Recent task: Text to Video has two names and View reads 「Görünüm」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Turkish (tr-TR) in Android's per-app language settings
3. Tap 「AI Büyüsü」 on the bottom bar
4. Tap 「Sanat eserlerim」
5. Check the 「Metinden Video Oluştur」 row
6. Tap 「Metinden Video Oluştur」
7. Check the page title and the 「Görünüm」 button

Result:
Text to Video is 「Metinden Video Oluştur」 on My Artwork, 「Metinden Videoya」 on its page; View is 「Görünüm」.
摘要：土耳其文介面中，「文字轉影片」在我的作品與最近任務頁名稱不同；「檢視」按鈕譯為名詞「Görünüm」。
{16.9.0_rtm26_trk_t2v_name.jpg} {16.9.0_rtm26_trk_t2v_view.jpg}

Expect Result:
One name, 「Metinden Videoya」, and the verb 「Görüntüle」 on the View button.
摘要：名稱應統一為「Metinden Videoya」，「檢視」按鈕應為動詞「Görüntüle」。

[AI Recommendation]
Text to Video (My Artwork row): 「Metinden Video Oluştur」 → 「Metinden Videoya」 (as the Recent page title and 「Resimden Videoya」)
Recent card button: 「Görünüm」 → 「Görüntüle」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — TRK
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card row 「Text to Video」 and the Recent page title, Recent page 「View」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/14_ISS-RTM-26/`

---
## 15. ISS-RTM-27 — HEB: Image to Video 「מתמונה לסרטון」 is named unlike its sibling tools  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-069  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-33. TD-33 seen on the My Artwork rows and Recent title in the MUI-ARA-HEB walk (TC-069). Frames from `runs/2026-11-30-mui/screenshots/` (TC-069-myartwork-2), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][HEB] Recent task: Image to Video name 「מתמונה לסרטון」 differs from its sibling tools
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Hebrew (he-IL) in Android's per-app language settings
3. Tap 「קסם AI」 on the bottom bar
4. Tap 「היצירות שלי」
5. Scroll down My Artwork
6. Check the card rows

Result:
Image to Video reads 「מתמונה לסרטון」 (from image); the text tools read 「טקסט ל…」 without 「מ」.
摘要：希伯來文介面中，「圖片轉影片」多了「מ」（從），與其他兩個工具名稱句型不一致。
{16.9.0_rtm27_heb_i2v_name.jpg}

Expect Result:
Image to Video reads 「תמונה לסרטון」, in the pattern of 「טקסט לסרטון」.
摘要：「圖片轉影片」應譯為「תמונה לסרטון」。

[AI Recommendation]
Image to Video (My Artwork row, Recent page title): 「מתמונה לסרטון」 → 「תמונה לסרטון」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — HEB
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card rows 「Image to Video」, 「Text to Video」, 「Text to Image」) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/15_ISS-RTM-27/`

---
## 16. ISS-RTM-28 — SVE: Cinematic Reel Creator has two names and a model description starts lower case  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-070  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-34, TD-35. TD-34 SVE: the AI Magic card 「Cinematic Reel-skapare」 is on the walk's AI Magic screen (do-fail-20261130-110746, a recipe retry frame of the MUI-SVE-UKR walk, before TC-070), My Artwork and the Recent title read 「Filmiska reels」 (TC-070). TD-35 is another feature's string (model picker, step 18). TD-6 SVE is the same name's missing "creator"; it is covered by this entry's one-name proposal. Frames from `runs/2026-11-30-mui/screenshots/` (do-fail-20261130-110746, TC-070-myartwork, TC-070-models), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][SVE] Recent task: Cinematic Reel Creator has two names and a model description is lower case
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Swedish (sv-SE) in Android's per-app language settings
3. Tap 「Ai-magi」 on the bottom bar
4. Check the 「Cinematic Reel-skapare」 card
5. Tap 「Min konst」
6. Check the 「Filmiska reels」 row
7. Tap 「Ai-magi」 at the top of the page
8. Tap 「Bild till video」
9. Tap 「Prova nu」
10. Tap the 「Modell」 row
11. Check the Wan 3.0 description

Result:
The tool is 「Cinematic Reel-skapare」 on AI Magic, 「Filmiska reels」 on My Artwork; 「filmiska videor」 starts small.
摘要：瑞典文的 Cinematic Reel Creator 在兩處名稱不同，Wan 3.0 說明開頭小寫。
{16.9.0_rtm28_sve_aimagic_card.jpg} {16.9.0_rtm28_sve_crc_name.jpg} {16.9.0_rtm28_sve_wan_desc.jpg}

Expect Result:
One Swedish name, 「Filmisk reel-skapare」, and 「Filmiska videor」 with a capital.
摘要：名稱應統一為「Filmisk reel-skapare」，模型說明應大寫開頭。

[AI Recommendation]
Cinematic Reel Creator, AI Magic card: 「Cinematic Reel-skapare」 → 「Filmisk reel-skapare」
Cinematic Reel Creator, My Artwork row and Recent page title: 「Filmiska reels」 → 「Filmisk reel-skapare」
Model picker, Wan 3.0 description: 「filmiska videor med stark karaktärskonsekvens och livstrogna ansikten」 → 「Filmiska videor med stark karaktärskonsekvens och livstrogna ansikten」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — SVE
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (AI Magic tab and card row 「Cinematic Reel Creator」; the model tag names the model as the Image to Video picker shows it, and this spec does not draw the picker) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/16_ISS-RTM-28/`

---
## 17. ISS-RTM-29 — DAN: 「Billede til Video」 is capitalised and Regenerate reads 「Gendan」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-071  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-36, TD-37. TD-36 and TD-37 seen in the MUI-SVE-UKR walk (TC-071). TD-37 is another feature's string (result page). TD-34 DAN is not in this entry: the AI Magic card 「Cinematic Reel-skaber」 was not captured in Danish. Frames from `runs/2026-11-30-mui/screenshots/` (TC-071-myartwork, TC-071-i2v-result), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][DAN] Recent task: 「Billede til Video」 is capitalised and Regenerate reads 「Gendan」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Danish (da-DK) in Android's per-app language settings
3. Tap 「AI Magi」 on the bottom bar
4. Tap 「Mit kunstværk」
5. Check the 「Billede til Video」 row
6. Tap 「Billede til Video」
7. Tap 「Vis」 on a finished task
8. Check the button in the 「Beskrivelse」 box

Result:
Image to Video reads 「Billede til Video」 (capital V) and Regenerate reads 「Gendan」 (restore).
摘要：丹麥文介面中，「Billede til Video」的 Video 大寫，「重新生成」譯為「Gendan」（還原）。
{16.9.0_rtm29_dan_i2v_name.jpg} {16.9.0_rtm29_dan_regenerate.jpg}

Expect Result:
「Billede til video」, as 「Tekst til billede」, and 「Generér igen」 on the button.
摘要：應為「Billede til video」，按鈕應譯為「Generér igen」。

[AI Recommendation]
Image to Video (My Artwork row, Recent page title): 「Billede til Video」 → 「Billede til video」
Image / Text to Video result page, Description button: 「Gendan」 → 「Generér igen」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — DAN
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (card row 「Image to Video」; 「View」 opens the result page, which this spec does not draw) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/17_ISS-RTM-29/`

---
## 18. ISS-RTM-30 — UKR: the result page share row reads 「Фейсбук」, not 「Facebook」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-073  ·  **Reproduce:** 1/1  ·  **Verified on:** 16.9.0.2611251

> **QA note — not pasted into eBug.** TD-38. TD-38, another feature's string (result page), seen in the MUI-SVE-UKR walk (TC-073-i2v-result and -t2v-result). TD-34 UKR is not in this entry: the AI Magic card 「Творець кінематографічних роликів」 was not captured in Ukrainian. Frames from `runs/2026-11-30-mui/screenshots/` (TC-073-i2v-result), red box on each string filed. No translation sheet (REQ-002): the better wording is the run's (`mui-doubts.md`), filed under mui.md §4 *Better translations are filed*.

**Short Description:**

```
PDR-A 16.9.0 - [AIAgent][UKR] Image to Video: Result page share row reads 「Фейсбук」, not 「Facebook」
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
7. Check the share row

Result:
The share row reads 「Фейсбук」 in Cyrillic beside 「YouTube」 in Latin letters.
摘要：烏克蘭文介面中，結果頁分享列的 Facebook 被音譯為「Фейсбук」，YouTube 則保留原文。
{16.9.0_rtm30_ukr_facebook.jpg}

Expect Result:
The brand reads 「Facebook」, as 「YouTube」 does.
摘要：品牌名稱應保留原文「Facebook」。

[AI Recommendation]
Image / Text to Video result page, share row: 「Фейсбук」 → 「Facebook」

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — UKR
Spec Link: Recent Task Model Info Design Figma, 2026_10_My Artwork section, Video board (the Recent card's 「View」 opens the result page; the board's result page draws the share brands in Latin letters (「Youtube」, 「TikTok」, 「Instagram」)) -
https://www.figma.com/design/1LZzcJyrhE2DjB8a8b92rt/AI-Magic?node-id=1794-3214
<Claude Reviewed>
```

**Images:** `20261130_eBug_drafts_Recent-Task-Model-Info-MUI-Translations_16.9.0_images/18_ISS-RTM-30/`

---
## Translation doubts

15 doubts left for your call (File or Fine as is). The other doubts are drafted above, one PC-Doc entry per language (mui.md §4 *Better translations are filed*, user 2026-11-30). Why each stays here: TD-1 not filed: no screenshot of this run shows the second form (the Image to Video intro page / launcher shortcut) in CHT, CHS, JPN or KOR; the walk noted CHT 圖片轉影片 on the intro page but did not capture it; TD-19 not filed: the AI Magic card 「AI電影感運鏡」 was not captured in CHT (My Artwork and the Recent title show 「AI 電影感運鏡」); TD-3 handled in the Cinematic Reel batch; TD-6 may be an intended brand / short form; TD-20 may be an intended brand / short form; TD-22 may be an intended brand / short form; TD-9 – TD-15 and TD-18 not shown on any walk (pre-reads; the Note of a filed one would name the screen that shows it); TD-34 DAN, NOR, UKR: see its row.

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-1 | CHT, CHS, JPN, KOR | Image to Video name: card / page title (`menu_image_to_video`) vs launcher shortcut (`shortcut_demo_image_to_video`) | Image to Video | CHT 圖片生成影片 / 圖片轉影片; CHS 图像生成视频 / 图片转视频; JPN 画像から動画生成 / 写真を動画に; KOR 이미지를 비디오로 / 이미지-비디오 변환 | One feature name, two translations in each of these languages (TC-047 line 5). FRA differs only in case (Image en vidéo / Image en Vidéo). | The menu wording in both: 圖片生成影片, 图像生成视频, 画像から動画生成, 이미지를 비디오로 (FRA: Image en vidéo) |
| TD-3 | PLK | Cinematic Reel Creator name: menu card (`menu_cine_story`) vs page title (`main_title_page_4`) | Cinematic Reel Creator | Filmowe rolki / Kreator filmowych rolek | Two names for one feature; the card drops "Creator". | Kreator filmowych rolek in both |
| TD-6 | DEU, SVE, DAN, NOR, UKR | Cinematic Reel Creator name | Cinematic Reel Creator | DEU Reel Creator; SVE Filmiska reels; DAN Filmiske reels; NOR Filmatiske reels; UKR Кінематографічні рилси | DEU keeps the English words and drops "Cinematic"; the Nordic and Ukrainian names say "cinematic reels" (the output), not the tool that creates them. May be an intended short brand form. | DEU Cinematic-Reel-Ersteller (or keep the English brand in full); SVE Filmisk reelskapare; DAN Filmisk reelskaber; NOR Filmatisk reelskaper; UKR Створення кінематографічних рилсів |
| TD-9 | THA, ESM | Error title (`error_dialog_title_error_occurred`, Image to Video) | An Error Has Occurred | THA เกิดข้อผิดพลาดหนึ่งขึ้น; ESM Ocurrió un error. | THA renders "an" literally (หนึ่ง, "one error"), unnatural; ESM ends a title with a full stop, which no other language does. | THA เกิดข้อผิดพลาด; ESM Ocurrió un error |
| TD-10 | ESM | Cloud notice (I2V / Text to Image) vs My Artwork notice (`ai_video_anime_recent_task_message`) | Tasks are stored on the cloud for 1 Year… | Descargue aquellas que desee… (usted, same text as ESP) / Descarga las que quieras… (tú) | Two forms of address for the same notice in Mexican Spanish; the usted text is the Spain string copied. | Las tareas se almacenan en la nube durante 1 año. Descarga las que quieras conservar en el almacenamiento local. |
| TD-11 | HIN | Deselect All (`tti_history_deselect_all`, `project_item_deselect_all`) — short label, confirm on phone | Deselect All | सभी का चयन रद्द क | The resource text itself is cut off mid-word (करें lost its ending): a broken string, not a layout truncation. If the walk shows it, it is a Translation fail (PC-Doc), not only a doubt. | सभी का चयन रद्द करें |
| TD-12 | VIT | Retry (`Retry`, `more_retry`) — short label | Retry | Thử | Means "Try"; "again" (lại) is missing. | Thử lại |
| TD-13 | RUS | Manage (`btn_manage`, `manage`) — short label | Manage | Управляйте | Plural imperative ("you all manage!"), unusual on a button. | Управлять |
| TD-14 | ESP, RUS | Deselect All (`tti_history_deselect_all`) — short label | Deselect All | ESP Quitar todo; RUS Отменить все | Read as "remove all" / "cancel all", easy to mistake for deleting next to Delete. ESP's other resource says Anular selección de todo. | ESP Deseleccionar todo; RUS Снять выделение со всех |
| TD-15 | PTB | Retry — short label | Retry | Repetir | "Repeat"; Brazilian apps say Tentar novamente. | Tentar novamente |
| TD-18 | SVE | I2V Recent empty state (`image_to_video_recent_empty_desc`) — confirm on phone | No videos yet. Choose a template to create! | Inga videor ännu. välj en mall för att skapa en! | Lower-case 「välj」 after a full stop. | Inga videor ännu. Välj en mall för att skapa en! |
| TD-19 | CHT | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | AI電影感運鏡 (AI Magic card) / AI 電影感運鏡 (`menu_cine_story`, `main_title_page_4`) | One name written two ways (space after AI or not) on neighbouring screens; CHS and JPN keep the space everywhere. Low impact. | AI 電影感運鏡 on the card too |
| TD-20 | ESP | My Artwork row, Recent page title (`menu_cine_story`, `main_title_page_4`) | Cinematic Reel Creator | Creador de Reels | Drops "Cinematic", so the name says only "Reel creator" (as TD-6 for DEU). May be an intended short form. | Creador de reels cinematográficos |
| TD-22 | FRA, ITA | My Artwork tab bar and bottom tab (AI Magic) | AI Magic | FRA Magique IA; ITA Magic AI | FRA uses the adjective (「magical AI」) where the noun is meant; ITA keeps English words in English order, unlike every other Italian label on the screen (PTB says Magia IA). May be an intended brand form. | FRA Magie IA; ITA Magia IA |
| TD-34 | DAN, NOR, UKR | AI Magic card vs My Artwork row and Recent page title (Cinematic Reel Creator) | Cinematic Reel Creator | DAN Cinematic Reel-skaber / Filmiske reels; NOR Cinematic Reel-skaper / Filmatiske reels; UKR Творець кінематографічних роликів / Кінематографічні рилси | Not filed: the AI Magic card was not captured in these languages (only SVE's, filed in ISS-RTM-28); a walk that photographs the AI Magic page would show it. The My Artwork half alone is TD-6. | DAN Filmisk reel-skaber, NOR Filmatisk reel-skaper, UKR Творець кінематографічних рилсів, in both places |

## Reconciliation against the run

Every translation doubt of `runs/2026-11-30-mui/mui-doubts.md` (TD-1 – TD-38).

| Doubt | Where it went |
|---|---|
| TD-1 | Translation doubts — not filed: no screenshot of this run shows the second form (the Image to Video intro page / launcher shortcut) in CHT, CHS, JPN or KOR; the walk noted CHT 圖片轉影片 on the intro page but did not capture it |
| TD-2 | 14. ISS-RTM-26 (TRK) |
| TD-3 | Translation doubts — handled in the Cinematic Reel batch |
| TD-4 | 3. ISS-RTM-15 (KOR) |
| TD-5 | 6. ISS-RTM-18 (RUS) |
| TD-6 | Translation doubts — may be an intended brand / short form |
| TD-7 | 4. ISS-RTM-16 (DEU) |
| TD-8 | 9. ISS-RTM-21 (HIN) |
| TD-9 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-10 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-11 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-12 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-13 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-14 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-15 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-16 | 4. ISS-RTM-16 (DEU); 13. ISS-RTM-25 (PLK); 14. ISS-RTM-26 (TRK); (DEU, PLK, TRK all filed) |
| TD-17 | 1. ISS-RTM-13 (JPN); 2. ISS-RTM-14 (ESP); 5. ISS-RTM-17 (ITA); 7. ISS-RTM-19 (NLD); 12. ISS-RTM-24 (VIT); (ESP, ITA, VIT, NLD, JPN all filed) |
| TD-18 | Translation doubts — not shown on any walk of this run (pre-read only) |
| TD-19 | Translation doubts — not filed: the AI Magic card 「AI電影感運鏡」 was not captured in CHT (My Artwork and the Recent title show 「AI 電影感運鏡」) |
| TD-20 | Translation doubts — may be an intended brand / short form |
| TD-21 | 2. ISS-RTM-14 (ESP) |
| TD-22 | Translation doubts — may be an intended brand / short form |
| TD-23 | 5. ISS-RTM-17 (ITA) |
| TD-24 | 5. ISS-RTM-17 (ITA) |
| TD-25 | 7. ISS-RTM-19 (NLD) |
| TD-26 | 8. ISS-RTM-20 (THA) |
| TD-27 | 8. ISS-RTM-20 (THA) |
| TD-28 | 10. ISS-RTM-22 (ESM) |
| TD-29 | 11. ISS-RTM-23 (ARA) |
| TD-30 | 12. ISS-RTM-24 (VIT) |
| TD-31 | 12. ISS-RTM-24 (VIT) |
| TD-32 | 13. ISS-RTM-25 (PLK) |
| TD-33 | 15. ISS-RTM-27 (HEB) |
| TD-34 | 16. ISS-RTM-28 (SVE); DAN, NOR, UKR: Translation doubts (AI Magic card not captured) |
| TD-35 | 16. ISS-RTM-28 (SVE) |
| TD-36 | 17. ISS-RTM-29 (DAN) |
| TD-37 | 17. ISS-RTM-29 (DAN) |
| TD-38 | 18. ISS-RTM-30 (UKR) |

### Owner split

| Owner | Entries |
|---|---|
| PC-Doc | 1 – 18 (ISS-RTM-13 – ISS-RTM-30) |

### Filing order

On TR261125-0064 (16.9.0.2611251), after your decisions, in the order above (product.json language order).

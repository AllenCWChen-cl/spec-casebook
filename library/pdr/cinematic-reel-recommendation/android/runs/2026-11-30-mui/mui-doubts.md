# Translation doubts — Cinematic Reel Creator (Recommendation page), Android MUI phase 2026-11-30

Build 16.9.0.2611251, read from the APK (TC-076, no phone). No translation sheet (`mui.json` sheet null, REQ-002):
these only seem off, so they are not fails; the user picks File or Fine as is on the eBug review page.
Sources: `mui/mui-strings.json` (feature strings) and the shared sheet resources found in the same `aapt2` dump
(`ai_scene_recommendation` / `ai_video_anime_recommendation`, `ai_scene_avoid` / `ai_video_anime_avoid`,
`tooltips_dialog_btn_got_it`: the button the Language rows saw on screen, JPN 「OK」).

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-1 | KOR | Photo tips sheet button (`tooltips_dialog_btn_got_it`) | Got it | 알았음 | Clipped, note-style form that sounds blunt on a button (same string as AIGC Watermark TD-5, 2026-11-25, no decision recorded). | 확인 (or 알겠습니다) |
| TD-2 | ITA | Photo tips sheet button (`tooltips_dialog_btn_got_it`) | Got it | Fatto | Means "Done", not an acknowledgement of the tips just read (same string as AIGC Watermark TD-8, 2026-11-25, no decision recorded). | Ho capito (or OK) |
| TD-3 | JPN | Photo tips sheet, second heading | Avoid | NG | Casual 「NG」 beside the formal first heading 「推奨」; the pair reads unevenly (OK/NG or 推奨/非推奨 would match). | 非推奨 (or 避けるべき例; or 「OK」/「NG」 for both headings) |
| TD-4 | MAY | Photo tips sheet, first heading | Recommendation | Syor | 「Syor」 is formal and rare in app text; Malay apps usually say 「Cadangan」. | Cadangan |
| TD-5 | PLK | Launcher menu entry vs the feature's page title | Cinematic Reel Creator | Filmowe rolki (menu_cine_story) / Kreator filmowych rolek (main_title_page_4) | The same English name is translated two ways, so the menu and the page the user lands on name the feature differently; all other languages use one name for both. | Kreator filmowych rolek in both (or Filmowe rolki in both) |
| TD-6 | DEU | Launcher menu entry and page title | Cinematic Reel Creator | Reel Creator | Left in English and drops 「Cinematic」, while the other languages translate the name (ESP, FRA, PTB, RUS, ARA, ESM also drop 「Cinematic」 but translate the rest). | Filmischer Reel-Creator (or keep the English product name whole: Cinematic Reel Creator) |

Not a doubt: TRK 「öneri」 (lower-case first heading, `ai_scene_recommendation`) is already DRA262611P0320 (RDResolved,
PC-Doc, 2611201) and is still 「öneri」 in 2611251: cited, not listed here.

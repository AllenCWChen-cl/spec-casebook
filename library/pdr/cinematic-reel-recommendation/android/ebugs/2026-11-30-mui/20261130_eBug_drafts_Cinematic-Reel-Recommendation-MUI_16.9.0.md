# Cinematic Reel Creator (Recommendation page) (Android) — eBug drafts, MUI run (table v5), PDR-A 16.9.0 build 2611251

**Source:** pdr-spec-agent-v2 run `library/pdr/cinematic-reel-recommendation/android/runs/2026-11-30-mui/` — MUI phase of draft `drafts/20261126-111221` (table v5, TC-076), 2026-11-30, APK read only (no phone, no credits): PowerDirector 16.9.0 build 2611251 (`~/.spec-agent-v2/android/apks/2611251/`). TC-076 read the feature's 2 strings and 6 quoted shared strings × 26 languages (`mui-strings.ts`), plus the photo tips sheet's shared headings and button from the same `aapt2` dump. Tally: 1 Fail (TC-076).

**Status:** nothing filed, uploaded or commented. No entry is drafted: both findings of TC-076 are already on Android tickets.

Rules: spec-agent-v2 `ebugs.md` step 1, `references/mui.md` §4 and the spec agent v2 overlay. There is no translation sheet (`mui.json` sheet null, REQ-002), so translations were judged by the run; doubtful ones are listed below for your call (File or Fine as is), not drafted.

**What is drafted:** 0 entries. 2 findings cited (dedupe.txt), 6 translation doubts wait for your call.

---

## Already filed on Android (dedupe.txt only, not drafted)

| Finding | Rows | Ticket | Why it covers it |
|---|---|---|---|
| The chip 「View photo tips」 and the sheet sentence 「For best results with the %1$s template, follow this advice:」 have no translation in any of the 26 languages of the 2611251 APK (English shown) | TC-076 | DRA262611P0290 (RDResolved, PC-Doc, Android 2611201; Q-2) | Same two strings (`cine_story_view_photo_tips`, `cine_story_photo_tips_description`). RD's resolve note lists translations for every language, but none is in 2611251: the fix is in a later build. Verify there; no comment on the ticket. |
| Turkish first heading 「Recommendation」 reads 「öneri」 with a small first letter (`ai_scene_recommendation`, also seen on screen in R2 TC-061) | TC-076 | DRA262611P0320 (RDResolved, PC-Doc, Android 2611201) | Same string and language; still 「öneri」 in 2611251. |

## Not raised (for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| 「Create another one」 and 「No videos yet. Choose a template to create!」 (`image_to_video_*`, `recent_task_edit_another_one`, `storytelling_no_video`) | Two resources per English string translated differently in some languages (UKR 「Створити ще одну」 / 「Створіть ще один」, FAR, ESM 「Crea otro」 / 「Crear otro」); SVE 「välj」 lower case after a full stop | In the dump only because the table quotes them; they are the recent task list's and the generating page's strings (R-023 NOT TESTABLE here), judged by those features' own MUI rows. |
| Template names, descriptions and captions | CMS text, not in the APK | Checked per language by the Language rows (TC-017 – TC-075) in the full runs. |
| Placeholder %1$s | Once in every language | Kept only because the English is shown (P0290); recheck when the translations arrive. |

## Translation doubts

6 doubts from the run (`mui-doubts.md`), all from the APK review (TC-076). None is drafted: pick File or Fine as is for each on the review page. Filed ones become translation entries grouped by language set (`[MUI]` only when every language has it), BugBelong PC-Doc; Fine as is goes into the feature's knowledge as a `decision` entry.

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-1 | KOR | Photo tips sheet button (`tooltips_dialog_btn_got_it`) | Got it | 알았음 | Clipped, note-style form that sounds blunt on a button (same string as AIGC Watermark TD-5, 2026-11-25, no decision recorded). | 확인 (or 알겠습니다) |
| TD-2 | ITA | Photo tips sheet button (`tooltips_dialog_btn_got_it`) | Got it | Fatto | Means "Done", not an acknowledgement of the tips just read (same string as AIGC Watermark TD-8, 2026-11-25, no decision recorded). | Ho capito (or OK) |
| TD-3 | JPN | Photo tips sheet, second heading | Avoid | NG | Casual 「NG」 beside the formal first heading 「推奨」; the pair reads unevenly (OK/NG or 推奨/非推奨 would match). | 非推奨 (or 避けるべき例; or 「OK」/「NG」 for both headings) |
| TD-4 | MAY | Photo tips sheet, first heading | Recommendation | Syor | 「Syor」 is formal and rare in app text; Malay apps usually say 「Cadangan」. | Cadangan |
| TD-5 | PLK | Launcher menu entry vs the feature's page title | Cinematic Reel Creator | Filmowe rolki (menu_cine_story) / Kreator filmowych rolek (main_title_page_4) | The same English name is translated two ways, so the menu and the page the user lands on name the feature differently; all other languages use one name for both. | Kreator filmowych rolek in both (or Filmowe rolki in both) |
| TD-6 | DEU | Launcher menu entry and page title | Cinematic Reel Creator | Reel Creator | Left in English and drops 「Cinematic」, while the other languages translate the name (ESP, FRA, PTB, RUS, ARA, ESM also drop 「Cinematic」 but translate the rest). | Filmischer Reel-Creator (or keep the English product name whole: Cinematic Reel Creator) |

## Reconciliation against the run

Every row of the MUI phase and every translation doubt.

### Row-by-row map

| Row | Result | Where it went |
|---|---|---|
| TC-076 | Fail | cited DRA262611P0290 (chip and sentence untranslated, Q-2), DRA262611P0320 (TRK 「öneri」); doubts TD-1 – TD-6 |
| TD-1 | doubt | Translation doubts (your call) |
| TD-2 | doubt | Translation doubts (your call) |
| TD-3 | doubt | Translation doubts (your call) |
| TD-4 | doubt | Translation doubts (your call) |
| TD-5 | doubt | Translation doubts (your call) |
| TD-6 | doubt | Translation doubts (your call) |

### Owner split

| Owner | Entries |
|---|---|
| RD | — |
| PM | — |
| PC-Doc | — (doubts marked File would go here) |

### Filing order

Nothing to file unless doubts are marked File on the review page; those become translation entries (Class UI, BugBelong PC-Doc) on the TR you name.

# Recent Task Model Info Android — MUI phase report (table v3, TC-047 – TC-073)
- Build 16.9.0 (2611251), Stage, TR261125-0064. Phone Samsung SM-A5360 (Galaxy A53 5G) / Android 15 (R5CTB22S05Y).
  Account cltqauiap2@gmail.com (Google button), Free. Table v3, draft 20261126-111212, phase MUI (REQ-002; run asked
  as REQ-007). 2026-11-30 01:40–03:17Z (09:40–11:17 local). Nothing filed, commented or committed.

## Final tally
**24 Pass, 3 Fail (TC-064 ARA, TC-068 FAR, TC-069 HEB: `question`), 0 Blocked, 0 Not run.**

| Segment | Rows | Pass | Fail | Notes |
|---|---|---|---|---|
| MUI-apk (APK strings, no phone) | TC-047 | 1 | 0 | TD-1 – TD-18 |
| MUI-CHT-KOR | TC-048 – TC-052 | 5 | 0 | setup tasks (126 credits); TD-19 – TD-21; O-1 – O-5 |
| MUI-DEU-PTB | TC-053 – TC-057 | 5 | 0 | TD-22 – TD-24; O-6 (RUS tag 「…」), O-7 |
| MUI-NLD-ESM | TC-058 – TC-063 | 6 | 0 | TD-25 – TD-28; O-8, O-9 |
| MUI-ARA-HEB | TC-064 – TC-069 | 3 | 3 | RTL not mirrored (O-10); PLK Regenerate cut (O-11); TD-29 – TD-33 |
| MUI-SVE-UKR | TC-070 – TC-073 | 4 | 0 | UKR Regenerate mid-word (O-13), O-12; TD-34 – TD-38 |

**Last segment (SVE, DAN, NOR, UKR):** nothing of this feature truncated, clipped or overlapping; tags whole; cards as
tall as in English (UKR's notice takes three lines inside its box). On the result page (other feature) UKR
「Перегенерувати」 breaks mid-word (O-13), SVE 「Fullständig redigerare」 and NOR 「Generer på nytt」 fill their buttons
(O-12). The four languages name Cinematic Reel Creator differently on the AI Magic card and on My Artwork (TD-34).

**Verdict correction (orchestrator, 2026-11-30):** TC-064, TC-068 and TC-069 had been recorded Pass with the RTL layout
as an observation; their Expected 8 asks the thumbnail, tag and button to mirror, and they do not (O-10). Re-recorded
Fail `question` (problem sentence first, other lines passed, details kept).

## Fail details
| Row | Finding | eBug |
|---|---|---|
| TC-064, TC-068, TC-069 | Layout keeps the English order in ARA / FAR / HEB (text itself RTL) | Drafted 1. ISS-RTM-10, PM `[AIAgent][UX]`, Proposal: keep the app's unmirrored layout (as DRA262607-0113 / -0121, DRA262610P0316) |

Also drafted from Pass rows (other feature's result page): 2. ISS-RTM-11 `[AIAgent][PLK]` 「Wygeneruj ponownie」 cut
(TC-066, O-11), 3. ISS-RTM-12 `[AIAgent][UKR]` 「Перегенерувати」 mid-word (TC-073, O-13), both RD.

## eBug drafts: 3 entries (`ebugs/2026-11-30-mui/`)
- `20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0.md` (generator `generators/build.py`): 1 PM, 2 RD; Not
  raised; 38 translation doubts; full row map. Format check 0 errors, 0 warnings (`check.txt`). Review page
  `20261130_eBug_review_Recent-Task-Model-Info-MUI_16.9.0.html` (TR261125-0064 prefilled, confirm).
- Dedupe: no same-OS duplicate (`dedupe.txt`, `dedupe-query.txt`; pool by hand for RTL, mirror, Arabic, Hebrew,
  Regenerate, Wygeneruj, PLK, UKR, Перегенерувати).

## Translation doubts (`mui-doubts.md`, your call on the review page)
38: TD-1 – TD-18 from the APK (TD-11 – TD-15, TD-18 not shown on any walk), TD-19 – TD-38 from the walks. New this
segment: TD-34 SVE/DAN/NOR/UKR two names for Cinematic Reel Creator; TD-35 SVE Wan 3.0 description lower case; TD-36
DAN 「Billede til Video」 capital V; TD-37 DAN Regenerate 「Gendan」 (= restore); TD-38 UKR 「Фейсбук」.

## Observations (`observations.md`, O-1 … O-13)
O-10 RTL, O-11 / O-13 drafted; O-12 tight buttons; O-6 settles Q-4; O-7 / O-12 Model row late after a language launch
(44 s on SVE); others noted in the drafts' Not raised table.

## Open questions
The MUI rows assert R-080 / R-081 (no Q-id). Touched: **Q-4** (tag width) — determined by TC-056 (RUS tag cut with 「…」
23 px short of 「View」, never touching it), `question-status.json`. Q-1 – Q-3, Q-5, Q-9, Q-10 are outside this phase
and keep their R1 status. The RTL point has no Q-id; it is filed as ISS-RTM-10 (PM). Nothing left open by this phase.

## Knowledge
Inbox and observations processed by a fresh subagent: I-003 filed as KF-009 (aigc-watermark); added KP-146 – KP-154
(KP-151 RTL layout not mirrored, `observed`), KF-005; KP-067 changed and verified; KF-004, KP-123 verified.

## Coverage
No coverage page built: the MUI walks press only controls R1 already covers.

## Credits
29068 → 28942 in MUI-CHT-KOR (the five walk tasks, 126 credits); 28942 at every later segment (logcat totalRemain
11:16 local).

## Time and tokens
- `run-log.ts time`: wall 1 h 37 m (01:40:25–03:17:35Z), test 1 h 37 m, idle 0. Per segment: CHT-KOR 34 m (incl.
  task setup), DEU-PTB 16 m, NLD-ESM 18 m, ARA-HEB 12 m, SVE-UKR 18 m.
- Tokens (`token-usage.ts --since 01:35Z`, orchestrator session 85daf3c1 and its 7 subagents; that session also ran
  the Cinematic Reel Recommendation MUI run, so this overstates): 458 messages, input 1.0 k, cache write 1.24 M,
  cache read 70.1 M, output 226 k.
- Usage card at the end: 5-hour 45 %, weekly 8 % (Team seat 6.25×; shared account) — `runs/usage.jsonl`.

## Media
Not trimmed: an MUI run is not a full run, so R1 keeps its media (AGENTS.md *Local run media*).

## Phone left
PowerDirector on AI Magic in English (per-app locale reset, system en-US read back), Stage, cltqauiap2 signed in,
the five walk tasks kept. logcat capture stopped; two Appium servers (4724, 4725) left alone.

# Review decisions — Reel Creator Android design check, 2026-12-07 (pasted verbatim by the user)

Account: ALLENCW_CHEN
Method: API
Source tag: [AIAgent]
TRCode: TR261204-0027

| # | ISS | Sev | Belong | Type | Action | Short Description | Note |
|---|---|---|---|---|---|---|---|
| F-1 | ISS-RC-01 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media title is 20 sp Bold and 11 pt further right, not 18 pt Medium |  |
| F-2 | ISS-RC-02 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media title reads the prompt (「Select 6 photos」), not 「Add Media」 |  |
| F-3 | ISS-RC-03 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media type buttons (All / Video / Photo) are 45 pt tall, not 54 pt |  |
| F-4 | ISS-RC-04 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media draws a grey divider under the title bar |  |
| F-5 | ISS-RC-05 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media selection number is 25 sp Bold 「1」, not 16 pt Medium 「01」 |  |
| F-6 | ISS-RC-06 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media 「Next」 is Regular (400), not Medium (500) |  |
| F-7 | ISS-RC-07 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media limit messages show as system toasts at the bottom, not in-app |  |
| F-8 | ISS-RC-08 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media grid video durations are 12 sp Regular, not 11 pt Medium |  |
| F-9 | ISS-RC-09 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media tray thumbnail durations are 9 sp Regular, not 11 pt Medium |  |
| F-10 | ISS-RC-10 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media tray counter is 15 sp white, not 12 pt grey |  |
| F-11 | ISS-RC-11 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media grid shows no 「Unsupported File Format」 label on a refused file |  |
| F-12 | ISS-RC-12 | 3 | RD | UX | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview media ✕ has a 10 × 8 pt touch area; taps on it miss | 可以點的範圍太小應該是UX的問題, 感覺不會是UI的問題 |
| F-13 | ISS-RC-13 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Reel Creator credit pill is 62 pt wide, about 2 pt tighter around the number |  |
| F-14 | ISS-RC-14 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview 「Generate」 label sits 4 pt right of the button's centre |  |
| F-15 | ISS-RC-15 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview Language reads 「English (United States)」, not 「English」 |  |
| F-16 | ISS-RC-16 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Preview media grid tiles are 55 pt, not 60 pt; grid ends short of the margin |  |
| F-17 | ISS-RC-17 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Recent Task card thumbnail is 88 pt, text column 12 pt left of the Design |  |
| F-18 | ISS-RC-18 | 3 | PM | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Launcher Reel Creator tile has no 「NEW」 badge |  |
| F-19 | ISS-RC-19 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Completion banner shows a different, smaller icon; text starts 4 pt closer |  |
| F-20 | ISS-RC-20 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Result quick action tiles are 65 pt wide, not 72 pt; labels shift left |  |
| F-21 | ISS-RC-21 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Result quick action labels are white, not #CCD5E1 |  |
| F-22 | ISS-RC-22 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback consent drops 「us」: 「agree to send your feedback」 |  |
| F-23 | ISS-RC-23 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback fields have no border; text 11 pt from the edge, not 16 pt |  |
| F-24 | ISS-RC-24 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback 「Attach Screenshots (Images)」 is 14 sp, not 16 pt |  |
| F-25 | ISS-RC-25 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback 「Submit」 is 14 sp, not 17 pt; disabled grey #8C8C8C |  |
| F-26 | ISS-RC-26 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Send Feedback title and tabs are Bold (700), not Medium (500) |  |
| F-27 | ISS-RC-27 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Credit page 「My Credits」 is Medium (500), not Regular (400) |  |
| F-28 | ISS-RC-28 | 3 | RD | UI | file | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: 「What is Reel Creator?」 demo video is 283 pt wide, not 311 pt |  |

User request with the decisions: 「發Bug之前再確認一次這些問題有沒有發過」 (re-check every entry against the pool before filing).

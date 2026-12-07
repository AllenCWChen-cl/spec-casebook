# Reel Creator — AI Transition Android — R1 eBugs filed 2026-12-07

Creator ETHAN_HSU (read back) · method API (create + attachment upload) · source tag [AIAgent] · TR [TR261204-0027](https://ecl.cyberlink.com/IF3/tr/BPM/FormView/TR261204-0027) · 17.0.0 build 2612041 (TR header 「17.0.0.2612041 (Deluxe)」, PowerDirector Mobile for Android, re-read before filing) · Stage server · template Generic v17.0 (23178), the TR's own · due 2026-12-16 (the TR's due date) · decisions: `decisions.md` (user, 2026-12-07)

Round R1 (`runs/2026-12-04-r1-full/report.md`).

**Reviewer changes against the drafts:** ISS-RCAT-02 S4 → S3, ISS-RCAT-03 S4 → S3, ISS-RCAT-05 S3 → S2 (written into the drafts and `review.json`; review page rebuilt with `ebug-review.ts`). Short Descriptions, owners and types as drafted.

**Read back:** Creator, severity, belong, type tag in the Short Description, TR, version 17.0.0, build 2612041 and template match what was sent; every attachment is on its page (`ecl_if3.py files`). Status 「BugNeedReview」. Format check before filing: 0 errors, 0 warnings (red boxes on all 15 frames, `upload_filing/`). Dedupe re-run just before filing (`dedupe.txt`, last block): no new same-OS match; the 11 findings listed there as matching open DRA262612P0080 – P0089 / DRA262611P0422 stay unfiled. No existing ticket was commented on. Q-7 → DRA262612P0091 (`question-status.json`).

**Still to do on the web form:** OS Language (the API cannot set it).

| BugCode | Card | Sev | Belong | Type | Files | Short Description |
|---|---|---|---|---|---|---|
| [DRA262612P0090](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0090) | F-1 ISS-RCAT-01 | 3 | RD | UI | 2 | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Add Media panel reads 「N clips selected」, not 「Select … photos (n/max)」 |
| [DRA262612P0091](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0091) | F-2 ISS-RCAT-02 | 3 | PM | UX | 1 | PDR-A 17.0.0 - [AIAgent][UX] Reel Creator: Template preview frame does not follow a fast timeline drag |
| [DRA262612P0092](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0092) | F-3 ISS-RCAT-03 | 3 | RD | UI | 1 | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Template preview flashes a black page before the cover picture |
| [DRA262612P0093](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0093) | F-4 ISS-RCAT-04 | 3 | RD | UI | 2 | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: New task card shows 「Retry」 for about 1 s before 「Processing…」 |
| [DRA262612P0094](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0094) | F-5 ISS-RCAT-05 | 2 | RD | Functional | 2 | PDR-A 17.0.0 - [AIAgent] Reel Creator: Task card stays at 「7 minutes left…」 and half progress for 9.5 min |
| [DRA262612P0095](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0095) | F-6 ISS-RCAT-06 | 2 | RD | Functional | 2 | PDR-A 17.0.0 - [AIAgent] Reel Creator: Leaving Recent Task during upload stops the task until Recent Task is reopened |
| [DRA262612P0096](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0096) | F-7 ISS-RCAT-07 | 2 | RD | Functional | 3 | PDR-A 17.0.0 - [AIAgent] Reel Creator: Offline task card never shows 「Retry」 and stays 「Processing…」 after reconnecting |
| [DRA262612P0097](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0097) | F-8 ISS-RCAT-08 | 3 | RD | UI | 1 | PDR-A 17.0.0 - [AIAgent][UI] Reel Creator: Result page 「Share to」 lacks 「IG Reels」 and 「Instagram」 |
| [DRA262612P0098](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0098) | F-9 ISS-RCAT-09 | 3 | RD | Functional | 2 | PDR-A 17.0.0 - [AIAgent] Reel Creator: Back from 「Add Text」 / 「Edit Music」 goes to Recent Task, not the result page |
| [DRA262612P0099](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0099) | F-10 ISS-RCAT-10 | 3 | RD | Functional | 1 | PDR-A 17.0.0 - [AIAgent] Reel Creator: Send Feedback from the result page attaches no result screenshot |
| [DRA262612P0100](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0100) | F-11 ISS-RCAT-11 | 3 | RD | Functional | 3 | PDR-A 17.0.0 - [AIAgent] Reel Creator: Generation error shows 「Try Different Content」 for photos that generate fine |

| Feature | Platform | AI Found # | Created # | Known # |
|---|---|---|---|---|
| Reel Creator — AI Transition | Android | 22 | 11 | 11 |

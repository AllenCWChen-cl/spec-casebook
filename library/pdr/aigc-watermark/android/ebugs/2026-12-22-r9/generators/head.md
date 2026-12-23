# AIGC Watermark (Android) — eBug drafts, round R9 (full run, table v10, current run format), PDR-A 17.0.0 build 2612161

**Source:** pdr-spec-agent-v2 run `library/pdr/aigc-watermark/android/runs/2026-12-22-r9-full/` — round R9 of draft `drafts/20261201-130000` (approved v10 table, 333 rows, MUI aside; REQ-062), 2026-12-22 09:03 → 17:08 (UTC+8) on Samsung SM-A5560 / adb R5CXA1FBTFJ, Android 17, build 17.0.0 (2612161, TR261216-0056), Stage server, account qaapp.pdra@gmail.com (Pro test subscription, bought again on the Play test sheet when it lapsed). Tally: 251 Pass, 52 Fail (4 carried, not run), 30 Blocked (see `runs/2026-12-22-r9-full/report.md`).

**Status:** drafts only, nothing filed and no ticket commented on. Filing waits for the reviewer's decisions, the account and the TR (TR261216-0056, build 17.0.0.2612161). This batch replaces the R8, R7 and R6 batches (`ebugs/2026-12-21-r8/`, `2026-12-19-r7/`, `2026-12-18-r6/`), same build, none reviewed nor filed: review this one only.

**What is drafted:** 12 entries, all RD. Six are new: ISS-AWA-52 (a clip also lands in other saved projects, S2), ISS-AWA-53 (Talking Avatar saved darker and redder), ISS-AWA-54 (credit pack 12 min late with no message), ISS-AWA-55 (paused song does not play again), ISS-AWA-56 (Text to Image history Back, intermittent) and ISS-AWA-57 (Generate without its price). ISS-AWA-42 is redrafted with its cause. Kept from earlier batches: ISS-AWA-50, 51, 32 and 45 (seen again on R9) and ISS-AWA-44 (R6 only).

**What left the batch:** ISS-AWA-31 (Video Edit by Chat placement), ISS-AWA-17 (songs without C2PA) and the PIP Photo style tabs of TC-330 / TC-336 are questions for PM, not defects: since 2026-12-22 a clarification alone goes to Knowledge Center (`preferences/ebugs.md`). ISS-AWA-46 did not reproduce on R8 or R9. See *Not raised*.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

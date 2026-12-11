# Generate and credits

## KF-005 Short of credits on Free, Generate opens the Pro paywall
- kind: fact · platform: android · use: analysis, run, ebug · tags: credits, paywall, tier, free
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-7 (R1-c, TC-059; which page is intended is not in the spec, for PM); Reel Creator Opus Android run 2026-12-07-recheck-questions O-1 (Travel Recap, 77 < 90; inbox I-067); Reel Creator Opus Android run 2026-12-10-mui (Free, every Generate opened the paywall); Reel Creator AI Transition Android run 2026-12-10-mui (every Generate opened My Credits, tier not recorded); Reel Creator AI Transition Android run 2026-12-10-r3-full R3-c TC-059, TC-061, TC-132 (Selfie Shake ◆36, balance 25) · verified: 17.0.0 build 2612081 (2026-12-10)

With too few credits (41 < 54) 「Generate」 on a Free account opens the 「PowerDirector Pro」 subscription paywall; on Pro
it opens the credit page (My Credits). The paywall's ‹ (`[AID]IAP_Back`) returns to the preview page with the picked
media kept, no task and no charge. Note the tier with every short-of-credits result.
On 2612081 the paywall read NT$1190/Year, NT$240/Month; system Back returns as ‹ does.

## KF-006 A generation can be refused as a content violation and pass on retry
- kind: quirk · platform: android · use: run, ebug · tags: generation, failure, moderation, refund, logs
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-10a (R1-d, TC-091, ISS-RCAT-11; inbox I-064); Reel Creator AI Transition Android run 2026-12-11-r2-full TC-084 (Travel Recap refused once, +90 at once, retry generated; inbox I-193) · verified: 17.0.0 build 2612101 (2026-12-11)

A Travel Recap task ended after ~3.5 min with 「View Details」 and 「Try Different Content / Credits have been refunded. Your
content may violate our terms of service…」 on photos that generated before and again on retry; logcat has only
`applyEffect status: Error null`. The ledger shows 「Generation failed, credits returned +90」. Retry once before
treating it as moderation (compare KP-120).

## KF-007 An AI Transition result's 「Share to」 row
- kind: fact · platform: android · use: analysis, run · tags: result, share, quick-actions · authority: observed
- source: Reel Creator Opus Android run 2026-12-07-recheck-questions O-4 (Travel Recap result, beside TC-072; 2612041: YouTube, TikTok, Facebook, More); corrected by Reel Creator AI Transition Android run 2026-12-10-r3-full O-2, TC-050, TC-076 · verified: 17.0.0 build 2612081 (2026-12-10)

On 2612081 the result page's 「Share to」 reads YouTube, TikTok, Instagram, WhatsApp, Facebook, More (no Shorts or IG
Reels: DRA262611P0422, DRA262612P0097). YouTube first shows 「Before sharing to YouTube」; Instagram opens the system share
sheet with Instagram targets only; TikTok asks its own photo permission, then opens its editor. 「Quick actions」 has a
fifth 「Add Sticker」 (2612041). A 「Photos & Videos」 reel's result is specified differently: read each family's own.

## KF-012 Recent Task polls a reel only while it is open
- kind: fact · platform: android · use: run · tags: generation, recent-task, timing, logs, notification
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full O-4, TC-056, TC-062; extended by the same run's R3-e TC-069, TC-070, TC-071 · verified: 17.0.0 build 2612081 (2026-12-11)

The app asks the server for a task's progress (every ~5 s) only while Recent Task is the current page: it stops when
another page, the Launcher included, is opened, and resumes on reopening. Sent to the background on Recent Task it
went on polling for ~3.5 min, then stopped. When not polling, the completion notice (and the system notification in the
background) comes with the FCM push at the server's completion, and the file downloads only when the notice's View or
Recent Task is opened (swiped away: at the next launch). Time a generation from the push (FcmInstanceIDService Msg) or
`applyEffect status: Done`, not from the card. Compare reel-creator-opus KF-021.

## KF-013 Send Feedback from a Reel Creator result
- kind: fact · platform: android · use: analysis, run, ebug · tags: result, feedback, form
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full R3-c TC-079 · verified: 17.0.0 build 2612081 (2026-12-10)

The feedback icon (!) opens 「Send Feedback」 on 「AI Issues」 (tabs General, AI Issues, Order Problems), Contact Information
prefilled with the account's e-mail and 「1. AI Feature Name*」 with 「Reel Creator」, 「Submit」 disabled until filled. On
2612041 「Attach Screenshots (Images)」 had a ＋ tile and 「0 MB of 5 MB used」; on 2612081 nothing is under the label
(DRA262612P0099, draft ISS-RCAT-14 held).

## KF-014 Selfie Shake needs real selfies to test photo use
- kind: quirk · platform: android · use: run · tags: generation, test-data, selfie-shake
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full O-5, TC-058 (question for PM) · verified: 17.0.0 build 2612081 (2026-12-10)

Fed test-pattern photos, Selfie Shake invents a person and uses each photo as a backdrop (one shot per photo, pick
order); one run used only two of the four. A row checking that every photo is used needs real selfies.

## KF-015 A Transitions generation over 5 minutes on Stage is recorded, not filed
- kind: decision · platform: android · use: analysis, run, ebug · tags: generation, timing, performance, stage, selfie-shake
- source: user 2026-12-11 (chat, eBug review of round R3, ISS-RCAT-15 / TC-080 not filed; REQ-013); times: Reel Creator AI Transition Android run 2026-12-10-r3-full R3-e TC-080 (A53, 2612081)

On Stage a Transitions generation over KP-140's 5 minutes is not filed as an eBug: its time is recorded, and TC-080's
5-minute limit is reported as a measured time. Five Selfie Shake generations in a row (4 photos, ◆36, 2026-12-11) took
3:53, 3:58, 5:14, 5:57 and 8:17, about 5 min 28 s on average (KP-246).

# Generate and credits

## KF-005 Short of credits on Free, Generate opens the Pro paywall
- kind: fact · platform: android · use: analysis, run, ebug · tags: credits, paywall, tier, free
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-7 (R1-c, TC-059; which page is intended is not in the spec, for PM) · verified: 17.0.0 build 2612041 (2026-12-07)

With too few credits (41 < 54) 「Generate」 on a Free account opens the 「PowerDirector Pro」 subscription paywall; on Pro
it opens the credit page (My Credits). Note the tier with every short-of-credits result.

## KF-006 A generation can be refused as a content violation and pass on retry
- kind: quirk · platform: android · use: run, ebug · tags: generation, failure, moderation, refund, logs
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-10a (R1-d, TC-091, ISS-RCAT-11; inbox I-064) · verified: 17.0.0 build 2612041 (2026-12-07)

A Travel Recap task ended after ~3.5 min with 「View Details」 and 「Try Different Content / Credits have been refunded. Your
content may violate our terms of service…」 on photos that generated before and again on retry; logcat has only
`applyEffect status: Error null`. The ledger shows 「Generation failed, credits returned +90」. Retry once before
treating it as moderation (compare KP-120).

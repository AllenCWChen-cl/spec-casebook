# Credits

## KP-017 Credit Detail lists every AI use with feature name and amounts
- kind: rule · platform: android · use: analysis, run, ebug · tags: credits, detail, refund · authority: team
- source: PHD domain confirmed-rules.md K36a (user, 2026-10-15); seen on creative-reel run 2026-11-17-r1 TC-118 – TC-120 (entries named 「Reel Creator」) · aka: K36a · verified: 20.19.0 (90201901) (2026-11-18)

After the Generate flow of any credit-using AI feature ends, Buy Credit › Detail (top right) lists the use under the
right feature name with the credits deducted and any refunded, amounts correct. Check the Detail entry, not only the
balance; a refund is required only when one happens.

## KP-018 Credit Auto Pass keeps its own name in the Detail
- kind: rule · platform: android · tags: credits, detail, credit-auto-pass · authority: spec
- source: PHD domain confirmed-rules.md K36d (PHA262026-0199) · aka: K36d

Credit Auto Pass shows its own name in the credit detail, never 「Yearly Credit Bonus」 (server-side copy).

## KP-019 A burst of Generate taps charges once
- kind: rule · platform: android · tags: credits, generate, rapid-tap · authority: spec
- source: PHD domain confirmed-rules.md K30 (PHA262026-0418); seen on creative-reel run 2026-11-17-r1 TC-117 · aka: K30 · verified: 20.19.0 (90201901) (2026-11-18)

Once the first Generate is accepted, further taps are blocked until the job takes over, including the gap before the
loading indicator appears: one charge, one result (seen on AI Expand).

## KP-020 Blue credit button opens Buy Credit
- kind: rule · platform: android · use: analysis, run, ebug · tags: credits, credit-button · authority: team
- source: PHD domain confirmed-rules.md K75 (user, 2026-11-03); seen on creative-reel run 2026-11-17-r1 TC-008 · aka: K75 · verified: 20.19.0 (90201901) (2026-11-18)

AI features show a blue button holding the current credit balance and a [+]; tapping it opens the Buy Credit page.
The balance shown must match the account's.

## KP-021 Premium chat quota is higher, not unlimited
- kind: rule · platform: android · tags: premium, agent, copy · authority: spec
- source: PHD domain confirmed-rules.md / decisions.md K44 (PHA262026-0351) · aka: K44

Premium chat copy promises a higher chat quota under normal server conditions, never 「unlimited」. No fixed number is
the rule (30 appeared once): do not assert one.

## KP-022 Credit costs seen on iOS 20.15
- kind: fact · platform: ios · tags: credits, price
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

AI Removal (generative) 5, AI Replace (Describe text) 2, AI Creative Studio (GPT-Image-2) 6, AI Try-On 3 (badge), as
charged to a VIP account. Version-bound.

## KP-023 AI Enhance badge says 5 but VIP is charged 0
- kind: quirk · platform: ios · tags: credits, price, vip, ai-enhance
- source: PHDi exploration editor-navigation-map.md ISS-01 (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

The displayed price does not always equal the actual charge for VIP: match the ledger, not the badge.

## KP-149 Credit costs seen on Android 20.19.5
- kind: fact · platform: android · use: analysis, run · tags: credits, price, removal, ai-enhance
- source: swipe-collage run 2026-12-02-r2-pixel8a O-11, O-23, R2-c, R2-f, R2-g (Pixel 8a, Test Server; log getCreditHistory) · verified: 20.19.5 (90201950) (2026-12-02)

Premium (「Set to subscriber」 on): Removal 2 (ledger ObjectRemovalV2 −2), Standard Enhance 0, Advanced Enhance 6
(PhotoEnhanceV2 −6). Free: Removal (no price shown, 「VIP FREE TRIAL」 badge after a removal) and Standard Enhance cost
nothing. Version-bound: check the ledger, not this list.

## KP-150 AI Edit Agent charges at once; Free has 3 lifetime chats
- kind: fact · platform: android · use: analysis, run · tags: credits, price, agent
- source: tr-verify run 2026-11-25-tr261124-0075-verify segment B (S23; inbox I-013, one observation)

An Edit Agent image request charges 6 credits at once with no cost dialog; a video request shows one (4 credits per
second). A Free user gets 3 Edit Agent chats in all; 「Set to subscriber」 lifts the limit.

# DRA262611P0085 recheck — 2026-11-30, 16.9.0.2611251, SM-A5360, Stage, cltqauiap2 (Pro test subscription bought 17:28)

Asked by RD (Wayne Wu) after server-side tests showed Sharp ("hd") and Natural differ.
Clip ve-real-000320-720p30 (3.2 s), Professional, 30fps, 1080p, whole clip, 16 credits each.

| Task | Sent | Upload ID | Sobel edge | Laplacian var |
|---|---|---|---|---|
| Natural | 17:30:04 | Venh/source/Credit/91749407 | 20.32 | 93 |
| Sharp | 17:37:14 | Venh/source/Credit/91749423 | 23.07 | 239 |

Natural vs Sharp PSNR 36.55 dB (RD's server pair 36.35 dB; R1 on 2611091: 43.45 dB, both sharp, edge 23.25).
Result: fixed on 2611251. Professional Natural is now the softer style; on 2611091 it came back as sharp as Sharp.
Logcat has no style parameter. results/ holds both results and a 2x crop (top R1 Natural | Sharp, bottom 2611251 Natural | Sharp).

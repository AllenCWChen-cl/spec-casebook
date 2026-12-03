# AI Enhance — all scenarios on GPT Image 2.5 sunburst (Kanban), Pixel 8a, 2026-12-01

- App: PhotoDirector Android 20.19.5 (installed 2026-12-01 10:03), Test Server, VIP (paid), Pixel 8a 42201JEKB02229
- Source: one portrait from the PhotoDirector sample album (first tile); entry Home › AI Enhance, then Edit room › Enhance › AI Enhance for each re-entry
- Evidence: `screenshots/` (per scenario), `screenshots/contact_face_crop.png`, `logs/logcat.txt`, `batch_results.json`

| Tab | Scenario | Result | Time | Credits | Client actionId | payload style_id / mode |
|---|---|---|---|---|---|---|
| Advanced | General | Pass | ~38 s | 1545→1539 (6) | genimage_1_img_openai_gptimage2.5sunburst | Style_003_Custom_AIImageEnhancement_gpt-image-2.5-sunburst / general |
| Advanced | Portrait | Pass | 41 s | 1539→1533 (6) | same | same / portrait |
| Advanced | Anime | Pass | 38 s | 1533→1527 (6) | same | same / anime |
| Advanced | Product | Pass | 41 s | 1527→1521 (6) | same | same / product |
| Advanced | Scenery | Pass | 31 s | 1521→1515 (6) | same | same / scene |
| Advanced | Pets | Pass | 36 s | 1515→1509 (6) | same | same / pets |
| Advanced | Concert | Pass | 36 s | 1509→1503 (6) | same | same / concerts |
| Standard | General | Done (not GPT) | 18 s | 0 | none logged | no applyEffect; "Creating Your AI Image" |
| Standard | Portrait | Done (not GPT) | 13 s | 0 | none logged | no applyEffect |

Ledger: 1545 → 1503 = 42 = 7 × 6, one charge per Advanced generation, no retries, no failures.
Every Advanced result kept the face, hair, jewellery and clothes, with sharper texture; scenarios differ only slightly on
this one portrait (Anime/Product/Scenery/Pets/Concert were not judged on matching subjects).

Not verifiable from the client: "medium quality" (the payload carries no quality field; it would be inside the server's
style `Style_003_…_gpt-image-2.5-sunburst`).

Observation (not filed): after one Advanced enhance, every scenario's button stays 「Enhanced」 (disabled) until AI
Enhance is closed and reopened; a second scenario on the same photo needs a re-entry.

Tooling failures (mine, not the app): two batches stopped before Generate because the script matched Android's root
`content` view instead of the button; fixed and re-run; screenshots kept in `screenshots/_tooling/`.

# Crash hunt — AI Removal and Batch Edit, Pixel 8a (2026-11-30)

Phone: Pixel 8a (42201JEKB02229, Android 16). PhotoDirector 20.19.0 (90201902), Test Server, Premium (`subscription_plan: paid`), 0 credits.

## Crash 1 — AI Removal, native SIGSEGV (reproduced 1 time in about 17 tries)
- 14:33:34 pid 12900, thread `DefaultDispatch`, SIGSEGV SEGV_MAPERR, pc = lr = 0x73c95dee0c `<unknown>`
  (Instruction Abort: jumped into unmapped code; 1 frame only). Logs: `crash1/crash-buffer.txt`, `crash1/logcat-around.txt`.
- 0.35 s before it: `InstanceSegmentationObject released!! / unInit / destructor` (33.882) after Init and Decode at 33.54–33.87.
- Steps leading to it (first launch of AI Removal on this phone; the local-removal asset was still downloading):
  1. Launcher › AI Removal › photo (Sample Photos, yellow-background woman) › Try First.
  2. PRO (GenAI) off, Smart Select › Box around the notebook; Back during the selection spinner, then Keep.
  3. Remove → "Downloading Asset 4%"; Home, reopen the app from the launcher icon, Back → Keep (removal done).
  4. Undo/Redo tapped 8 times quickly; Box over the face, Remove, Undo ×2 and Redo while it ran.
  5. While the removal spinner was still shown: tap Manual, One-Tap and Smart Select tabs, then Back → app closed (crash).
- Not reproduced afterwards: the same sequence ×6 warm, ×5 cold start, leaving during selection ×5, Wire Removal
  and Manual brush with interrupts. Once the model is cached the removal takes < 0.5 s on the Pixel 8a, so the
  window is small; the first-run (asset download + Home during download) state may be needed.

## No crash
- Wire Removal (Sample Photos tram): detect, Remove, Undo/Redo, tab switches, Back, Home/Recents ×4.
- Manual brush Remove with ✓ during processing.
- GAI removal not run: 2 credits each, account has 0 («Get Credit Refilled!»).
- Batch Edit, 10 photos (4000×3000 to 427×640): AI Enhance (Home 20 s, Recents, Back ×3, Retry Failed), Adjustments
  Auto + Apply to all (photo switching, slider, Undo/Redo, Home), Crop Square + Rotate + Apply to all, Save 10 photos,
  second batch Auto + ✓ + Save + Home at once.

## Other observations (not crashes)
- Batch AI Enhance: 1 of 10 failed «Connection lost» twice (SocketTimeoutException in `PhotoAnalyzeRepository.doEnhance`,
  then `UnknownHostException` for the S3 upload host); the third retry took 210 s and succeeded. The phone's Wi-Fi was slow
  (DNS ≈ 12 s, 8.8.8.8 unreachable), so this is treated as the network, not the app.
- `SocketException: Software caused connection abort` right when the app came back from 20 s in the background during
  batch Enhance; the batch kept going.

## GAI removal (added 15:03–15:20)
- Credits: 3 free daily bonus, then one test purchase of 50 credits (`phd_50_credit_paiduser`, Google Play
  "Test card, always approves", "This is a test order"); upsell for 100 declined. Balance 53 → 47 (3 generations charged).
- Manual brush + Generate with interrupts: tab switches, Undo/Redo, PRO toggled twice, Back (ignored while generating),
  Home 1 s / 10 s / 25 s, Recents, ✗ and ✓ during generation, Undo/Redo ×5 right as the result arrived; Smart Select
  box + Generate with the first crash's sequence ×4. No crash.
- «Error — An error has occurred. Please try again later.» once, after 25 s in the background: the log says
  `applyObjectRemoval fail -> Unable to resolve host "demo.myedit.online"` (the same flaky Wi-Fi DNS); no credit was
  charged for it. Later generations in the loop mostly did not finish because of the network.

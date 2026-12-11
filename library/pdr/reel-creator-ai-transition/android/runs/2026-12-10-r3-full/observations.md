# Observations — R3 (17.0.0 2612081, Samsung A53 R5CT32Q3WQN)

- **O-1 (TC-012; R3-a 2026-12-10 20:45).** A card that is not first in its row opens on a still cover with no timeline
  bar: Outfit Recap (Transitions' 2nd) and Handheld Camera (Cinematic's 2nd); two screenshots 3 s apart are identical
  (difference 0) while media volume is 8. Known: DRA262612P0137 (Opus R4 O-2), still on 2612081. Evidence:
  recordings/frames/TC-012.png, screenshots/O1-a.png, O1-b.png.

- **O-2 (TC-050; R3-b 2026-12-10 22:03).** After 「Generate」 on Selfie Shake and 「View」 on the finished task, system Back
  went result → Recent Task → Reel Creator Home (pill 109) → Add Media 「Select 4 photos」 → Reel Creator Home again: the
  Home sits twice in the back stack with the template's Add Media between them. For R3-c's Recent Task / Back rows
  to check; not judged here. The result page's 「Share to」 read YouTube, TikTok, Instagram, WhatsApp, Facebook (KF-007
  on 2612041: YouTube, TikTok, Facebook, More). Evidence: screenshots/TC-050-s2c.png, activity.log 22:03.
- **O-3 (TC-030; R3-b 21:24).** The Add Media bottom panel keeps the removed photo's thumbnail after ✕ (stacked
  pickerStoryboardItemThumbnail views); recorded as TC-030's Fail. The preview page still gets the right photos
  (TC-029 step 3). Evidence: screenshots/TC-030-repro.png.
- **O-4 (TC-056 / TC-062; R3-c 22:10–22:16).** Micro Cinema's card said 「14 minutes left…」, then stood at 「7 minutes
  left…」 with the bar at 50 % until the end (the server answered 「Applying 50」 every 5 s); generation took 4 min 47 s.
  While Recent Task was left the app stopped polling (22:11:32) and resumed on reopen (22:13:57); with the app swiped
  away the push came at 22:15:21.9 and the file downloaded only at relaunch (22:16:53). Selfie Shake 02 (22:39–22:42)
  instead moved its bar at every read and said 3 → 2 → 1 minutes. Recorded in TC-062 (DRA262612P0094). Evidence:
  screenshots/TC-056-*.png, TC-062-s1.png, logs/.live logcat.
- **O-5 (TC-058; R3-c 22:45).** Selfie Shake with non-selfie test patterns generates a person: Selfie Shake 02 shows one
  shot per photo (its colour as the backdrop, pick order); Selfie Shake 01 used only photos 1 and 4 (pink and olive
  absent). Recorded as TC-058 (question). Evidence: screenshots/TC-058-frames.png, TC-058-frames-01.png.
- **O-6 (launch; R3-c 22:07).** A cold start on this Free account showed the AI Mini Drama intro carousel (✕ at the
  top-left) and then the PowerDirector Pro paywall before the Launcher; neither is in this feature's spec.

# Fix verification on the S23: PHA262026P0182 (AI Removal crash) and PHA262026P0177 (Camera preview stuck)

Phone: Samsung S23 (SM-S9110, RFCW2198L7B, Android 16), Test Server. Build installed 2026-11-30 15:09:
PhotoDirector 20.19.1 (versionCode 90201910). Both bugs say "fixed in 20.19.1.v202611301406". The build string was
not read inside the app. Both were requested by the user in chat (2026-11-30). No QR or eBug was filed.

## PHA262026P0182: AI Removal SIGSEGV (TR261124-0075, filed on the Pixel 8a)

RD note: "Since 20.19.0 every SAM selection created an InstanceSegmentationObject and called delete(). The destructor
dlcloses libinstancesegmentation.so while TBB workers are still running, so a worker jumps into unmapped code. On the
SM-A1760 it crashed on the 9th new/segment/delete cycle." Fix: one decoder for the whole process, Init → segment →
unInit for each selection, no delete(), decode() synchronized. RD's repro: stay in the removal room and keep using
Smart Select. Impact: removal room only.

Photo: 00PDR-A, two women (S23 has no Sample Photos album). The bug's own photo was not used.

- RD's repro: 60 Smart Select Box selections in one removal visit, from a cold start, with Clear between them. Every
  10th round put two selections back to back. **No crash** (pid 11187 the whole time).
- The log shows the fix pattern: the module loaded once and the constructor ran once, followed by 60 × Init → Decode
  → unInit / released. **No destructor ran.**
- Original sequence (Remove, Undo ×2, Redo, Manual / One-Tap / Smart Select tabs, Back while the removal was still
  processing). The removal takes about 1–2 s on the S23. It ran 1 + 7 times on the first visit and 5 more times
  after re-entering the room, with 0 to 1.2 s from Remove to the taps. **No crash.**
- Not counted: an earlier batch of tries where Keep was not tapped, and a batch where Remove was tapped before Smart
  Select had finished (see attempts.txt).
- Verdict: **OK** (fix holds on 20.19.1).

Side effects (removal room):
- Circle and Swipe selections still select (shoe; whole person). Box + Remove removes the object.
- Undo brings the object back with its mask, and Redo removes it again.
- Home in the middle of a selection, then reopening the app: the selection completes and a new one works.
- Leaving with ✕ › Discard and re-entering AI Removal: selections still work there (the shared decoder is reused).
- Memory: Native Heap was 206 MB at the start, 248 MB after 60 selections, 301 MB after re-entering and 282 MB after
  20 more. It does not keep growing, so unInit still releases memory.
- None seen.

The 14:04 crash in the S23 crash buffer (SIGSEGV in DefaultDispatch, fault addr ending …ec7e0c) has the same
signature as P0182. It came from 20.19.0, before this build was installed. The 15:36 FATAL EXCEPTION in the buffer
is the uiautomator tool, not PhotoDirector.

## PHA262026P0177: Camera preview stuck after Auto turned off (TR261124-0075)

RD note: GPUImageCameraView queued the framePending reset after setYUVBuffer had already asked for a render. With
Auto off, LiveMakeupFilter skips face detection and Muse effects, so a frame can finish drawing before the reset is
queued. Fix: queue the reset before setYUVBuffer. Impact: camera room only. The eBug body in eCL is empty, so the
check follows the title and the RD note.

Check: Camera › BEAUTIFY › Auto-Retouch switch, front camera with a person in view. We took 4–5 screen captures
0.8 s apart and measured the mean pixel difference of the preview area. A stuck preview would show 0.

| State | Frame differences |
|---|---|
| Auto ON (start) | 3.0 2.8 2.9 1.8 |
| Toggled OFF / ON / OFF / ON / OFF / ON | 5–10 · 6–7 · 5–8 · 24–49 · 27–46 · 9–17 |
| 9 fast toggles (ends OFF) | 10.8 11.5 5.6 |
| Back camera, OFF | 1.7 1.0 0.6 (a still desk scene with a moving hand; the frames change) |
| Front camera again, OFF | 32 39 25 |
| MAKEUP panel / FILTER panel, OFF | 14–16 · 9–53 |
| Home, then reopen the app, OFF | 24 12 12 |
| After taking a photo, OFF | 3.0 8.9 0.4 |

- Verdict: **OK**. The preview never froze with Auto off.
- The user also verified this by hand.

Side effects (camera room):
- The switch state is kept across a camera flip, panel changes and Home.
- Taking a photo with Auto off saves `DCIM/PhotoDirector/2026-11-30-16-02-21-962.jpg`. The photo is 1200×1600,
  normal and not black.
- None seen.

Evidence (local only): `attempts.txt`, `screenshots/` (sel*, se-*, cam*), `cam/` (captures and `diff.py`),
`logs/verify-*` (logcat).

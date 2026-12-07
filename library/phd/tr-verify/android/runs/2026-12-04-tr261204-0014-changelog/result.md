# TR261204-0014 Swipe Collage change log — PHD-A 20.19.5.v202612040909 (R15), 2026-12-04

Request (user, REQ-023 in phd/swipe-collage): verify on the Pixel 8a (42201JEKB02229, Android 16) the change log items
「Frames: contrasting thumbnail backgrounds for light/dark mode; re-download frames when CMS content changes」 and
「PhotoGrid: temporarily hide the Replace button」. APK MD5 4875DE4D… = the TR's (NAS R15 folder). Test Server on, Free.

| # | Item | Verdict |
| --- | --- | --- |
| 0 | Upgrade install R14 → R15 | Frame panel broken until a clean install (see below) |
| 1 | Frames thumbnail backdrop, light / dark | Works (per-item flags), but white / cream frames get no backdrop in light mode |
| 2 | Re-download frames when CMS content changes | Can't check (needs a CMS change); list request is conditional (`getFrameList: not modified`) |
| 3 | PhotoGrid: Replace hidden | Works |

## 0. Upgrade install
Over the earlier 20.19.5 install (first install 2026-11-20, updated 10:02), Add Layer › Frame showed 「Something went
wrong / No connection available…」, Retry the same, phone online. Log: `SQLiteException: table
SwipeCollagePhotoFrameContract has no column named needsBackdropInLight` on save and `no such column:
needsBackdropInDark` on read (screenshots frames_retry.png). The user reinstalled clean (10:09) and the panel loaded.
Not checked: an upgrade from the shipped 20.19.0 (GM 2026-11-25), which would show whether store users hit it.

## 1. Thumbnail backdrop
Dark (frames_dark*.png): a light-grey backdrop sits behind the cameras with dark screens (row 2, the red camera);
others on the dark card. Light (frames_light1–3.png): a grey backdrop behind a different set (cameras with light-grey
screens). The white torn-paper frames, cream polaroids, clip strips and paper frames have no backdrop in light mode and
are barely visible on the light panel (frames_light3.png); in dark mode they read well.

## 3. PhotoGrid Replace
Template 「Year-end Recap · 10 photos · 1 page」: the grid layer's toolbar is Duplicate / Opacity / Forward / Backward /
Unlock / Delete when locked and … / Lock / Delete when unlocked; no Replace (grid_tap.png, grid_unlocked.png). A frame
(3-photo clip strip) still has Replace, which opens the Frame sheet (grid_focus.png).

End state: canvas discarded, phone back in dark mode, logs in `logs/final-20261204-101454/`.

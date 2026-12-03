# Review decisions (user, 2026-12-01)

Account WILLY_WU · TR261130-0103 · API · PhotoDirector Mobile for Android (template PHD_Android_Generic 20.19, 23298).
The user said 「File as drafted」: file entries 1–3 as drafted.

| # | Sev | Belong | Type | Action | Short Description |
|---|---|---|---|---|---|
| 1 | 2 | RD | Functional | file | PHD-A 20.19.5 - [AIAgent] Camera: Live makeup shown in the preview is missing from the saved photo |
| 2 | 3 | RD | Functional | file | PHD-A 20.19.5 - [AIAgent] AI_Denoise: Processing gets slower with each run (7.5 s to 12 s) until the APP restarts |
| 3 | 3 | RD | Functional | file | PHD-A 20.19.5 - [AIAgent] Edit_Room: Native memory grows with each Deblur or Filter use and is not freed after leaving |

Spec Link waived (no spec for these screens; an eModule regression): format check run with `--no-link-ok Clair-TFLite-01,Clair-TFLite-02,Clair-TFLite-03`, 0 errors.

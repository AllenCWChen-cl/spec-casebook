# Review decisions (user, 2026-12-04)

Account WILLY_WU · TR261204-0014 · API · PhotoDirector Mobile for Android (template PHD_Android_Generic 20.19).
The user said 「把1跟2發bug」 (file findings 1 and 2 of the run): file entries 1–2 as drafted.

| # | Sev | Belong | Type | Action | Short Description |
|---|---|---|---|---|---|
| 1 | 3 | RD | Functional | file | PHD-A 20.19.5 - [AIAgent] Cutout: Each use keeps about 90 MB of graphics memory, not freed after leaving the Editor |
| 2 | 3 | RD | Functional | file | PHD-A 20.19.5 - [AIAgent] Edit_Room: People Background and Body Reshape keep native memory after leaving the Editor |

Spec Link waived (no spec for these screens; an eModule regression): format check run with `--no-link-ok Clair-TFLite-R15-01,Clair-TFLite-R15-02`, 0 errors.

# PhotoDirector: Figma and the design check

Read with `figma` (`node scripts/profile.ts phd figma`). Where it differs from the skill, this file wins.

- **Secure screens (2026-11-11).** PhotoDirector's editor marks its window FLAG_SECURE for free accounts, so a
  screenshot of it comes out black or empty: an Android design capture there needs the debuggable build, whose view
  dumper clears the flag for the moment of the screenshot (`conformance-android.md` › *Secure screens*).

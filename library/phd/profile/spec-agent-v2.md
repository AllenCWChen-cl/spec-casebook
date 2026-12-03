# PhotoDirector: spec agent v2 (analysis and runs)

Read with `spec-agent-v2` (`node scripts/profile.ts phd/<feature> spec-agent-v2`). The skill and its references name
no product; what follows is PhotoDirector's own, moved out of them on 2026-12-01 word for word. Where it differs
from the skill, this file wins.

## Runs on Android (`run-android.md`)

- **PhotoDirector Free / Premium without a sign-in (user, 2026-11-09 / 11-12, KP-131, phd/swipe-collage REQ-010).**
  A PHD Android run never stops for the user to sign in Premium, and a run plan never lists that as a user step. The
  agent switches the tier itself: Launcher gear (top right, `topToolBarSettingBtn`; `btnSetting` on the SM-A5560,
  KP-131) › About › tap repeatedly just below 「‹」 until the debug dialog opens › 「Set to subscriber」 ON (Premium,
  paid user) or OFF (Free) › OK › relaunch. Check Mine: 「Hello VIP!」 = Premium, 「Upgrade to Premium!」 = Free
  (credits unchanged); screenshot it and record the tier in the checkpoint. Free rows turn it OFF instead of signing
  out. Change no other option in that dialog (KP-106).

## Analysis

- **Reference comparison page (`spec-agent-v1-comparison.md`).** The design to copy is the team's first one,
  `library/pdr/ai-mini-drama/ios/comparisons/20261027_spec-agent-v2-vs-spec-agent-v1.html`.
- **Kanban links (reading-the-spec, *Figma-only spec*).** Example: on `phd/i2v-reuse` (REQ-009) SPEC = PM page
  6336:3478, Guideline = Design page 4701:15518.

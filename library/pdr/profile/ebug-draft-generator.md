# PowerDirector: eBug drafts

Read with `ebug-draft-generator` (`node scripts/profile.ts pdr ebug-draft-generator`).

- **Prefix:** `PDR-I` on iOS, `PDR-A` on Android (`product.json` › `short_prefix`). Source tag `[AIAgent]`.
- **Device line:** the run's phone, e.g. `Device: iPhone 17 Air / iOS 26.2.1`.
- **Fault switches (AI Mini Drama, 2026-10-20).** A bug found with a pink fault switch on is re-checked with every
  fault switch Off (or the correct one), and the switch is named in the Repro Steps: 「Fail turn」 fails an LLM chat
  turn, 「Inject failure status」 only a video beat once filming starts (RD rejected DRI261896P0043 for the wrong
  switch).
- **Right-to-left (user, 2026-12-01).** RTL is not supported: an unmirrored layout in Arabic, Persian or Hebrew is
  no bug at all (KP-151).

## Owner calls already made

Text that differs from the spec, RD or PM (user, 2026-11-11):

| Finding | Owner |
|---|---|
| 「Finish your characters」 subtitle differs from the spec | RD |
| 濾鏡 shown for 篩選 | RD |
| 「Recent task」 notice says 「Select」 for the spec's 「Manage」 | RD |
| 「Story Outline Result」 card title; a template cover title; the Launcher name 「Video Enhance」 (Design and PM differ) | PM |

Translations, PC-Doc (user, 2026-11-26; Cinematic Reel R2, three PM drafts moved): closing full stops that differ
from the CMS sheet in 9 languages, the half-translated Filipino sheet, the Turkish heading 「öneri」 in lower case.

## Body examples the team named (TR260915-0007, read 2026-09-16)

| BugCode | Result | Expect Result |
|---|---|---|
| DRI261890P0001 | App crashes after tapping buttons on the tracking permission dialog. | Should not crash |
| DRI261890P0002 | The Premium dialog is displayed when using the paid content. | The Premium dialog should not be displayed. The Premium Feature Unlock dialog should be displayed instead. |
| DRI261890P0004 | Does not trigger any action after tapping the top banner's title | Should enter the correct feature room |
| DRI261890P0005 | The icon of an Error task is blurry | Should be clearly |

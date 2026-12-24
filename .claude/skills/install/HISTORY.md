# install: why its rules exist

## 2026-12-24: the skill is made (user)

- **The incident.** A colleague on Windows ran `node scripts/hub.ts push phd` and it ended in `spawnSync rsync
  ENOENT`: Windows has no rsync, Git for Windows brings none, and no WSL was installed. Their agent's answer was
  MSYS2 (`winget install --id MSYS2.MSYS2 -e`, then `pacman -S rsync openssh`) plus a `$env:Path` line to type in
  every new window, and it named two things it had not tried: the ssh of MSYS2 has its own home folder, so the push
  key given as `~/…` would not be found, and one step handed rsync an absolute `C:\…` path, which rsync reads as a
  host named `C` (the readings a push leaves on the hub: eBug statuses, TR details, crash and CS readings).
- **The request.** An install skill: with nothing named, everything the repo would use on this OS; with a part
  named, only what that part needs; in the README and in `capabilities`.
- **What was changed in the code, so that installing is all a Windows computer needs**
  (`scripts/lib/rsync.ts`, `scripts/lib/hub.ts`):
  - rsync is found where MSYS2 (or another installer) puts it: no PATH line, in any window;
  - it runs with its own folder first on PATH, so the ssh it starts is the one that came with it;
  - the push key goes to that ssh as a full path, not `~/…`;
  - `*` in rsync's arguments is not expanded by MSYS2 (`noglob`): without it, `--exclude *.png` becomes the names of
    the PNG files in the checkout's root;
  - the readings are staged by Node, not by rsync, so no `C:\…` path reaches rsync;
  - a computer with no rsync is told so, with the command, before anything else happens;
  - `capabilities.ts hub` no longer needs `nc` or `curl` (Windows has no `nc`).
  None of this could be run on Windows from the Mac it was written on: the Windows part follows how MSYS2, rsync and
  OpenSSH are documented, and its first real check is a colleague's `node scripts/hub.ts push <product> --dry-run`.
- **Only what is missing, nothing upgraded or cleaned.** The first test of `--apply` on the Mac ran `brew install
  --cask` for a tool that was already installed (the script asked "does it run" where it should have asked "is it
  there"). Homebrew upgraded it and ran its periodic clean-up. Nothing was lost, but an installer must not do
  that: a step's "already done" check asks only whether the thing is there, and Homebrew is run with
  `HOMEBREW_NO_INSTALL_UPGRADE` and `HOMEBREW_NO_INSTALL_CLEANUP`.
- **Which checks a part needs comes from the readiness check itself (2026-12-24, the same day).** While this was
  being written, the capability catalog moved to `scripts/lib/capabilities.ts` and gained per-phone checks (a QA
  Report, design check or MUI phase can run on either phone). A second list of "what each part needs" in the
  installer would have gone stale at once, so it asks `readiness()` what a capability needs on each phone, and
  `--platform` names one phone as it does for the readiness check.
- **Licences wait for a yes.** The Android SDK licences and a winget package agreement are accepted in the person's
  name, so the script runs those steps only with `--accept-licenses`, which the agent passes only on their yes.
- **Not covered.** The speech-model set-up one feature's song check uses (`scripts/song-check.ts`: its own Python
  environment and a cached model) is that feature's own and is not installed here.

---
name: install
description: Install the software this spec agent v2 repo needs on this computer (macOS or Windows; on Linux most steps are by hand) - with nothing named, everything the repo can use on this OS; with a part named (a capability such as sending files to the hub, runs on a phone, eBugs, the pages, AT, or a skill's name), only what that part needs. Shows the plan first, installs only what is missing, never upgrades or removes what is already there, asks before a licence is accepted, and leaves sign-ins, tokens, passwords and phones to the person. Use when someone types /install, asks to install, set up or prepare this computer (or a new colleague's) for the repo or for one part of it, when a script stops because a program is not on the computer ("ENOENT", "command not found", "rsync is not on this computer"), or when the readiness check shows a tool missing and the person wants it fixed. Not for accounts, tokens and connectors (capabilities, guides-accounts.md), and not for a phone's own settings (capabilities, the phone guides).
---

# Install what this computer needs

One script holds every tool the repo uses and how each is installed on each OS: `scripts/install.ts`. This skill is
how to run it for a person: which parts, what to say before, what stays theirs. It installs software only.

## Steps

1. **Node first.** The script is run by Node, so it cannot install Node itself. `node --version` must print 22.18 or
   newer. When it is missing or older, install it and open a new terminal: macOS `brew install node`; Windows
   `winget install -e --id OpenJS.NodeJS.LTS`. On a computer with no Homebrew (macOS) or no winget (Windows), that
   comes first and is the person's: the plan says how.
2. **Which parts.**
   - Nothing named ("install everything", "set this computer up", `/install`): every part this OS can use. No part
     argument.
   - A part named: only that part. A part is a capability id (the ones `node scripts/capabilities.ts` prints), a
     skill's name, or a spoken name the script knows; `node scripts/install.ts --list` shows them all with the
     tools each needs. Several parts can be named at once.

     | The person says | Part |
     |---|---|
     | the base, "just the basics" | `base` |
     | sending files to the hub, the file sync, push | `hub` (also `sync`) |
     | the pages, the Dashboard | `dashboard` |
     | making or updating tables from specs | `table` |
     | runs on an Android phone / on the iPhone / on either | `run-android` / `run-ios` / `phones` |
     | the MUI phase | `mui` |
     | drafting and filing eBugs | `ebugs` |
     | checking a build's translations with no phone | `mui-strings` |
     | verifying a TR and its QA Report | `qr` |
     | the design check, Figma data | `design`, `figma-data` (or `figma` for both) |
     | converting to AT | `at` |

   - **A part that runs on either phone** (`qr`, `design`, `mui`): when the person named their phone, add
     `--platform ios` or `--platform android` and only that phone's tools are planned. Without it a Mac gets both
     phones' tools and any other computer Android's. Do not ask which phone only to shorten the plan.
   - A word the script does not know ends with the list of parts: pick from it, or ask the person which they mean.
3. **Show the plan** (it changes nothing, a few seconds): `node scripts/install.ts [<part> …]` (`--json` for the same
   as data). Tell the person in a few lines: what is already there (a count is enough), what will be installed and
   with which command (name anything marked with a size), what is theirs to do by hand, and what this OS cannot do.
4. **Go-ahead.**
   - The person asked to install (this skill was asked for): the plan's commands are what they asked for. Go on to
     step 5 without asking again.
   - You came here because something stopped on a missing program, and nobody asked to install: show the plan for
     that part and ask first.
   - A step marked as accepting a licence waits for the person's own yes in every case (step 6).
5. **Install**: `node scripts/install.ts [<part> …] --apply`. It can take many minutes (downloads): run it in the
   background or with a long timeout, and do not start a second one beside it.
   - Windows may show a permission prompt for an installer. Approving it is the person's: tell them one may appear,
     and never click it for them.
   - A step that fails is reported and the other tools still go on; a tool that needs the failed one is left, and
     says so.
   - `--skip <tool>[,<tool>]` leaves tools out (the ids the plan prints in brackets), when the person does not
     want one.
6. **Licences.** When the result says a tool is waiting for the person's yes to a licence, ask once, naming the
   licence as the result names it. On their yes run the same command with `--apply --accept-licenses`. Without a
   yes, leave that tool and say so.
7. **"This terminal does not see it yet."** A program installed a moment ago is not on the PATH of a terminal that
   was already open. The script looks in the usual folders by itself, so this is rare; when it is said, the person
   opens a new terminal (or starts the agent session again) and the same command picks up where it stopped.
8. **Report.** From the result: what was installed, what is still missing and why, what is theirs to do by hand,
   and the list under "Not software, so yours to do" (accounts, tokens, a phone to connect), with
   `capabilities/references/guides-accounts.md` for how to get each. Then `node scripts/capabilities.ts [<id>]` for
   the readiness of what they asked for. For the hub, the real check is `node scripts/hub.ts push <product> --dry-run`:
   it signs in and sends nothing.

Answer in the person's language (English or Traditional Chinese), plainly.

## What it does and does not do

- **Only what is missing.** A tool that is already there is left exactly as it is: nothing is upgraded, cleaned up
  or removed, whatever version it is. An upgrade is the person's own decision and their own command.
- **Only the script's commands.** They are the OS's package manager, npm and pip. Never fetch an installer from a
  web page, never pipe a download into a shell, never use `sudo`. A program the script does not cover is said to the
  person, and added to the script (below) instead of being improvised.
- **Never the person's part**: a password, a sign-in, a token, an Apple ID, a system permission prompt, a licence
  without their yes. The plan lists these as "yours to do", with where.
- **What an OS cannot do is said, not worked around.** A part that needs a Mac installs nothing on Windows, and the
  plan says so.
- **Another computer's plan** without being on it: `node scripts/install.ts [<part> …] --os win32` (or `darwin`,
  `linux`) prints what a new computer of that OS would get. Useful to tell a colleague what to expect. It never
  installs.

## Sending files from Windows

Windows has no rsync, and `hub.ts push` sends files with it. `node scripts/install.ts hub --apply` installs MSYS2
and, inside it, rsync with the ssh that belongs to it. Nothing is added to PATH: the hub script finds rsync where
MSYS2 puts it, and runs it so that it uses its own ssh (Windows' own ssh cannot carry it). When rsync is somewhere
unusual, `SPEC_AGENT_V2_RSYNC` names `rsync.exe`. The code and its reasons: `scripts/lib/rsync.ts`.

## Keeping it true

- A script or skill that starts to use a program the repo did not use before adds it to `ITEMS` in
  `scripts/install.ts` (how to see it is there, the steps per OS), and names it under the check or capability that
  needs it (`CHECK_ITEMS`, `EXTRA`, `EXTRA_ANDROID`). A new check in `scripts/capabilities.ts` gets its line in
  `CHECK_ITEMS`, empty when nothing is installed for it. `scripts/test/install.test.ts` fails until it has one.
- Which checks a capability needs, on which phone, is not kept here: the installer asks `readiness()` in
  `scripts/lib/capabilities.ts`, the same function the readiness check uses. A capability added or changed there
  needs nothing in the installer.
- A recipe is written from the tool's own install instructions and tried on that OS before it is relied on. Say in
  the report when a recipe has not been run on the person's OS yet.
- Why each rule is here: `HISTORY.md`.

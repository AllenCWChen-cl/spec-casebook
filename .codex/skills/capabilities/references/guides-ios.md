# Guides: setting up the QA iPhone (runs, MUI, design check, TR verification)

A Mac is required (README › Setup 4). Check the tools with `node scripts/capabilities.ts run-ios`.
For a QA Report, design check or MUI phase, use `node scripts/capabilities.ts qr --platform ios`, replacing
`qr` with `design` or `mui` as needed. Confirm the connected iPhone, signing and trust separately.

## On the Mac, once

1. Install **Xcode**, open it once, and sign in under Xcode › Settings › Accounts with an Apple ID in the team that
   signs WebDriverAgent (WDA). README › Setup 4 names the default team.
2. Install Appium and its iOS driver with `npm install -g appium`, then `appium driver install xcuitest`.
   Check that `appium driver list --installed` shows `xcuitest`.
   `node scripts/install.ts run-ios --apply` installs whichever of the two is missing.
3. Prepare a signed WDA build with an `.xctestrun` in `~/Library/Developer/Xcode/DerivedData/WebDriverAgent-*`.
   Xcode 27 requires a prebuild with `IPHONEOS_DEPLOYMENT_TARGET=15.0`. Use the `xcodebuild build-for-testing`
   command in [run-ios.md, step 1](../../spec-agent-v2/references/run-ios.md#step-1-the-device-session-and-wda)
   with your team and bundle ID. To select a specific build, set `SPEC_AGENT_V2_WDA_DERIVED` to its DerivedData folder.

## On the iPhone, once (your part)

1. Install the QA build from TestFlight.
2. Connect by USB and tap **Trust**.
3. Settings › Privacy & Security › **Developer Mode** on (the phone restarts), then Settings › Developer ›
   **Enable UI Automation**.
4. Auto-Lock **Never**.
5. On the Mac, find the real phone in `xcrun xctrace list devices` and run `export SPEC_AGENT_V2_UDID="<UDID>"`
   with its UDID.

## First start

1. If WDA is missing on the phone, `node scripts/device.ts <run dir> install-wda` installs the selected build.
   When prompted, verify the signing team and trust its Developer App under Settings › General › VPN & Device Management.
2. In a requested run, the agent uses `node scripts/device.ts <run dir> start`. It starts or reuses the shared
   Appium server, launches the prebuilt WDA over USB and gives Appium its address. Leave the shared server running.
   Both commands also check for a trust anchor, a second app signed by the same team, and install it if missing.

## Each time

- Keep the iPhone connected and unlocked. Once Appium is running, `node scripts/device.ts <run dir> status`
  reports the session and WDA profile expiry. If fewer than 24 hours remain, follow the renewal steps in
  `run-ios.md` and verify the new expiry. The trust anchor has its own profile.
- **Never uninstall WDA or its trust anchor** and never reset the whole device.
  App-data resets and reinstalls of the app under test need no asking.
- Any password is typed by you.

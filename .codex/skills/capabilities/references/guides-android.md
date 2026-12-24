# Guides: setting up an Android phone (runs, MUI, design check, TR verification)

For phone work, check the tools and USB connection with `node scripts/capabilities.ts run-android` (README › Setup 4b).
For a QA Report, design check or full MUI phase, use `node scripts/capabilities.ts qr --platform android`, replacing
`qr` with `design` or `mui` as needed. Confirm the intended phone is unlocked and has authorized this computer.

## Check translations from an APK without a phone

1. Run `node scripts/capabilities.ts mui-strings`. This check needs Node and the Android SDK Build Tools
   (`aapt2`, steps 1–3 below). It uses neither Appium nor a phone.
2. Use the APK or its build folder and the languages in `mui.json` or the product's `product.json`.
   Run `node scripts/mui-strings.ts <product>/<feature> --apk "<build path>" --out "<output folder>"`.
   If needed, add `--prefix a,b` to select the feature's string resources.
3. Check `mui-strings.md` for missing translations, fallback text, English copies and placeholder differences.
   Review the wording in `mui-strings.json`. For truncation and screen layout, request the full MUI phase on the phone.

## On the computer, once (Mac)

In one go: `node scripts/install.ts run-android --apply` (the `install` skill) does steps 1, 3 and 4 for whatever is
missing; the licences of step 3 are accepted only on your yes. Step 2 is needed only when your tools are somewhere
else than the places below. By hand:

1. Android tools and Java:
   `brew install --cask android-platform-tools android-commandlinetools`, then `brew install openjdk@17`.
2. Point the tools at them (put this in your shell profile):
   `export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home ANDROID_HOME=$HOME/Library/Android/sdk`
3. Accept the licences and install the build tools:
   `yes | sdkmanager --sdk_root=$ANDROID_HOME --licenses && sdkmanager --sdk_root=$ANDROID_HOME "platform-tools" "build-tools;35.0.0"`
4. For phone work, run `npm install -g appium`, then `appium driver install uiautomator2`.
   Check that `appium driver list --installed` shows `uiautomator2`.

On Windows: `node scripts/install.ts run-android --apply` installs the platform-tools, Java 17, Appium and its
Android driver; the SDK's build-tools come from Android Studio's SDK Manager, and `JAVA_HOME` and `ANDROID_HOME`
are set by you (the plan says so).

## On the phone, once (your part: these are system settings)

1. Developer options › **USB debugging** on.
2. Connect by USB and accept 「Allow USB debugging?」 with *Always allow from this computer*.
3. Screen lock None or Swipe (a PIN stops the scripts) and **Stay awake** on.
4. `adb devices -l` must list the phone as `device`.

## Each time

- `device-android.ts` reuses the shared Appium server or starts one when the port is free. Never start a second one.
- With several phones connected, say which one (its adb serial), or set `SPEC_AGENT_V2_SERIAL`.
- The app is signed in with the phone's own Google account; any password is typed by you.
- The build under test is installed from the TR's folder; app-data resets and reinstalls of the app under test
  need no asking. Purchases only on a test sheet.
- The design check also needs a re-signed debuggable build of the app, for view data.

# Observations — R1 (Gen AI auto-save dialog, Android 20.19.5, S23)

- **O-1 (closest TC-001 / TC-009; R-003).** Every showing of the dialog (AI Art, AI Background, AI Exposure prompts)
  labels its button 「OK」; the spec writes 「Ok」. Text differs from the spec's wording (case only). Evidence:
  screenshots/tc009-setup-dialog.png (els: `top_button | OK`).
- **O-2 (closest TC-003 / TC-004; R-010, R-011, Q-3).** AI Headshot and AI Try-On on this build have no result page
  with a Home (回首頁) button: Generate opens My AI Artwork on the feature's tab (「Processing…」 card) and a finished
  card opens only the gallery viewer (back, Report, edit, share, delete, download). So neither feature ever shows the
  auto-save dialog (TC-001 Fail as question). TC-004 (Try On Home) in R1-b will meet the same layout.
- **O-3 (closest TC-003; R-016).** AI Art disables Home (go_launcher_btn) while generating, so a tap there does
  nothing; the AI Art generation takes only ~12 s on the Test Server, so a Home tap a second late lands after
  「ArtisticAvatar_Generate_Status succeed」 and shows (and spends) the once-only dialog. Two resets (1b, 1c) were
  needed for that. For TC-010 in R1-b: wait until Home is enabled before tapping.
- **O-4 (sign-in).** Settings › 「User Sign in」 first asks 「Do you want to sign in?」 「The credits on this device will
  merge with the credits in your CyberLink account.」; the run answered 「No」 to keep the device UUID's balance
  (KP-148) for the later resets, so the run is signed out (fixtures: sign-in not required). screenshots/reset1-signin-merge.png
- **O-5 (closest TC-013).** The AI Exposure close reminder uses the shared title and new text 「Results Are Saved
  Automatically」 / 「Your generated results are saved in My AI Artwork for 1 year. Download them to keep them
  permanently.」 with 「OK」 / 「Cancel」 / 「Don’t show again」.
- **O-6 (closest TC-008; Q-1).** AI Glow Up opened from Launcher › AI Photos is hosted by the Edit Room: the dialog's
  「OK」 after Back (and a plain Back once the dialog has shown) lands on the Edit Room's Face tools (Auto, AI Glow Up,
  Reshape, Smooth, Retouch, Makeup), not the Launcher. Outside this spec's rows. screenshots/tc008-after-ok.png
- **O-7 (tooling, TC-007).** While AI Glow Up's scan animation runs, an Appium `id generate_btn` press does not return
  until the generation ends (~11 s, UiAutomator waits for idle), so a Back sent next arrives after the result. Send
  Generate and Back with `adb shell input tap` / `keyevent KEYCODE_BACK` for "while generating" rows (not recorded in
  actions.jsonl). The first TC-007 attempt spent the once-only record this way (reset 4b).
- **O-8 (Q-4).** Image Fusion has no entry anywhere on 20.19.5 (Launcher Home, AI Photos, AI Videos, AI Creative Studio,
  My AI Artwork categories). screenshots/tc005-artwork-categories.png
- **O-9 (reset).** After `pm clear` the app sometimes opens the PhotoDirector Premium IAP page after the What's-new
  pages; closed with `adb shell input tap 57 173` (KP-151) before the debug dialog.

# Source before every phone command of this pass: the Pixel 10 and this computer's separate Appium 3.9.1
# (the global `appium` here is 1.22.3, which lacks mobile: activateApp and is used by another program).
export SPEC_AGENT_V2_SERIAL=58221FDCR003BJ
export APPIUM_HOME="$(cygpath -w ~/.spec-agent-v2/appium/home)"
export PATH="$HOME/.spec-agent-v2/appium/node_modules/.bin:$PATH"
R=library/pdr/ai-music-generator/android/runs/2026-12-24-design
d() { timeout 110 node scripts/device-android.ts $R "$@" 2>&1 | grep -vi "warning: \|trace-warnings"; }
# The generator pages turn only this way (R1 observation): land / port
land() { adb -s $SPEC_AGENT_V2_SERIAL shell "wm fixed-to-user-rotation enabled; wm user-rotation lock 1"; sleep 3; }
port() { adb -s $SPEC_AGENT_V2_SERIAL shell "wm user-rotation lock 0; wm fixed-to-user-rotation default"; sleep 3; }
# gen <slider x>: set the number of songs, Generate, open My AI Music. waitdone: until no task is generating.
gen() { d tap 453 1702 >/dev/null; d tap $1 1702 >/dev/null; sleep 1; d texts | grep -A1 -E "Number of song|Generate Song"; d id btn_generate | tail -1; d waitfor "Go to My AI Music" --timeout 20 | tail -1; d lbl "Go to My AI Music" | tail -1; sleep 2; }
waitdone() { for i in $(seq 1 8); do d texts | grep -q "Generating" || return 0; sleep 6; done; echo "still generating"; }

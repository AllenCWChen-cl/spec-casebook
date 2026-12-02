# Driving the PC app (Windows, Qt)

## KP-179 Preferences › Language drop-down closes when the pointer moves into it
- kind: quirk · platform: pc · use: run · tags: qt, popup, dropdown, preferences, language, automation
- source: user 2026-12-02 (chat), a colleague's list of PC run problems

On PowerDirector PC, the 「Language」 drop-down in Preferences opens, then collapses as soon as the pointer moves down
onto its items, so no item can be picked by moving the mouse. Pick the item by UI Automation instead (KP-182). Clicking
by screen position (computer use) is not a way around it: it moves the real pointer too.

## KP-180 Launcher › AI Toolbox drop-down options cannot be picked
- kind: quirk · platform: pc · use: run · tags: qt, popup, dropdown, launcher, ai-toolbox, automation
- source: user 2026-12-02 (chat), a colleague's list of PC run problems

The drop-down menu in the Launcher's 「AI Toolbox」 opens, but its options cannot be picked with the mouse. Pick an
option by UI Automation (KP-182).

## KP-181 Lyrics to Song › Quick Guide Next / Previous cannot be clicked
- kind: quirk · platform: pc · use: run · tags: qt, popup, button, lyrics-to-song, quick-guide, automation
- source: user 2026-12-02 (chat), a colleague's list of PC run problems

In Lyrics to Song, the 「?」 button opens the Quick Guide; its Next and Previous buttons cannot be clicked by pointer
or found by computer use. Press them by UI Automation with InvokePattern (KP-182).

## KP-182 Qt popups on Windows are driven by UI Automation, not the pointer
- kind: howto · platform: pc · use: run · tags: qt, popup, dropdown, button, uia, automation
- source: user 2026-12-02 (chat): the PC runner repo's windows-desktop-evidence-agent scripts (commits 24460d0, a60de8b), as summarised by its agent; not tried in this repo

1. Inspect the open popup without moving the pointer or refocusing the main window: read the PowerDirector process's list, items, texts and supported patterns from UI Automation (refocusing closes the popup).
2. Bring an item into view with ScrollItemPattern, or step the list with ScrollPattern. Use a native mouse wheel only when neither pattern exists, and only after checking that the wheel lands inside the uncovered popup. In that repo's version the wheel turns one notch per call.
3. Select by full AutomationId. Where several items share an id, select by visible text plus the id prefix seen. Do a dry run first to confirm exactly one target, then check that the popup closed and the selector shows the value.
4. Press a popup button by its AutomationId or accessible name. Check the foreground window and the button's identity and bounds first, then send InvokePattern once and confirm by the screen after.

# Last routes of segment R9-h: 1 row with no replay list, as each passed in 2026-12-21-r8-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-129
No list: it waited up to 180 s for a result (a generation). 17 presses.
```
back
shot TC-129-1
id btn_home
lbl Project
shot TC-129-2
back
id btn_home
tap 757 2156 --on Project
lbl "Project 12-22(1)"
shot TC-129-3
lbl Export
shot TC-129-4
id help_disable_tip
# read: els help_disable_tip
shot TC-129-5
id ok_text
shot TC-129-6
lbl Produce
waitfor "Saved to Gallery|Done|failed" --timeout 180
shot TC-129-7
lbl Done
lbl Export
shot TC-129-8
lbl Produce
waitfor "Saved to Gallery|failed" --timeout 180
shot TC-129-9
lbl Done
id btn_home
lbl "AI Magic"
shot TC-129-10
```

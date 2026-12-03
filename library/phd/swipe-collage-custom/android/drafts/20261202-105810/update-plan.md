# Update plan — Swipe Collage Custom (android), from v1

Same spec set (2026-12-02). Two Open questions answered by the user on the Cases page (REQ-002), and a Figma re-read (REQ-003): of the 9 PM boards only pm-1-custom-entry changed, where the 「NEW」 badge on the 「Custom my canvas」 bar was removed.

## Requirements changed
- R-052: Removal and Enhance keep separate 「Don't show again today」 ticks (Q-3 「分開」; was assumed one flag for both).
- R-001: the 「Custom my canvas」 bar has no 「NEW」 badge (REQ-003, board redrawn).
- R-019: closing the Photo Picker without a photo leaves the canvas unchanged and the frame empty (Q-12; was an assumption).

## Rows
- TC-095 modified: after a Removal tick, Enhance still shows the dialog; then ticking on Enhance hides Enhance's dialog for the day.
- TC-035 modified: note now cites the ruling instead of the assumption.
- TC-001 modified: expects the bar without a 「NEW」 badge.
- 76 rows unchanged.

## Open questions
- Q-3 and Q-12 moved to Answered questions. 12 remain open (Q-1, Q-2, Q-4 – Q-11, Q-13, Q-14); Q-11 no longer names 「NEW」.

## Not added
- Nothing.

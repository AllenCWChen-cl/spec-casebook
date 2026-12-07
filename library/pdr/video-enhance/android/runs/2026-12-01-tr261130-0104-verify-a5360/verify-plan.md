# TR261130-0104 verify — SM-A5360 part (2026-12-01)

Build under test: PowerDirector Android 16.9.0.2611301 (TR261130-0104). Phone: Samsung SM-A5360 (R5CTB22S05Y),
which has 2611251 installed and must be updated first.

The tester's 31 bugs were verified on the other computer's phone: 23 OK, 3 Fail, P0079 OK with a doubt, 5 held. This
phone takes the 5 held bugs and the P0079 doubt. RD's notes for all 31 are in `rd-notes.json` / `rd-notes.txt`
(`ecl_query.py rd`, qa-report `references/verify.md` › *RD's notes: root cause first*).

## Per bug: root cause → what to test

| Bug | Root cause (RD) | Way in on this phone | Solution branches to check |
| --- | --- | --- | --- |
| P0101 | Add Media offered every shortcut, Video Enhance included, the convert-to-Full-HD dialog for videos over 4K | Video Enhance › Add Media › `Movies/spec-agent-v2-ve-real/ve-real-8k30.mp4` (the SM-A5360 decodes 8K; the other phone could not) | 8K greyed out; tap → toast 「This video isn't supported. Try one up to 4K.」, no panel; `ve-real-4k60.mp4` still opens the panel; another shortcut's Add Media still offers convert-to-Full-HD for the 8K clip (impact: other shortcuts unchanged) |
| P0079 (doubt) | Charged session created before transcode/upload, so Home + network loss charged 30 credits for a task that never reached the server | Already OK on the filed path. Re-run **Cancel after upload started** with the balance read before, right after, and at the end of the journey | RD: a failure after the session is created is refunded by the server. PM (GARY_HSIEH, 2026-11-17): charge only when the upload reached the server. Charged-then-not-refunded, or charged at all on a cancel before upload completes, goes to the user, not into a verdict |
| P0292 | A failed task's card kept the grey placeholder; the source path was not kept on the task | P0083's fix marks a task **left during upload** as failed: Enhance → Leave/Home during 「Video uploading」 (and Wi-Fi off during upload) → Recent | Every failed status: source frame with 「Error」 mask, date only (no duration), View Details. Check each failed card this journey makes |
| P0293 | View Details on ApplyFail went to 「Need Help?」, on ClientError opened nothing | The same failed cards (left / offline upload = client-side failure) | View Details opens 「An Error Has Occurred / Credits have been refunded…」 for ClientError and ApplyFail. Read the filed description for which status it named; a status this build cannot make without a server switch is the one path to report as not reachable, after trying the ways above |
| P0417 | A regenerate the user left (X → Leave anyway) ended `final_state=cancelled`, which was still treated as a failure → debug toast + 「server error」 toast | RD's comment: any scene **image regenerate in progress** → X → 「Leave anyway」. No failed scene is needed | No error toast after leaving; offline regenerate still shows the error (branch kept); impact: video room refilm → X → Leave anyway too |
| P0331 | Any question with more answers than recommended ones collapsed behind 「More ideas」, so a change-character question with three candidates showed one chip | Ask in chat to change a character so the AI asks which one (e.g. 「Change one of the characters」 with 2–4 characters) | 2–4 answers: all chips shown, no 「More ideas」; impact: every clarifying question (story, character, style, video settings) with 2–4 answers — any such question seen on the way counts as evidence of the mechanism; more than 4 still collapse |

## Order (one journey)

1. Install 2611301 from the TR's OneDrive (MD5), read the account and tier from the Launcher ☰ menu, Stage server.
2. Credit Details: note the balance.
3. Video Enhance: P0101 (8K, 4K, other shortcut).
4. Video Enhance: Leave during upload → failed card (P0292, P0293 View Details); Wi-Fi off during upload → failed card; Wi-Fi back on.
5. Video Enhance: Cancel after upload started (P0079) → balance now; leave the refund to run.
6. AI Mini Drama: an existing drama at the storyboard stage from History → regenerate a scene image → X → Leave
   anyway (P0417); offline regenerate (error expected); video room refilm → X → Leave anyway if a drama with video exists.
7. AI Mini Drama: new chat → ask to change a character (P0331); note every clarifying question's chips.
8. Credit Details again: P0079 refund, charges of every step above.

## Filing (user, 2026-12-01)

- File the QR directly once the checks finish, with no review-page approval round.
- Scope: P0101, P0292, P0293, P0331, P0417. The other computer's QR already covers the other 26, including P0079
  (filed OK, now Close), so P0079's recheck is dropped; anything already seen of it goes under Other observations.
- Held bugs stay off the QR.

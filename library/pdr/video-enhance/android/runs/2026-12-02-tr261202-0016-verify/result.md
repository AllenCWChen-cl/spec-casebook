# Result — TR261202-0016 verify (16.9.0.2612021), ETHAN_HSU's 26 bugs

Filed as **QR261202-0035** (https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261202-0035) on 2026-12-02: OK 17, Fail 9.

Segments: A SM-A5560 (result-A.md), B Sony (result-B.md), C SM-A5360 (result-C.md). Decisions: decisions.md.

| Bug | Phone | Result | Summary |
| --- | --- | --- | --- |
| DRA262610P0333 | Sony Xperia 10 III (XQ-BT52) | OK | the 「Update characters」 turn shows 「Working on it...」, 「Here's your updated cast.」 and 「Your characters' looks are updated! Ready to create the storyboard?」; the first-cast turn keeps its own texts |
| DRA262610P0417 | Sony Xperia 10 III (XQ-BT52) | OK | leaving a scene image regenerate with X › Leave anyway shows no 「MiniDrama FAIL」 or server-error toast; a real offline failure still shows 「Couldn't create image」 |
| DRA262610P0356 | Sony Xperia 10 III (XQ-BT52) | Fail | while a scene video updates, download on the chat Video Result card still shows 「Saved to Gallery」 and saves the old video; only the video room shows the still-updating message |
| DRA262611P0403 | Sony Xperia 10 III (XQ-BT52) | Fail | My Artwork feature row titles are still Bold (700), not Medium (500) |
| DRA262611P0404 | Sony Xperia 10 III (XQ-BT52) | Fail | the AI Magic and My Artwork header tabs are still Bold (700) in both states, not Medium (500) |
| DRA262611P0353 | Sony Xperia 10 III (XQ-BT52) | OK | from My Artwork, closing a Text to Image preview returns to the Text to Image list and Back from the list returns to My Artwork; a preview opened from a Recent thumbnail still closes to My Artwork |
| DRA262611P0113 | Samsung Galaxy A53 (SM-A5360) | OK | the Setup preview follows the left handle, right handle and playhead while dragging, with no stall at 0; the exact frame shows about 0.3 s after release |
| DRA262611P0292 | Samsung Galaxy A53 (SM-A5360) | OK | a task that fails after upload shows the source frame with 「Error」, the date only and 「View Details」; a task left during upload turns into the same card |
| DRA262611P0293 | Samsung Galaxy A53 (SM-A5360) | OK | 「View Details」 on failed cards opens 「An Error Has Occurred / Credits have been refunded…」, never 「Need Help?」 |
| DRA262611P0411 | Samsung Galaxy A53 (SM-A5360) | OK | edit mode 「Delete」 label is 11 sp Medium |
| DRA262611P0414 | Samsung Galaxy A53 (SM-A5360) | OK | edit mode 「Cancel」 is 14 dp Medium in white, also in light mode |
| DRA262611P0415 | Samsung Galaxy A53 (SM-A5360) | OK | edit mode hides the notice (row height kept) and shows 「Select All｜Cancel」; Select All skips generating tasks, 「Deselect All」 clears, Delete removes only the selected task |
| DRA262611P0417 | Samsung Galaxy A53 (SM-A5360) | OK | edit mode shows the bottom bar (#16191D, 1 dp #363B43 top line) behind 「Delete」 |
| DRA262611P0421 | Samsung Galaxy A53 (SM-A5360) | OK | a selected card has a 2 dp #2589FE outline over a 30 % black mask (Video Enhance and Image to Video) |
| DRA262611P0284 | Samsung Galaxy A53 (SM-A5360) | OK | in Thai the clip toolbar label 「เครื่องมือปรับปรุงวิดีโอ AI」 shows whole on two lines with 「AI」; the panel title is whole and the fps chips sit on one line |
| DRA262611P0377 | Samsung Galaxy A53 (SM-A5360) | OK | in Arabic, Persian and Hebrew the Recent task title and cloud-storage notice are left-aligned and still read right to left |
| DRA262611P0405 | Samsung Galaxy A55 (SM-A5560) | OK | the notice reads 「…for 1 Year.」 on the Recent task pages of Cinematic Reel Creator, Image to Video, Motion Swap and Text to Video |
| DRA262611P0407 | Samsung Galaxy A55 (SM-A5560) | OK | Recent task opened from My Artwork, AI Creation, the Timeline toolbar and Timeline More shows the back chevron ‹ and returns where it came from |
| DRA262611P0419 | Samsung Galaxy A55 (SM-A5560) | OK | the card text starts 12 dp after the thumbnail, in Recent task and in My Artwork's recent list |
| DRA262611P0423 | Samsung Galaxy A55 (SM-A5560) | OK | the model tag text is left-aligned with 8 dp padding and a 60 dp minimum width; long tags are not clipped |
| DRA262611P0406 | Samsung Galaxy A55 (SM-A5560) | Fail | the Cinematic Reel Creator template button still reads 「Import a photo」 |
| DRA262611P0408 | Samsung Galaxy A55 (SM-A5560) | Fail | the template card is still 286 dp wide (74 % of the screen), the preview 381 dp tall and the gap above Import 38 dp |
| DRA262611P0410 | Samsung Galaxy A55 (SM-A5560) | Fail | the tutorial sheet video card still has 24 dp side margins |
| DRA262611P0413 | Samsung Galaxy A55 (SM-A5560) | Fail | the preview 「Generate」 button still has 24 dp side margins (336 dp wide) |
| DRA262611P0416 | Samsung Galaxy A55 (SM-A5560) | Fail | the task card still shows the length on the date line (two lines), while processing, done and from history |
| DRA262611P0418 | Samsung Galaxy A55 (SM-A5560) | Fail | the task list storage note and first card still start where they did on the filed build |

## Accounts
- SM-A5560: qaapp.pdra@gmail.com (Free)
- Sony: acda.test7@gmail.com (Free), credits at 0 after the run
- SM-A5360: cltqauiap2@gmail.com (Premium; Pro test subscription bought again on the Google Play test sheet)

## Other observations (not filed)
- Cinematic Reel Creator: none of the six layout fixes (P0406, P0408, P0410, P0413, P0416, P0418) is in this build; every measurement equals the filed build, and the APK has only the string 「Import a photo」.
- Recent (My Artwork › View More, all features) still reads 「…for 1 year.」; the room pages fixed by P0405 read 「1 Year」.
- Character Motion Swap: Generate with the example photo and video stayed on 「Uploading 100% / Please keep the app open」 for over 8 minutes and could not be left; the task and its charge were there after a relaunch.
- AI Video Enhance: a task whose upload is broken by losing the network keeps its charge and 「Retry」 (DRA262611P0083); two refund dialogs (4 credits each) were not reflected in the balance 3–6 minutes later.
- AI Video Enhance: with the network lost during processing, the card stayed at 「Processing… 4 minutes left」 for about 20 minutes until the app was relaunched.
- AI Mini Drama: a failed scene's button reads 「Regenerate Image ◆7」 while its caption says 「Charge 3 credits per image」; the stopped regenerate charged 3.
- Recent task in Arabic, Persian and Hebrew: task names and the time-left line inside cards are still right-aligned (outside P0377).
